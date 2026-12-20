import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CSRF_HEADER,
  SESSION_COOKIE,
  type BootstrapResponse,
  type LessonStateResponse,
  type LessonStatesListResponse,
  type ProfileListResponse,
} from '@fluentforge/curriculum';
import { buildApp, type BuiltApp } from '../src/app';

function extractCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing session cookie');
  return found.split(';')[0];
}

describe('Lesson state autosave (REQ-03: progress is never lost)', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  async function start(dir?: string) {
    const dataDir = dir ?? mkdtempSync(join(tmpdir(), 'ff-lesson-'));
    if (!dir) tempDirs.push(dataDir);
    const built = await buildApp({ dataDir, curriculum: null, geminiApiKey: '' });
    apps.push(built);
    return { built, dataDir };
  }

  async function onboard(built: BuiltApp, name: string, create: boolean, prior?: { cookie: string; csrf: string }) {
    let cookie = prior?.cookie;
    let csrf = prior?.csrf;
    if (!cookie) {
      const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
      cookie = extractCookie(boot.headers['set-cookie']);
      csrf = boot.json<BootstrapResponse>().csrfToken;
    }
    const res = await built.app.inject({
      method: 'POST',
      url: create ? '/api/profiles/create' : '/api/profile',
      headers: { cookie, [CSRF_HEADER]: csrf! },
      payload: { displayName: name, city: '', jobTitle: '', interests: [], track: 'flagship', completeOnboarding: true },
    });
    expect(res.statusCode).toBe(200);
    if (create) {
      cookie = extractCookie(res.headers['set-cookie']);
      csrf = res.json<BootstrapResponse>().csrfToken;
    }
    return { cookie: cookie!, csrf: csrf! };
  }

  const sample = {
    lessonId: 'day-1',
    currentSection: 3,
    sectionsDone: [1, 2],
    state: { tf: { '0': true }, typed: { 'rw-0': 'I never drink coffee in the evening.' }, aiDraft: 'I am a night owl.' },
  };

  it('returns an empty state for a new learner, then restores exactly what was saved after a restart', async () => {
    const { built, dataDir } = await start();
    const alex = await onboard(built, 'Alex', false);

    const empty = await built.app.inject({ method: 'GET', url: '/api/lesson-state/day-1', headers: { cookie: alex.cookie } });
    expect(empty.statusCode).toBe(200);
    expect(empty.json<LessonStateResponse>()).toMatchObject({ lessonId: 'day-1', state: null, currentSection: 1, sectionsDone: [] });

    const save = await built.app.inject({
      method: 'POST',
      url: '/api/lesson-state',
      headers: { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf },
      payload: sample,
    });
    expect(save.statusCode).toBe(200);
    expect(save.json<LessonStateResponse>().updatedAt).toBeTruthy();

    // Simulate the server stopping and starting again on the same data folder
    await apps.pop()!.close();
    const restarted = await buildApp({ dataDir, curriculum: null, geminiApiKey: '' });
    apps.push(restarted);

    const loaded = await restarted.app.inject({ method: 'GET', url: '/api/lesson-state/day-1', headers: { cookie: alex.cookie } });
    expect(loaded.statusCode).toBe(200);
    expect(loaded.json<LessonStateResponse>()).toMatchObject(sample);

    const list = (await restarted.app.inject({ method: 'GET', url: '/api/profiles' })).json<ProfileListResponse>();
    expect(list.profiles[0]?.lesson).toMatchObject({ lessonId: 'day-1', currentSection: 3, sectionsDone: 2 });

    // Saving Day 2, Day 43 (Week 7 start), and Day 70 (Week 10 graduation) keeps all 70 lessons available via GET /api/lesson-states
    const saveDay2 = await restarted.app.inject({
      method: 'POST',
      url: '/api/lesson-state',
      headers: { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf },
      payload: { lessonId: 'day-2', currentSection: 2, sectionsDone: [1], state: { matched: ['cancel'] } },
    });
    expect(saveDay2.statusCode).toBe(200);
    const saveDay43 = await restarted.app.inject({
      method: 'POST',
      url: '/api/lesson-state',
      headers: { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf },
      payload: { lessonId: 'day-43', currentSection: 4, sectionsDone: [1, 2, 3], state: { matched: ['land', 'terminal'] } },
    });
    expect(saveDay43.statusCode).toBe(200);
    const saveDay70 = await restarted.app.inject({
      method: 'POST',
      url: '/api/lesson-state',
      headers: { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf },
      payload: { lessonId: 'day-70', currentSection: 5, sectionsDone: [1, 2, 3, 4, 5], state: { aiCompleted: true } },
    });
    expect(saveDay70.statusCode).toBe(200);

    const day43Res = await restarted.app.inject({ method: 'GET', url: '/api/lesson-state/day-43', headers: { cookie: alex.cookie } });
    expect(day43Res.statusCode).toBe(200);
    expect(day43Res.json<LessonStateResponse>()).toMatchObject({ lessonId: 'day-43', currentSection: 4, sectionsDone: [1, 2, 3] });

    const day70Res = await restarted.app.inject({ method: 'GET', url: '/api/lesson-state/day-70', headers: { cookie: alex.cookie } });
    expect(day70Res.statusCode).toBe(200);
    expect(day70Res.json<LessonStateResponse>()).toMatchObject({ lessonId: 'day-70', currentSection: 5, sectionsDone: [1, 2, 3, 4, 5] });

    const allRes = await restarted.app.inject({ method: 'GET', url: '/api/lesson-states', headers: { cookie: alex.cookie } });
    expect(allRes.statusCode).toBe(200);
    const all = allRes.json<LessonStatesListResponse>();
    expect(all.lessons.map((l) => l.lessonId)).toEqual(Array.from({ length: 70 }, (_, i) => `day-${i + 1}`));
    expect(all.lessons[0]?.sectionsDone).toEqual([1, 2]);
    expect(all.lessons[1]?.sectionsDone).toEqual([1]);
    expect(all.lessons[42]?.sectionsDone).toEqual([1, 2, 3]);
    expect(all.lessons[69]?.sectionsDone).toEqual([1, 2, 3, 4, 5]);
    for (let i = 2; i < 70; i++) {
      if (i === 42 || i === 69) continue;
      expect(all.lessons[i]?.sectionsDone).toEqual([]);
    }

    // Backup export + import preserves every saved coursebook lesson state (Defect #3)
    const expRes = await restarted.app.inject({ method: 'GET', url: '/api/backup/export', headers: { cookie: alex.cookie } });
    expect(expRes.statusCode).toBe(200);
    const exported = expRes.json<{ lessonStates?: unknown[] }>();
    expect(exported.lessonStates).toHaveLength(4);
    const impRes = await restarted.app.inject({
      method: 'POST',
      url: '/api/backup/import',
      headers: { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf },
      payload: exported,
    });
    expect(impRes.statusCode).toBe(200);
    const afterImp = (await restarted.app.inject({ method: 'GET', url: '/api/lesson-states', headers: { cookie: alex.cookie } })).json<LessonStatesListResponse>();
    expect(afterImp.lessons[0]?.sectionsDone).toEqual([1, 2]);
    expect(afterImp.lessons[1]?.sectionsDone).toEqual([1]);
    expect(afterImp.lessons[42]?.sectionsDone).toEqual([1, 2, 3]);
    expect(afterImp.lessons[69]?.sectionsDone).toEqual([1, 2, 3, 4, 5]);
  });

  it('keeps each learner’s progress separate', async () => {
    const { built } = await start();
    const alex = await onboard(built, 'Alex', false);
    await built.app.inject({
      method: 'POST',
      url: '/api/lesson-state',
      headers: { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf },
      payload: sample,
    });
    const sam = await onboard(built, 'Sam', true, alex);
    const samState = await built.app.inject({ method: 'GET', url: '/api/lesson-state/day-1', headers: { cookie: sam.cookie } });
    expect(samState.json<LessonStateResponse>().state).toBeNull();
  });

  it('rejects unknown lessons, oversized state, missing CSRF, and anonymous requests', async () => {
    const { built } = await start();
    const alex = await onboard(built, 'Alex', false);
    const headers = { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf };

    const unknown = await built.app.inject({ method: 'POST', url: '/api/lesson-state', headers, payload: { ...sample, lessonId: 'day-99' } });
    expect(unknown.statusCode).toBe(400);

    const huge = await built.app.inject({
      method: 'POST',
      url: '/api/lesson-state',
      headers,
      payload: { ...sample, state: { blob: 'x'.repeat(70_000) } },
    });
    expect(huge.statusCode).toBe(400);

    const noCsrf = await built.app.inject({ method: 'POST', url: '/api/lesson-state', headers: { cookie: alex.cookie }, payload: sample });
    expect(noCsrf.statusCode).toBe(403);

    const anon = await built.app.inject({ method: 'GET', url: '/api/lesson-state/day-1' });
    expect(anon.statusCode).toBe(401);
  });
});
