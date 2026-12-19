/**
 * Shared HUD, Start screen, and Summary screen wrapper for all 8 FluentForge games.
 * Preserves all E2E DOM hooks:
 *   - data-testid="game-<gameId>" (root)
 *   - data-testid="game-score", "game-streak", "game-timer" (HUD)
 *   - data-testid="game-start", "game-finish", "game-continue"
 */
import { useState, type CSSProperties, type ReactNode } from 'react';
import type { GameId, Mistake } from '@fluentforge/curriculum';
import { sfx } from '../../audio/procedural-sfx';
import '../games.css';
import { GAME_META } from '../meta';
import { useGameKeys } from './hooks';
import {
  accuracyPct,
  formatClock,
  performanceLabel,
  streakMultiplier,
  type GameMode,
  type ScoreState,
} from './scoring';
import type { GamePhase, PointsFlash } from './useGameSession';

const QUICK_EXAMPLES: Record<GameId, { cue: string; answer: string }> = {
  fossil_hunter: { cue: 'My brother is a [menager].', answer: 'Tap "menager" → choose "manager"' },
  verb_magnet: { cue: 'Verb: enjoy', answer: 'Pick "-ing" → "enjoy reading"' },
  spell_xray: { cue: 'Hear the word + brief flash', answer: 'Type the clean spelling' },
  prompt_radar: { cue: '“Where did you go?” → Past', answer: 'Build the reply chunk by chunk' },
  preposition_bridge: { cue: 'I work ___ a designer.', answer: 'Pick "as" to complete the gap' },
  minimal_pair_duel: { cue: 'Listen: "plan" or "pen"?', answer: 'Tap the word you heard' },
  logic_linker_towers: { cue: 'It rained, ___ we walked.', answer: 'Pick "but" to connect ideas' },
  marketplace_boss: { cue: '“Mind if I sit here?”', answer: 'Choose the warmest natural reply' },
};

export interface GameShellProps {
  gameId: GameId;
  mode: GameMode;
  phase: GamePhase;
  scoreState: ScoreState;
  remainingSec: number;
  totalSeconds: number;
  durationMs: number;
  progressCurrent: number;
  progressTotal: number;
  mistakes: readonly Mistake[];
  pointsFlash?: PointsFlash | null;
  onStart: () => void;
  onFinish: () => void;
  onRestart?: () => void;
  onContinue: () => void;
  onExit?: () => void;
  startExtra?: ReactNode;
  hudExtra?: ReactNode;
  summaryExtra?: ReactNode;
  children: ReactNode;
}

