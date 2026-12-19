/**
 * Shared round lifecycle hook for all 8 games:
 * start → playing (countdown timer + scoring + mistake capture) → summary → onComplete (strictly once).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { GameId, Mistake } from '@fluentforge/curriculum';
import { sfx } from '../../audio/procedural-sfx';
import type { GameResult } from '../types';
import { makeMistake, mergeMistake } from './mistakes';
import {
  addRawPoints,
  BASE_POINTS,
  INITIAL_SCORE,
  resolveTimeLimit,
  scoreItem,
  scoreStep,
  type GameMode,
  type ScoreState,
  type TimeDefaults,
} from './scoring';
import { stopEnglishSpeech } from './speech';

export type GamePhase = 'start' | 'playing' | 'summary';

export interface PointsFlash {
  points: number;
  multiplier: number;
  key: number;
}

export interface UseGameSessionOptions {
  gameId: GameId;
  mode: GameMode;
  timeLimitSec?: number;
  timeDefaults: TimeDefaults;
  totalItems: number;
  onComplete: (result: GameResult) => void;
}

export interface GameSession {
  phase: GamePhase;
  round: number;
  scoreState: ScoreState;
  mistakes: Mistake[];
  totalSeconds: number;
  remainingSec: number;
  durationMs: number;
  pointsFlash: PointsFlash | null;
  start: () => void;
  finish: () => void;
  restart: () => void;
  continueToNext: () => void;
  recordStep: (ok: boolean, base?: number, bonus?: number) => { points: number; multiplier: number; streak: number };
  recordItem: (ok: boolean) => void;
  addBonus: (points: number) => void;
  captureMistake: (wrong: string, right: string, note?: string, lensId?: string) => void;
}

export function useGameSession({
  gameId,
  mode,
  timeLimitSec,
  timeDefaults,
  totalItems,
  onComplete,
}: UseGameSessionOptions): GameSession {
  const totalSeconds = resolveTimeLimit(mode, timeLimitSec, timeDefaults);

  const [phase, setPhase] = useState<GamePhase>('start');
  const [round, setRound] = useState(1);
  const [scoreState, setScoreState] = useState<ScoreState>(INITIAL_SCORE);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [remainingSec, setRemainingSec] = useState(totalSeconds);
  const [durationMs, setDurationMs] = useState(0);
  const [pointsFlash, setPointsFlash] = useState<PointsFlash | null>(null);

  const startedAtRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const flashKeyRef = useRef(0);
  const scoreRef = useRef(scoreState);
  const mistakesRef = useRef(mistakes);

  useEffect(() => {
    scoreRef.current = scoreState;
  }, [scoreState]);

  useEffect(() => {
    mistakesRef.current = mistakes;
  }, [mistakes]);

  // Keep timer aligned if totalSeconds changes before starting
  useEffect(() => {
    if (phase === 'start') {
      setRemainingSec(totalSeconds);
    }
  }, [phase, totalSeconds]);

  // Stop any browser speech when unmounting a game
  useEffect(() => {
    return () => {
      stopEnglishSpeech();
    };
  }, []);

  const finish = useCallback(() => {
    stopEnglishSpeech();
    setPhase((prev) => {
      if (prev === 'summary') return prev;
      const elapsed = startedAtRef.current !== null ? Math.max(0, Math.round(Date.now() - startedAtRef.current)) : 0;
      setDurationMs(elapsed);
      sfx.levelUp();
      return 'summary';
    });
  }, []);

  // Countdown tick while playing
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          finish();
          return 0;
        }
        const next = prev - 1;
        if (next <= 5) sfx.tick();
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, finish]);

  const start = useCallback(() => {
    sfx.click();
    completedRef.current = false;
    startedAtRef.current = Date.now();
    scoreRef.current = INITIAL_SCORE;
    mistakesRef.current = [];
    setScoreState(INITIAL_SCORE);
    setMistakes([]);
    setRemainingSec(totalSeconds);
    setDurationMs(0);
    setPointsFlash(null);
    setPhase('playing');
  }, [totalSeconds]);

  const restart = useCallback(() => {
    sfx.click();
    stopEnglishSpeech();
    completedRef.current = false;
    startedAtRef.current = Date.now();
    scoreRef.current = INITIAL_SCORE;
    mistakesRef.current = [];
    setRound((r) => r + 1);
    setScoreState(INITIAL_SCORE);
    setMistakes([]);
    setRemainingSec(totalSeconds);
    setDurationMs(0);
    setPointsFlash(null);
    setPhase('playing');
  }, [totalSeconds]);

  const recordStep = useCallback((ok: boolean, base = BASE_POINTS, bonus = 0) => {
    const outcome = scoreStep(scoreRef.current, ok, base, bonus);
    scoreRef.current = outcome.state;
    setScoreState(outcome.state);
    if (ok) {
      if (outcome.state.streak >= 3 && outcome.state.streak % 3 === 0) {
        sfx.combo(outcome.state.streak);
      } else {
        sfx.correct();
      }
      if (outcome.points > 0) {
        flashKeyRef.current += 1;
        setPointsFlash({ points: outcome.points, multiplier: outcome.multiplier, key: flashKeyRef.current });
      }
    } else {
      sfx.wrong();
    }
    return { points: outcome.points, multiplier: outcome.multiplier, streak: outcome.state.streak };
  }, []);

  const recordItem = useCallback((ok: boolean) => {
    const next = scoreItem(scoreRef.current, ok);
    scoreRef.current = next;
    setScoreState(next);
  }, []);

  const addBonus = useCallback((points: number) => {
    if (points <= 0) return;
    const next = addRawPoints(scoreRef.current, points);
    scoreRef.current = next;
    setScoreState(next);
    flashKeyRef.current += 1;
    setPointsFlash({ points: Math.round(points), multiplier: 1, key: flashKeyRef.current });
  }, []);

  const captureMistake = useCallback((wrong: string, right: string, note?: string, lensId?: string) => {
    const m = makeMistake(wrong, right, note, lensId);
    setMistakes((prev) => {
      const next = mergeMistake(prev, m);
      mistakesRef.current = next;
      return next;
    });
  }, []);

  const continueToNext = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    sfx.click();
    const s = scoreRef.current;
    const elapsed =
      durationMs > 0
        ? durationMs
        : startedAtRef.current !== null
          ? Math.max(0, Math.round(Date.now() - startedAtRef.current))
          : 0;
    const total = Math.max(s.answered, totalItems);
    onComplete({
      gameId,
      score: s.score,
      correct: s.correct,
      total,
      maxStreak: s.maxStreak,
      durationMs: elapsed,
      mistakes: mistakesRef.current,
    });
  }, [durationMs, gameId, onComplete, totalItems]);

  return {
    phase,
    round,
    scoreState,
    mistakes,
    totalSeconds,
    remainingSec,
    durationMs,
    pointsFlash,
    start,
    finish,
    restart,
    continueToNext,
    recordStep,
    recordItem,
    addBonus,
    captureMistake,
  };
}
