import { expect, test, type Page } from '@playwright/test';
import { join } from 'node:path';
import { LESSONS, type LessonDefinition } from '../apps/web/src/lessons';
import { QUIZZES, type WeeklyQuizDefinition } from '../apps/web/src/quizzes';

interface AuditGuard {
  assertClean: () => Promise<void>;
}

const W46_LESSONS = LESSONS.filter((l) => l.day >= 22 && l.day <= 42);
const W46_QUIZZES = QUIZZES.filter((q) => q.week >= 4 && q.week <= 6);

const INTERVIEW_SCRIPTS: Readonly<
  Record<number, { badTurn1: string; expectedFix: string; turn2: string; turn3: string; closing: string }>
> = {
  22: {
    badTurn1: 'By the time we hurried to the boarding gate, the previous train had went without our luggage.',
    expectedFix: 'had gone',
    turn2: 'I panicked when I realized my suitcase had vanished before we checked in.',
    turn3: 'What a relief when the clerk had already found it before I called!',
    closing: 'See you in Day 23!',
  },
  23: {
    badTurn1: 'She said me the announcement was early and told that everyone waited.',
    expectedFix: 'told me',
    turn2: 'Then he asked me if I had heard the rumor and told me to clarify the message.',
    turn3: 'My colleague promised that she would repeat the reply clearly.',
    closing: 'See you in Day 24!',
  },
  24: {
    badTurn1: 'I have been knowing my steady progress all week and sketching nonstop.',
    expectedFix: 'have known',
    turn2: 'Actually, I have been painting every morning and making visible progress.',
    turn3: 'I have already finished three sketches and I have accomplished a real achievement.',
    closing: 'See you in Day 25!',
  },
  25: {
    badTurn1: 'I never put off it—I always pick up it and figure out it quickly.',
    expectedFix: 'put it off',
    turn2: 'When we run out of coffee, I pick it up and come up with a plan.',
    turn3: 'I ran into a friend who looks after my plants so I can carry on.',
    closing: 'See you in Day 26!',
  },
  26: {
    badTurn1: 'The glacier wind was very freezing, yet I felt amazed by the thrilling view.',
    expectedFix: 'absolutely freezing',
    turn2: 'At first the plot was pretty confusing, so I felt frustrated.',
    turn3: 'By the finale I was absolutely delighted by that fascinating story.',
    closing: 'See you in Day 27!',
  },
  27: {
    badTurn1: 'Last summer I could to swim slowly, and next year I will can dive.',
    expectedFix: 'could swim',
    turn2: 'After several attempts I finally managed to overcome the challenge.',
    turn3: 'Soon I will be able to reach a confident milestone and I will be allowed to solo.',
    closing: 'See you in Day 28!',
  },
  28: {
    badTurn1: 'He said me we had prepared well for that memorable episode.',
    expectedFix: 'told me',
    turn2: 'While we were setting up, a host told me to trust the turning point.',
    turn3: 'We managed to figure it out and truly appreciate the new perspective.',
    closing: 'Week 4 Checkpoint Quiz',
  },
  29: {
    badTurn1: "She mustn't have left the briefcase, and I should of checked.",
    expectedFix: "can't have",
    turn2: 'I must have misplaced my key and might have dropped it in the lobby.',
    turn3: 'In hindsight, I admit I should have double-checked before assuming.',
    closing: 'See you in Day 30!',
  },
  30: {
    badTurn1: 'If I would have known earlier, I would have rebooked without feeling upset.',
    expectedFix: 'if I had known',
    turn2: 'If I had checked the consequence, we would have altered our route wisely.',
    turn3: 'I am thankful we got a fortunate refund; otherwise we would have missed it.',
    closing: 'See you in Day 31!',
  },
  31: {
    badTurn1: 'I wish I have more flexibility in my daily schedule right now.',
    expectedFix: 'wish I had',
    turn2: 'I wish I could be more spontaneous, and I wish I had committed sooner.',
    turn3: 'If only I had practiced quietly with discipline to build my ambition.',
    closing: 'See you in Day 32!',
  },
  32: {
    badTurn1: 'Old Hall, that opened a century ago, honors fine local heritage.',
    expectedFix: ', which opened',
    turn2: 'Our guide, who knows every resident, showed a founder whose craftsmanship lasts.',
    turn3: 'The stone monument, which they renovated carefully, preserves our origin.',
    closing: 'See you in Day 33!',
  },
  33: {
    badTurn1: 'We had fixed our roof by a specialist after comparing each estimate.',
    expectedFix: 'had our roof fixed',
    turn2: 'We had the appliance installed by a plumber and got my coat altered by a tailor.',
    turn3: 'However, I still maintain small shelves independently by myself.',
    closing: 'See you in Day 34!',
  },
  34: {
    badTurn1: "Don't forget packing your checklist before you pause distractions.",
    expectedFix: "don't forget to pack",
    turn2: 'I stopped checking alerts at night and tried drinking herbal tea as an experiment.',
    turn3: 'I always remember to keep that effective ritual and try to focus.',
    closing: 'See you in Day 35!',
  },
  35: {
    badTurn1: 'Tomorrow at noon I will be work on our solar target.',
    expectedFix: 'will be working',
    turn2: 'This time next month I will be launching the new phase on our horizon.',
    turn3: 'By next year we will have completed every projection and will have achieved our goal.',
    closing: 'Week 5 Checkpoint Quiz',
  },
  36: {
    badTurn1: 'Despite of the muddy tide, we packed compact essentials as a precaution.',
    expectedFix: 'despite',
    turn2: 'Despite the heavy drizzle, we will proceed unless a gale arrives.',
    turn3: 'We always carry a spare poncho in case the path turns muddy.',
    closing: 'See you in Day 37!',
  },
  37: {
    badTurn1: 'I am used to wake early while adjusting to an unfamiliar climate.',
    expectedFix: 'am used to waking',
    turn2: 'I used to live in a warm town, so I am getting used to cycling in winter.',
    turn3: 'After a gradual shift, I am used to the brisk pace and local custom feels like the norm.',
    closing: 'See you in Day 38!',
  },
  38: {
    badTurn1: 'It was so a vivid show with remarkable talent and hearty applause.',
    expectedFix: 'such a vivid show',
    turn2: 'The crowd was so intense that the hall felt too packed to move.',
    turn3: 'It was such a captivating night, and the café was close enough to walk to.',
    closing: 'See you in Day 39!',
  },
  39: {
    badTurn1: 'My fluency feels very easier when I practice with patience.',
    expectedFix: 'much easier',
    turn2: 'The more consistent my rhythm is, the smoother my technique becomes.',
    turn3: 'Stamina is just as important as balance, and practice is far better than rushing.',
    closing: 'See you in Day 40!',
  },
  40: {
    badTurn1: 'You had better to check the urgent caution before taking a shortcut.',
    expectedFix: 'had better check',
    turn2: 'We had better not risk the dark trail—I would rather pick a scenic option.',
    turn3: 'I prefer keeping a flexible itinerary to rushing, which feels sensible and wise.',
    closing: 'See you in Day 41!',
  },
  41: {
    badTurn1: 'Our central tram station is being build and must approved soon.',
    expectedFix: 'is being built',
    turn2: 'The facility is being modernized now, and new funding has been approved.',
    turn3: 'Every accessible ramp should be sustained so the impact lasts.',
    closing: 'See you in Day 42',
  },
  42: {
    badTurn1: 'What I love most it is genuine clarity and a fulfilling bond.',
    expectedFix: 'What I love most is',
    turn2: 'What really matters is steady focus, and it was our choir that gave me a spark.',
    turn3: 'What stands out at its core is how fulfilling genuine emphasis feels.',
    closing: 'Week 6 Checkpoint Quiz',
  },
};

