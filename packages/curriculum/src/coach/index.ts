/**
 * LocalDeterministicCoach — 100% browser-safe, zero-network, deterministic English coach.
 *
 * Powers:
 *  - Instant keystroke pre-flight in the Writing & Mechanics Workshop (`preflight`)
 *  - Full deterministic analysis + Appendix A fossil detection (`LocalDeterministicCoach.analyze`)
 *  - Offline fallback when no Gemini API key is configured or free-tier 429 cascade is exhausted
 *  - Day-0 placement diagnostic reports (`analyzeText`)
 */
import type { CoachIssue, CoachReport, IdeaSparkCue, IssueCategory } from '../api';
import type { Intent } from '../schemas';
import {
  ACRONYMS,
  BASE_VERBS,
  COMMON_MISSPELLINGS,
  COMPANY_WORDS,
  DOUBLING_VERBS,
  ING_ONLY,
  ING_TRIGGERS,
  IRREGULAR_PAST,
  NOUNISH_AFTER_ING,
  NOUNISH_AFTER_TO,
  PROPER_MISSPELLINGS,
  PROPER_NOUNS,
  ROLES,
  TO_TRIGGERS,
  WORD_LIST,
  WORDS,
} from './lexicon';

export interface CoachOptions {
  intent?: Intent | null;
  prompt?: string;
}

interface Token {
  raw: string;
  lower: string;
  /** Spelling-repaired lowercase form (used for pattern matching across typos). */
  norm: string;
  start: number;
  end: number;
  isSentenceStart: boolean;
  isMisspelled: boolean;
}

interface TextEdit {
  start: number;
  end: number;
  replacement: string;
  priority: number;
}

const IDEA_SPARKS: Readonly<Record<Intent, [IdeaSparkCue, IdeaSparkCue, IdeaSparkCue]>> = {
  self_intro: [
    { icon: 'badge', label: 'Name & City', starter: 'My name is ..., and I live in ...' },
    { icon: 'briefcase', label: 'Role', starter: 'I work as a ... at ...' },
    { icon: 'book', label: 'Free Time', starter: 'In my free time, I enjoy ...' },
  ],
  present_routine: [
    { icon: 'morning', label: 'Morning', starter: 'In the morning, I usually ...' },
    { icon: 'office', label: 'Office', starter: 'At the office, I spend most of my time ...' },
    { icon: 'evening', label: 'Evening', starter: 'In the evening, I like relaxing by ...' },
  ],
  present_now: [
    { icon: 'target', label: 'Current Focus', starter: 'Right now, I am working on ...' },
    { icon: 'team', label: 'Team Activity', starter: 'This week, my team is preparing ...' },
    { icon: 'chart', label: 'Next Step', starter: 'At the moment, we are trying to improve ...' },
  ],
  past_story: [
    { icon: 'map', label: 'Where I Went', starter: 'Last year, I visited ...' },
    { icon: 'compass', label: 'What I Did', starter: 'While I was there, I explored ...' },
    { icon: 'spark', label: 'Best Memory', starter: 'My favorite memory was ... because ...' },
  ],
  experience: [
    { icon: 'award', label: 'Achievement', starter: 'Since ..., I have managed ...' },
    { icon: 'wrench', label: 'Challenge', starter: 'One challenge I have overcome is ...' },
    { icon: 'growth', label: 'Result', starter: 'As a result, I have learned how to ...' },
  ],
  future_goal: [
    { icon: 'flag', label: 'Main Goal', starter: 'In the next five years, I plan to ...' },
    { icon: 'steps', label: 'Action Plan', starter: 'To reach this goal, I am going to ...' },
    { icon: 'star', label: 'Why It Matters', starter: 'This matters to me because ...' },
  ],
  hypothetical: [
    { icon: 'globe', label: 'Choice', starter: 'If I could choose any country, I would live in ...' },
    { icon: 'leaf', label: 'Reason', starter: 'I would choose it because ...' },
    { icon: 'home', label: 'Daily Life', starter: 'There, I would enjoy ...' },
  ],
  opinion: [
    { icon: 'message', label: 'Point', starter: 'Yes, I believe ... is very important nowadays.' },
    { icon: 'scale', label: 'Reason', starter: 'The main reason is that ...' },
    { icon: 'bulb', label: 'Example', starter: 'For example, in my work ...' },
  ],
  polite_request: [
    { icon: 'hand', label: 'Polite Opening', starter: 'Excuse me, I think there might be a small mistake.' },
    { icon: 'swap', label: 'Request', starter: 'Could you change it for ..., please?' },
    { icon: 'smile', label: 'Thanks', starter: 'Thank you so much for your help.' },
  ],
  comparison: [
    { icon: 'chart', label: 'Key Difference', starter: 'Compared to last quarter, ... is much higher.' },
    { icon: 'trend', label: 'Reason', starter: 'This happened because ...' },
    { icon: 'check', label: 'Takeaway', starter: 'Overall, the stronger option is ...' },
  ],
  process: [
    { icon: 'step1', label: 'First Step', starter: 'First, the order is received and checked ...' },
    { icon: 'step2', label: 'Middle Step', starter: 'Next, the items are packed and labeled ...' },
    { icon: 'step3', label: 'Final Step', starter: 'Finally, the delivery is tracked until ...' },
  ],
  interview: [
    { icon: 'building', label: 'Your Company', starter: 'I want to work at your company because ...' },
    { icon: 'skills', label: 'My Strengths', starter: 'In my previous role, I developed strong skills in ...' },
    { icon: 'handshake', label: 'Value Added', starter: 'I would like to contribute to your team by ...' },
  ],
};

