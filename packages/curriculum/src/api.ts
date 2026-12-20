/**
 * FluentForge HTTP/WebSocket API contract (BFF ⇄ web). Browser-safe.
 *
 * Conventions
 *  - All routes are under /api, JSON in/out unless noted. Only GET and POST exist.
 *  - Every POST must send header `X-CSRF-Token: <csrfToken from /api/auth/bootstrap>`.
 *  - Auth = HttpOnly SameSite=Strict cookie `ff_session` (set by bootstrap/unlock).
 *  - Errors: `{ error: string, code?: string }` with an appropriate HTTP status.
 */
import { z } from 'zod';
import { GameIdSchema, IntentSchema, type Day, type GameBlock, type GameId, type Intent, type Lens } from './schemas';

// Keep Zod strictly CSP-safe (no `new Function` JIT probe under strict `script-src 'self'`).
z.config({ jitless: true });

export const CSRF_HEADER = 'x-csrf-token';
export const SESSION_COOKIE = 'ff_session';
export const DEFAULT_AI_DAILY_BUDGET = 250;
export const LIVE_DAILY_SECONDS_CAP = 240;

// ---------------------------------------------------------------------------
// Profile & auth
// ---------------------------------------------------------------------------

export type VocabEmphasis = 'career' | 'everyday' | 'balanced';
export type Track = 'flagship' | 'custom';

export interface ProfileDTO {
  id: string;
  displayName: string;
  city: string;
  jobTitle: string;
  interests: string[];
  track: Track;
  onboarded: boolean;
  hasPassphrase: boolean;
  diagnosticCompleted: boolean;
  vocabEmphasis: VocabEmphasis;
  /** 12 multipliers (0.5–2.0) used to weight review/practice per week. */
  weekWeights: number[];
  /** ISO date (YYYY-MM-DD) of Day 1. */
  startDate: string;
  /** Exact bookmark where this learner last paused (persisted in local SQLite). */
  lastDay: number;
  lastStep: StepKey;
  createdAt: string;
}

export interface ProfileSummary {
  id: string;
  displayName: string;
  city: string;
  jobTitle: string;
  track: Track;
  hasPassphrase: boolean;
  lastDay: number;
  lastStep: StepKey;
  completedDays: number;
  totalXp: number;
  createdAt: string;
  /** Most recently saved coursebook lesson (Day 1+), used for the "Who's learning today?" resume line. */
  lesson?: LessonSummary | null;
}

export interface ProfileListResponse {
  profiles: ProfileSummary[];
}

export const ProfileSelectSchema = z.object({
  profileId: z.string().min(1).max(64),
  passphrase: z.string().max(256).optional(),
});
export type ProfileSelectRequest = z.infer<typeof ProfileSelectSchema>;

export interface BootstrapResponse {
  csrfToken: string;
  locked: boolean;
  profile: ProfileDTO | null;
}

export const UnlockRequestSchema = z.object({ passphrase: z.string().min(1).max(256) });
export type UnlockRequest = z.infer<typeof UnlockRequestSchema>;
export type UnlockResponse = BootstrapResponse;

/** POST /api/profile — onboarding + later edits. Flagship track pre-seeds the 15 Appendix A fossils. */
export const ProfileUpdateSchema = z.object({
  displayName: z.string().trim().min(1).max(60),
  city: z.string().trim().max(80).default(''),
  jobTitle: z.string().trim().max(80).default(''),
  interests: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  track: z.enum(['flagship', 'custom']).default('flagship'),
  /** Optional passphrase (scrypt-hashed). Empty string removes it. */
  passphrase: z.string().max(256).optional(),
  completeOnboarding: z.boolean().optional(),
});
export type ProfileUpdate = z.input<typeof ProfileUpdateSchema>;

// ---------------------------------------------------------------------------
// Curriculum
// ---------------------------------------------------------------------------

export interface DaySummary {
  day: number;
  week: number;
  dayOfWeek: number;
  kind: Day['kind'];
  title: string;
  gameIds: GameId[];
  estimatedMinutes: number;
}

export interface WeekSummary {
  week: number;
  phase: 1 | 2 | 3;
  theme: string;
  grammarFocus: string;
  pronunciationFocus: string;
  outputDeliverable: string;
  featuredGame: GameId;
  /** From the profile's diagnostic plan (1 = neutral). */
  weight: number;
  days: DaySummary[];
}

