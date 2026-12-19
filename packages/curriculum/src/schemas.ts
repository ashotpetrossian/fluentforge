/**
 * FluentForge curriculum content contract (SPEC.md §2, §3.3, §6).
 *
 * Every JSON file under packages/curriculum/data/ is parsed with these Zod schemas at load
 * time (server) and by `npm run curriculum:validate`. Cross-file rules (lens references,
 * Jaccard diversity, script blocklist, 90-day accounting…) live in validator.ts.
 *
 * This file is browser-safe (no Node imports).
 */
import { z } from 'zod';

// Keep Zod strictly CSP-safe (no `new Function` JIT probe under strict `script-src 'self'`).
z.config({ jitless: true });

// ---------------------------------------------------------------------------
// Canonical enums
// ---------------------------------------------------------------------------

export const GAME_IDS = [
  'fossil_hunter',
  'verb_magnet',
  'spell_xray',
  'prompt_radar',
  'preposition_bridge',
  'minimal_pair_duel',
  'logic_linker_towers',
  'marketplace_boss',
] as const;
export type GameId = (typeof GAME_IDS)[number];
export const GameIdSchema = z.enum(GAME_IDS);

/** Featured game per week, exactly as in the SPEC §2.2 syllabus table. */
export const FEATURED_GAME_BY_WEEK: Record<number, GameId> = {
  1: 'fossil_hunter',
  2: 'verb_magnet',
  3: 'preposition_bridge',
  4: 'prompt_radar',
  5: 'minimal_pair_duel',
  6: 'marketplace_boss',
  7: 'spell_xray',
  8: 'marketplace_boss',
  9: 'preposition_bridge',
  10: 'logic_linker_towers',
  11: 'marketplace_boss',
  12: 'fossil_hunter',
};

/** Milestone weeks have 9 days; all others 7 (63 + 27 = 90). */
export const MILESTONE_WEEKS = [4, 8, 12] as const;
export const WEEK_LENGTH = (week: number): number => (MILESTONE_WEEKS.includes(week as 4 | 8 | 12) ? 9 : 7);
export const PHASE_OF_WEEK = (week: number): 1 | 2 | 3 => (week <= 4 ? 1 : week <= 8 ? 2 : 3);
/** First global day number of a week (week 1 → 1, week 5 → 31, week 9 → 61). */
export const FIRST_DAY_OF_WEEK = (week: number): number => {
  let d = 1;
  for (let w = 1; w < week; w++) d += WEEK_LENGTH(w);
  return d;
};

/** Prompt intents used by Question Radar, prompt_radar, the coach and the Idea Spark. */
export const INTENTS = [
  'self_intro',
  'present_routine',
  'present_now',
  'past_story',
  'experience',
  'future_goal',
  'hypothetical',
  'opinion',
  'polite_request',
  'comparison',
  'process',
  'interview',
] as const;
export type Intent = (typeof INTENTS)[number];
export const IntentSchema = z.enum(INTENTS);

export const LENS_CATEGORIES = [
  'spelling',
  'capitalization',
  'article',
  'preposition',
  'verb_pattern',
  'tense',
  'pronoun',
  'pronunciation',
  'word_order',
  'politeness',
  'linker',
  'vocabulary',
  'discourse',
] as const;
export type LensCategory = (typeof LENS_CATEGORIES)[number];

/**
 * Concept Scene Card illustrations. The web app ships one hand-built inline SVG per key
 * (apps/web/src/components/scenes/). Content must only use these keys.
 */
export const SCENE_KEYS = [
  'office_desk',
  'video_call',
  'warehouse',
  'cafe',
  'airport',
  'mountain_trail',
  'bookshelf',
  'classroom',
  'chart_up',
  'handshake',
  'shopping_cart',
  'calendar',
  'restaurant',
  'city_skyline',
  'delivery_truck',
  'interview',
] as const;
export type SceneKey = (typeof SCENE_KEYS)[number];