const PREP_STEPS: [string, string, string, string] = [
  'Point: State your main answer clearly in one sentence.',
  'Reason: Explain why ("because..." / "the main reason is...").',
  'Example: Add one concrete detail from work or daily life.',
  'Point again: Close with a short summary or next step.',
];

const FOSSIL_BY_WORD: Readonly<Record<string, string>> = {
  menager: 'F01',
  marcetplace: 'F02',
  becouse: 'F03',
  whatch: 'F04',
  whant: 'F05',
  taime: 'F06',
  cheange: 'F07',
  worc: 'F08',
  kanada: 'F09',
};

const CATEGORY_PENALTY: Readonly<Record<IssueCategory, number>> = {
  empty: 100,
  spelling: 6,
  capitalization: 4,
  capslock: 8,
  article: 6,
  preposition: 8,
  verb_pattern: 9,
  pronoun: 8,
  tense: 10,
  timeframe: 12,
  idiom: 6,
  politeness: 6,
  perspective: 8,
  modal: 8,
  expansion: 8,
};

const IRREGULAR_PAST_KEYS = new Set(Object.keys(IRREGULAR_PAST));

const VOWEL_START = /^[aeiou]/i;

function toGerund(verb: string): string {
  const v = verb.toLowerCase();
  if (v === 'be') return 'being';
  if (v === 'see') return 'seeing';
  if (v === 'die') return 'dying';
  if (v === 'lie') return 'lying';
  if (v === 'tie') return 'tying';
  if (DOUBLING_VERBS.has(v)) return `${v}${v[v.length - 1]}ing`;
  if (v.endsWith('e') && !v.endsWith('ee') && v.length > 2) return `${v.slice(0, -1)}ing`;
  return `${v}ing`;
}

function capitalizeFirst(word: string): string {
  if (!word) return word;
  return word[0].toUpperCase() + word.slice(1);
}

function isAllCapsWord(raw: string): boolean {
  return raw.length >= 2 && /^[A-Z]+$/.test(raw) && !ACRONYMS.has(raw);
}

function isInvertedCapsWord(raw: string): boolean {
  return raw.length >= 2 && /^[a-z][A-Z]+$/.test(raw);
}

function isKnownInflectedWord(lower: string): boolean {
  if (WORDS.has(lower) || lower in PROPER_NOUNS || IRREGULAR_PAST_KEYS.has(lower)) return true;
  if (lower.endsWith("'s") && WORDS.has(lower.slice(0, -2))) return true;
  if (lower.endsWith("n't")) return true;
  if (lower.endsWith('ies') && lower.length > 4 && WORDS.has(`${lower.slice(0, -3)}y`)) return true;
  if (lower.endsWith('ied') && lower.length > 4 && WORDS.has(`${lower.slice(0, -3)}y`)) return true;
  if (lower.endsWith('es') && lower.length > 3 && WORDS.has(lower.slice(0, -2))) return true;
  if (lower.endsWith('s') && lower.length > 2 && WORDS.has(lower.slice(0, -1))) return true;
  if (lower.endsWith('ed') && lower.length > 3) {
    const stem = lower.slice(0, -2);
    if (WORDS.has(stem) || WORDS.has(`${stem}e`)) return true;
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] && WORDS.has(stem.slice(0, -1))) {
      return true;
    }
  }
  if (lower.endsWith('ing') && lower.length > 4) {
    const stem = lower.slice(0, -3);
    if (WORDS.has(stem) || WORDS.has(`${stem}e`)) return true;
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] && WORDS.has(stem.slice(0, -1))) {
      return true;
    }
  }
  if (lower.endsWith('ly') && lower.length > 4) {
    const stem = lower.slice(0, -2);
    if (WORDS.has(stem) || (stem.endsWith('i') && WORDS.has(`${stem.slice(0, -1)}y`))) return true;
  }
  if (lower.endsWith('er') && lower.length > 4) {
    const stem = lower.slice(0, -2);
    if (WORDS.has(stem) || WORDS.has(`${stem}e`)) return true;
  }
  if (lower.endsWith('est') && lower.length > 5) {
    const stem = lower.slice(0, -3);
    if (WORDS.has(stem) || WORDS.has(`${stem}e`)) return true;
  }
  return false;
}

/** Restricted Damerau-Levenshtein distance (returns > 1 quickly when not distance 1). */
function isEditDistanceOne(a: string, b: string): boolean {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  if (la === lb) {
    let diffs = 0;
    for (let i = 0; i < la; i++) {
      if (a[i] !== b[i]) {
        // Check adjacent transposition
        if (diffs === 0 && i + 1 < la && a[i] === b[i + 1] && a[i + 1] === b[i]) {
          diffs++;
          i++;
          continue;
        }
        diffs++;
        if (diffs > 1) return false;
      }
    }
    return diffs === 1;
  }
  const shorter = la < lb ? a : b;
  const longer = la < lb ? b : a;
  let i = 0;
  let j = 0;
  let skipped = false;
  while (i < shorter.length && j < longer.length) {
    if (shorter[i] === longer[j]) {
      i++;
      j++;
    } else if (!skipped) {
      skipped = true;
      j++;
    } else {
      return false;
    }
  }
  return true;
}

