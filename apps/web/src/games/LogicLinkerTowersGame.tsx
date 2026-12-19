/**
 * Game 7: Logic Linker Towers (logic_linker_towers)
 * Balance & stacking tower puzzle joining Claim and Second (contrast / concession / result / addition)
 * blocks with the exact linker (although, despite, however, therefore…). Wrong linkers wobble the tower;
 * right linkers lock the block and display `item.combined`.
 */
import { useCallback, useMemo, useRef, useState } from 'react';
import './games.css';
import { GameShell } from './shared/GameShell';
import { digitIndex, useGameKeys, useTimers } from './shared/hooks';
import { computeTowerStability, RELATION_META } from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize, speedBonus } from './shared/scoring';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 130, arcade: 160 };

export function LogicLinkerTowersGame({
  items,
  mode,
  timeLimitSec,
  onComplete,
  onExit,
}: GameProps<'logic_linker_towers'>) {
  const timers = useTimers();
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'logic_linker_towers',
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
  const [picked, setPicked] = useState<string | null>(null);
  const [lockedBlocks, setLockedBlocks] = useState<string[]>([]);
  const [wobbleCount, setWobbleCount] = useState(0);
  const [wobbling, setWobbling] = useState(false);

  const itemStartedRef = useRef<number>(Date.now());
  const currentItem = deck[index];

  const shuffledOptions = useMemo(() => {
    if (!currentItem) return [];
    return seededShuffle(currentItem.options, itemSeed(activeSeed, currentItem.id));
  }, [activeSeed, currentItem]);

  const resetAll = useCallback(() => {
    timers.clearAll();
    setIndex(0);
    setPicked(null);
    setLockedBlocks([]);
    setWobbleCount(0);
    setWobbling(false);
    itemStartedRef.current = Date.now();
  }, [timers]);

  const handleStart = useCallback(() => {
    resetAll();
    session.start();
  }, [resetAll, session]);

  const handleRestart = useCallback(() => {
    resetAll();
    session.restart();
  }, [resetAll, session]);

  const advance = useCallback(() => {
    timers.clearAll();
    if (index + 1 >= deck.length) {
      session.finish();
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
      setWobbling(false);
      itemStartedRef.current = Date.now();
    }
  }, [deck.length, index, session, timers]);

  const handlePickLinker = useCallback(
    (linker: string) => {
      if (!currentItem || picked !== null) return;
      setPicked(linker);
      const isRight = linker === currentItem.answer;
      if (isRight) {
        const bonus = speedBonus(Date.now() - itemStartedRef.current, 11_000, 45);
        session.recordStep(true, 100, bonus);
        session.recordItem(true);
        setLockedBlocks((prev) => [...prev, currentItem.answer]);
      } else {
        setWobbleCount((w) => w + 1);
        setWobbling(true);
        timers.after(550, () => setWobbling(false));
        session.recordStep(false);
        session.recordItem(false);
        session.captureMistake(
          `${linker} (${RELATION_META[currentItem.relation].label})`,
          currentItem.answer,
          `Combined: ${currentItem.combined}`,
        );
      }
    },
    [currentItem, picked, session, timers],
  );

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (picked === null) {
        const d = digitIndex(e.key);
        if (d >= 0 && d < shuffledOptions.length) {
          e.preventDefault();
          handlePickLinker(shuffledOptions[d]!);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const stability = computeTowerStability(lockedBlocks.length, wobbleCount);
  const relationMeta = currentItem ? RELATION_META[currentItem.relation] : null;
  const isSolved = currentItem !== undefined && picked === currentItem.answer;

  return (
    <GameShell
      gameId="logic_linker_towers"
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
      summaryExtra={
        <p className="ff-game-controls-text">
          Final tower height: <strong>{lockedBlocks.length}</strong> locked linkers · Structural stability:{' '}
          <strong>{stability}%</strong>
        </p>
      }
    >
      {currentItem && relationMeta ? (
        <div className="ff-stage-card">
          <div className="ff-stage-head">
            <span className="ff-step-pill" style={{ color: relationMeta.color }}>
              Relation · {relationMeta.label}
            </span>
            <span className="ff-game-mode-tag">
              Stability {stability}% · {lockedBlocks.length} blocks locked
            </span>
          </div>

          <div className="ff-tower-layout">
            {/* Visual Stacking Tower */}
            <aside
              className={`ff-tower-column ${wobbling ? 'is-wobble' : ''}`}
              aria-label={`Argument tower with ${lockedBlocks.length} locked blocks and ${stability}% stability`}
            >
              <div style={{ marginBottom: 'auto' }}>
                <span className="ff-clause-label">Tower Stability</span>
                <div className="ff-meter-track">
                  <div
                    className="ff-meter-fill is-politeness"
                    style={{
                      width: `${stability}%`,
                      background: stability < 55 ? 'var(--ff-coral, #E15241)' : undefined,
                    }}
                  />
                </div>
              </div>

              {lockedBlocks.length === 0 ? (
                <p className="ff-game-mode-tag" style={{ textAlign: 'center', margin: '12px 0' }}>
                  Place linkers to stack blocks
                </p>
              ) : (
                lockedBlocks
                  .slice(-6)
                  .reverse()
                  .map((blk, i) => (
                    <div key={`${blk}-${i}`} className="ff-tower-block">
                      {blk}
                    </div>
                  ))
              )}

              <div className="ff-tower-foundation" aria-hidden="true" />
            </aside>

            {/* Active Clause Assembly */}
            <div>
              <div className="ff-clause-stack">
                <div className="ff-clause-card">
                  <span className="ff-clause-label">Claim Block</span>
                  <p className="ff-clause-text">{currentItem.claim}</p>
                </div>

                <div className="ff-keystone-slot">
                  <div>
                    <span className="ff-clause-label" style={{ marginBottom: 2 }}>
                      Keystone Linker ({relationMeta.label})
                    </span>
                    <span style={{ fontSize: '0.84rem', color: 'var(--ff-muted, #556070)' }}>
                      {relationMeta.cue}
                    </span>
                  </div>
                  <strong style={{ color: 'var(--ff-indigo, #3B4CCA)', fontSize: '1.05rem' }}>
                    {picked ?? '???'}
                  </strong>
                </div>

                <div className="ff-clause-card">
                  <span className="ff-clause-label">Second Block ({relationMeta.label})</span>
                  <p className="ff-clause-text">{currentItem.second}</p>
                </div>
              </div>

              <div className="ff-opt-grid" role="group" aria-label="Linker choices">
                {shuffledOptions.map((opt, idx) => {
                  const isAnswer = opt === currentItem.answer;
                  const isPicked = opt === picked;
                  const stateCls =
                    picked !== null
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
                      disabled={picked !== null}
                      onClick={() => handlePickLinker(opt)}
                    >
                      <span className="ff-key-badge">{idx + 1}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {picked !== null ? (
                <div className={`ff-feedback-banner ${isSolved ? 'is-ok' : 'is-bad'}`}>
                  <div className="ff-feedback-copy">
                    <p className="ff-feedback-title">
                      {isSolved
                        ? `Block locked with “${currentItem.answer}”`
                        : `Tower wobbled — “${currentItem.answer}” balances this ${relationMeta.label.toLowerCase()}`}
                    </p>
                    <p className="ff-feedback-body">{currentItem.combined}</p>
                  </div>
                  <button type="button" className="ff-game-btn-primary" onClick={advance}>
                    {index + 1 >= deck.length ? 'View summary' : 'Next tier'}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </GameShell>
  );
}