/** GET /api/curriculum/overview */
export interface CurriculumOverviewResponse {
  weeks: WeekSummary[];
}

/** GET /api/curriculum/day/:day — the day plus every lens it references (resolved). */
export interface DayResponse {
  day: Day;
  lenses: Lens[];
}

/** GET /api/curriculum/lenses */
export interface LensesResponse {
  lenses: Lens[];
}

/** GET /api/games/:gameId/items?upToDay=N — arcade free-play pool (all days ≤ N, default 90). */
export interface GameItemsResponse<G extends GameId = GameId> {
  gameId: G;
  items: Extract<GameBlock, { gameId: G }>['items'];
  sourceDays: number[];
}

// ---------------------------------------------------------------------------
// Progress, attempts & Error Vault (FSRS)
// ---------------------------------------------------------------------------

export const STEP_KEYS = ['warmup', 'reading', 'lab', 'game', 'output', 'review', 'arena', 'boss', 'consolidation', 'exam'] as const;
export type StepKey = (typeof STEP_KEYS)[number];

export interface StepState {
  completed: boolean;
  score?: number; // 0–100
  at: string; // ISO
}

export interface DayProgressDTO {
  day: number;
  steps: Partial<Record<StepKey, StepState>>;
  completed: boolean;
  xp: number;
  updatedAt: string;
}

/** GET /api/progress */
export interface ProgressResponse {
  days: DayProgressDTO[];
  totalXp: number;
  streakDays: number;
  /** First day not yet completed (1..90). */
  currentDay: number;
  /** Last visited day & step bookmark saved in SQLite for instant resume. */
  lastDay: number;
  lastStep: StepKey;
}

export const ProgressPositionSchema = z.object({
  day: z.number().int().min(1).max(90),
  step: z.enum(STEP_KEYS),
});
export type ProgressPositionRequest = z.infer<typeof ProgressPositionSchema>;

export const ProgressStepSchema = z.object({
  day: z.number().int().min(1).max(90),
  step: z.enum(STEP_KEYS),
  score: z.number().min(0).max(100).optional(),
});
export type ProgressStepRequest = z.infer<typeof ProgressStepSchema>;
/** POST /api/progress/step → DayProgressDTO */

export const MistakeSchema = z.object({
  wrong: z.string().trim().min(1).max(200),
  right: z.string().trim().min(1).max(200),
  note: z.string().max(300).optional(),
  lensId: z.string().max(80).optional(),
});
export type Mistake = z.infer<typeof MistakeSchema>;

export const AttemptSchema = z.object({
  source: z.enum(['game', 'warmup', 'lab', 'reading', 'writing', 'speaking', 'checkpoint', 'exam', 'diagnostic', 'studio']),
  gameId: GameIdSchema.optional(),
  day: z.number().int().min(1).max(90).optional(),
  correct: z.number().int().min(0).max(1000),
  total: z.number().int().min(0).max(1000),
  score: z.number().int().min(0).max(1_000_000).optional(),
  durationMs: z.number().int().min(0).max(3_600_000).optional(),
  /** Mistakes are auto-captured into the Error Vault as new FSRS cards (deduplicated). */
  mistakes: z.array(MistakeSchema).max(50).default([]),
});
export type AttemptRequest = z.input<typeof AttemptSchema>;
export interface AttemptResponse {
  id: string;
  capturedCards: number;
}

export type CardSource = 'seed' | 'diagnostic' | 'game' | 'studio' | 'writing' | 'speaking' | 'reading' | 'manual';
export type CardState = 'New' | 'Learning' | 'Review' | 'Relearning';
export type Rating = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy (ts-fsrs Rating)

export interface VaultCardDTO {
  id: string;
  front: string; // the fossil, e.g. "menager"
  back: string; // the repair, e.g. "manager"
  note: string;
  source: CardSource;
  lensId?: string;
  due: string; // ISO
  state: CardState;
  reps: number;
  lapses: number;
  stability: number;
  difficulty: number;
  lastReview?: string;
  /** Human-readable next intervals per rating, e.g. { 1: "10m", 2: "1d", 3: "3d", 4: "8d" }. */
  previews: Record<Rating, string>;
}

/** GET /api/vault */
export interface VaultResponse {
  cards: VaultCardDTO[];
  dueCount: number;
  targetRetention: number; // 0.9
}

