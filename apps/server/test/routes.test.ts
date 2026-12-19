import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  BASELINE_RESPONSES,
  CSRF_HEADER,
  DIAGNOSTIC_PROMPTS,
  SESSION_COOKIE,
  type AttemptResponse,
  type BackupFile,
  type BootstrapResponse,
  type DayProgressDTO,
  type DiagnosticResult,
  type ProfileDTO,
  type ProfileListResponse,
  type ProgressResponse,
  type SettingsResponse,
  type VaultResponse,
} from '@fluentforge/curriculum';
import { buildApp, type BuiltApp } from '../src/app';

function extractCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing session cookie');
  return found.split(';')[0];
}

describe('FluentForge BFF end-to-end API routes', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  function makeDir(): string {
    const d = mkdtempSync(join(tmpdir(), 'ff-routes-'));
    tempDirs.push(d);
    return d;
  }

  it('runs onboarding (starting with an empty Review Deck), progress/streak, attempts, vault review, diagnostic, and backup round-trip', async () => {
    let currentTime = new Date('2026-03-01T10:00:00.000Z');
    const dir = makeDir();
    const built = await buildApp({
      dataDir: dir,
      curriculum: null,
      geminiApiKey: '',
      now: () => currentTime,
    });
    apps.push(built);

    // Health
    const health = await built.app.inject({ method: 'GET', url: '/api/health' });
    expect(health.statusCode).toBe(200);
    expect(health.json()).toEqual({ ok: true, version: '1.0.0', aiMode: 'offline' });

    // Bootstrap creates default profile
    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    expect(boot.statusCode).toBe(200);
    const cookie = extractCookie(boot.headers['set-cookie']);
    const bootBody = boot.json<BootstrapResponse>();
    expect(bootBody.locked).toBe(false);
    expect(bootBody.profile?.displayName).toBe('Learner');
    expect(bootBody.profile?.onboarded).toBe(false);
    const headers = { cookie, [CSRF_HEADER]: bootBody.csrfToken };

    // Onboarding on flagship track starts with an EMPTY Review Deck (0 pre-loaded cards)
    const profileRes = await built.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers,
      payload: {
        displayName: 'Alex',
        city: 'Lisbon',
        jobTitle: 'Product Designer',
        interests: ['books', 'travel'],
        track: 'flagship',
        completeOnboarding: true,
      },
    });
    expect(profileRes.statusCode).toBe(200);
    const profile = profileRes.json<ProfileDTO>();
    expect(profile.displayName).toBe('Alex');
    expect(profile.onboarded).toBe(true);

    const vault1 = await built.app.inject({ method: 'GET', url: '/api/vault', headers: { cookie } });
    const vaultData = vault1.json<VaultResponse>();
    expect(vaultData.cards).toHaveLength(0);
    expect(vaultData.dueCount).toBe(0);
    expect(vaultData.targetRetention).toBe(0.9);

    // Progress step completion across 2 consecutive days increments XP and streak
    const step1 = await built.app.inject({
      method: 'POST',
      url: '/api/progress/step',
      headers,
      payload: { day: 1, step: 'warmup', score: 95 },
    });
    expect(step1.statusCode).toBe(200);
    expect(step1.json<DayProgressDTO>().xp).toBeGreaterThan(0);

    currentTime = new Date('2026-03-02T10:00:00.000Z');
    await built.app.inject({
      method: 'POST',
      url: '/api/progress/step',
      headers,
      payload: { day: 1, step: 'reading', score: 90 },
    });

    const prog = (await built.app.inject({ method: 'GET', url: '/api/progress', headers: { cookie } })).json<ProgressResponse>();
    expect(prog.streakDays).toBe(2);
    expect(prog.totalXp).toBeGreaterThan(30);
    expect(prog.currentDay).toBe(1);

    // Attempts auto-capture unique mistakes into Error Vault
    const att = await built.app.inject({
      method: 'POST',
      url: '/api/attempts',
      headers,
      payload: {
        source: 'game',
        gameId: 'fossil_hunter',
        day: 1,
        correct: 8,
        total: 10,
        score: 800,
        mistakes: [
          { wrong: 'menager', right: 'manager', note: 'already seeded' },
          { wrong: 'experiance', right: 'experience', note: 'spelled -ence' },
        ],
      },
    });
    expect(att.statusCode).toBe(200);
    expect(att.json<AttemptResponse>().capturedCards).toBe(2);

    // Review first captured vault card
    const vaultAfterCapture = (
      await built.app.inject({ method: 'GET', url: '/api/vault', headers: { cookie } })
    ).json<VaultResponse>();
    expect(vaultAfterCapture.cards).toHaveLength(2);
    const reviewRes = await built.app.inject({
      method: 'POST',
      url: '/api/vault/review',
      headers,
      payload: { cardId: vaultAfterCapture.cards[0].id, rating: 4 },
    });
    expect(reviewRes.statusCode).toBe(200);
    expect(reviewRes.json<{ card: { reps: number } }>().card.reps).toBe(1);

    // Day-0 Diagnostic
    const diagGet = await built.app.inject({ method: 'GET', url: '/api/diagnostic', headers: { cookie } });
    expect(diagGet.statusCode).toBe(200);
    expect(diagGet.json<{ prompts: unknown[] }>().prompts).toHaveLength(10);

    const diagPost = await built.app.inject({
      method: 'POST',
      url: '/api/diagnostic',
      headers,
      payload: {
        answers: DIAGNOSTIC_PROMPTS.map((p) => ({ id: p.id, text: BASELINE_RESPONSES[p.id] ?? '' })),
        useAi: false,
      },
    });
    expect(diagPost.statusCode).toBe(200);
    const diagResult = diagPost.json<DiagnosticResult>();
    expect(diagResult.reports).toHaveLength(10);
    expect(diagResult.plan.weekWeights).toHaveLength(12);
    expect(diagResult.aiUsed).toBe(false);

    // Offline TTS returns 204 No Content
    const ttsRes = await built.app.inject({
      method: 'POST',
      url: '/api/tts',
      headers,
      payload: { text: 'Hello world' },
    });
    expect(ttsRes.statusCode).toBe(204);

    // Backup export + import round-trip
    const exported = (await built.app.inject({ method: 'GET', url: '/api/backup/export', headers: { cookie } })).json<BackupFile>();
    expect(exported.format).toBe('fluentforge-backup');
    expect(exported.profile.displayName).toBe('Alex');
    expect(exported.dayProgress.length).toBeGreaterThanOrEqual(1);
    expect(exported.fsrsCards.length).toBeGreaterThanOrEqual(2);

    const imported = await built.app.inject({
      method: 'POST',
      url: '/api/backup/import',
      headers,
      payload: exported,
    });
    expect(imported.statusCode).toBe(200);
    expect(imported.json<{ imported: { days: number; cards: number; attempts: number } }>().imported.days).toBe(
      exported.dayProgress.length,
    );
  });

  it('masks stored Gemini API keys, recovers gracefully on AES secret rotation, and supports passphrase lock/unlock', async () => {
    const dir = makeDir();
    const rawKey = ['AIza', 'SyA1B2C3D4E5F6G7H8I9J0K1L2M38fQ'].join('');

    const built1 = await buildApp({
      dataDir: dir,
      curriculum: null,
      sessionSecret: 'initial-secret-value-alpha',
      geminiApiKey: '',
    });
    apps.push(built1);

    const boot1 = await built1.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie1 = extractCookie(boot1.headers['set-cookie']);
    const csrf1 = boot1.json<BootstrapResponse>().csrfToken;
    const headers1 = { cookie: cookie1, [CSRF_HEADER]: csrf1 };

    // Store API key and verify masking (never leaks raw key)
    const saveKey = await built1.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: headers1,
      payload: { apiKey: rawKey },
    });
    expect(saveKey.statusCode).toBe(200);
    const settings1 = saveKey.json<SettingsResponse>();
    expect(settings1.hasApiKey).toBe(true);
    expect(settings1.maskedKey).toBe('AIza••••8fQ');
    expect(settings1.keyNeedsReentry).toBe(false);
    expect(saveKey.body).not.toContain(rawKey);

    // Enable passphrase lock, logout, and verify locked bootstrap + unlock flow
    await built1.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: headers1,
      payload: {
        displayName: 'Maya',
        track: 'flagship',
        passphrase: 'correct-horse-battery-staple',
      },
    });

    await built1.app.inject({ method: 'POST', url: '/api/auth/logout', headers: headers1, payload: {} });

    const lockedBoot = await built1.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const preCookie = extractCookie(lockedBoot.headers['set-cookie']);
    const preBody = lockedBoot.json<BootstrapResponse>();
    expect(preBody.locked).toBe(true);
    expect(preBody.profile).toBeNull();

    const wrongUnlock = await built1.app.inject({
      method: 'POST',
      url: '/api/auth/unlock',
      headers: { cookie: preCookie, [CSRF_HEADER]: preBody.csrfToken },
      payload: { passphrase: 'wrong-password' },
    });
    expect(wrongUnlock.statusCode).toBe(401);

    const rightUnlock = await built1.app.inject({
      method: 'POST',
      url: '/api/auth/unlock',
      headers: { cookie: preCookie, [CSRF_HEADER]: preBody.csrfToken },
      payload: { passphrase: 'correct-horse-battery-staple' },
    });
    expect(rightUnlock.statusCode).toBe(200);
    expect(rightUnlock.json<BootstrapResponse>().locked).toBe(false);

    // Close and reopen with rotated SESSION_SECRET -> keyNeedsReentry: true!
    await built1.close();
    apps.pop();

    const built2 = await buildApp({
      dataDir: dir,
      curriculum: null,
      sessionSecret: 'rotated-secret-value-beta',
      geminiApiKey: '',
    });
    apps.push(built2);

    const lockedBoot2 = await built2.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const preCookie2 = extractCookie(lockedBoot2.headers['set-cookie']);
    const preCsrf2 = lockedBoot2.json<BootstrapResponse>().csrfToken;
    const unlocked2 = await built2.app.inject({
      method: 'POST',
      url: '/api/auth/unlock',
      headers: { cookie: preCookie2, [CSRF_HEADER]: preCsrf2 },
      payload: { passphrase: 'correct-horse-battery-staple' },
    });
    const authCookie2 = extractCookie(unlocked2.headers['set-cookie']);
    const authCsrf2 = unlocked2.json<BootstrapResponse>().csrfToken;

    const settings2 = (
      await built2.app.inject({ method: 'GET', url: '/api/settings', headers: { cookie: authCookie2 } })
    ).json<SettingsResponse>();
    expect(settings2.hasApiKey).toBe(false);
    expect(settings2.aiMode).toBe('offline');
    expect(settings2.keyNeedsReentry).toBe(true);

    // Deleting profile clears user data cleanly
    const del = await built2.app.inject({
      method: 'POST',
      url: '/api/profile/delete',
      headers: { cookie: authCookie2, [CSRF_HEADER]: authCsrf2 },
      payload: {},
    });
    expect(del.statusCode).toBe(200);
  });

  it('supports registering multiple saved profiles and switching between them with passphrase enforcement', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'ff-multi-'));
    tempDirs.push(dir);

    const built = await buildApp({ dataDir: dir, curriculum: null, geminiApiKey: '' });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie1 = extractCookie(boot.headers['set-cookie']);
    const csrf1 = boot.json<BootstrapResponse>().csrfToken;

    // Onboard learner #1
    const first = await built.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: { cookie: cookie1, [CSRF_HEADER]: csrf1 },
      payload: { displayName: 'Alex', city: 'Berlin', jobTitle: 'Engineer', track: 'flagship', completeOnboarding: true },
    });
    expect(first.statusCode).toBe(200);
    const alexId = (first.json() as { id: string }).id;

    // Register learner #2 with a passphrase
    const second = await built.app.inject({
      method: 'POST',
      url: '/api/profiles/create',
      headers: { cookie: cookie1, [CSRF_HEADER]: csrf1 },
      payload: {
        displayName: 'Nadia',
        city: 'Toronto',
        jobTitle: 'Designer',
        track: 'custom',
        passphrase: 'secret-passphrase',
        completeOnboarding: true,
      },
    });
    expect(second.statusCode).toBe(200);
    const nadiaBoot = second.json<BootstrapResponse>();
    expect(nadiaBoot.profile?.displayName).toBe('Nadia');
    const cookie2 = extractCookie(second.headers['set-cookie']);

    // List saved profiles returns both
    const list = (await built.app.inject({ method: 'GET', url: '/api/profiles' })).json<ProfileListResponse>();
    expect(list.profiles.map((p) => p.displayName).sort()).toEqual(['Alex', 'Nadia']);

    // Switch back to Alex (unlocked)
    const switchAlex = await built.app.inject({
      method: 'POST',
      url: '/api/profiles/select',
      headers: { cookie: cookie2, [CSRF_HEADER]: nadiaBoot.csrfToken },
      payload: { profileId: alexId },
    });
    expect(switchAlex.statusCode).toBe(200);
    const alexBoot = switchAlex.json<BootstrapResponse>();
    expect(alexBoot.profile?.displayName).toBe('Alex');
    const alexCookie = extractCookie(switchAlex.headers['set-cookie']);

    // Switching to locked Nadia without passphrase fails 401; with right passphrase succeeds 200
    const nadiaId = nadiaBoot.profile!.id;
    const denied = await built.app.inject({
      method: 'POST',
      url: '/api/profiles/select',
      headers: { cookie: alexCookie, [CSRF_HEADER]: alexBoot.csrfToken },
      payload: { profileId: nadiaId },
    });
    expect(denied.statusCode).toBe(401);

    const allowed = await built.app.inject({
      method: 'POST',
      url: '/api/profiles/select',
      headers: { cookie: alexCookie, [CSRF_HEADER]: alexBoot.csrfToken },
      payload: { profileId: nadiaId, passphrase: 'secret-passphrase' },
    });
    expect(allowed.statusCode).toBe(200);
    expect(allowed.json<BootstrapResponse>().profile?.displayName).toBe('Nadia');

    // Saving a Gemini API key under Alex makes AI coaching available to Nadia on the same laptop too
    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie: alexCookie, [CSRF_HEADER]: alexBoot.csrfToken },
      payload: { apiKey: 'ff-test-mock-shared-laptop-key-0001' },
    });
    const nadiaCookie = extractCookie(allowed.headers['set-cookie']);
    const nadiaSettings = (
      await built.app.inject({ method: 'GET', url: '/api/settings', headers: { cookie: nadiaCookie } })
    ).json<SettingsResponse>();
    expect(nadiaSettings.hasApiKey).toBe(true);
    expect(nadiaSettings.aiMode).toBe('online');
  });

  it('persists exact per-user pause/resume bookmarks across server restarts with strict SQLite isolation', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'ff-resume-'));
    tempDirs.push(dir);

    const built1 = await buildApp({ dataDir: dir, curriculum: null, geminiApiKey: '' });
    apps.push(built1);

    // Register User A (Alex): completes Day 1 warmup and pauses mid-Day 1 at 'reading'
    const boot1 = await built1.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookieA = extractCookie(boot1.headers['set-cookie']);
    const csrfA = boot1.json<BootstrapResponse>().csrfToken;
    const profA = await built1.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: { cookie: cookieA, [CSRF_HEADER]: csrfA },
      payload: { displayName: 'Alex', city: 'Berlin', jobTitle: 'Engineer', track: 'flagship', completeOnboarding: true },
    });
    const alexId = (profA.json() as ProfileDTO).id;

    await built1.app.inject({
      method: 'POST',
      url: '/api/progress/step',
      headers: { cookie: cookieA, [CSRF_HEADER]: csrfA },
      payload: { day: 1, step: 'warmup', score: 90 },
    });
    await built1.app.inject({
      method: 'POST',
      url: '/api/progress/position',
      headers: { cookie: cookieA, [CSRF_HEADER]: csrfA },
      payload: { day: 1, step: 'reading' },
    });

    // Register User B (Maya): finishes Day 1 warmup+reading+lab and pauses on Day 2 'lab'
    const profB = await built1.app.inject({
      method: 'POST',
      url: '/api/profiles/create',
      headers: { cookie: cookieA, [CSRF_HEADER]: csrfA },
      payload: { displayName: 'Maya', city: 'Toronto', jobTitle: 'Manager', track: 'flagship', completeOnboarding: true },
    });
    const mayaBoot = profB.json<BootstrapResponse>();
    const mayaId = mayaBoot.profile!.id;
    const cookieB = extractCookie(profB.headers['set-cookie']);
    const csrfB = mayaBoot.csrfToken;

    for (const step of ['warmup', 'reading', 'lab', 'game', 'output', 'review'] as const) {
      await built1.app.inject({
        method: 'POST',
        url: '/api/progress/step',
        headers: { cookie: cookieB, [CSRF_HEADER]: csrfB },
        payload: { day: 1, step, score: 100 },
      });
    }
    await built1.app.inject({
      method: 'POST',
      url: '/api/progress/position',
      headers: { cookie: cookieB, [CSRF_HEADER]: csrfB },
      payload: { day: 2, step: 'lab' },
    });

    // Simulate closing Chrome AND stopping the server completely
    await built1.close();
    apps.pop();

    // Restart a fresh server against the exact same local fluentforge.db on disk
    const built2 = await buildApp({ dataDir: dir, curriculum: null, geminiApiKey: '' });
    apps.push(built2);

    const list = (await built2.app.inject({ method: 'GET', url: '/api/profiles' })).json<ProfileListResponse>();
    const alexSummary = list.profiles.find((p) => p.id === alexId);
    const mayaSummary = list.profiles.find((p) => p.id === mayaId);
    expect(alexSummary).toBeDefined();
    expect(mayaSummary).toBeDefined();
    expect(alexSummary!.lastDay).toBe(1);
    expect(alexSummary!.lastStep).toBe('reading');
    expect(alexSummary!.completedDays).toBe(0);
    expect(mayaSummary!.lastDay).toBe(2);
    expect(mayaSummary!.lastStep).toBe('lab');
    expect(mayaSummary!.completedDays).toBe(1);
    expect(mayaSummary!.totalXp).toBeGreaterThan(alexSummary!.totalXp);

    // Switch to Alex -> restores Alex's exact paused spot (Day 1 · reading), NOT Maya's
    const freshBoot = await built2.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const freshCookie = extractCookie(freshBoot.headers['set-cookie']);
    const freshCsrf = freshBoot.json<BootstrapResponse>().csrfToken;

    const selA = await built2.app.inject({
      method: 'POST',
      url: '/api/profiles/select',
      headers: { cookie: freshCookie, [CSRF_HEADER]: freshCsrf },
      payload: { profileId: alexId },
    });
    const selACookie = extractCookie(selA.headers['set-cookie']);
    const selACsrf = selA.json<BootstrapResponse>().csrfToken;
    const progA = (
      await built2.app.inject({ method: 'GET', url: '/api/progress', headers: { cookie: selACookie } })
    ).json<ProgressResponse>();
    expect(progA.lastDay).toBe(1);
    expect(progA.lastStep).toBe('reading');
    expect(progA.days.filter((d) => d.completed)).toHaveLength(0);

    // Switch to Maya -> restores Maya's exact paused spot (Day 2 · lab) and Day 1 completion
    const selB = await built2.app.inject({
      method: 'POST',
      url: '/api/profiles/select',
      headers: { cookie: selACookie, [CSRF_HEADER]: selACsrf },
      payload: { profileId: mayaId },
    });
    const selBCookie = extractCookie(selB.headers['set-cookie']);
    const progB = (
      await built2.app.inject({ method: 'GET', url: '/api/progress', headers: { cookie: selBCookie } })
    ).json<ProgressResponse>();
    expect(progB.lastDay).toBe(2);
    expect(progB.lastStep).toBe('lab');
    expect(progB.days.filter((d) => d.completed)).toHaveLength(1);
    expect(progB.currentDay).toBe(2);
  });
});
