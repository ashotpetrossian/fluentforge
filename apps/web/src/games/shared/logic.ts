/**
 * Pure, DOM-free gameplay logic helpers for all 8 FluentForge games.
 * Unit-tested in apps/web/test/games/games.test.ts (Node environment).
 */
import type {
  ContrastKey,
  Intent,
  LogicLinkerItem,
  MarketplaceBossItem,
  SceneKey,
  VerbMagnetItem,
} from '@fluentforge/curriculum';
import { INTENTS } from '@fluentforge/curriculum';
import { mulberry32, seededShuffle } from './rng';

// ---------------------------------------------------------------------------
// 1. Fossil Hunter — tokenization, fossil span hit-testing & repair rendering
// ---------------------------------------------------------------------------

export interface SentenceToken {
  index: number;
  text: string;
  start: number;
  end: number;
  isFossil: boolean;
}

const WORD_CHAR_RE = /[\p{L}\p{N}]/u;

function isWordChar(ch: string | undefined): boolean {
  return ch !== undefined && WORD_CHAR_RE.test(ch);
}

/**
 * Find the exact character range [start, end) of `fossil` inside `sentence`.
 * Prefers word-bounded exact match (so short fossils like "i" or "a" do not match inside "is"/"am"),
 * falling back to direct substring and case-insensitive search if needed.
 */
export function findFossilSpan(sentence: string, fossil: string): { start: number; end: number } | null {
  const needle = fossil.trim();
  if (!needle) return null;

  const search = (hay: string, sub: string, requireBounds: boolean): { start: number; end: number } | null => {
    let from = 0;
    while (from <= hay.length - sub.length) {
      const idx = hay.indexOf(sub, from);
      if (idx < 0) return null;
      const end = idx + sub.length;
      if (!requireBounds) return { start: idx, end };
      const leftOk = !isWordChar(sub[0]) || !isWordChar(hay[idx - 1]);
      const rightOk = !isWordChar(sub[sub.length - 1]) || !isWordChar(hay[end]);
      if (leftOk && rightOk) return { start: idx, end };
      from = idx + 1;
    }
    return null;
  };

  return (
    search(sentence, needle, true) ??
    search(sentence, needle, false) ??
    search(sentence.toLowerCase(), needle.toLowerCase(), true) ??
    search(sentence.toLowerCase(), needle.toLowerCase(), false)
  );
}

/**
 * Split a sentence into clickable word tokens and flag every token whose span overlaps `fossil`.
 * Clicking ANY overlapping token hits a multi-word fossil (e.g. "at marketplace manager").
 */
export function tokenizeSentence(sentence: string, fossil: string): SentenceToken[] {
  const span = findFossilSpan(sentence, fossil);
  const tokens: SentenceToken[] = [];
  const re = /\S+/g;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = re.exec(sentence)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    const isFossil = span !== null && start < span.end && end > span.start;
    tokens.push({ index: idx, text: match[0], start, end, isFossil });
    idx += 1;
  }
  return tokens;
}

/** Replace the fossil span with `fix` ("Ø" deletes the fossil cleanly and collapses spacing). */
export function applyFossilFix(sentence: string, fossil: string, fix: string): string {
  const span = findFossilSpan(sentence, fossil);
  if (!span) return sentence;
  const before = sentence.slice(0, span.start);
  const after = sentence.slice(span.end);
  if (fix.trim() === 'Ø') {
    return `${before}${after}`
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([.,!?;:])/g, '$1')
      .trim();
  }
  return `${before}${fix}${after}`.replace(/\s{2,}/g, ' ').trim();
}

// ---------------------------------------------------------------------------
// 2. Verb Magnet — complement derivation, gap filling & bonus assembly
// ---------------------------------------------------------------------------

/** Extract optional parenthetical verb cue right after ___, e.g. "I enjoy ___ (read)" → "read". */
export function extractBaseVerbCue(sentence: string): string | null {
  const m = /___\s*\(([^)]+)\)/.exec(sentence);
  return m?.[1]?.trim() || null;
}

