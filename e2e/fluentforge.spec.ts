import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface ErrorGuard {
  assertZeroErrors: () => Promise<void>;
}

async function maybeShot(page: Page, name: string, fullPage = true): Promise<void> {
  const dir = process.env.FF_SCREENSHOT_DIR;
  if (!dir) return;
  await page.screenshot({ path: join(dir, `${name}.png`), fullPage });
}

async function attachZeroErrorGuards(page: Page): Promise<ErrorGuard> {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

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

  return {
    async assertZeroErrors() {
      const cspViolations = await page.evaluate(() => {
        const w = window as unknown as { __ffCspViolations?: string[] };
        return w.__ffCspViolations ?? [];
      });
      expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join('; ')}`).toEqual([]);
      expect(pageErrors, `Unexpected page errors: ${pageErrors.join('; ')}`).toEqual([]);
      expect(cspViolations, `Unexpected CSP violations: ${cspViolations.join('; ')}`).toEqual([]);
    },
  };
}

/** The live key test needs Google's servers; in automated tests we answer it locally. */
async function mockKeyTest(page: Page) {
  await page.route('**/api/settings/api-key/test', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true, message: 'Connected to gemini-4-hydrogen.', model: 'gemini-4-hydrogen', reply: 'Hi! Ready to practice?' }),
    }),
  );
}

test.describe.serial('FluentForge E2E — Profile Charts, Day 1 & Day 2', () => {
  test('1. New learner → required Gemini key setup → Course Home (Day 1 & Day 2) → Day 1 answers autosave', async ({ page }) => {
    const guard = await attachZeroErrorGuards(page);
    await mockKeyTest(page);

    await page.goto('/');
    await expect(page.getByTestId('onboarding-form')).toBeVisible();
    await expect(page.getByTestId('level-card-pre-int-to-int')).toBeVisible();
    await expect(page.getByTestId('onboarding-topics')).toContainText('Science & Space');

    await page.getByTestId('onboarding-name').fill('Alex');
    await page.getByTestId('onboarding-city').fill('Berlin');
    await page.getByTestId('onboarding-job').fill('Speak comfortably while traveling');
    await page.getByTestId('onboarding-submit').click();

    // KEY-01: the course does not open until a key is saved and tested
    await expect(page.getByTestId('key-setup-page')).toBeVisible();
    await page.getByTestId('key-setup-input').fill('ff-e2e-placeholder-test-key-000001');
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-success')).toBeVisible();
    await page.getByTestId('key-setup-continue').click();

    // Course Home shows Day 1, Day 2, and Day 3
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('day1-card')).toContainText('Early Bird or Night Owl?');
    await expect(page.getByTestId('day2-card')).toContainText('A Trip That Changed Plans');
    await expect(page.getByTestId('day3-card')).toContainText('A Fresh Start Next Month');
    await maybeShot(page, '02-course-home');

    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('day-player-page')).toBeVisible();
    await expect(page.getByTestId('section-1')).toBeVisible();

    // Audio controls: Play → Pause → Resume, 5 speeds (0.5x..1.5x), click-to-seek, Stop
    await expect
      .poll(async () => (await page.getByTestId('audio-time').textContent()) ?? '', { timeout: 10000 })
      .not.toContain('/ 0:00');
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    await expect(page.getByTestId('audio-stop')).toBeEnabled();
    for (const s of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${s}`).click();
      await expect(page.getByTestId(`audio-speed-${s}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    // Click-to-seek jumps cleanly across tracks
    const seekBar = page.getByTestId('audio-seek');
    const seekBox = await seekBar.boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.68, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Resume');
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save a word to Word Notebook + Vocabulary match
    await page.getByTestId('word-save-4').click();
    await expect(page.getByTestId('word-save-4')).toContainText('In Word Notebook');
    await page.getByTestId('match-word-night owl').click();
    await page.getByTestId('match-meaning-night owl').click();
    await page.getByTestId('finish-1').click();

    // Listen & Read
    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Maya Torres');
    await page.getByTestId('tf-0-true').click();
    await page.getByTestId('mc-1-2').click();
    await page.getByTestId('finish-2').click();

    // Exercises: a wrong choice lights up the rule in red
    await page.getByTestId('pick-0-0').click();
    await expect(page.getByTestId('rule-B')).toHaveClass(/flag/);
    await page.getByTestId('typed-rw-0').fill('I never drink coffee in the evening.');
    await page.getByTestId('typed-rw-1').fill('Leo often is tired after work.');
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('1 / 6 correct');
    for (const w of ['I', 'always', 'get up', 'at seven']) await page.getByTestId(`order-0-${w}`).click();
    await expect(page.getByTestId('order-box-0')).toContainText('at seven');

    // Section 5: Goal-Driven Spoken AI Coach Interview autosaves and closes cleanly when goals are met
    await expect(page.getByTestId('lesson-interview')).toBeVisible();
    await expect(page.getByTestId('interview-msg-coach').first()).toContainText('early bird or a night owl');
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill("I'm a night owl and I always am sleepy when I wake up early.");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('I am always', { timeout: 30000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('I usually stay up late watching movies, so I rarely set an alarm on weekends.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-turns')).toContainText('2 / 3', { timeout: 30000 });

    await page.getByTestId('interview-input').fill('I often go for a walk because it gives me energy and I never take a nap.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-complete-card')).toBeVisible({ timeout: 30000 });
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 2!');
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    await guard.assertZeroErrors();
  });

  test('2. Day 2 (Past Simple) works end-to-end with timeline diagram, exercises, and autosave', async ({ page }) => {
    const guard = await attachZeroErrorGuards(page);

    await page.goto('/');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day2-card')).toBeVisible();
    await page.getByTestId('open-day-2').click();

    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-2');
    await expect(page.getByTestId('section-1')).toContainText('book a flight');
    await maybeShot(page, '08-day2-top', false);

    // Save word + Match
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('match-word-cancel').click();
    await page.getByTestId('match-meaning-cancel').click();
    await page.getByTestId('finish-1').click();

    // Listen & Read (Hannah Kim & Marco Silva)
    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Hannah Kim');
    await expect(page.getByTestId('reading-text')).toContainText('Marco Silva');
    await page.getByTestId('tf-0-false').click();
    await page.getByTestId('mc-0-1').click();
    await page.getByTestId('finish-2').click();

    // Grammar: Past Simple SVG timeline diagram
    await expect(page.getByTestId('past-timeline-diagram')).toBeVisible();
    await page.getByTestId('notice-0-A').click();
    await page.getByTestId('notice-1-B').click();
    await page.locator('[data-testid="section-3"]').scrollIntoViewIfNeeded();
    await maybeShot(page, '09-day2-grammar', false);

    // Exercises: wrong pick lights up Rule B; negative rewrite & irregular past verb check
    await page.getByTestId('pick-0-0').click();
    await expect(page.getByTestId('rule-B')).toHaveClass(/flag/);
    await page.getByTestId('typed-rw-0').fill("Hannah didn't take a taxi to the town.");
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('1 / 6 correct');
    await page.getByTestId('typed-vf-0').fill('went');
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('1 / 6 correct');

    // Section 5: Spoken AI Coach Interview catches "didn't went" and closes cleanly with "See you next lesson!"
    await page.getByTestId('interview-input').fill('Last summer I booked a flight to Boston and met a passenger at the gate.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3', { timeout: 30000 });

    await page.getByTestId('interview-input').fill("The airline canceled our flight, so we didn't went on schedule and felt disappointed.");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText("didn't go", { timeout: 30000 });

    await page.getByTestId('interview-input').fill('We decided to rent a car for a fun road trip, and we made great memories.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-complete-card')).toBeVisible({ timeout: 30000 });
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 3!');
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload and verify Day 2 state & full interview transcript restored
    await page.goto('/');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 2');
    await page.getByTestId('select-saved-profile').first().click();
    await page.getByTestId('open-day-2').click();
    await expect(page.getByTestId('typed-rw-0')).toHaveValue("Hannah didn't take a taxi to the town.");
    await expect(page.getByTestId('typed-vf-0')).toHaveValue('went');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertZeroErrors();
  });

  test('3. Clicking the user name in the top-right opens Profile with live SVG charts, diagrams, and Word Notebook', async ({ page }) => {
    const guard = await attachZeroErrorGuards(page);

    await page.goto('/');
    await page.getByTestId('select-saved-profile').first().click();

    // Click the top-right user pill directly!
    await page.getByTestId('active-learner-pill').click();
    await expect(page.getByTestId('profile-page')).toBeVisible();
    await expect(page.getByTestId('profile-mastery-ring')).toBeVisible();
    await expect(page.getByTestId('profile-radar-chart')).toBeVisible();
    await expect(page.getByTestId('profile-bar-chart')).toBeVisible();
    await expect(page.getByTestId('profile-journey-diagram')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-1')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-2')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-3')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-4')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-5')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-6')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-7')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-8')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-9')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-10')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-11')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-12')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-13')).toBeVisible();
    await expect(page.getByTestId('profile-lesson-day-14')).toBeVisible();
    await expect(page.getByTestId('metric-sections')).toContainText('6 / 70');
    await expect(page.getByTestId('metric-words')).toHaveText('2');
    await expect(page.getByTestId('profile-word-notebook')).toContainText('night owl');
    await expect(page.getByTestId('profile-word-notebook')).toContainText('book a flight');

    // Interactive chart filter buttons work
    await page.getByTestId('chart-filter-day-14').click();
    await page.getByTestId('chart-filter-day-13').click();
    await page.getByTestId('chart-filter-day-12').click();
    await page.getByTestId('chart-filter-day-11').click();
    await page.getByTestId('chart-filter-day-10').click();
    await page.getByTestId('chart-filter-day-9').click();
    await page.getByTestId('chart-filter-day-8').click();
    await page.getByTestId('chart-filter-day-7').click();
    await page.getByTestId('chart-filter-day-6').click();
    await page.getByTestId('chart-filter-day-5').click();
    await page.getByTestId('chart-filter-day-4').click();
    await page.getByTestId('chart-filter-day-3').click();
    await page.getByTestId('chart-filter-day-2').click();
    await page.getByTestId('chart-filter-all').click();
    await maybeShot(page, '07-profile-charts');

    await guard.assertZeroErrors();
  });

  test('4. If the server stops, a notice covers the lesson until it is running again', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('select-saved-profile').first().click();
    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('section-1')).toBeVisible();

    await page.route('**/api/health', (route) => route.abort());
    await expect(page.getByTestId('connection-lost')).toBeVisible({ timeout: 8000 });

    await page.unroute('**/api/health');
    await page.getByTestId('connection-retry').click();
    await expect(page.getByTestId('connection-lost')).toBeHidden({ timeout: 8000 });
  });

  test('5. Settings keeps the AI Coach tester, key guide and backup round-trip', async ({ page }) => {
    const guard = await attachZeroErrorGuards(page);

    await page.goto('/');
    await page.getByTestId('select-saved-profile').first().click();
    await page.getByTestId('nav-settings').click();
    await expect(page.getByTestId('settings-page')).toBeVisible();
    await expect(page.getByTestId('ai-coach-tester-panel')).toBeVisible();
    await expect(page.getByTestId('api-key-guide')).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('backup-export').click();
    const download = await downloadPromise;
    const filePath = await download.path();
    expect(filePath).toBeTruthy();
    const exportedJson = JSON.parse(readFileSync(filePath!, 'utf8')) as Record<string, unknown>;
    expect(exportedJson.format).toBe('fluentforge-backup');
    expect(exportedJson).not.toHaveProperty('apiKeys');
    expect(exportedJson).not.toHaveProperty('sessions');

    await page.getByTestId('backup-import').setInputFiles(filePath!);
    await expect(page.getByTestId('backup-import-status')).toContainText('Imported');

    await guard.assertZeroErrors();
  });
});
