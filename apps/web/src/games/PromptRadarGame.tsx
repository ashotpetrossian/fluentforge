/**
 * Game 4: Prompt Radar (prompt_radar)
 * Step 1: Lock the interviewer's Time/Intent Radar badge (highlights `item.signal` in the question).
 * Step 2: Assemble the matching reply by clicking `replyChunks` in order while dodging `distractorChunks`.
 */
import { useCallback, useMemo, useRef, useState } from 'react';
import type { Intent } from '@fluentforge/curriculum';
import { sfx } from '../audio/procedural-sfx';
import { INTENT_LABELS } from '../lib/format';
import { INTENT_FRAMES } from '../lib/radar';
import './games.css';
import { GameShell } from './shared/GameShell';
import { digitIndex, useGameKeys, useTimers } from './shared/hooks';
import {
  buildIntentOptions,
  buildReplyChunkPool,
  splitSignalRuns,
  type ReplyChunkTile,
} from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize, speedBonus } from './shared/scoring';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 150, arcade: 180 };

type RadarStep = 'intent' | 'reply' | 'result';

export function PromptRadarGame({ items, mode, timeLimitSec, onComplete, onExit }: GameProps<'prompt_radar'>) {
  const timers = useTimers();
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'prompt_radar',
    mode,
    timeLimitSec,
    timeDefaults: TIME_DEFAULTS,
    totalItems: deckCount,
    onComplete,
  });

  const activeSeed = useMemo(
    () => (session.round === 1 ? initialSeed : roundSeed(items.map((i) => i.id), session.round)),
    [initialSeed, items, session.round],
  );

  const deck = useMemo(
    () => seededShuffle(items, activeSeed).slice(0, deckCount),
    [items, activeSeed, deckCount],
  );

  const [index, setIndex] = useState(0);
  const [step, setStep] = useState<RadarStep>('intent');
  const [intentClean, setIntentClean] = useState(true);
  const [wrongIntent, setWrongIntent] = useState<Intent | null>(null);
  const [selectedTiles, setSelectedTiles] = useState<ReplyChunkTile[]>([]);
  const [hitDistractorId, setHitDistractorId] = useState<string | null>(null);
  const [distractorWarning, setDistractorWarning] = useState<string | null>(null);
  const [replyClean, setReplyClean] = useState(true);
  const [replyPassed, setReplyPassed] = useState(false);

  const stepStartedRef = useRef<number>(Date.now());
  const currentItem = deck[index];

  const intentChoices = useMemo(() => {
    if (!currentItem) return [];
    return buildIntentOptions(currentItem.intent, itemSeed(activeSeed, currentItem.id));
  }, [activeSeed, currentItem]);

  const chunkPool = useMemo(() => {
    if (!currentItem) return [];
    return buildReplyChunkPool(
      currentItem.replyChunks,
      currentItem.distractorChunks,
      itemSeed(activeSeed ^ 0x4242, currentItem.id),
    );
  }, [activeSeed, currentItem]);

  const signalRuns = useMemo(
    () => (currentItem ? splitSignalRuns(currentItem.question, currentItem.signal) : []),
    [currentItem],
  );

  const resetForItem = useCallback(
    (nextIndex: number) => {
      timers.clearAll();
      setIndex(nextIndex);
      setStep('intent');
      setIntentClean(true);
      setWrongIntent(null);
      setSelectedTiles([]);
      setHitDistractorId(null);
      setDistractorWarning(null);
      setReplyClean(true);
      setReplyPassed(false);
      stepStartedRef.current = Date.now();
    },
    [timers],
  );

  const handleStart = useCallback(() => {
    resetForItem(0);
    session.start();
  }, [resetForItem, session]);

  const handleRestart = useCallback(() => {
    resetForItem(0);
    session.restart();
  }, [resetForItem, session]);

  const advance = useCallback(() => {
    timers.clearAll();
    if (index + 1 >= deck.length) {
      session.finish();
    } else {
      resetForItem(index + 1);
    }
  }, [deck.length, index, resetForItem, session, timers]);

  const handlePickIntent = useCallback(
    (intent: Intent) => {
      if (!currentItem || step !== 'intent') return;
      if (intent === currentItem.intent) {
        const bonus = speedBonus(Date.now() - stepStartedRef.current, 9_000, 40);
        session.recordStep(true, 70, bonus);
        setWrongIntent(null);
        stepStartedRef.current = Date.now();
        setStep('reply');
      } else {
        setIntentClean(false);
        setWrongIntent(intent);
        session.recordStep(false);
        session.captureMistake(
          `${INTENT_LABELS[intent]} for "${currentItem.signal}"`,
          `${INTENT_LABELS[currentItem.intent]}`,
          `Signal "${currentItem.signal}" calls for ${INTENT_FRAMES[currentItem.intent].tense}.`,
        );
        // Unlock reply stage after short glance so learner still builds the matching reply
        timers.after(750, () => {
          stepStartedRef.current = Date.now();
          setStep('reply');
        });
      }
    },
    [currentItem, session, step, timers],
  );

  const handleClickChunk = useCallback(
    (tile: ReplyChunkTile) => {
      if (!currentItem || step !== 'reply') return;
      if (tile.isDistractor) {
        setReplyClean(false);
        setHitDistractorId(tile.id);
        setDistractorWarning(`Distractor dodged fail: "${tile.text}" breaks the ${INTENT_FRAMES[currentItem.intent].tense} frame.`);
        session.recordStep(false);
        session.captureMistake(
          tile.text,
          currentItem.replyChunks.join(' '),
          `Match the prompt signal "${currentItem.signal}" (${INTENT_FRAMES[currentItem.intent].tense}).`,
        );
        timers.after(450, () => setHitDistractorId(null));
        return;
      }

      if (selectedTiles.some((t) => t.id === tile.id)) return;
      sfx.click();
      setDistractorWarning(null);
      const next = [...selectedTiles, tile];
      setSelectedTiles(next);

      if (next.length === currentItem.replyChunks.length) {
        const exactOrder = next.every((t, idx) => t.text === currentItem.replyChunks[idx]);
        if (exactOrder) {
          const bonus = speedBonus(Date.now() - stepStartedRef.current, 14_000, 40);
          session.recordStep(true, 90, bonus);
          session.recordItem(intentClean && replyClean);
          setReplyPassed(true);
        } else {
          session.recordStep(false);
          session.recordItem(false);
          session.captureMistake(
            next.map((t) => t.text).join(' '),
            currentItem.replyChunks.join(' '),
            `Follow the natural reply flow for "${currentItem.signal}".`,
          );
          setReplyPassed(false);
        }
        setStep('result');
      }
    },
    [currentItem, intentClean, replyClean, selectedTiles, session, step, timers],
  );

  const handleRemoveTrayChunk = useCallback(
    (tileId: string) => {
      if (step !== 'reply') return;
      sfx.click();
      setSelectedTiles((prev) => prev.filter((t) => t.id !== tileId));
    },
    [step],
  );

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (step === 'intent') {
        const d = digitIndex(e.key);
        if (d >= 0 && d < intentChoices.length) {
          e.preventDefault();
          handlePickIntent(intentChoices[d]!);
        }
      } else if (step === 'reply') {
        if (e.key === 'Backspace') {
          e.preventDefault();
          setSelectedTiles((prev) => prev.slice(0, -1));
        }
      } else if (step === 'result' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const frame = currentItem ? INTENT_FRAMES[currentItem.intent] : null;

  return (
    <GameShell
      gameId="prompt_radar"
      mode={mode}
      phase={session.phase}
      scoreState={session.scoreState}
      remainingSec={session.remainingSec}
      totalSeconds={session.totalSeconds}
      durationMs={session.durationMs}
      progressCurrent={index}
      progressTotal={deck.length}
      mistakes={session.mistakes}
      pointsFlash={session.pointsFlash}
      onStart={handleStart}
      onFinish={session.finish}
      onRestart={handleRestart}
      onContinue={session.continueToNext}
      onExit={onExit}
    >
      {currentItem && frame ? (
        <div className="ff-stage-card">
          <div className="ff-stage-head">
            <span className="ff-step-pill">
              {step === 'intent'
                ? 'Step 1 · Lock the Time/Intent Radar badge'
                : step === 'reply'
                  ? 'Step 2 · Build the matching reply (dodge distractors)'
                  : 'Prompt answered'}
            </span>
            <span className="ff-game-mode-tag">
              {step === 'intent'
                ? 'Keys 1–4 or Click'
                : step === 'reply'
                  ? `${selectedTiles.length} / ${currentItem.replyChunks.length} chunks`
                  : 'Enter for next'}
            </span>
          </div>

          <div className="ff-radar-console">
            <div className={`ff-radar-dial ${step !== 'intent' ? 'is-locked' : ''}`} aria-hidden="true">
              <div className="ff-radar-sweep" />
            </div>
            <div>
              <p className="ff-radar-question">
                {step === 'intent'
                  ? currentItem.question
                  : signalRuns.map((run, idx) =>
                      run.isSignal ? (
                        <mark key={idx} className="ff-signal-mark">
                          {run.text}
                        </mark>
                      ) : (
                        <span key={idx}>{run.text}</span>
                      ),
                    )}
              </p>
              {step !== 'intent' ? (
                <div className="ff-intent-frame-chip">
                  <strong>Locked:</strong> {INTENT_LABELS[currentItem.intent]} · Target frame: {frame.tense}
                </div>
              ) : null}
            </div>
          </div>

          {step === 'intent' ? (
            <div className="ff-opt-grid" role="group" aria-label="Time and intent choices">
              {intentChoices.map((intent, idx) => {
                const isWrong = wrongIntent === intent;
                const isRevealed = wrongIntent !== null && intent === currentItem.intent;
                return (
                  <button
                    key={intent}
                    type="button"
                    className={`ff-opt-btn ${isWrong ? 'is-wrong' : isRevealed ? 'is-correct' : ''}`}
                    disabled={wrongIntent !== null}
                    onClick={() => handlePickIntent(intent)}
                  >
                    <span className="ff-key-badge">{idx + 1}</span>
                    <span>{INTENT_LABELS[intent]}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {step === 'reply' ? (
            <div>
              <div className="ff-chunk-tray" aria-label="Assembled reply">
                {selectedTiles.length === 0 ? (
                  <span className="ff-game-mode-tag">
                    Click {currentItem.replyChunks.length} matching chunks in order to answer…
                  </span>
                ) : (
                  selectedTiles.map((tile) => (
                    <button
                      key={`sel-${tile.id}`}
                      type="button"
                      className="ff-chunk-btn is-in-tray"
                      onClick={() => handleRemoveTrayChunk(tile.id)}
                      title="Click to remove"
                    >
                      {tile.text}
                    </button>
                  ))
                )}
              </div>

              {distractorWarning ? (
                <p className="ff-game-controls-text" style={{ color: 'var(--ff-coral, #E15241)', marginBottom: 10 }}>
                  {distractorWarning}
                </p>
              ) : null}

              <div className="ff-chunk-pool" role="group" aria-label="Available reply chunks">
                {chunkPool.map((tile) => {
                  const chosen = selectedTiles.some((t) => t.id === tile.id);
                  const hitBad = hitDistractorId === tile.id;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      className={`ff-chunk-btn ${hitBad ? 'is-distractor-hit' : ''}`}
                      disabled={chosen}
                      style={chosen ? { opacity: 0.35 } : undefined}
                      onClick={() => handleClickChunk(tile)}
                    >
                      {tile.text}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {step === 'result' ? (
            <div className={`ff-feedback-banner ${replyPassed ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {replyPassed ? 'Exact prompt-matched reply!' : 'Check the clean reply sequence:'}
                </p>
                <p className="ff-feedback-body">{currentItem.replyChunks.join(' ')}</p>
              </div>
              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= deck.length ? 'View summary' : 'Next question'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </GameShell>
  );
}
