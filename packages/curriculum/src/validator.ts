/**
 * Cross-file curriculum validator (SPEC.md §6.3 + Gate 1).
 * Pure function over already-read JSON — Node file reading lives in node.ts.
 */
import {
  DaySchema,
  FEATURED_GAME_BY_WEEK,
  FIRST_DAY_OF_WEEK,
  GAME_IDS,
  LensFileSchema,
  PHASE_OF_WEEK,
  WEEK_LENGTH,
  WeekFileSchema,
  type Day,
  type Lens,
  type WeekFile,
} from './schemas';

export interface RawCurriculumFiles {
  /** file name → parsed JSON, e.g. "week-01.json" */
  weeks: Record<string, unknown>;
  /** file name → parsed JSON, e.g. "lenses-phase1.json" */
  lenses: Record<string, unknown>;
}

export interface ValidationStats {
  days: number;
  lenses: number;
  lensesByPhase: Record<1 | 2 | 3, number>;
  gameItems: number;
  gameItemsByGame: Record<string, number>;
  readings: number;
  milestoneExams: number;
  maxJaccard: number;
  maxJaccardPair: string;
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
  warnings: string[];
  stats: ValidationStats;
}

export const MIN_TOTAL_LENSES = 180;
export const MIN_LENSES_PER_PHASE = 60;
export const MIN_GAME_ITEMS = 600;
export const READING_MIN_WORDS = 180;
export const READING_MAX_WORDS = 450;
export const MAX_JACCARD = 0.4;
export const MAX_LENS_RULE_WORDS = 15;

/** Armenian, Cyrillic (+supplement), Arabic (+supplement/extended), Hebrew, CJK, Hiragana/Katakana, Hangul, Thai, Devanagari. */
const NON_LATIN = /[\u0530-\u058F\u0400-\u04FF\u0500-\u052F\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0900-\u097F\u0E00-\u0E7F\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uFB50-\uFDFF\uFE70-\uFEFF]/u;
const BANNED_PHRASES = [/\btodo\b/i, /\btbd\b/i, /placeholder/i, /coming soon/i, /lorem ipsum/i];

export const countWords = (s: string): number => (s.match(/[A-Za-zÀ-ÿ0-9']+(?:[-’'][A-Za-zÀ-ÿ0-9]+)*/g) ?? []).length;

