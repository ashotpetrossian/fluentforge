/**
 * Gate 3 Hardened Localhost BFF Security Suite (`npm run security:check`, SPEC §5.2 & §7).
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import type { InjectOptions } from 'fastify';
import {
  BACKUP_FORMAT,
  CSRF_HEADER,
  SESSION_COOKIE,
  type BootstrapResponse,
  type ProfileDTO,
} from '@fluentforge/curriculum';
import { buildApp, type BuiltApp } from '../../src/app';
import { assertLocalhostHost, isAllowedLocalOrigin } from '../../src/security/host';
import { detectAudioFormat, MAX_AUDIO_BYTES, resolveSafeUploadPath } from '../../src/security/uploads';

function getSetCookies(header: string | string[] | undefined): string[] {
  return Array.isArray(header) ? header : header ? [header] : [];
}

function extractCookiePair(header: string | string[] | undefined): string {
  const raw = getSetCookies(header).find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!raw) throw new Error('Expected ff_session Set-Cookie header');
  return raw.split(';')[0];
}

function makeValidWav(): Buffer {
  const buf = Buffer.alloc(44);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(36, 4);
  buf.write('WAVE', 8, 'ascii');
  return buf;
}

function makeSpoofedWebp(): Buffer {
  const buf = Buffer.alloc(32);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(24, 4);
  buf.write('WEBP', 8, 'ascii');
  return buf;
}

function makeValidWebm(): Buffer {
  return Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01]);
}

function makeValidOgg(): Buffer {
  return Buffer.from([0x4f, 0x67, 0x67, 0x53, 0x00, 0x02, 0x00, 0x00]);
}

describe('Gate 3 Security Checks — Hardened Localhost BFF', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  async function bootFreshApp(): Promise<{ built: BuiltApp; cookie: string; csrfToken: string; uploadDir: string }> {
    const dir = mkdtempSync(join(tmpdir(), 'ff-sec-'));
    tempDirs.push(dir);
    const built = await buildApp({
      dataDir: dir,
      curriculum: null,
      geminiApiKey: '',
      rateLimitMax: 1000,
    });
    apps.push(built);
    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    expect(boot.statusCode).toBe(200);
    const cookie = extractCookiePair(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();
    return { built, cookie, csrfToken, uploadDir: built.ctx.uploadDir };
  }

  it('enforces strict 127.0.0.1 host binding and rejects 0.0.0.0 / wildcard / external origins', () => {
    expect(assertLocalhostHost(undefined)).toBe('127.0.0.1');
    expect(assertLocalhostHost('127.0.0.1')).toBe('127.0.0.1');
    expect(() => assertLocalhostHost('0.0.0.0')).toThrow(/127\.0\.0\.1/);
    expect(() => assertLocalhostHost('::')).toThrow(/127\.0\.0\.1/);
    expect(() => assertLocalhostHost('localhost')).toThrow(/127\.0\.0\.1/);
    expect(() => assertLocalhostHost('192.168.1.5')).toThrow(/127\.0\.0\.1/);

    expect(isAllowedLocalOrigin('http://127.0.0.1:5173')).toBe(true);
    expect(isAllowedLocalOrigin('http://127.0.0.1:4321')).toBe(true);
    expect(isAllowedLocalOrigin('https://attacker.example')).toBe(false);
    expect(isAllowedLocalOrigin('http://localhost:5173')).toBe(false);
    expect(isAllowedLocalOrigin(undefined)).toBe(false);
  });

  it('sets HttpOnly + SameSite=Strict session cookie and emits exact SPEC §5.2 CSP & security headers', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'ff-sec-hdr-'));
    tempDirs.push(dir);
    const built = await buildApp({ dataDir: dir, curriculum: null, geminiApiKey: '' });
    apps.push(built);

    const res = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    expect(res.statusCode).toBe(200);

    const cookieHeader = getSetCookies(res.headers['set-cookie']).find((c) => c.startsWith(`${SESSION_COOKIE}=`));
    expect(cookieHeader).toBeDefined();
    expect(cookieHeader).toMatch(/HttpOnly/i);
    expect(cookieHeader).toMatch(/SameSite=Strict/i);
    expect(cookieHeader).toMatch(/Path=\//i);

    const csp = String(res.headers['content-security-policy'] ?? '');
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("style-src 'self' 'unsafe-inline'");
    expect(csp).toContain("img-src 'self' data: blob:");
    expect(csp).toContain("media-src 'self' blob:");
    expect(csp).toContain("connect-src 'self' ws://127.0.0.1:*");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");

    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBe('DENY');
    expect(res.headers['permissions-policy']).toBe('microphone=(self), camera=(), geolocation=()');
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('rejects every POST without valid X-CSRF-Token with 403 Forbidden', async () => {
    const { built, cookie } = await bootFreshApp();
    const postEndpoints = [
      { url: '/api/profile', payload: { displayName: 'Hacker', track: 'flagship' } },
      { url: '/api/coach/analyze', payload: { text: 'hello' } },
      { url: '/api/progress/step', payload: { day: 1, step: 'warmup' } },
      { url: '/api/vault/capture', payload: { wrong: 'a', right: 'b' } },
      { url: '/api/settings/api-key', payload: { apiKey: 'AIzaSyFakeKey12345678901234567890' } },
      { url: '/api/auth/logout', payload: {} },
    ];

    for (const ep of postEndpoints) {
      // Missing CSRF header
      const missing = await built.app.inject({
        method: 'POST',
        url: ep.url,
        headers: { cookie },
        payload: ep.payload,
      });
      expect(missing.statusCode).toBe(403);

      // Wrong CSRF header
      const wrong = await built.app.inject({
        method: 'POST',
        url: ep.url,
        headers: { cookie, [CSRF_HEADER]: 'forged-token-value' },
        payload: ep.payload,
      });
      expect(wrong.statusCode).toBe(403);
    }
  });

  it('enforces GET/POST method allow-list: PUT, DELETE, PATCH, TRACE, OPTIONS, HEAD → 405', async () => {
    const { built, cookie, csrfToken } = await bootFreshApp();
    const disallowed = ['PUT', 'DELETE', 'PATCH', 'TRACE', 'OPTIONS', 'HEAD'] as const;

    for (const method of disallowed) {
      const res = await built.app.inject({
        method: method as unknown as InjectOptions['method'],
        url: '/api/health',
        headers: { cookie, [CSRF_HEADER]: csrfToken },
      });
      expect(res.statusCode).toBe(405);
      expect(res.headers.allow).toBe('GET, POST');
    }
  });

  it('magic-byte audio guard rejects spoofed RIFF+WEBP and >4 MB payloads while accepting valid WebM/WAV/Ogg', async () => {
    expect(detectAudioFormat(makeSpoofedWebp())).toBeNull();
    expect(detectAudioFormat(Buffer.from('<html>not audio</html>'))).toBeNull();
    expect(detectAudioFormat(makeValidWav())?.ext).toBe('wav');
    expect(detectAudioFormat(makeValidWebm())?.ext).toBe('webm');
    expect(detectAudioFormat(makeValidOgg())?.ext).toBe('ogg');

    const { built, cookie, csrfToken } = await bootFreshApp();

    // Spoofed WebP masquerading as audio/wav -> 400
    const spoofed = await built.app.inject({
      method: 'POST',
      url: '/api/audio/evaluate',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: makeSpoofedWebp(),
    });
    expect(spoofed.statusCode).toBe(400);

    // Valid WAV -> 200
    const valid = await built.app.inject({
      method: 'POST',
      url: '/api/audio/evaluate?expected=manager',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: makeValidWav(),
    });
    expect(valid.statusCode).toBe(200);

    // Oversized >4 MB WAV -> 413
    const oversized = Buffer.alloc(MAX_AUDIO_BYTES + 1024);
    makeValidWav().copy(oversized, 0);
    const tooLarge = await built.app.inject({
      method: 'POST',
      url: '/api/audio/evaluate',
      headers: { cookie, [CSRF_HEADER]: csrfToken, 'content-type': 'audio/wav' },
      payload: oversized,
    });
    expect(tooLarge.statusCode).toBe(413);
  });

  it('rejects all upload path traversal attempts', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ff-path-'));
    tempDirs.push(dir);

    expect(() => resolveSafeUploadPath(dir, '../evil.wav')).toThrow();
    expect(() => resolveSafeUploadPath(dir, '..\\evil.wav')).toThrow();
    expect(() => resolveSafeUploadPath(dir, '/etc/passwd')).toThrow();
    expect(() => resolveSafeUploadPath(dir, 'C:\\Windows\\win.ini')).toThrow();
    expect(() => resolveSafeUploadPath(dir, 'clip\0.wav')).toThrow();
    expect(() => resolveSafeUploadPath(dir, 'nested/clip.wav')).toThrow();
    expect(() => resolveSafeUploadPath(dir, '')).toThrow();

    const safe = resolveSafeUploadPath(dir, 'safe-uuid.wav');
    expect(safe).toBe(join(dir, 'safe-uuid.wav'));
  });

  it('safely handles SQL injection metacharacters via strictly parameterized queries', async () => {
    const { built, cookie, csrfToken } = await bootFreshApp();
    const payloadStr = "Maya'); DROP TABLE profiles; --";

    const res = await built.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        displayName: payloadStr,
        city: "' OR '1'='1",
        jobTitle: 'Manager; DELETE FROM fsrs_cards;--',
        track: 'flagship',
      },
    });
    expect(res.statusCode).toBe(200);
    expect(res.json<ProfileDTO>().displayName).toBe(payloadStr);

    // Confirm tables remain intact and data is preserved verbatim
    const bootAgain = await built.app.inject({
      method: 'GET',
      url: '/api/auth/bootstrap',
      headers: { cookie },
    });
    expect(bootAgain.statusCode).toBe(200);
    expect(bootAgain.json<BootstrapResponse>().profile?.displayName).toBe(payloadStr);
  });

  it('never exports api_keys or sessions and rejects backup imports attempting to inject them', async () => {
    const { built, cookie, csrfToken } = await bootFreshApp();
    const secretApiKey = 'AIzaSyTopSecretNeverExportMe123456789';

    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { apiKey: secretApiKey },
    });

    const exportedRes = await built.app.inject({
      method: 'GET',
      url: '/api/backup/export',
      headers: { cookie },
    });
    expect(exportedRes.statusCode).toBe(200);
    expect(exportedRes.body).not.toContain('api_keys');
    expect(exportedRes.body).not.toContain('apiKeys');
    expect(exportedRes.body).not.toContain('sessions');
    expect(exportedRes.body).not.toContain(secretApiKey);
    expect(exportedRes.body).not.toContain('encrypted_key');

    const maliciousImport = {
      format: BACKUP_FORMAT,
      version: 1,
      exportedAt: new Date().toISOString(),
      api_keys: [{ profile_id: 'x', encrypted_key: 'pwn' }],
      sessions: [{ id: 'forged' }],
      profile: {
        displayName: 'Maya',
        city: '',
        jobTitle: '',
        interests: [],
        track: 'flagship',
        onboarded: true,
        diagnosticCompleted: false,
        vocabEmphasis: 'balanced',
        weekWeights: Array.from({ length: 12 }, () => 1),
        startDate: '2026-01-01',
      },
      dayProgress: [],
      fsrsCards: [],
      attemptLogs: [],
    };

    const badImportRes = await built.app.inject({
      method: 'POST',
      url: '/api/backup/import',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: maliciousImport,
    });
    expect(badImportRes.statusCode).toBe(400);

    // Stored key remains intact and untouched
    const settingsRes = await built.app.inject({
      method: 'GET',
      url: '/api/settings',
      headers: { cookie },
    });
    expect(settingsRes.json<{ hasApiKey: boolean }>().hasApiKey).toBe(true);
  });
});