function diagramTestId(lesson: LessonDefinition): string {
  return `${lesson.grammar.visual.kind.replace(/_/g, '-')}-diagram`;
}

async function maybeShot(page: Page, name: string, fullPage = false): Promise<void> {
  const dir = process.env.FF_QA_SHOT_DIR;
  if (!dir) return;
  await page.screenshot({ path: join(dir, `${name}.png`), fullPage });
}

async function attachAuditGuards(page: Page): Promise<AuditGuard> {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedResponses: string[] = [];

  await page.addInitScript(() => {
    const w = window as unknown as { __ffCspViolations?: string[] };
    w.__ffCspViolations = [];
    document.addEventListener('securitypolicyviolation', (ev) => {
      w.__ffCspViolations?.push(`${ev.violatedDirective}: ${ev.blockedURI}`);
    });
  });

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('response', (res) => {
    if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
  });

  return {
    async assertClean() {
      const cspViolations = await page.evaluate(() => {
        const w = window as unknown as { __ffCspViolations?: string[] };
        return w.__ffCspViolations ?? [];
      });
      expect(consoleErrors, `Console errors: ${consoleErrors.join(' | ')}`).toEqual([]);
      expect(pageErrors, `Page errors: ${pageErrors.join(' | ')}`).toEqual([]);
      expect(cspViolations, `CSP violations: ${cspViolations.join(' | ')}`).toEqual([]);
      expect(failedResponses, `Failed HTTP responses: ${failedResponses.join(' | ')}`).toEqual([]);
    },
  };
}

