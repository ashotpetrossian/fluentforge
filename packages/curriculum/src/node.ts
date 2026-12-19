/**
 * Node-only entry point: reads curriculum JSON from disk.
 * Import via "@fluentforge/curriculum/node" (never from browser code).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LensFileSchema, WeekFileSchema, type Curriculum, type Day, type Lens } from './schemas';
import { validateCurriculum, type RawCurriculumFiles, type ValidateOptions, type ValidationResult } from './validator';

export * from './validator';

/**
 * Locates packages/curriculum/data. Works from source (tsx/vitest), from the bundled
 * server (apps/server/dist), and from any cwd inside the repo. Override with FF_CURRICULUM_DIR.
 */
export function resolveDataDir(): string {
  const fromEnv = process.env.FF_CURRICULUM_DIR;
  if (fromEnv && existsSync(join(fromEnv, 'weeks'))) return resolve(fromEnv);
  const starts = [dirname(fileURLToPath(import.meta.url)), process.cwd()];
  for (const start of starts) {
    let dir = start;
    for (let i = 0; i < 8; i++) {
      const direct = join(dir, 'data');
      if (existsSync(join(direct, 'lenses')) && existsSync(join(dir, 'src', 'schemas.ts'))) return direct;
      const nested = join(dir, 'packages', 'curriculum', 'data');
      if (existsSync(nested)) return nested;
      const parent = dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  throw new Error('Could not locate packages/curriculum/data (set FF_CURRICULUM_DIR).');
}

function readJsonDir(dir: string, pattern: RegExp): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    if (!pattern.test(name)) continue;
    const raw = readFileSync(join(dir, name), 'utf8');
    try {
      out[name] = JSON.parse(raw);
    } catch (e) {
      out[name] = { __parseError: (e as Error).message };
    }
  }
  return out;
}

export function readRawCurriculum(dataDir = resolveDataDir()): RawCurriculumFiles {
  return {
    weeks: readJsonDir(join(dataDir, 'weeks'), /\.json$/),
    lenses: readJsonDir(join(dataDir, 'lenses'), /\.json$/),
  };
}

export function validateCurriculumDir(dataDir = resolveDataDir(), opts: ValidateOptions = {}): ValidationResult {
  return validateCurriculum(readRawCurriculum(dataDir), opts);
}

let cached: Curriculum | undefined;

/** Loads + parses the full curriculum (cached). Throws if any file fails its schema. */
export function loadCurriculum(dataDir?: string): Curriculum {
  if (cached && !dataDir) return cached;
  const raw = readRawCurriculum(dataDir ?? resolveDataDir());
  const lenses: Lens[] = [];
  for (const [name, json] of Object.entries(raw.lenses)) {
    const parsed = LensFileSchema.parse(json);
    if (!name.startsWith('lenses-phase')) continue;
    lenses.push(...parsed.lenses);
  }
  const weeks = Object.entries(raw.weeks)
    .map(([, json]) => WeekFileSchema.parse(json))
    .sort((a, b) => a.week - b.week);
  const days: Day[] = weeks.flatMap((w) => w.days).sort((a, b) => a.day - b.day);
  const curriculum: Curriculum = {
    weeks,
    days,
    lenses,
    lensById: new Map(lenses.map((l) => [l.id, l])),
    dayByNumber: new Map(days.map((d) => [d.day, d])),
  };
  if (!dataDir) cached = curriculum;
  return curriculum;
}

/** For tests: forget the cached curriculum. */
export function resetCurriculumCache(): void {
  cached = undefined;
}
