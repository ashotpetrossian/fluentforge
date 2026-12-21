import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
// @ts-expect-error ESM .mjs helper script outside TS project
import { isProtectedRelativePath, syncExtractedUpdate } from '../../../scripts/update-app.mjs';

describe('Zero-Git safe in-place updater (scripts/update-app.mjs)', () => {
  const dirs: string[] = [];

  afterEach(() => {
    while (dirs.length) rmSync(dirs.pop()!, { recursive: true, force: true });
  });

  function makeDir(prefix: string): string {
    const dir = mkdtempSync(join(tmpdir(), prefix));
    dirs.push(dir);
    return dir;
  }

  it('strictly protects local SQLite data, secrets, node_modules, .git, and .env paths', () => {
    expect(isProtectedRelativePath('apps/server/.data')).toBe(true);
    expect(isProtectedRelativePath('apps/server/.data/fluentforge.db')).toBe(true);
    expect(isProtectedRelativePath('apps\\server\\.data\\.ff_secret')).toBe(true);
    expect(isProtectedRelativePath('apps/server/.data-e2e/fluentforge.db')).toBe(true);
    expect(isProtectedRelativePath('node_modules/fastify/index.js')).toBe(true);
    expect(isProtectedRelativePath('apps/web/node_modules/react/index.js')).toBe(true);
    expect(isProtectedRelativePath('.git/HEAD')).toBe(true);
    expect(isProtectedRelativePath('.env')).toBe(true);
    expect(isProtectedRelativePath('apps/server/.env.local')).toBe(true);

    // Normal app code, curriculum, audio, and batch launchers must update cleanly
    expect(isProtectedRelativePath('package.json')).toBe(false);
    expect(isProtectedRelativePath('Start-FluentForge.bat')).toBe(false);
    expect(isProtectedRelativePath('apps/web/src/lessons/day70.ts')).toBe(false);
    expect(isProtectedRelativePath('apps/web/public/audio/final-exam/story.mp3')).toBe(false);
  });

  it('syncs updated code and audio while keeping existing .data DB, node_modules, and .git 100% intact', () => {
    const src = makeDir('ff-upd-src-');
    const dst = makeDir('ff-upd-dst-');

    // Existing learner installation with saved SQLite DB, AES secret, node_modules, and a stale audio file
    mkdirSync(join(dst, 'apps/server/.data'), { recursive: true });
    writeFileSync(join(dst, 'apps/server/.data/fluentforge.db'), 'LEARNER-PROGRESS-BYTES-123');
    writeFileSync(join(dst, 'apps/server/.data/.ff_secret'), 'LOCAL-AES-KEY');
    mkdirSync(join(dst, 'node_modules/pkg'), { recursive: true });
    writeFileSync(join(dst, 'node_modules/pkg/index.js'), 'installed-dep');
    mkdirSync(join(dst, '.git'), { recursive: true });
    writeFileSync(join(dst, '.git/HEAD'), 'ref: refs/heads/main\n');
    mkdirSync(join(dst, 'apps/web/public/audio/day1'), { recursive: true });
    writeFileSync(join(dst, 'apps/web/public/audio/day1/old-stale.mp3'), 'old-audio');
    writeFileSync(join(dst, 'README.md'), 'old-readme');

    // Incoming extracted archive (even including a malicious/accidental .data folder to test defense-in-depth)
    mkdirSync(join(src, 'apps/server/.data'), { recursive: true });
    writeFileSync(join(src, 'apps/server/.data/fluentforge.db'), 'SHOULD-NEVER-OVERWRITE');
    mkdirSync(join(src, 'apps/web/public/audio/day1'), { recursive: true });
    writeFileSync(join(src, 'apps/web/public/audio/day1/v0.mp3'), 'new-pure-en-audio');
    mkdirSync(join(src, 'apps/web/src/quizzes'), { recursive: true });
    writeFileSync(join(src, 'apps/web/src/quizzes/finalExam.ts'), 'export const FINAL_EXAM = {};');
    writeFileSync(join(src, 'README.md'), 'updated-readme');

    const stats = syncExtractedUpdate(src, dst);
    expect(stats.copiedFiles).toBe(3);
    expect(stats.skippedProtected).toBeGreaterThanOrEqual(1);
    expect(stats.prunedEntries).toBe(1);

    // Learner data, node_modules, and .git untouched!
    expect(readFileSync(join(dst, 'apps/server/.data/fluentforge.db'), 'utf-8')).toBe('LEARNER-PROGRESS-BYTES-123');
    expect(readFileSync(join(dst, 'apps/server/.data/.ff_secret'), 'utf-8')).toBe('LOCAL-AES-KEY');
    expect(readFileSync(join(dst, 'node_modules/pkg/index.js'), 'utf-8')).toBe('installed-dep');
    expect(readFileSync(join(dst, '.git/HEAD'), 'utf-8')).toBe('ref: refs/heads/main\n');

    // Updated & new files present, stale audio removed!
    expect(readFileSync(join(dst, 'README.md'), 'utf-8')).toBe('updated-readme');
    expect(readFileSync(join(dst, 'apps/web/public/audio/day1/v0.mp3'), 'utf-8')).toBe('new-pure-en-audio');
    expect(readFileSync(join(dst, 'apps/web/src/quizzes/finalExam.ts'), 'utf-8')).toBe('export const FINAL_EXAM = {};');
    expect(existsSync(join(dst, 'apps/web/public/audio/day1/old-stale.mp3'))).toBe(false);
  });
});