export function wordSet(s: string): Set<string> {
  return new Set((s.toLowerCase().match(/[a-zà-ÿ']+/g) ?? []).map((w) => w.replace(/^'+|'+$/g, '')).filter(Boolean));
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

/** Walks every string value in a JSON tree, yielding [jsonPath, value]. */
export function* walkStrings(node: unknown, path = '$'): Generator<[string, string]> {
  if (typeof node === 'string') yield [path, node];
  else if (Array.isArray(node)) for (let i = 0; i < node.length; i++) yield* walkStrings(node[i], `${path}[${i}]`);
  else if (node && typeof node === 'object')
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) yield* walkStrings(v, `${path}.${k}`);
}

function zodIssues(file: string, err: { issues: readonly { path: readonly PropertyKey[]; message: string }[] }): string[] {
  return err.issues.slice(0, 25).map((i) => `${file}: ${i.path.map(String).join('.') || '(root)'} — ${i.message}`);
}

export interface ValidateOptions {
  /** Scope validation to one phase's files (for parallel authoring). Global totals are replaced by phase totals. */
  phase?: 1 | 2 | 3;
}

export const MIN_GAME_ITEMS_PER_PHASE = 200;

export function validateCurriculum(files: RawCurriculumFiles, opts: ValidateOptions = {}): ValidationResult {
  const scope = opts.phase;
  const inScopeWeek = (w: number): boolean => !scope || PHASE_OF_WEEK(w) === scope;
  const inScopeDay = (d: number): boolean => !scope || (scope === 1 ? d <= 30 : scope === 2 ? d > 30 && d <= 60 : d > 60);
  const errors: string[] = [];
  const warnings: string[] = [];
  const stats: ValidationStats = {
    days: 0,
    lenses: 0,
    lensesByPhase: { 1: 0, 2: 0, 3: 0 },
    gameItems: 0,
    gameItemsByGame: Object.fromEntries(GAME_IDS.map((g) => [g, 0])),
    readings: 0,
    milestoneExams: 0,
    maxJaccard: 0,
    maxJaccardPair: '',
  };

  // ---------- Anti-stub + zero-translation checks on every content string ----------
  const allFiles: [string, unknown][] = [...Object.entries(files.lenses), ...Object.entries(files.weeks)];
  for (const [file, json] of allFiles) {
    for (const [path, value] of walkStrings(json)) {
      if (NON_LATIN.test(value)) errors.push(`${file}: ${path} contains non-Latin script (zero-translation rule)`);
      for (const re of BANNED_PHRASES)
        if (re.test(value)) errors.push(`${file}: ${path} contains banned stub phrase ${re} → "${value.slice(0, 60)}"`);
    }
  }

  // ---------- Lenses ----------
  const lenses: Lens[] = [];
  for (const phase of [1, 2, 3] as const) {
    const name = `lenses-phase${phase}.json`;
    const raw = files.lenses[name];
    if (raw === undefined) {
      if (!scope || scope === phase) errors.push(`missing data/lenses/${name}`);
      continue;
    }
    const parsed = LensFileSchema.safeParse(raw);
    if (!parsed.success) {
      errors.push(...zodIssues(name, parsed.error));
      continue;
    }
    if (parsed.data.phase !== phase) errors.push(`${name}: phase field must be ${phase}`);
    for (const lens of parsed.data.lenses) {
      if (lens.phase !== phase) errors.push(`${name}: lens ${lens.id} has phase ${lens.phase}`);
      if (!lens.id.startsWith(`p${phase}-`)) errors.push(`${name}: lens ${lens.id} must start with p${phase}-`);
      if (countWords(lens.rule) > MAX_LENS_RULE_WORDS)
        errors.push(`${name}: lens ${lens.id} rule has ${countWords(lens.rule)} words (max ${MAX_LENS_RULE_WORDS})`);
      const samePair =
        lens.category === 'capitalization'
          ? lens.fossil.trim() === lens.repair.trim()
          : lens.fossil.trim().toLowerCase() === lens.repair.trim().toLowerCase();
      if (samePair)
        errors.push(`${name}: lens ${lens.id} fossil and repair are identical`);
      lenses.push(lens);
    }
    stats.lensesByPhase[phase] = parsed.data.lenses.length;
    if (parsed.data.lenses.length < MIN_LENSES_PER_PHASE)
      errors.push(`${name}: ${parsed.data.lenses.length} lenses (min ${MIN_LENSES_PER_PHASE})`);
  }
  const lensIds = new Set<string>();
  for (const l of lenses) {
    if (lensIds.has(l.id)) errors.push(`duplicate lens id ${l.id}`);
    lensIds.add(l.id);
  }
  stats.lenses = lenses.length;
  if (!scope && lenses.length < MIN_TOTAL_LENSES) errors.push(`only ${lenses.length} lenses total (min ${MIN_TOTAL_LENSES})`);

  // ---------- Weeks & days ----------
  const weeks: WeekFile[] = [];
  for (let w = 1; w <= 12; w++) {
    const name = `week-${String(w).padStart(2, '0')}.json`;
    const raw = files.weeks[name];
    if (raw === undefined) {
      if (inScopeWeek(w)) errors.push(`missing data/weeks/${name}`);
      continue;
    }
    const parsed = WeekFileSchema.safeParse(raw);
    if (!parsed.success) {
      // Report per-day errors precisely when the envelope is fine.
      const days = (raw as { days?: unknown[] })?.days;
      if (Array.isArray(days)) {
        days.forEach((d, i) => {
          const pd = DaySchema.safeParse(d);
          if (!pd.success) errors.push(...zodIssues(`${name} days[${i}]`, pd.error));
        });
      }
      errors.push(...zodIssues(name, parsed.error));
      continue;
    }
    weeks.push(parsed.data);
  }
  for (const extra of Object.keys(files.weeks))
    if (!/^week-(0[1-9]|1[0-2])\.json$/.test(extra)) errors.push(`unexpected week file ${extra}`);

  const allDays: Day[] = [];
  const itemIds = new Set<string>();
  const sentences = new Map<string, string>();
  for (const wf of weeks) {
    const name = `week-${String(wf.week).padStart(2, '0')}.json`;
    const expectedLen = WEEK_LENGTH(wf.week);
    const first = FIRST_DAY_OF_WEEK(wf.week);
    if (wf.phase !== PHASE_OF_WEEK(wf.week)) errors.push(`${name}: phase must be ${PHASE_OF_WEEK(wf.week)}`);
    if (wf.featuredGame !== FEATURED_GAME_BY_WEEK[wf.week])
      errors.push(`${name}: featuredGame must be ${FEATURED_GAME_BY_WEEK[wf.week]} (SPEC §2.2)`);
    if (wf.days.length !== expectedLen) errors.push(`${name}: has ${wf.days.length} days, expected ${expectedLen}`);
    let featuredCount = 0;
    wf.days.forEach((d, i) => {
      const where = `${name} day ${d.day}`;
      if (d.week !== wf.week) errors.push(`${where}: week field ${d.week} ≠ ${wf.week}`);
      if (d.phase !== wf.phase) errors.push(`${where}: phase mismatch`);
      if (d.day !== first + i) errors.push(`${where}: expected day number ${first + i}`);
      if (d.dayOfWeek !== i + 1) errors.push(`${where}: dayOfWeek must be ${i + 1}`);
      const expectedKind =
        i < 5 ? 'core' : i === 5 ? 'arena' : i === 6 ? 'boss' : i === 7 ? 'consolidation' : 'milestone_exam';
      if (d.kind !== expectedKind) errors.push(`${where}: kind must be ${expectedKind}`);
      if (d.kind === 'core' && (!d.reading || !d.lab)) errors.push(`${where}: core days need reading + lab`);
      if (d.kind === 'arena' && !d.miniProject) errors.push(`${where}: arena day needs miniProject`);
      if (d.kind === 'boss' && !d.checkpoint) errors.push(`${where}: boss day needs checkpoint`);
      if (d.kind === 'milestone_exam') {
        if (!d.exam) errors.push(`${where}: milestone exam day needs exam`);
        else {
          stats.milestoneExams++;
          const target = { 30: 'A2+', 60: 'B1', 90: 'B1+' }[d.day as 30 | 60 | 90];
          if (!target) errors.push(`${where}: milestone exams must be on day 30, 60 or 90`);
          else if (d.exam.cefrTarget !== target) errors.push(`${where}: exam cefrTarget must be ${target}`);
        }
      }
      if (d.lab?.kind === 'pronunciation' && (!d.lab.contrast || (d.lab.words?.length ?? 0) < 3))
        errors.push(`${where}: pronunciation lab needs contrast + ≥3 words`);
      for (const ref of [...d.contrastiveLensIds, ...d.review.focusLensIds]) {
        if (!lensIds.has(ref)) errors.push(`${where}: unknown lens id "${ref}"`);
        else if (!ref.startsWith(`p${d.phase}-`)) errors.push(`${where}: lens ${ref} belongs to another phase (use p${d.phase}- lenses only)`);
      }
      for (const w of d.warmup.items) if (w.lensId && !lensIds.has(w.lensId)) errors.push(`${where}: warmup unknown lens ${w.lensId}`);
      if (d.reading) {
        const wc = countWords(d.reading.text);
        if (wc < READING_MIN_WORDS || wc > READING_MAX_WORDS)
          errors.push(`${where}: reading has ${wc} words (allowed ${READING_MIN_WORDS}..${READING_MAX_WORDS})`);
        const lower = d.reading.text.toLowerCase();
        for (const c of d.reading.collocations)
          if (!lower.includes(c.toLowerCase())) errors.push(`${where}: collocation "${c}" not found in reading text`);
        for (const ex of d.reading.pattern.examples)
          if (!d.reading.text.includes(ex)) errors.push(`${where}: pattern example "${ex}" not an exact substring of reading`);
      }
      if (d.exam) {
        const wc = countWords(d.exam.reading.text);
        if (wc < READING_MIN_WORDS || wc > READING_MAX_WORDS)
          errors.push(`${where}: exam reading has ${wc} words (allowed ${READING_MIN_WORDS}..${READING_MAX_WORDS})`);
      }
      for (const g of d.games) {
        if (g.gameId === wf.featuredGame) featuredCount++;
        stats.gameItems += g.items.length;
        stats.gameItemsByGame[g.gameId] = (stats.gameItemsByGame[g.gameId] ?? 0) + g.items.length;
        for (const item of g.items) {
          if (itemIds.has(item.id)) errors.push(`${where}: duplicate game item id ${item.id}`);
          itemIds.add(item.id);
          if ('lensId' in item && item.lensId && !lensIds.has(item.lensId))
            errors.push(`${where}: game item ${item.id} unknown lens ${item.lensId}`);
          const s = 'sentence' in item ? item.sentence : 'question' in item ? item.question : undefined;
          if (s) {
            const key = s.toLowerCase().replace(/\s+/g, ' ').trim();
            const prev = sentences.get(key);
            if (prev) warnings.push(`${where}: game sentence repeated from ${prev}: "${s.slice(0, 50)}"`);
            else sentences.set(key, `${where} ${item.id}`);
          }
        }
      }
      const uniqueGames = new Set(d.games.map((g) => g.gameId));
      if (uniqueGames.size !== d.games.length) warnings.push(`${where}: the same game appears twice`);
      allDays.push(d);
    });
    if (featuredCount < 2) errors.push(`${name}: featured game ${wf.featuredGame} must appear on ≥2 days (found ${featuredCount})`);
  }

  // Exact 1..90 accounting.
  allDays.sort((a, b) => a.day - b.day);
  stats.days = allDays.length;
  const dayNums = new Set(allDays.map((d) => d.day));
  for (let n = 1; n <= 90; n++) if (inScopeDay(n) && !dayNums.has(n)) errors.push(`day ${n} is missing`);
  if (!scope && allDays.length !== 90) errors.push(`expected exactly 90 days, found ${allDays.length}`);
  const day1 = allDays.find((d) => d.day === 1);
  if (day1) {
    const ids = day1.games.map((g) => g.gameId);
    if (!ids.includes('fossil_hunter') || !ids.includes('verb_magnet'))
      errors.push('day 1 must include both fossil_hunter and verb_magnet (E2E Day 1 loop)');
  }
  if (scope) {
    const phaseDays = allDays.filter((d) => d.phase === scope);
    const phaseItems = phaseDays.reduce((n, d) => n + d.games.reduce((m, g) => m + g.items.length, 0), 0);
    const phaseExams = phaseDays.filter((d) => d.exam).length;
    if (phaseExams !== 1) errors.push(`phase ${scope}: expected 1 milestone exam, found ${phaseExams}`);
    if (phaseItems < MIN_GAME_ITEMS_PER_PHASE) errors.push(`phase ${scope}: only ${phaseItems} game items (min ${MIN_GAME_ITEMS_PER_PHASE})`);
  } else {
    if (stats.milestoneExams !== 3) errors.push(`expected 3 milestone exams, found ${stats.milestoneExams}`);
    if (stats.gameItems < MIN_GAME_ITEMS) errors.push(`only ${stats.gameItems} game items (min ${MIN_GAME_ITEMS})`);
    for (const g of GAME_IDS) if (!stats.gameItemsByGame[g]) errors.push(`game ${g} has no items anywhere`);
  }

  // ---------- Reading diversity (pairwise Jaccard) ----------
  const stories: { where: string; set: Set<string> }[] = [];
  for (const d of allDays) {
    if (d.reading) stories.push({ where: `day ${d.day} "${d.reading.title}"`, set: wordSet(d.reading.text) });
    if (d.exam) stories.push({ where: `day ${d.day} exam "${d.exam.reading.title}"`, set: wordSet(d.exam.reading.text) });
  }
  stats.readings = stories.length;
  for (let i = 0; i < stories.length; i++)
    for (let j = i + 1; j < stories.length; j++) {
      const sim = jaccard(stories[i]!.set, stories[j]!.set);
      if (sim > stats.maxJaccard) {
        stats.maxJaccard = sim;
        stats.maxJaccardPair = `${stories[i]!.where} ↔ ${stories[j]!.where}`;
      }
      if (sim >= MAX_JACCARD)
        errors.push(`readings too similar (Jaccard ${sim.toFixed(2)} ≥ ${MAX_JACCARD}): ${stories[i]!.where} ↔ ${stories[j]!.where}`);
    }

  return { ok: errors.length === 0, errors, warnings, stats };
}