function findDistanceOneMatch(lower: string): string | null {
  if (lower.length < 4 || /[^a-z]/.test(lower)) return null;
  for (const candidate of WORD_LIST) {
    if (Math.abs(candidate.length - lower.length) > 1) continue;
    if (candidate[0] !== lower[0] && candidate[candidate.length - 1] !== lower[lower.length - 1]) continue;
    if (isEditDistanceOne(lower, candidate)) return candidate;
  }
  return null;
}

function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  const regex = /[A-Za-z]+(?:'[A-Za-z]+)?/g;
  let match: RegExpExecArray | null;
  let prevEnd = 0;
  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const start = match.index;
    const end = start + raw.length;
    const gap = text.slice(prevEnd, start);
    const isSentenceStart = tokens.length === 0 || /[.!?]\s*$/.test(gap);
    const lower = raw.toLowerCase();
    tokens.push({
      raw,
      lower,
      norm: lower,
      start,
      end,
      isSentenceStart,
      isMisspelled: false,
    });
    prevEnd = end;
  }
  return tokens;
}

function countSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const parts = trimmed.split(/[.!?]+/).filter((s) => /[A-Za-z]/.test(s));
  return Math.max(1, parts.length);
}

function applyEdits(text: string, edits: TextEdit[]): string {
  if (edits.length === 0) return text;
  // Sort by priority desc, then wider span desc, then earlier start asc.
  const ranked = [...edits].sort(
    (a, b) => b.priority - a.priority || b.end - b.start - (a.end - a.start) || a.start - b.start,
  );
  const chosen: TextEdit[] = [];
  for (const edit of ranked) {
    const overlaps = chosen.some((c) => edit.start < c.end && c.start < edit.end);
    if (!overlaps) chosen.push(edit);
  }
  chosen.sort((a, b) => a.start - b.start);
  let out = '';
  let cursor = 0;
  for (const edit of chosen) {
    out += text.slice(cursor, edit.start) + edit.replacement;
    cursor = edit.end;
  }
  out += text.slice(cursor);
  return out;
}

function inferIntent(opts: CoachOptions): Intent | null {
  if (opts.intent) return opts.intent;
  const p = (opts.prompt ?? '').toLowerCase();
  if (!p) return null;
  if (p.includes('introduce yourself') || p.includes('personal introduction')) return 'self_intro';
  if (p.includes('typical day') || p.includes('free time') || p.includes('usually do')) return 'present_routine';
  if (p.includes('visited') || p.includes('last ') || p.includes('yesterday')) return 'past_story';
  if (p.includes('five years') || p.includes('next ') || p.includes('future') || p.includes('want to change')) {
    return 'future_goal';
  }
  if (p.includes('wrong order') || p.includes('restaurant') || p.includes('waiter')) return 'polite_request';
  if (p.includes('interview') || p.includes('our company')) return 'interview';
  if (p.includes('if you could') || p.includes('which country would you')) return 'hypothetical';
  if (p.includes('do you think') || p.includes('important nowadays')) return 'opinion';
  return null;
}

function getIdeaSpark(intent: Intent | null): { intent: Intent; cues: [IdeaSparkCue, IdeaSparkCue, IdeaSparkCue] } {
  const effective: Intent = intent ?? 'present_routine';
  return { intent: effective, cues: IDEA_SPARKS[effective] };
}

function detectCapsLockBursts(
  text: string,
  tokens: Token[],
  issues: CoachIssue[],
  edits: TextEdit[],
): Set<number> {
  const burstTokenIndices = new Set<number>();
  let i = 0;
  while (i < tokens.length) {
    const tok = tokens[i];
    const startsInverted = isInvertedCapsWord(tok.raw);
    const startsAllCaps = isAllCapsWord(tok.raw);
    if (!startsInverted && !startsAllCaps) {
      i++;
      continue;
    }
    let j = i + 1;
    while (j < tokens.length) {
      const next = tokens[j];
      const between = text.slice(tokens[j - 1].end, next.start);
      if (/[.!?]/.test(between)) break;
      if (isAllCapsWord(next.raw) || isInvertedCapsWord(next.raw)) {
        j++;
      } else {
        break;
      }
    }
    const runLen = j - i;
    const isBurst = startsInverted || runLen >= 2 || (startsAllCaps && tok.raw.length >= 4);
    if (isBurst) {
      for (let k = i; k < j; k++) burstTokenIndices.add(k);
      const start = tokens[i].start;
      const end = tokens[j - 1].end;
      const original = text.slice(start, end);
      const loweredWords = tokens.slice(i, j).map((t, idx) => {
        const proper = PROPER_NOUNS[t.lower];
        if (proper) return proper;
        if (t.lower === 'i') return 'I';
        if (idx === 0 && t.isSentenceStart) return capitalizeFirst(t.lower);
        return t.lower;
      });
      const suggestion = loweredWords.join(' ');
      issues.push({
        category: 'capslock',
        original,
        suggestion,
        message: `CapsLock burst ("${original}"). Turn off CapsLock and write "${suggestion}".`,
        start,
        end,
      });
      edits.push({ start, end, replacement: suggestion, priority: 2 });
      i = j;
    } else {
      i++;
    }
  }
  return burstTokenIndices;
}

