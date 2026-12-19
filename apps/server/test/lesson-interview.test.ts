import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CSRF_HEADER,
  SESSION_COOKIE,
  type BootstrapResponse,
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
    expect(d14b3.coachReply).toContain('See you next lesson!');
  });
});
