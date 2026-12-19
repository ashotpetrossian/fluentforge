import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CSRF_HEADER,
  SESSION_COOKIE,
  type AudioTranscribeResponse,
  type BootstrapResponse,
} from '@fluentforge/curriculum';
import type { AiClient, TranscribeParams } from '../src/ai/client';
import { buildApp, type BuiltApp } from '../src/app';

function extractSessionCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing ff_session Set-Cookie header');
  return found.split(';')[0]!;
}

function makeMinimalWav(): Buffer {
  const buf = Buffer.alloc(44);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(36, 4);
  buf.write('WAVE', 8, 'ascii');
  buf.write('fmt ', 12, 'ascii');
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(16000, 24);
  buf.writeUInt32LE(32000, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36, 'ascii');
  buf.writeUInt32LE(0, 40);
  return buf;
}

describe('High-Accuracy Spoken Audio Transcription (/api/audio/transcribe)', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  function makeTempDir(): string {
    const dir = mkdtempSync(join(tmpdir(), 'ff-transcribe-test-'));
    tempDirs.push(dir);
    return dir;
  }

  it('passes en-US language hint and lesson vocabulary to gemini-3.5-transcribe, rejects spoofed audio, and falls back to flash-lite on 429', async () => {
    const transcribeCalls: TranscribeParams[] = [];
    const fallbackModels: string[] = [];
    let force429 = false;

    const mockClient: AiClient = {
      async transcribeVerbatim(params) {
        transcribeCalls.push(params);
        if (force429) {
          const err = new Error('429 RESOURCE_EXHAUSTED') as Error & { status: number };
          err.status = 429;
          throw err;
        }
        return "Next month I'm going to move into a quieter neighborhood and save money.";
      },
      async generateStructuredText(params) {
        fallbackModels.push(params.model);
        expect(params.inlineAudio?.mimeType).toBe('audio/wav');
        return JSON.stringify({
          transcript: "On Saturday evening I'm meeting my friends in the park.",
        });
      },
      async synthesizeTts() {
        return makeMinimalWav();
      },
      async connectLive() {
        throw new Error('not used');
      },
    };

    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
      aiClientFactory: () => mockClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    // 1) Spoofed non-audio payload must be rejected with 400 INVALID_AUDIO_FORMAT
    const spoofed = await built.app.inject({
      method: 'POST',
      url: '/api/audio/transcribe?lessonId=day-3',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: Buffer.from('RIFF\x24\x00\x00\x00WEBPfake'),
    });
    expect(spoofed.statusCode).toBe(400);

    // 2) Offline mode without key returns graceful local empty response
    const offline = await built.app.inject({
      method: 'POST',
      url: '/api/audio/transcribe?lessonId=day-3',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: makeMinimalWav(),
    });
    expect(offline.statusCode).toBe(200);
    expect(offline.json<AudioTranscribeResponse>()).toEqual({
      source: 'local',
      offlineReason: 'no_api_key',
      transcript: '',
    });

    // Save API key for online transcription
    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { apiKey: 'AIzaSyTranscribeUnitTestKey1234567890' },
    });

    // 3) Primary gemini-3.5-transcribe call receives en-US + Day 3 custom vocabulary
    const primary = await built.app.inject({
      method: 'POST',
      url: '/api/audio/transcribe?lessonId=day-3',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: makeMinimalWav(),
    });
    expect(primary.statusCode).toBe(200);
    const primaryBody = primary.json<AudioTranscribeResponse>();
    expect(primaryBody.source).toBe('ai');
    expect(primaryBody.model).toBe('gemini-3.5-transcribe');
    expect(primaryBody.transcript).toContain('neighborhood');
    expect(transcribeCalls[0]?.languageCodes).toEqual(['en-US']);
    expect(transcribeCalls[0]?.customVocabulary).toContain('neighborhood');
    expect(transcribeCalls[0]?.customVocabulary).toContain('furniture');
    expect(transcribeCalls[0]?.customVocabulary).toContain('look forward to');

    // 4) When gemini-3.5-transcribe hits 429, cleanly falls back to gemini-3.5-flash-lite multimodal audio
    force429 = true;
    const fallback = await built.app.inject({
      method: 'POST',
      url: '/api/audio/transcribe?lessonId=day-3',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: makeMinimalWav(),
    });
    expect(fallback.statusCode).toBe(200);
    const fallbackBody = fallback.json<AudioTranscribeResponse>();
    expect(fallbackBody.source).toBe('ai');
    expect(fallbackBody.model).toBe('gemini-3.5-flash-lite');
    expect(fallbackBody.transcript).toContain('Saturday evening');
    expect(fallbackModels).toEqual(['gemini-3.5-flash-lite']);
  });
});