function parseClockSeconds(mmss: string): number {
  const m = mmss.trim().match(/^(\d+):(\d{2})$/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : -1;
}

function parseAudioTime(text: string): { elapsed: number; total: number } {
  const parts = text.split('/').map((s) => s.trim());
  if (parts.length !== 2) return { elapsed: -1, total: -1 };
  return { elapsed: parseClockSeconds(parts[0]!), total: parseClockSeconds(parts[1]!) };
}

async function selectLearner(page: Page, name: string): Promise<void> {
  await page.goto('/');
  await expect(page.getByTestId('saved-profiles-section')).toBeVisible();
  const card = page.getByTestId('saved-profile-card').filter({ hasText: name }).first();
  await card.getByTestId('select-saved-profile').click();
  await expect(page.getByTestId('dashboard-page')).toBeVisible();
}

async function openWeek(page: Page, week: number): Promise<void> {
  await expect(page.getByTestId(`week-${week}-card`)).toBeVisible();
  await page.getByTestId(`open-week-${week}`).click();
  await expect(page.getByTestId('week-page')).toHaveAttribute('data-week', String(week));
}

async function walkThroughLesson(page: Page, lesson: LessonDefinition): Promise<void> {
  const week = Math.floor((lesson.day - 1) / 7) + 1;
  await openWeek(page, week);
  await expect(page.getByTestId(`day${lesson.day}-card`)).toContainText(lesson.title);
  if (lesson.day === 22 || lesson.day === 29 || lesson.day === 36) {
    await maybeShot(page, `w${week}-page`);
  }
  await page.getByTestId(`open-day-${lesson.day}`).click();
  await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', lesson.id);

  // Audio player: real duration > 25s, Play -> 5 speeds -> Stop + all 10 vocab clips
  await expect
    .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
      timeout: 10_000,
      message: `${lesson.id} audio-time never loaded a non-zero total duration`,
    })
    .toBeGreaterThan(25);

  await page.getByTestId('audio-play').click();
  await expect(page.getByTestId('audio-play')).toContainText('Pause');
  for (const sp of ['0.5', '0.85', '1.2', '1.5', '1']) {
    await page.getByTestId(`audio-speed-${sp}`).click();
    await expect(page.getByTestId(`audio-speed-${sp}`)).toHaveClass(/on/);
  }
  await page.getByTestId('audio-stop').click();
  await expect(page.getByTestId('audio-play')).toContainText('Play');

  for (let i = 0; i < 10; i++) {
    const btn = page.getByTestId(`word-audio-${i}`);
    await expect(btn).toBeEnabled();
    await btn.click();
  }

  // Section 1: Vocabulary save + Match all 6
  await page.getByTestId('word-save-0').click();
  await expect(page.getByTestId('word-save-0')).toContainText('In Word Notebook');
  await page.getByTestId('word-save-9').click();
  await expect(page.getByTestId('word-save-9')).toContainText('In Word Notebook');
  for (const w of lesson.match) {
    await page.getByTestId(`match-word-${w}`).click();
    await page.getByTestId(`match-meaning-${w}`).click();
  }
  await page.getByTestId('finish-1').click();
  await expect(page.getByTestId('finish-1')).toContainText('Done');

  // Section 2: Listen & Read (text + 5 T/F + 2 MC)
  await page.getByTestId('toggle-text').click();
  await expect(page.getByTestId('reading-text')).toContainText('Helpful words:');
  for (let i = 0; i < lesson.trueFalse.length; i++) {
    const ans = lesson.trueFalse[i]!.answer;
    await page.getByTestId(`tf-${i}-${ans ? 'false' : 'true'}`).click();
    await page.getByTestId(`tf-${i}-${ans ? 'true' : 'false'}`).click();
    await expect(page.getByTestId(`tf-${i}-${ans ? 'true' : 'false'}`)).toHaveClass(/right/);
  }
  for (let i = 0; i < lesson.choice.length; i++) {
    const ans = lesson.choice[i]!.answer;
    await page.getByTestId(`mc-${i}-${ans === 0 ? 1 : 0}`).click();
    await page.getByTestId(`mc-${i}-${ans}`).click();
    await expect(page.getByTestId(`mc-${i}-${ans}`)).toHaveClass(/right/);
  }
  await page.getByTestId('finish-2').click();

  // Section 3: Grammar SVG Diagram + Highlight + 4 Notice items
  const diag = page.getByTestId(diagramTestId(lesson));
  await expect(diag).toBeVisible();
  await diag.scrollIntoViewIfNeeded();
  await maybeShot(page, `day${lesson.day}-grammar`);

  await page.getByTestId('highlight-adverbs').click();
  expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThanOrEqual(4);
  await page.getByTestId('highlight-adverbs').click();
  expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBe(0);

  for (let i = 0; i < lesson.grammar.notice.length; i++) {
    const rule = lesson.grammar.notice[i]!.rule;
    await page.getByTestId(`notice-${i}-${rule === 'A' ? 'B' : 'A'}`).click();
    await page.getByTestId(`notice-${i}-${rule}`).click();
    await expect(page.getByTestId(`notice-${i}-${rule}`)).toHaveClass(/right/);
  }
  await page.getByTestId('finish-3').click();

  // Section 4: Exercises A–F (all items wrong & right)
  const ex = lesson.exercises;
  for (let i = 0; i < ex.pickSentence.length; i++) {
    const item = ex.pickSentence[i]!;
    await page.getByTestId(`pick-${i}-${item.answer === 0 ? 1 : 0}`).click();
    await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
    await page.getByTestId(`pick-${i}-${item.answer}`).click();
    await expect(page.getByTestId(`pick-${i}-${item.answer}`)).toHaveClass(/right/);
  }

  for (let i = 0; i < ex.rewrite.length; i++) {
    await page.getByTestId(`typed-rw-${i}`).fill(ex.rewrite[i]!.answers[0]!);
  }
  await page.getByTestId('check-rw').click();
  await expect(page.getByTestId('score-rw')).toHaveText(`${ex.rewrite.length} / ${ex.rewrite.length} correct`);

  for (let i = 0; i < ex.verbForm.length; i++) {
    await page.getByTestId(`typed-vf-${i}`).fill(ex.verbForm[i]!.answers[0]!);
  }
  await page.getByTestId('check-vf').click();
  await expect(page.getByTestId('score-vf')).toHaveText(`${ex.verbForm.length} / ${ex.verbForm.length} correct`);

  for (let i = 0; i < ex.questions.length; i++) {
    await page.getByTestId(`typed-q-${i}`).fill(ex.questions[i]!.answers[0]!);
  }
  await page.getByTestId('check-q').click();
  await expect(page.getByTestId('score-q')).toHaveText(`${ex.questions.length} / ${ex.questions.length} correct`);

  for (let i = 0; i < ex.vocabGaps.length; i++) {
    await page.getByTestId(`typed-e2-${i}`).fill(ex.vocabGaps[i]!.answers[0]!);
  }
  await page.getByTestId('check-e2').click();
  await expect(page.getByTestId('score-e2')).toHaveText(`${ex.vocabGaps.length} / ${ex.vocabGaps.length} correct`);

  for (let i = 0; i < ex.order.length; i++) {
    const item = ex.order[i]!;
    for (const w of item.answer) {
      await page.locator(`[data-testid="order-${i}-${w}"]:not([disabled])`).first().click();
    }
    await expect(page.getByTestId(`order-box-${i}`)).toContainText(item.answer[item.answer.length - 1]!);
  }
  await page.getByTestId('finish-4').click();

  // Section 5: Goal-Driven AI Coach Interview (3 turns + mistake correction + completion)
  const script = INTERVIEW_SCRIPTS[lesson.day]!;
  await expect(page.getByTestId('lesson-interview')).toBeVisible();
  await page.getByTestId('interview-listen-0').click();
  await page.getByTestId('interview-listen-0').click();

  await page.getByTestId('interview-input').fill(script.badTurn1);
  await page.getByTestId('interview-send').click();
  await expect(page.getByTestId('interview-correction').first()).toContainText(script.expectedFix, { timeout: 20_000 });
  await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

  await page.getByTestId('interview-input').fill(script.turn2);
  await page.getByTestId('interview-send').click();
  await expect(page.getByTestId('metric-turns')).toContainText('2 / 3', { timeout: 20_000 });

  await page.getByTestId('interview-input').fill(script.turn3);
  await page.getByTestId('interview-send').click();
  await expect(page.getByTestId('interview-complete-card')).toBeVisible({ timeout: 20_000 });
  await expect(page.getByTestId('interview-feed')).toContainText(script.closing);

  await page.getByTestId('finish-5').click();
  await expect(page.getByTestId('day-complete-banner')).toContainText(`Day ${lesson.day} complete`);
  if (lesson.day % 7 === 0) {
    await expect(page.getByTestId(`open-week-${week}-quiz-banner`)).toBeVisible();
  }
  await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 6_000 });
}