/** Pronunciation contrasts (Acoustic Phoneme Mirror + minimal_pair_duel + labs). */
export const CONTRAST_KEYS = [
  'w_v',
  'ae_e',
  'th',
  'ih_iy',
  'ng',
  'r',
  'stress',
  'ed_endings',
  'diphthongs',
  'clusters',
  'intonation',
  'dj_ch',
  'weak_forms',
  'thought_groups',
] as const;
export type ContrastKey = (typeof CONTRAST_KEYS)[number];

export const DAY_KINDS = ['core', 'arena', 'boss', 'consolidation', 'milestone_exam'] as const;
export type DayKind = (typeof DAY_KINDS)[number];

export const BOSS_EPISODES = [
  'vip_seller_launch',
  'wrong_restaurant_order',
  'executive_job_interview',
  'vendor_escalation',
  'kpi_review',
  'cafe_meetup',
  'travel_desk',
] as const;

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------

const id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'ids are lowercase kebab-case');
const text = z.string().trim().min(1);

/** A multiple-choice question (reading, checkpoint, exam). */
export const QuizQuestionSchema = z
  .object({
    id,
    prompt: text,
    options: z.array(text).min(2).max(5),
    answerIndex: z.number().int().min(0),
    explanation: text,
    skill: z.enum(['comprehension', 'inference', 'vocabulary', 'grammar', 'spelling', 'pronunciation', 'pragmatics']),
  })
  .refine((q) => q.answerIndex < q.options.length, { message: 'answerIndex out of range' });
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

/** Contrastive lens = one Anti-Fossil contrast (❌ fossil → ✅ repair) + Concept Scene Card. */
export const LensSchema = z.object({
  id: z.string().regex(/^p[123]-[a-z0-9-]+$/, 'lens ids look like p1-work-as-a-role'),
  phase: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  category: z.enum(LENS_CATEGORIES),
  title: z.string().min(3).max(80),
  /** The transfer error, e.g. "I work at marketplace manager". */
  fossil: text,
  /** The repair, e.g. "I work as a marketplace manager". */
  repair: text,
  /** ≤15-word A2-clear English rule/definition (validator enforces the word count). */
  rule: text,
  /** Realistic workplace / travel / adult-life example sentence. */
  example: text,
  /** Optional General American IPA, e.g. "/ˈmænɪdʒər/". */
  ipa: z.string().optional(),
  scene: z.enum(SCENE_KEYS),
});
export type Lens = z.infer<typeof LensSchema>;

export const LensFileSchema = z.object({
  phase: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  lenses: z.array(LensSchema).min(60),
});
export type LensFile = z.infer<typeof LensFileSchema>;

/** Orthography / fossil warm-up: learner repairs a broken sentence. */
export const WarmupItemSchema = z.object({
  id,
  broken: text,
  fixed: text,
  focus: text, // short label shown after answering, e.g. "w̶h̶atch → watch"
  lensId: z.string().optional(),
});

export const ReadingSchema = z.object({
  title: text,
  genre: z.enum(['magazine', 'email', 'blog', 'report', 'interview', 'review', 'story', 'newsletter']),
  /** 180–450 words. Paragraphs separated by a blank line ("\n\n"). */
  text: text,
  /** Click-to-Save collocations; each must appear verbatim (case-insensitive) in `text`. */
  collocations: z.array(text).min(3).max(10),
  /** Pattern Spotter: the grammar pattern of the day, with exact substrings of `text` to highlight. */
  pattern: z.object({
    label: text,
    examples: z.array(text).min(2).max(8),
  }),
  questions: z.array(QuizQuestionSchema).min(3).max(8),
});
export type Reading = z.infer<typeof ReadingSchema>;