export const VaultReviewSchema = z.object({
  cardId: z.string().min(1).max(64),
  rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
});
export type VaultReviewRequest = z.infer<typeof VaultReviewSchema>;
/** POST /api/vault/review → { card: VaultCardDTO } */

export const VaultCaptureSchema = MistakeSchema.extend({
  source: z.enum(['game', 'studio', 'writing', 'speaking', 'reading', 'manual']).default('manual'),
});
export type VaultCaptureRequest = z.input<typeof VaultCaptureSchema>;
/** POST /api/vault/capture → { card: VaultCardDTO, created: boolean } */

export const VaultDeleteSchema = z.object({
  cardId: z.string().min(1).max(64).optional(),
  clearAll: z.boolean().optional(),
});
export type VaultDeleteRequest = z.infer<typeof VaultDeleteSchema>;
/** POST /api/vault/delete → { deleted: number } */

// ---------------------------------------------------------------------------
// LocalDeterministicCoach report (shared by server + web preflight)
// ---------------------------------------------------------------------------

export const ISSUE_CATEGORIES = [
  'empty',
  'spelling',
  'capitalization',
  'capslock',
  'article',
  'preposition',
  'verb_pattern',
  'pronoun',
  'tense',
  'timeframe',
  'idiom',
  'politeness',
  'perspective',
  'modal',
  'expansion',
] as const;
export type IssueCategory = (typeof ISSUE_CATEGORIES)[number];

export interface CoachIssue {
  category: IssueCategory;
  /** The exact text span flagged ("" for empty/expansion issues). */
  original: string;
  /** The suggested repair. */
  suggestion: string;
  /** Short A2-clear English explanation. */
  message: string;
  /** Character offsets in the original text, when the issue maps to a span. */
  start?: number;
  end?: number;
  /** Matching seeded fossil, e.g. "F01" (see fossils.ts). */
  fossilId?: string;
  lensId?: string;
}

export interface IdeaSparkCue {
  icon: string; // key of a built-in SVG icon, e.g. "morning", "office", "evening"
  label: string; // e.g. "Morning"
  starter: string; // sentence starter, e.g. "In the morning, I usually…"
}

export interface CoachReport {
  text: string;
  intent: Intent | null;
  skipped: boolean;
  issues: CoachIssue[];
  /** Text with every deterministic fix applied. */
  corrected: string;
  /** Present when the response is empty/skipped or freezes (Anti-Skip Idea Spark). */
  ideaSpark?: { intent: Intent; cues: [IdeaSparkCue, IdeaSparkCue, IdeaSparkCue] };
  /** Present when the answer is too short (fewer than 3 sentences / ~25 words). */
  expansionCue?: { framework: 'PREP'; steps: [string, string, string, string] };
  wordCount: number;
  sentenceCount: number;
  /** 0–100 heuristic quality score. */
  score: number;
}

export const CoachAnalyzeSchema = z.object({
  text: z.string().max(5000),
  intent: IntentSchema.nullable().optional(),
  prompt: z.string().max(500).optional(),
});
export type CoachAnalyzeRequest = z.infer<typeof CoachAnalyzeSchema>;
/** POST /api/coach/analyze → CoachReport (always local, no AI quota). */

// ---------------------------------------------------------------------------
// AI evaluation (free-tier cascade with offline fallback)
// ---------------------------------------------------------------------------

export const AiEvaluateSchema = z.object({
  kind: z.enum(['writing', 'speaking']),
  prompt: z.string().min(1).max(500),
  intent: IntentSchema.nullable().optional(),
  text: z.string().max(5000),
  day: z.number().int().min(1).max(90).optional(),
});
export type AiEvaluateRequest = z.infer<typeof AiEvaluateSchema>;

export interface Correction {
  original: string;
  corrected: string;
  explanation: string;
  category: IssueCategory | 'grammar' | 'vocabulary' | 'style';
}

export interface EvaluationResult {
  source: 'ai' | 'local';
  model?: string;
  /** Why the local coach was used (no key, 429 cascade exhausted, budget reached, error). */
  offlineReason?: 'no_api_key' | 'rate_limited' | 'budget_exhausted' | 'ai_error';
  score: number; // 0–100
  rubric: { task: number; grammar: number; vocabulary: number; mechanics: number; fluency?: number }; // each 0–5
  summary: string;
  corrections: Correction[];
  improvedVersion: string;
  coach: CoachReport;
}
/** POST /api/ai/evaluate → EvaluationResult */