async function runWeeklyQuizFlow(
  page: Page,
  quiz: WeeklyQuizDefinition,
  request: { get: (url: string) => Promise<{ status: () => number; body: () => Promise<Buffer> }> },
): Promise<void> {
  const audioRes = await request.get(quiz.readingPassage.audio);
  expect(audioRes.status()).toBe(200);
  expect((await audioRes.body()).byteLength).toBeGreaterThan(80_000);

  await selectLearner(page, 'Jordan');
  await openWeek(page, quiz.week);
  await expect(page.getByTestId(`week-${quiz.week}-quiz-card`)).toBeVisible();
  await page.getByTestId(`week-${quiz.week}-quiz-card`).scrollIntoViewIfNeeded();
  await maybeShot(page, `w${quiz.week}-quiz-card`);

  await page.getByTestId(`open-week-${quiz.week}-quiz`).click();
  await expect(page.getByTestId('quiz-player-page')).toBeVisible();
  await expect(page.getByTestId('quiz-player-page')).toContainText(`Day ${quiz.dayRange[0]}–${quiz.dayRange[1]} diagnostic`);
  await expect(page.getByTestId('quiz-answered-counter')).toHaveText('0 / 24 answered');

  // Audio player + passage toggle
  await page.getByTestId('quiz-audio-speed-1.5').click();
  await expect(page.getByTestId('quiz-audio-speed-1.5')).toHaveClass(/on/);
  await page.getByTestId('quiz-audio-play').click();
  await page.waitForTimeout(150);
  await page.getByTestId('quiz-audio-stop').click();
  await page.getByTestId('quiz-toggle-passage').click();
  await expect(page.getByTestId('quiz-passage-text')).toHaveCount(0);
  await page.getByTestId('quiz-toggle-passage').click();
  await expect(page.getByTestId('quiz-passage-text')).toBeVisible();

  const allQuestions = quiz.parts.flatMap((p) => p.questions);
  const wrongSet = new Set(['v1', 'g7', 'f1', 'r1']);

  const answerOne = async (q: (typeof allQuestions)[number], forceWrong: boolean) => {
    if (q.kind === 'mc') {
      const idx = forceWrong ? (q.answer === 0 ? 1 : 0) : q.answer;
      await page.getByTestId(`quiz-${q.id}-opt-${idx}`).click();
    } else if (q.kind === 'tf') {
      const val = forceWrong ? !q.answer : q.answer;
      await page.getByTestId(`quiz-${q.id}-${val ? 'true' : 'false'}`).click();
    } else {
      await page.getByTestId(`quiz-${q.id}-input`).fill(forceWrong ? 'wrongformxyz' : q.answers[0]!);
    }
  };

  // Answer first 3 items (v1 wrong, g1 right, f1 wrong) -> reload -> verify draft recovery
  const v1 = allQuestions.find((q) => q.id === 'v1')!;
  const g1 = allQuestions.find((q) => q.id === 'g1')!;
  const f1 = allQuestions.find((q) => q.id === 'f1')!;
  await answerOne(v1, true);
  await answerOne(g1, false);
  await answerOne(f1, true);
  await expect(page.getByTestId('quiz-answered-counter')).toHaveText('3 / 24 answered');
  await expect(page.getByTestId('quiz-save-status')).toContainText('Saved on this laptop', { timeout: 6_000 });

  await page.reload();
  const card = page.getByTestId('saved-profile-card').filter({ hasText: 'Jordan' }).first();
  await card.getByTestId('select-saved-profile').click();
  await openWeek(page, quiz.week);
  await expect(page.getByTestId(`open-week-${quiz.week}-quiz`)).toContainText(`Continue Week ${quiz.week} Quiz (3/24)`);
  await page.getByTestId(`open-week-${quiz.week}-quiz`).click();
  await expect(page.getByTestId('quiz-answered-counter')).toHaveText('3 / 24 answered');

  // Fill remaining 21 questions -> 20/24 (83%) with exactly 4 misses (v1, g7, f1, r1)
  for (const q of allQuestions) {
    if (q.id === 'v1' || q.id === 'g1' || q.id === 'f1') continue;
    await answerOne(q, wrongSet.has(q.id));
  }
  await expect(page.getByTestId('quiz-answered-counter')).toHaveText('24 / 24 answered');
  await page.getByTestId('quiz-submit-btn').click();
  await expect(page.getByTestId('quiz-results')).toBeVisible();
  await expect(page.getByTestId('quiz-results')).toContainText('83%');
  await expect(page.getByTestId('quiz-results')).toContainText('20 / 24');
  await expect(page.getByTestId('quiz-band-badge')).toHaveText('Passed');
  await expect(page.getByTestId('quiz-recap-transfer-banner')).toContainText('4');

  // Clear all 4 missed quiz items in Daily Recap!
  await page.getByTestId('nav-recap').click();
  await expect(page.getByTestId('recap-page')).toBeVisible();
  for (const missId of ['v1', 'g7', 'f1', 'r1']) {
    const q = allQuestions.find((x) => x.id === missId)!;
    const itemKey = `${q.sourceLessonId}:quiz:${quiz.id}:${q.id}`;
    const recapCard = page.locator(`[data-testid="recap-card"][data-item-key="${itemKey}"]`);
    await expect(recapCard).toBeVisible();
    if (q.kind === 'mc') {
      await recapCard.getByTestId(`recap-opt-${q.answer}`).click();
    } else if (q.kind === 'tf') {
      await recapCard.getByTestId('recap-quiz-passage-toggle').click();
      await expect(recapCard.getByTestId('recap-quiz-audio')).toBeVisible();
      await recapCard.getByTestId(`recap-tf-${q.answer ? 'true' : 'false'}`).click();
    } else {
      await recapCard.getByTestId('recap-input').fill(q.answers[0]!);
      await recapCard.getByTestId('recap-check').click();
    }
    await expect(recapCard).toHaveCount(0, { timeout: 5_000 });
  }

  // Verify Course Home Week card shows Quiz 83% & Day 28/35/42 banner links directly to quiz
  await page.getByTestId('nav-course').click();
  await expect(page.getByTestId(`week-${quiz.week}-card-quiz-pill`)).toContainText('Quiz 83%');
  await openWeek(page, quiz.week);
  await expect(page.getByTestId(`week-${quiz.week}-quiz-best`)).toContainText('Best: 83%');
  await page.getByTestId(`open-day-${quiz.dayRange[1]}`).click();
  await page.getByTestId(`open-week-${quiz.week}-quiz-banner`).click();
  await expect(page.getByTestId('quiz-results')).toBeVisible();

  // Verify Profile scorecard shows 83% (20/24)
  await page.getByTestId('nav-profile').click();
  await expect(page.getByTestId(`profile-quiz-week-${quiz.week}`)).toContainText('83% (20/24)');
}

