/**
 * Game 5: Preposition Bridge (preposition_bridge)
 * 2D isometric route puzzle (SVG islands + bridge gap). Select the exact connector tile
 * (as a, at, in, for, since, Ø, a, the, passive verbs…) via click or keys 1–5;
 * an animated traveler crosses the bridge when the exact tile locks in.
 */
import { useCallback, useMemo, useRef, useState } from 'react';
import './games.css';
import { GameShell } from './shared/GameShell';
import { digitIndex, useGameKeys } from './shared/hooks';
import { buildBridgeSentence, splitBridgeGap } from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize, speedBonus } from './shared/scoring';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 120, arcade: 150 };

export function PrepositionBridgeGame({
  items,
  mode,
  timeLimitSec,
  onComplete,
  onExit,
}: GameProps<'preposition_bridge'>) {
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'preposition_bridge',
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
  const itemStartedAtRef = useRef<number>(Date.now());

  const currentItem = deck[index];

  const shuffledOptions = useMemo(() => {
    if (!currentItem) return [];
    return seededShuffle(currentItem.options, itemSeed(activeSeed, currentItem.id));
  }, [activeSeed, currentItem]);

  const resetForItem = useCallback((nextIndex: number) => {
    setIndex(nextIndex);
    setPicked(null);
    itemStartedAtRef.current = Date.now();
  }, []);

  const handleStart = useCallback(() => {
    resetForItem(0);
    session.start();
  }, [resetForItem, session]);

  const handleRestart = useCallback(() => {
    resetForItem(0);
    session.restart();
  }, [resetForItem, session]);

  const advance = useCallback(() => {
    if (index + 1 >= deck.length) {
      session.finish();
    } else {
      resetForItem(index + 1);
    }
  }, [deck.length, index, resetForItem, session]);

  const handleChooseTile = useCallback(
    (tile: string) => {
      if (!currentItem || picked !== null) return;
      setPicked(tile);
      const isRight = tile === currentItem.answer;
      if (isRight) {
        const bonus = speedBonus(Date.now() - itemStartedAtRef.current, 10_000, 45);
        session.recordStep(true, 95, bonus);
        session.recordItem(true);
      } else {
        session.recordStep(false);
        session.recordItem(false);
        session.captureMistake(
          buildBridgeSentence(currentItem.sentence, tile),
          buildBridgeSentence(currentItem.sentence, currentItem.answer),
          currentItem.explanation,
        );
      }
    },
    [currentItem, picked, session],
  );

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (picked === null) {
        const d = digitIndex(e.key);
        if (d >= 0 && d < shuffledOptions.length) {
          e.preventDefault();
          handleChooseTile(shuffledOptions[d]!);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const [leftPart, rightPart] = currentItem ? splitBridgeGap(currentItem.sentence) : ['', ''];
  const isSolved = currentItem !== undefined && picked === currentItem.answer;
  const isWrong = currentItem !== undefined && picked !== null && picked !== currentItem.answer;
  const travelerShiftX = isSolved ? 320 : isWrong ? 88 : 0;

  return (
    <GameShell
      gameId="preposition_bridge"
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
        <div className="ff-stage-card">
          <div className="ff-stage-head">
            <span className="ff-step-pill">
              {picked === null
                ? 'Drop the exact connector tile into the bridge gap'
                : isSolved
                  ? 'Route connected — traveler crossed!'
                  : 'Bridge blocked — inspect the correct connector'}
            </span>
            <span className="ff-game-mode-tag">
              {picked === null ? `Keys 1–${shuffledOptions.length} or Click` : 'Enter for next'}
            </span>
          </div>

          {/* 2D Isometric Route Puzzle SVG */}
          <div className="ff-bridge-canvas">
            <svg
              className="ff-bridge-svg"
              viewBox="0 0 560 180"
              role="img"
              aria-label="Isometric bridge route puzzle between two islands"
            >
              <title>Isometric connector bridge puzzle</title>
              {/* Soft water channel */}
              <rect x="0" y="112" width="560" height="68" rx="10" fill="#E9EFF9" />
              <line x1="210" y1="138" x2="270" y2="138" stroke="#1D4ED8" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="292" y1="152" x2="346" y2="152" stroke="#1D4ED8" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />

              {/* Left isometric island */}
              <polygon points="18,118 192,118 214,96 42,96" fill="#FFFFFF" stroke="#141923" strokeWidth="2" />
              <polygon points="18,118 192,118 192,144 18,144" fill="#E7E2D8" stroke="#141923" strokeWidth="2" />
              <polygon points="192,118 214,96 214,122 192,144" fill="#CFC8BA" stroke="#141923" strokeWidth="2" />
              <rect x="46" y="76" width="108" height="20" rx="5" fill="#3B4CCA" fillOpacity="0.14" stroke="#3B4CCA" strokeWidth="1.5" />
              <text x="100" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3B4CCA">
                DEPARTURE
              </text>

              {/* Right isometric island */}
              <polygon points="346,118 520,118 542,96 368,96" fill="#FFFFFF" stroke="#141923" strokeWidth="2" />
              <polygon points="346,118 520,118 520,144 346,144" fill="#E7E2D8" stroke="#141923" strokeWidth="2" />
              <polygon points="520,118 542,96 542,122 520,144" fill="#CFC8BA" stroke="#141923" strokeWidth="2" />
              <rect x="404" y="76" width="110" height="20" rx="5" fill="#15803D" fillOpacity="0.14" stroke="#15803D" strokeWidth="1.5" />
              <text x="459" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">
                DESTINATION
              </text>

              {/* Bridge deck slot */}
              <polygon
                points="204,114 356,114 374,98 222,98"
                fill={
                  isSolved
                    ? 'rgba(21, 128, 61, 0.22)'
                    : isWrong
                      ? 'rgba(225, 82, 65, 0.22)'
                      : 'rgba(217, 119, 6, 0.14)'
                }
                stroke={isSolved ? '#15803D' : isWrong ? '#E15241' : '#D97706'}
                strokeWidth="2.5"
                strokeDasharray={picked === null ? '7 5' : undefined}
              />
              {/* Placed tile label on bridge */}
              <text
                x="289"
                y="110"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill={isSolved ? '#15803D' : isWrong ? '#E15241' : '#D97706'}
              >
                {picked === null ? '? TILE ?' : picked === 'Ø' ? 'Ø (zero)' : picked}
              </text>

              {/* Traveler marker crossing the bridge */}
              <g
                className="ff-bridge-traveler"
                style={{ transform: `translateX(${travelerShiftX}px)` }}
              >
                <circle cx="112" cy="54" r="9" fill="#141923" />
                <path d="M100 94 L104 66 L120 66 L124 94 Z" fill="#3B4CCA" stroke="#141923" strokeWidth="2" />
                <circle cx="112" cy="74" r="3" fill="#FAF8F4" />
              </g>
            </svg>
          </div>

          <p className="ff-gap-sentence">
            {leftPart}{' '}
            <span className="ff-gap-slot">
              {picked === null ? '___' : picked === 'Ø' ? 'Ø' : picked}
            </span>{' '}
            {rightPart}
          </p>

          <div
            className={`ff-opt-grid ${shuffledOptions.length >= 5 || shuffledOptions.length === 3 ? 'cols-3' : ''}`}
            role="group"
            aria-label="Connector tiles"
          >
            {shuffledOptions.map((tile, idx) => {
              const isAnswer = tile === currentItem.answer;
              const isPicked = tile === picked;
              const cls =
                picked !== null
                  ? isAnswer
                    ? 'is-correct'
                    : isPicked
                      ? 'is-wrong'
                      : ''
                  : '';
              return (
                <button
                  key={tile}
                  type="button"
                  className={`ff-opt-btn ${cls}`}
                  disabled={picked !== null}
                  onClick={() => handleChooseTile(tile)}
                >
                  <span className="ff-key-badge">{idx + 1}</span>
                  <span>{tile === 'Ø' ? 'Ø (no word)' : tile}</span>
                </button>
              );
            })}
          </div>

          {picked !== null ? (
            <div className={`ff-feedback-banner ${isSolved ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {isSolved
                    ? buildBridgeSentence(currentItem.sentence, currentItem.answer)
                    : `Correct route: ${buildBridgeSentence(currentItem.sentence, currentItem.answer)}`}
                </p>
                <p className="ff-feedback-body">{currentItem.explanation}</p>
              </div>
              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= deck.length ? 'View summary' : 'Next bridge'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </GameShell>
  );
}
