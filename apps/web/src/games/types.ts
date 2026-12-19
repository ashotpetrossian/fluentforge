/**
 * Arcade game component contract (shared by the day player, the Arcade page and the 8 games).
 * Owned jointly: web-core renders games through GAME_COMPONENTS; web-games implements them.
 */
import type { ComponentType } from 'react';
import type { GameId, GameItemOf, Mistake } from '@fluentforge/curriculum';

export interface GameResult {
  gameId: GameId;
  /** Points incl. streak multiplier. */
  score: number;
  correct: number;
  total: number;
  maxStreak: number;
  durationMs: number;
  /** Wrong answers → auto-captured into the Error Vault by the caller (POST /api/attempts). */
  mistakes: Mistake[];
}

export interface GameProps<G extends GameId = GameId> {
  items: GameItemOf<G>[];
  /** 'lesson' = inside the Day player (shorter, gentler timer); 'arcade' = free play. */
  mode: 'lesson' | 'arcade';
  /** Optional overall time limit in seconds (games pick a sensible default). */
  timeLimitSec?: number;
  /**
   * Called exactly once when the learner presses the summary screen's Continue button
   * (data-testid="game-continue"), after the round ended (all items, timer, or "Finish round").
   */
  onComplete: (result: GameResult) => void;
  onExit?: () => void;
}

/**
 * Required DOM hooks for every game (Playwright E2E relies on them):
 *  - root element:            data-testid="game-<gameId>"
 *  - always-visible button:   data-testid="game-finish"   (ends the round early → summary)
 *  - summary screen button:   data-testid="game-continue" (calls onComplete)
 *  - score / streak / timer:  data-testid="game-score" | "game-streak" | "game-timer"
 */
export type GameComponentMap = { [G in GameId]: ComponentType<GameProps<G>> };

export interface GameMeta {
  title: string;
  tagline: string;
  /** CSS color token from the design system, e.g. "var(--ff-indigo)". */
  accent: string;
  controls: string; // keyboard/mouse hint shown before starting
}