export class LocalDeterministicCoach {
  analyze(text: string, opts: CoachOptions = {}): CoachReport {
    const intent = inferIntent(opts);
    const trimmed = text.trim();

    if (!trimmed) {
      const ideaSpark = getIdeaSpark(intent);
      const starter = ideaSpark.cues[0].starter;
      return {
        text,
        intent,
        skipped: true,
        issues: [
          {
            category: 'empty',
            original: '',
            suggestion: starter,
            message: 'No response yet. Use one of the 3 Idea Spark cues below to start your answer.',
          },
        ],
        corrected: '',
        ideaSpark,
        wordCount: 0,
        sentenceCount: 0,
        score: 0,
      };
    }

    const tokens = tokenize(text);
    const issues: CoachIssue[] = [];
    const edits: TextEdit[] = [];
    const wordCount = tokens.length;
    const sentenceCount = countSentences(text);

    // 1. CapsLock bursts
    const burstIndices = detectCapsLockBursts(text, tokens, issues, edits);

    // 2. Spelling + proper noun spelling (and populate token.norm for grammar passes)
    const isInterview = intent === 'interview' || (opts.prompt ?? '').toLowerCase().includes('our company');

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const fossilId = FOSSIL_BY_WORD[tok.lower];

      // Misspelled proper nouns (Erevan -> Yerevan, Kanada -> Canada)
      const properFix = PROPER_MISSPELLINGS[tok.lower];
      if (properFix) {
        tok.norm = properFix.toLowerCase();
        tok.isMisspelled = true;
        issues.push({
          category: 'spelling',
          original: tok.raw,
          suggestion: properFix,
          message: `Check the English spelling of the proper noun: "${tok.raw}" → "${properFix}".`,
          start: tok.start,
          end: tok.end,
          ...(fossilId ? { fossilId } : {}),
        });
        edits.push({ start: tok.start, end: tok.end, replacement: properFix, priority: 1 });
        continue;
      }

      // Known common misspellings
      const commonFix = COMMON_MISSPELLINGS[tok.lower];
      if (commonFix) {
        // Special interview perspective rule: "oure company" -> suggest "your" in Q8
        const nextRawLower = tokens[i + 1]?.lower;
        const nextNormCandidate = nextRawLower ? (COMMON_MISSPELLINGS[nextRawLower] ?? nextRawLower) : '';
        if (tok.lower === 'oure' && isInterview && COMPANY_WORDS.has(nextNormCandidate)) {
          tok.norm = 'our';
          tok.isMisspelled = true;
          const suggestion = tok.isSentenceStart ? 'Your' : 'your';
          issues.push({
            category: 'spelling',
            original: tok.raw,
            suggestion,
            message: `Misspelled "${tok.raw}" — and in an interview, use "${suggestion}" for the interviewer's organization.`,
            start: tok.start,
            end: tok.end,
          });
          edits.push({ start: tok.start, end: tok.end, replacement: suggestion, priority: 1 });
          continue;
        }

        tok.norm = commonFix.toLowerCase();
        tok.isMisspelled = true;
        const replacement = tok.isSentenceStart ? capitalizeFirst(commonFix) : commonFix;
        issues.push({
          category: 'spelling',
          original: tok.raw,
          suggestion: commonFix,
          message: `Spelling repair: "${tok.raw}" → "${commonFix}".`,
          start: tok.start,
          end: tok.end,
          ...(fossilId ? { fossilId } : {}),
        });
        edits.push({ start: tok.start, end: tok.end, replacement, priority: 1 });
        continue;
      }

      // Skip distance-1 fallback on acronyms, capitalized mid-sentence proper names (e.g. Maya), or known words
      if (ACRONYMS.has(tok.raw)) continue;
      if (isKnownInflectedWord(tok.lower)) continue;
      if (/^[A-Z][a-z]+$/.test(tok.raw) && !tok.isSentenceStart) continue;

      const fuzzy = findDistanceOneMatch(tok.lower);
      if (fuzzy) {
        tok.norm = fuzzy;
        tok.isMisspelled = true;
        const replacement = tok.isSentenceStart ? capitalizeFirst(fuzzy) : fuzzy;
        issues.push({
          category: 'spelling',
          original: tok.raw,
          suggestion: fuzzy,
          message: `Possible spelling error: "${tok.raw}" → "${fuzzy}".`,
          start: tok.start,
          end: tok.end,
        });
        edits.push({ start: tok.start, end: tok.end, replacement, priority: 1 });
      }
    }

