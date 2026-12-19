/**
 * Game 3: Sound-Spelling X-Ray (spell_xray)
 * Plays en-US audio + shows context sentence with ___ + 1.2s vowel-color X-Ray flash
 * highlighting `trickyLetters`, syllables, and monospace IPA; then speed-type the word
 * and reveal the strikethrough fossil contrast (`commonError` → `word`).
 */
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { sfx } from '../audio/procedural-sfx';
import './games.css';
import { GameShell } from './shared/GameShell';
import { useGameKeys, useTimers } from './shared/hooks';
import { highlightTrickyLetters, isSpellingCorrect } from './shared/logic';
import { roundSeed, seededShuffle } from './shared/rng';
import { roundSize, speedBonus } from './shared/scoring';
import { speakEnglish, stopEnglishSpeech } from './shared/speech';
import { useGameSession } from './shared/useGameSession';
import type { GameProps } from './types';

const TIME_DEFAULTS = { lesson: 130, arcade: 160 };
const XRAY_FLASH_MS = 1200;

export function SpellXrayGame({ items, mode, timeLimitSec, onComplete, onExit }: GameProps<'spell_xray'>) {
  const timers = useTimers();
  const initialSeed = useMemo(() => roundSeed(items.map((i) => i.id), 1), [items]);
  const deckCount = roundSize(mode, items.length);

  const session = useGameSession({
    gameId: 'spell_xray',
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
  const [xrayVisible, setXrayVisible] = useState(true);
  const [typed, setTyped] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [usedReflash, setUsedReflash] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemStartedAtRef = useRef<number>(Date.now());

  const currentItem = deck[index];

  const triggerFlashAndAudio = useCallback(
    (word: string) => {
      timers.clearAll();
      setXrayVisible(true);
      speakEnglish(word, { rate: 0.9 });
      timers.after(XRAY_FLASH_MS, () => {
        setXrayVisible(false);
        inputRef.current?.focus();
      });
    },
    [timers],
  );

  const prepareItem = useCallback(
    (nextIdx: number, wordToSpeak?: string) => {
      timers.clearAll();
      setIndex(nextIdx);
      setTyped('');
      setSubmitted(false);
      setWasCorrect(false);
      setUsedReflash(false);
      itemStartedAtRef.current = Date.now();
      if (wordToSpeak) {
        triggerFlashAndAudio(wordToSpeak);
      }
    },
    [timers, triggerFlashAndAudio],
  );

  const handleStart = useCallback(() => {
    session.start();
    if (deck[0]) {
      prepareItem(0, deck[0].word);
    }
  }, [deck, prepareItem, session]);

  const handleRestart = useCallback(() => {
    session.restart();
    setIndex(0);
    setTyped('');
    setSubmitted(false);
    setWasCorrect(false);
    setUsedReflash(false);
    setXrayVisible(true);
  }, [session]);

  // Trigger audio + X-Ray flash when a new round restarts and deck updates
  const prevRoundRef = useRef(session.round);
  useEffect(() => {
    if (session.phase === 'playing' && prevRoundRef.current !== session.round) {
      prevRoundRef.current = session.round;
      if (deck[0]) {
        prepareItem(0, deck[0].word);
      }
    }
  }, [deck, prepareItem, session.phase, session.round]);

  useEffect(() => {
    if (session.phase !== 'playing') {
      timers.clearAll();
      stopEnglishSpeech();
    }
  }, [session.phase, timers]);

  const advance = useCallback(() => {
    timers.clearAll();
    if (index + 1 >= deck.length) {
      session.finish();
    } else {
      const next = deck[index + 1];
      prepareItem(index + 1, next?.word);
    }
  }, [deck, index, prepareItem, session, timers]);

  const handleReplayAudio = useCallback(() => {
    if (!currentItem) return;
    sfx.click();
    speakEnglish(currentItem.word, { rate: 0.88 });
    inputRef.current?.focus();
  }, [currentItem]);

  const handleReflash = useCallback(() => {
    if (!currentItem || submitted) return;
    sfx.click();
    setUsedReflash(true);
    triggerFlashAndAudio(currentItem.word);
  }, [currentItem, submitted, triggerFlashAndAudio]);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (!currentItem || submitted) return;
      const attempt = typed.trim();
      const ok = isSpellingCorrect(attempt, currentItem.word);
      setSubmitted(true);
      setWasCorrect(ok);
      setXrayVisible(true);

      if (ok) {
        const elapsed = Date.now() - itemStartedAtRef.current;
        const bonus = usedReflash ? 0 : speedBonus(elapsed, 10_000, 50);
        session.recordStep(true, 100, bonus);
        session.recordItem(true);
      } else {
        session.recordStep(false);
        session.recordItem(false);
        session.captureMistake(
          attempt || currentItem.commonError,
          currentItem.word,
          `X-Ray: ${currentItem.syllables.join('·')} ${currentItem.ipa} (tricky: ${currentItem.trickyLetters})`,
        );
      }
    },
    [currentItem, session, submitted, typed, usedReflash],
  );

  useGameKeys(
    (e) => {
      if (submitted && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advance();
      }
    },
    session.phase === 'playing' && submitted,
  );

  const xrayRuns = useMemo(
    () => (currentItem ? highlightTrickyLetters(currentItem.word, currentItem.trickyLetters) : []),
    [currentItem],
  );

  const contextParts = currentItem ? currentItem.context.split('___') : ['', ''];

  return (
    <GameShell
      gameId="spell_xray"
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
              {submitted
                ? 'X-Ray Reveal'
                : xrayVisible
                  ? '1.2s X-Ray Flash · Scan the tricky letters'
                  : 'Speed-type the clean spelling'}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="ff-game-btn-ghost" onClick={handleReplayAudio}>
                Replay audio
              </button>
              {!submitted ? (
                <button type="button" className="ff-game-btn-ghost" onClick={handleReflash}>
                  Re-flash X-Ray
                </button>
              ) : null}
            </div>
          </div>

          <div className="ff-xray-lightbox" aria-live="polite">
            {xrayVisible ? (
              <div className="ff-xray-word">
                {xrayRuns.map((run, idx) =>
                  run.tricky ? (
                    <span key={idx} className="ff-xray-tricky">
                      {run.text}
                    </span>
                  ) : (
                    <span key={idx}>{run.text}</span>
                  ),
                )}
              </div>
            ) : (
              <div className="ff-xray-masked ff-mono" aria-label="Word hidden for typing">
                {'•'.repeat(currentItem.word.length)}
              </div>
            )}

            <div className="ff-xray-meta">
              <span className="ff-mono">{currentItem.ipa}</span>
              <span>
                {xrayVisible
                  ? currentItem.syllables.join(' · ')
                  : `${currentItem.syllables.length} ${currentItem.syllables.length === 1 ? 'syllable' : 'syllables'}`}
              </span>
              {xrayVisible ? <span>Anchor: “{currentItem.trickyLetters}”</span> : null}
            </div>
          </div>

          <p className="ff-gap-sentence">
            {contextParts[0]}
            <span className="ff-gap-slot">
              {submitted ? currentItem.word : typed || '___'}
            </span>
            {contextParts.slice(1).join('___')}
          </p>

          {!submitted ? (
            <form className="ff-xray-form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                className="ff-xray-input"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Type the English word…"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-label="Type the spelling of the word"
              />
              <button type="submit" className="ff-game-btn-primary">
                Check spelling
              </button>
            </form>
          ) : (
            <div className={`ff-feedback-banner ${wasCorrect ? 'is-ok' : 'is-bad'}`}>
              <div className="ff-feedback-copy">
                <p className="ff-feedback-title">
                  {wasCorrect
                    ? 'Exact orthography locked'
                    : `You typed “${typed.trim() || '(empty)'}” — clean spelling is “${currentItem.word}”`}
                </p>
                <div className="ff-fossil-contrast">
                  <span className="ff-fossil-struck">{currentItem.commonError}</span>
                  <span aria-hidden="true">→</span>
                  <span style={{ color: 'var(--ff-emerald, #15803D)' }}>{currentItem.word}</span>
                  <span className="ff-mono" style={{ fontSize: '0.84rem', color: 'var(--ff-muted, #556070)' }}>
                    {currentItem.ipa}
                  </span>
                </div>
              </div>
              <button type="button" className="ff-game-btn-primary" onClick={advance}>
                {index + 1 >= deck.length ? 'View summary' : 'Next word'}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </GameShell>
  );
}
