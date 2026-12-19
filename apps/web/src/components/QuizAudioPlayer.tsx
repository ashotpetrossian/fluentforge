import { useCallback, useEffect, useRef, useState } from 'react';
import { announcePlay, useOnOtherAudio } from '../lib/audioBus';

const AUDIO_SPEEDS: readonly [number, string, string][] = [
  [0.5, '0.5×', '0.5× Very slow'],
  [0.85, '0.85×', '0.85× Slow'],
  [1, '1×', '1× Normal'],
  [1.2, '1.2×', '1.2× Fast'],
  [1.5, '1.5×', '1.5× Very fast'],
];

const fmtTime = (s: number) => {
  const t = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

type PlayerState = 'stopped' | 'playing' | 'paused';

export function QuizAudioPlayer({ src, label = 'Listen to the passage', testId = 'quiz-audio-player' }: { src: string; label?: string; testId?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rateRef = useRef(1);
  const [state, setState] = useState<PlayerState>('stopped');
  const [rate, setRate] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const [total, setTotal] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const stop = useCallback(() => {
    const a = audioRef.current;
    if (a) {
      a.pause();
      a.currentTime = 0;
    }
    setElapsed(0);
    setState('stopped');
  }, []);

  const pause = useCallback(() => {
    const a = audioRef.current;
    if (a) a.pause();
    setState('paused');
  }, []);

  useEffect(() => {
    const a = new Audio(src);
    a.preload = 'metadata';
    a.preservesPitch = true;
    a.playbackRate = rateRef.current;
    audioRef.current = a;

    const sync = () => {
      setElapsed(a.currentTime || 0);
      setTotal(Number.isFinite(a.duration) ? a.duration : 0);
    };
    const onEnded = () => {
      a.currentTime = 0;
      setElapsed(0);
      setState('stopped');
    };
    const onErr = () => {
      setAudioError('Could not load audio right now. You can read the full passage below.');
      setState('stopped');
    };

    a.addEventListener('loadedmetadata', sync);
    a.addEventListener('durationchange', sync);
    a.addEventListener('timeupdate', sync);
    a.addEventListener('ended', onEnded);
    a.addEventListener('error', onErr);

    return () => {
      a.pause();
      a.removeEventListener('loadedmetadata', sync);
      a.removeEventListener('durationchange', sync);
      a.removeEventListener('timeupdate', sync);
      a.removeEventListener('ended', onEnded);
      a.removeEventListener('error', onErr);
      audioRef.current = null;
    };
  }, [src]);

  useOnOtherAudio('quiz-story', () => {
    const a = audioRef.current;
    if (a && !a.paused) {
      a.pause();
      setState('paused');
    }
  });

  const play = async () => {
    const a = audioRef.current;
    if (!a) return;
    setAudioError(null);
    a.playbackRate = rateRef.current;
    announcePlay('quiz-story');
    try {
      await a.play();
      setState('playing');
    } catch {
      setAudioError('Could not start audio playback. Please try clicking Play again.');
      setState('stopped');
    }
  };

  const onPlayPause = () => {
    if (state === 'playing') pause();
    else void play();
  };

  const onRestart = () => {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = 0;
    setElapsed(0);
    void play();
  };

  const changeRate = (r: number) => {
    rateRef.current = r;
    setRate(r);
    if (audioRef.current) audioRef.current.playbackRate = r;
  };

  const seekTo = (sec: number) => {
    const a = audioRef.current;
    if (!a || !Number.isFinite(a.duration) || a.duration <= 0) return;
    const clamped = Math.max(0, Math.min(a.duration, sec));
    a.currentTime = clamped;
    setElapsed(clamped);
  };

  const pct = total > 0 ? Math.max(0, Math.min(100, (elapsed / total) * 100)) : 0;

  return (
    <div className="ffl-band ffl-stack" data-testid={testId}>
      <div className="ffl-row" style={{ gap: 10 }}>
        <button
          type="button"
          className="ff-btn ff-btn-primary"
          onClick={onPlayPause}
          data-testid="quiz-audio-play"
          aria-label={state === 'playing' ? `Pause ${label}` : `Play ${label}`}
        >
          {state === 'playing' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <polygon points="7 5 19 12 7 19 7 5" fill="currentColor" />
            </svg>
          )}
          <span>{state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Play'}</span>
        </button>

        <button type="button" className="ff-btn" onClick={onRestart} data-testid="quiz-audio-restart">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <polyline points="3 4 3 10 9 10" />
          </svg>
          <span>Start again</span>
        </button>

        <button type="button" className="ff-btn" onClick={stop} disabled={state === 'stopped'} data-testid="quiz-audio-stop">
          <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" />
          </svg>
          <span>Stop</span>
        </button>

        <span className="ffl-meta" style={{ fontVariantNumeric: 'tabular-nums' }} data-testid="quiz-audio-time">
          {fmtTime(elapsed)} / {fmtTime(total)}
        </span>

        <span className="ffl-row" role="group" aria-label="Audio speed" style={{ gap: 0, marginLeft: 'auto' }}>
          {AUDIO_SPEEDS.map(([r, text, ariaLabel]) => (
            <button
              key={r}
              type="button"
              className={`ffl-speed${rate === r ? ' on' : ''}`}
              onClick={() => changeRate(r)}
              aria-label={ariaLabel}
              aria-pressed={rate === r}
              data-testid={`quiz-audio-speed-${r}`}
            >
              {text}
            </button>
          ))}
        </span>
      </div>

      <div className="ffl-seek-wrap" data-testid="quiz-audio-scrub">
        <input
          type="range"
          className="ffl-seek-input"
          min={0}
          max={Math.max(1, total)}
          step={0.25}
          value={Math.min(elapsed, Math.max(1, total))}
          disabled={total <= 0}
          aria-label={`Seek ${label}`}
          onChange={(e) => seekTo(Number(e.target.value))}
        />
        <div className="ffl-seek-track">
          <div className="ffl-seek-fill" style={{ width: `${pct}%` }} />
          <div className="ffl-seek-thumb" style={{ left: `${pct}%` }} />
        </div>
      </div>

      {audioError && (
        <div className="ffl-fb no" role="status">
          {audioError}
        </div>
      )}
    </div>
  );
}
