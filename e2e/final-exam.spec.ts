import { expect, test, type Page } from '@playwright/test';
import { join } from 'node:path';
import { FINAL_EXAM } from '../apps/web/src/quizzes';

interface AuditGuard {
  assertClean: () => Promise<void>;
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
      const storageState = await page.context().storageState();
      const totalOriginStorage = storageState.origins.reduce((sum, o) => sum + o.localStorage.length, 0);
      expect(consoleErrors, `Console errors: ${consoleErrors.join(' | ')}`).toEqual([]);
      expect(pageErrors, `Page errors: ${pageErrors.join(' | ')}`).toEqual([]);
      expect(cspViolations, `CSP violations: ${cspViolations.join(' | ')}`).toEqual([]);
      expect(failedResponses, `Failed HTTP responses: ${failedResponses.join(' | ')}`).toEqual([]);
      expect(totalOriginStorage).toBe(0);
    },
  };
}

test.describe('Final 10-Week B1 Graduation Exam (final-exam) End-to-End QA', () => {
  test('full 50-question 10-week exam lifecycle: Course Home capstone, audio decode, autosave, 10-Week Diagnostic, Daily Recap clear, Profile & Retake', async ({
    page,
    request,
  }) => {
    const guard = await attachAuditGuards(page);

    // 1. Verify graduation story MP3 exists and is substantial
    const audioRes = await request.get(FINAL_EXAM.readingPassage.audio);
    expect(audioRes.status()).toBe(200);
    expect((await audioRes.body()).byteLength).toBeGreaterThan(100_000);

    // 2. Mock Gemini key verification & onboard fresh learner
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, message: 'Connected to gemini-4-hydrogen.', model: 'gemini-4-hydrogen', reply: 'Ready!' }),
      }),
    );

    await page.goto('/');
    await page.getByTestId('onboarding-name').fill('Elena');
    await page.getByTestId('onboarding-city').fill('Seattle');
    await page.getByTestId('onboarding-job').fill('Complete 10-Week B1 Exam');
    await page.getByTestId('onboarding-submit').click();

    await page.getByTestId('key-setup-input').fill('ff-qa-final-exam-mock-key-00001');
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-success')).toBeVisible();
    await page.getByTestId('key-setup-continue').click();

    // 3. Verify Course Home shows Week 1..10 AND the Final 10-Week Exam Capstone Card
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('week-10-card')).toBeVisible();
    const examCard = page.getByTestId('final-exam-card');
    await expect(examCard).toBeVisible();
    await expect(examCard).toContainText('Final 10-Week B1 Graduation Exam');
    await expect(examCard).toContainText('50 mixed questions');
    await expect(page.getByTestId('final-exam-status-pill')).toContainText('Open Anytime');
    await examCard.scrollIntoViewIfNeeded();
    await maybeShot(page, '00-home-final-exam');

    // 4. Verify real Chromium WebAudio decode of /audio/final-exam/story.mp3
    const audioDuration = await page.evaluate(async (url: string) => {
      const res = await fetch(url);
      const buf = await res.arrayBuffer();
      const ctx = new AudioContext();
      try {
        const decoded = await ctx.decodeAudioData(buf);
        return decoded.duration;
      } finally {
        await ctx.close();
      }
    }, FINAL_EXAM.readingPassage.audio);
    expect(audioDuration).toBeGreaterThan(60);

    // 5. Open /exam via Course Home CTA (and verify /quiz/final alias redirects to /exam)
    await page.getByTestId('open-final-exam').click();
    await expect(page).toHaveURL(/\/exam$/);
    await expect(page.getByTestId('quiz-player-page')).toBeVisible();
    await expect(page.getByTestId('quiz-player-page')).toContainText('All 10 Weeks · Days 1–70 · About 30 min');
    await expect(page.getByTestId('quiz-player-page')).toContainText('10-Week Diagnostic Breakdown');
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('0 / 50 answered');

    // Part 4 audio controls + passage toggle
    await page.getByTestId('quiz-audio-speed-0.5').click();
    await expect(page.getByTestId('quiz-audio-speed-0.5')).toHaveClass(/on/);
    await page.getByTestId('quiz-audio-speed-1.5').click();
    await expect(page.getByTestId('quiz-audio-speed-1.5')).toHaveClass(/on/);
    await page.getByTestId('quiz-audio-play').click();
    await page.waitForTimeout(150);
    await page.getByTestId('quiz-audio-stop').click();
    await page.getByTestId('quiz-toggle-passage').click();
    await expect(page.getByTestId('quiz-passage-text')).toHaveCount(0);
    await page.getByTestId('quiz-toggle-passage').click();
    await expect(page.getByTestId('quiz-passage-text')).toBeVisible();

    const allQuestions = FINAL_EXAM.parts.flatMap((p) => p.questions);
    expect(allQuestions).toHaveLength(50);

    // 5 intentional misses spread across Weeks 1, 3, 5, 8, and 10 -> 45/50 = 90% (Mastered)
    const wrongSet = new Set(['r1', 'v3', 'v5', 'f10', 'r6']);

    const answerOne = async (q: (typeof allQuestions)[number], forceWrong: boolean) => {
      if (q.kind === 'mc') {
        const idx = forceWrong ? (q.answer === 0 ? 1 : 0) : q.answer;
        await page.getByTestId(`quiz-${q.id}-opt-${idx}`).click();
      } else if (q.kind === 'tf') {
        const val = forceWrong ? !q.answer : q.answer;
        await page.getByTestId(`quiz-${q.id}-${val ? 'true' : 'false'}`).click();
      } else {
        await page.getByTestId(`quiz-${q.id}-input`).fill(forceWrong ? 'made' : q.answers[0]!);
      }
    };

    // 6. Answer 4 questions -> verify autosave persists across full page reload
    const draftIds = ['v1', 'v3', 'g1', 'f10'];
    for (const id of draftIds) {
      const q = allQuestions.find((x) => x.id === id)!;
      await answerOne(q, wrongSet.has(id));
    }
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('4 / 50 answered');
    await expect(page.getByTestId('quiz-save-status')).toContainText('Saved on this laptop', { timeout: 6_000 });

    await page.reload();
    const savedCard = page.getByTestId('saved-profile-card').filter({ hasText: 'Elena' }).first();
    await savedCard.getByTestId('select-saved-profile').click();
    await expect(page.getByTestId('open-final-exam')).toContainText('Continue Final Exam (4/50)');
    await page.getByTestId('open-final-exam').click();
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('4 / 50 answered');

    // 7. Complete remaining 46 questions -> Submit -> 45/50 = 90% Mastered
    const draftSet = new Set(draftIds);
    for (const q of allQuestions) {
      if (draftSet.has(q.id)) continue;
      await answerOne(q, wrongSet.has(q.id));
    }
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('50 / 50 answered');
    await page.getByTestId('quiz-submit-btn').click();

    await expect(page.getByTestId('quiz-results')).toBeVisible();
    await expect(page.getByTestId('quiz-results')).toContainText('90%');
    await expect(page.getByTestId('quiz-results')).toContainText('45 / 50');
    await expect(page.getByTestId('quiz-band-badge')).toHaveText('Mastered');
    await expect(page.getByTestId('quiz-results')).toContainText('You graduated the 10-week A2 → B1 course!');
    await expect(page.getByTestId('quiz-recap-transfer-banner')).toContainText('5 missed questions');

    // Verify all 10 Week Diagnostic tiles (Weeks 1,3,5,8,10 = 4/5; Weeks 2,4,6,7,9 = 5/5)
    await expect(page.getByTestId('exam-week-breakdown')).toBeVisible();
    const fourOfFiveWeeks = new Set([1, 3, 5, 8, 10]);
    for (let w = 1; w <= 10; w++) {
      const tile = page.getByTestId(`exam-breakdown-week-${w}`);
      await expect(tile).toBeVisible();
      if (fourOfFiveWeeks.has(w)) {
        await expect(tile).toContainText('4/5');
        await expect(tile).toContainText(`Review Week ${w} →`);
      } else {
        await expect(tile).toContainText('5/5');
        await expect(tile).toContainText('Solid');
      }
    }
    await maybeShot(page, '01-final-exam-results');

    // 8. Jump straight to Daily Recap & clear ALL 5 missed exam items
    await page.getByTestId('quiz-open-recap-btn').click();
    await expect(page.getByTestId('recap-page')).toBeVisible();
    await expect(page.getByTestId('recap-filter-quiz')).toHaveClass(/on/);
    await expect(page.getByTestId('recap-filter-quiz')).toContainText('Quizzes & Exam (5)');

    for (const missId of ['r1', 'v3', 'v5', 'f10', 'r6']) {
      const q = allQuestions.find((x) => x.id === missId)!;
      const itemKey = `${q.sourceLessonId}:quiz:final-exam:${q.id}`;
      const recapCard = page.locator(`[data-testid="recap-card"][data-item-key="${itemKey}"]`);
      await expect(recapCard).toBeVisible();
      await expect(recapCard).toContainText('Final 10-Week Exam');
      await expect(recapCard).toContainText('Final Exam · Review');

      if (q.kind === 'tf') {
        await recapCard.getByTestId('recap-quiz-passage-toggle').click();
        await expect(recapCard.getByTestId('recap-quiz-audio')).toBeVisible();
        await recapCard.getByTestId(`recap-tf-${q.answer ? 'true' : 'false'}`).click();
      } else if (q.kind === 'mc') {
        await recapCard.getByTestId(`recap-opt-${q.answer}`).click();
      } else {
        await recapCard.getByTestId('recap-input').fill(q.answers[0]!);
        await recapCard.getByTestId('recap-check').click();
      }
      await expect(recapCard).toHaveCount(0, { timeout: 5_000 });
    }
    await expect(page.getByTestId('recap-empty')).toBeVisible();

    // 9. Verify Course Home capstone card reflects Graduated · Mastered + Best: 90%
    await page.getByTestId('nav-course').click();
    await expect(page.getByTestId('final-exam-status-pill')).toContainText('Graduated · Mastered');
    await expect(page.getByTestId('final-exam-best')).toContainText('Best: 90%');

    // 10. Verify Profile scorecard displays Final Exam row with 90% (45/50)
    await page.getByTestId('nav-profile').click();
    const profileExamRow = page.getByTestId('profile-quiz-final-exam');
    await expect(profileExamRow).toBeVisible();
    await expect(profileExamRow).toContainText('Final 10-Week B1 Graduation Exam');
    await expect(profileExamRow).toContainText('All 10 Weeks · Days 1–70');
    await expect(profileExamRow).toContainText('90% (45/50)');
    await profileExamRow.scrollIntoViewIfNeeded();
    await maybeShot(page, '02-profile-final-exam');

    // 11. Verify Retake keeps Best: 90% while resetting active attempt to 0 / 50
    await profileExamRow.getByRole('link').click();
    await expect(page.getByTestId('quiz-results')).toBeVisible();
    await page.getByTestId('quiz-retake-btn').click();
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('0 / 50 answered');
    await expect(page.getByTestId('quiz-best-pill')).toContainText('Best: 90%');

    // 12. Verify /quiz/final alias redirects cleanly to /exam inside the SPA
    await page.evaluate(() => {
      window.history.pushState({}, '', '/quiz/final');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    await expect(page).toHaveURL(/\/exam$/);
    await expect(page.getByTestId('quiz-player-page')).toBeVisible();

    await guard.assertClean();
  });
});