    // 3. Pronoun typos ("a am" -> "I am", "a choose" -> "I choose")
    const pronounCoveredIndices = new Set<number>();
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const next = tokens[i + 1];
      if (!next) continue;
      if (tok.lower === 'a' && next.norm === 'am') {
        pronounCoveredIndices.add(i);
        const start = tok.start;
        const end = next.end;
        issues.push({
          category: 'pronoun',
          original: text.slice(start, end),
          suggestion: 'I am',
          message: `Use the subject pronoun "I" instead of "a": "I am".`,
          start,
          end,
          fossilId: 'F10',
        });
        edits.push({ start, end, replacement: 'I am', priority: 3 });
      } else if (
        tok.lower === 'a' &&
        tok.isSentenceStart &&
        (BASE_VERBS.has(next.norm) || IRREGULAR_PAST_KEYS.has(next.norm)) &&
        next.norm !== 'lot' &&
        next.norm !== 'few' &&
        next.norm !== 'little' &&
        next.norm !== 'bit' &&
        !ROLES.has(next.norm) &&
        !COMPANY_WORDS.has(next.norm)
      ) {
        pronounCoveredIndices.add(i);
        issues.push({
          category: 'pronoun',
          original: tok.raw,
          suggestion: 'I',
          message: `Use the subject pronoun "I" instead of "a" before the verb "${next.norm}".`,
          start: tok.start,
          end: tok.end,
          fossilId: 'F10',
        });
        edits.push({ start: tok.start, end: tok.end, replacement: 'I', priority: 2 });
      }
    }

    // 4. Capitalization: standalone lowercase "i", sentence start, and uncapitalized proper nouns
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (burstIndices.has(i) || pronounCoveredIndices.has(i)) continue;

      if (tok.raw === 'i') {
        issues.push({
          category: 'capitalization',
          original: 'i',
          suggestion: 'I',
          message: 'The pronoun "I" is always capitalized in English.',
          start: tok.start,
          end: tok.end,
          fossilId: 'F10',
        });
        edits.push({ start: tok.start, end: tok.end, replacement: 'I', priority: 1 });
        continue;
      }

      const properCanonical = PROPER_NOUNS[tok.lower];
      if (properCanonical && tok.raw !== properCanonical && !tok.isMisspelled) {
        issues.push({
          category: 'capitalization',
          original: tok.raw,
          suggestion: properCanonical,
          message: `Capitalize the proper noun: "${tok.raw}" → "${properCanonical}".`,
          start: tok.start,
          end: tok.end,
        });
        edits.push({ start: tok.start, end: tok.end, replacement: properCanonical, priority: 1 });
        continue;
      }

      if (tok.isSentenceStart && !tok.isMisspelled && /^[a-z]/.test(tok.raw)) {
        const cap = capitalizeFirst(tok.raw);
        issues.push({
          category: 'capitalization',
          original: tok.raw,
          suggestion: cap,
          message: `Start the sentence with a capital letter: "${tok.raw}" → "${cap}".`,
          start: tok.start,
          end: tok.end,
        });
        edits.push({ start: tok.start, end: tok.end, replacement: cap, priority: 1 });
      }
    }

    // 5. Article rules: "watch a TV" -> "watch TV" (zero article for medium; allow "a TV series / show / screen")
    const TV_MODIFIED_NOUNS = new Set([
      'series', 'show', 'shows', 'program', 'programs', 'programme', 'drama', 'dramas',
      'channel', 'channels', 'movie', 'movies', 'film', 'films', 'documentary', 'episode',
      'episodes', 'screen', 'set', 'commercial', 'ad', 'news', 'station', 'broadcast',
    ]);
    for (let i = 0; i < tokens.length - 2; i++) {
      const t0 = tokens[i];
      const t1 = tokens[i + 1];
      const t2 = tokens[i + 2];
      const t3 = tokens[i + 3];
      if (t3 && TV_MODIFIED_NOUNS.has(t3.lower)) continue;
      if (
        (t0.norm === 'watch' || t0.norm === 'watches' || t0.norm === 'watched' || t0.norm === 'watching') &&
        (t1.norm === 'a' || t1.norm === 'the') &&
        t2.lower === 'tv'
      ) {
        const start = t0.start;
        const end = t2.end;
        const fix = `${t0.norm} TV`;
        issues.push({
          category: 'article',
          original: text.slice(start, end),
          suggestion: fix,
          message: 'Use zero article with TV as a medium: "watch TV" (not "watch a TV").',
          start,
          end,
          fossilId: 'F14',
        });
        edits.push({ start, end, replacement: fix, priority: 3 });
      }
    }

    // 6. Preposition / role article: "working at [modifier?] <role>" -> "working as a"
    for (let i = 0; i < tokens.length - 2; i++) {
      const t0 = tokens[i];
      const t1 = tokens[i + 1];
      if ((t0.norm === 'work' || t0.norm === 'works' || t0.norm === 'worked' || t0.norm === 'working') && t1.norm === 'at') {
        const t2 = tokens[i + 2];
        const t3 = tokens[i + 3];
        const isRoleAt2 = ROLES.has(t2.norm);
        const isRoleAt3 = Boolean(t3 && ROLES.has(t3.norm) && !COMPANY_WORDS.has(t3.norm));
        if (isRoleAt2 || isRoleAt3) {
          const nextWord = t2.norm;
          const article = VOWEL_START.test(nextWord) ? 'an' : 'a';
          const suggestion = `${t0.norm} as ${article}`;
          const start = t0.start;
          const end = t1.end;
          issues.push({
            category: 'preposition',
            original: text.slice(start, end),
            suggestion,
            message: `Use "as ${article}" before a job role: "${suggestion} ${t2.norm}${isRoleAt3 && t3 ? ` ${t3.norm}` : ''}".`,
            start,
            end,
            fossilId: 'F15',
          });
          edits.push({ start, end, replacement: suggestion, priority: 3 });
        }
      } else if (
        (t0.norm === 'work' || t0.norm === 'works' || t0.norm === 'worked' || t0.norm === 'working') &&
        t1.norm === 'as'
      ) {
        const t2 = tokens[i + 2];
        const t3 = tokens[i + 3];
        if (t2.norm !== 'a' && t2.norm !== 'an' && (ROLES.has(t2.norm) || (t3 && ROLES.has(t3.norm)))) {
          const article = VOWEL_START.test(t2.norm) ? 'an' : 'a';
          const suggestion = `${t0.norm} as ${article}`;
          const start = t0.start;
          const end = t1.end;
          issues.push({
            category: 'article',
            original: text.slice(start, end),
            suggestion,
            message: `Include the indefinite article before a singular job title: "${suggestion} ${t2.norm}".`,
            start,
            end,
            fossilId: 'F15',
          });
          edits.push({ start, end, replacement: suggestion, priority: 3 });
        }
      }
    }

    // 7. Verb patterns: Gerunds (-ing) vs Infinitives (to + V)
    for (let i = 0; i < tokens.length - 1; i++) {
      const t0 = tokens[i];
      const t1 = tokens[i + 1];
      const t2 = tokens[i + 2];
      // Do not cross punctuation
      if (/[,.;:!?]/.test(text.slice(t0.end, t1.start))) continue;

      // Case A: like/enjoy/love + bare verb (like read -> like reading)
      if (ING_TRIGGERS.has(t0.norm) && BASE_VERBS.has(t1.norm) && !NOUNISH_AFTER_ING.has(t1.norm)) {
        // Avoid "would like read" (which should be "would like to read")
        const prev = tokens[i - 1];
        if (prev && (prev.norm === 'would' || prev.lower === "i'd") && t0.norm === 'like') {
          const suggestion = `like to ${t1.norm}`;
          issues.push({
            category: 'verb_pattern',
            original: text.slice(t0.start, t1.end),
            suggestion,
            message: `Use "to" + base verb after "would like": "would ${suggestion}".`,
            start: t0.start,
            end: t1.end,
          });
          edits.push({ start: t0.start, end: t1.end, replacement: suggestion, priority: 3 });
          continue;
        }
        const gerund = toGerund(t1.norm);
        const suggestion = `${t0.norm} ${gerund}`;
        const fossilId = t0.norm === 'like' && t1.norm === 'read' ? 'F11' : undefined;
        issues.push({
          category: 'verb_pattern',
          original: text.slice(t0.start, t1.end),
          suggestion,
          message: `After "${t0.norm}", use the -ing form: "${suggestion}".`,
          start: t0.start,
          end: t1.end,
          ...(fossilId ? { fossilId } : {}),
        });
        edits.push({ start: t0.start, end: t1.end, replacement: suggestion, priority: 3 });
        continue;
      }

      // Case B: enjoy/mind/avoid/finish + to + verb -> enjoy + verb-ing
      if (ING_ONLY.has(t0.norm) && t1.norm === 'to' && t2 && BASE_VERBS.has(t2.norm)) {
        if (!/[,.;:!?]/.test(text.slice(t1.end, t2.start))) {
          const gerund = toGerund(t2.norm);
          const suggestion = `${t0.norm} ${gerund}`;
          issues.push({
            category: 'verb_pattern',
            original: text.slice(t0.start, t2.end),
            suggestion,
            message: `"${t0.norm}" always takes -ing (never "to + verb"): "${suggestion}".`,
            start: t0.start,
            end: t2.end,
          });
          edits.push({ start: t0.start, end: t2.end, replacement: suggestion, priority: 3 });
          continue;
        }
      }

      // Case C: want/choose/decide/plan/need + bare verb (choose live -> choose to live, want change -> want to change)
      if (TO_TRIGGERS.has(t0.norm) && BASE_VERBS.has(t1.norm) && !NOUNISH_AFTER_TO.has(t1.norm)) {
        const suggestion = `${t0.norm} to ${t1.norm}`;
        let fossilId: string | undefined;
        if (t0.norm === 'choose' && t1.norm === 'live') fossilId = 'F12';
        else if (t0.norm === 'want' && t1.norm === 'change') fossilId = 'F13';
        issues.push({
          category: 'verb_pattern',
          original: text.slice(t0.start, t1.end),
          suggestion,
          message: `After "${t0.norm}", use "to" + base verb: "${suggestion}".`,
          start: t0.start,
          end: t1.end,
          ...(fossilId ? { fossilId } : {}),
        });
        edits.push({ start: t0.start, end: t1.end, replacement: suggestion, priority: 3 });
      }
    }

    // 8. Tense & idiom: "in this time it was" -> "nowadays it is" (Q6)
    let foundInThisTimePhrase = false;
    for (let i = 0; i <= tokens.length - 5; i++) {
      if (
        tokens[i].norm === 'in' &&
        tokens[i + 1].norm === 'this' &&
        tokens[i + 2].norm === 'time' &&
        tokens[i + 3].norm === 'it' &&
        tokens[i + 4].norm === 'was'
      ) {
        foundInThisTimePhrase = true;
        const start = tokens[i].start;
        const end = tokens[i + 4].end;
        issues.push({
          category: 'tense',
          original: text.slice(start, end),
          suggestion: 'nowadays it is',
          message: 'Tense & idiom: for the present day, say "nowadays it is" instead of "in this time it was".',
          start,
          end,
        });
        edits.push({ start, end, replacement: 'nowadays it is', priority: 4 });
      }
    }
    if (!foundInThisTimePhrase) {
      for (let i = 0; i <= tokens.length - 3; i++) {
        if (tokens[i].norm === 'in' && tokens[i + 1].norm === 'this' && tokens[i + 2].norm === 'time') {
          const start = tokens[i].start;
          const end = tokens[i + 2].end;
          issues.push({
            category: 'idiom',
            original: text.slice(start, end),
            suggestion: 'nowadays',
            message: 'Natural English idiom: say "nowadays" or "today" instead of "in this time".',
            start,
            end,
          });
          edits.push({ start, end, replacement: 'nowadays', priority: 3 });
        }
      }
    }

    // 9. Natural politeness upgrade (Q7 & polite_request)
    for (let i = 0; i < tokens.length - 2; i++) {
      const t0 = tokens[i];
      const t1 = tokens[i + 1];
      const t2 = tokens[i + 2];
      if (t0.norm === 'can' && t1.norm === 'you' && BASE_VERBS.has(t2.norm)) {
        const t3 = tokens[i + 3];
        if (t2.norm === 'change' && (!t3 || t3.norm === 'please')) {
          const endIdx = t3 && t3.norm === 'please' ? i + 3 : i + 2;
          const start = t0.start;
          const end = tokens[endIdx].end;
          issues.push({
            category: 'politeness',
            original: text.slice(start, end),
            suggestion: 'Could you change it, please?',
            message: 'Polite request upgrade: use "Could you ...?" and add the object "it": "Could you change it, please?".',
            start,
            end,
          });
          edits.push({ start, end, replacement: 'Could you change it, please?', priority: 4 });
        } else if (intent === 'polite_request') {
          const start = t0.start;
          const end = t2.end;
          const suggestion = `Could you ${t2.norm}`;
          issues.push({
            category: 'politeness',
            original: text.slice(start, end),
            suggestion,
            message: `For polite requests in service or work settings, prefer "Could you ${t2.norm}..." or "Would you mind...".`,
            start,
            end,
          });
          edits.push({ start, end, replacement: suggestion, priority: 3 });
        }
      }
    }

    // 10. Interview perspective pronoun: "our company" -> "your company" (Q8)
    if (isInterview) {
      for (let i = 0; i < tokens.length - 1; i++) {
        const t0 = tokens[i];
        const t1 = tokens[i + 1];
        if (t0.norm === 'our' && COMPANY_WORDS.has(t1.norm)) {
          const start = t0.start;
          const end = t1.end;
          const suggestion = `your ${t1.norm}`;
          issues.push({
            category: 'perspective',
            original: text.slice(start, end),
            suggestion,
            message: `Perspective pronoun: when talking to an interviewer about their organization, say "${suggestion}" (not "our ${t1.norm}").`,
            start,
            end,
          });
          edits.push({ start, end, replacement: suggestion, priority: 4 });
        }
      }
    }

    // 11. Hypothetical modal check (Q9: "If you could live..." -> "I would choose")
    const normWords = tokens.map((t) => t.norm);
    const hasModal = normWords.some((w) => w === 'would' || w === "i'd" || w === 'could' || w === 'might');
    if (intent === 'hypothetical' && !hasModal) {
      let targetIdx = -1;
      for (let i = 0; i < tokens.length - 1; i++) {
        const subj = tokens[i];
        const verb = tokens[i + 1];
        if (
          (subj.lower === 'i' || (subj.lower === 'a' && pronounCoveredIndices.has(i))) &&
          BASE_VERBS.has(verb.norm)
        ) {
          targetIdx = i;
          break;
        }
      }
      if (targetIdx >= 0) {
        const subj = tokens[targetIdx];
        const verb = tokens[targetIdx + 1];
        const suggestion = `I would ${verb.norm}`;
        issues.push({
          category: 'modal',
          original: text.slice(subj.start, verb.end),
          suggestion,
          message: `Hypothetical question: use the modal "would" + base verb ("${suggestion}...").`,
          start: subj.start,
          end: verb.end,
        });
        // Add "would" seamlessly without colliding with a verb_pattern edit on [verb, verb+1]
        edits.push({ start: subj.start, end: subj.end, replacement: 'I would', priority: 4 });
      } else {
        issues.push({
          category: 'modal',
          original: '',
          suggestion: 'I would ...',
          message: 'Hypothetical question: use "I would + verb" (Second Conditional) to express an imagined choice.',
        });
      }
    }

    // 12. Prompt Time-Frame Drift (Q5: present tense used for future_goal prompt)
    if (intent === 'future_goal') {
      const joinedNorm = normWords.join(' ');
      const hasFutureSignal =
        /\b(will|going to|plan|plans|planning|hope|hopes|want|wants|would like|aim|intend|goal|goals|dream|future|next five|in five|become)\b/.test(
          joinedNorm,
        ) || normWords.includes("i'll");
      if (!hasFutureSignal) {
        const presentMatchIdx = tokens.findIndex((t) => t.norm === 'am' || t.norm === 'working' || t.norm === 'work');
        const originalSpan =
          presentMatchIdx >= 0
            ? text.slice(
                tokens[Math.max(0, presentMatchIdx - 1)].start,
                tokens[Math.min(tokens.length - 1, presentMatchIdx + 1)].end,
              )
            : trimmed;
        issues.push({
          category: 'timeframe',
          original: originalSpan,
          suggestion: 'In five years, I plan to ... / I would like to ...',
          message:
            'Prompt Time-Frame Drift: the question asks about future goals, but your answer describes the present. Use "I plan to...", "I am going to...", or "I will...".',
        });
      }
    }

    // 13. Expansion cue (PREP 3-sentence framework for short or dismissive answers like Q10)
    const hasDismissiveEnding = /\b(nothing|that's all|nothing else|no idea)\b/i.test(trimmed);
    const needsExpansionCue = intent !== 'polite_request' && (sentenceCount < 3 && wordCount < 25);
    const expansionCue = needsExpansionCue ? { framework: 'PREP' as const, steps: PREP_STEPS } : undefined;

    if (hasDismissiveEnding || (intent !== 'polite_request' && sentenceCount < 2 && wordCount < 10)) {
      issues.push({
        category: 'expansion',
        original: hasDismissiveEnding ? 'nothing' : '',
        suggestion: 'Expand to 3+ sentences using PREP (Point → Reason → Example → Point).',
        message:
          'Your answer is brief. Develop it into at least 3 sentences with PREP: state your Point, give a Reason ("because..."), add an Example, and restate your Point.',
      });
    }

    const corrected = applyEdits(text, edits);

    // Deterministic 0–100 heuristic score
    let penalty = 0;
    for (const issue of issues) {
      penalty += CATEGORY_PENALTY[issue.category];
    }
    const score = Math.max(5, Math.min(100, 100 - penalty));

    return {
      text,
      intent,
      skipped: false,
      issues,
      corrected,
      ...(expansionCue ? { expansionCue } : {}),
      wordCount,
      sentenceCount,
      score,
    };
  }
}

