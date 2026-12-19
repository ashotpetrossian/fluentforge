/**
 * Strictly parameterized SQLite repository layer (zero string concatenation in SQL).
 * Every mutating/reading query for user-owned resources filters explicitly by `profile_id`.
 */
import { randomUUID } from 'node:crypto';
import {
  MAX_QUIZ_ATTEMPTS_STORED,
  QUIZ_PASS_PCT,
  STEP_KEYS,
  type CardSource,
  type DayProgressDTO,
  type LessonId,
  type ProfileDTO,
  type QuizAttemptRecord,
  type QuizDayBreakdown,
  type QuizId,
  type RecapExerciseKind,
  type RecapInterviewPayload,
  type StepKey,
  type StepState,
  type Track,
  type VocabEmphasis,
} from '@fluentforge/curriculum';
import { runInTransaction, type SqliteDatabase } from './sqlite';

export interface ProfileRow {
  id: string;
  displayName: string;
  city: string;
  jobTitle: string;
  interests: string[];
  track: Track;
  onboarded: boolean;
  passphraseHash: string | null;
  diagnosticCompleted: boolean;
  vocabEmphasis: VocabEmphasis;
  weekWeights: number[];
  startDate: string;
  lastDay: number;
  lastStep: StepKey;
  lastRecapPromptDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecapItemRow {
  id: string;
  profileId: string;
  itemKey: string;
  lessonId: LessonId;
  kind: RecapExerciseKind;
  refId: string;
  payload: RecapInterviewPayload | null;
  lastWrong: string;
  missedDate: string;
  missCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface QuizStateRow {
  profileId: string;
  quizId: QuizId;
  status: 'in_progress' | 'submitted';
  currentPart: number;
  answers: Record<string, string>;
  attempts: QuizAttemptRecord[];
  bestScore: number | null;
  bestPct: number | null;
  passed: boolean;
  updatedAt: string;
}

export interface SessionRow {
  id: string;
  profileId: string;
  tokenHash: string;
  csrfToken: string;
  authenticated: boolean;
  expiresAt: string;
  createdAt: string;
}

export interface ApiKeyRow {
  profileId: string;
  encryptedKey: string;
  maskedKey: string;
  updatedAt: string;
}

export interface FsrsCardRow {
  id: string;
  profileId: string;
  front: string;
  back: string;
  note: string;
  source: CardSource;
  lensId?: string;
  due: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  learningSteps: number;
  reps: number;
  lapses: number;
  state: number;
  lastReview?: string;
  createdAt: string;
}

export interface AttemptLogRow {
  id: string;
  profileId: string;
  source: string;
  gameId?: string;
  day?: number;
  correct: number;
  total: number;
  score?: number;
  durationMs?: number;
  createdAt: string;
}

export interface QuotaRow {
  profileId: string;
  date: string;
  used: number;
  lastModel: string | null;
  liveSecondsUsed: number;
}

function asString(v: unknown, fallback = ''): string {
  return typeof v === 'string' ? v : fallback;
}

function asNullableString(v: unknown): string | null {
  return typeof v === 'string' ? v : null;
}

function asNumber(v: unknown, fallback = 0): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function parseJsonArray<T>(raw: unknown, fallback: T[]): T[] {
  if (typeof raw !== 'string') return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

const VALID_STEPS = new Set<string>(STEP_KEYS);

function asStepKey(v: unknown): StepKey {
  const s = asString(v, 'warmup');
  return VALID_STEPS.has(s) ? (s as StepKey) : 'warmup';
}

function mapProfileRow(row: Record<string, unknown>): ProfileRow {
  const weights = parseJsonArray<number>(row.week_weights_json, Array.from({ length: 12 }, () => 1));
  const rawLastDay = Math.trunc(asNumber(row.last_day, 1));
  return {
    id: asString(row.id),
    displayName: asString(row.display_name, 'Learner'),
    city: asString(row.city),
    jobTitle: asString(row.job_title),
    interests: parseJsonArray<string>(row.interests_json, []),
    track: asString(row.track) === 'custom' ? 'custom' : 'flagship',
    onboarded: asNumber(row.onboarded) === 1,
    passphraseHash: asNullableString(row.passphrase_hash),
    diagnosticCompleted: asNumber(row.diagnostic_completed) === 1,
    vocabEmphasis:
      row.vocab_emphasis === 'career' || row.vocab_emphasis === 'everyday' ? row.vocab_emphasis : 'balanced',
    weekWeights: weights.length === 12 ? weights : Array.from({ length: 12 }, () => 1),
    startDate: asString(row.start_date),
    lastDay: rawLastDay >= 1 && rawLastDay <= 90 ? rawLastDay : 1,
    lastStep: asStepKey(row.last_step),
    lastRecapPromptDate: asNullableString(row.last_recap_prompt_date),
    createdAt: asString(row.created_at),
    updatedAt: asString(row.updated_at),
  };
}

function mapRecapItemRow(row: Record<string, unknown>): RecapItemRow {
  let payload: RecapInterviewPayload | null = null;
  if (typeof row.payload_json === 'string' && row.payload_json) {
    try {
      const parsed = JSON.parse(row.payload_json) as Partial<RecapInterviewPayload>;
      if (parsed && typeof parsed.original === 'string' && typeof parsed.natural === 'string' && typeof parsed.reason === 'string') {
        payload = { original: parsed.original, natural: parsed.natural, reason: parsed.reason };
      }
    } catch {
      payload = null;
    }
  }
  return {
    id: asString(row.id),
    profileId: asString(row.profile_id),
    itemKey: asString(row.item_key),
    lessonId: asString(row.lesson_id) as LessonId,
    kind: asString(row.kind) as RecapExerciseKind,
    refId: asString(row.ref_id),
    payload,
    lastWrong: asString(row.last_wrong),
    missedDate: asString(row.missed_date),
    missCount: Math.max(1, Math.trunc(asNumber(row.miss_count, 1))),
    createdAt: asString(row.created_at),
    updatedAt: asString(row.updated_at),
  };
}

export function toProfileDTO(row: ProfileRow): ProfileDTO {
  return {
    id: row.id,
    displayName: row.displayName,
    city: row.city,
    jobTitle: row.jobTitle,
    interests: row.interests,
    track: row.track,
    onboarded: row.onboarded,
    hasPassphrase: row.passphraseHash !== null,
    diagnosticCompleted: row.diagnosticCompleted,
    vocabEmphasis: row.vocabEmphasis,
    weekWeights: row.weekWeights,
    startDate: row.startDate,
    lastDay: row.lastDay,
    lastStep: row.lastStep,
    createdAt: row.createdAt,
  };
}

function mapSessionRow(row: Record<string, unknown>): SessionRow {
  return {
    id: asString(row.id),
    profileId: asString(row.profile_id),
    tokenHash: asString(row.token_hash),
    csrfToken: asString(row.csrf_token),
    authenticated: asNumber(row.authenticated) === 1,
    expiresAt: asString(row.expires_at),
    createdAt: asString(row.created_at),
  };
}

function mapDayProgressRow(row: Record<string, unknown>): DayProgressDTO {
  let steps: Partial<Record<StepKey, StepState>> = {};
  if (typeof row.steps_json === 'string') {
    try {
      const parsed: unknown = JSON.parse(row.steps_json);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        steps = parsed as Partial<Record<StepKey, StepState>>;
      }
    } catch {
      steps = {};
    }
  }
  return {
    day: asNumber(row.day),
    steps,
    completed: asNumber(row.completed) === 1,
    xp: asNumber(row.xp),
    updatedAt: asString(row.updated_at),
  };
}

export interface LessonStateRow {
  profileId: string;
  lessonId: string;
  currentSection: number;
  sectionsDone: number[];
  state: Record<string, unknown>;
  updatedAt: string;
}

function parseJsonObject(raw: unknown): Record<string, unknown> {
  if (typeof raw !== 'string') return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function mapLessonStateRow(row: Record<string, unknown>): LessonStateRow {
  let sectionsDone: number[] = [];
  if (typeof row.sections_done_json === 'string') {
    try {
      const parsed: unknown = JSON.parse(row.sections_done_json);
      if (Array.isArray(parsed)) sectionsDone = parsed.filter((n): n is number => typeof n === 'number');
    } catch {
      sectionsDone = [];
    }
  }
  return {
    profileId: asString(row.profile_id),
    lessonId: asString(row.lesson_id),
    currentSection: asNumber(row.current_section, 1),
    sectionsDone,
    state: parseJsonObject(row.state_json),
    updatedAt: asString(row.updated_at),
  };
}

function mapQuizStateRow(row: Record<string, unknown>): QuizStateRow {
  const rawAnswers = parseJsonObject(row.answers_json);
  const answers: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawAnswers)) {
    if (typeof v === 'string') answers[k] = v;
  }
  const attempts = parseJsonArray<QuizAttemptRecord>(row.attempts_json, []);
  const bestScore = typeof row.best_score === 'number' && Number.isFinite(row.best_score) ? row.best_score : null;
  const bestPct = typeof row.best_pct === 'number' && Number.isFinite(row.best_pct) ? row.best_pct : null;
  return {
    profileId: asString(row.profile_id),
    quizId: asString(row.quiz_id) as QuizId,
    status: row.status === 'submitted' ? 'submitted' : 'in_progress',
    currentPart: Math.max(1, Math.trunc(asNumber(row.current_part, 1))),
    answers,
    attempts,
    bestScore,
    bestPct,
    passed: asNumber(row.passed) === 1,
    updatedAt: asString(row.updated_at),
  };
}

function mapCardRow(row: Record<string, unknown>): FsrsCardRow {
  const lensId = asNullableString(row.lens_id);
  const lastReview = asNullableString(row.last_review);
  return {
    id: asString(row.id),
    profileId: asString(row.profile_id),
    front: asString(row.front),
    back: asString(row.back),
    note: asString(row.note),
    source: asString(row.source, 'manual') as CardSource,
    ...(lensId ? { lensId } : {}),
    due: asString(row.due),
    stability: asNumber(row.stability),
    difficulty: asNumber(row.difficulty),
    elapsedDays: asNumber(row.elapsed_days),
    scheduledDays: asNumber(row.scheduled_days),
    learningSteps: asNumber(row.learning_steps),
    reps: asNumber(row.reps),
    lapses: asNumber(row.lapses),
    state: asNumber(row.state),
    ...(lastReview ? { lastReview } : {}),
    createdAt: asString(row.created_at),
  };
}

export class Repositories {
  constructor(private readonly db: SqliteDatabase) {}