export function GameShell({
  gameId,
  mode,
  phase,
  scoreState,
  remainingSec,
  totalSeconds,
  durationMs,
  progressCurrent,
  progressTotal,
  mistakes,
  pointsFlash,
  onStart,
  onFinish,
  onRestart,
  onContinue,
  onExit,
  startExtra,
  hudExtra,
  summaryExtra,
  children,
}: GameShellProps) {
  const meta = GAME_META[gameId];
  const example = QUICK_EXAMPLES[gameId];
  const [muted, setMuted] = useState<boolean>(() => sfx.isMuted());

  const toggleMute = () => {
    const next = !muted;
    sfx.setMuted(next);
    setMuted(next);
    if (!next) sfx.click();
  };

  useGameKeys(
    (e) => {
      if (e.key === 'Enter' && progressTotal > 0) {
        e.preventDefault();
        onStart();
      }
    },
    phase === 'start',
  );

  const mult = streakMultiplier(scoreState.streak);
  const timerLow = mode === 'arcade' && phase === 'playing' && remainingSec <= 10;
  const pctDone = progressTotal > 0 ? Math.min(100, Math.round((progressCurrent / progressTotal) * 100)) : 0;
  const summaryTotal = Math.max(scoreState.answered, progressTotal);
  const acc = accuracyPct(scoreState.correct, summaryTotal);

  return (
    <section
      className="ff-game"
      data-testid={`game-${gameId}`}
      style={{ '--ff-game-accent': meta.accent } as CSSProperties}
      aria-label={meta.title}
    >
      {/* Calm, Clear HUD Bar */}
      <header className="ff-game-hud">
        <div className="ff-game-hud-brand">
          <span className="ff-game-accent-dot" aria-hidden="true" />
          <div>
            <h2 className="ff-game-title">{meta.title}</h2>
            <span className="ff-game-mode-tag">
              {mode === 'lesson' ? 'Lesson Practice' : 'Arcade Challenge'}
            </span>
          </div>
        </div>

        <div className="ff-game-hud-metrics" role="status" aria-live="polite">
          <div className="ff-game-metric">
            <span className="ff-game-metric-label">Score</span>
            <strong className="ff-game-metric-value" data-testid="game-score">
              {scoreState.score}
            </strong>
            {pointsFlash ? (
              <span key={pointsFlash.key} className="ff-game-points-pop" aria-hidden="true">
                +{pointsFlash.points}
              </span>
            ) : null}
          </div>

          <div className="ff-game-metric">
            <span className="ff-game-metric-label">Streak</span>
            <strong className="ff-game-metric-value" data-testid="game-streak">
              {scoreState.streak}
            </strong>
            {mult > 1 ? <span className="ff-game-mult-badge">×{mult}</span> : null}
          </div>

          <div className={`ff-game-metric ${timerLow ? 'is-low' : ''}`}>
            <span className="ff-game-metric-label">Time</span>
            <strong className="ff-game-metric-value ff-mono" data-testid="game-timer">
              {formatClock(remainingSec)}
            </strong>
          </div>
        </div>

        <div className="ff-game-hud-actions">
          {hudExtra}
          <button
            type="button"
            className="ff-game-btn-ghost"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? 'Unmute game sound effects' : 'Mute game sound effects'}
          >
            {muted ? 'SFX Off' : 'SFX On'}
          </button>

          {phase !== 'summary' ? (
            <button
              type="button"
              className="ff-game-btn-finish"
              data-testid="game-finish"
              onClick={onFinish}
            >
              Finish round
            </button>
          ) : null}

          {onExit && phase !== 'playing' ? (
            <button type="button" className="ff-game-btn-ghost" onClick={onExit}>
              Exit
            </button>
          ) : null}
        </div>
      </header>

      {/* Instant 2-Second Start Screen with Visual Example */}
      {phase === 'start' ? (
        <div className="ff-game-start-card" style={{ textAlign: 'center', padding: '32px 28px' }}>
          <p className="ff-game-kicker">
            {progressTotal} {progressTotal === 1 ? 'question' : 'questions'} · Calm Pace ({formatClock(totalSeconds)})
          </p>
          <h3 className="ff-game-start-heading">{meta.title}</h3>
          <p className="ff-game-start-tagline" style={{ maxWidth: 520, margin: '0 auto 18px' }}>
            {meta.tagline}
          </p>

          <div
            className="ff-game-controls-box"
            style={{ maxWidth: 520, margin: '0 auto 22px', textAlign: 'left', padding: '14px 18px' }}
          >
            <span className="ff-game-controls-label">Quick Example</span>
            <p style={{ margin: '4px 0 0', fontSize: '0.94rem', color: 'var(--ff-ink)' }}>
              <strong>{example.cue}</strong> <span style={{ color: 'var(--ff-muted)' }}>→</span>{' '}
              <span style={{ color: 'var(--ff-emerald)', fontWeight: 600 }}>{example.answer}</span>
            </p>
          </div>

          {startExtra ? <div className="ff-game-start-extra">{startExtra}</div> : null}

          <div className="ff-game-start-actions" style={{ justifyContent: 'center' }}>
            {progressTotal > 0 ? (
              <button
                type="button"
                className="ff-game-btn-primary"
                style={{ padding: '13px 30px', fontSize: '1rem' }}
                data-testid="game-start"
                onClick={onStart}
              >
                Play Now
              </button>
            ) : (
              <p className="ff-game-empty-note">No items in this round yet. Click Finish to continue.</p>
            )}
          </div>
        </div>
      ) : null}

      {/* Active Gameplay Stage */}
      {phase === 'playing' ? (
        <div className="ff-game-stage">
          <div className="ff-game-progress-bar" aria-label={`Question ${Math.min(progressCurrent + 1, progressTotal)} of ${progressTotal}`}>
            <div className="ff-game-progress-track">
              <div className="ff-game-progress-fill" style={{ width: `${pctDone}%` }} />
            </div>
            <span className="ff-game-progress-count ff-mono">
              {Math.min(progressCurrent + 1, Math.max(1, progressTotal))} / {Math.max(1, progressTotal)}
            </span>
          </div>
          {children}
        </div>
      ) : null}

      {/* Friendly Summary Screen */}
      {phase === 'summary' ? (
        <div className="ff-game-summary-card" role="region" aria-label="Round summary">
          <div className="ff-game-summary-head">
            <span className="ff-game-kicker">Round Complete</span>
            <h3 className="ff-game-summary-title">{performanceLabel(acc)}</h3>
          </div>

          <div className="ff-game-kpi-grid">
            <div className="ff-game-kpi">
              <span className="ff-game-kpi-label">Score</span>
              <strong className="ff-game-kpi-value">{scoreState.score}</strong>
            </div>
            <div className="ff-game-kpi">
              <span className="ff-game-kpi-label">Accuracy</span>
              <strong className="ff-game-kpi-value">{acc}%</strong>
            </div>
            <div className="ff-game-kpi">
              <span className="ff-game-kpi-label">Solved</span>
              <strong className="ff-game-kpi-value">
                {scoreState.correct} / {summaryTotal}
              </strong>
            </div>
            <div className="ff-game-kpi">
              <span className="ff-game-kpi-label">Best Streak</span>
              <strong className="ff-game-kpi-value">
                {scoreState.maxStreak} · {formatClock(Math.round(durationMs / 1000))}
              </strong>
            </div>
          </div>

          {summaryExtra ? <div className="ff-game-summary-extra">{summaryExtra}</div> : null}

          <div className="ff-game-mistakes-panel">
            <div className="ff-game-mistakes-head">
              <h4>Saved to Review Deck</h4>
              <span className="ff-game-mistakes-badge">
                {mistakes.length === 0
                  ? 'All clear!'
                  : `${mistakes.length} ${mistakes.length === 1 ? 'card' : 'cards'} added`}
              </span>
            </div>

            {mistakes.length === 0 ? (
              <p className="ff-game-clean-msg">
                Clean round — every phrase looked natural and accurate.
              </p>
            ) : (
              <ul className="ff-game-mistakes-list">
                {mistakes.map((m, idx) => (
                  <li key={`${m.wrong}-${m.right}-${idx}`} className="ff-game-mistake-row">
                    <div className="ff-game-mistake-pair">
                      <span className="ff-game-mistake-wrong">{m.wrong}</span>
                      <span className="ff-game-mistake-arrow" aria-hidden="true">→</span>
                      <span className="ff-game-mistake-right">{m.right}</span>
                    </div>
                    {m.note ? <p className="ff-game-mistake-note">{m.note}</p> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="ff-game-summary-actions">
            {onRestart && progressTotal > 0 ? (
              <button type="button" className="ff-game-btn-secondary" onClick={onRestart}>
                Play again
              </button>
            ) : null}
            <button
              type="button"
              className="ff-game-btn-primary"
              data-testid="game-continue"
              onClick={onContinue}
            >
              Continue →
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
