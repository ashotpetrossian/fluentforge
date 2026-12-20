import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CSRF_HEADER,
  SESSION_COOKIE,
  type BootstrapResponse,
  type RecapListResponse,
} from '@fluentforge/curriculum';
import { buildApp, type BuiltApp } from '../src/app';

function extractCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing session cookie');
  return found.split(';')[0]!;
}

interface QuizAttemptShape {
  attemptNumber: number;
  submittedAt: string;
  score: number;
  total: number;
  pct: number;
  passed: boolean;
  perDay: { day: number; correct: number; total: number }[];
  wrongIds: string[];
}

interface QuizStateShape {
  quizId: string;
  status: 'not_started' | 'in_progress' | 'submitted';
  currentPart: number;
  answers: Record<string, string>;
  attempts: QuizAttemptShape[];
  bestScore: number | null;
  bestPct: number | null;
  passed: boolean;
  updatedAt: string | null;
}

describe('Weekly Checkpoint Quiz routes (/api/quiz-*) & atomic Daily Recap mistake transfer', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  async function start(dir?: string) {
    const dataDir = dir ?? mkdtempSync(join(tmpdir(), 'ff-quiz-'));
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

  it('autosaves drafts across restarts, transfers ALL missed items atomically to Daily Recap, preserves best score on retake, and round-trips via backup', async () => {
    const { built, dataDir } = await start();
    const alex = await onboard(built, 'Alex', false);
    const headers = { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf };

    // 1. Default state for a fresh learner
    const empty = await built.app.inject({ method: 'GET', url: '/api/quiz-state/week-1', headers: { cookie: alex.cookie } });
    expect(empty.statusCode).toBe(200);
    expect(empty.json<QuizStateShape>()).toMatchObject({
      quizId: 'week-1',
      status: 'not_started',
      currentPart: 1,
      answers: {},
      attempts: [],
      bestScore: null,
      bestPct: null,
      passed: false,
      updatedAt: null,
    });

    // 2. Autosave mid-quiz draft and verify persistence across server restart
    const draftSave = await built.app.inject({
      method: 'POST',
      url: '/api/quiz-state',
      headers,
      payload: {
        quizId: 'week-1',
        currentPart: 2,
        answers: { v1: '1', v2: '0', g1: '2' },
      },
    });
    expect(draftSave.statusCode).toBe(200);
    expect(draftSave.json<QuizStateShape>()).toMatchObject({
      quizId: 'week-1',
      status: 'in_progress',
      currentPart: 2,
      answers: { v1: '1', v2: '0', g1: '2' },
    });

    await apps.pop()!.close();
    const restarted = await buildApp({ dataDir, curriculum: null, geminiApiKey: '' });
    apps.push(restarted);

    const afterRestart = await restarted.app.inject({
      method: 'GET',
      url: '/api/quiz-state/week-1',
      headers: { cookie: alex.cookie },
    });
    expect(afterRestart.statusCode).toBe(200);
    expect(afterRestart.json<QuizStateShape>()).toMatchObject({
      status: 'in_progress',
      currentPart: 2,
      answers: { v1: '1', v2: '0', g1: '2' },
    });

    // 3. Submit Attempt #1 (18 / 24 = 75%, passed) with 3 real mistakes -> ALL must transfer to Daily Recap
    const submit1 = await restarted.app.inject({
      method: 'POST',
      url: '/api/quiz-submit',
      headers,
      payload: {
        quizId: 'week-1',
        answers: { v1: '1', g2: '0', f5: 'have went', r1: 'false' },
        score: 21,
        total: 24,
        perDay: [
          { day: 1, correct: 3, total: 3 },
          { day: 2, correct: 2, total: 3 },
          { day: 3, correct: 3, total: 3 },
          { day: 4, correct: 3, total: 3 },
          { day: 5, correct: 2, total: 3 },
          { day: 6, correct: 4, total: 4 },
          { day: 7, correct: 4, total: 5 },
        ],
        missedItems: [
          { questionId: 'g2', lessonId: 'day-2', lastWrong: 'Did you went to the airport?' },
          { questionId: 'f5', lessonId: 'day-5', lastWrong: 'have went' },
          { questionId: 'r4', lessonId: 'day-7', lastWrong: '(No answer)' },
        ],
        correctItems: [{ questionId: 'v1', lessonId: 'day-1' }],
        date: '2026-12-19',
      },
    });
    expect(submit1.statusCode).toBe(200);
    const s1Body = submit1.json<{ quiz: QuizStateShape; recapAdded: number }>();
    expect(s1Body.recapAdded).toBe(3);
    expect(s1Body.quiz).toMatchObject({
      quizId: 'week-1',
      status: 'submitted',
      bestScore: 21,
      bestPct: 88,
      passed: true,
    });
    expect(s1Body.quiz.attempts).toHaveLength(1);
    expect(s1Body.quiz.attempts[0]?.wrongIds).toEqual(['g2', 'f5', 'r4']);

    // Verify ALL 3 mistakes exist in Daily Recap and become due the next calendar day!
    const recapNextDay = (
      await restarted.app.inject({
        method: 'GET',
        url: '/api/recap?today=2026-12-20',
        headers: { cookie: alex.cookie },
      })
    ).json<RecapListResponse>();
    expect(recapNextDay.totalCount).toBe(3);
    expect(recapNextDay.dueCount).toBe(3);
    expect(recapNextDay.shouldSuggestToday).toBe(true);
    expect(recapNextDay.items.map((i) => ({ key: i.itemKey, kind: i.kind, lessonId: i.lessonId, refId: i.refId }))).toEqual(
      expect.arrayContaining([
        { key: 'day-2:quiz:week-1:g2', kind: 'quiz', lessonId: 'day-2', refId: 'week-1:g2' },
        { key: 'day-5:quiz:week-1:f5', kind: 'quiz', lessonId: 'day-5', refId: 'week-1:f5' },
        { key: 'day-7:quiz:week-1:r4', kind: 'quiz', lessonId: 'day-7', refId: 'week-1:r4' },
      ]),
    );

    // 4. Retake preserves attempts, bestScore, bestPct, and passed while resetting active draft
    const retake = await restarted.app.inject({
      method: 'POST',
      url: '/api/quiz-retake',
      headers,
      payload: { quizId: 'week-1' },
    });
    expect(retake.statusCode).toBe(200);
    const afterRetake = retake.json<QuizStateShape>();
    expect(afterRetake).toMatchObject({
      status: 'in_progress',
      currentPart: 1,
      answers: {},
      bestScore: 21,
      bestPct: 88,
      passed: true,
    });
    expect(afterRetake.attempts).toHaveLength(1);

    // 5. Submit Attempt #2 with a lower score (15/24 = 63%): bestScore stays 21 (88%) and fixing g2 clears g2 from Recap
    const submit2 = await restarted.app.inject({
      method: 'POST',
      url: '/api/quiz-submit',
      headers,
      payload: {
        quizId: 'week-1',
        answers: { g2: '1', f5: 'has went' },
        score: 15,
        total: 24,
        perDay: [{ day: 1, correct: 2, total: 3 }],
        missedItems: [{ questionId: 'f5', lessonId: 'day-5', lastWrong: 'has went' }],
        correctItems: [{ questionId: 'g2', lessonId: 'day-2' }],
        date: '2026-12-20',
      },
    });
    expect(submit2.statusCode).toBe(200);
    const s2Body = submit2.json<{ quiz: QuizStateShape; recapAdded: number; recapResolved: number }>();
    expect(s2Body.quiz.bestScore).toBe(21);
    expect(s2Body.quiz.bestPct).toBe(88);
    expect(s2Body.quiz.passed).toBe(true);
    expect(s2Body.quiz.attempts).toHaveLength(2);
    expect(s2Body.recapResolved).toBe(1);

    const recapAfterRetake = (
      await restarted.app.inject({
        method: 'GET',
        url: '/api/recap?today=2026-12-20',
        headers: { cookie: alex.cookie },
      })
    ).json<RecapListResponse>();
    expect(recapAfterRetake.items.map((i) => i.itemKey)).not.toContain('day-2:quiz:week-1:g2');
    const f5Item = recapAfterRetake.items.find((i) => i.itemKey === 'day-5:quiz:week-1:f5');
    expect(f5Item?.missCount).toBe(2);
    expect(f5Item?.missedDate).toBe('2026-12-19');

    // 6. GET /api/quiz-states lists all 11 assessment IDs (Weeks 1–10 + final-exam)
    const listRes = await restarted.app.inject({ method: 'GET', url: '/api/quiz-states', headers: { cookie: alex.cookie } });
    expect(listRes.statusCode).toBe(200);
    expect(listRes.json<{ quizzes: QuizStateShape[] }>().quizzes.map((q) => q.quizId)).toEqual([
      'week-1',
      'week-2',
      'week-3',
      'week-4',
      'week-5',
      'week-6',
      'week-7',
      'week-8',
      'week-9',
      'week-10',
      'final-exam',
    ]);

    // 7. Backup export & import preserves quizStates + quiz recap items
    const expRes = await restarted.app.inject({ method: 'GET', url: '/api/backup/export', headers: { cookie: alex.cookie } });
    expect(expRes.statusCode).toBe(200);
    const exported = expRes.json<{ quizStates?: unknown[]; recapItems?: unknown[] }>();
    expect(exported.quizStates).toHaveLength(1);
    expect(exported.recapItems).toHaveLength(2);

    const impRes = await restarted.app.inject({ method: 'POST', url: '/api/backup/import', headers, payload: exported });
    expect(impRes.statusCode).toBe(200);

    const afterImp = (
      await restarted.app.inject({ method: 'GET', url: '/api/quiz-state/week-1', headers: { cookie: alex.cookie } })
    ).json<QuizStateShape>();
    expect(afterImp.bestScore).toBe(21);
    expect(afterImp.attempts).toHaveLength(2);
  });

  it('isolates quiz states & recap items across learners and enforces auth, CSRF, and input validation', async () => {
    const { built } = await start();
    const alex = await onboard(built, 'Alex', false);
    const alexHeaders = { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf };

    await built.app.inject({
      method: 'POST',
      url: '/api/quiz-submit',
      headers: alexHeaders,
      payload: {
        quizId: 'week-1',
        answers: { v1: '0' },
        score: 20,
        total: 24,
        perDay: [],
        missedItems: [{ questionId: 'v1', lessonId: 'day-1', lastWrong: 'wrong' }],
        correctItems: [],
        date: '2026-12-19',
      },
    });

    const sam = await onboard(built, 'Sam', true, alex);
    const samQuiz = (
      await built.app.inject({ method: 'GET', url: '/api/quiz-state/week-1', headers: { cookie: sam.cookie } })
    ).json<QuizStateShape>();
    expect(samQuiz.status).toBe('not_started');
    expect(samQuiz.attempts).toHaveLength(0);

    const samRecap = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-20', headers: { cookie: sam.cookie } })
    ).json<RecapListResponse>();
    expect(samRecap.totalCount).toBe(0);

    // Validation & security checks
    expect((await built.app.inject({ method: 'GET', url: '/api/quiz-state/week-99', headers: { cookie: alex.cookie } })).statusCode).toBe(404);
    expect(
      (await built.app.inject({ method: 'POST', url: '/api/quiz-state', headers: alexHeaders, payload: { quizId: 'week-99', currentPart: 1, answers: {} } }))
        .statusCode,
    ).toBe(400);
    expect(
      (
        await built.app.inject({
          method: 'POST',
          url: '/api/quiz-submit',
          headers: alexHeaders,
          payload: { quizId: 'week-1', answers: {}, score: 30, total: 24, perDay: [], missedItems: [], correctItems: [] },
        })
      ).statusCode,
    ).toBe(400);
    expect(
      (await built.app.inject({ method: 'POST', url: '/api/quiz-state', headers: { cookie: alex.cookie }, payload: { quizId: 'week-1', currentPart: 1, answers: {} } }))
        .statusCode,
    ).toBe(403);
    expect((await built.app.inject({ method: 'GET', url: '/api/quiz-states' })).statusCode).toBe(401);
  });

  it('supports Weeks 7–10 checkpoint quizzes (week-7..week-10) including Day 43–70 recap transfer', async () => {
    const { built } = await start();
    const alex = await onboard(built, 'Alex', false);
    const headers = { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf };

    const w710: { quizId: string; lessonId: string; day: number }[] = [
      { quizId: 'week-7', lessonId: 'day-43', day: 43 },
      { quizId: 'week-8', lessonId: 'day-52', day: 52 },
      { quizId: 'week-9', lessonId: 'day-61', day: 61 },
      { quizId: 'week-10', lessonId: 'day-70', day: 70 },
    ];

    for (const q of w710) {
      const init = await built.app.inject({ method: 'GET', url: `/api/quiz-state/${q.quizId}`, headers: { cookie: alex.cookie } });
      expect(init.statusCode).toBe(200);
      expect(init.json<QuizStateShape>()).toMatchObject({ quizId: q.quizId, status: 'not_started' });

      const draft = await built.app.inject({
        method: 'POST',
        url: '/api/quiz-state',
        headers,
        payload: { quizId: q.quizId, currentPart: 2, answers: { v1: '0' } },
      });
      expect(draft.statusCode).toBe(200);
      expect(draft.json<QuizStateShape>().status).toBe('in_progress');

      const submit = await built.app.inject({
        method: 'POST',
        url: '/api/quiz-submit',
        headers,
        payload: {
          quizId: q.quizId,
          answers: { v1: '0', g1: '2' },
          score: 22,
          total: 24,
          perDay: [{ day: q.day, correct: 3, total: 4 }],
          missedItems: [{ questionId: 'g1', lessonId: q.lessonId, lastWrong: 'sample wrong answer' }],
          correctItems: [{ questionId: 'v1', lessonId: q.lessonId }],
          date: '2026-12-20',
        },
      });
      expect(submit.statusCode).toBe(200);
      const body = submit.json<{ quiz: QuizStateShape; recapAdded: number }>();
      expect(body.quiz).toMatchObject({ quizId: q.quizId, status: 'submitted', bestScore: 22, passed: true });
      expect(body.recapAdded).toBe(1);
    }

    const recap = (
      await built.app.inject({
        method: 'GET',
        url: '/api/recap?today=2026-12-21',
        headers: { cookie: alex.cookie },
      })
    ).json<RecapListResponse>();
    expect(recap.totalCount).toBe(4);
    expect(recap.items.map((i) => i.itemKey)).toEqual(
      expect.arrayContaining([
        'day-43:quiz:week-7:g1',
        'day-52:quiz:week-8:g1',
        'day-61:quiz:week-9:g1',
        'day-70:quiz:week-10:g1',
      ]),
    );
  });

  it('supports Final 10-Week B1 Graduation Exam (final-exam) with 50-question perDay payload, Recap transfer, retake, and backup round-trip', async () => {
    const { built } = await start();
    const alex = await onboard(built, 'Alex', false);
    const headers = { cookie: alex.cookie, [CSRF_HEADER]: alex.csrf };

    const init = await built.app.inject({ method: 'GET', url: '/api/quiz-state/final-exam', headers: { cookie: alex.cookie } });
    expect(init.statusCode).toBe(200);
    expect(init.json<QuizStateShape>()).toMatchObject({ quizId: 'final-exam', status: 'not_started' });

    const draft = await built.app.inject({
      method: 'POST',
      url: '/api/quiz-state',
      headers,
      payload: { quizId: 'final-exam', currentPart: 2, answers: { v1: '0', g1: '1' } },
    });
    expect(draft.statusCode).toBe(200);
    expect(draft.json<QuizStateShape>()).toMatchObject({ quizId: 'final-exam', status: 'in_progress', currentPart: 2 });

    // Submit 50-question exam with 45 unique perDay entries (>14) spanning Days 1–70
    const perDay = Array.from({ length: 45 }, (_, i) => ({ day: i + 1, correct: i < 42 ? 1 : 0, total: 1 }));
    const submit = await built.app.inject({
      method: 'POST',
      url: '/api/quiz-submit',
      headers,
      payload: {
        quizId: 'final-exam',
        answers: { v1: '0', v3: '0', f9: 'wrong', r1: 'true' },
        score: 47,
        total: 50,
        perDay,
        missedItems: [
          { questionId: 'r1', lessonId: 'day-6', lastWrong: 'True' },
          { questionId: 'v3', lessonId: 'day-19', lastWrong: 'exhausted' },
          { questionId: 'f9', lessonId: 'day-52', lastWrong: 'wrong' },
        ],
        correctItems: [{ questionId: 'v1', lessonId: 'day-5' }],
        date: '2026-12-20',
      },
    });
    expect(submit.statusCode).toBe(200);
    const sBody = submit.json<{ quiz: QuizStateShape; recapAdded: number }>();
    expect(sBody.quiz).toMatchObject({
      quizId: 'final-exam',
      status: 'submitted',
      bestScore: 47,
      bestPct: 94,
      passed: true,
    });
    expect(sBody.recapAdded).toBe(3);

    const recap = (
      await built.app.inject({ method: 'GET', url: '/api/recap?today=2026-12-21', headers: { cookie: alex.cookie } })
    ).json<RecapListResponse>();
    expect(recap.items.map((i) => i.itemKey)).toEqual(
      expect.arrayContaining([
        'day-6:quiz:final-exam:r1',
        'day-19:quiz:final-exam:v3',
        'day-52:quiz:final-exam:f9',
      ]),
    );

    const retake = await built.app.inject({
      method: 'POST',
      url: '/api/quiz-retake',
      headers,
      payload: { quizId: 'final-exam' },
    });
    expect(retake.statusCode).toBe(200);
    expect(retake.json<QuizStateShape>()).toMatchObject({
      status: 'in_progress',
      bestScore: 47,
      bestPct: 94,
      passed: true,
    });

    const exp = await built.app.inject({ method: 'GET', url: '/api/backup/export', headers: { cookie: alex.cookie } });
    expect(exp.statusCode).toBe(200);
    const imp = await built.app.inject({ method: 'POST', url: '/api/backup/import', headers, payload: exp.json() });
    expect(imp.statusCode).toBe(200);
  });
});