export const WordCardSchema = z.object({
  word: text,
  ipa: z.string().regex(/^\/.+\/$|^\[.+\]$/, 'IPA must be wrapped in /slashes/ or [brackets]'),
  syllables: z.array(text).min(1),
  /** Stress dots, one per syllable: "● · ·" (MAN-a-ger). */
  stress: z.string().regex(/^[●·]( [●·])*$/, 'stress uses ● and · separated by spaces'),
});
export type WordCard = z.infer<typeof WordCardSchema>;

export const LabItemSchema = z
  .object({
    id,
    prompt: text, // usually a sentence with ___
    options: z.array(text).min(2).max(4),
    answer: text,
    explanation: text,
  })
  .refine((i) => i.options.includes(i.answer), { message: 'lab answer must be one of the options' });

export const LabSchema = z.object({
  kind: z.enum(['grammar', 'pronunciation']),
  title: text,
  /** ≤70-word A2-clear explanation in pure English. */
  explanation: text,
  /** Visual Grammar Studio tool to open for grammar labs. */
  tool: z.enum(['timeline', 'magnet', 'spotlight', 'mouth_mirror', 'metronome', 'xray']),
  /** Required for pronunciation labs. */
  contrast: z.enum(CONTRAST_KEYS).optional(),
  /** Words for Stress-Dot Karaoke / Sound-Spelling X-Ray. Required (≥3) for pronunciation labs. */
  words: z.array(WordCardSchema).optional(),
  /** Tense timeline markers for grammar labs using tool "timeline" (e.g. "every day", "now", "since 2021"). */
  timeline: z
    .array(z.object({ label: text, position: z.number().min(-1).max(1), example: text }))
    .optional(),
  items: z.array(LabItemSchema).min(4).max(10),
});
export type Lab = z.infer<typeof LabSchema>;

export const OutputSchema = z.object({
  writing: z.object({
    prompt: text,
    minSentences: z.number().int().min(3).max(12),
    checklist: z.array(text).min(2).max(6),
    /** A model answer the learner can reveal after submitting. */
    model: text,
  }),
  speaking: z.object({
    prompt: text,
    intent: IntentSchema,
    seconds: z.number().int().min(30).max(240),
    /** PREP 3-point cue (Point → Reason → Example → Point). Faded in Phase 3 by the UI. */
    prep: z.object({ point: text, reason: text, example: text, pointAgain: text }),
    /** Anti-Skip Idea Spark: exactly 3 short cue chips (≤3 words each). */
    ideaSpark: z.tuple([text, text, text]),
  }),
});
export type DayOutput = z.infer<typeof OutputSchema>;

// ---------------------------------------------------------------------------
// Game items (discriminated by block gameId)
// ---------------------------------------------------------------------------

export const FossilHunterItemSchema = z
  .object({
    id,
    sentence: text,
    /** Exact substring of `sentence` the learner must click (may be multi-word). */
    fossil: text,
    /** Replacement. Use "Ø" to mean "delete this word". */
    fix: text,
    /** 3–4 snap-in options, including `fix`. */
    options: z.array(text).min(3).max(4),
    explanation: text,
    lensId: z.string().optional(),
  })
  .refine((i) => i.sentence.includes(i.fossil), { message: 'fossil must be a substring of sentence' })
  .refine((i) => i.options.includes(i.fix), { message: 'fix must be one of the options' });

export const VerbMagnetItemSchema = z
  .object({
    id,
    verb: text, // the trigger verb, e.g. "enjoy"
    magnet: z.enum(['ing', 'to']),
    /** Sentence with ___ where the complement goes, e.g. "I enjoy ___ (read) on the train." */
    sentence: text,
    /** Correct complement, e.g. "reading" or "to read". */
    answer: text,
    /** Optional bonus sentence assembly: words in the correct order (shuffled at runtime). */
    bonus: z.array(text).min(3).max(12).optional(),
  })
  .refine((i) => i.sentence.includes('___'), { message: 'verb_magnet sentence needs ___' });

