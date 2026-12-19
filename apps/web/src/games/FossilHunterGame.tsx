/**
 * Game 1: Spot the Mistake (gameId: fossil_hunter)
 * Calm, crystal-clear 2-step sentence fixer:
 *   Step 1 — Tap the word in the sentence that needs fixing (no moving belt or panic timer!)
 *   Step 2 — Pick the natural English fix from 3 clean options
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { sfx } from '../audio/procedural-sfx';
import './games.css';
import { GameShell } from './shared/GameShell';
import { digitIndex, useGameKeys, useTimers } from './shared/hooks';
import { applyFossilFix, tokenizeSentence } from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize } from './shared/scoring';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 180, arcade: 150 };

type ItemStep = 'scan' | 'fix' | 'result';

export function FossilHunterGame({ items, mode, timeLimitSec, onComplete, onExit }: GameProps<'fossil_hunter'>) {
  const timers = useTimers();

  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'fossil_hunter',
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
  const [step, setStep] = useState<ItemStep>('scan');
  const [focusIdx, setFocusIdx] = useState(-1);
  const [missIdx, setMissIdx] = useState<number | null>(null);
  const [lastWrongWord, setLastWrongWord] = useState<string | null>(null);
  const [scanMisses, setScanMisses] = useState(0);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [itemOk, setItemOk] = useState(true);
  const [showHint, setShowHint] = useState(false);

  const currentItem = deck[index];

  const tokens = useMemo(
    () => (currentItem ? tokenizeSentence(currentItem.sentence, currentItem.fossil) : []),
    [currentItem],
  );

  const shuffledOptions = useMemo(() => {
    if (!currentItem) return [];
    return seededShuffle(currentItem.options, itemSeed(activeSeed, currentItem.id));
  }, [activeSeed, currentItem]);

  const resetForItem = useCallback(
    (nextIndex: number) => {
      timers.clearAll();
      setIndex(nextIndex);
      setStep('scan');
      setFocusIdx(-1);
      setMissIdx(null);
      setLastWrongWord(null);
      setScanMisses(0);
      setPickedOption(null);
      setItemOk(true);
      setShowHint(false);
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

  const handleSelectToken = useCallback(
    (tokenIndex: number) => {
      if (!currentItem || step !== 'scan') return;
      const tok = tokens[tokenIndex];
      if (!tok) return;
      setFocusIdx(tokenIndex);

      if (tok.isFossil) {
        session.recordStep(true, 60, showHint ? 0 : 20);
        setMissIdx(null);
        setLastWrongWord(null);
        setStep('fix');
      } else {
        setItemOk(false);
        setMissIdx(tokenIndex);
        setLastWrongWord(tok.text);
        session.recordStep(false);
        const nextMisses = scanMisses + 1;
        setScanMisses(nextMisses);
        timers.after(420, () => setMissIdx(null));
        if (nextMisses >= 2) {
          session.captureMistake(
            currentItem.fossil,
            currentItem.fix === 'Ø' ? '(remove word)' : currentItem.fix,
            currentItem.explanation,
            currentItem.lensId,
          );
          setStep('fix');
        }
      }
    },
    [currentItem, scanMisses, session, showHint, step, timers, tokens],
  );

  const handleSelectFix = useCallback(
    (option: string) => {
      if (!currentItem || step !== 'fix') return;
      setPickedOption(option);
      const isRight = option === currentItem.fix;
      if (isRight) {
        session.recordStep(true, 80, 0);
        session.recordItem(itemOk);
      } else {
        setItemOk(false);
        session.recordStep(false);
        session.recordItem(false);
        session.captureMistake(
          `${currentItem.fossil} → ${option}`,
          `${currentItem.fossil} → ${currentItem.fix === 'Ø' ? '(remove word)' : currentItem.fix}`,
          currentItem.explanation,
          currentItem.lensId,
        );
      }
      setStep('result');
    },
    [currentItem, itemOk, session, step],
  );

  useEffect(() => {
    if (session.phase !== 'playing') {
      timers.clearAll();
    }
  }, [session.phase, timers]);

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (step === 'scan') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          sfx.click();
          setFocusIdx((prev) => (tokens.length > 0 ? (prev + 1) % tokens.length : 0));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          sfx.click();
          setFocusIdx((prev) => (tokens.length > 0 ? (prev <= 0 ? tokens.length - 1 : prev - 1) : 0));
        } else if ((e.key === 'Enter' || e.key === ' ') && focusIdx >= 0) {
          e.preventDefault();
          handleSelectToken(focusIdx);
        }
      } else if (step === 'fix') {
        const d = digitIndex(e.key);
        if (d >= 0 && d < shuffledOptions.length) {
          e.preventDefault();
          handleSelectFix(shuffledOptions[d]!);
        }
      } else if (step === 'result' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const repairedSentence = currentItem ? applyFossilFix(currentItem.sentence, currentItem.fossil, currentItem.fix) : '';

  return (
    <GameShell
      gameId="fossil_hunter"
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
          {/* Clear 2-Step Indicator + Hint */}
          <div className="ff-stage-head" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span
                className="ff-step-pill"
                style={{
                  background: step === 'scan' ? 'var(--ff-indigo)' : 'var(--ff-emerald-soft)',
                  color: step === 'scan' ? '#FFFFFF' : 'var(--ff-emerald)',
                  borderColor: step === 'scan' ? 'var(--ff-indigo)' : 'var(--ff-emerald-border)',
                }}
              >
                1. Find the mistake
              </span>
              <span style={{ color: 'var(--ff-muted)', fontWeight: 700 }}>→</span>
              <span
                className="ff-step-pill"
                style={{
                  background: step === 'fix' ? 'var(--ff-indigo)' : step === 'result' ? 'var(--ff-emerald-soft)' : 'var(--ff-paper)',
                  color: step === 'fix' ? '#FFFFFF' : step === 'result' ? 'var(--ff-emerald)' : 'var(--ff-muted)',
                  borderColor: step === 'fix' ? 'var(--ff-indigo)' : step === 'result' ? 'var(--ff-emerald-border)' : 'var(--ff-border)',
                }}
              >
                2. Pick the right word
              </span>
            </div>
            {step === 'scan' && !showHint ? (
              <button
                type="button"
                className="ff-game-btn-ghost"
                onClick={() => {
                  setShowHint(true);
                  sfx.click();
                }}
              >
                Show Hint
              </button>
            ) : null}
          </div>

          {/* Unmistakable, large bold primary prompt directly above the clickable words */}
          <h3
            style={{
              textAlign: 'center',
              fontSize: '1.35rem',
              fontWeight: 750,
              letterSpacing: '-0.02em',
              color: step === 'result' ? 'var(--ff-emerald)' : 'var(--ff-ink)',
              margin: '4px 0 18px',
            }}
            data-testid="spot-mistake-heading"
          >
            {step === 'scan'
              ? 'Which word has a mistake? Tap it below:'
              : step === 'fix'
                ? `Choose the right English word to replace “${currentItem.fossil}”:`
                : 'Sentence fixed!'}
          </h3>

          {/* Calm, static, large clickable sentence pills (never moves while reading!) */}
          <div
            style={{
              background: 'var(--ff-paper, #FAF8F4)',
              border: '1px solid var(--ff-border, #E7E2D8)',
              borderRadius: 14,
              padding: '26px 22px',
              marginBottom: 18,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {step === 'result' ? (
              <div className="ff-repaired-sentence" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--ff-emerald)' }}>
                {repairedSentence}
              </div>
            ) : (
              <div
                style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 8px', justifyContent: 'center' }}
                role="group"
                aria-label="Sentence words — click the word with the mistake"
              >
                {tokens.map((tok) => {
                  const lockedTarget = step === 'fix' && tok.isFossil;
                  const hinted = step === 'scan' && showHint && tok.isFossil;
                  const isFocused = step === 'scan' && tok.index === focusIdx;
                  const isMiss = missIdx === tok.index;
                  const cls = [
                    'ff-token-btn',
                    lockedTarget ? 'is-locked-fossil' : '',
                    isFocused ? 'is-focused' : '',
                    isMiss ? 'is-miss' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <button
                      key={`${tok.index}-${tok.text}`}
                      type="button"
                      className={cls}
                      style={{
                        fontSize: '1.12rem',
                        padding: '10px 15px',
                        borderRadius: 10,
                        background: hinted ? 'var(--ff-amber-soft)' : '#FFFFFF',
                        border: hinted
                          ? '2px solid var(--ff-amber)'
                          : lockedTarget
                            ? '2px solid var(--ff-coral)'
                            : '1px solid var(--ff-border-strong, #D5CEC0)',
                        boxShadow: '0 1px 2px rgba(20, 25, 35, 0.05)',
                      }}
                      disabled={step !== 'scan'}
                      onClick={() => handleSelectToken(tok.index)}
                    >
                      {tok.text}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {step !== 'scan' ? (
            <div className="ff-opt-grid" role="group" aria-label="Choose the natural fix">
              {shuffledOptions.map((opt, idx) => {
                const isAnswer = opt === currentItem.fix;
                const isPicked = opt === pickedOption;
                const stateCls =
                  step === 'result'
                    ? isAnswer
                      ? 'is-correct'
                      : isPicked
                        ? 'is-wrong'
                        : ''
                    : '';
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`ff-opt-btn ${stateCls}`}
                    disabled={step !== 'fix'}
                    onClick={() => handleSelectFix(opt)}
                  >
                    <span className="ff-key-badge">{idx + 1}</span>
                    <span>{opt === 'Ø' ? 'Remove this word' : opt}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '10px 14px',
                borderRadius: 10,
                background: lastWrongWord ? 'var(--ff-amber-soft)' : 'transparent',
                border: lastWrongWord ? '1px solid var(--ff-amber-border)' : 'none',
                color: lastWrongWord ? 'var(--ff-amber)' : 'var(--ff-muted)',
                fontSize: '0.94rem',
                fontWeight: lastWrongWord ? 600 : 500,
              }}
            >
              {lastWrongWord
                ? `“${lastWrongWord}” is already correct! Look closely for a spelling, grammar, or capital-letter slip.`
                : 'One word above has a spelling, grammar, or capital-letter mistake. Click it!'}
            </div>
          )}

          {step === 'result' ? (
            <div className={`ff-feedback-banner ${pickedOption === currentItem.fix ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {pickedOption === currentItem.fix
                    ? 'Spot on!'
                    : `Natural English: ${currentItem.fix === 'Ø' ? `Remove "${currentItem.fossil}"` : currentItem.fix}`}
                </p>
                <p className="ff-feedback-body">{currentItem.explanation}</p>
              </div>
              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= deck.length ? 'See Results →' : 'Next Sentence →'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </GameShell>
  );
}