/**
 * POST /api/audio/evaluate?expected=<text>&intent=<intent>
 * Raw body (max 4 MB), Content-Type audio/webm | audio/wav | audio/ogg; magic bytes are verified.
 */
export interface AudioEvaluationResult {
  source: 'ai' | 'local';
  model?: string;
  offlineReason?: EvaluationResult['offlineReason'];
  /** Verbatim transcript (fillers preserved) when AI is available. */
  transcript?: string;
  fillerCount?: number;
  scores: { clarity: number; pace: number; pronunciation: number }; // 0–5
  feedback: string;
  tips: string[];
}

/**
 * POST /api/audio/transcribe?lessonId=<day-1|day-2|day-3|day-4|day-5|day-6|day-7>
 * Raw body (max 4 MB), Content-Type audio/webm | audio/wav | audio/ogg; magic bytes are verified.
 */
export interface AudioTranscribeResponse {
  source: 'ai' | 'local';
  model?: string;
  offlineReason?: EvaluationResult['offlineReason'];
  transcript: string;
}

export const TtsRequestSchema = z.object({ text: z.string().trim().min(1).max(600) });
/** POST /api/tts → audio/wav bytes (200) or 204 No Content when offline (use speechSynthesis). */

// ---------------------------------------------------------------------------
// Coursebook lesson autosave (REQ-03): every answer and draft is saved to SQLite
// ---------------------------------------------------------------------------

export const LESSON_IDS = [
  'day-1',
  'day-2',
  'day-3',
  'day-4',
  'day-5',
  'day-6',
  'day-7',
  'day-8',
  'day-9',
  'day-10',
  'day-11',
  'day-12',
  'day-13',
  'day-14',
  'day-15',
  'day-16',
  'day-17',
  'day-18',
  'day-19',
  'day-20',
  'day-21',
  'day-22',
  'day-23',
  'day-24',
  'day-25',
  'day-26',
  'day-27',
  'day-28',
  'day-29',
  'day-30',
  'day-31',
  'day-32',
  'day-33',
  'day-34',
  'day-35',
  'day-36',
  'day-37',
  'day-38',
  'day-39',
  'day-40',
  'day-41',
  'day-42',
  'day-43',
  'day-44',
  'day-45',
  'day-46',
  'day-47',
  'day-48',
  'day-49',
  'day-50',
  'day-51',
  'day-52',
  'day-53',
  'day-54',
  'day-55',
  'day-56',
  'day-57',
  'day-58',
  'day-59',
  'day-60',
  'day-61',
  'day-62',
  'day-63',
  'day-64',
  'day-65',
  'day-66',
  'day-67',
  'day-68',
  'day-69',
  'day-70',
] as const;
export type LessonId = (typeof LESSON_IDS)[number];
export const LESSON_SECTION_COUNT = 5;
export const MAX_LESSON_STATE_CHARS = 64_000;

export const LessonStateSaveSchema = z
  .object({
    lessonId: z.enum(LESSON_IDS),
    currentSection: z.number().int().min(1).max(LESSON_SECTION_COUNT),
    sectionsDone: z.array(z.number().int().min(1).max(LESSON_SECTION_COUNT)).max(LESSON_SECTION_COUNT),
    state: z.record(z.string(), z.unknown()),
  })
  .refine((v) => JSON.stringify(v.state).length <= MAX_LESSON_STATE_CHARS, {
    message: 'Lesson state is too large.',
    path: ['state'],
  });
export type LessonStateSave = z.infer<typeof LessonStateSaveSchema>;

/** GET /api/lesson-state/:lessonId and POST /api/lesson-state → LessonStateResponse */
export interface LessonStateResponse {
  lessonId: LessonId;
  currentSection: number;
  sectionsDone: number[];
  /** null when the learner has not started this lesson yet. */
  state: Record<string, unknown> | null;
  updatedAt: string | null;
}

/** GET /api/lesson-states → all saved lessons for the active learner */
export interface LessonStatesListResponse {
  lessons: LessonStateResponse[];
}

