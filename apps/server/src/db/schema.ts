import type { SqliteDatabase } from './sqlite';

/**
 * Initializes all 8 canonical SQLite tables required by SPEC §5.2.
 * All runtime queries use strictly parameterized prepared statements.
 */
export function initializeSchema(db: SqliteDatabase): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      display_name TEXT NOT NULL,
      city TEXT NOT NULL DEFAULT '',
      job_title TEXT NOT NULL DEFAULT '',
      interests_json TEXT NOT NULL DEFAULT '[]',
      track TEXT NOT NULL DEFAULT 'flagship',
      onboarded INTEGER NOT NULL DEFAULT 0,
      passphrase_hash TEXT,
      diagnostic_completed INTEGER NOT NULL DEFAULT 0,
      vocab_emphasis TEXT NOT NULL DEFAULT 'balanced',
      week_weights_json TEXT NOT NULL DEFAULT '[1,1,1,1,1,1,1,1,1,1,1,1]',
      start_date TEXT NOT NULL,
      last_day INTEGER NOT NULL DEFAULT 1,
      last_step TEXT NOT NULL DEFAULT 'warmup',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      csrf_token TEXT NOT NULL,
      authenticated INTEGER NOT NULL DEFAULT 1,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_profile_id ON sessions(profile_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions(token_hash);

    CREATE TABLE IF NOT EXISTS api_keys (
      profile_id TEXT PRIMARY KEY,
      encrypted_key TEXT NOT NULL,
      masked_key TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS day_progress (
      profile_id TEXT NOT NULL,
      day INTEGER NOT NULL,
      steps_json TEXT NOT NULL DEFAULT '{}',
      completed INTEGER NOT NULL DEFAULT 0,
      xp INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (profile_id, day),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS fsrs_cards (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      front TEXT NOT NULL,
      front_lower TEXT NOT NULL,
      back TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL,
      lens_id TEXT,
      due TEXT NOT NULL,
      stability REAL NOT NULL DEFAULT 0,
      difficulty REAL NOT NULL DEFAULT 0,
      elapsed_days REAL NOT NULL DEFAULT 0,
      scheduled_days REAL NOT NULL DEFAULT 0,
      learning_steps INTEGER NOT NULL DEFAULT 0,
      reps INTEGER NOT NULL DEFAULT 0,
      lapses INTEGER NOT NULL DEFAULT 0,
      state INTEGER NOT NULL DEFAULT 0,
      last_review TEXT,
      created_at TEXT NOT NULL,
      UNIQUE (profile_id, front_lower),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_fsrs_cards_profile_due ON fsrs_cards(profile_id, due);

    CREATE TABLE IF NOT EXISTS attempt_logs (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      source TEXT NOT NULL,
      game_id TEXT,
      day INTEGER,
      correct INTEGER NOT NULL,
      total INTEGER NOT NULL,
      score INTEGER,
      duration_ms INTEGER,
      created_at TEXT NOT NULL,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_attempt_logs_profile_created ON attempt_logs(profile_id, created_at);

    CREATE TABLE IF NOT EXISTS ai_cache (
      cache_key TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      model TEXT NOT NULL,
      response_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quota_usage (
      profile_id TEXT NOT NULL,
      date TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      last_model TEXT,
      live_seconds_used INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (profile_id, date),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    -- REQ-03: coursebook lesson autosave (every answer + draft, per learner, per lesson)
    CREATE TABLE IF NOT EXISTS lesson_state (
      profile_id TEXT NOT NULL,
      lesson_id TEXT NOT NULL,
      current_section INTEGER NOT NULL DEFAULT 1,
      sections_done_json TEXT NOT NULL DEFAULT '[]',
      state_json TEXT NOT NULL DEFAULT '{}',
      updated_at TEXT NOT NULL,
      PRIMARY KEY (profile_id, lesson_id),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    -- Daily Recap: real missed exercises collected per learner and removed immediately when answered correctly
    CREATE TABLE IF NOT EXISTS recap_items (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      item_key TEXT NOT NULL,
      lesson_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      ref_id TEXT NOT NULL,
      payload_json TEXT,
      last_wrong TEXT NOT NULL DEFAULT '',
      missed_date TEXT NOT NULL,
      miss_count INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE (profile_id, item_key),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_recap_items_profile_date ON recap_items(profile_id, missed_date);

    -- Weekly Checkpoint Quizzes: autosaved drafts, graded attempt history, and best score per learner
    CREATE TABLE IF NOT EXISTS quiz_state (
      profile_id TEXT NOT NULL,
      quiz_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'in_progress',
      current_part INTEGER NOT NULL DEFAULT 1,
      answers_json TEXT NOT NULL DEFAULT '{}',
      attempts_json TEXT NOT NULL DEFAULT '[]',
      best_score INTEGER,
      best_pct INTEGER,
      passed INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (profile_id, quiz_id),
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );
  `);

  // Safe idempotent migration for existing local fluentforge.db files created before new columns existed
  const cols = db.prepare('PRAGMA table_info(profiles)').all();
  const colNames = new Set(cols.map((c) => String(c.name ?? '')));
  if (!colNames.has('last_day')) {
    db.exec('ALTER TABLE profiles ADD COLUMN last_day INTEGER NOT NULL DEFAULT 1');
  }
  if (!colNames.has('last_step')) {
    db.exec("ALTER TABLE profiles ADD COLUMN last_step TEXT NOT NULL DEFAULT 'warmup'");
  }
  if (!colNames.has('last_recap_prompt_date')) {
    db.exec('ALTER TABLE profiles ADD COLUMN last_recap_prompt_date TEXT');
  }
}
