/**
 * Game 2: Verb Match (-ing or to) (gameId: verb_magnet)
 * Calm, intuitive 2-step verb pattern practice:
 *   Step 1 — Pick whether the verb takes "-ing" or "to + verb" (no falling card or panic timer!)
 *   Step 2 — Complete a natural everyday sentence with the right form
 */
import { useCallback, useMemo, useState } from 'react';
import './games.css';
import { GameShell } from './shared/GameShell';
import { digitIndex, useGameKeys } from './shared/hooks';
import { buildVerbComplementOptions, fillVerbGap } from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize } from './shared/scoring';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 180, arcade: 160 };

type Stage = 'choose_pattern' | 'fill_sentence' | 'result';

export function VerbMagnetGame({ items, mode, timeLimitSec, onComplete, onExit }: GameProps<'verb_magnet'>) {
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'verb_magnet',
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
  const [stage, setStage] = useState<Stage>('choose_pattern');
  const [patternPicked, setPatternPicked] = useState<'ing' | 'to' | null>(null);
  const [gapPicked, setGapPicked] = useState<string | null>(null);
  const [itemClean, setItemClean] = useState(true);

  const currentItem = deck[index];

  const gapOptions = useMemo(() => {
    if (!currentItem) return [];
    return buildVerbComplementOptions(currentItem, itemSeed(activeSeed, currentItem.id));
  }, [activeSeed, currentItem]);

  const resetItem = useCallback((nextIndex: number) => {
    setIndex(nextIndex);
    setStage('choose_pattern');
    setPatternPicked(null);
    setGapPicked(null);
    setItemClean(true);
  }, []);

  const handleStart = useCallback(() => {
    resetItem(0);
    session.start();
  }, [resetItem, session]);

  const handleRestart = useCallback(() => {
    resetItem(0);
    session.restart();
  }, [resetItem, session]);

  const advance = useCallback(() => {
    if (index + 1 >= deck.length) {
      session.finish();
    } else {
      resetItem(index + 1);
    }
  }, [deck.length, index, resetItem, session]);

  const choosePattern = useCallback(
    (pole: 'ing' | 'to') => {
      if (!currentItem || stage !== 'choose_pattern') return;
      setPatternPicked(pole);
      const ok = pole === currentItem.magnet;
      if (ok) {
        session.recordStep(true, 65, 15);
      } else {
        setItemClean(false);
        session.recordStep(false);
        const wrongLabel = pole === 'ing' ? '-ing' : 'to + verb';
        const rightLabel = currentItem.magnet === 'ing' ? '-ing' : 'to + verb';
        session.captureMistake(
          `${currentItem.verb} + ${wrongLabel}`,
          `${currentItem.verb} + ${rightLabel}`,
          `Example: ${fillVerbGap(currentItem.sentence, currentItem.answer)}`,
        );
      }
      setStage('fill_sentence');
    },
    [currentItem, session, stage],
  );

  const chooseGap = useCallback(
    (option: string) => {
      if (!currentItem || stage !== 'fill_sentence') return;
      setGapPicked(option);
      const ok = option === currentItem.answer;
      const finalClean = itemClean && ok;
      if (ok) {
        session.recordStep(true, 75, 0);
        session.recordItem(finalClean);
      } else {
        setItemClean(false);
        session.recordStep(false);
        session.recordItem(false);
        session.captureMistake(
          `${currentItem.verb} ${option}`,
          `${currentItem.verb} ${currentItem.answer}`,
          `Natural sentence: ${fillVerbGap(currentItem.sentence, currentItem.answer)}`,
        );
      }
      setStage('result');
    },
    [currentItem, itemClean, session, stage],
  );

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (stage === 'choose_pattern') {
        if (e.key === 'ArrowLeft' || e.key === '1') {
          e.preventDefault();
          choosePattern('ing');
        } else if (e.key === 'ArrowRight' || e.key === '2') {
          e.preventDefault();
          choosePattern('to');
        }
      } else if (stage === 'fill_sentence') {
        const d = digitIndex(e.key);
        if (d >= 0 && d < gapOptions.length) {
          e.preventDefault();
          chooseGap(gapOptions[d]!);
        }
      } else if (stage === 'result' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const completedSentence = currentItem ? fillVerbGap(currentItem.sentence, currentItem.answer) : '';

  return (
    <GameShell
      gameId="verb_magnet"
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
      {currentItem ? (
        <div className="ff-stage-card" style={{ padding: '26px 28px' }}>
          <div className="ff-stage-head">
            <span className="ff-step-pill">
              {stage === 'choose_pattern'
                ? 'Step 1 of 2 · Choose the right pattern'
                : stage === 'fill_sentence'
                  ? 'Step 2 of 2 · Complete the sentence'
                  : 'Pattern mastered!'}
            </span>
          </div>

          {stage === 'choose_pattern' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
              <div style={{ textAlign: 'center', padding: '14px 0 4px' }}>
                <span className="ff-muted" style={{ fontSize: '0.9rem', display: 'block', marginBottom: 8 }}>
                  Which form normally comes after this verb?
                </span>
                <div
                  style={{
                    display: 'inline-block',
                    fontSize: '1.85rem',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    padding: '12px 32px',
                    borderRadius: 14,
                    background: 'var(--ff-indigo-soft)',
                    border: '2px solid var(--ff-indigo-border)',
                    color: 'var(--ff-indigo)',
                  }}
                >
                  {currentItem.verb}
                </div>
              </div>

              <div className="ff-magnet-poles" style={{ width: '100%' }}>
                <button type="button" className="ff-pole-btn is-ing" onClick={() => choosePattern('ing')}>
                  <span className="ff-pole-title">verb + -ing</span>
                  <span className="ff-pole-sub">Example: enjoy reading, like walking</span>
                </button>
                <button type="button" className="ff-pole-btn is-to" onClick={() => choosePattern('to')}>
                  <span className="ff-pole-title">to + verb</span>
                  <span className="ff-pole-sub">Example: want to travel, plan to visit</span>
                </button>
              </div>
            </div>
          ) : null}

          {stage === 'fill_sentence' ? (
            <div>
              {patternPicked !== null && patternPicked !== currentItem.magnet ? (
                <div className="ff-banner ff-banner-warn" style={{ marginBottom: 14, fontSize: '0.9rem' }}>
                  Tip: <strong>{currentItem.verb}</strong> actually pairs with{' '}
                  <strong>{currentItem.magnet === 'ing' ? 'verb + -ing' : 'to + verb'}</strong>. Now pick the right word below:
                </div>
              ) : null}

              <p className="ff-gap-sentence" style={{ fontSize: '1.2rem', marginBottom: 18 }}>
                {currentItem.sentence.split('___')[0]}
                <span className="ff-gap-slot">
                  {currentItem.magnet === 'ing' ? '___ -ing' : 'to ___'}
                </span>
                {currentItem.sentence.split('___')[1]}
              </p>

              <div className="ff-opt-grid" role="group" aria-label="Sentence options">
                {gapOptions.map((opt, idx) => (
                  <button key={opt} type="button" className="ff-opt-btn" onClick={() => chooseGap(opt)}>
                    <span className="ff-key-badge">{idx + 1}</span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {stage === 'result' ? (
            <div className={`ff-feedback-banner ${gapPicked === currentItem.answer ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {gapPicked === currentItem.answer
                    ? `Nice! "${currentItem.verb} ${currentItem.answer}"`
                    : `Natural form: "${currentItem.verb} ${currentItem.answer}"`}
                </p>
                <p className="ff-feedback-body">{completedSentence}</p>
              </div>
              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= deck.length ? 'See Results →' : 'Next Verb →'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </GameShell>
  );
}
