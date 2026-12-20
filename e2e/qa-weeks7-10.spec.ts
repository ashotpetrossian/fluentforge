import { expect, test, type Page } from '@playwright/test';
import { join } from 'node:path';
import { LESSONS, type LessonDefinition } from '../apps/web/src/lessons';
import { QUIZZES, type WeeklyQuizDefinition } from '../apps/web/src/quizzes';

interface AuditGuard {
  assertClean: () => Promise<void>;
}

const W710_LESSONS = LESSONS.filter((l) => l.day >= 43 && l.day <= 70);
const W710_QUIZZES = QUIZZES.filter((q) => q.week >= 7 && q.week <= 10);

const INTERVIEW_SCRIPTS: Readonly<
  Record<number, { badTurn1: string; expectedFix: string; turn2: string; turn3: string; closing: string }>
> = {
  43: {
    badTurn1: 'As soon as my plane will land at the terminal, I will alert my brother curbside.',
    expectedFix: 'As soon as my plane lands',
    turn2: 'Before I walk off the jetway, I am going to check which carousel handles our bags.',
    turn3: 'Once I pass the checkpoint and claim my bag, I will wait inside until my rideshare arrives.',
    closing: 'See you in Day 44!',
  },
  44: {
    badTurn1: "Everyone are relaxing by the fireplace, and I didn't order nothing yet.",
    expectedFix: 'Everyone is',
    turn2: 'Nobody rushes in my favorite reading nook, and I always order something warm like cocoa.',
    turn3: 'Everything feels calm when I browse books somewhere quiet with a warm scone to unwind.',
    closing: 'See you in Day 45!',
  },
  45: {
    badTurn1: 'Neither oak or beige wallpaper matched our cozy living room floorplan.',
    expectedFix: 'Neither oak nor',
    turn2: 'We picked both a warm wool rug and a pale oak cabinet with a deep drawer.',
    turn3: 'Neither dark wallpaper nor shiny fabric feels inviting, and neither of us is changing the lampshade.',
    closing: 'See you in Day 46!',
  },
  46: {
    badTurn1: 'Please submit my weekly agenda until Friday at five so nothing is overdue.',
    expectedFix: 'submit my weekly agenda by Friday',
    turn2: 'On Monday mornings I allocate quiet time for forty minutes so I can finalize every slot.',
    turn3: 'During a busy quarter I review notes while coffee brews, and our desk stays open until six.',
    closing: 'See you in Day 47!',
  },
  47: {
    badTurn1: 'She cooks very good every weekend and sprints fastly across the court.',
    expectedFix: 'cooks very well',
    turn2: 'Lately I have worked hard to slice pears evenly and whisk the batter smoothly.',
    turn3: 'I keep a nimble grip, sprint fast toward the net, and hardly ever miss a serve.',
    closing: 'See you in Day 48!',
  },
  48: {
    badTurn1: 'If water will freeze overnight, morning frost covers the patio.',
    expectedFix: 'If water freezes',
    turn2: 'Whenever bright sunlight hits the glass, overnight frost melts fast. If warm steam touches cold metal, tiny drops condense quickly.',
    turn3: 'If a chilly breeze arrives tomorrow afternoon, I will cover the herbs before air turns humid and puddles evaporate.',
    closing: 'See you in Day 49!',
  },
  49: {
    badTurn1: 'Please show me another straps because these metal one feel loose.',
    expectedFix: 'other straps',
    turn2: 'I replaced my frayed cord under warranty with a durable steel one instead of another plastic charger.',
    turn3: 'One buckle was worn and the other had a bent hinge, while others prefer sturdy aluminum ones.',
    closing: 'Week 7 Checkpoint Quiz',
  },
  50: {
    badTurn1: 'Yesterday she did a huge mistake on the pharmacy inventory and made me a favor.',
    expectedFix: 'made a huge mistake',
    turn2: 'Every Saturday I make a simple plan before I do my chores and fold the laundry.',
    turn3: 'After I do quick research and tidy up any mess, I take a break and have a warm chat.',
    closing: 'See you in Day 51!',
  },
  51: {
    badTurn1: 'She is really good in coding and deeply proud for every rookie teammate.',
    expectedFix: 'good at',
    turn2: 'I am genuinely interested in robotics and proud of each rookie who becomes capable of troubleshooting.',
    turn3: 'My role is different from last year because I am responsible for safety and eager for our next match.',
    closing: 'See you in Day 52!',
  },
  52: {
    badTurn1: 'Our prompt vanpool really depends of downtown traffic, so we discussed about timing.',
    expectedFix: 'depends on',
    turn2: 'My booking depends on morning traffic, so I rely on live updates and listen to alerts through my headset.',
    turn3: 'Whenever delays happen, I call the office right away and apologize for arriving late to reconfirm.',
    closing: 'See you in Day 53!',
  },
  53: {
    badTurn1: 'Let us meet on the fountain and walk across the dark tunnel together.',
    expectedFix: 'meet at the fountain',
    turn2: 'We start at the stone fountain, stroll along the riverbank, and walk across the wooden footbridge.',
    turn3: 'Next we pass through a short tunnel, step into the warm greenhouse, and rest in the shade by the pond.',
    closing: 'See you in Day 54!',
  },
  54: {
    badTurn1: 'Please explain me this worksheet because my tutor suggested me to practice early.',
    expectedFix: 'explain this worksheet to me',
    turn2: 'When I tutor a friend, I explain each outline to them and suggest making clean flashcards.',
    turn3: 'Last weekend I borrowed a clamp and pliers from my neighbor, and he lent me fresh sandpaper to take home.',
    closing: 'See you in Day 55!',
  },
  55: {
    badTurn1: 'Every stalls opened early after volunteers decorated whole the block.',
    expectedFix: 'Every stall',
    turn2: 'Volunteers hung bunting across the whole street, and every vendor stall offered a free sample under a canopy.',
    turn3: 'Most visitors loved the crisp crust, and none of the pie entries disappointed the judges.',
    closing: 'See you in Day 56!',
  },
  56: {
    badTurn1: 'Would you mind to wait on the patio while we check your reservation?',
    expectedFix: 'Would you mind waiting',
    turn2: 'I was wondering if we could request late checkout, and would you mind holding our bags?',
    turn3: 'Would you like a complimentary beverage while I accommodate your suite seating, or shall I call a cab?',
    closing: 'Week 8 Checkpoint Quiz',
  },
  57: {
    badTurn1: 'We arrived early for to check the venue setup and label supplies.',
    expectedFix: 'in order to check',
    turn2: 'We arrive at the venue early in order to test the setup so that every attendee moves smoothly.',
    turn3: 'Besides assigning two helpers to coordinate snacks, we check audio twice; as a result, the screening runs smoothly.',
    closing: 'See you in Day 58!',
  },
  58: {
    badTurn1: "In my view, I think that sequel is overrated, so I'm completely disagree with the hype.",
    expectedFix: 'In my view,',
    turn2: 'Personally, I tend to enjoy subtle stories that feel fairly convincing without loud plots.',
    turn3: 'I see your point, though I agree up to a point—staying respectful helps every viewpoint reach a compromise.',
    closing: 'See you in Day 59!',
  },
  59: {
    badTurn1: 'That secluded pine lodge is definitely worth to book instead of drive five hours.',
    expectedFix: 'worth booking',
    turn2: 'On the one hand, secluded lodging offers calm mornings; on the other hand, coastal homes have big appeal.',
    turn3: 'Splitting a practical house is worth considering instead of paying steep rates after weighing every tradeoff.',
    closing: 'See you in Day 60!',
  },
  60: {
    badTurn1: 'The bike lane is two times faster as driving, and I ride every second days.',
    expectedFix: 'twice as fast as',
    turn2: 'I started biking every other day, so my weekly mileage rose from 15 to 30 miles.',
    turn3: 'My monthly fuel usage dropped by roughly 30 percent, and biking is twice as fast as peak traffic.',
    closing: 'See you in Day 61!',
  },
  61: {
    badTurn1: "My shipment suppose to arrive Tuesday, and I didn't meant to cause a mix-up.",
    expectedFix: 'My shipment was supposed to arrive',
    turn2: 'The parcel was supposed to hold blue bowls, yet it turned out to be mismatched plates.',
    turn3: "I didn't mean to delay your invoice—what I meant was we will verify and send a replacement to resolve it.",
    closing: 'See you in Day 62!',
  },
  62: {
    badTurn1: 'We ended up to stay until midnight after I told everyone to check out it.',
    expectedFix: 'ended up staying',
    turn2: 'I reached out to old classmates to drop by our patio, and we got along with everyone immediately.',
    turn3: 'While catching up with friends, we ended up laughing for hours, and the evening turned out wonderful!',
    closing: 'See you in Day 63!',
  },
  63: {
    badTurn1: 'To be honest with, I got sidetracked before the punchline—you kidding me?',
    expectedFix: 'To be honest',
    turn2: 'Actually, my camping anecdote sounded scary at first—anyway, it was just a raccoon unzipping my bag.',
    turn3: "My friends shouted 'No way! Seriously? What a relief!'—and by the way, everyone still reacts with laughter.",
    closing: 'Week 9 Checkpoint Quiz',
  },
  64: {
    badTurn1: 'When our reunion will begin next month, we will share the faded photo album.',
    expectedFix: 'When our reunion begins',
    turn2: 'Last winter I was sorting boxes when I found an heirloom album my aunt had saved for decades.',
    turn3: 'Since January I have scanned sixty photos for our archive, and next summer I am going to pass down keepsake copies.',
    closing: 'See you in Day 65!',
  },
  65: {
    badTurn1: 'Would you mind to check standby while I wait near the south pier?',
    expectedFix: 'would you mind checking',
    turn2: 'Could you tell me where the replacement minibus stops, and do you know whether the crew will reroute our transfer?',
    turn3: "I don't have to pay a new fare, and I will keep my voucher handy in case this fog disruption delays us.",
    closing: 'See you in Day 66!',
  },
  66: {
    badTurn1: 'Yesterday we made careful research and tried to submit the draft until Friday.',
    expectedFix: 'did careful research',
    turn2: 'Since Monday we have been assembling our prototype, and the flowchart has already been approved.',
    turn3: 'We did a full safety test and made two small edits so the final handoff must be completed by Friday.',
    closing: 'See you in Day 67!',
  },
  67: {
    badTurn1: "You'd better to hydrate early, and I am used to unplug at nine.",
    expectedFix: "'d better hydrate",
    turn2: "You don't have to overhaul everything overnight, but you had better not skip breaks or burnout hits.",
    turn3: 'Now I avoid sitting all afternoon, remember to hydrate, and am completely used to unplugging early to wind down.',
    closing: 'See you in Day 68!',
  },
  68: {
    badTurn1: 'It was so a gripping tale, and the soundtrack, that I loved, sounded crisp.',
    expectedFix: 'such a gripping tale',
    turn2: 'The indie drama had such a gripping plotline that I left deeply moved and intrigued by the protagonist.',
    turn3: 'To be fair, one scene felt slow, yet the cinematography, which stayed understated, made the film thought-provoking.',
    closing: 'See you in Day 69!',
  },
  69: {
    badTurn1: 'Progress depends of daily practice, and despite of busy weeks I audit every slip-up.',
    expectedFix: 'depends on',
    turn2: 'My mentor explained that collocation to me, gave me some helpful advice, and suggested recording voice memos.',
    turn3: 'Despite busy schedules, I have practiced for months and am used to self-correcting until clean English feels automatic.',
    closing: 'See you in Day 70!',
  },
  70: {
    badTurn1: 'Now I am used to speak aloud calmly, and once commencement will end we will celebrate.',
    expectedFix: 'am used to speaking',
    turn2: 'Ten weeks ago I used to hesitate before speaking, and since Day 1 I have built steady momentum and a real breakthrough.',
    turn3: 'Once I frame my certificate, I am going to embrace weekly talks—if I keep my pledge, this stepping-stone will shine!',
    closing: 'Week 10 Checkpoint Quiz',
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
  if (lesson.day === 43 || lesson.day === 50 || lesson.day === 57 || lesson.day === 64) {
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

  await selectLearner(page, 'Maya');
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
  const card = page.getByTestId('saved-profile-card').filter({ hasText: 'Maya' }).first();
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

  // Verify Course Home Week card shows Quiz 83% & Day 49/56/63/70 banner links directly to quiz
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

test.describe('FluentForge Weeks 7–10 Exhaustive QA Audit (Days 43–70 + Quizzes 7–10 + 396 MP3s)', () => {
  test('01. Setup learner & verify Weeks-only Course Home displays all 10 Weeks cleanly', async ({ page }) => {
    const guard = await attachAuditGuards(page);
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, message: 'Connected to gemini-4-hydrogen.', model: 'gemini-4-hydrogen', reply: 'Ready!' }),
      }),
    );

    await page.goto('/');
    await page.getByTestId('onboarding-name').fill('Maya');
    await page.getByTestId('onboarding-city').fill('Portland');
    await page.getByTestId('onboarding-job').fill('Graduate A2 to B1 English');
    await page.getByTestId('onboarding-submit').click();

    await page.getByTestId('key-setup-input').fill('ff-qa-w710-valid-mock-key-00001');
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-success')).toBeVisible();
    await page.getByTestId('key-setup-continue').click();

    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    for (let w = 1; w <= 10; w++) {
      await expect(page.getByTestId(`week-${w}-card`)).toContainText(`Week ${w}`);
    }
    await expect(page.getByTestId('day1-card')).toHaveCount(0);
    await expect(page.getByTestId('day43-card')).toHaveCount(0);
    await expect(page.getByTestId('week-7-quiz-card')).toHaveCount(0);
    await maybeShot(page, '00-weeks10-home', true);

    await guard.assertClean();
  });

  for (const lesson of W710_LESSONS) {
    test(`Day ${lesson.day}: "${lesson.title}" — audio, all 5 sections, SVG diagram, Exercises A–F & AI Coach`, async ({
      page,
    }) => {
      const guard = await attachAuditGuards(page);
      await selectLearner(page, 'Maya');
      await walkThroughLesson(page, lesson);
      await guard.assertClean();
    });
  }

  for (const quiz of W710_QUIZZES) {
    test(`Week ${quiz.week} Checkpoint Quiz (Days ${quiz.dayRange[0]}–${quiz.dayRange[1]}) — audio, reload draft, 100% Recap transfer & Profile`, async ({
      page,
      request,
    }) => {
      const guard = await attachAuditGuards(page);
      await runWeeklyQuizFlow(page, quiz, request);
      if (quiz.week === 10) {
        await page.getByTestId('profile-journey-diagram').scrollIntoViewIfNeeded();
        await maybeShot(page, '99-profile-10-weeks-journey', true);
        await page.getByTestId('nav-course').click();
        await expect(page.getByTestId('week-10-card-quiz-pill')).toContainText('Quiz 83%');
        await maybeShot(page, '99-weeks10-dashboard-done', true);
      }
      await guard.assertClean();
    });
  }

  test('All 396 Weeks 7–10 audio assets (Days 43–70 + Quizzes 7–10) return HTTP 200, audio/*, >1KB & decode in Chromium', async ({
    page,
    request,
  }) => {
    test.setTimeout(300_000);
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Maya');

    const allUrls: string[] = [];
    for (const l of W710_LESSONS) {
      for (const v of l.vocab) if (v.audio) allUrls.push(v.audio);
      for (const p of l.text) if (p.audio) allUrls.push(p.audio);
      allUrls.push(l.aiTask.openingAudio);
    }
    for (const q of W710_QUIZZES) {
      allUrls.push(q.readingPassage.audio);
    }
    expect(allUrls).toHaveLength(396);

    for (const url of allUrls) {
      const res = await request.get(url);
      expect(res.status(), `Bad HTTP status for ${url}`).toBe(200);
      expect(res.headers()['content-type'] ?? '', `Bad content-type for ${url}`).toMatch(/^audio\//);
      expect((await res.body()).byteLength, `Too small: ${url}`).toBeGreaterThan(1000);
    }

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
