/**
 * Pure scoring maths shared by all 8 games (no DOM, unit-tested).
 *
 * Streak multiplier: ×1 for the first 2 correct steps, ×2 from the 3rd, ×3 from the 6th, ×4 cap from the 9th.
 */

export const BASE_POINTS = 100;
export const STREAK_STEP = 3;
export const MAX_MULTIPLIER = 4;
/** Matches AttemptSchema.score max in @fluentforge/curriculum. */
export const MAX_SCORE = 1_000_000;

export type GameMode = 'lesson' | 'arcade';

export function streakMultiplier(streak: number): number {
  if (!Number.isFinite(streak) || streak <= 0) return 1;
  return Math.min(MAX_MULTIPLIER, 1 + Math.floor(streak / STREAK_STEP));
}

/** Linear speed bonus: full `max` when instant, 0 once `windowMs` has elapsed. */
export function speedBonus(elapsedMs: number, windowMs: number, max = 50): number {
  if (windowMs <= 0 || !Number.isFinite(elapsedMs)) return 0;
  const frac = 1 - Math.max(0, elapsedMs) / windowMs;
  return Math.max(0, Math.round(max * Math.min(1, frac)));
}

export interface ScoreState {
  score: number;
  streak: number;
  maxStreak: number;
  /** Items fully correct. */
  correct: number;
  /** Items finished (right or wrong). */
  answered: number;
  /** Scored steps (an item may have several, e.g. find fossil + choose fix). */
  steps: number;
  wrongSteps: number;
}

export const INITIAL_SCORE: ScoreState = Object.freeze({
  score: 0,
  streak: 0,
  maxStreak: 0,
  correct: 0,
  answered: 0,
  steps: 0,
  wrongSteps: 0,
}) as ScoreState;

export interface StepOutcome {
  state: ScoreState;
  points: number;
  multiplier: number;
}

/** Score one step. Correct → (base + bonus) × multiplier(new streak); wrong → streak resets, 0 points. */
export function scoreStep(state: ScoreState, ok: boolean, base = BASE_POINTS, bonus = 0): StepOutcome {
  if (!ok) {
    return {
      state: { ...state, streak: 0, steps: state.steps + 1, wrongSteps: state.wrongSteps + 1 },
      points: 0,
      multiplier: 1,
    };
  }
  const streak = state.streak + 1;
  const multiplier = streakMultiplier(streak);
  const points = Math.max(0, Math.round((Math.max(0, base) + Math.max(0, bonus)) * multiplier));
  return {
    state: {
      ...state,
      score: Math.min(MAX_SCORE, state.score + points),
      streak,
      maxStreak: Math.max(state.maxStreak, streak),
      steps: state.steps + 1,
    },
    points,
    multiplier,
  };
}

/** Raw points that neither extend nor break the streak (partial credit). */
export function addRawPoints(state: ScoreState, points: number): ScoreState {
  const p = Math.max(0, Math.round(points));
  return { ...state, score: Math.min(MAX_SCORE, state.score + p) };
}

export function scoreItem(state: ScoreState, ok: boolean): ScoreState {
  return { ...state, answered: state.answered + 1, correct: state.correct + (ok ? 1 : 0) };
}

export function accuracyPct(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((Math.max(0, correct) / total) * 100);
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

export interface TimeDefaults {
  lesson: number;
  arcade: number;
}

/** Explicit `timeLimitSec` wins (clamped 20 s…60 min); otherwise the game's default for the mode. */
export function resolveTimeLimit(mode: GameMode, timeLimitSec: number | undefined, defaults: TimeDefaults): number {
  if (typeof timeLimitSec === 'number' && Number.isFinite(timeLimitSec) && timeLimitSec > 0) {
    return Math.min(3600, Math.max(20, Math.round(timeLimitSec)));
  }
  return defaults[mode];
}

export const LESSON_ITEM_CAP = 8;
export const ARCADE_ITEM_CAP = 20;

export function roundSize(mode: GameMode, available: number): number {
  return Math.max(0, Math.min(available, mode === 'lesson' ? LESSON_ITEM_CAP : ARCADE_ITEM_CAP));
}

export function performanceLabel(accuracy: number): string {
  if (accuracy >= 90) return 'Outstanding precision';
  if (accuracy >= 75) return 'Strong round';
  if (accuracy >= 50) return 'Solid progress';
  if (accuracy > 0) return 'Keep forging';
  return 'Warm-up round';
}