export const SpellXrayItemSchema = z
  .object({
    id,
    word: text,
    ipa: z.string().regex(/^\/.+\/$/),
    syllables: z.array(text).min(1),
    /** The letters that do not match the sound (shown in vowel colour during the X-Ray flash). */
    trickyLetters: text,
    /** The typical learner misspelling, e.g. "becouse". */
    commonError: text,
    /** Context sentence with ___ for the word. */
    context: text,
  })
  .refine((i) => i.context.includes('___'), { message: 'spell_xray context needs ___' });

export const PromptRadarItemSchema = z
  .object({
    id,
    question: text,
    intent: IntentSchema,
    /** The time/intent signal inside the question, e.g. "in five years" (exact substring). */
    signal: text,
    /** Correct reply split into 3–6 chunks, in order. */
    replyChunks: z.array(text).min(3).max(6),
    /** 1–3 tempting wrong chunks (wrong tense / time frame). */
    distractorChunks: z.array(text).min(1).max(3),
  })
  .refine((i) => i.question.toLowerCase().includes(i.signal.toLowerCase()), {
    message: 'signal must be a substring of question',
  });

export const PrepositionBridgeItemSchema = z
  .object({
    id,
    /** Sentence with exactly one ___ gap. */
    sentence: text,
    /** Connector tile, e.g. "as a", "at", "since", "Ø", "the", "was shipped". */
    answer: text,
    options: z.array(text).min(3).max(5),
    explanation: text,
  })
  .refine((i) => i.sentence.split('___').length === 2, { message: 'exactly one ___ gap required' })
  .refine((i) => i.options.includes(i.answer), { message: 'answer must be one of the options' });

export const MinimalPairDuelItemSchema = z.object({
  id,
  contrast: z.enum(CONTRAST_KEYS),
  target: text,
  foil: text,
  targetIpa: z.string().regex(/^\/.+\/$/),
  foilIpa: z.string().regex(/^\/.+\/$/),
  /** A short sentence that contains the target word. */
  sentence: text,
});

export const LogicLinkerItemSchema = z
  .object({
    id,
    claim: text,
    second: text,
    relation: z.enum(['contrast', 'concession', 'result', 'addition']),
    answer: text, // e.g. "although", "despite", "however", "therefore"
    options: z.array(text).min(3).max(4),
    /** The full correct combined sentence(s). */
    combined: text,
  })
  .refine((i) => i.options.includes(i.answer), { message: 'answer must be one of the options' });

export const BossChoiceSchema = z.object({
  text,
  clarity: z.number().int().min(-2).max(2),
  politeness: z.number().int().min(-2).max(2),
  feedback: text,
  best: z.boolean().optional(),
});

export const MarketplaceBossItemSchema = z
  .object({
    id, // one item = one scene of an episode
    episode: z.enum(BOSS_EPISODES),
    speaker: text,
    line: text,
    choices: z.array(BossChoiceSchema).min(2).max(4),
  })
  .refine((i) => i.choices.filter((c) => c.best).length === 1, { message: 'exactly one best choice per scene' });

const block = <G extends GameId, T extends z.ZodTypeAny>(gameId: G, item: T) =>
  z.object({ gameId: z.literal(gameId), title: text, items: z.array(item).min(4) });

export const GameBlockSchema = z.discriminatedUnion('gameId', [
  block('fossil_hunter', FossilHunterItemSchema),
  block('verb_magnet', VerbMagnetItemSchema),
  block('spell_xray', SpellXrayItemSchema),
  block('prompt_radar', PromptRadarItemSchema),
  block('preposition_bridge', PrepositionBridgeItemSchema),
  block('minimal_pair_duel', MinimalPairDuelItemSchema),
  block('logic_linker_towers', LogicLinkerItemSchema),
  block('marketplace_boss', MarketplaceBossItemSchema),
]);
export type GameBlock = z.infer<typeof GameBlockSchema>;
export type GameItemOf<G extends GameId> = Extract<GameBlock, { gameId: G }>['items'][number];
export type FossilHunterItem = GameItemOf<'fossil_hunter'>;
export type VerbMagnetItem = GameItemOf<'verb_magnet'>;
export type SpellXrayItem = GameItemOf<'spell_xray'>;
export type PromptRadarItem = GameItemOf<'prompt_radar'>;
export type PrepositionBridgeItem = GameItemOf<'preposition_bridge'>;
export type MinimalPairDuelItem = GameItemOf<'minimal_pair_duel'>;
export type LogicLinkerItem = GameItemOf<'logic_linker_towers'>;
export type MarketplaceBossItem = GameItemOf<'marketplace_boss'>;