export interface LessonSummary {
  lessonId: LessonId;
  currentSection: number;
  sectionsDone: number;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Daily Recap — real missed exercises collected per learner, cleared on mastery
// ---------------------------------------------------------------------------

export const RECAP_EXERCISE_KINDS = [
  'match',
  'tf',
  'mc',
  'notice',
  'pick',
  'rw',
  'vf',
  'q',
  'e2',
  'order',
  'interview',
  'quiz',
] as const;
export type RecapExerciseKind = (typeof RECAP_EXERCISE_KINDS)[number];

export const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const RecapInterviewPayloadSchema = z.object({
  original: z.string().trim().min(1).max(240),
  natural: z.string().trim().min(1).max(240),
  reason: z.string().trim().min(1).max(300),
});
export type RecapInterviewPayload = z.infer<typeof RecapInterviewPayloadSchema>;

export const RecapRecordSchema = z.object({
  lessonId: z.enum(LESSON_IDS),
  kind: z.enum(RECAP_EXERCISE_KINDS),
  refId: z.string().trim().min(1).max(120),
  lastWrong: z.string().trim().max(240).default(''),
  payload: RecapInterviewPayloadSchema.nullable().optional(),
  /** Learner's local calendar date (YYYY-MM-DD). Defaults to server date when omitted. */
  date: z.string().regex(ISO_DATE_RE).optional(),
});
export type RecapRecordRequest = z.input<typeof RecapRecordSchema>;

export const RecapResolveSchema = z.object({
  itemKey: z.string().trim().min(1).max(180),
});
export type RecapResolveRequest = z.infer<typeof RecapResolveSchema>;

export const RecapPromptSeenSchema = z.object({
  date: z.string().regex(ISO_DATE_RE),
});
export type RecapPromptSeenRequest = z.infer<typeof RecapPromptSeenSchema>;

export interface RecapItemDTO {
  id: string;
  itemKey: string;
  lessonId: LessonId;
  kind: RecapExerciseKind;
  refId: string;
  payload: RecapInterviewPayload | null;
  lastWrong: string;
  missedDate: string;
  missCount: number;
  updatedAt: string;
}

export interface RecapListResponse {
  items: RecapItemDTO[];
  /** Items missed on an earlier calendar day (missedDate < today) — ready for today's Daily Recap. */
  dueCount: number;
  /** Total active unresolved recap items (earlier days + today). */
  totalCount: number;
  /** True only when dueCount > 0 AND the learner has not been suggested yet today. */
  shouldSuggestToday: boolean;
  lastPromptDate: string | null;
}

export interface RecapRecordResponse {
  recorded: boolean;
  item: RecapItemDTO | null;
}

export interface RecapResolveResponse {
  resolved: boolean;
  remaining: number;
}

export interface RecapPromptSeenResponse {
  ok: true;
  lastPromptDate: string;
}

// ---------------------------------------------------------------------------
// Weekly Checkpoint Quizzes (triggered after every 7-day cycle)
// ---------------------------------------------------------------------------

export const QUIZ_IDS = [
  'week-1',
  'week-2',
  'week-3',
  'week-4',
  'week-5',
  'week-6',
  'week-7',
  'week-8',
  'week-9',
  'week-10',
  'final-exam',
] as const;
export type QuizId = (typeof QUIZ_IDS)[number];
export const QUIZ_PART_COUNT = 4;
export const QUIZ_PASS_PCT = 70;
export const QUIZ_MASTERY_PCT = 85;
export const MAX_QUIZ_STATE_CHARS = 64_000;
export const MAX_QUIZ_ATTEMPTS_STORED = 20;

export type QuizStatus = 'not_started' | 'in_progress' | 'submitted';

export const QuizDayBreakdownSchema = z.object({
  day: z.number().int().min(1).max(90),
  correct: z.number().int().min(0).max(100),
  total: z.number().int().min(0).max(100),
});
export type QuizDayBreakdown = z.infer<typeof QuizDayBreakdownSchema>;

export const QuizAttemptRecordSchema = z.object({
  attemptNumber: z.number().int().min(1).max(10_000),
  submittedAt: z.string(),
  score: z.number().int().min(0).max(200),
  total: z.number().int().min(1).max(200),
  pct: z.number().int().min(0).max(100),
  passed: z.boolean(),
  perDay: z.array(QuizDayBreakdownSchema).max(90),
  wrongIds: z.array(z.string().min(1).max(40)).max(200),
});
export type QuizAttemptRecord = z.infer<typeof QuizAttemptRecordSchema>;

export const QuizAnswersSchema = z
  .record(z.string().min(1).max(40), z.string().max(400))
  .refine((v) => JSON.stringify(v).length <= MAX_QUIZ_STATE_CHARS, {
    message: 'Quiz answers payload is too large.',
  });

export const QuizStateSaveSchema = z.object({
  quizId: z.enum(QUIZ_IDS),
  currentPart: z.number().int().min(1).max(QUIZ_PART_COUNT),
  answers: QuizAnswersSchema,
});
export type QuizStateSave = z.infer<typeof QuizStateSaveSchema>;

export const QuizMissedRecapItemSchema = z.object({
  questionId: z.string().trim().min(1).max(40),
  lessonId: z.enum(LESSON_IDS),
  lastWrong: z.string().trim().max(240).default(''),
});
export type QuizMissedRecapItem = z.input<typeof QuizMissedRecapItemSchema>;

export const QuizCorrectRecapItemSchema = z.object({
  questionId: z.string().trim().min(1).max(40),
  lessonId: z.enum(LESSON_IDS),
});
export type QuizCorrectRecapItem = z.infer<typeof QuizCorrectRecapItemSchema>;

export const QuizSubmitSchema = z
  .object({
    quizId: z.enum(QUIZ_IDS),
    answers: QuizAnswersSchema,
    score: z.number().int().min(0).max(200),
    total: z.number().int().min(1).max(200),
    perDay: z.array(QuizDayBreakdownSchema).max(90).default([]),
    missedItems: z.array(QuizMissedRecapItemSchema).max(200).default([]),
    correctItems: z.array(QuizCorrectRecapItemSchema).max(200).default([]),
    /** Learner's local calendar date (YYYY-MM-DD) for Daily Recap scheduling. */
    date: z.string().regex(ISO_DATE_RE).optional(),
  })
  .refine((v) => v.score <= v.total, {
    message: 'Score cannot exceed total.',
    path: ['score'],
  });
export type QuizSubmitRequest = z.input<typeof QuizSubmitSchema>;

export const QuizRetakeSchema = z.object({
  quizId: z.enum(QUIZ_IDS),
});
export type QuizRetakeRequest = z.infer<typeof QuizRetakeSchema>;

export interface QuizStateResponse {
  quizId: QuizId;
  status: QuizStatus;
  currentPart: number;
  answers: Record<string, string>;
  attempts: QuizAttemptRecord[];
  bestScore: number | null;
  bestPct: number | null;
  passed: boolean;
  updatedAt: string | null;
}

export interface QuizStatesListResponse {
  quizzes: QuizStateResponse[];
}

export interface QuizSubmitResponse {
  quiz: QuizStateResponse;
  recapAdded: number;
  recapResolved: number;
}

// ---------------------------------------------------------------------------
// Interactive AI Tutor Chat (A2/A2+ conversation practice)
// ---------------------------------------------------------------------------

export const AiChatMessageSchema = z.object({
  role: z.enum(['user', 'tutor']),
  text: z.string().trim().min(1).max(1200),
});
export type AiChatMessage = z.infer<typeof AiChatMessageSchema>;

export const AiChatRequestSchema = z.object({
  scenario: z.string().trim().min(1).max(120),
  scenarioPrompt: z.string().trim().min(1).max(400),
  message: z.string().trim().min(1).max(1200),
  history: z.array(AiChatMessageSchema).max(20).default([]),
});
export type AiChatRequest = z.input<typeof AiChatRequestSchema>;

export interface AiChatCorrection {
  original: string;
  corrected: string;
  tip: string;
}

export interface AiChatResponse {
  source: 'ai' | 'local';
  model?: string;
  offlineReason?: EvaluationResult['offlineReason'];
  reply: string;
  followUpQuestion: string;
  correction: AiChatCorrection | null;
  suggestedReplies: string[];
}
/** POST /api/ai/chat → AiChatResponse */

// ---------------------------------------------------------------------------
// Section 5: Goal-Driven Spoken AI Coach Interview (per lesson)
// ---------------------------------------------------------------------------

export const LessonInterviewTurnSchema = z.object({
  role: z.enum(['coach', 'learner']),
  text: z.string().trim().min(1).max(1500),
});
export type LessonInterviewTurn = z.infer<typeof LessonInterviewTurnSchema>;

export const LessonInterviewRequestSchema = z.object({
  lessonId: z.enum(LESSON_IDS),
  history: z.array(LessonInterviewTurnSchema).max(20).default([]),
  learnerReply: z.string().trim().min(1).max(1500),
});
export type LessonInterviewRequest = z.input<typeof LessonInterviewRequestSchema>;

export interface LessonInterviewCorrection {
  original: string;
  natural: string;
  reason: string;
}

export interface LessonInterviewMetrics {
  turnsCompleted: number;
  turnsTarget: number;
  maxTurns: number;
  grammarUsed: string[];
  grammarTarget: number;
  grammarExtraRequired: boolean;
  grammarExtraMet: boolean;
  grammarMet: boolean;
  vocabUsed: string[];
  vocabTarget: number;
  vocabMet: boolean;
  goalSatisfied: boolean;
}

export interface LessonInterviewResponse {
  source: 'ai' | 'local';
  model?: string;
  offlineReason?: EvaluationResult['offlineReason'];
  coachReply: string;
  corrections: LessonInterviewCorrection[];
  suggestion: string | null;
  metrics: LessonInterviewMetrics;
  completed: boolean;
  closingNote: string | null;
}
/** POST /api/ai/lesson-interview → LessonInterviewResponse */

// ---------------------------------------------------------------------------
// Diagnostic (Day 0)
// ---------------------------------------------------------------------------

export interface TrackPlan {
  weekWeights: number[]; // 12 values
  vocabEmphasis: VocabEmphasis;
  /** Skill areas ordered from weakest to strongest. */
  focusOrder: IssueCategory[];
  /** Week numbers recommended for extra practice, weakest first. */
  priorityWeeks: number[];
}

export const DiagnosticSubmitSchema = z.object({
  answers: z
    .array(z.object({ id: z.string().regex(/^Q([1-9]|10)$/), text: z.string().max(2000) }))
    .min(1)
    .max(10),
  useAi: z.boolean().default(false),
});
export type DiagnosticSubmitRequest = z.input<typeof DiagnosticSubmitSchema>;

export interface DiagnosticResult {
  reports: { id: string; report: CoachReport }[];
  plan: TrackPlan;
  seededCards: number;
  aiUsed: boolean;
}
/** GET /api/diagnostic → { prompts: DiagnosticPrompt[] }  ·  POST /api/diagnostic → DiagnosticResult */

// ---------------------------------------------------------------------------
// Settings, quota, backup
// ---------------------------------------------------------------------------

export interface SettingsResponse {
  hasApiKey: boolean;
  /** e.g. "AIza••••8fQ" — the raw key never leaves the server. */
  maskedKey: string | null;
  aiMode: 'online' | 'offline';
  /** True when a stored key could not be decrypted (secret rotated) — "Please re-enter API key". */
  keyNeedsReentry: boolean;
  keySource: 'env' | 'stored' | 'none';
}

export const ApiKeySchema = z.object({
  apiKey: z
    .string()
    .transform((raw) => {
      let s = raw.trim();
      // Strip accidental `.env` prefixes or surrounding quotes if pasted from a snippet
      s = s.replace(/^(?:export\s+)?(?:GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*/i, '').trim();
      if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
        s = s.slice(1, -1).trim();
      }
      return s;
    })
    .pipe(z.string().min(16).max(512).regex(/^[\x21-\x7E]+$/)),
});
/** POST /api/settings/api-key → SettingsResponse · POST /api/settings/api-key/delete → SettingsResponse */

export interface ApiKeyTestResponse {
  ok: boolean;
  model?: string;
  latencyMs?: number;
  reply?: string;
  message: string;
}
/** POST /api/settings/api-key/test → ApiKeyTestResponse */

export interface QuotaResponse {
  date: string;
  used: number;
  budget: number;
  lastModel: string | null;
  aiMode: 'online' | 'offline';
  liveSecondsUsed: number;
  liveSecondsCap: number;
}

export const BACKUP_FORMAT = 'fluentforge-backup';
export const BackupFileSchema = z.object({
  format: z.literal(BACKUP_FORMAT),
  version: z.literal(1),
  exportedAt: z.string(),
  profile: z.object({
    displayName: z.string().max(60),
    city: z.string().max(80),
    jobTitle: z.string().max(80),
    interests: z.array(z.string().max(40)).max(20),
    track: z.enum(['flagship', 'custom']),
    onboarded: z.boolean(),
    diagnosticCompleted: z.boolean(),
    vocabEmphasis: z.enum(['career', 'everyday', 'balanced']),
    weekWeights: z.array(z.number().min(0).max(5)).length(12),
    startDate: z.string().max(10),
  }),
  dayProgress: z
    .array(
      z.object({
        day: z.number().int().min(1).max(90),
        steps: z.record(z.string(), z.object({ completed: z.boolean(), score: z.number().optional(), at: z.string() })),
        completed: z.boolean(),
        xp: z.number().int().min(0),
        updatedAt: z.string(),
      }),
    )
    .max(90),
  fsrsCards: z
    .array(
      z.object({
        front: z.string().max(200),
        back: z.string().max(200),
        note: z.string().max(300),
        source: z.string().max(20),
        lensId: z.string().max(80).optional(),
        /** Serialized ts-fsrs card fields. */
        fsrs: z.object({
          due: z.string(),
          stability: z.number(),
          difficulty: z.number(),
          elapsed_days: z.number().optional(),
          scheduled_days: z.number(),
          learning_steps: z.number().optional(),
          reps: z.number().int(),
          lapses: z.number().int(),
          state: z.number().int().min(0).max(3),
          last_review: z.string().optional(),
        }),
      }),
    )
    .max(5000),
  attemptLogs: z
    .array(
      z.object({
        source: z.string().max(20),
        gameId: z.string().max(40).optional(),
        day: z.number().int().optional(),
        correct: z.number().int(),
        total: z.number().int(),
        score: z.number().int().optional(),
        createdAt: z.string(),
      }),
    )
    .max(20000),
  lessonStates: z
    .array(
      z.object({
        lessonId: z.enum(LESSON_IDS),
        currentSection: z.number().int().min(1).max(LESSON_SECTION_COUNT),
        sectionsDone: z.array(z.number().int().min(1).max(LESSON_SECTION_COUNT)).max(LESSON_SECTION_COUNT),
        state: z.record(z.string(), z.unknown()),
        updatedAt: z.string(),
      }),
    )
    .max(90)
    .optional(),
  recapItems: z
    .array(
      z.object({
        itemKey: z.string().min(1).max(180),
        lessonId: z.enum(LESSON_IDS),
        kind: z.enum(RECAP_EXERCISE_KINDS),
        refId: z.string().min(1).max(120),
        payload: RecapInterviewPayloadSchema.nullable().optional(),
        lastWrong: z.string().max(240).default(''),
        missedDate: z.string().regex(ISO_DATE_RE),
        missCount: z.number().int().min(1).max(1000).default(1),
        updatedAt: z.string(),
      }),
    )
    .max(2000)
    .optional(),
  quizStates: z
    .array(
      z.object({
        quizId: z.enum(QUIZ_IDS),
        status: z.enum(['in_progress', 'submitted']),
        currentPart: z.number().int().min(1).max(QUIZ_PART_COUNT),
        answers: QuizAnswersSchema,
        attempts: z.array(QuizAttemptRecordSchema).max(MAX_QUIZ_ATTEMPTS_STORED),
        bestScore: z.number().int().min(0).max(200).nullable(),
        bestPct: z.number().int().min(0).max(100).nullable(),
        passed: z.boolean(),
        updatedAt: z.string(),
      }),
    )
    .max(20)
    .optional(),
});
export type BackupFile = z.infer<typeof BackupFileSchema>;
/** GET /api/backup/export → BackupFile (never contains api_keys or sessions). POST /api/backup/import (≤2 MB) → { imported: { days, cards, attempts } } */

export interface HealthResponse {
  ok: true;
  version: string;
  aiMode: 'online' | 'offline';
}

// ---------------------------------------------------------------------------
// Live standup WebSocket (/ws/live-standup)
// ---------------------------------------------------------------------------
// Client → server: binary frames = 16 kHz mono PCM16 LE chunks; text frames = LiveClientMessage JSON.
// Server → client: binary frames = 24 kHz mono PCM16 LE audio; text frames = LiveServerMessage JSON.

export type LiveClientMessage = { type: 'start'; topic?: string } | { type: 'stop' };

export type LiveServerMessage =
  | { type: 'ready'; model: string; secondsRemaining: number }
  | { type: 'transcript'; role: 'user' | 'model'; text: string }
  | { type: 'time'; secondsUsed: number; secondsCap: number }
  | { type: 'turn_complete' }
  | { type: 'session_limit_reached' }
  | { type: 'error'; message: string; offline?: boolean };

export type { Intent };