const sharedCoach = new LocalDeterministicCoach();

/** Convenience wrapper around a shared coach instance. */
export function analyzeText(text: string, opts: CoachOptions = {}): CoachReport {
  return sharedCoach.analyze(text, opts);
}

/**
 * Instant writing pre-flight (Writing & Mechanics Workshop): lowercase "i", CapsLock bursts and
 * personal fossils only — runs on every keystroke, must be fast and side-effect free.
 */
export function preflight(text: string): CoachIssue[] {
  if (!text.trim()) return [];
  const tokens = tokenize(text);
  const issues: CoachIssue[] = [];
  const edits: TextEdit[] = [];

  const burstIndices = detectCapsLockBursts(text, tokens, issues, edits);

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (burstIndices.has(i)) continue;

    // Lowercase standalone "i"
    if (tok.raw === 'i') {
      issues.push({
        category: 'capitalization',
        original: 'i',
        suggestion: 'I',
        message: 'Capitalize the pronoun "I".',
        start: tok.start,
        end: tok.end,
        fossilId: 'F10',
      });
      continue;
    }

    // "a am" typo
    if (tok.lower === 'a' && tokens[i + 1]?.lower === 'am') {
      issues.push({
        category: 'pronoun',
        original: text.slice(tok.start, tokens[i + 1].end),
        suggestion: 'I am',
        message: 'Did you mean "I am"?',
        start: tok.start,
        end: tokens[i + 1].end,
        fossilId: 'F10',
      });
      continue;
    }

    // Personal fossil misspellings (Appendix A + common fossils)
    const properFix = PROPER_MISSPELLINGS[tok.lower];
    if (properFix) {
      const fossilId = FOSSIL_BY_WORD[tok.lower];
      issues.push({
        category: 'spelling',
        original: tok.raw,
        suggestion: properFix,
        message: `Personal fossil: "${tok.raw}" → "${properFix}".`,
        start: tok.start,
        end: tok.end,
        ...(fossilId ? { fossilId } : {}),
      });
      continue;
    }

    const commonFix = COMMON_MISSPELLINGS[tok.lower];
    if (commonFix) {
      const fossilId = FOSSIL_BY_WORD[tok.lower];
      issues.push({
        category: 'spelling',
        original: tok.raw,
        suggestion: commonFix,
        message: `Personal fossil: "${tok.raw}" → "${commonFix}".`,
        start: tok.start,
        end: tok.end,
        ...(fossilId ? { fossilId } : {}),
      });
    }
  }

  // Fast phrase fossil checks (F11-F15)
  const phrasePatterns: Array<{
    regex: RegExp;
    category: IssueCategory;
    suggestion: string;
    message: string;
    fossilId: string;
  }> = [
    {
      regex: /\blike\s+read\b/gi,
      category: 'verb_pattern',
      suggestion: 'like reading',
      message: 'Fossil repair: use -ing after "like" ("like reading").',
      fossilId: 'F11',
    },
    {
      regex: /\b(?:choose|chosse)\s+live\b/gi,
      category: 'verb_pattern',
      suggestion: 'choose to live',
      message: 'Fossil repair: use "to" after "choose" ("choose to live").',
      fossilId: 'F12',
    },
    {
      regex: /\b(?:want|whant|wannt)\s+change\b/gi,
      category: 'verb_pattern',
      suggestion: 'want to change',
      message: 'Fossil repair: use "to" after "want" ("want to change").',
      fossilId: 'F13',
    },
    {
      regex: /\b(?:watch|whatch)\s+a\s+tv\b/gi,
      category: 'article',
      suggestion: 'watch TV',
      message: 'Fossil repair: zero article before TV ("watch TV").',
      fossilId: 'F14',
    },
    {
      regex: /\bworking\s+at\s+(?:marketplace|marcetplace)?\s*(?:manager|menager)\b/gi,
      category: 'preposition',
      suggestion: 'working as a marketplace manager',
      message: 'Fossil repair: use "as a" before a job role.',
      fossilId: 'F15',
    },
  ];

  for (const rule of phrasePatterns) {
    let match: RegExpExecArray | null;
    while ((match = rule.regex.exec(text)) !== null) {
      issues.push({
        category: rule.category,
        original: match[0],
        suggestion: rule.suggestion,
        message: rule.message,
        start: match.index,
        end: match.index + match[0].length,
        fossilId: rule.fossilId,
      });
    }
  }

  return issues;
}