const DOUBLING_VERBS = new Set([
  'plan',
  'run',
  'stop',
  'shop',
  'ship',
  'chat',
  'sit',
  'get',
  'set',
  'cut',
  'put',
  'swim',
  'travel',
  'drop',
  'step',
  'skip',
  'win',
  'begin',
  'prefer',
  'submit',
  'commit',
  'admit',
]);

export function toGerund(base: string): string {
  const clean = base.trim();
  if (!clean) return 'doing';
  const parts = clean.split(/\s+/);
  const head = parts[0]!;
  const rest = parts.slice(1).join(' ');
  const low = head.toLowerCase();

  let gerund: string;
  if (low.endsWith('ing') && low.length > 4) {
    gerund = head;
  } else if (low.endsWith('ie')) {
    gerund = `${head.slice(0, -2)}ying`;
  } else if (low.endsWith('e') && !low.endsWith('ee') && low !== 'be') {
    gerund = `${head.slice(0, -1)}ing`;
  } else if (DOUBLING_VERBS.has(low)) {
    gerund = `${head}${head.slice(-1)}ing`;
  } else {
    gerund = `${head}ing`;
  }
  return rest ? `${gerund} ${rest}` : gerund;
}

function inferBaseFromAnswer(answer: string, magnet: 'ing' | 'to'): string {
  const trimmed = answer.trim();
  if (magnet === 'to') {
    return trimmed.replace(/^to\s+/i, '').trim() || trimmed;
  }
  const parts = trimmed.split(/\s+/);
  const first = parts[0] ?? trimmed;
  const rest = parts.slice(1).join(' ');
  let base = first;
  if (/ying$/i.test(first) && first.length > 4) {
    base = `${first.slice(0, -4)}ie`;
  } else if (/([a-z])\1ing$/i.test(first) && first.length > 5) {
    base = first.slice(0, -4);
  } else if (/ing$/i.test(first) && first.length > 4) {
    const stem = first.slice(0, -3);
    // Restore common silent-e stems (making, living, changing, managing, writing, taking, using, having, moving, leaving, deciding, choosing)
    if (/(mak|liv|chang|manag|writ|tak|us|hav|mov|leav|decid|choos|shar|creat|organiz|improv|driv|giv|com|plac|schedul|explor|prepar|review|practic|negoti|communic|collabor|updat|upgrad|sav|serv|solv|hir|fir|clos|op|hop|not|vot|cod|bik|hik|bak|wak|fak|shak|wrestl|handl|settl|doubl|troubl)$/i.test(stem)) {
      base = `${stem}e`;
    } else {
      base = stem;
    }
  }
  return rest ? `${base} ${rest}` : base;
}

/**
 * Build 4 clean multiple-choice gap options for Verb Magnet (always includes `item.answer`,
 * plus opposite magnet form and bare-verb transfer fossil).
 */
export function buildVerbComplementOptions(item: VerbMagnetItem, seed: number): string[] {
  const rawBase = extractBaseVerbCue(item.sentence) ?? inferBaseFromAnswer(item.answer, item.magnet);
  const base = rawBase.replace(/^to\s+/i, '').trim() || 'do';
  const gerund = toGerund(base);
  const infinitive = `to ${base}`;
  const forGerund = `for ${gerund}`;
  const toGerundFossil = `to ${gerund}`;

  const seen = new Set<string>();
  const options: string[] = [];
  const pushUnique = (candidate: string) => {
    const c = candidate.trim();
    if (!c) return;
    const key = c.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    options.push(c);
  };

  pushUnique(item.answer);
  pushUnique(item.magnet === 'ing' ? infinitive : gerund);
  pushUnique(base);
  pushUnique(item.magnet === 'ing' ? toGerundFossil : forGerund);
  if (options.length < 4) pushUnique(`to ${gerund}`);
  if (options.length < 4) pushUnique(`for ${base}`);

  return seededShuffle(options.slice(0, 4), seed);
}

