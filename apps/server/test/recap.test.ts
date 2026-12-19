import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CSRF_HEADER,
  SESSION_COOKIE,
  type BootstrapResponse,
  type RecapListResponse,
  type RecapRecordResponse,
  type RecapResolveResponse,
} from '@fluentforge/curriculum';
import { buildApp, type BuiltApp } from '../src/app';

function extractCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing ff_session cookie');
  return found.split(';')[0]!;
}

describe('Daily Recap (/api/recap/*) — real mistakes, once-daily next-day suggestion, and instant clearing', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  async function bootApp() {
    const dir = mkdtempSync(join(tmpdir(), 'ff-recap-'));
    tempDirs.push(dir);
    const built = await buildApp({ dataDir: dir, curriculum: null, geminiApiKey: '' });
    apps.push(built);
    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractCookie(boot.headers['set-cookie']);
    const csrf = boot.json<BootstrapResponse>().csrfToken;
    await built.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: { cookie, [CSRF_HEADER]: csrf },
      payload: { displayName: 'Alex', track: 'flagship', completeOnboarding: true },
    });
    return { built, cookie, csrf };
  }

  it('collects real mistakes, ignores case/punctuation-only fixes, suggests once per next day, resolves on mastery, and isolates learners', async () => {
    const { built, cookie, csrf } = await bootApp();
    const headers = { cookie, [CSRF_HEADER]: csrf };

    // 1) Case/punctuation-only AI Coach fix is NEVER collected
    const caseOnly = await built.app.inject({
      method: 'POST',
      url: '/api/recap/record',
      headers,
      payload: {
        lessonId: 'day-4',
        kind: 'interview',
        refId: 'nothing',
        lastWrong: 'nothing',
        payload: { original: 'nothing', natural: 'Nothing.', reason: 'Capitalize sentence.' },
        date: '2026-12-19',
      },
    });
    expect(caseOnly.statusCode).toBe(200);
    expect(caseOnly.json<RecapRecordResponse>().recorded).toBe(false);

    // 2) Record two real mistakes on 2026-12-19
    const rec1 = await built.app.inject({
      method: 'POST',
      url: '/api/recap/record',
      headers,
      payload: {
        lessonId: 'day-4',
        kind: 'rw',
        refId: '0',
        lastWrong: 'The coastal town is more quieter than the city.',
        date: '2026-12-19',
      },
    });
    expect(rec1.statusCode).toBe(200);
    const r1Body = rec1.json<RecapRecordResponse>();
    expect(r1Body.recorded).toBe(true);
    expect(r1Body.item?.itemKey).toBe('day-4:rw:0');

    const rec2 = await built.app.inject({
      method: 'POST',
      url: '/api/recap/record',
      headers,
      payload: {
        lessonId: 'day-4',
        kind: 'interview',
        refId: 'more quieter',
        lastWrong: 'more quieter',
        payload: {
          original: 'more quieter',
          natural: 'quieter',
          reason: 'Never use more before quieter.',
        },
        date: '2026-12-19',
      },
    });
    expect(rec2.statusCode).toBe(200);
    expect(rec2.json<RecapRecordResponse>().recorded).toBe(true);

    // 3) Same day (2026-12-19): totalCount=2, dueCount=0, shouldSuggestToday=false
    const sameDay = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-19', headers: { cookie } })
    ).json<RecapListResponse>();
    expect(sameDay.totalCount).toBe(2);
    expect(sameDay.dueCount).toBe(0);
    expect(sameDay.shouldSuggestToday).toBe(false);

    // 4) Next day (2026-12-20): dueCount=2, shouldSuggestToday=true
    const nextDay = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-20', headers: { cookie } })
    ).json<RecapListResponse>();
    expect(nextDay.dueCount).toBe(2);
    expect(nextDay.shouldSuggestToday).toBe(true);

    // Re-missing the same item on 2026-12-20 increments missCount and keeps earliest missedDate (2026-12-19) so it stays due!
    const reMiss = (
      await built.app.inject({
        method: 'POST',
        url: '/api/recap/record',
        headers,
        payload: { lessonId: 'day-4', kind: 'rw', refId: '0', lastWrong: 'wrong again', date: '2026-12-20' },
      })
    ).json<RecapRecordResponse>();
    expect(reMiss.item?.missCount).toBe(2);
    expect(reMiss.item?.missedDate).toBe('2026-12-19');

    // 5) Marking prompt seen on 2026-12-20 ensures suggestion will NOT repeat again on 2026-12-20
    const seen = await built.app.inject({
      method: 'POST',
      url: '/api/recap/prompt-seen',
      headers,
      payload: { date: '2026-12-20' },
    });
    expect(seen.statusCode).toBe(200);
    const sameNextDayAfterSeen = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-20', headers: { cookie } })
    ).json<RecapListResponse>();
    expect(sameNextDayAfterSeen.shouldSuggestToday).toBe(false);
    expect(sameNextDayAfterSeen.lastPromptDate).toBe('2026-12-20');

    // Following day (2026-12-21): still unresolved -> suggests once again!
    const dayAfter = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-21', headers: { cookie } })
    ).json<RecapListResponse>();
    expect(dayAfter.shouldSuggestToday).toBe(true);

    // 6) Resolving item removes it permanently from the list
    const resolved = (
      await built.app.inject({
        method: 'POST',
        url: '/api/recap/resolve',
        headers,
        payload: { itemKey: 'day-4:rw:0' },
      })
    ).json<RecapResolveResponse>();
    expect(resolved).toEqual({ resolved: true, remaining: 1 });

    // 7) Backup export + import preserves remaining recap items
    const exp = await built.app.inject({ method: 'GET', url: '/api/backup/export', headers: { cookie } });
    expect(exp.statusCode).toBe(200);
    expect(exp.json<{ recapItems?: unknown[] }>().recapItems).toHaveLength(1);
    const imp = await built.app.inject({ method: 'POST', url: '/api/backup/import', headers, payload: exp.json() });
    expect(imp.statusCode).toBe(200);

    // 8) Multi-learner isolation: Sam starts with 0 recap items and cannot resolve Alex's item
    const samCreate = await built.app.inject({
      method: 'POST',
      url: '/api/profiles/create',
      headers,
      payload: { displayName: 'Sam', track: 'flagship', completeOnboarding: true },
    });
    const samCookie = extractCookie(samCreate.headers['set-cookie']);
    const samCsrf = samCreate.json<BootstrapResponse>().csrfToken;
    const samList = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-21', headers: { cookie: samCookie } })
    ).json<RecapListResponse>();
    expect(samList.totalCount).toBe(0);
    expect(samList.shouldSuggestToday).toBe(false);

    const crossResolve = (
      await built.app.inject({
        method: 'POST',
        url: '/api/recap/resolve',
        headers: { cookie: samCookie, [CSRF_HEADER]: samCsrf },
        payload: { itemKey: 'day-4:interview:more quieter' },
      })
    ).json<RecapResolveResponse>();
    expect(crossResolve.resolved).toBe(false);

    // 9) CSRF and auth enforcement
    const noCsrf = await built.app.inject({
      method: 'POST',
      url: '/api/recap/prompt-seen',
      headers: { cookie },
      payload: { date: '2026-12-21' },
    });
    expect(noCsrf.statusCode).toBe(403);

    const anon = await built.app.inject({ method: 'GET', url: '/api/recap' });
    expect(anon.statusCode).toBe(401);
  });
});
