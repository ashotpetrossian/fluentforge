/**
 * Game 6: Minimal Pair Duel (minimal_pair_duel)
 * Dual-mode Listening Duel + Microphone Duel (WEST/VEST, MAN/MEN, SHIP/SHEEP, THINK/SINK, LIVE/LEAVE).
 * Listen mode plays target word audio and user picks target vs foil (1/2 or click);
 * Mic Duel mode displays target + IPA + mouth cue and evaluates via SpeechRecognition
 * with a live mic energy meter and a clean self-check fallback when unsupported.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { sfx } from '../audio/procedural-sfx';
import './games.css';
import { GameShell } from './shared/GameShell';
import { useGameKeys } from './shared/hooks';
import { CONTRAST_CUES, matchMinimalPairTranscript } from './shared/logic';
import { itemSeed, roundSeed, seededShuffle } from './shared/rng';
import { roundSize, speedBonus } from './shared/scoring';
import {
  isSpeechRecognitionAvailable,
  speakEnglish,
  startEnglishRecognition,
  startLiveMicMeter,
  stopEnglishSpeech,
  type RecognitionHandle,
} from './shared/speech';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 130, arcade: 160 };

type DuelMode = 'listen' | 'mic';

export function MinimalPairDuelGame({
  items,
  mode,
  timeLimitSec,
  onComplete,
  onExit,
}: GameProps<'minimal_pair_duel'>) {
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'minimal_pair_duel',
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

  const [duelMode, setDuelMode] = useState<DuelMode>('listen');
  const [index, setIndex] = useState(0);
  const [pickedSide, setPickedSide] = useState<'target' | 'foil' | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [heardTranscript, setHeardTranscript] = useState<string>('');
  const [micNote, setMicNote] = useState<string | null>(null);

  const recRef = useRef<RecognitionHandle | null>(null);
  const stopMeterRef = useRef<(() => void) | null>(null);
  const itemStartedRef = useRef<number>(Date.now());
  const speechSupported = useMemo(() => isSpeechRecognitionAvailable(), []);

  const currentItem = deck[index];

  const stopMicHardware = useCallback(() => {
    recRef.current?.stop();
    recRef.current = null;
    stopMeterRef.current?.();
    stopMeterRef.current = null;
    setIsListening(false);
    setMicLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      stopMicHardware();
      stopEnglishSpeech();
    };
  }, [stopMicHardware]);

  useEffect(() => {
    if (session.phase !== 'playing') {
      stopMicHardware();
    }
  }, [session.phase, stopMicHardware]);

  // Deterministic Left/Right ordering of target vs foil per item
  const pairCards = useMemo(() => {
    if (!currentItem) return [];
    const targetFirst = itemSeed(activeSeed, currentItem.id) % 2 === 0;
    const targetCard = {
      kind: 'target' as const,
      word: currentItem.target,
      ipa: currentItem.targetIpa,
    };
    const foilCard = {
      kind: 'foil' as const,
      word: currentItem.foil,
      ipa: currentItem.foilIpa,
    };
    return targetFirst ? [targetCard, foilCard] : [foilCard, targetCard];
  }, [activeSeed, currentItem]);

  const resetForItem = useCallback(
    (nextIndex: number, autoSpeakWord?: string) => {
      stopMicHardware();
      setIndex(nextIndex);
      setPickedSide(null);
      setHeardTranscript('');
      setMicNote(null);
      itemStartedRef.current = Date.now();
      if (autoSpeakWord) {
        speakEnglish(autoSpeakWord, { rate: 0.88 });
      }
    },
    [stopMicHardware],
  );

  const handleStart = useCallback(() => {
    session.start();
    const firstWord = duelMode === 'listen' ? deck[0]?.target : undefined;
    resetForItem(0, firstWord);
  }, [deck, duelMode, resetForItem, session]);

  const handleRestart = useCallback(() => {
    session.restart();
    resetForItem(0);
  }, [resetForItem, session]);

  // Auto-play word when switching into listen mode or advancing in listen mode
  const prevRoundRef = useRef(session.round);
  useEffect(() => {
    if (session.phase === 'playing' && prevRoundRef.current !== session.round) {
      prevRoundRef.current = session.round;
      if (duelMode === 'listen' && deck[0]) {
        speakEnglish(deck[0].target, { rate: 0.88 });
      }
    }
  }, [deck, duelMode, session.phase, session.round]);

  const advance = useCallback(() => {
    stopMicHardware();
    if (index + 1 >= deck.length) {
      session.finish();
    } else {
      const nextItem = deck[index + 1];
      resetForItem(index + 1, duelMode === 'listen' ? nextItem?.target : undefined);
    }
  }, [deck, duelMode, index, resetForItem, session, stopMicHardware]);

  const resolveDuelChoice = useCallback(
    (choice: 'target' | 'foil') => {
      if (!currentItem || pickedSide !== null) return;
      stopMicHardware();
      setPickedSide(choice);
      const cue = CONTRAST_CUES[currentItem.contrast];
      if (choice === 'target') {
        const bonus = speedBonus(Date.now() - itemStartedRef.current, 9_000, 45);
        session.recordStep(true, 95, bonus);
        session.recordItem(true);
      } else {
        session.recordStep(false);
        session.recordItem(false);
        session.captureMistake(
          `${currentItem.foil} ${currentItem.foilIpa}`,
          `${currentItem.target} ${currentItem.targetIpa}`,
          `${cue.label}: ${cue.mouthCue}`,
        );
      }
    },
    [currentItem, pickedSide, session, stopMicHardware],
  );

  const handleReplayWord = useCallback(() => {
    if (!currentItem) return;
    sfx.click();
    speakEnglish(currentItem.target, { rate: 0.86 });
  }, [currentItem]);

  const handleSpeakSentence = useCallback(() => {
    if (!currentItem) return;
    sfx.click();
    speakEnglish(currentItem.sentence, { rate: 0.92 });
  }, [currentItem]);

  const handleToggleMic = useCallback(async () => {
    if (!currentItem || pickedSide !== null) return;
    if (isListening) {
      stopMicHardware();
      return;
    }

    sfx.click();
    setHeardTranscript('');
    setMicNote(null);
    setIsListening(true);

    const stopMeter = await startLiveMicMeter((lvl) => setMicLevel(lvl));
    stopMeterRef.current = stopMeter;

    if (!speechSupported) {
      setMicNote('Live mic meter active — browser SpeechRecognition is unavailable here. Use the self-check buttons below after speaking.');
      return;
    }

    const handle = startEnglishRecognition({
      onTranscript: (transcript, isFinal) => {
        setHeardTranscript(transcript);
        const verdict = matchMinimalPairTranscript(transcript, currentItem.target, currentItem.foil);
        if (verdict === 'target') {
          resolveDuelChoice('target');
        } else if (verdict === 'foil' && isFinal) {
          setMicNote(`Heard "${transcript}" — sounded closer to the foil "${currentItem.foil}".`);
          resolveDuelChoice('foil');
        } else if (isFinal) {
          setMicNote(`Heard "${transcript}". Try once more or use self-check below.`);
        }
      },
      onError: (code) => {
        setMicNote(`Speech recognition notice (${code}). You can retry or complete via self-check below.`);
        stopMicHardware();
      },
      onEnd: () => {
        setIsListening(false);
        stopMeterRef.current?.();
        stopMeterRef.current = null;
        setMicLevel(0);
      },
    });

    if (!handle) {
      setMicNote('Speech recognition could not start. Use the self-check buttons below after pronouncing the word.');
    } else {
      recRef.current = handle;
    }
  }, [currentItem, isListening, pickedSide, resolveDuelChoice, speechSupported, stopMicHardware]);

  const switchDuelMode = useCallback(
    (nextMode: DuelMode) => {
      sfx.click();
      stopMicHardware();
      setDuelMode(nextMode);
      if (session.phase === 'playing' && nextMode === 'listen' && currentItem && pickedSide === null) {
        speakEnglish(currentItem.target, { rate: 0.88 });
      }
    },
    [currentItem, pickedSide, session.phase, stopMicHardware],
  );

  useGameKeys(
    (e) => {
      if (!currentItem) return;
      if (pickedSide === null) {
        if (duelMode === 'listen') {
          if (e.key === '1' && pairCards[0]) {
            e.preventDefault();
            resolveDuelChoice(pairCards[0].kind);
          } else if (e.key === '2' && pairCards[1]) {
            e.preventDefault();
            resolveDuelChoice(pairCards[1].kind);
          } else if (e.key === ' ') {
            e.preventDefault();
            handleReplayWord();
          }
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing',
  );

  const cue = currentItem ? CONTRAST_CUES[currentItem.contrast] : null;

  const modeSwitcher = (
    <div className="ff-mode-switcher" role="tablist" aria-label="Minimal pair duel mode">
      <button
        type="button"
        role="tab"
        aria-selected={duelMode === 'listen'}
        className={`ff-mode-tab ${duelMode === 'listen' ? 'is-active' : ''}`}
        onClick={() => switchDuelMode('listen')}
      >
        Listen Duel
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={duelMode === 'mic'}
        className={`ff-mode-tab ${duelMode === 'mic' ? 'is-active' : ''}`}
        onClick={() => switchDuelMode('mic')}
      >
        Mic Duel
      </button>
    </div>
  );

  return (
    <GameShell
      gameId="minimal_pair_duel"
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
      startExtra={modeSwitcher}
      hudExtra={session.phase === 'playing' ? modeSwitcher : null}
    >
      {currentItem && cue ? (
        <div className="ff-stage-card">
          <div className="ff-stage-head">
            <span className="ff-step-pill">
              Contrast · {cue.label}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="ff-game-btn-secondary" onClick={handleReplayWord}>
                Play target word
              </button>
              <button type="button" className="ff-game-btn-ghost" onClick={handleSpeakSentence}>
                Hear in context
              </button>
            </div>
          </div>

          {duelMode === 'listen' ? (
            <div>
              <p className="ff-game-controls-text" style={{ marginBottom: 8 }}>
                Listen carefully and select the exact word spoken (keys <strong>1</strong> or <strong>2</strong>, Space replays):
              </p>

              <div className="ff-duel-grid" role="group" aria-label="Minimal pair choices">
                {pairCards.map((card, idx) => {
                  const stateCls =
                    pickedSide !== null
                      ? card.kind === 'target'
                        ? 'is-correct'
                        : pickedSide === 'foil'
                          ? 'is-wrong'
                          : ''
                      : '';
                  return (
                    <button
                      key={`${card.kind}-${card.word}`}
                      type="button"
                      className={`ff-duel-card ${stateCls}`}
                      disabled={pickedSide !== null}
                      onClick={() => resolveDuelChoice(card.kind)}
                    >
                      <span className="ff-key-badge">{idx + 1}</span>
                      <span className="ff-duel-word">{card.word}</span>
                      <span className="ff-duel-ipa">{card.ipa}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="ff-mic-panel">
              <div className="ff-stage-head" style={{ marginBottom: 0 }}>
                <div>
                  <span className="ff-game-mode-tag">Speak Target Word</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4 }}>
                    <span className="ff-duel-word">{currentItem.target}</span>
                    <span className="ff-duel-ipa">{currentItem.targetIpa}</span>
                    <span className="ff-game-mode-tag">
                      vs {currentItem.foil} ({currentItem.foilIpa})
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  className={isListening ? 'ff-game-btn-finish' : 'ff-game-btn-primary'}
                  disabled={pickedSide !== null}
                  onClick={() => void handleToggleMic()}
                >
                  {isListening ? 'Stop mic' : 'Start Mic Duel'}
                </button>
              </div>

              <div className="ff-cue-box">
                <strong>Articulation Cue:</strong> {cue.mouthCue}
              </div>

              <div className="ff-mic-meter-track" aria-label="Live microphone level">
                <div className="ff-mic-meter-fill" style={{ width: `${Math.round(micLevel * 100)}%` }} />
              </div>

              {heardTranscript ? (
                <p className="ff-game-controls-text">
                  Recognized: <strong className="ff-mono">{heardTranscript}</strong>
                </p>
              ) : null}

              {micNote ? <p className="ff-game-controls-text">{micNote}</p> : null}

              {pickedSide === null ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="ff-game-btn-secondary"
                    onClick={() => resolveDuelChoice('target')}
                  >
                    Self-check: Nailed “{currentItem.target}”
                  </button>
                  <button
                    type="button"
                    className="ff-game-btn-ghost"
                    onClick={() => resolveDuelChoice('foil')}
                  >
                    Sounded like “{currentItem.foil}” (log practice)
                  </button>
                </div>
              ) : null}
            </div>
          )}

          {pickedSide !== null ? (
            <div className={`ff-feedback-banner ${pickedSide === 'target' ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {pickedSide === 'target'
                    ? `Clean contrast: ${currentItem.target} (${currentItem.targetIpa})`
                    : `Target was ${currentItem.target} (${currentItem.targetIpa}), not ${currentItem.foil} (${currentItem.foilIpa})`}
                </p>
                <p className="ff-feedback-body">
                  <strong>Context:</strong> {currentItem.sentence} · {cue.mouthCue}
                </p>
              </div>
              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= deck.length ? 'View summary' : 'Next pair'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </GameShell>
  );
}
