import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CSRF_HEADER, SESSION_COOKIE, type BootstrapResponse, type EvaluationResult } from '@fluentforge/curriculum';
import {
  ALLOWED_FREE_TIER_MODELS,
  assertFreeTierModel,
  getThinkingLevelForModel,
  TEXT_MODEL_CASCADE,
} from '../src/ai/models';
import type { AiClient, StructuredGenerateParams } from '../src/ai/client';
import { buildApp, type BuiltApp } from '../src/app';

function extractSessionCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing ff_session Set-Cookie header');
  return found.split(';')[0];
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
  buf.writeUInt32LE(24000, 24);
  buf.writeUInt32LE(48000, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36, 'ascii');
  buf.writeUInt32LE(0, 40);
  return buf;
}

describe('Free-Tier Model Allowlist & 429 Cascade', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) {
      await apps.pop()!.close();
    }
    while (tempDirs.length) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  function makeTempDir(): string {
    const dir = mkdtempSync(join(tmpdir(), 'ff-ai-test-'));
    tempDirs.push(dir);
    return dir;
  }

  it('allows all 7 canonical free-tier models and rejects paid, Pro, and deprecated 2.5-* models', () => {
    expect(ALLOWED_FREE_TIER_MODELS.size).toBe(7);
    const expectedAllowed = [
      'gemini-4-hydrogen',
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-3.1-flash-lite',
      'gemini-3.5-transcribe',
      'gemini-3.8-flash-lite-tts',
      'gemini-3.8-live',
    ];
    for (const model of expectedAllowed) {
      expect(() => assertFreeTierModel(model)).not.toThrow();
    }

    const forbidden = [
      'gemini-4-neon',
      'gemini-4-carbon',
      'gemini-4-argon',
      'gemini-3.1-pro-preview',
      'genie-4',
      'models/genie-4',
      'gemini-omni-1.2-flash',
      'gemini-2.5-flash',
      'gemini-2.5-pro',
      'gemini-2.0-flash',
      'gemini-1.5-pro',
    ];
    for (const model of forbidden) {
      expect(() => assertFreeTierModel(model)).toThrow(/Disallowed paid or deprecated model/);
    }

    expect(getThinkingLevelForModel('gemini-4-hydrogen')).toBe('low');
    expect(getThinkingLevelForModel('gemini-3.8-flash')).toBe('low');
    expect(getThinkingLevelForModel('gemini-3.5-flash-lite')).toBe('minimal');
    expect(getThinkingLevelForModel('gemini-3.1-flash-lite')).toBe('minimal');
  });

  it('cascades across all 4 text models on 429 and caches successful evaluation', async () => {
    const calls: StructuredGenerateParams[] = [];
    const mockClient: AiClient = {
      async generateStructuredText(params) {
        calls.push(params);
        if (params.model !== 'gemini-3.1-flash-lite') {
          const err = new Error('RESOURCE_EXHAUSTED: 429 Too Many Requests') as Error & { status: number };
          err.status = 429;
          throw err;
        }
        return JSON.stringify({
          score: 82,
          rubric: { task: 4, grammar: 4, vocabulary: 4, mechanics: 4 },
          summary: 'Clear message with minor spelling fossils repaired.',
          corrections: [
            {
              original: 'menager',
              corrected: 'manager',
              explanation: 'Use "a" in manager (/ˈmænɪdʒər/).',
              category: 'spelling',
            },
          ],
          improvedVersion: 'I work as a marketplace manager in Yerevan.',
        });
      },
      async synthesizeTts() {
        return makeMinimalWav();
      },
      async transcribeVerbatim() {
        return 'uh I work as a manager';
      },
      async connectLive() {
        throw new Error('not used');
      },
    };

    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
      geminiApiKey: 'AIzaSyFakeFreeTierKeyForUnitTesting12345',
      aiClientFactory: () => mockClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    const evalBody = {
      kind: 'writing',
      prompt: 'Introduce yourself and your job.',
      intent: 'self_intro',
      text: 'I am a menager in Erevan.',
    };

    const res1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/evaluate',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: evalBody,
    });
    expect(res1.statusCode).toBe(200);
    const data1 = res1.json<EvaluationResult>();
    expect(data1.source).toBe('ai');
    expect(data1.model).toBe('gemini-3.1-flash-lite');
    expect(data1.score).toBe(82);

    // Exact 4-model cascade order & SPEC §4.2 thinkingLevel + maxOutputTokens
    expect(calls.map((c) => c.model)).toEqual([...TEXT_MODEL_CASCADE]);
    expect(calls[0].thinkingLevel).toBe('low');
    expect(calls[1].thinkingLevel).toBe('low');
    expect(calls[2].thinkingLevel).toBe('minimal');
    expect(calls[3].thinkingLevel).toBe('minimal');
    for (const c of calls) {
      expect(c.maxOutputTokens).toBe(2048);
    }

    // Second identical call hits SQLite ai_cache (no additional model calls!)
    const callCountAfterFirst = calls.length;
    const res2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/evaluate',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: evalBody,
    });
    expect(res2.statusCode).toBe(200);
    expect(calls.length).toBe(callCountAfterFirst);

    const quotaRes = await built.app.inject({ method: 'GET', url: '/api/quota', headers: { cookie } });
    expect(quotaRes.json<{ used: number; lastModel: string }>().used).toBe(1);
    expect(quotaRes.json<{ used: number; lastModel: string }>().lastModel).toBe('gemini-3.1-flash-lite');
  });

  it('falls back cleanly to LocalDeterministicCoach when all 4 free-tier models return 429', async () => {
    const attempted: string[] = [];
    const always429: AiClient = {
      async generateStructuredText(params) {
        attempted.push(params.model);
        const err = new Error('429 RESOURCE_EXHAUSTED') as Error & { status: number };
        err.status = 429;
        throw err;
      },
      async synthesizeTts() {
        throw new Error('429');
      },
      async transcribeVerbatim() {
        throw new Error('429');
      },
      async connectLive() {
        throw new Error('429');
      },
    };

    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
      geminiApiKey: 'AIzaSyFakeFreeTierKeyForUnitTesting99999',
      aiClientFactory: () => always429,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    const res = await built.app.inject({
      method: 'POST',
      url: '/api/ai/evaluate',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        kind: 'writing',
        prompt: 'What do you do in your free time?',
        intent: 'present_routine',
        text: 'iN MY FREE TIME i whatch a TV',
      },
    });

    expect(res.statusCode).toBe(200);
    expect(attempted).toEqual([...TEXT_MODEL_CASCADE]);
    const body = res.json<EvaluationResult>();
    expect(body.source).toBe('local');
    expect(body.offlineReason).toBe('rate_limited');
    expect(body.coach.issues.some((i) => i.category === 'capslock')).toBe(true);
    expect(body.coach.issues.some((i) => i.category === 'article' && i.suggestion === 'watch TV')).toBe(true);
  });

  it('caches raw RIFF WAV from gemini-3.8-flash-lite-tts on disk without double-wrapping WAV headers', async () => {
    let ttsCalls = 0;
    const wavBytes = makeMinimalWav();
    const ttsClient: AiClient = {
      async generateStructuredText() {
        return '{}';
      },
      async synthesizeTts() {
        ttsCalls++;
        return wavBytes;
      },
      async transcribeVerbatim() {
        return '';
      },
      async connectLive() {
        throw new Error('not used');
      },
    };

    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
      geminiApiKey: 'AIzaSyFakeFreeTierKeyForTtsTesting123456',
      aiClientFactory: () => ttsClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    const first = await built.app.inject({
      method: 'POST',
      url: '/api/tts',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { text: 'I work as a marketplace manager.' },
    });
    expect(first.statusCode).toBe(200);
    expect(first.headers['content-type']).toContain('audio/wav');
    expect(first.rawPayload.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(first.rawPayload.subarray(8, 12).toString('ascii')).toBe('WAVE');
    expect(first.rawPayload.length).toBe(wavBytes.length);

    // Second request served directly from disk cache
    const second = await built.app.inject({
      method: 'POST',
      url: '/api/tts',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { text: 'I work as a marketplace manager.' },
    });
    expect(second.statusCode).toBe(200);
    expect(ttsCalls).toBe(1);
  });

  it('verifies live AI connection via POST /api/settings/api-key/test and reports cleanly when offline', async () => {
    const modelsTested: string[] = [];
    const okClient: AiClient = {
      async generateStructuredText(params) {
        modelsTested.push(params.model);
        return '{"ok":true,"reply":"Hello! I am ready to practice English with you today."}';
      },
      async synthesizeTts() {
        return makeMinimalWav();
      },
      async transcribeVerbatim() {
        return '';
      },
      async connectLive() {
        throw new Error('not used');
      },
    };

    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
      aiClientFactory: () => okClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    // Without a key saved, test returns ok: false gracefully
    const noKeyRes = await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key/test',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
    });
    expect(noKeyRes.statusCode).toBe(200);
    expect(noKeyRes.json<{ ok: boolean }>().ok).toBe(false);

    // Save a key, then verify live AI ping hits gemini-4-hydrogen first
    const saveRes = await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { apiKey: 'AQ.Ab8RN6MockTestKeyValueForConnectionCheck12345' },
    });
    expect(saveRes.statusCode).toBe(200);

    const okRes = await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key/test',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
    });
    expect(okRes.statusCode).toBe(200);
    const body = okRes.json<{ ok: boolean; model?: string; reply?: string; message: string }>();
    expect(body.ok).toBe(true);
    expect(body.model).toBe('gemini-4-hydrogen');
    expect(body.reply).toContain('Hello!');
    expect(modelsTested).toEqual(['gemini-4-hydrogen']);
  });

  it('handles interactive AI Tutor chat turns online on gemini-4-hydrogen, forwards learner enjoyment topics, and falls back cleanly offline', async () => {
    const seenPrompts: string[] = [];
    const chatClient: AiClient = {
      async generateStructuredText(params) {
        seenPrompts.push(params.prompt);
        return JSON.stringify({
          reply: 'Sure! One medium coffee and a warm sandwich coming right up.',
          followUpQuestion: 'Would you like to sit inside or on the terrace?',
          correction: {
            original: 'i want coffee',
            corrected: 'I would like a coffee',
            tip: 'Use "I would like a..." for polite café orders.',
          },
          suggestedReplies: ['I would like to sit by the window, please.', 'On the terrace is great, thank you.'],
        });
      },
      async synthesizeTts() {
        return makeMinimalWav();
      },
      async transcribeVerbatim() {
        return '';
      },
      async connectLive() {
        throw new Error('not used');
      },
    };

    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
      aiClientFactory: () => chatClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    // Offline chat turn works gracefully without an API key
    const offlineRes = await built.app.inject({
      method: 'POST',
      url: '/api/ai/chat',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        scenario: 'Ordering at a Café',
        scenarioPrompt: 'Order a drink politely.',
        message: 'i whatch a TV every morning',
        history: [],
      },
    });
    expect(offlineRes.statusCode).toBe(200);
    const offlineBody = offlineRes.json<{ source: string; reply: string; correction: { corrected: string } | null }>();
    expect(offlineBody.source).toBe('local');
    expect(offlineBody.correction).not.toBeNull();

    // Save learner topics of enjoyment + API key, then confirm online chat forwards interests into prompt
    await built.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        displayName: 'Alex',
        interests: ['Science & Space', 'Photography & Art'],
        track: 'flagship',
        completeOnboarding: true,
      },
    });
    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { apiKey: 'AIzaSyChatTutorMockKeyForTesting1234567' },
    });

    const onlineRes = await built.app.inject({
      method: 'POST',
      url: '/api/ai/chat',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        scenario: 'Ordering at a Café',
        scenarioPrompt: 'Order a drink politely.',
        message: 'i want coffee and sandwich',
        history: [{ role: 'tutor', text: 'Welcome! What can I get for you?' }],
      },
    });
    expect(onlineRes.statusCode).toBe(200);
    const onlineBody = onlineRes.json<{ source: string; model?: string; reply: string; followUpQuestion: string }>();
    expect(onlineBody.source).toBe('ai');
    expect(onlineBody.model).toBe('gemini-4-hydrogen');
    expect(onlineBody.reply).toContain('coffee');
    expect(onlineBody.followUpQuestion).toContain('terrace');
    expect(seenPrompts[0]).toContain('Science & Space');
    expect(seenPrompts[0]).toContain('Photography & Art');
  });
});
