/**
 * Game 8: Marketplace Boss (marketplace_boss)
 * Branching visual-novel episodes grouped by `item.episode` (VIP Seller Launch, Wrong Restaurant Order,
 * Executive Job Interview, etc.) with editorial ConceptScene backdrop, speaker dialogue card,
 * 2–4 diplomatic choices (keys 1–4 or click), live Clarity & Politeness meters (0–100), and immediate feedback.
 */
import { useCallback, useMemo, useRef, useState } from 'react';
import { ConceptScene } from '../components/scenes';
import './games.css';
import { GameShell } from './shared/GameShell';
import { digitIndex, useGameKeys } from './shared/hooks';
import {
  applyBossDelta,
  BOSS_EPISODE_META,
  BOSS_INITIAL_METER,
  groupBossEpisodes,
} from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize, speedBonus } from './shared/scoring';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 180, arcade: 240 };

interface FlattenedScene {
  item: GameProps<'marketplace_boss'>['items'][number];
  episodeIndex: number;
  sceneInEpisode: number;
  episodeSceneCount: number;
}

function formatSignedDelta(delta: number): string {
  if (delta > 0) return `+${delta}`;
  return String(delta);
}

export function MarketplaceBossGame({
  items,
  mode,
  timeLimitSec,
  onComplete,
  onExit,
}: GameProps<'marketplace_boss'>) {
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const cap = roundSize(mode, items.length);

  // Preserve chronological order of scenes within each episode while capping total scenes cleanly
  const timeline = useMemo<FlattenedScene[]>(() => {
    const groups = groupBossEpisodes(items);
    const out: FlattenedScene[] = [];
    groups.forEach((group, epIdx) => {
      group.scenes.forEach((scene, scIdx) => {
        if (out.length < cap) {
          out.push({
            item: scene,
            episodeIndex: epIdx,
            sceneInEpisode: scIdx + 1,
            episodeSceneCount: group.scenes.length,
          });
        }
      });
    });
    return out;
  }, [cap, items]);

  const session = useGameSession({
    gameId: 'marketplace_boss',
    mode,
    timeLimitSec,
    timeDefaults: TIME_DEFAULTS,
    totalItems: timeline.length,
    onComplete,
  });

  const activeSeed = useMemo(
    () => (session.round === 1 ? initialSeed : roundSeed(items.map((i) => i.id), session.round)),
    [initialSeed, items, session.round],
  );

  const [index, setIndex] = useState(0);
  const [clarity, setClarity] = useState(BOSS_INITIAL_METER);
  const [politeness, setPoliteness] = useState(BOSS_INITIAL_METER);
  const [pickedChoiceIdx, setPickedChoiceIdx] = useState<number | null>(null);

  const sceneStartedRef = useRef<number>(Date.now());
  const currentEntry = timeline[index];
  const currentItem = currentEntry?.item;

  const shuffledChoices = useMemo(() => {
    if (!currentItem) return [];
    return seededShuffle(currentItem.choices, itemSeed(activeSeed, currentItem.id));
  }, [activeSeed, currentItem]);

  const resetAll = useCallback(() => {
    setIndex(0);
    setClarity(BOSS_INITIAL_METER);
    setPoliteness(BOSS_INITIAL_METER);
    setPickedChoiceIdx(null);
    sceneStartedRef.current = Date.now();
  }, []);

  const handleStart = useCallback(() => {
    resetAll();
    session.start();
  }, [resetAll, session]);

  const handleRestart = useCallback(() => {
    resetAll();
    session.restart();
  }, [resetAll, session]);

  const advance = useCallback(() => {
    if (index + 1 >= timeline.length) {
      session.finish();
    } else {
      setIndex((i) => i + 1);
      setPickedChoiceIdx(null);
      sceneStartedRef.current = Date.now();
    }
  }, [index, session, timeline.length]);

  const handleChoose = useCallback(
    (choiceIdx: number) => {
      if (!currentItem || pickedChoiceIdx !== null) return;
      const choice = shuffledChoices[choiceIdx];
      if (!choice) return;

      setPickedChoiceIdx(choiceIdx);
      setClarity((c) => applyBossDelta(c, choice.clarity));
      setPoliteness((p) => applyBossDelta(p, choice.politeness));

      const bestChoice = currentItem.choices.find((c) => c.best) ?? currentItem.choices[0];

      if (choice.best) {
        const bonus = speedBonus(Date.now() - sceneStartedRef.current, 16_000, 50);
        session.recordStep(true, 120, bonus);
        session.recordItem(true);
      } else {
        session.recordStep(false);
        if (choice.clarity + choice.politeness > 0) {
          session.addBonus(35);
        }
        session.recordItem(false);
        if (bestChoice) {
          session.captureMistake(choice.text, bestChoice.text, choice.feedback);
        }
      }
    },
    [currentItem, pickedChoiceIdx, session, shuffledChoices],
  );

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (pickedChoiceIdx === null) {
        const d = digitIndex(e.key);
        if (d >= 0 && d < shuffledChoices.length) {
          e.preventDefault();
          handleChoose(d);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const episodeMeta = currentItem ? BOSS_EPISODE_META[currentItem.episode] : null;
  const selectedChoice = pickedChoiceIdx !== null ? shuffledChoices[pickedChoiceIdx] ?? null : null;
  const bestChoice = currentItem?.choices.find((c) => c.best) ?? null;

  return (
    <GameShell
      gameId="marketplace_boss"
      mode={mode}
      phase={session.phase}
      scoreState={session.scoreState}
      remainingSec={session.remainingSec}
      totalSeconds={session.totalSeconds}
      durationMs={session.durationMs}
      progressCurrent={index}
      progressTotal={timeline.length}
      mistakes={session.mistakes}
      pointsFlash={session.pointsFlash}
      onStart={handleStart}
      onFinish={session.finish}
      onRestart={handleRestart}
      onContinue={session.continueToNext}
      onExit={onExit}
      summaryExtra={
        <div className="ff-boss-meters" style={{ maxWidth: 420 }}>
          <div className="ff-meter-row">
            <div className="ff-meter-head">
              <span>Final Clarity</span>
              <span className="ff-mono">{clarity} / 100</span>
            </div>
            <div className="ff-meter-track">
              <div className="ff-meter-fill is-clarity" style={{ width: `${clarity}%` }} />
            </div>
          </div>
          <div className="ff-meter-row">
            <div className="ff-meter-head">
              <span>Final Politeness</span>
              <span className="ff-mono">{politeness} / 100</span>
            </div>
            <div className="ff-meter-track">
              <div className="ff-meter-fill is-politeness" style={{ width: `${politeness}%` }} />
            </div>
          </div>
        </div>
      }
    >
      {currentEntry && currentItem && episodeMeta ? (
        <div className="ff-stage-card">
          <div className="ff-stage-head">
            <span className="ff-step-pill">
              Episode · {episodeMeta.title}
            </span>
            <span className="ff-game-mode-tag">
              {episodeMeta.setting} · Scene {currentEntry.sceneInEpisode} / {currentEntry.episodeSceneCount}
            </span>
          </div>

          <div className="ff-boss-top">
            <div className="ff-boss-scene">
              <ConceptScene scene={episodeMeta.scene} title={episodeMeta.title} />
            </div>

            <div className="ff-boss-meters" aria-label="Live communication meters">
              <div className="ff-meter-row">
                <div className="ff-meter-head">
                  <span>Clarity</span>
                  <span className="ff-mono">{clarity}%</span>
                </div>
                <div className="ff-meter-track">
                  <div className="ff-meter-fill is-clarity" style={{ width: `${clarity}%` }} />
                </div>
              </div>

              <div className="ff-meter-row">
                <div className="ff-meter-head">
                  <span>Politeness</span>
                  <span className="ff-mono">{politeness}%</span>
                </div>
                <div className="ff-meter-track">
                  <div className="ff-meter-fill is-politeness" style={{ width: `${politeness}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="ff-dialogue-box">
            <div className="ff-speaker-name">{currentItem.speaker}</div>
            <p className="ff-dialogue-line">“{currentItem.line}”</p>
          </div>

          <div className="ff-opt-grid cols-1" role="group" aria-label="Dialogue responses">
            {shuffledChoices.map((choice, idx) => {
              const isPicked = pickedChoiceIdx === idx;
              const stateCls =
                pickedChoiceIdx !== null
                  ? choice.best
                    ? 'is-correct'
                    : isPicked
                      ? 'is-wrong'
                      : ''
                  : '';
              return (
                <button
                  key={`${choice.text}-${idx}`}
                  type="button"
                  className={`ff-opt-btn ${stateCls}`}
                  disabled={pickedChoiceIdx !== null}
                  onClick={() => handleChoose(idx)}
                >
                  <span className="ff-key-badge">{idx + 1}</span>
                  <span>{choice.text}</span>
                </button>
              );
            })}
          </div>

          {selectedChoice ? (
            <div className={`ff-feedback-banner ${selectedChoice.best ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {selectedChoice.best ? 'Strong diplomatic leadership!' : 'Room to sharpen tone or clarity'}
                </p>
                <p className="ff-feedback-body">{selectedChoice.feedback}</p>
                {!selectedChoice.best && bestChoice ? (
                  <p className="ff-feedback-body" style={{ marginTop: 6 }}>
                    <strong>Strongest option:</strong> “{bestChoice.text}”
                  </p>
                ) : null}
                <div className="ff-delta-pills">
                  <span
                    className={`ff-delta-pill ${selectedChoice.clarity >= 0 ? 'is-pos' : 'is-neg'}`}
                  >
                    Clarity {formatSignedDelta(selectedChoice.clarity)}
                  </span>
                  <span
                    className={`ff-delta-pill ${selectedChoice.politeness >= 0 ? 'is-pos' : 'is-neg'}`}
                  >
                    Politeness {formatSignedDelta(selectedChoice.politeness)}
                  </span>
                </div>
              </div>

              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= timeline.length ? 'View summary' : 'Next scene'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </GameShell>
  );
}