  // ---- Profiles ----

  getFirstProfile(): ProfileRow | null {
    const row = this.db.prepare('SELECT * FROM profiles ORDER BY created_at ASC LIMIT 1').get();
    return row ? mapProfileRow(row) : null;
  }

  listOnboardedProfiles(): ProfileRow[] {
    const rows = this.db
      .prepare('SELECT * FROM profiles WHERE onboarded = 1 ORDER BY updated_at DESC, created_at ASC')
      .all();
    return rows.map(mapProfileRow);
  }

  getProfileById(profileId: string): ProfileRow | null {
    const row = this.db.prepare('SELECT * FROM profiles WHERE id = ?').get(profileId);
    return row ? mapProfileRow(row) : null;
  }

  updateProfilePosition(profileId: string, day: number, step: StepKey, now: Date): void {
    const safeDay = Math.max(1, Math.min(90, Math.trunc(day)));
    this.db
      .prepare('UPDATE profiles SET last_day = ?, last_step = ?, updated_at = ? WHERE id = ?')
      .run(safeDay, step, now.toISOString(), profileId);
  }

  getProfileStats(profileId: string): { completedDays: number; totalXp: number } {
    const row = this.db
      .prepare(
        'SELECT COALESCE(SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END), 0) AS completed_days, COALESCE(SUM(xp), 0) AS total_xp FROM day_progress WHERE profile_id = ?',
      )
      .get(profileId);
    return {
      completedDays: row ? asNumber(row.completed_days) : 0,
      totalXp: row ? asNumber(row.total_xp) : 0,
    };
  }