test.describe('FluentForge Weeks 4–6 Exhaustive QA Audit (Days 22–42 + Quizzes 4–6 + 297 MP3s)', () => {
  test('01. Setup learner & verify Weeks-only Course Home displays all 6 Weeks cleanly', async ({ page }) => {
    const guard = await attachAuditGuards(page);
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, message: 'Connected to gemini-4-hydrogen.', model: 'gemini-4-hydrogen', reply: 'Ready!' }),
      }),
    );

    await page.goto('/');
    await page.getByTestId('onboarding-name').fill('Jordan');
    await page.getByTestId('onboarding-city').fill('Seattle');
    await page.getByTestId('onboarding-job').fill('Master intermediate English');
    await page.getByTestId('onboarding-submit').click();

    await page.getByTestId('key-setup-input').fill('ff-qa-w46-valid-mock-key-000001');
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-success')).toBeVisible();
    await page.getByTestId('key-setup-continue').click();

    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    for (let w = 1; w <= 10; w++) {
      await expect(page.getByTestId(`week-${w}-card`)).toContainText(`Week ${w}`);
    }
    await expect(page.getByTestId('day1-card')).toHaveCount(0);
    await expect(page.getByTestId('day22-card')).toHaveCount(0);
    await expect(page.getByTestId('week-4-quiz-card')).toHaveCount(0);
    await maybeShot(page, '00-weeks6-home', true);

    await guard.assertClean();
  });

  for (const lesson of W46_LESSONS) {
    test(`Day ${lesson.day}: "${lesson.title}" — audio, all 5 sections, SVG diagram, Exercises A–F & AI Coach`, async ({
      page,
    }) => {
      const guard = await attachAuditGuards(page);
      await selectLearner(page, 'Jordan');
      await walkThroughLesson(page, lesson);
      await guard.assertClean();
    });
  }

  for (const quiz of W46_QUIZZES) {
    test(`Week ${quiz.week} Checkpoint Quiz (Days ${quiz.dayRange[0]}–${quiz.dayRange[1]}) — audio, reload draft, 100% Recap transfer & Profile`, async ({
      page,
      request,
    }) => {
      const guard = await attachAuditGuards(page);
      await runWeeklyQuizFlow(page, quiz, request);
      if (quiz.week === 6) {
        await page.getByTestId('profile-journey-diagram').scrollIntoViewIfNeeded();
        await maybeShot(page, '99-profile-6-weeks-journey', true);
        await page.getByTestId('nav-course').click();
        await expect(page.getByTestId('week-6-card-quiz-pill')).toContainText('Quiz 83%');
        await maybeShot(page, '99-weeks6-dashboard-done', true);
      }
      await guard.assertClean();
    });
  }

  test('All 297 Weeks 4–6 audio assets (Days 22–42 + Quizzes 4–6) return HTTP 200, audio/*, >1KB & decode in Chromium', async ({
    page,
    request,
  }) => {
    test.setTimeout(240_000);
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Jordan');

    const allUrls: string[] = [];
    for (const l of W46_LESSONS) {
      for (const v of l.vocab) if (v.audio) allUrls.push(v.audio);
      for (const p of l.text) if (p.audio) allUrls.push(p.audio);
      allUrls.push(l.aiTask.openingAudio);
    }
    for (const q of W46_QUIZZES) {
      allUrls.push(q.readingPassage.audio);
    }
    expect(allUrls).toHaveLength(297);

    // Check every URL returns HTTP 200, audio/*, and >1KB
    for (const url of allUrls) {
      const res = await request.get(url);
      expect(res.status(), `Bad HTTP status for ${url}`).toBe(200);
      expect(res.headers()['content-type'] ?? '', `Bad content-type for ${url}`).toMatch(/^audio\//);
      expect((await res.body()).byteLength, `Too small: ${url}`).toBeGreaterThan(1000);
    }

    // Decode all 297 audio tracks in real Chromium batches and confirm duration > 0
    const badDecodes = await page.evaluate(async (urls: string[]) => {
      const failures: string[] = [];
      const batchSize = 8;
      for (let i = 0; i < urls.length; i += batchSize) {
        const chunk = urls.slice(i, i + batchSize);
        const res = await Promise.all(
          chunk.map(
            (url) =>
              new Promise<string | null>((resolve) => {
                const a = new Audio();
                a.preload = 'metadata';
                const timer = window.setTimeout(() => {
                  a.src = '';
                  resolve(`${url} (timeout)`);
                }, 8000);
                a.addEventListener(
                  'loadedmetadata',
                  () => {
                    window.clearTimeout(timer);
                    const ok = Number.isFinite(a.duration) && a.duration > 0;
                    a.src = '';
                    resolve(ok ? null : `${url} (duration=${a.duration})`);
                  },
                  { once: true },
                );
                a.addEventListener(
                  'error',
                  () => {
                    window.clearTimeout(timer);
                    a.src = '';
                    resolve(`${url} (decode error)`);
                  },
                  { once: true },
                );
                a.src = url;
              }),
          ),
        );
        for (const f of res) if (f) failures.push(f);
      }
      return failures;
    }, allUrls);

    expect(badDecodes, `Failed Chromium audio decodes: ${badDecodes.join(', ')}`).toEqual([]);
    await guard.assertClean();
  });
});