/** Fill the `___` gap (stripping any inline parenthetical cue like `(read)` right after it). */
export function fillVerbGap(sentence: string, answer: string): string {
  return sentence.replace(/___(?:\s*\([^)]+\))?/, answer).replace(/\s{2,}/g, ' ').trim();
}

export function checkBonusWordOrder(selected: readonly string[], expected: readonly string[]): boolean {
  if (selected.length !== expected.length) return false;
  return selected.every((word, idx) => word === expected[idx]);
}

// ---------------------------------------------------------------------------
// 3. Sound-Spelling X-Ray — tricky letter highlights & answer normalization
// ---------------------------------------------------------------------------

export interface XrayLetterRun {
  text: string;
  tricky: boolean;
}

/**
 * Highlight `trickyLetters` inside `word` for the 1.2s vowel-color X-Ray flash.
 * Supports contiguous substrings (e.g. "au" in "because") and multi-part hints (e.g. "a, e" or "k").
 */
export function highlightTrickyLetters(word: string, trickyLetters: string): XrayLetterRun[] {
  const cleanWord = word;
  const cleanTricky = trickyLetters.trim();
  if (!cleanWord) return [];
  if (!cleanTricky) return [{ text: cleanWord, tricky: false }];

  const lowerWord = cleanWord.toLowerCase();
  const lowerTricky = cleanTricky.toLowerCase();

  // 1. Direct contiguous match
  const directIdx = lowerWord.indexOf(lowerTricky);
  if (directIdx >= 0) {
    const runs: XrayLetterRun[] = [];
    if (directIdx > 0) runs.push({ text: cleanWord.slice(0, directIdx), tricky: false });
    runs.push({ text: cleanWord.slice(directIdx, directIdx + lowerTricky.length), tricky: true });
    if (directIdx + lowerTricky.length < cleanWord.length) {
      runs.push({ text: cleanWord.slice(directIdx + lowerTricky.length), tricky: false });
    }
    return runs;
  }

  // 2. Fallback: split by comma/slash/space or individual letters
  const parts = lowerTricky
    .split(/[\s,/+-]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const flags = new Array<boolean>(cleanWord.length).fill(false);

  for (const part of parts) {
    let from = 0;
    let found = false;
    while (from <= lowerWord.length - part.length) {
      const idx = lowerWord.indexOf(part, from);
      if (idx < 0) break;
      for (let i = idx; i < idx + part.length; i++) flags[i] = true;
      found = true;
      from = idx + Math.max(1, part.length);
    }
    if (!found && part.length > 1) {
      for (const ch of part) {
        for (let i = 0; i < lowerWord.length; i++) {
          if (lowerWord[i] === ch) flags[i] = true;
        }
      }
    }
  }

  const runs: XrayLetterRun[] = [];
  for (let i = 0; i < cleanWord.length; i++) {
    const ch = cleanWord[i]!;
    const tricky = flags[i] ?? false;
    const prev = runs[runs.length - 1];
    if (prev && prev.tricky === tricky) prev.text += ch;
    else runs.push({ text: ch, tricky });
  }
  return runs;
}

export function isSpellingCorrect(typed: string, expected: string): boolean {
  const norm = (s: string) =>
    s
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  return norm(typed) === norm(expected);
}

// ---------------------------------------------------------------------------
// 4. Prompt Radar — signal highlight, intent distractors & reply chunk pool
// ---------------------------------------------------------------------------

export interface SignalRun {
  text: string;
  isSignal: boolean;
}

export function splitSignalRuns(question: string, signal: string): SignalRun[] {
  const cleanSignal = signal.trim();
  if (!cleanSignal) return [{ text: question, isSignal: false }];
  const idx = question.toLowerCase().indexOf(cleanSignal.toLowerCase());
  if (idx < 0) return [{ text: question, isSignal: false }];
  const out: SignalRun[] = [];
  if (idx > 0) out.push({ text: question.slice(0, idx), isSignal: false });
  out.push({ text: question.slice(idx, idx + cleanSignal.length), isSignal: true });
  if (idx + cleanSignal.length < question.length) {
    out.push({ text: question.slice(idx + cleanSignal.length), isSignal: false });
  }
  return out;
}

const CONFUSABLE_INTENTS: Record<Intent, Intent[]> = {
  self_intro: ['present_routine', 'interview', 'experience', 'present_now'],
  present_routine: ['present_now', 'past_story', 'future_goal', 'self_intro'],
  present_now: ['present_routine', 'future_goal', 'experience', 'past_story'],
  past_story: ['experience', 'present_routine', 'hypothetical', 'future_goal'],
  experience: ['past_story', 'present_now', 'present_routine', 'interview'],
  future_goal: ['present_routine', 'present_now', 'hypothetical', 'opinion'],
  hypothetical: ['future_goal', 'opinion', 'past_story', 'polite_request'],
  opinion: ['comparison', 'hypothetical', 'present_routine', 'future_goal'],
  polite_request: ['opinion', 'interview', 'process', 'hypothetical'],
  comparison: ['opinion', 'present_now', 'process', 'experience'],
  process: ['present_routine', 'comparison', 'past_story', 'polite_request'],
  interview: ['self_intro', 'experience', 'future_goal', 'opinion'],
};

/** Pick 4 distinct intents (including `target`) deterministically for the Radar Lock step. */
export function buildIntentOptions(target: Intent, seed: number): Intent[] {
  const rng = mulberry32(seed);
  const preferred = seededShuffle(CONFUSABLE_INTENTS[target] ?? [], seed ^ 0x51a7);
  const picked: Intent[] = [target];
  for (const intent of preferred) {
    if (picked.length >= 4) break;
    if (!picked.includes(intent)) picked.push(intent);
  }
  if (picked.length < 4) {
    const rest = seededShuffle(
      INTENTS.filter((i) => !picked.includes(i)),
      Math.floor(rng() * 1_000_000),
    );
    for (const intent of rest) {
      if (picked.length >= 4) break;
      picked.push(intent);
    }
  }
  return seededShuffle(picked, seed ^ 0x9e37);
}

export interface ReplyChunkTile {
  id: string;
  text: string;
  isDistractor: boolean;
}

export function buildReplyChunkPool(
  replyChunks: readonly string[],
  distractorChunks: readonly string[],
  seed: number,
): ReplyChunkTile[] {
  const all: ReplyChunkTile[] = [
    ...replyChunks.map((text, idx) => ({ id: `r-${idx}`, text, isDistractor: false })),
    ...distractorChunks.map((text, idx) => ({ id: `d-${idx}`, text, isDistractor: true })),
  ];
  return seededShuffle(all, seed);
}

// ---------------------------------------------------------------------------
// 5. Preposition Bridge — gap splitting & clean tile joining
// ---------------------------------------------------------------------------

export function splitBridgeGap(sentence: string): [string, string] {
  const idx = sentence.indexOf('___');
  if (idx < 0) return [sentence, ''];
  return [sentence.slice(0, idx).trimEnd(), sentence.slice(idx + 3).trimStart()];
}

export function buildBridgeSentence(sentence: string, tile: string): string {
  const [left, right] = splitBridgeGap(sentence);
  const joined = tile.trim() === 'Ø' ? `${left} ${right}` : `${left} ${tile.trim()} ${right}`;
  return joined.replace(/\s{2,}/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim();
}

// ---------------------------------------------------------------------------
// 6. Minimal Pair Duel — acoustic cues & speech recognition evaluation
// ---------------------------------------------------------------------------

export interface ContrastCue {
  label: string;
  mouthCue: string;
}

export const CONTRAST_CUES: Record<ContrastKey, ContrastCue> = {
  w_v: {
    label: '/w/ vs /v/',
    mouthCue: 'For /w/, round both lips forward with no teeth contact. For /v/, touch upper teeth lightly to lower lip and vibrate.',
  },
  ae_e: {
    label: '/æ/ vs /e/',
    mouthCue: 'For /æ/ (manager, man), drop your jaw wide and pull corners back. For /e/ (men, send), keep the jaw mid-height.',
  },
  th: {
    label: '/θ, ð/ vs /s, z, t, d/',
    mouthCue: 'Place the very tip of your tongue gently between your front teeth and let continuous air pass through.',
  },
  ih_iy: {
    label: '/ɪ/ vs /iː/',
    mouthCue: 'For /ɪ/ (live, ship), keep lips relaxed and make a short vowel. For /iː/ (leave, sheep), tense lips wide and hold longer.',
  },
  ng: {
    label: '/ŋ/ ending',
    mouthCue: 'Raise the back of your tongue to the soft palate and let sound hum through the nose without releasing a hard /g/.',
  },
  r: {
    label: 'General American [ɹ]',
    mouthCue: 'Bunch or slightly curl your tongue tip back without touching the roof of your mouth; lightly round your lips.',
  },
  stress: {
    label: 'Word stress rhythm',
    mouthCue: 'Make the stressed syllable louder, slightly higher in pitch, and longer; soften unstressed syllables toward schwa /ə/.',
  },
  ed_endings: {
    label: '-ed endings (/t/, /d/, /ɪd/)',
    mouthCue: 'Add an extra syllable /ɪd/ only after /t/ or /d/ (visited, decided); keep worked (/t/) and lived (/d/) crisp.',
  },
  diphthongs: {
    label: 'Diphthong glide',
    mouthCue: 'Glide smoothly from the first vowel shape into the second (/aɪ/ time, /eɪ/ change, /ɔː/ more) without clipping early.',
  },
  clusters: {
    label: 'Consonant clusters',
    mouthCue: 'Pronounce each consonant cleanly without inserting an extra vowel before or inside the cluster (products, launched).',
  },
  intonation: {
    label: 'Polite intonation',
    mouthCue: 'Use a gentle rise-fall melody on polite requests (Could you…) so your tone sounds collaborative rather than abrupt.',
  },
  dj_ch: {
    label: '/dʒ/ vs /tʃ/',
    mouthCue: 'Both start with a quick stop and release; add vocal-cord vibration for /dʒ/ (manager, change) and keep /tʃ/ (watch, choose) voiceless.',
  },
  weak_forms: {
    label: 'Weak function words',
    mouthCue: 'Reduce unstressed auxiliary words (have → /əv/, to → /tə/, for → /fər/) so key content words stand out clearly.',
  },
  thought_groups: {
    label: 'Thought-group pausing',
    mouthCue: 'Group meaningful phrases together with brief clean pauses at punctuation and contrast linkers.',
  },
};

/**
 * Evaluate a Web Speech API transcript against target vs foil words.
 */
export function matchMinimalPairTranscript(
  transcript: string,
  target: string,
  foil: string,
): 'target' | 'foil' | 'unclear' {
  const words = transcript
    .toLowerCase()
    .replace(/[^a-z'\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'unclear';

  const t = target.trim().toLowerCase();
  const f = foil.trim().toLowerCase();

  let lastTargetIdx = -1;
  let lastFoilIdx = -1;
  words.forEach((w, idx) => {
    if (w === t) lastTargetIdx = idx;
    if (w === f) lastFoilIdx = idx;
  });

  if (lastTargetIdx >= 0 && lastFoilIdx < 0) return 'target';
  if (lastFoilIdx >= 0 && lastTargetIdx < 0) return 'foil';
  if (lastTargetIdx >= 0 && lastFoilIdx >= 0) {
    return lastTargetIdx >= lastFoilIdx ? 'target' : 'foil';
  }
  return 'unclear';
}

// ---------------------------------------------------------------------------
// 7. Logic Linker Towers — relation labels & balance physics
// ---------------------------------------------------------------------------

export interface RelationMeta {
  label: string;
  cue: string;
  color: string;
}

export const RELATION_META: Record<LogicLinkerItem['relation'], RelationMeta> = {
  contrast: {
    label: 'Contrast',
    cue: 'Pivots cleanly to an opposing fact or perspective.',
    color: 'var(--ff-coral, #E15241)',
  },
  concession: {
    label: 'Concession',
    cue: 'Admits an obstacle while holding the main claim steady.',
    color: 'var(--ff-indigo, #3B4CCA)',
  },
  result: {
    label: 'Result',
    cue: 'Shows the logical outcome or business impact of the claim.',
    color: 'var(--ff-emerald, #15803D)',
  },
  addition: {
    label: 'Addition',
    cue: 'Stacks reinforcing evidence onto the first claim.',
    color: 'var(--ff-cobalt, #1D4ED8)',
  },
};

/** Tower stability percentage (0–100) reflecting locked blocks vs wobbles. */
export function computeTowerStability(locked: number, wobbles: number): number {
  const raw = 100 - Math.max(0, wobbles) * 18 + Math.max(0, locked) * 4;
  return Math.max(15, Math.min(100, Math.round(raw)));
}

// ---------------------------------------------------------------------------
// 8. Marketplace Boss — episode grouping & Clarity / Politeness meters
// ---------------------------------------------------------------------------

export interface BossEpisodeMeta {
  title: string;
  setting: string;
  scene: SceneKey;
}

export const BOSS_EPISODE_META: Record<MarketplaceBossItem['episode'], BossEpisodeMeta> = {
  vip_seller_launch: {
    title: 'New Partner Welcome',
    setting: 'Friendly Video Call',
    scene: 'video_call',
  },
  wrong_restaurant_order: {
    title: 'Wrong Restaurant Order',
    setting: 'Evening Bistro Table',
    scene: 'restaurant',
  },
  executive_job_interview: {
    title: 'Job Interview Conversation',
    setting: 'Interview Room',
    scene: 'interview',
  },
  vendor_escalation: {
    title: 'Solving a Delivery Mix-Up',
    setting: 'Customer Support Desk',
    scene: 'warehouse',
  },
  kpi_review: {
    title: 'Project Check-In',
    setting: 'Team Planning Room',
    scene: 'chart_up',
  },
  cafe_meetup: {
    title: 'Neighborhood Café Chat',
    setting: 'Corner Coffee Bar',
    scene: 'cafe',
  },
  travel_desk: {
    title: 'Airport Travel Desk',
    setting: 'Departure Gate',
    scene: 'airport',
  },
};

export interface BossEpisodeGroup {
  episode: MarketplaceBossItem['episode'];
  scenes: MarketplaceBossItem[];
}

/** Group boss scenes by episode while preserving play order. */
export function groupBossEpisodes(items: readonly MarketplaceBossItem[]): BossEpisodeGroup[] {
  const groups: BossEpisodeGroup[] = [];
  const byEpisode = new Map<MarketplaceBossItem['episode'], BossEpisodeGroup>();
  for (const item of items) {
    let group = byEpisode.get(item.episode);
    if (!group) {
      group = { episode: item.episode, scenes: [] };
      byEpisode.set(item.episode, group);
      groups.push(group);
    }
    group.scenes.push(item);
  }
  return groups;
}

export const BOSS_INITIAL_METER = 60;

export function clampBossMeter(value: number): number {
  if (!Number.isFinite(value)) return BOSS_INITIAL_METER;
  return Math.max(0, Math.min(100, Math.round(value)));
}

/** Map schema delta (-2..+2) to a clear 0–100 meter adjustment (±12 per step). */
export function applyBossDelta(current: number, delta: number): number {
  return clampBossMeter(current + delta * 12);
}