  createProfile(
    input: {
      displayName: string;
      city: string;
      jobTitle: string;
      interests: string[];
      track: Track;
      onboarded: boolean;
      passphraseHash: string | null;
    },
    now: Date,
  ): ProfileRow {
    const id = randomUUID();
    const iso = now.toISOString();
    const startDate = iso.slice(0, 10);
    this.db
      .prepare(
        `INSERT INTO profiles (
          id, display_name, city, job_title, interests_json, track, onboarded,
          passphrase_hash, diagnostic_completed, vocab_emphasis, week_weights_json,
          start_date, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        input.displayName,
        input.city,
        input.jobTitle,
        JSON.stringify(input.interests),
        input.track,
        input.onboarded ? 1 : 0,
        input.passphraseHash,
        0,
        'balanced',
        JSON.stringify(Array.from({ length: 12 }, () => 1)),
        startDate,
        iso,
        iso,
      );
    const created = this.getProfileById(id);
    if (!created) throw new Error('Failed to create profile.');
    return created;
  }

  createDefaultProfile(now: Date): ProfileRow {
    const id = randomUUID();
    const iso = now.toISOString();
    const startDate = iso.slice(0, 10);
    this.db
      .prepare(
        `INSERT INTO profiles (
          id, display_name, city, job_title, interests_json, track, onboarded,
          passphrase_hash, diagnostic_completed, vocab_emphasis, week_weights_json,
          start_date, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        'Learner',
        '',
        '',
        '[]',
        'flagship',
        0,
        null,
        0,
        'balanced',
        JSON.stringify(Array.from({ length: 12 }, () => 1)),
        startDate,
        iso,
        iso,
      );
    const created = this.getProfileById(id);
    if (!created) throw new Error('Failed to create default profile.');
    return created;
  }

  updateProfile(
    profileId: string,
    patch: {
      displayName?: string;
      city?: string;
      jobTitle?: string;
      interests?: string[];
      track?: Track;
      onboarded?: boolean;
      passphraseHash?: string | null;
      diagnosticCompleted?: boolean;
      vocabEmphasis?: VocabEmphasis;
      weekWeights?: number[];
      startDate?: string;
    },
    now: Date,
  ): ProfileRow {
    const current = this.getProfileById(profileId);
    if (!current) throw new Error('Profile not found.');
    const next = {
      displayName: patch.displayName ?? current.displayName,
      city: patch.city ?? current.city,
      jobTitle: patch.jobTitle ?? current.jobTitle,
      interests: patch.interests ?? current.interests,
      track: patch.track ?? current.track,
      onboarded: patch.onboarded ?? current.onboarded,
      passphraseHash: patch.passphraseHash !== undefined ? patch.passphraseHash : current.passphraseHash,
      diagnosticCompleted: patch.diagnosticCompleted ?? current.diagnosticCompleted,
      vocabEmphasis: patch.vocabEmphasis ?? current.vocabEmphasis,
      weekWeights: patch.weekWeights ?? current.weekWeights,
      startDate: patch.startDate ?? current.startDate,
    };
    this.db
      .prepare(
        `UPDATE profiles SET
          display_name = ?,
          city = ?,
          job_title = ?,
          interests_json = ?,
          track = ?,
          onboarded = ?,
          passphrase_hash = ?,
          diagnostic_completed = ?,
          vocab_emphasis = ?,
          week_weights_json = ?,
          start_date = ?,
          updated_at = ?
        WHERE id = ?`,
      )
      .run(
        next.displayName,
        next.city,
        next.jobTitle,
        JSON.stringify(next.interests),
        next.track,
        next.onboarded ? 1 : 0,
        next.passphraseHash,
        next.diagnosticCompleted ? 1 : 0,
        next.vocabEmphasis,
        JSON.stringify(next.weekWeights),
        next.startDate,
        now.toISOString(),
        profileId,
      );
    const updated = this.getProfileById(profileId);
    if (!updated) throw new Error('Failed to read updated profile.');
    return updated;
  }

  deleteProfileCompletely(profileId: string): void {
    runInTransaction(this.db, () => {
      this.db.prepare('DELETE FROM sessions WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM api_keys WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM day_progress WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM fsrs_cards WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM attempt_logs WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM ai_cache WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM quota_usage WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM profiles WHERE id = ?').run(profileId);
    });
  }

  // ---- Sessions ----

  createSession(params: {
    profileId: string;
    tokenHash: string;
    csrfToken: string;
    authenticated: boolean;
    expiresAt: Date;
    now: Date;
  }): SessionRow {
    const id = randomUUID();
    this.db
      .prepare(
        `INSERT INTO sessions (id, profile_id, token_hash, csrf_token, authenticated, expires_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        params.profileId,
        params.tokenHash,
        params.csrfToken,
        params.authenticated ? 1 : 0,
        params.expiresAt.toISOString(),
        params.now.toISOString(),
      );
    return {
      id,
      profileId: params.profileId,
      tokenHash: params.tokenHash,
      csrfToken: params.csrfToken,
      authenticated: params.authenticated,
      expiresAt: params.expiresAt.toISOString(),
      createdAt: params.now.toISOString(),
    };
  }

  getValidSessionByTokenHash(tokenHash: string, now: Date): SessionRow | null {
    const row = this.db
      .prepare('SELECT * FROM sessions WHERE token_hash = ? AND expires_at > ?')
      .get(tokenHash, now.toISOString());
    return row ? mapSessionRow(row) : null;
  }

  deleteSessionsForProfile(profileId: string): void {
    this.db.prepare('DELETE FROM sessions WHERE profile_id = ?').run(profileId);
  }

  pruneExpiredSessions(now: Date): void {
    this.db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now.toISOString());
  }

  // ---- API Keys ----

  getApiKey(profileId: string): ApiKeyRow | null {
    const row = this.db.prepare('SELECT * FROM api_keys WHERE profile_id = ?').get(profileId);
    if (!row) return null;
    return {
      profileId: asString(row.profile_id),
      encryptedKey: asString(row.encrypted_key),
      maskedKey: asString(row.masked_key),
      updatedAt: asString(row.updated_at),
    };
  }

  getAnyApiKey(): ApiKeyRow | null {
    const row = this.db.prepare('SELECT * FROM api_keys ORDER BY updated_at DESC LIMIT 1').get();
    if (!row) return null;
    return {
      profileId: asString(row.profile_id),
      encryptedKey: asString(row.encrypted_key),
      maskedKey: asString(row.masked_key),
      updatedAt: asString(row.updated_at),
    };
  }

  upsertApiKey(profileId: string, encryptedKey: string, maskedKey: string, now: Date): void {
    this.db
      .prepare(
        `INSERT INTO api_keys (profile_id, encrypted_key, masked_key, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(profile_id) DO UPDATE SET
           encrypted_key = excluded.encrypted_key,
           masked_key = excluded.masked_key,
           updated_at = excluded.updated_at`,
      )
      .run(profileId, encryptedKey, maskedKey, now.toISOString());
  }

  deleteApiKey(profileId: string): void {
    this.db.prepare('DELETE FROM api_keys WHERE profile_id = ?').run(profileId);
  }

  deleteAllApiKeys(): void {
    this.db.prepare('DELETE FROM api_keys').run();
  }

  // ---- Day Progress ----

  listDayProgress(profileId: string): DayProgressDTO[] {
    const rows = this.db
      .prepare('SELECT * FROM day_progress WHERE profile_id = ? ORDER BY day ASC')
      .all(profileId);
    return rows.map(mapDayProgressRow);
  }

  getDayProgress(profileId: string, day: number): DayProgressDTO | null {
    const row = this.db
      .prepare('SELECT * FROM day_progress WHERE profile_id = ? AND day = ?')
      .get(profileId, day);
    return row ? mapDayProgressRow(row) : null;
  }

  upsertDayProgress(profileId: string, progress: DayProgressDTO): void {
    this.db
      .prepare(
        `INSERT INTO day_progress (profile_id, day, steps_json, completed, xp, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, day) DO UPDATE SET
           steps_json = excluded.steps_json,
           completed = excluded.completed,
           xp = excluded.xp,
           updated_at = excluded.updated_at`,
      )
      .run(
        profileId,
        progress.day,
        JSON.stringify(progress.steps),
        progress.completed ? 1 : 0,
        progress.xp,
        progress.updatedAt,
      );
  }

  // ---- FSRS Cards ----

  listFsrsCards(profileId: string): FsrsCardRow[] {
    const rows = this.db
      .prepare('SELECT * FROM fsrs_cards WHERE profile_id = ? ORDER BY due ASC, created_at ASC')
      .all(profileId);
    return rows.map(mapCardRow);
  }

  getFsrsCardById(profileId: string, cardId: string): FsrsCardRow | null {
    const row = this.db
      .prepare('SELECT * FROM fsrs_cards WHERE profile_id = ? AND id = ?')
      .get(profileId, cardId);
    return row ? mapCardRow(row) : null;
  }

  getFsrsCardByFront(profileId: string, front: string): FsrsCardRow | null {
    const row = this.db
      .prepare('SELECT * FROM fsrs_cards WHERE profile_id = ? AND front_lower = ?')
      .get(profileId, front.trim().toLowerCase());
    return row ? mapCardRow(row) : null;
  }

  insertFsrsCardIfAbsent(card: Omit<FsrsCardRow, 'id'> & { id?: string }): { card: FsrsCardRow; created: boolean } {
    const existing = this.getFsrsCardByFront(card.profileId, card.front);
    if (existing) return { card: existing, created: false };
    const id = card.id ?? randomUUID();
    this.db
      .prepare(
        `INSERT INTO fsrs_cards (
          id, profile_id, front, front_lower, back, note, source, lens_id,
          due, stability, difficulty, elapsed_days, scheduled_days, learning_steps,
          reps, lapses, state, last_review, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        card.profileId,
        card.front,
        card.front.trim().toLowerCase(),
        card.back,
        card.note,
        card.source,
        card.lensId ?? null,
        card.due,
        card.stability,
        card.difficulty,
        card.elapsedDays,
        card.scheduledDays,
        card.learningSteps,
        card.reps,
        card.lapses,
        card.state,
        card.lastReview ?? null,
        card.createdAt,
      );
    const inserted = this.getFsrsCardById(card.profileId, id);
    if (!inserted) throw new Error('Failed to insert FSRS card.');
    return { card: inserted, created: true };
  }

  updateFsrsCardSchedule(
    profileId: string,
    cardId: string,
    schedule: {
      due: string;
      stability: number;
      difficulty: number;
      elapsedDays: number;
      scheduledDays: number;
      learningSteps: number;
      reps: number;
      lapses: number;
      state: number;
      lastReview: string;
    },
  ): FsrsCardRow | null {
    this.db
      .prepare(
        `UPDATE fsrs_cards SET
          due = ?,
          stability = ?,
          difficulty = ?,
          elapsed_days = ?,
          scheduled_days = ?,
          learning_steps = ?,
          reps = ?,
          lapses = ?,
          state = ?,
          last_review = ?
        WHERE profile_id = ? AND id = ?`,
      )
      .run(
        schedule.due,
        schedule.stability,
        schedule.difficulty,
        schedule.elapsedDays,
        schedule.scheduledDays,
        schedule.learningSteps,
        schedule.reps,
        schedule.lapses,
        schedule.state,
        schedule.lastReview,
        profileId,
        cardId,
      );
    return this.getFsrsCardById(profileId, cardId);
  }

  deleteFsrsCard(profileId: string, cardId: string): number {
    const res = this.db.prepare('DELETE FROM fsrs_cards WHERE profile_id = ? AND id = ?').run(profileId, cardId);
    return Number(res.changes ?? 0);
  }

  deleteAllFsrsCards(profileId: string): number {
    const res = this.db.prepare('DELETE FROM fsrs_cards WHERE profile_id = ?').run(profileId);
    return Number(res.changes ?? 0);
  }

  // ---- Attempt Logs ----

  insertAttemptLog(entry: Omit<AttemptLogRow, 'id'>): AttemptLogRow {
    const id = randomUUID();
    this.db
      .prepare(
        `INSERT INTO attempt_logs (id, profile_id, source, game_id, day, correct, total, score, duration_ms, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        entry.profileId,
        entry.source,
        entry.gameId ?? null,
        entry.day ?? null,
        entry.correct,
        entry.total,
        entry.score ?? null,
        entry.durationMs ?? null,
        entry.createdAt,
      );
    return { id, ...entry };
  }

  listAttemptLogs(profileId: string): AttemptLogRow[] {
    const rows = this.db
      .prepare('SELECT * FROM attempt_logs WHERE profile_id = ? ORDER BY created_at ASC')
      .all(profileId);
    return rows.map((row) => {
      const gameId = asNullableString(row.game_id);
      const day = typeof row.day === 'number' ? row.day : undefined;
      const score = typeof row.score === 'number' ? row.score : undefined;
      const durationMs = typeof row.duration_ms === 'number' ? row.duration_ms : undefined;
      return {
        id: asString(row.id),
        profileId: asString(row.profile_id),
        source: asString(row.source),
        ...(gameId ? { gameId } : {}),
        ...(day !== undefined ? { day } : {}),
        correct: asNumber(row.correct),
        total: asNumber(row.total),
        ...(score !== undefined ? { score } : {}),
        ...(durationMs !== undefined ? { durationMs } : {}),
        createdAt: asString(row.created_at),
      };
    });
  }

  // ---- AI Cache ----

  getAiCache(profileId: string, cacheKey: string): { model: string; responseJson: string } | null {
    const row = this.db
      .prepare('SELECT model, response_json FROM ai_cache WHERE profile_id = ? AND cache_key = ?')
      .get(profileId, cacheKey);
    if (!row) return null;
    return { model: asString(row.model), responseJson: asString(row.response_json) };
  }

  setAiCache(profileId: string, cacheKey: string, model: string, responseJson: string, now: Date): void {
    this.db
      .prepare(
        `INSERT INTO ai_cache (cache_key, profile_id, model, response_json, created_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(cache_key) DO UPDATE SET
           model = excluded.model,
           response_json = excluded.response_json,
           created_at = excluded.created_at`,
      )
      .run(cacheKey, profileId, model, responseJson, now.toISOString());
  }

  // ---- Quota Usage ----

  getQuotaUsage(profileId: string, date: string): QuotaRow {
    const row = this.db
      .prepare('SELECT * FROM quota_usage WHERE profile_id = ? AND date = ?')
      .get(profileId, date);
    if (!row) {
      return { profileId, date, used: 0, lastModel: null, liveSecondsUsed: 0 };
    }
    return {
      profileId,
      date,
      used: asNumber(row.used),
      lastModel: asNullableString(row.last_model),
      liveSecondsUsed: asNumber(row.live_seconds_used),
    };
  }

  incrementQuotaUsage(profileId: string, date: string, model: string): QuotaRow {
    this.db
      .prepare(
        `INSERT INTO quota_usage (profile_id, date, used, last_model, live_seconds_used)
         VALUES (?, ?, 1, ?, 0)
         ON CONFLICT(profile_id, date) DO UPDATE SET
           used = used + 1,
           last_model = excluded.last_model`,
      )
      .run(profileId, date, model);
    return this.getQuotaUsage(profileId, date);
  }

  // ---- Coursebook lesson autosave (REQ-03) ----

  getLessonState(profileId: string, lessonId: string): LessonStateRow | null {
    const row = this.db
      .prepare('SELECT * FROM lesson_state WHERE profile_id = ? AND lesson_id = ?')
      .get(profileId, lessonId);
    return row ? mapLessonStateRow(row) : null;
  }

  saveLessonState(
    profileId: string,
    lessonId: string,
    currentSection: number,
    sectionsDone: number[],
    stateJson: string,
    now: Date,
  ): LessonStateRow {
    const sortedDone = [...new Set(sectionsDone)].sort((a, b) => a - b);
    this.db
      .prepare(
        `INSERT INTO lesson_state (profile_id, lesson_id, current_section, sections_done_json, state_json, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, lesson_id) DO UPDATE SET
           current_section = excluded.current_section,
           sections_done_json = excluded.sections_done_json,
           state_json = excluded.state_json,
           updated_at = excluded.updated_at`,
      )
      .run(profileId, lessonId, currentSection, JSON.stringify(sortedDone), stateJson, now.toISOString());
    return this.getLessonState(profileId, lessonId)!;
  }

  getLatestLessonState(profileId: string): LessonStateRow | null {
    const row = this.db
      .prepare('SELECT * FROM lesson_state WHERE profile_id = ? ORDER BY updated_at DESC LIMIT 1')
      .get(profileId);
    return row ? mapLessonStateRow(row) : null;
  }

  listLessonStates(profileId: string): LessonStateRow[] {
    const rows = this.db
      .prepare('SELECT * FROM lesson_state WHERE profile_id = ? ORDER BY lesson_id ASC')
      .all(profileId);
    return rows.map(mapLessonStateRow);
  }

  // ---- Daily Recap items (real missed exercises per learner) ----

  listRecapItems(profileId: string): RecapItemRow[] {
    const rows = this.db
      .prepare('SELECT * FROM recap_items WHERE profile_id = ? ORDER BY missed_date ASC, lesson_id ASC, created_at ASC')
      .all(profileId);
    return rows.map(mapRecapItemRow);
  }

  getRecapItemByKey(profileId: string, itemKey: string): RecapItemRow | null {
    const row = this.db
      .prepare('SELECT * FROM recap_items WHERE profile_id = ? AND item_key = ?')
      .get(profileId, itemKey);
    return row ? mapRecapItemRow(row) : null;
  }

  upsertRecapItem(
    profileId: string,
    input: {
      itemKey: string;
      lessonId: LessonId;
      kind: RecapExerciseKind;
      refId: string;
      payload: RecapInterviewPayload | null;
      lastWrong: string;
      missedDate: string;
      missCount?: number;
    },
    now: Date,
  ): RecapItemRow {
    const iso = now.toISOString();
    const id = randomUUID();
    const payloadJson = input.payload ? JSON.stringify(input.payload) : null;
    // Keep the earliest missed_date if already queued from an earlier day so re-missing it today keeps it due today.
    this.db
      .prepare(
        `INSERT INTO recap_items (id, profile_id, item_key, lesson_id, kind, ref_id, payload_json, last_wrong, missed_date, miss_count, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, item_key) DO UPDATE SET
           payload_json = COALESCE(excluded.payload_json, recap_items.payload_json),
           last_wrong = excluded.last_wrong,
           missed_date = CASE WHEN excluded.missed_date < recap_items.missed_date THEN excluded.missed_date ELSE recap_items.missed_date END,
           miss_count = recap_items.miss_count + 1,
           updated_at = excluded.updated_at`,
      )
      .run(
        id,
        profileId,
        input.itemKey,
        input.lessonId,
        input.kind,
        input.refId,
        payloadJson,
        input.lastWrong,
        input.missedDate,
        input.missCount ?? 1,
        iso,
        iso,
      );
    return this.getRecapItemByKey(profileId, input.itemKey)!;
  }

  resolveRecapItem(profileId: string, itemKey: string): { resolved: boolean; remaining: number } {
    const info = this.db
      .prepare('DELETE FROM recap_items WHERE profile_id = ? AND item_key = ?')
      .run(profileId, itemKey);
    const countRow = this.db
      .prepare('SELECT COUNT(*) AS cnt FROM recap_items WHERE profile_id = ?')
      .get(profileId);
    return {
      resolved: Number(info.changes ?? 0) > 0,
      remaining: asNumber(countRow?.cnt, 0),
    };
  }

  setLastRecapPromptDate(profileId: string, date: string, now: Date): void {
    this.db
      .prepare('UPDATE profiles SET last_recap_prompt_date = ?, updated_at = ? WHERE id = ?')
      .run(date, now.toISOString(), profileId);
  }

  // ---- Weekly Checkpoint Quizzes ----

  getQuizState(profileId: string, quizId: QuizId): QuizStateRow | null {
    const row = this.db
      .prepare('SELECT * FROM quiz_state WHERE profile_id = ? AND quiz_id = ?')
      .get(profileId, quizId);
    return row ? mapQuizStateRow(row) : null;
  }

  listQuizStates(profileId: string): QuizStateRow[] {
    const rows = this.db
      .prepare('SELECT * FROM quiz_state WHERE profile_id = ? ORDER BY quiz_id ASC')
      .all(profileId);
    return rows.map(mapQuizStateRow);
  }

  saveQuizDraft(
    profileId: string,
    quizId: QuizId,
    currentPart: number,
    answers: Record<string, string>,
    now: Date,
  ): QuizStateRow {
    const iso = now.toISOString();
    this.db
      .prepare(
        `INSERT INTO quiz_state (profile_id, quiz_id, status, current_part, answers_json, attempts_json, best_score, best_pct, passed, updated_at)
         VALUES (?, ?, 'in_progress', ?, ?, '[]', NULL, NULL, 0, ?)
         ON CONFLICT(profile_id, quiz_id) DO UPDATE SET
           status = 'in_progress',
           current_part = excluded.current_part,
           answers_json = excluded.answers_json,
           updated_at = excluded.updated_at`,
      )
      .run(profileId, quizId, currentPart, JSON.stringify(answers), iso);
    return this.getQuizState(profileId, quizId)!;
  }

  submitQuizAttempt(
    profileId: string,
    input: {
      quizId: QuizId;
      answers: Record<string, string>;
      score: number;
      total: number;
      perDay: QuizDayBreakdown[];
      missedItems: Array<{ questionId: string; lessonId: LessonId; lastWrong: string }>;
      correctItems: Array<{ questionId: string; lessonId: LessonId }>;
      missedDate: string;
    },
    now: Date,
  ): { quiz: QuizStateRow; recapAdded: number; recapResolved: number } {
    return runInTransaction(this.db, () => {
      const iso = now.toISOString();
      const existing = this.getQuizState(profileId, input.quizId);
      const priorAttempts = existing?.attempts ?? [];
      const pct = Math.round((input.score / input.total) * 100);
      const passedAttempt = pct >= QUIZ_PASS_PCT;
      const attemptNumber = (priorAttempts[priorAttempts.length - 1]?.attemptNumber ?? 0) + 1;
      const attempt: QuizAttemptRecord = {
        attemptNumber,
        submittedAt: iso,
        score: input.score,
        total: input.total,
        pct,
        passed: passedAttempt,
        perDay: input.perDay,
        wrongIds: input.missedItems.map((m) => m.questionId),
      };
      const nextAttempts = [...priorAttempts, attempt].slice(-MAX_QUIZ_ATTEMPTS_STORED);
      const bestPct = existing?.bestPct !== null && existing?.bestPct !== undefined ? Math.max(existing.bestPct, pct) : pct;
      const bestScore =
        existing?.bestScore !== null && existing?.bestScore !== undefined ? Math.max(existing.bestScore, input.score) : input.score;
      const passed = (existing?.passed ?? false) || passedAttempt;

      this.db
        .prepare(
          `INSERT INTO quiz_state (profile_id, quiz_id, status, current_part, answers_json, attempts_json, best_score, best_pct, passed, updated_at)
           VALUES (?, ?, 'submitted', 4, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(profile_id, quiz_id) DO UPDATE SET
             status = 'submitted',
             current_part = 4,
             answers_json = excluded.answers_json,
             attempts_json = excluded.attempts_json,
             best_score = excluded.best_score,
             best_pct = excluded.best_pct,
             passed = excluded.passed,
             updated_at = excluded.updated_at`,
        )
        .run(
          profileId,
          input.quizId,
          JSON.stringify(input.answers),
          JSON.stringify(nextAttempts),
          bestScore,
          bestPct,
          passed ? 1 : 0,
          iso,
        );

      this.insertAttemptLog({
        profileId,
        source: 'checkpoint',
        correct: input.score,
        total: input.total,
        score: pct,
        createdAt: iso,
      });

      // Atomically transfer EVERY missed quiz question to Daily Recap under its exact originating Day
      let recapAdded = 0;
      const seenMissed = new Set<string>();
      for (const missed of input.missedItems) {
        const refId = `${input.quizId}:${missed.questionId.trim()}`;
        const itemKey = `${missed.lessonId}:quiz:${refId.toLowerCase()}`;
        if (seenMissed.has(itemKey)) continue;
        seenMissed.add(itemKey);
        this.upsertRecapItem(
          profileId,
          {
            itemKey,
            lessonId: missed.lessonId,
            kind: 'quiz',
            refId,
            payload: null,
            lastWrong: missed.lastWrong || '(No answer)',
            missedDate: input.missedDate,
          },
          now,
        );
        recapAdded++;
      }

      // If a learner retakes the quiz and masters a previously missed question, clear it from Daily Recap
      let recapResolved = 0;
      for (const okItem of input.correctItems) {
        const refId = `${input.quizId}:${okItem.questionId.trim()}`;
        const itemKey = `${okItem.lessonId}:quiz:${refId.toLowerCase()}`;
        if (seenMissed.has(itemKey)) continue;
        const res = this.resolveRecapItem(profileId, itemKey);
        if (res.resolved) recapResolved++;
      }

      return {
        quiz: this.getQuizState(profileId, input.quizId)!,
        recapAdded,
        recapResolved,
      };
    });
  }

  resetQuizDraftForRetake(profileId: string, quizId: QuizId, now: Date): QuizStateRow {
    const iso = now.toISOString();
    this.db
      .prepare(
        `INSERT INTO quiz_state (profile_id, quiz_id, status, current_part, answers_json, attempts_json, best_score, best_pct, passed, updated_at)
         VALUES (?, ?, 'in_progress', 1, '{}', '[]', NULL, NULL, 0, ?)
         ON CONFLICT(profile_id, quiz_id) DO UPDATE SET
           status = 'in_progress',
           current_part = 1,
           answers_json = '{}',
           updated_at = excluded.updated_at`,
      )
      .run(profileId, quizId, iso);
    return this.getQuizState(profileId, quizId)!;
  }

  replaceQuizState(
    profileId: string,
    row: {
      quizId: QuizId;
      status: 'in_progress' | 'submitted';
      currentPart: number;
      answers: Record<string, string>;
      attempts: QuizAttemptRecord[];
      bestScore: number | null;
      bestPct: number | null;
      passed: boolean;
      updatedAt: string;
    },
  ): void {
    this.db
      .prepare(
        `INSERT INTO quiz_state (profile_id, quiz_id, status, current_part, answers_json, attempts_json, best_score, best_pct, passed, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, quiz_id) DO UPDATE SET
           status = excluded.status,
           current_part = excluded.current_part,
           answers_json = excluded.answers_json,
           attempts_json = excluded.attempts_json,
           best_score = excluded.best_score,
           best_pct = excluded.best_pct,
           passed = excluded.passed,
           updated_at = excluded.updated_at`,
      )
      .run(
        profileId,
        row.quizId,
        row.status,
        row.currentPart,
        JSON.stringify(row.answers),
        JSON.stringify(row.attempts.slice(-MAX_QUIZ_ATTEMPTS_STORED)),
        row.bestScore,
        row.bestPct,
        row.passed ? 1 : 0,
        row.updatedAt,
      );
  }

  addLiveSecondsUsed(profileId: string, date: string, seconds: number, model: string): QuotaRow {
    this.db
      .prepare(
        `INSERT INTO quota_usage (profile_id, date, used, last_model, live_seconds_used)
         VALUES (?, ?, 0, ?, ?)
         ON CONFLICT(profile_id, date) DO UPDATE SET
           live_seconds_used = live_seconds_used + excluded.live_seconds_used,
           last_model = excluded.last_model`,
      )
      .run(profileId, date, model, Math.max(0, Math.floor(seconds)));
    return this.getQuotaUsage(profileId, date);
  }

  // ---- Backup Import (never touches api_keys or sessions) ----

  replaceProfileLearningData(
    profileId: string,
    data: {
      profile: {
        displayName: string;
        city: string;
        jobTitle: string;
        interests: string[];
        track: Track;
        onboarded: boolean;
        diagnosticCompleted: boolean;
        vocabEmphasis: VocabEmphasis;
        weekWeights: number[];
        startDate: string;
      };
      dayProgress: DayProgressDTO[];
      fsrsCards: Array<Omit<FsrsCardRow, 'id' | 'profileId'>>;
      attemptLogs: Array<Omit<AttemptLogRow, 'id' | 'profileId'>>;
      lessonStates?: Array<{
        lessonId: string;
        currentSection: number;
        sectionsDone: number[];
        state: Record<string, unknown>;
        updatedAt: string;
      }>;
      recapItems?: Array<{
        itemKey: string;
        lessonId: LessonId;
        kind: RecapExerciseKind;
        refId: string;
        payload: RecapInterviewPayload | null;
        lastWrong: string;
        missedDate: string;
        missCount: number;
        updatedAt: string;
      }>;
      quizStates?: Array<{
        quizId: QuizId;
        status: 'in_progress' | 'submitted';
        currentPart: number;
        answers: Record<string, string>;
        attempts: QuizAttemptRecord[];
        bestScore: number | null;
        bestPct: number | null;
        passed: boolean;
        updatedAt: string;
      }>;
    },
    now: Date,
  ): { days: number; cards: number; attempts: number; lessons: number; quizzes: number } {
    return runInTransaction(this.db, () => {
      this.updateProfile(profileId, data.profile, now);
      this.db.prepare('DELETE FROM day_progress WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM fsrs_cards WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM attempt_logs WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM lesson_state WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM recap_items WHERE profile_id = ?').run(profileId);
      this.db.prepare('DELETE FROM quiz_state WHERE profile_id = ?').run(profileId);

      for (const dp of data.dayProgress) {
        this.upsertDayProgress(profileId, dp);
      }
      let cards = 0;
      for (const card of data.fsrsCards) {
        const res = this.insertFsrsCardIfAbsent({ ...card, profileId });
        if (res.created) cards++;
      }
      for (const log of data.attemptLogs) {
        this.insertAttemptLog({ ...log, profileId });
      }
      const lessonList = data.lessonStates ?? [];
      for (const ls of lessonList) {
        const ts = new Date(ls.updatedAt);
        this.saveLessonState(
          profileId,
          ls.lessonId,
          ls.currentSection,
          ls.sectionsDone,
          JSON.stringify(ls.state),
          Number.isNaN(ts.getTime()) ? now : ts,
        );
      }
      for (const item of data.recapItems ?? []) {
        const ts = new Date(item.updatedAt);
        this.upsertRecapItem(profileId, item, Number.isNaN(ts.getTime()) ? now : ts);
      }
      const quizList = data.quizStates ?? [];
      for (const qs of quizList) {
        this.replaceQuizState(profileId, qs);
      }
      return {
        days: data.dayProgress.length,
        cards,
        attempts: data.attemptLogs.length,
        lessons: lessonList.length,
        quizzes: quizList.length,
      };
    });
  }
}
