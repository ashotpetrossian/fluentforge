import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CSRF_HEADER,
  SESSION_COOKIE,
  type BootstrapResponse,
  type LessonId,
  type LessonInterviewResponse,
  type LessonInterviewTurn,
} from '@fluentforge/curriculum';
import type { AiClient } from '../src/ai/client';
import { INTERVIEW_MODEL_CASCADE } from '../src/ai/models';
import { buildApp, type BuiltApp } from '../src/app';

function extractSessionCookie(setCookie: string | string[] | undefined): string {
  const list = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  const found = list.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!found) throw new Error('Missing ff_session Set-Cookie header');
  return found.split(';')[0]!;
}

describe('Section 5 Goal-Driven Spoken AI Coach Interview (/api/ai/lesson-interview)', () => {
  const tempDirs: string[] = [];
  const apps: BuiltApp[] = [];

  afterEach(async () => {
    while (apps.length) await apps.pop()!.close();
    while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
  });

  function makeTempDir(): string {
    const dir = mkdtempSync(join(tmpdir(), 'ff-interview-test-'));
    tempDirs.push(dir);
    return dir;
  }

  it('forwards learner enjoyment topics (REQ-01), prevents premature completion on turn 1, cascades on 429, and enforces closing sign-off when goals are met', async () => {
    const seenPrompts: string[] = [];
    const seenModels: string[] = [];
    const seenMaxTokens: number[] = [];
    const seenTimeouts: Array<number | undefined> = [];
    let attempt = 0;

    const mockClient: AiClient = {
      async generateStructuredText(params) {
        seenModels.push(params.model);
        seenMaxTokens.push(params.maxOutputTokens);
        seenTimeouts.push(params.timeoutMs);
        seenPrompts.push(params.prompt);
        attempt++;
        // First call simulates 429 on fast primary model to verify free-tier cascade
        if (attempt === 1 && params.model === INTERVIEW_MODEL_CASCADE[0]) {
          const err = new Error('429 RESOURCE_EXHAUSTED') as Error & { status: number };
          err.status = 429;
          throw err;
        }
        const parsedPrompt = JSON.parse(params.prompt) as { mustCompleteNow: boolean };
        if (!parsedPrompt.mustCompleteNow) {
          // Even if the model tries to return completed: true early, the server MUST override it!
          return JSON.stringify({
            coachReply: 'Nice routine! How often do you stay up late watching movies?',
            corrections: [
              {
                original: 'I always am sleepy',
                natural: 'I am always sleepy',
                reason: 'Put frequency adverbs after am / is / are.',
              },
            ],
            suggestion: 'I am usually full of energy after breakfast.',
            completed: true,
            closingNote: 'Premature note that must be stripped.',
          });
        }
        return JSON.stringify({
          coachReply: 'You described your routine clearly and used great vocabulary. Great work today! See you in Day 2!',
          corrections: [],
          suggestion: 'I rarely take a nap on busy weekdays.',
          completed: true,
          closingNote: 'All Day 1 speaking goals complete!',
        });
      },
      async synthesizeTts() {
        return Buffer.alloc(44);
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
      aiClientFactory: () => mockClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    await built.app.inject({
      method: 'POST',
      url: '/api/profile',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        displayName: 'Alex',
        interests: ['Movies & TV Series', 'Cooking & Cafes'],
        track: 'flagship',
        completeOnboarding: true,
      },
    });
    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { apiKey: 'ff-test-mock-interview-key-0001' },
    });

    const history: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Are you an early bird or a night owl, and what time do you usually wake up?' },
    ];

    // Turn 1: model tries to close early, server forces completed=false and verifies 429 cascade + REQ-01 interests
    const turn1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-1',
        history,
        learnerReply: "I'm a night owl and I always am sleepy when I wake up early.",
      },
    });
    expect(turn1.statusCode).toBe(200);
    const body1 = turn1.json<LessonInterviewResponse>();
    expect(body1.source).toBe('ai');
    expect(body1.model).toBe(INTERVIEW_MODEL_CASCADE[1]);
    expect(seenModels.slice(0, 2)).toEqual([INTERVIEW_MODEL_CASCADE[0], INTERVIEW_MODEL_CASCADE[1]]);
    expect(seenMaxTokens[0]).toBeGreaterThanOrEqual(2048);
    expect(seenTimeouts[0]).toBeGreaterThan(0);
    expect(seenPrompts[0]).toContain('Movies & TV Series');
    expect(seenPrompts[0]).toContain('Cooking & Cafes');
    expect(body1.completed).toBe(false);
    expect(body1.closingNote).toBeNull();
    expect(body1.corrections[0]?.natural).toBe('I am always sleepy');
    expect(body1.metrics.turnsCompleted).toBe(1);

    history.push({ role: 'learner', text: "I'm a night owl and I always am sleepy when I wake up early." });
    history.push({ role: 'coach', text: body1.coachReply });
    history.push({ role: 'learner', text: 'I usually stay up late watching movies, so I rarely set an alarm on weekends.' });
    history.push({ role: 'coach', text: 'What gives you energy during the afternoon?' });

    // Turn 3: all Day 1 metrics satisfied (3 turns, >=3 frequency adverbs, >=2 vocab words) -> must complete & sign off!
    const turn3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-1',
        history,
        learnerReply: 'I often go for a short walk because it gives me energy and I never take a nap.',
      },
    });
    expect(turn3.statusCode).toBe(200);
    const body3 = turn3.json<LessonInterviewResponse>();
    expect(body3.metrics.turnsCompleted).toBe(3);
    expect(body3.metrics.grammarMet).toBe(true);
    expect(body3.metrics.vocabMet).toBe(true);
    expect(body3.metrics.goalSatisfied).toBe(true);
    expect(body3.completed).toBe(true);
    expect(body3.coachReply).toContain('See you in Day 2!');
    expect(body3.closingNote).toBeTruthy();
  });

  it('runs a complete deterministic Day 2 Past Simple offline interview with corrections, didn’t check, and clean closing sign-off', async () => {
    const built = await buildApp({
      dataDir: makeTempDir(),
      curriculum: null,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    const history: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Where did you go, and what did you originally plan to do?' },
    ];

    // Turn 1 with deliberate grammar mistake ("didn't went" + "meeted")
    const r1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-2',
        history,
        learnerReply: "Last summer I booked a flight to Boston, and I meeted a passenger at the gate.",
      },
    });
    expect(r1.statusCode).toBe(200);
    const b1 = r1.json<LessonInterviewResponse>();
    expect(b1.source).toBe('local');
    expect(b1.completed).toBe(false);
    expect(b1.corrections.some((c) => c.original.toLowerCase() === 'meeted' && c.natural === 'met')).toBe(true);
    expect(b1.metrics.grammarExtraRequired).toBe(true);
    expect(b1.metrics.grammarExtraMet).toBe(false);

    history.push({ role: 'learner', text: 'Last summer I booked a flight to Boston, and I meeted a passenger at the gate.' });
    history.push({ role: 'coach', text: b1.coachReply });

    // Turn 2: adds didn't + deliberate mistake "didn't went"
    const r2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-2',
        history,
        learnerReply: "The airline canceled our flight, so we didn't went on schedule and felt disappointed.",
      },
    });
    expect(r2.statusCode).toBe(200);
    const b2 = r2.json<LessonInterviewResponse>();
    expect(b2.completed).toBe(false);
    expect(b2.metrics.grammarExtraMet).toBe(true);
    expect(b2.corrections.some((c) => c.natural.toLowerCase() === "didn't go")).toBe(true);

    history.push({ role: 'learner', text: "The airline canceled our flight, so we didn't went on schedule and felt disappointed." });
    history.push({ role: 'coach', text: b2.coachReply });

    // Turn 3: hits all Day 2 metrics -> closes cleanly with "See you next lesson!"
    const r3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-2',
        history,
        learnerReply: 'We decided to rent a car for a fun road trip, and we made great memories together.',
      },
    });
    expect(r3.statusCode).toBe(200);
    const b3 = r3.json<LessonInterviewResponse>();
    expect(b3.metrics.goalSatisfied).toBe(true);
    expect(b3.completed).toBe(true);
    expect(b3.coachReply).toContain('See you in Day 3!');
    expect(b3.closingNote).toBeTruthy();

    // Regression: lesson vocabulary like "sleepy" must never be falsely flagged as a spelling error
    const day1Res = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-1',
        history: [{ role: 'coach', text: 'Are you an early bird or a night owl?' }],
        learnerReply: "I'm a night owl, and I always am sleepy when I wake up early.",
      },
    });
    expect(day1Res.statusCode).toBe(200);
    const day1Body = day1Res.json<LessonInterviewResponse>();
    expect(day1Body.corrections).toHaveLength(1);
    expect(day1Body.corrections[0]?.natural.toLowerCase()).toBe('i am always');
  });

  it('never corrects lowercase/uppercase letters or punctuation and always replies on Turn 2 even if Gemini returns null corrections or stalls', async () => {
    let callNum = 0;
    const trickyClient: AiClient = {
      async generateStructuredText(params) {
        callNum++;
        // Turn 1: Gemini tries to nitpick capitalization ("nothing" -> "Nothing")
        if (callNum === 1) {
          return JSON.stringify({
            coachReply: 'No problem! What did you plan to do last weekend?',
            corrections: [
              { original: 'nothing', natural: 'Nothing', reason: 'Start the sentence with a capital letter.' },
              { original: 'i stayed home', natural: 'I stayed home.', reason: 'Capitalize I and add a period.' },
            ],
            suggestion: 'I planned to visit a friend, but it rained.',
            completed: false,
            closingNote: null,
          });
        }
        // Turn 2: first model throws timeout/abort, second returns corrections: null wrapped in prose
        if (callNum === 2) {
          throw new Error(`Timeout after ${params.timeoutMs ?? 0}ms`);
        }
        return 'Here is the JSON:\n{"coachReply":"Oh no, rain can ruin outdoor plans! Did you stay inside or find another plan?","corrections":null,"suggestion":"It rained all day, so we didn\'t go to the park.","completed":false,"closingNote":null}';
      },
      async synthesizeTts() {
        return Buffer.alloc(44);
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
      aiClientFactory: () => trickyClient,
    });
    apps.push(built);

    const boot = await built.app.inject({ method: 'GET', url: '/api/auth/bootstrap' });
    const cookie = extractSessionCookie(boot.headers['set-cookie']);
    const { csrfToken } = boot.json<BootstrapResponse>();

    // Offline check first: lowercase "nothing" must produce ZERO capitalization corrections
    const offlineLower = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-2',
        history: [{ role: 'coach', text: 'Where did you go, and what did you originally plan to do?' }],
        learnerReply: 'nothing',
      },
    });
    expect(offlineLower.statusCode).toBe(200);
    expect(offlineLower.json<LessonInterviewResponse>().corrections).toEqual([]);

    // Now enable online key and test Turn 1 + Turn 2
    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: { apiKey: 'ff-test-mock-interview-regression-0002' },
    });

    const t1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-2',
        history: [{ role: 'coach', text: 'Where did you go, and what did you originally plan to do?' }],
        learnerReply: 'nothing',
      },
    });
    expect(t1.statusCode).toBe(200);
    const b1 = t1.json<LessonInterviewResponse>();
    expect(b1.source).toBe('ai');
    // Both capitalization/punctuation-only nitpicks MUST be stripped
    expect(b1.corrections).toEqual([]);

    // Turn 2: first model times out -> cascades to next model -> parses null corrections cleanly and replies!
    const t2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-2',
        history: [
          { role: 'coach', text: 'Where did you go, and what did you originally plan to do?' },
          { role: 'learner', text: 'nothing' },
          { role: 'coach', text: b1.coachReply },
        ],
        learnerReply: 'i planned to visit a park with friends, but it rained heavily',
      },
    });
    expect(t2.statusCode).toBe(200);
    const b2 = t2.json<LessonInterviewResponse>();
    expect(b2.source).toBe('ai');
    expect(b2.coachReply).toContain('rain');
    expect(b2.corrections).toEqual([]);

    // Day 3 offline interview: catches going to + -ing, checks Present Continuous fixed arrangement, and closes with "See you next lesson!"
    const day3History: LessonInterviewTurn[] = [
      { role: 'coach', text: "What is one thing you're going to do or change soon?" },
    ];
    const d3Turn1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-3',
        history: day3History,
        learnerReply: "Next month I'm going to packing my books and save money in a new neighborhood.",
      },
    });
    expect(d3Turn1.statusCode).toBe(200);
    // Delete key temporarily to verify deterministic Day 3 offline coach path cleanly
    await built.app.inject({
      method: 'POST',
      url: '/api/settings/api-key/delete',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
    });
    const d3Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-3',
        history: day3History,
        learnerReply: "Next month I'm going to packing my books and save money in a new neighborhood.",
      },
    });
    const d3b1 = d3Off1.json<LessonInterviewResponse>();
    expect(d3b1.source).toBe('local');
    expect(d3b1.corrections.some((c) => c.natural.toLowerCase() === 'going to pack')).toBe(true);
    expect(d3b1.metrics.grammarExtraRequired).toBe(true);
    expect(d3b1.metrics.grammarExtraMet).toBe(false);

    day3History.push({ role: 'learner', text: "Next month I'm going to pack my books and save money in a new neighborhood." });
    day3History.push({ role: 'coach', text: d3b1.coachReply });
    const d3Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-3',
        history: day3History,
        learnerReply: "On Saturday evening I'm meeting my sister, and we're inviting two friends over.",
      },
    });
    const d3b2 = d3Off2.json<LessonInterviewResponse>();
    expect(d3b2.metrics.grammarExtraMet).toBe(true);
    expect(d3b2.completed).toBe(false);

    day3History.push({ role: 'learner', text: "On Saturday evening I'm meeting my sister, and we're inviting two friends over." });
    day3History.push({ role: 'coach', text: d3b2.coachReply });
    const d3Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-3',
        history: day3History,
        learnerReply: "I'm going to sign up for a class next week, and I'm really looking forward to reaching my goal.",
      },
    });
    const d3b3 = d3Off3.json<LessonInterviewResponse>();
    expect(d3b3.metrics.goalSatisfied).toBe(true);
    expect(d3b3.completed).toBe(true);
    expect(d3b3.coachReply).toContain('See you in Day 4!');

    // Day 4 offline interview: catches double comparative + "then -> than", requires superlative, closes with "See you next lesson!"
    const day4History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Which two places would you compare, and how is one better or more convenient than the other?' },
    ];
    const d4Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-4',
        history: day4History,
        learnerReply: 'My coastal town is more quieter then downtown, and it is more affordable.',
      },
    });
    expect(d4Off1.statusCode).toBe(200);
    const d4b1 = d4Off1.json<LessonInterviewResponse>();
    expect(d4b1.source).toBe('local');
    expect(d4b1.corrections.some((c) => c.natural.toLowerCase() === 'quieter')).toBe(true);
    expect(d4b1.corrections.some((c) => c.natural.toLowerCase() === 'quieter than')).toBe(true);
    expect(d4b1.metrics.grammarExtraRequired).toBe(true);
    expect(d4b1.metrics.grammarExtraMet).toBe(false);

    day4History.push({ role: 'learner', text: 'My coastal town is quieter than downtown, and it is more affordable.' });
    day4History.push({ role: 'coach', text: d4b1.coachReply });
    const d4Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-4',
        history: day4History,
        learnerReply: 'The local park near the sea has the best atmosphere and the most peaceful scenery.',
      },
    });
    const d4b2 = d4Off2.json<LessonInterviewResponse>();
    expect(d4b2.metrics.grammarExtraMet).toBe(true);
    expect(d4b2.completed).toBe(false);

    day4History.push({ role: 'learner', text: 'The local park near the sea has the best atmosphere and the most peaceful scenery.' });
    day4History.push({ role: 'coach', text: d4b2.coachReply });
    const d4Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-4',
        history: day4History,
        learnerReply: 'My daily commute is shorter too, even though downtown is livelier at night.',
      },
    });
    const d4b3 = d4Off3.json<LessonInterviewResponse>();
    expect(d4b3.metrics.goalSatisfied).toBe(true);
    expect(d4b3.completed).toBe(true);
    expect(d4b3.coachReply).toContain('See you in Day 5!');

    // Day 5 offline interview: catches have + ate / haven't never, checks ever/never metric, closes with "See you next lesson!"
    const day5History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Have you ever tried something that made you feel nervous at first?' },
    ];
    const d5Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-5',
        history: day5History,
        learnerReply: 'I have ate a spicy dish from a new recipe, and I have traveled abroad once.',
      },
    });
    expect(d5Off1.statusCode).toBe(200);
    const d5b1 = d5Off1.json<LessonInterviewResponse>();
    expect(d5b1.source).toBe('local');
    expect(d5b1.corrections.some((c) => c.natural.toLowerCase() === 'have eaten')).toBe(true);
    expect(d5b1.metrics.grammarExtraRequired).toBe(true);
    expect(d5b1.metrics.grammarExtraMet).toBe(false);

    day5History.push({ role: 'learner', text: 'I have eaten a spicy dish from a new recipe, and I have traveled abroad once.' });
    day5History.push({ role: 'coach', text: d5b1.coachReply });
    const d5Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-5',
        history: day5History,
        learnerReply: "I haven't never performed on a stage because I get nervous.",
      },
    });
    const d5b2 = d5Off2.json<LessonInterviewResponse>();
    expect(d5b2.corrections.some((c) => c.natural.toLowerCase() === 'have never')).toBe(true);
    expect(d5b2.metrics.grammarExtraMet).toBe(true);
    expect(d5b2.completed).toBe(false);

    day5History.push({ role: 'learner', text: 'I have never performed on a stage because I get nervous.' });
    day5History.push({ role: 'coach', text: d5b2.coachReply });
    const d5Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-5',
        history: day5History,
        learnerReply: 'I have taken on a hard challenge before, and it was an unforgettable experience that made me proud.',
      },
    });
    const d5b3 = d5Off3.json<LessonInterviewResponse>();
    expect(d5b3.metrics.goalSatisfied).toBe(true);
    expect(d5b3.completed).toBe(true);
    expect(d5b3.coachReply).toContain('See you in Day 6!');

    // Day 6 offline interview: catches should to / he have to, checks BOTH advice + obligation modals, closes with "See you next lesson!"
    const day6History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'What advice would you give someone who sits in front of a screen all day?' },
    ];
    const d6Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-6',
        history: day6History,
        learnerReply: 'You should to stretch every hour for clear focus, and you should drink water.',
      },
    });
    expect(d6Off1.statusCode).toBe(200);
    const d6b1 = d6Off1.json<LessonInterviewResponse>();
    expect(d6b1.source).toBe('local');
    expect(d6b1.corrections.some((c) => c.natural.toLowerCase() === 'should stretch')).toBe(true);
    expect(d6b1.metrics.grammarExtraRequired).toBe(true);
    expect(d6b1.metrics.grammarExtraMet).toBe(false);

    day6History.push({ role: 'learner', text: 'You should stretch every hour for clear focus, and you should drink water.' });
    day6History.push({ role: 'coach', text: d6b1.coachReply });
    const d6Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-6',
        history: day6History,
        learnerReply: "He have to wear a helmet for safety, and beginners don't have to buy expensive equipment.",
      },
    });
    const d6b2 = d6Off2.json<LessonInterviewResponse>();
    expect(d6b2.corrections.some((c) => c.natural.toLowerCase() === 'he has to')).toBe(true);
    expect(d6b2.metrics.grammarExtraMet).toBe(true);
    expect(d6b2.completed).toBe(false);

    day6History.push({ role: 'learner', text: "He has to wear a helmet for safety, and beginners don't have to buy expensive equipment." });
    day6History.push({ role: 'coach', text: d6b2.coachReply });
    const d6Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-6',
        history: day6History,
        learnerReply: "Everyone mustn't wear headphones in heavy traffic, and you should warm up first to stay active.",
      },
    });
    const d6b3 = d6Off3.json<LessonInterviewResponse>();
    expect(d6b3.metrics.goalSatisfied).toBe(true);
    expect(d6b3.completed).toBe(true);
    expect(d6b3.coachReply).toContain('See you in Day 7!');

    // Day 7 offline interview: catches enjoy to / decided joining, checks BOTH -ing + to patterns, closes with "See you next lesson!"
    const day7History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'What relaxing hobby do you enjoy doing in your free time?' },
    ];
    const d7Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-7',
        history: day7History,
        learnerReply: 'I enjoy to work on a creative hobby, and I avoid rushing when I paint.',
      },
    });
    expect(d7Off1.statusCode).toBe(200);
    const d7b1 = d7Off1.json<LessonInterviewResponse>();
    expect(d7b1.source).toBe('local');
    expect(d7b1.corrections.some((c) => c.natural.toLowerCase() === 'enjoy working')).toBe(true);
    expect(d7b1.metrics.grammarExtraRequired).toBe(true);
    expect(d7b1.metrics.grammarExtraMet).toBe(false);

    day7History.push({ role: 'learner', text: 'I enjoy working on a creative hobby, and I avoid rushing when I paint.' });
    day7History.push({ role: 'coach', text: d7b1.coachReply });
    const d7Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-7',
        history: day7History,
        learnerReply: 'Last spring I decided joining a community garden, and I hope to grow fresh herbs.',
      },
    });
    const d7b2 = d7Off2.json<LessonInterviewResponse>();
    expect(d7b2.corrections.some((c) => c.natural.toLowerCase() === 'decided to join')).toBe(true);
    expect(d7b2.metrics.grammarExtraMet).toBe(true);
    expect(d7b2.completed).toBe(false);

    day7History.push({ role: 'learner', text: 'Last spring I decided to join a community garden, and I hope to grow fresh herbs.' });
    day7History.push({ role: 'coach', text: d7b2.coachReply });
    const d7Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-7',
        history: day7History,
        learnerReply: 'Next year I would like to learn how to build handmade wooden gifts with simple tools.',
      },
    });
    const d7b3 = d7Off3.json<LessonInterviewResponse>();
    expect(d7b3.metrics.goalSatisfied).toBe(true);
    expect(d7b3.completed).toBe(true);
    expect(d7b3.coachReply).toContain('See you in Day 8!');

    // Day 8 offline interview: catches we was / was walk, checks when/while metric, closes with "See you next lesson!"
    const day8History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'What were you doing when something unexpected suddenly happened?' },
    ];
    const d8Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-8',
        history: day8History,
        learnerReply: 'Last August I was walk home from work, and a big storm suddenly started.',
      },
    });
    expect(d8Off1.statusCode).toBe(200);
    const d8b1 = d8Off1.json<LessonInterviewResponse>();
    expect(d8b1.source).toBe('local');
    expect(d8b1.corrections.some((c) => c.natural.toLowerCase() === 'was walking')).toBe(true);
    expect(d8b1.metrics.grammarExtraRequired).toBe(true);
    expect(d8b1.metrics.grammarExtraMet).toBe(false);

    day8History.push({ role: 'learner', text: 'Last August I was walking home from work, and a big storm suddenly started.' });
    day8History.push({ role: 'coach', text: d8b1.coachReply });
    const d8Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-8',
        history: day8History,
        learnerReply: 'While we was waiting under a bus shelter, a kind stranger offered me an umbrella.',
      },
    });
    const d8b2 = d8Off2.json<LessonInterviewResponse>();
    expect(d8b2.corrections.some((c) => c.natural.toLowerCase() === 'we were')).toBe(true);
    expect(d8b2.metrics.grammarExtraMet).toBe(true);
    expect(d8b2.completed).toBe(false);

    day8History.push({ role: 'learner', text: 'While we were waiting under a bus shelter, a kind stranger offered me an umbrella.' });
    day8History.push({ role: 'coach', text: d8b2.coachReply });
    const d8Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-8',
        history: day8History,
        learnerReply: 'Later a neighbor was sharing hot tea by candle light, and everyone was laughing together—I felt so grateful.',
      },
    });
    const d8b3 = d8Off3.json<LessonInterviewResponse>();
    expect(d8b3.metrics.goalSatisfied).toBe(true);
    expect(d8b3.completed).toBe(true);
    expect(d8b3.coachReply).toContain('See you in Day 9!');

    // Day 9 offline interview: catches if + will / will to, checks if-clause metric, closes with "See you next lesson!"
    const day9History: LessonInterviewTurn[] = [
      {
        role: 'coach',
        text: 'If the weather forecast looks sunny this weekend, what will you do—and what will your backup plan be if it rains?',
      },
    ];
    const d9Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-9',
        history: day9History,
        learnerReply: 'This Saturday I will to pack my backpack with water and sunscreen so I will enjoy the canyon trail.',
      },
    });
    expect(d9Off1.statusCode).toBe(200);
    const d9b1 = d9Off1.json<LessonInterviewResponse>();
    expect(d9b1.source).toBe('local');
    expect(d9b1.corrections.some((c) => c.natural.toLowerCase() === 'will pack')).toBe(true);
    expect(d9b1.metrics.grammarExtraRequired).toBe(true);
    expect(d9b1.metrics.grammarExtraMet).toBe(false);

    day9History.push({
      role: 'learner',
      text: 'This Saturday I will pack my backpack with water and sunscreen so I will enjoy the canyon trail.',
    });
    day9History.push({ role: 'coach', text: d9b1.coachReply });
    const d9Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-9',
        history: day9History,
        learnerReply: 'If it will rain in the afternoon, we will use our backup plan and visit the nature center.',
      },
    });
    const d9b2 = d9Off2.json<LessonInterviewResponse>();
    expect(d9b2.corrections.some((c) => c.natural.toLowerCase() === 'if it rains')).toBe(true);
    expect(d9b2.metrics.grammarExtraMet).toBe(true);
    expect(d9b2.completed).toBe(false);

    day9History.push({
      role: 'learner',
      text: 'If it rains in the afternoon, we will use our backup plan and visit the nature center.',
    });
    day9History.push({ role: 'coach', text: d9b2.coachReply });
    const d9Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-9',
        history: day9History,
        learnerReply: 'I will remind my friends to check the forecast early so we will get plenty of cool daylight.',
      },
    });
    const d9b3 = d9Off3.json<LessonInterviewResponse>();
    expect(d9b3.metrics.goalSatisfied).toBe(true);
    expect(d9b3.completed).toBe(true);
    expect(d9b3.coachReply).toContain('See you in Day 10!');

    // Day 10 offline interview: catches since + duration / for + starting point, checks BOTH for/since & just/already/yet, closes with "See you next lesson!"
    const day10History: LessonInterviewTurn[] = [
      {
        role: 'coach',
        text: 'How long have you lived in your current city or home—and does it feel familiar and cozy yet?',
      },
    ];
    const d10Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-10',
        history: day10History,
        learnerReply: 'I have lived in Madison since four years, and my cozy street feels very familiar now.',
      },
    });
    expect(d10Off1.statusCode).toBe(200);
    const d10b1 = d10Off1.json<LessonInterviewResponse>();
    expect(d10b1.source).toBe('local');
    expect(d10b1.corrections.some((c) => c.natural.toLowerCase() === 'for four years')).toBe(true);
    expect(d10b1.metrics.grammarExtraRequired).toBe(true);
    expect(d10b1.metrics.grammarExtraMet).toBe(false);

    day10History.push({
      role: 'learner',
      text: 'I have lived in Madison for four years, and my cozy street feels very familiar now.',
    });
    day10History.push({ role: 'coach', text: d10b1.coachReply });
    const d10Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-10',
        history: day10History,
        learnerReply: 'I have worked with my colleagues for 2021, and we have already improved our main website.',
      },
    });
    const d10b2 = d10Off2.json<LessonInterviewResponse>();
    expect(d10b2.corrections.some((c) => c.natural.toLowerCase() === 'since 2021')).toBe(true);
    expect(d10b2.metrics.grammarExtraMet).toBe(true);
    expect(d10b2.completed).toBe(false);

    day10History.push({
      role: 'learner',
      text: 'I have worked with my colleagues since 2021, and we have already improved our main website.',
    });
    day10History.push({ role: 'coach', text: d10b2.coachReply });
    const d10Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-10',
        history: day10History,
        learnerReply: "We have just delivered an order to a customer, and I haven't seen every landmark yet.",
      },
    });
    const d10b3 = d10Off3.json<LessonInterviewResponse>();
    expect(d10b3.metrics.goalSatisfied).toBe(true);
    expect(d10b3.completed).toBe(true);
    expect(d10b3.coachReply).toContain('See you in Day 11!');

    // Day 11 offline interview: catches too much snacks / a few salt, checks BOTH Rule A & Rule B quantifiers, closes with "See you next lesson!"
    const day11History: LessonInterviewTurn[] = [
      {
        role: 'coach',
        text: 'When you shop for groceries for the week, what do you usually buy—and do you ever end up with too much food or too many snacks?',
      },
    ];
    const d11Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-11',
        history: day11History,
        learnerReply: 'I usually buy a few fresh vegetables and too much snacks when I shop for groceries.',
      },
    });
    expect(d11Off1.statusCode).toBe(200);
    const d11b1 = d11Off1.json<LessonInterviewResponse>();
    expect(d11b1.source).toBe('local');
    expect(d11b1.corrections.some((c) => c.natural.toLowerCase() === 'too many snacks')).toBe(true);
    expect(d11b1.metrics.grammarExtraRequired).toBe(true);
    expect(d11b1.metrics.grammarExtraMet).toBe(false);

    day11History.push({
      role: 'learner',
      text: 'I usually buy a few fresh vegetables and avoid too many snacks when I shop for groceries.',
    });
    day11History.push({ role: 'coach', text: d11b1.coachReply });
    const d11Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-11',
        history: day11History,
        learnerReply: 'I add a few salt to the soup, and the bowl is warm enough for two portions with enough food left.',
      },
    });
    const d11b2 = d11Off2.json<LessonInterviewResponse>();
    expect(d11b2.corrections.some((c) => c.natural.toLowerCase() === 'a little salt')).toBe(true);
    expect(d11b2.metrics.grammarExtraMet).toBe(true);
    expect(d11b2.completed).toBe(false);

    day11History.push({
      role: 'learner',
      text: 'I add a little salt to the soup, and the bowl is warm enough for two portions with enough food left.',
    });
    day11History.push({ role: 'coach', text: d11b2.coachReply });
    const d11Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-11',
        history: day11History,
        learnerReply: 'We keep a few clean glass containers so we do not waste any ingredients and stay on budget.',
      },
    });
    const d11b3 = d11Off3.json<LessonInterviewResponse>();
    expect(d11b3.metrics.goalSatisfied).toBe(true);
    expect(d11b3.completed).toBe(true);
    expect(d11b3.coachReply).toContain('See you in Day 12!');

    // Day 12 offline interview: catches mentor which / studio where has, checks BOTH who/which & where clauses, closes with "See you next lesson!"
    const day12History: LessonInterviewTurn[] = [
      {
        role: 'coach',
        text: 'Who is a reliable friend, teacher, or mentor who has encouraged or supported you?',
      },
    ];
    const d12Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-12',
        history: day12History,
        learnerReply: 'My older sister is a generous mentor which always encourages me, and she is a reliable friend who listens carefully.',
      },
    });
    expect(d12Off1.statusCode).toBe(200);
    const d12b1 = d12Off1.json<LessonInterviewResponse>();
    expect(d12b1.source).toBe('local');
    expect(d12b1.corrections.some((c) => c.natural.toLowerCase() === 'mentor who')).toBe(true);
    expect(d12b1.metrics.grammarExtraRequired).toBe(true);
    expect(d12b1.metrics.grammarExtraMet).toBe(false);

    day12History.push({
      role: 'learner',
      text: 'My older sister is a generous mentor who always encourages me, and she is a reliable friend who listens carefully.',
    });
    day12History.push({ role: 'coach', text: d12b1.coachReply });
    const d12Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-12',
        history: day12History,
        learnerReply: 'There is a bright corner studio where has tall windows and a quiet park where we gather regularly.',
      },
    });
    const d12b2 = d12Off2.json<LessonInterviewResponse>();
    expect(d12b2.corrections.some((c) => c.natural.toLowerCase() === 'studio which has')).toBe(true);
    expect(d12b2.metrics.grammarExtraMet).toBe(true);
    expect(d12b2.completed).toBe(false);

    day12History.push({
      role: 'learner',
      text: 'There is a bright corner studio which has tall windows and a quiet park where we gather regularly.',
    });
    day12History.push({ role: 'coach', text: d12b2.coachReply });
    const d12Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-12',
        history: day12History,
        learnerReply: 'I admire neighbors who truly support everyone and places that bring our whole city together where I belong.',
      },
    });
    const d12b3 = d12Off3.json<LessonInterviewResponse>();
    expect(d12b3.metrics.goalSatisfied).toBe(true);
    expect(d12b3.completed).toBe(true);
    expect(d12b3.coachReply).toContain('See you in Day 13!');

    // Day 13 offline interview: catches didn't used to / now I use to, checks BOTH used to & contrast, closes with "See you in Day 14!"
    const day13History: LessonInterviewTurn[] = [
      {
        role: 'coach',
        text: 'What is one habit or favorite activity you used to do during your childhood that you do not do anymore?',
      },
    ];
    const d13Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-13',
        history: day13History,
        learnerReply: "During my childhood, my family didn't used to have fast internet, and I used to borrow books from the library.",
      },
    });
    expect(d13Off1.statusCode).toBe(200);
    const d13b1 = d13Off1.json<LessonInterviewResponse>();
    expect(d13b1.source).toBe('local');
    expect(d13b1.corrections.some((c) => c.natural.toLowerCase() === "didn't use to")).toBe(true);
    expect(d13b1.metrics.grammarExtraRequired).toBe(true);
    expect(d13b1.metrics.grammarExtraMet).toBe(false);

    day13History.push({
      role: 'learner',
      text: "During my childhood, my family didn't use to have fast internet, and I used to borrow books from the library.",
    });
    day13History.push({ role: 'coach', text: d13b1.coachReply });
    const d13Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-13',
        history: day13History,
        learnerReply: 'Now I use to stream digital playlists, though I still used to collect radio albums with friends.',
      },
    });
    const d13b2 = d13Off2.json<LessonInterviewResponse>();
    expect(d13b2.corrections.some((c) => c.natural.toLowerCase() === 'now i usually')).toBe(true);
    expect(d13b2.metrics.grammarExtraMet).toBe(true);
    expect(d13b2.completed).toBe(false);

    day13History.push({
      role: 'learner',
      text: 'Now I usually stream digital playlists, though I used to collect radio albums with friends.',
    });
    day13History.push({ role: 'coach', text: d13b2.coachReply });
    const d13Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-13',
        history: day13History,
        learnerReply: 'I also used to keep a paper diary and send handwritten letters, which was a patient tradition.',
      },
    });
    const d13b3 = d13Off3.json<LessonInterviewResponse>();
    expect(d13b3.metrics.goalSatisfied).toBe(true);
    expect(d13b3.completed).toBe(true);
    expect(d13b3.coachReply).toContain('See you in Day 14!');

    // Day 14 offline interview: catches mustn't be / might to leave, checks BOTH possibility & deduction, closes with "See you next lesson!"
    const day14History: LessonInterviewTurn[] = [
      {
        role: 'coach',
        text: 'Imagine your favorite cafe is dark and locked at noon—what might be happening, and what must or can’t be true?',
      },
    ];
    const d14Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-14',
        history: day14History,
        learnerReply: "The door is locked and empty, so they mustn't be open yet, and the owner might to leave a clue on the window.",
      },
    });
    expect(d14Off1.statusCode).toBe(200);
    const d14b1 = d14Off1.json<LessonInterviewResponse>();
    expect(d14b1.source).toBe('local');
    expect(d14b1.corrections.some((c) => c.natural.toLowerCase() === "can't be")).toBe(true);
    expect(d14b1.corrections.some((c) => c.natural.toLowerCase() === 'might leave')).toBe(true);
    expect(d14b1.metrics.grammarExtraRequired).toBe(true);
    expect(d14b1.metrics.grammarExtraMet).toBe(false);

    day14History.push({
      role: 'learner',
      text: "The door is locked and empty, so they can't be open yet, and the owner might leave a clue on the window.",
    });
    day14History.push({ role: 'coach', text: d14b1.coachReply });
    const d14Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-14',
        history: day14History,
        learnerReply: 'There must be a sudden delivery delay, so the cafe could open in twenty minutes once they confirm.',
      },
    });
    const d14b2 = d14Off2.json<LessonInterviewResponse>();
    expect(d14b2.metrics.grammarExtraMet).toBe(true);
    expect(d14b2.completed).toBe(false);

    day14History.push({
      role: 'learner',
      text: 'There must be a sudden delivery delay, so the cafe could open in twenty minutes once they confirm.',
    });
    day14History.push({ role: 'coach', text: d14b2.coachReply });
    const d14Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-14',
        history: day14History,
        learnerReply: 'When schedules feel uncertain, I guess we may not arrive early and wait for a note to explain.',
      },
    });
    const d14b3 = d14Off3.json<LessonInterviewResponse>();
    expect(d14b3.metrics.goalSatisfied).toBe(true);
    expect(d14b3.completed).toBe(true);
    expect(d14b3.coachReply).toContain('See you in Day 15!');

    // Day 15 offline interview: catches state-verb -ing, requires BOTH -ing & state verb, closes with "See you in Day 16!"
    const day15History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'What do you normally do on weekdays, and is there any temporary project you are working on this week?' },
    ];
    const d15Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-15',
        history: day15History,
        learnerReply: "Currently I'm working on a temporary project, and I am understanding the deadline now.",
      },
    });
    const d15b1 = d15Off1.json<LessonInterviewResponse>();
    expect(d15b1.corrections.some((c) => c.natural.toLowerCase() === 'i understand')).toBe(true);
    expect(d15b1.metrics.grammarExtraMet).toBe(false);

    day15History.push({ role: 'learner', text: "Currently I'm working on a temporary project toward a tight deadline." });
    day15History.push({ role: 'coach', text: d15b1.coachReply });
    const d15Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-15',
        history: day15History,
        learnerReply: 'I prefer quiet mornings with my laptop, and I believe clear communication helps everyone adapt.',
      },
    });
    const d15b2 = d15Off2.json<LessonInterviewResponse>();
    expect(d15b2.metrics.grammarExtraMet).toBe(true);
    expect(d15b2.completed).toBe(false);

    day15History.push({ role: 'learner', text: 'I prefer quiet mornings, and I believe communication helps everyone adapt.' });
    day15History.push({ role: 'coach', text: d15b2.coachReply });
    const d15Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-15',
        history: day15History,
        learnerReply: "This week I'm managing a new briefing while my colleague is visiting family.",
      },
    });
    const d15b3 = d15Off3.json<LessonInterviewResponse>();
    expect(d15b3.metrics.goalSatisfied).toBe(true);
    expect(d15b3.completed).toBe(true);
    expect(d15b3.coachReply).toContain('See you in Day 16!');

    // Day 16 offline interview: catches missing job article & "after the dinner", requires BOTH Rule A & Rule B
    const day16History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Tell me about a cafe, library, or building you visited recently.' },
    ];
    const d16Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-16',
        history: day16History,
        learnerReply: 'I am architect, and yesterday I visited an independent cafe where the cafe served an espresso.',
      },
    });
    const d16b1 = d16Off1.json<LessonInterviewResponse>();
    expect(d16b1.corrections.some((c) => c.natural.toLowerCase() === 'i am an architect')).toBe(true);
    expect(d16b1.metrics.grammarExtraMet).toBe(false);

    day16History.push({ role: 'learner', text: 'I am an architect, and I visited an independent cafe where the cafe had a terrace.' });
    day16History.push({ role: 'coach', text: d16b1.coachReply });
    const d16Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-16',
        history: day16History,
        learnerReply: 'Every evening after the dinner I review good design and natural sunlight sketches in my journal.',
      },
    });
    const d16b2 = d16Off2.json<LessonInterviewResponse>();
    expect(d16b2.corrections.some((c) => c.natural.toLowerCase() === 'after dinner')).toBe(true);
    expect(d16b2.metrics.grammarExtraMet).toBe(true);
    expect(d16b2.completed).toBe(false);

    day16History.push({ role: 'learner', text: 'Every evening after dinner I admire good design and warm sunlight in my journal.' });
    day16History.push({ role: 'coach', text: d16b2.coachReply });
    const d16Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-16',
        history: day16History,
        learnerReply: 'Coffee culture and shared knowledge give a public library a clear purpose.',
      },
    });
    const d16b3 = d16Off3.json<LessonInterviewResponse>();
    expect(d16b3.metrics.goalSatisfied).toBe(true);
    expect(d16b3.completed).toBe(true);
    expect(d16b3.coachReply).toContain('See you in Day 17!');

    // Day 17 offline interview: catches "is bake", requires BOTH Present & Past Passive, closes with "See you in Day 18!"
    const day17History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Tell me about a favorite craft, dish, or landmark—how is it made or cared for today?' },
    ];
    const d17Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-17',
        history: day17History,
        learnerReply: 'Every ceramic mug is bake in a kiln, and clay scraps are recycled in our craft workshop.',
      },
    });
    const d17b1 = d17Off1.json<LessonInterviewResponse>();
    expect(d17b1.corrections.some((c) => c.natural.toLowerCase() === 'is baked')).toBe(true);
    expect(d17b1.metrics.grammarExtraMet).toBe(false);

    day17History.push({ role: 'learner', text: 'Every mug is shaped from local clay and scraps are recycled.' });
    day17History.push({ role: 'coach', text: d17b1.coachReply });
    const d17Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-17',
        history: day17History,
        learnerReply: 'Our local studio was founded in 1988, and many classic gears were invented years ago.',
      },
    });
    const d17b2 = d17Off2.json<LessonInterviewResponse>();
    expect(d17b2.metrics.grammarExtraMet).toBe(true);
    expect(d17b2.completed).toBe(false);

    day17History.push({ role: 'learner', text: 'Our studio was founded in 1988 and gears were invented years ago.' });
    day17History.push({ role: 'coach', text: d17b2.coachReply });
    const d17Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-17',
        history: day17History,
        learnerReply: 'Before wrapping, each rim is inspected and polished instead of rushed in a factory.',
      },
    });
    const d17b3 = d17Off3.json<LessonInterviewResponse>();
    expect(d17b3.metrics.goalSatisfied).toBe(true);
    expect(d17b3.completed).toBe(true);
    expect(d17b3.coachReply).toContain('See you in Day 18!');

    // Day 18 offline interview: catches "if I would have" & "if I am you", requires BOTH would & If I were
    const day18History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'If you had one extra day every week with total freedom, what would you do?' },
    ];
    const d18Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-18',
        history: day18History,
        learnerReply: 'If I would have total freedom, I would explore a remote island cabin.',
      },
    });
    const d18b1 = d18Off1.json<LessonInterviewResponse>();
    expect(d18b1.corrections.some((c) => c.natural.toLowerCase() === 'if i had')).toBe(true);
    expect(d18b1.metrics.grammarExtraMet).toBe(false);

    day18History.push({ role: 'learner', text: 'If I had total freedom, I would explore a remote island cabin.' });
    day18History.push({ role: 'coach', text: d18b1.coachReply });
    const d18Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-18',
        history: day18History,
        learnerReply: 'If I am you, I would donate to a charity, and if I were you, I would not hesitate.',
      },
    });
    const d18b2 = d18Off2.json<LessonInterviewResponse>();
    expect(d18b2.corrections.some((c) => c.natural.toLowerCase() === 'if i were you')).toBe(true);
    expect(d18b2.metrics.grammarExtraMet).toBe(true);
    expect(d18b2.completed).toBe(false);

    day18History.push({ role: 'learner', text: 'If I were you, I would donate to a charity and never hesitate.' });
    day18History.push({ role: 'coach', text: d18b2.coachReply });
    const d18Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-18',
        history: day18History,
        learnerReply: 'I imagine I would invest in a great opportunity even if it is not realistic yet.',
      },
    });
    const d18b3 = d18Off3.json<LessonInterviewResponse>();
    expect(d18b3.metrics.goalSatisfied).toBe(true);
    expect(d18b3.completed).toBe(true);
    expect(d18b3.coachReply).toContain('See you in Day 19!');

    // Day 19 offline interview: catches "although ... but" & "because of it was", requires BOTH contrast & cause/result
    const day19History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Tell me about a time an unexpected obstacle changed your day—what happened?' },
    ];
    const d19Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-19',
        history: day19History,
        learnerReply: 'Although it rained steadily, but our team stayed determined during the unexpected obstacle.',
      },
    });
    const d19b1 = d19Off1.json<LessonInterviewResponse>();
    expect(d19b1.corrections.some((c) => c.natural.toLowerCase() === 'although it rained steadily,')).toBe(true);
    expect(d19b1.metrics.grammarExtraMet).toBe(false);

    day19History.push({ role: 'learner', text: 'Even though it rained steadily, our team stayed determined during the unexpected obstacle.' });
    day19History.push({ role: 'coach', text: d19b1.coachReply });
    const d19Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-19',
        history: day19History,
        learnerReply: 'We had to switch routes because of it was slippery, so we found a quick solution.',
      },
    });
    const d19b2 = d19Off2.json<LessonInterviewResponse>();
    expect(d19b2.corrections.some((c) => c.natural.toLowerCase() === 'because it was')).toBe(true);
    expect(d19b2.metrics.grammarExtraMet).toBe(true);
    expect(d19b2.completed).toBe(false);

    day19History.push({ role: 'learner', text: 'We switched routes because the road was slippery, so we found a quick solution.' });
    day19History.push({ role: 'coach', text: d19b2.coachReply });
    const d19Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-19',
        history: day19History,
        learnerReply: 'We felt exhausted at the end. However, the joyful outcome eventually felt completely worthwhile.',
      },
    });
    const d19b3 = d19Off3.json<LessonInterviewResponse>();
    expect(d19b3.metrics.goalSatisfied).toBe(true);
    expect(d19b3.completed).toBe(true);
    expect(d19b3.coachReply).toContain('See you in Day 20!');

    // Day 20 offline interview: catches inverted wh-be & missing "if", requires BOTH Wh- and Yes/No indirect questions
    const day20History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'Could you ask me politely where a platform is or what time the next departure leaves?' },
    ];
    const d20Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-20',
        history: day20History,
        learnerReply: 'Excuse me, could you tell me where is the entrance and which platform the Boston departure leaves from?',
      },
    });
    const d20b1 = d20Off1.json<LessonInterviewResponse>();
    expect(d20b1.corrections.some((c) => c.natural.toLowerCase() === 'could you tell me where the entrance is')).toBe(true);
    expect(d20b1.metrics.grammarExtraMet).toBe(false);

    day20History.push({
      role: 'learner',
      text: 'Excuse me, could you tell me where the entrance is and which platform the Boston departure leaves from?',
    });
    day20History.push({ role: 'coach', text: d20b1.coachReply });
    const d20Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-20',
        history: day20History,
        learnerReply: 'Do you know is this seat available, and could you let me know if free audio assistance is available?',
      },
    });
    const d20b2 = d20Off2.json<LessonInterviewResponse>();
    expect(d20b2.corrections.some((c) => c.natural.toLowerCase() === 'do you know if this seat is')).toBe(true);
    expect(d20b2.metrics.grammarExtraMet).toBe(true);
    expect(d20b2.completed).toBe(false);

    day20History.push({ role: 'learner', text: 'Could you let me know if free audio assistance is available near the exhibit?' });
    day20History.push({ role: 'coach', text: d20b2.coachReply });
    const d20Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-20',
        history: day20History,
        learnerReply: 'Thank you for the polite directions—do you know what time the museum exhibit closes tonight?',
      },
    });
    const d20b3 = d20Off3.json<LessonInterviewResponse>();
    expect(d20b3.metrics.goalSatisfied).toBe(true);
    expect(d20b3.completed).toBe(true);
    expect(d20b3.coachReply).toContain('See you in Day 21!');

    // Day 21 offline interview: catches "amn't I" & "Neither don't I", requires BOTH tags & agreement, closes with Week 3 Quiz sign-off
    const day21History: LessonInterviewTurn[] = [
      { role: 'coach', text: 'How would you agree with me using So or Neither—and ask me back with a friendly question tag?' },
    ];
    const d21Off1 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-21',
        history: day21History,
        learnerReply: "I'm early for our friendly conversation, amn't I? And peaceful parks make a charming impression, don't they?",
      },
    });
    const d21b1 = d21Off1.json<LessonInterviewResponse>();
    expect(d21b1.corrections.some((c) => c.natural.toLowerCase() === "aren't i")).toBe(true);
    expect(d21b1.metrics.grammarExtraMet).toBe(false);

    day21History.push({ role: 'learner', text: "Peaceful parks make a charming impression, don't they?" });
    day21History.push({ role: 'coach', text: d21b1.coachReply });
    const d21Off2 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-21',
        history: day21History,
        learnerReply: "Neither don't I! Wait—neither do I, and so do I when people connect over music!",
      },
    });
    const d21b2 = d21Off2.json<LessonInterviewResponse>();
    expect(d21b2.corrections.some((c) => c.natural.toLowerCase() === 'neither do i')).toBe(true);
    expect(d21b2.metrics.grammarExtraMet).toBe(true);
    expect(d21b2.completed).toBe(false);

    day21History.push({ role: 'learner', text: 'Neither do I, and so do I when enthusiastic people connect!' });
    day21History.push({ role: 'coach', text: d21b2.coachReply });
    const d21Off3 = await built.app.inject({
      method: 'POST',
      url: '/api/ai/lesson-interview',
      headers: { cookie, [CSRF_HEADER]: csrfToken },
      payload: {
        lessonId: 'day-21',
        history: day21History,
        learnerReply: "Finding hobbies in common stops a chat from feeling awkward, doesn't it?",
      },
    });
    const d21b3 = d21Off3.json<LessonInterviewResponse>();
    expect(d21b3.metrics.goalSatisfied).toBe(true);
    expect(d21b3.completed).toBe(true);
    expect(d21b3.coachReply).toContain('Week 3 Checkpoint Quiz');

    // Weeks 4–6 (Days 22–42): verify every single day's config, mistake detection, Rule A + Rule B extra goal, and closing sign-off
    const w46Cases: {
      lessonId: LessonId;
      badTurn1: string;
      expectedFix: string;
      turn2: string;
      turn3: string;
      closing: string;
    }[] = [
      {
        lessonId: 'day-22',
        badTurn1: 'By the time we hurried to the boarding gate, the previous train had went without our luggage.',
        expectedFix: 'had gone',
        turn2: 'I panicked when I realized my suitcase had vanished before we checked in.',
        turn3: 'What a relief when the clerk had already found it before I called!',
        closing: 'See you in Day 23!',
      },
      {
        lessonId: 'day-23',
        badTurn1: 'She said me the announcement was early and told that everyone waited.',
        expectedFix: 'told me',
        turn2: 'Then he asked me if I had heard the rumor and told me to clarify the message.',
        turn3: 'My colleague promised that she would repeat the reply clearly.',
        closing: 'See you in Day 24!',
      },
      {
        lessonId: 'day-24',
        badTurn1: 'I have been knowing my steady progress all week and sketching nonstop.',
        expectedFix: 'have known',
        turn2: 'Actually, I have been painting every morning and making visible progress.',
        turn3: 'I have already finished three sketches and I have accomplished a real achievement.',
        closing: 'See you in Day 25!',
      },
      {
        lessonId: 'day-25',
        badTurn1: 'I never put off it—I always pick up it and figure out it quickly.',
        expectedFix: 'put it off',
        turn2: 'When we run out of coffee, I pick it up and come up with a plan.',
        turn3: 'I ran into a friend who looks after my plants so I can carry on.',
        closing: 'See you in Day 26!',
      },
      {
        lessonId: 'day-26',
        badTurn1: 'The glacier wind was very freezing, yet I felt amazed by the thrilling view.',
        expectedFix: 'absolutely freezing',
        turn2: 'At first the plot was pretty confusing, so I felt frustrated.',
        turn3: 'By the finale I was absolutely delighted by that fascinating story.',
        closing: 'See you in Day 27!',
      },
      {
        lessonId: 'day-27',
        badTurn1: 'Last summer I could to swim slowly, and next year I will can dive.',
        expectedFix: 'could swim',
        turn2: 'After several attempts I finally managed to overcome the challenge.',
        turn3: 'Soon I will be able to reach a confident milestone and I will be allowed to solo.',
        closing: 'See you in Day 28!',
      },
      {
        lessonId: 'day-28',
        badTurn1: 'He said me we had prepared well for that memorable episode.',
        expectedFix: 'told me',
        turn2: 'While we were setting up, a host told me to trust the turning point.',
        turn3: 'We managed to figure it out and truly appreciate the new perspective.',
        closing: 'Week 4 Checkpoint Quiz',
      },
      {
        lessonId: 'day-29',
        badTurn1: "She mustn't have left the briefcase, and I should of checked.",
        expectedFix: "can't have",
        turn2: 'I must have misplaced my key and might have dropped it in the lobby.',
        turn3: 'In hindsight, I admit I should have double-checked before assuming.',
        closing: 'See you in Day 30!',
      },
      {
        lessonId: 'day-30',
        badTurn1: 'If I would have known earlier, I would have rebooked without feeling upset.',
        expectedFix: 'if I had known',
        turn2: 'If I had checked the consequence, we would have altered our route wisely.',
        turn3: 'I am thankful we got a fortunate refund; otherwise we would have missed it.',
        closing: 'See you in Day 31!',
      },
      {
        lessonId: 'day-31',
        badTurn1: 'I wish I have more flexibility in my daily schedule right now.',
        expectedFix: 'wish I had',
        turn2: 'I wish I could be more spontaneous, and I wish I had committed sooner.',
        turn3: 'If only I had practiced quietly with discipline to build my ambition.',
        closing: 'See you in Day 32!',
      },
      {
        lessonId: 'day-32',
        badTurn1: 'Old Hall, that opened a century ago, honors fine local heritage.',
        expectedFix: ', which opened',
        turn2: 'Our guide, who knows every resident, showed a founder whose craftsmanship lasts.',
        turn3: 'The stone monument, which they renovated carefully, preserves our origin.',
        closing: 'See you in Day 33!',
      },
      {
        lessonId: 'day-33',
        badTurn1: 'We had fixed our roof by a specialist after comparing each estimate.',
        expectedFix: 'had our roof fixed',
        turn2: 'We had the appliance installed by a plumber and got my coat altered by a tailor.',
        turn3: 'However, I still maintain small shelves independently by myself.',
        closing: 'See you in Day 34!',
      },
      {
        lessonId: 'day-34',
        badTurn1: "Don't forget packing your checklist before you pause distractions.",
        expectedFix: "don't forget to pack",
        turn2: 'I stopped checking alerts at night and tried drinking herbal tea as an experiment.',
        turn3: 'I always remember to keep that effective ritual and try to focus.',
        closing: 'See you in Day 35!',
      },
      {
        lessonId: 'day-35',
        badTurn1: 'Tomorrow at noon I will be work on our solar target.',
        expectedFix: 'will be working',
        turn2: 'This time next month I will be launching the new phase on our horizon.',
        turn3: 'By next year we will have completed every projection and will have achieved our goal.',
        closing: 'Week 5 Checkpoint Quiz',
      },
      {
        lessonId: 'day-36',
        badTurn1: 'Despite of the muddy tide, we packed compact essentials as a precaution.',
        expectedFix: 'despite',
        turn2: 'Despite the heavy drizzle, we will proceed unless a gale arrives.',
        turn3: 'We always carry a spare poncho in case the path turns muddy.',
        closing: 'See you in Day 37!',
      },
      {
        lessonId: 'day-37',
        badTurn1: 'I am used to wake early while adjusting to an unfamiliar climate.',
        expectedFix: 'am used to waking',
        turn2: 'I used to live in a warm town, so I am getting used to cycling in winter.',
        turn3: 'After a gradual shift, I am used to the brisk pace and local custom feels like the norm.',
        closing: 'See you in Day 38!',
      },
      {
        lessonId: 'day-38',
        badTurn1: 'It was so a vivid show with remarkable talent and hearty applause.',
        expectedFix: 'such a vivid show',
        turn2: 'The crowd was so intense that the hall felt too packed to move.',
        turn3: 'It was such a captivating night, and the café was close enough to walk to.',
        closing: 'See you in Day 39!',
      },
      {
        lessonId: 'day-39',
        badTurn1: 'My fluency feels very easier when I practice with patience.',
        expectedFix: 'much easier',
        turn2: 'The more consistent my rhythm is, the smoother my technique becomes.',
        turn3: 'Stamina is just as important as balance, and practice is far better than rushing.',
        closing: 'See you in Day 40!',
      },
      {
        lessonId: 'day-40',
        badTurn1: 'You had better to check the urgent caution before taking a shortcut.',
        expectedFix: 'had better check',
        turn2: 'We had better not risk the dark trail—I would rather pick a scenic option.',
        turn3: 'I prefer keeping a flexible itinerary to rushing, which feels sensible and wise.',
        closing: 'See you in Day 41!',
      },
      {
        lessonId: 'day-41',
        badTurn1: 'Our central tram station is being build and must approved soon.',
        expectedFix: 'is being built',
        turn2: 'The facility is being modernized now, and new funding has been approved.',
        turn3: 'Every accessible ramp should be sustained so the impact lasts.',
        closing: 'See you in Day 42',
      },
      {
        lessonId: 'day-42',
        badTurn1: 'What I love most it is genuine clarity and a fulfilling bond.',
        expectedFix: 'What I love most is',
        turn2: 'What really matters is steady focus, and it was our choir that gave me a spark.',
        turn3: 'What stands out at its core is how fulfilling genuine emphasis feels.',
        closing: 'Week 6 Checkpoint Quiz',
      },
    ];

    for (const tc of w46Cases) {
      const hist: LessonInterviewTurn[] = [];
      const r1 = (
        await built.app.inject({
          method: 'POST',
          url: '/api/ai/lesson-interview',
          headers: { cookie, [CSRF_HEADER]: csrfToken },
          payload: { lessonId: tc.lessonId, history: hist, learnerReply: tc.badTurn1 },
        })
      ).json<LessonInterviewResponse>();
      expect(
        r1.corrections.some((c) => c.natural.toLowerCase().includes(tc.expectedFix.toLowerCase())),
        `${tc.lessonId} turn 1 missed expected fix "${tc.expectedFix}"; got ${JSON.stringify(r1.corrections)}`,
      ).toBe(true);
      expect(r1.completed).toBe(false);

      hist.push({ role: 'learner', text: tc.badTurn1 }, { role: 'coach', text: r1.coachReply });
      const r2 = (
        await built.app.inject({
          method: 'POST',
          url: '/api/ai/lesson-interview',
          headers: { cookie, [CSRF_HEADER]: csrfToken },
          payload: { lessonId: tc.lessonId, history: hist, learnerReply: tc.turn2 },
        })
      ).json<LessonInterviewResponse>();
      expect(r2.completed).toBe(false);

      hist.push({ role: 'learner', text: tc.turn2 }, { role: 'coach', text: r2.coachReply });
      const r3 = (
        await built.app.inject({
          method: 'POST',
          url: '/api/ai/lesson-interview',
          headers: { cookie, [CSRF_HEADER]: csrfToken },
          payload: { lessonId: tc.lessonId, history: hist, learnerReply: tc.turn3 },
        })
      ).json<LessonInterviewResponse>();
      expect(r3.metrics.goalSatisfied, `${tc.lessonId} turn 3 metrics not satisfied: ${JSON.stringify(r3.metrics)}`).toBe(true);
      expect(r3.completed).toBe(true);
      expect(r3.coachReply).toContain(tc.closing);
    }

    // Weeks 7–10 (Days 43–70): verify every single day's config, mistake detection, Rule A + Rule B extra goal, and closing sign-off
    const w710Cases: {
      lessonId: LessonId;
      badTurn1: string;
      expectedFix: string;
      turn2: string;
      turn3: string;
      closing: string;
    }[] = [
      {
        lessonId: 'day-43',
        badTurn1: 'As soon as my plane will land at the terminal, I will alert my brother curbside.',
        expectedFix: 'As soon as my plane lands',
        turn2: 'Before I walk off the jetway, I am going to check which carousel handles our bags.',
        turn3: 'Once I pass the checkpoint and claim my bag, I will wait inside until my rideshare arrives.',
        closing: 'See you in Day 44!',
      },
      {
        lessonId: 'day-44',
        badTurn1: "Everyone are relaxing by the fireplace, and I didn't order nothing yet.",
        expectedFix: 'Everyone is',
        turn2: 'Nobody rushes in my favorite reading nook, and I always order something warm like cocoa.',
        turn3: 'Everything feels calm when I browse books somewhere quiet with a warm scone to unwind.',
        closing: 'See you in Day 45!',
      },
      {
        lessonId: 'day-45',
        badTurn1: 'Neither oak or beige wallpaper matched our cozy living room floorplan.',
        expectedFix: 'Neither oak nor',
        turn2: 'We picked both a warm wool rug and a pale oak cabinet with a deep drawer.',
        turn3: 'Neither dark wallpaper nor shiny fabric feels inviting, and neither of us is changing the lampshade.',
        closing: 'See you in Day 46!',
      },
      {
        lessonId: 'day-46',
        badTurn1: 'Please submit my weekly agenda until Friday at five so nothing is overdue.',
        expectedFix: 'submit my weekly agenda by Friday',
        turn2: 'On Monday mornings I allocate quiet time for forty minutes so I can finalize every slot.',
        turn3: 'During a busy quarter I review notes while coffee brews, and our desk stays open until six.',
        closing: 'See you in Day 47!',
      },
      {
        lessonId: 'day-47',
        badTurn1: 'She cooks very good every weekend and sprints fastly across the court.',
        expectedFix: 'cooks very well',
        turn2: 'Lately I have worked hard to slice pears evenly and whisk the batter smoothly.',
        turn3: 'I keep a nimble grip, sprint fast toward the net, and hardly ever miss a serve.',
        closing: 'See you in Day 48!',
      },
      {
        lessonId: 'day-48',
        badTurn1: 'If water will freeze overnight, morning frost covers the patio.',
        expectedFix: 'If water freezes',
        turn2: 'Whenever bright sunlight hits the glass, overnight frost melts fast. If warm steam touches cold metal, tiny drops condense quickly.',
        turn3: 'If a chilly breeze arrives tomorrow afternoon, I will cover the herbs before air turns humid and puddles evaporate.',
        closing: 'See you in Day 49!',
      },
      {
        lessonId: 'day-49',
        badTurn1: 'Please show me another straps because these metal one feel loose.',
        expectedFix: 'other straps',
        turn2: 'I replaced my frayed cord under warranty with a durable steel one instead of another plastic charger.',
        turn3: 'One buckle was worn and the other had a bent hinge, while others prefer sturdy aluminum ones.',
        closing: 'Week 7 Checkpoint Quiz',
      },
      {
        lessonId: 'day-50',
        badTurn1: 'Yesterday she did a huge mistake on the pharmacy inventory and made me a favor.',
        expectedFix: 'made a huge mistake',
        turn2: 'Every Saturday I make a simple plan before I do my chores and fold the laundry.',
        turn3: 'After I do quick research and tidy up any mess, I take a break and have a warm chat.',
        closing: 'See you in Day 51!',
      },
      {
        lessonId: 'day-51',
        badTurn1: 'She is really good in coding and deeply proud for every rookie teammate.',
        expectedFix: 'good at',
        turn2: 'I am genuinely interested in robotics and proud of each rookie who becomes capable of troubleshooting.',
        turn3: 'My role is different from last year because I am responsible for safety and eager for our next match.',
        closing: 'See you in Day 52!',
      },
      {
        lessonId: 'day-52',
        badTurn1: 'Our prompt vanpool really depends of downtown traffic, so we discussed about timing.',
        expectedFix: 'depends on',
        turn2: 'My booking depends on morning traffic, so I rely on live updates and listen to alerts through my headset.',
        turn3: 'Whenever delays happen, I call the office right away and apologize for arriving late to reconfirm.',
        closing: 'See you in Day 53!',
      },
      {
        lessonId: 'day-53',
        badTurn1: 'Let us meet on the fountain and walk across the dark tunnel together.',
        expectedFix: 'meet at the fountain',
        turn2: 'We start at the stone fountain, stroll along the riverbank, and walk across the wooden footbridge.',
        turn3: 'Next we pass through a short tunnel, step into the warm greenhouse, and rest in the shade by the pond.',
        closing: 'See you in Day 54!',
      },
      {
        lessonId: 'day-54',
        badTurn1: 'Please explain me this worksheet because my tutor suggested me to practice early.',
        expectedFix: 'explain this worksheet to me',
        turn2: 'When I tutor a friend, I explain each outline to them and suggest making clean flashcards.',
        turn3: 'Last weekend I borrowed a clamp and pliers from my neighbor, and he lent me fresh sandpaper to take home.',
        closing: 'See you in Day 55!',
      },
      {
        lessonId: 'day-55',
        badTurn1: 'Every stalls opened early after volunteers decorated whole the block.',
        expectedFix: 'Every stall',
        turn2: 'Volunteers hung bunting across the whole street, and every vendor stall offered a free sample under a canopy.',
        turn3: 'Most visitors loved the crisp crust, and none of the pie entries disappointed the judges.',
        closing: 'See you in Day 56!',
      },
      {
        lessonId: 'day-56',
        badTurn1: 'Would you mind to wait on the patio while we check your reservation?',
        expectedFix: 'Would you mind waiting',
        turn2: 'I was wondering if we could request late checkout, and would you mind holding our bags?',
        turn3: 'Would you like a complimentary beverage while I accommodate your suite seating, or shall I call a cab?',
        closing: 'Week 8 Checkpoint Quiz',
      },
      {
        lessonId: 'day-57',
        badTurn1: 'We arrived early for to check the venue setup and label supplies.',
        expectedFix: 'in order to check',
        turn2: 'We arrive at the venue early in order to test the setup so that every attendee moves smoothly.',
        turn3: 'Besides assigning two helpers to coordinate snacks, we check audio twice; as a result, the screening runs smoothly.',
        closing: 'See you in Day 58!',
      },
      {
        lessonId: 'day-58',
        badTurn1: "In my view, I think that sequel is overrated, so I'm completely disagree with the hype.",
        expectedFix: 'In my view,',
        turn2: 'Personally, I tend to enjoy subtle stories that feel fairly convincing without loud plots.',
        turn3: 'I see your point, though I agree up to a point—staying respectful helps every viewpoint reach a compromise.',
        closing: 'See you in Day 59!',
      },
      {
        lessonId: 'day-59',
        badTurn1: 'That secluded pine lodge is definitely worth to book instead of drive five hours.',
        expectedFix: 'worth booking',
        turn2: 'On the one hand, secluded lodging offers calm mornings; on the other hand, coastal homes have big appeal.',
        turn3: 'Splitting a practical house is worth considering instead of paying steep rates after weighing every tradeoff.',
        closing: 'See you in Day 60!',
      },
      {
        lessonId: 'day-60',
        badTurn1: 'The bike lane is two times faster as driving, and I ride every second days.',
        expectedFix: 'twice as fast as',
        turn2: 'I started biking every other day, so my weekly mileage rose from 15 to 30 miles.',
        turn3: 'My monthly fuel usage dropped by roughly 30 percent, and biking is twice as fast as peak traffic.',
        closing: 'See you in Day 61!',
      },
      {
        lessonId: 'day-61',
        badTurn1: "My shipment suppose to arrive Tuesday, and I didn't meant to cause a mix-up.",
        expectedFix: 'My shipment was supposed to arrive',
        turn2: 'The parcel was supposed to hold blue bowls, yet it turned out to be mismatched plates.',
        turn3: "I didn't mean to delay your invoice—what I meant was we will verify and send a replacement to resolve it.",
        closing: 'See you in Day 62!',
      },
      {
        lessonId: 'day-62',
        badTurn1: 'We ended up to stay until midnight after I told everyone to check out it.',
        expectedFix: 'ended up staying',
        turn2: 'I reached out to old classmates to drop by our patio, and we got along with everyone immediately.',
        turn3: 'While catching up with friends, we ended up laughing for hours, and the evening turned out wonderful!',
        closing: 'See you in Day 63!',
      },
      {
        lessonId: 'day-63',
        badTurn1: 'To be honest with, I got sidetracked before the punchline—you kidding me?',
        expectedFix: 'To be honest',
        turn2: 'Actually, my camping anecdote sounded scary at first—anyway, it was just a raccoon unzipping my bag.',
        turn3: "My friends shouted 'No way! Seriously? What a relief!'—and by the way, everyone still reacts with laughter.",
        closing: 'Week 9 Checkpoint Quiz',
      },
      {
        lessonId: 'day-64',
        badTurn1: 'When our reunion will begin next month, we will share the faded photo album.',
        expectedFix: 'When our reunion begins',
        turn2: 'Last winter I was sorting boxes when I found an heirloom album my aunt had saved for decades.',
        turn3: 'Since January I have scanned sixty photos for our archive, and next summer I am going to pass down keepsake copies.',
        closing: 'See you in Day 65!',
      },
      {
        lessonId: 'day-65',
        badTurn1: 'Would you mind to check standby while I wait near the south pier?',
        expectedFix: 'Would you mind checking',
        turn2: 'Could you tell me where the replacement minibus stops, and do you know whether the crew will reroute our transfer?',
        turn3: "I don't have to pay a new fare, and I will keep my voucher handy in case this fog disruption delays us.",
        closing: 'See you in Day 66!',
      },
      {
        lessonId: 'day-66',
        badTurn1: 'Yesterday we made careful research and tried to submit the draft until Friday.',
        expectedFix: 'did careful research',
        turn2: 'Since Monday we have been assembling our prototype, and the flowchart has already been approved.',
        turn3: 'We did a full safety test and made two small edits so the final handoff must be completed by Friday.',
        closing: 'See you in Day 67!',
      },
      {
        lessonId: 'day-67',
        badTurn1: "You'd better to hydrate early, and I am used to unplug at nine.",
        expectedFix: "'d better hydrate",
        turn2: "You don't have to overhaul everything overnight, but you had better not skip breaks or burnout hits.",
        turn3: 'Now I avoid sitting all afternoon, remember to hydrate, and am completely used to unplugging early to wind down.',
        closing: 'See you in Day 68!',
      },
      {
        lessonId: 'day-68',
        badTurn1: 'It was so a gripping tale, and the soundtrack, that I loved, sounded crisp.',
        expectedFix: 'such a gripping tale',
        turn2: 'The indie drama had such a gripping plotline that I left deeply moved and intrigued by the protagonist.',
        turn3: 'To be fair, one scene felt slow, yet the cinematography, which stayed understated, made the film thought-provoking.',
        closing: 'See you in Day 69!',
      },
      {
        lessonId: 'day-69',
        badTurn1: 'Progress depends of daily practice, and despite of busy weeks I audit every slip-up.',
        expectedFix: 'depends on',
        turn2: 'My mentor explained that collocation to me, gave me some helpful advice, and suggested recording voice memos.',
        turn3: 'Despite busy schedules, I have practiced for months and am used to self-correcting until clean English feels automatic.',
        closing: 'See you in Day 70!',
      },
      {
        lessonId: 'day-70',
        badTurn1: 'Now I am used to speak aloud calmly, and once commencement will end we will celebrate.',
        expectedFix: 'am used to speaking',
        turn2: 'Ten weeks ago I used to hesitate before speaking, and since Day 1 I have built steady momentum and a real breakthrough.',
        turn3: 'Once I frame my certificate, I am going to embrace weekly talks—if I keep my pledge, this stepping-stone will shine!',
        closing: 'Week 10 Checkpoint Quiz',
      },
    ];

    for (const tc of w710Cases) {
      const hist: LessonInterviewTurn[] = [];
      const r1 = (
        await built.app.inject({
          method: 'POST',
          url: '/api/ai/lesson-interview',
          headers: { cookie, [CSRF_HEADER]: csrfToken },
          payload: { lessonId: tc.lessonId, history: hist, learnerReply: tc.badTurn1 },
        })
      ).json<LessonInterviewResponse>();
      expect(
        r1.corrections.some((c) => c.natural.toLowerCase().includes(tc.expectedFix.toLowerCase())),
        `${tc.lessonId} turn 1 missed expected fix "${tc.expectedFix}"; got ${JSON.stringify(r1.corrections)}`,
      ).toBe(true);
      expect(r1.completed).toBe(false);

      hist.push({ role: 'learner', text: tc.badTurn1 }, { role: 'coach', text: r1.coachReply });
      const r2 = (
        await built.app.inject({
          method: 'POST',
          url: '/api/ai/lesson-interview',
          headers: { cookie, [CSRF_HEADER]: csrfToken },
          payload: { lessonId: tc.lessonId, history: hist, learnerReply: tc.turn2 },
        })
      ).json<LessonInterviewResponse>();
      expect(r2.completed).toBe(false);

      hist.push({ role: 'learner', text: tc.turn2 }, { role: 'coach', text: r2.coachReply });
      const r3 = (
        await built.app.inject({
          method: 'POST',
          url: '/api/ai/lesson-interview',
          headers: { cookie, [CSRF_HEADER]: csrfToken },
          payload: { lessonId: tc.lessonId, history: hist, learnerReply: tc.turn3 },
        })
      ).json<LessonInterviewResponse>();
      expect(r3.metrics.goalSatisfied, `${tc.lessonId} turn 3 metrics not satisfied: ${JSON.stringify(r3.metrics)}`).toBe(true);
      expect(r3.completed).toBe(true);
      expect(r3.coachReply).toContain(tc.closing);
    }
  });
});