// ---------------------------------------------------------------------------
// Checkpoints & exams
// ---------------------------------------------------------------------------

export const CheckpointSchema = z.object({
  title: text,
  passScore: z.number().int().min(50).max(100),
  questions: z.array(QuizQuestionSchema).min(8).max(20),
});

export const ExamSchema = z.object({
  title: text,
  cefrTarget: z.enum(['A2+', 'B1', 'B1+']),
  passScore: z.number().int().min(50).max(100),
  reading: z.object({
    title: text,
    text: text, // 180–450 words, included in the Jaccard diversity check
    questions: z.array(QuizQuestionSchema).min(5),
  }),
  grammar: z.array(QuizQuestionSchema).min(10),
  spelling: z
    .array(
      z
        .object({ id, word: text, context: text, ipa: z.string().regex(/^\/.+\/$/) })
        .refine((s) => s.context.includes('___'), { message: 'spelling context needs ___' }),
    )
    .min(5),
  writing: z.object({ prompt: text, minWords: z.number().int().min(40).max(400), rubric: z.array(text).min(3) }),
  speaking: z.object({ prompt: text, intent: IntentSchema, seconds: z.number().int().min(60).max(240) }),
});
export type Exam = z.infer<typeof ExamSchema>;

// ---------------------------------------------------------------------------
// Day & week
// ---------------------------------------------------------------------------

export const DaySchema = z.object({
  day: z.number().int().min(1).max(90),
  week: z.number().int().min(1).max(12),
  /** 1–5 core, 6 arena, 7 boss, 8 consolidation (milestone weeks), 9 milestone exam. */
  dayOfWeek: z.number().int().min(1).max(9),
  phase: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  kind: z.enum(DAY_KINDS),
  title: text,
  summary: text,
  objectives: z.array(text).min(2).max(5),
  estimatedMinutes: z.number().int().min(20).max(75),
  contrastiveLensIds: z.array(z.string()).min(1).max(8),
  warmup: z.object({ title: text, items: z.array(WarmupItemSchema).min(3).max(8) }),
  /** Required on core days. */
  reading: ReadingSchema.optional(),
  /** Required on core days. */
  lab: LabSchema.optional(),
  games: z.array(GameBlockSchema).min(1).max(4),
  output: OutputSchema,
  review: z.object({ focusLensIds: z.array(z.string()).min(1), note: text }),
  /** Arena days (dayOfWeek 6). */
  miniProject: z.object({ title: text, brief: text, steps: z.array(text).min(3).max(6) }).optional(),
  /** Boss days (dayOfWeek 7). */
  checkpoint: CheckpointSchema.optional(),
  /** Milestone exam days (30, 60, 90). */
  exam: ExamSchema.optional(),
});
export type Day = z.infer<typeof DaySchema>;

export const WeekFileSchema = z.object({
  week: z.number().int().min(1).max(12),
  phase: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  theme: text,
  grammarFocus: text,
  pronunciationFocus: text,
  outputDeliverable: text,
  featuredGame: GameIdSchema,
  days: z.array(DaySchema).min(7).max(9),
});
export type WeekFile = z.infer<typeof WeekFileSchema>;

export interface Curriculum {
  weeks: WeekFile[];
  days: Day[]; // sorted 1..90
  lenses: Lens[];
  lensById: Map<string, Lens>;
  dayByNumber: Map<number, Day>;
}
