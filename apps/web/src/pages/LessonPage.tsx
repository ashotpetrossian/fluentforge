import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { RecapExerciseKind } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { getLessonByDay, SECTION_COUNT, type GapItem, type LessonDefinition, type Rule } from '../lessons';
import { getQuizForCompletedDay } from '../quizzes';
import { getWeekForDay } from '../lib/weeks';
import { announcePlay, useOnOtherAudio } from '../lib/audioBus';
import { localTodayIso } from '../lib/date';
import { matchesAny } from '../lib/lessonCheck';
import { useLessonState, type SaveStatus } from '../lib/useLessonState';
import { IconArrowLeft, IconCheck, IconPlus } from '../components/Icons';
import { renderGrammarVisualW46 } from '../components/GrammarDiagramsW46';
import { renderGrammarVisualW710 } from '../components/GrammarDiagramsW710';
import { LessonInterviewSection, type LessonInterviewState } from '../components/LessonInterviewSection';

export type { InterviewMessage, LessonInterviewState } from '../components/LessonInterviewSection';

// ---------------------------------------------------------------------------
// Saved lesson state (every field here is autosaved to SQLite — REQ-03)
// ---------------------------------------------------------------------------

export interface AiFeedback {
  source: 'ai' | 'local';
  model?: string;
  offlineReason?: string;
  summary?: string;
  improved?: string;
  corrections: { from: string; to: string; why: string }[];
  worked: string[];
  nextTip: string;
}

export interface LessonSavedState {
  textShown: boolean;
  savedWords: number[];
  matched: string[];
  tf: Record<string, boolean>;
  mc: Record<string, number>;
  notice: Record<string, Rule>;
  pick: Record<string, number>;
  typed: Record<string, string>;
  /** Value of each typed answer at the moment "Check answers" was pressed. */
  checked: Record<string, string>;
  order: Record<string, string[]>;
  aiDraft: string;
  aiFeedback: AiFeedback | null;
  interview?: LessonInterviewState | null;
}

const DEFAULTS: LessonSavedState = {
  textShown: false,
  savedWords: [],
  matched: [],
  tf: {},
  mc: {},
  notice: {},
  pick: {},
  typed: {},
  checked: {},
  order: {},
  aiDraft: '',
  aiFeedback: null,
  interview: null,
};

// ---------------------------------------------------------------------------
// Audio helpers — only one sound plays at a time
// ---------------------------------------------------------------------------

function makeAudio(src: string, rate: number): HTMLAudioElement {
  const a = new Audio(src);
  a.preload = 'metadata';
  a.preservesPitch = true;
  a.playbackRate = rate;
  return a;
}

function splitForTts(text: string, max = 560): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+['’"]?\s*/g) ?? [text];
  const out: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if ((cur + s).length > max && cur) {
      out.push(cur.trim());
      cur = '';
    }
    cur += s;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const fmtTime = (s: number) => {
  const t = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

const ICON_PLAY = (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <polygon points="7 5 19 12 7 19 7 5" fill="currentColor" />
  </svg>
);
const ICON_PAUSE = (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
    <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
  </svg>
);
const ICON_STOP = (
  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" />
  </svg>
);
const ICON_RESTART = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <polyline points="3 4 3 10 9 10" />
  </svg>
);
const ICON_SOUND = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
  </svg>
);

type PlayerState = 'stopped' | 'playing' | 'paused' | 'loading';

const AUDIO_SPEEDS: readonly [number, string, string][] = [
  [0.5, '0.5×', '0.5× Very slow'],
  [0.85, '0.85×', '0.85× Slow'],
  [1, '1×', '1× Normal'],
  [1.2, '1.2×', '1.2× Fast'],
  [1.5, '1.5×', '1.5× Very fast'],
];

function chapterLabel(heading: string | null, index: number): string {
  if (!heading) return index === 0 ? 'Intro' : `Part ${index + 1}`;
  return heading.split(',')[0]?.trim() || heading;
}

function TextAudioPlayer({ lesson, onParagraph }: { lesson: LessonDefinition; onParagraph: (i: number | null) => void }) {
  const tracks = useRef<(HTMLAudioElement | null)[]>([]);
  const blobUrls = useRef<string[]>([]);
  const idxRef = useRef(0);
  const rateRef = useRef(1);
  const [state, setState] = useState<PlayerState>('stopped');
  const stateRef = useRef<PlayerState>('stopped');
  stateRef.current = state;
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [rate, setRate] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const [total, setTotal] = useState(0);
  const [trackDurs, setTrackDurs] = useState<number[]>([]);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const getDurs = useCallback(
    () => tracks.current.map((a) => (a && Number.isFinite(a.duration) ? a.duration : 0)),
    [],
  );

  const refreshTime = useCallback(() => {
    const durs = getDurs();
    const sum = durs.reduce((t, d) => t + d, 0);
    setTrackDurs(durs);
    setTotal(sum);
    const i = idxRef.current;
    const before = durs.slice(0, i).reduce((t, d) => t + d, 0);
    setElapsed(before + (tracks.current[i]?.currentTime ?? 0));
  }, [getDurs]);

  const stop = useCallback(() => {
    tracks.current.forEach((a) => {
      if (!a) return;
      a.pause();
      a.currentTime = 0;
    });
    idxRef.current = 0;
    setState('stopped');
    setActiveIdx(null);
    onParagraph(null);
    refreshTime();
  }, [onParagraph, refreshTime]);

  const attachEvents = useCallback(
    (a: HTMLAudioElement, i: number, playNext: (nextIdx: number) => void) => {
      a.addEventListener('loadedmetadata', refreshTime);
      a.addEventListener('durationchange', refreshTime);
      a.addEventListener('timeupdate', refreshTime);
      a.addEventListener('ended', () => {
        a.currentTime = 0;
        if (i + 1 < lesson.text.length) playNext(i + 1);
        else stop();
      });
      if (a.readyState >= 1) refreshTime();
    },
    [lesson.text.length, refreshTime, stop],
  );

  const ensureTrack = useCallback(
    async (i: number, playNext: (nextIdx: number) => void): Promise<HTMLAudioElement | null> => {
      if (tracks.current[i]) return tracks.current[i]!;
      const part = lesson.text[i];
      if (!part) return null;
      if (part.audio) {
        const a = makeAudio(part.audio, rateRef.current);
        attachEvents(a, i, playNext);
        tracks.current[i] = a;
        return a;
      }
      // On-demand Gemini TTS (cached permanently on disk by /api/tts)
      const spoken = part.heading ? `${part.heading}. ${part.text}` : part.text;
      const chunks = splitForTts(spoken, 580);
      const blob = await api.tts(chunks[0] ?? spoken).catch(() => null);
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      blobUrls.current.push(url);
      const a = makeAudio(url, rateRef.current);
      attachEvents(a, i, playNext);
      tracks.current[i] = a;
      return a;
    },
    [attachEvents, lesson.text],
  );

  const playTrack = useCallback(
    async (i: number) => {
      setAudioNotice(null);
      if (!tracks.current[i]) setState('loading');
      const a = await ensureTrack(i, (nextIdx) => void playTrack(nextIdx));
      if (!a) {
        setState('stopped');
        setActiveIdx(null);
        onParagraph(null);
        setAudioNotice(
          'Your free daily Gemini voice limit is full right now. Audio for this lesson will generate and cache automatically once the quota resets — you can show the text and read along below.',
        );
        return;
      }
      idxRef.current = i;
      a.playbackRate = rateRef.current;
      announcePlay('text');
      try {
        await a.play();
        setState('playing');
        setActiveIdx(i);
        onParagraph(i);
      } catch {
        setState('stopped');
        setActiveIdx(null);
        onParagraph(null);
        setAudioNotice('Could not start audio playback. Please try clicking Play again.');
      }
    },
    [ensureTrack, onParagraph],
  );

  const playTrackRef = useRef(playTrack);
  playTrackRef.current = playTrack;

  useEffect(() => {
    const urls = blobUrls.current;
    const list: (HTMLAudioElement | null)[] = lesson.text.map((p) => (p.audio ? makeAudio(p.audio, rateRef.current) : null));
    tracks.current = list;
    list.forEach((a, i) => {
      if (a) attachEvents(a, i, (nextIdx) => void playTrackRef.current(nextIdx));
    });
    idxRef.current = 0;
    setElapsed(0);
    setTotal(0);
    setTrackDurs([]);
    setState('stopped');
    setActiveIdx(null);
    setAudioNotice(null);
    return () => {
      list.forEach((a) => {
        if (!a) return;
        a.pause();
        a.src = '';
      });
      urls.forEach((u) => URL.revokeObjectURL(u));
      blobUrls.current = [];
    };
  }, [attachEvents, lesson]);

  const pause = useCallback(() => {
    const a = tracks.current[idxRef.current];
    if (a && !a.paused) {
      a.pause();
      setState('paused');
    }
  }, []);
  useOnOtherAudio('text', pause);

  const seekTo = useCallback(
    (targetSeconds: number) => {
      const durs = getDurs();
      const sum = durs.reduce((t, d) => t + d, 0);
      if (sum <= 0) return;

      const clamped = Math.max(0, Math.min(sum, targetSeconds));
      let acc = 0;
      let targetIdx = durs.length - 1;
      let offset = 0;
      for (let i = 0; i < durs.length; i++) {
        const d = durs[i] ?? 0;
        if (clamped < acc + d || i === durs.length - 1) {
          targetIdx = i;
          offset = Math.max(0, Math.min(Math.max(0, d - 0.05), clamped - acc));
          break;
        }
        acc += d;
      }

      const targetAudio = tracks.current[targetIdx];
      if (!targetAudio) return;

      const prevIdx = idxRef.current;
      tracks.current.forEach((a, j) => {
        if (!a || j === targetIdx) return;
        if (!a.paused) a.pause();
        a.currentTime = 0;
      });

      idxRef.current = targetIdx;
      targetAudio.playbackRate = rateRef.current;
      targetAudio.currentTime = offset;
      setElapsed(clamped);
      setActiveIdx(targetIdx);
      onParagraph(targetIdx);

      if (stateRef.current === 'playing') {
        if (targetIdx !== prevIdx || targetAudio.paused) {
          announcePlay('text');
          void targetAudio.play().catch(() => {});
        }
      } else if (stateRef.current === 'stopped') {
        announcePlay('text');
        void targetAudio
          .play()
          .then(() => setState('playing'))
          .catch(() => setState('paused'));
      }
      // If currently paused, remain paused right at the exact chosen timestamp.
    },
    [getDurs, onParagraph],
  );

  const onPlayPause = () => {
    if (state === 'loading') return;
    if (state === 'playing') pause();
    else if (state === 'paused') void playTrack(idxRef.current);
    else void playTrack(0);
  };

  const changeRate = (r: number) => {
    rateRef.current = r;
    setRate(r);
    tracks.current.forEach((a) => {
      if (a) a.playbackRate = r;
    });
  };

  const pct = total > 0 ? Math.max(0, Math.min(100, (elapsed / total) * 100)) : 0;
  const chapterStarts: number[] = [];
  let run = 0;
  for (let i = 0; i < lesson.text.length; i++) {
    chapterStarts.push(run);
    run += trackDurs[i] ?? 0;
  }

  return (
    <div className="ffl-band ffl-stack" data-testid="text-audio-player">
      <div className="ffl-row" style={{ gap: 10 }}>
        <button
          type="button"
          className="ff-btn ff-btn-primary"
          onClick={onPlayPause}
          disabled={state === 'loading'}
          data-testid="audio-play"
          aria-label={state === 'playing' ? 'Pause audio' : 'Play audio'}
        >
          {state === 'playing' ? ICON_PAUSE : ICON_PLAY}
          <span>{state === 'loading' ? 'Loading voice…' : state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Play'}</span>
        </button>
        <button
          type="button"
          className="ff-btn"
          onClick={() => {
            stop();
            void playTrack(0);
          }}
          disabled={state === 'loading'}
          data-testid="audio-restart"
        >
          {ICON_RESTART}
          <span>Start again</span>
        </button>
        <button type="button" className="ff-btn" onClick={stop} disabled={state === 'stopped' || state === 'loading'} data-testid="audio-stop">
          {ICON_STOP}
          <span>Stop</span>
        </button>
        <span className="ffl-meta" style={{ fontVariantNumeric: 'tabular-nums' }} data-testid="audio-time">
          {fmtTime(elapsed)} / {fmtTime(total)}
        </span>
        <span className="ffl-row" role="group" aria-label="Audio speed" style={{ gap: 0, marginLeft: 'auto' }}>
          {AUDIO_SPEEDS.map(([r, label, ariaLabel]) => (
            <button
              key={r}
              type="button"
              className={`ffl-speed${rate === r ? ' on' : ''}`}
              onClick={() => changeRate(r)}
              aria-label={ariaLabel}
              title={ariaLabel}
              aria-pressed={rate === r}
              data-testid={`audio-speed-${r}`}
            >
              {label}
            </button>
          ))}
        </span>
      </div>

      {/* Interactive click-to-seek timeline across all lesson tracks */}
      <div className="ffl-seek-wrap" data-testid="audio-seek-wrap">
        <input
          type="range"
          className="ffl-seek-input"
          min={0}
          max={total > 0 ? Number(total.toFixed(2)) : 0}
          step={0.1}
          value={total > 0 ? Math.min(elapsed, total) : 0}
          disabled={total <= 0 || state === 'loading'}
          onChange={(e) => seekTo(Number(e.target.value))}
          aria-label="Seek lesson audio"
          aria-valuetext={`${fmtTime(elapsed)} of ${fmtTime(total)}`}
          data-testid="audio-seek"
        />
        <div className="ffl-seek-track" aria-hidden="true">
          <div className="ffl-seek-fill" style={{ width: `${pct.toFixed(1)}%` }} />
          {total > 0 &&
            chapterStarts.slice(1).map((startSec, idx) => (
              <span
                key={idx}
                className="ffl-seek-mark"
                style={{ left: `${((startSec / total) * 100).toFixed(2)}%` }}
              />
            ))}
          <span className="ffl-seek-thumb" style={{ left: `${pct.toFixed(1)}%` }} />
        </div>
      </div>

      {/* Quick speaker / section jump buttons */}
      <div className="ffl-chapter-row" role="group" aria-label="Jump to speaker">
        <span className="ffl-meta" style={{ fontSize: '0.78rem', fontWeight: 500 }}>
          Jump to:
        </span>
        {lesson.text.map((part, i) => (
          <button
            key={i}
            type="button"
            className={`ffl-chapter-btn${activeIdx === i ? ' on' : ''}`}
            disabled={total <= 0 || state === 'loading'}
            onClick={() => seekTo(chapterStarts[i] ?? 0)}
            data-testid={`audio-chapter-${i}`}
          >
            <span>{chapterLabel(part.heading, i)}</span>
            {total > 0 && (
              <span style={{ opacity: activeIdx === i ? 0.85 : 0.7, fontVariantNumeric: 'tabular-nums' }}>
                {fmtTime(chapterStarts[i] ?? 0)}
              </span>
            )}
          </button>
        ))}
      </div>

      {audioNotice && (
        <div className="ffl-meta" style={{ fontWeight: 400 }} data-testid="audio-notice">
          {audioNotice}
        </div>
      )}
    </div>
  );
}

/** Plays one vocabulary clip; falls back to the app's Gemini voice (/api/tts) for words without a static file. */
function useWordAudio(lesson: LessonDefinition) {
  const current = useRef<HTMLAudioElement | null>(null);
  const urls = useRef(new Map<number, string>());
  const [missing, setMissing] = useState<Set<number>>(new Set());
  const stopCurrent = useCallback(() => current.current?.pause(), []);
  useOnOtherAudio('word', stopCurrent);

  useEffect(() => {
    const map = urls.current;
    setMissing(new Set());
    return () => {
      current.current?.pause();
      map.forEach((u) => {
        if (u.startsWith('blob:')) URL.revokeObjectURL(u);
      });
      map.clear();
    };
  }, [lesson]);

  const play = useCallback(
    async (i: number) => {
      const item = lesson.vocab[i];
      if (!item) return;
      let src = urls.current.get(i) ?? item.audio ?? null;
      if (!src) {
        const blob = await api.tts(`${item.word}. ${item.example}`).catch(() => null);
        if (!blob) {
          setMissing((prev) => new Set(prev).add(i));
          return;
        }
        src = URL.createObjectURL(blob);
        urls.current.set(i, src);
      }
      current.current?.pause();
      const a = makeAudio(src, 1);
      current.current = a;
      announcePlay('word');
      void a.play().catch(() => {});
    },
    [lesson.vocab],
  );

  return { play, missing };
}

// ---------------------------------------------------------------------------
// Visual grammar diagrams (Clothbound Blue inline SVG)
// ---------------------------------------------------------------------------

function GrammarVisual({ visual }: { visual: LessonDefinition['grammar']['visual'] }) {
  const w46Diagram = renderGrammarVisualW46(visual);
  if (w46Diagram) return w46Diagram;
  const w710Diagram = renderGrammarVisualW710(visual);
  if (w710Diagram) return w710Diagram;

  if (visual.kind === 'frequency_scale') {
    return (
      <div>
        <div className="ffl-row ffl-meta" style={{ justifyContent: 'space-between' }}>
          <span>100%</span>
          <span>0%</span>
        </div>
        <div className="ffl-scale-bar" />
        <div className="ffl-scale">
          {visual.words.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </div>
    );
  }

  if (visual.kind === 'future_compare') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="future-compare-diagram">
        <svg viewBox="0 0 640 164" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Future plans diagram comparing be going to and Present Continuous arrangements">
          {/* Two contrasting coursebook panels */}
          <rect x="18" y="14" width="290" height="78" rx="10" fill="#FFFFFF" stroke="#183B7E" strokeWidth="1.8" />
          <rect x="332" y="14" width="290" height="78" rx="10" fill="#FFFFFF" stroke="#157A4B" strokeWidth="1.8" />
          {/* Panel A */}
          <text x="34" y="37" fill="#183B7E" fontSize="12.5" fontWeight="800">
            Rule A · Personal Plan (be going to)
          </text>
          <text x="34" y="57" fill="#4E5B70" fontSize="11.5" fontWeight="600">
            Your intention or goal — flexible timing
          </text>
          <text x="34" y="77" fill="#141B29" fontSize="12" fontWeight="700">
            {visual.goingToExample}
          </text>
          {/* Panel B */}
          <text x="348" y="37" fill="#157A4B" fontSize="12.5" fontWeight="800">
            Rule B · Fixed Arrangement (be + -ing)
          </text>
          <text x="348" y="57" fill="#4E5B70" fontSize="11.5" fontWeight="600">
            On your calendar — date, time, or person set
          </text>
          <text x="348" y="77" fill="#141B29" fontSize="12" fontWeight="700">
            {visual.arrangementExample}
          </text>
          {/* Future timeline arrow underneath */}
          <line x1="28" y1="124" x2="606" y2="124" stroke="#B5C4DC" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="604,118 618,124 604,130" fill="#183B7E" />
          <line x1="112" y1="124" x2="604" y2="124" stroke="#183B7E" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="112" cy="124" r="6" fill="#C93B2B" />
          <text x="112" y="112" textAnchor="middle" fill="#C93B2B" fontSize="11.5" fontWeight="800">
            NOW
          </text>
          {visual.markers.map((marker, idx) => {
            const x = 212 + idx * 124;
            return (
              <g key={marker}>
                <circle cx={x} cy="124" r="5" fill={idx % 2 === 1 ? '#157A4B' : '#183B7E'} />
                <text x={x} y="150" textAnchor="middle" fill="#4E5B70" fontSize="11.5" fontWeight="600">
                  {marker}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'compare_ladder') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="compare-ladder-diagram">
        <svg
          viewBox="0 0 700 218"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Comparison ladder showing Base adjective, Rule A Comparative for two things, and Rule B Superlative for number one in a group"
        >
          {/* Header pill row */}
          <rect x="8" y="8" width="684" height="36" rx="8" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <text x="22" y="30" fill="#4E5B70" fontSize="11.5" fontWeight="700">
            Pattern
          </text>
          <text x="128" y="30" fill="#141B29" fontSize="11.5" fontWeight="700">
            Base
          </text>
          <text x="280" y="30" fill="#183B7E" fontSize="11.5" fontWeight="800">
            Rule A · Comparative (2)
          </text>
          <text x="488" y="30" fill="#157A4B" fontSize="11.5" fontWeight="800">
            Rule B · Superlative (#1)
          </text>
          {/* Ladder rows */}
          {visual.rows.map((row, idx) => {
            const y = 52 + idx * 40;
            const textY = y + 21;
            const isIrreg = idx === visual.rows.length - 1;
            return (
              <g key={row.label}>
                <rect
                  x="8"
                  y={y}
                  width="684"
                  height="32"
                  rx="7"
                  fill={isIrreg ? '#FDEEEB' : '#FFFFFF'}
                  stroke={isIrreg ? '#F3C0B9' : '#E4EAF4'}
                  strokeWidth="1.1"
                />
                <text x="22" y={textY} fill={isIrreg ? '#C93B2B' : '#4E5B70'} fontSize="11" fontWeight="700">
                  {row.label}
                </text>
                <text x="128" y={textY} fill="#141B29" fontSize="11.5" fontWeight="600">
                  {row.base}
                </text>
                <text x="260" y={textY} fill="#B5C4DC" fontSize="12" fontWeight="700">
                  →
                </text>
                <text x="280" y={textY} fill="#183B7E" fontSize="11.5" fontWeight="700">
                  {row.comparative}
                </text>
                <text x="468" y={textY} fill="#B5C4DC" fontSize="12" fontWeight="700">
                  →
                </text>
                <text x="488" y={textY} fill="#157A4B" fontSize="11.5" fontWeight="700">
                  {row.superlative}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'experience_bridge') {
    return (
      <div className="ffl-stack-lg" data-testid="experience-bridge-diagram">
        <div className="ffl-band" style={{ padding: '18px 20px' }}>
          <svg
            viewBox="0 0 660 156"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Timeline contrasting Present Perfect life experiences up to now with Past Simple specific finished times"
          >
            {/* Present Perfect life-up-to-now span */}
            <rect x="28" y="16" width="490" height="50" rx="10" fill="#FFFFFF" stroke="#183B7E" strokeWidth="1.8" />
            <text x="44" y="36" fill="#183B7E" fontSize="12" fontWeight="800">
              Rule A · Life Up to NOW (Present Perfect — have / has + V3)
            </text>
            <text x="44" y="54" fill="#4E5B70" fontSize="10.8" fontWeight="600">
              No fixed date · &quot;Have you ever tried a kayak?&quot; / &quot;I have never been abroad.&quot;
            </text>
            {/* Base timeline */}
            <line x1="28" y1="102" x2="626" y2="102" stroke="#B5C4DC" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="624,96 638,102 624,108" fill="#B5C4DC" />
            <line x1="28" y1="102" x2="518" y2="102" stroke="#183B7E" strokeWidth="4" strokeLinecap="round" />
            {/* Experience dots */}
            <circle cx="110" cy="102" r="5" fill="#183B7E" />
            <circle cx="385" cy="102" r="5" fill="#183B7E" />
            {/* Specific Past Simple moment pin */}
            <line x1="242" y1="84" x2="242" y2="122" stroke="#157A4B" strokeWidth="2.2" strokeDasharray="3 3" />
            <circle cx="242" cy="102" r="7" fill="#157A4B" stroke="#FFFFFF" strokeWidth="2" />
            <text x="242" y="140" textAnchor="middle" fill="#157A4B" fontSize="11.5" fontWeight="800">
              Rule B · Exact Past Time: Last July / Two months ago (Past Simple)
            </text>
            {/* NOW marker */}
            <line x1="518" y1="74" x2="518" y2="124" stroke="#C93B2B" strokeWidth="2.4" strokeDasharray="4 3" />
            <circle cx="518" cy="102" r="6" fill="#C93B2B" />
            <text x="518" y="140" textAnchor="middle" fill="#C93B2B" fontSize="12" fontWeight="800">
              NOW
            </text>
            <text x="596" y="92" textAnchor="middle" fill="#4E5B70" fontSize="11.5" fontWeight="600">
              Future
            </text>
          </svg>
        </div>

        <div>
          <div className="ffl-meta" style={{ marginBottom: 8 }}>
            Key irregular verbs in today’s stories (Base → Past Simple → Past Participle V3)
          </div>
          <div className="ffl-irreg-grid">
            {visual.participles.map(([base, past, v3]) => (
              <div key={base} className="ffl-irreg-cell" style={{ fontSize: '0.84rem', gap: 5 }}>
                <span className="ffl-meta" style={{ fontWeight: 500 }}>
                  {base}
                </span>
                <span aria-hidden="true" style={{ color: 'var(--ff-border-strong)' }}>
                  →
                </span>
                <span style={{ color: 'var(--ff-ink)', fontWeight: 600 }}>{past}</span>
                <span aria-hidden="true" style={{ color: 'var(--ff-border-strong)' }}>
                  →
                </span>
                <strong style={{ color: 'var(--ff-cloth)' }}>{v3}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (visual.kind === 'modal_scale') {
    const toneStyle = {
      blue: { bg: '#EEF3FA', border: '#C6D5EE', accent: '#183B7E' },
      green: { bg: '#EBF6F0', border: '#B7DFCA', accent: '#157A4B' },
      teal: { bg: '#ECFEFF', border: '#A5F3FC', accent: '#0E7490' },
      red: { bg: '#FDEEEB', border: '#F3C0B9', accent: '#C93B2B' },
    } as const;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="modal-scale-diagram">
        <svg
          viewBox="0 0 700 226"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Modal strength scale comparing Advice (should), Required rules (have to / must), Optional choice (don't have to), and Forbidden actions (mustn't)"
        >
          {/* Header row */}
          <rect x="8" y="8" width="684" height="32" rx="8" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <text x="22" y="28" fill="#4E5B70" fontSize="11" fontWeight="700">
            Level &amp; Rule
          </text>
          <text x="150" y="28" fill="#183B7E" fontSize="11" fontWeight="800">
            Modal Form
          </text>
          <text x="336" y="28" fill="#4E5B70" fontSize="11" fontWeight="700">
            Meaning
          </text>
          <text x="504" y="28" fill="#141B29" fontSize="11" fontWeight="700">
            Example
          </text>
          {/* Four color-coded strength rows */}
          {visual.rows.map((row, idx) => {
            const y = 48 + idx * 44;
            const palette = toneStyle[row.tone];
            return (
              <g key={row.tag}>
                <rect x="8" y={y} width="684" height="36" rx="8" fill="#FFFFFF" stroke="#E4EAF4" strokeWidth="1.1" />
                <rect
                  x="16"
                  y={y + 7}
                  width="124"
                  height="22"
                  rx="6"
                  fill={palette.bg}
                  stroke={palette.border}
                  strokeWidth="1"
                />
                <text x="78" y={y + 22} textAnchor="middle" fill={palette.accent} fontSize="10.2" fontWeight="800">
                  {row.tag}
                </text>
                <text x="150" y={y + 22} fill={palette.accent} fontSize="10.8" fontWeight="700">
                  {row.forms}
                </text>
                <text x="336" y={y + 22} fill="#4E5B70" fontSize="10.6" fontWeight="600">
                  {row.meaning}
                </text>
                <text x="504" y={y + 22} fill="#141B29" fontSize="10.6" fontWeight="600">
                  {row.example}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'verb_patterns') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="verb-patterns-diagram">
        <svg
          viewBox="0 0 700 234"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Two-column verb pattern organizer comparing Rule A verb plus -ing with Rule B verb plus to-infinitive and common mix-ups"
        >
          {/* Left column: Rule A — Verb + -ing */}
          <rect x="8" y="8" width="334" height="148" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="20" width="310" height="28" rx="7" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="38" textAnchor="middle" fill="#183B7E" fontSize="11.5" fontWeight="800">
            Rule A · Verb + -ing
          </text>
          {visual.ingVerbs.map((verb, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const x = 20 + col * 79;
            const y = 58 + row * 32;
            return (
              <g key={verb}>
                <rect x={x} y={y} width="72" height="24" rx="6" fill="#F8FAFD" stroke="#C6D5EE" strokeWidth="1" />
                <text x={x + 36} y={y + 16} textAnchor="middle" fill="#183B7E" fontSize="10.8" fontWeight="700">
                  {verb}
                </text>
              </g>
            );
          })}
          <text x="175" y="142" textAnchor="middle" fill="#4E5B70" fontSize="10.8" fontWeight="600">
            &quot;I enjoy planting herbs and avoid rushing.&quot;
          </text>

          {/* Right column: Rule B — Verb + to + base verb */}
          <rect x="358" y="8" width="334" height="148" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="20" width="310" height="28" rx="7" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="38" textAnchor="middle" fill="#157A4B" fontSize="11.5" fontWeight="800">
            Rule B · Verb + to + base verb
          </text>
          {visual.toVerbs.map((verb, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const x = 370 + col * 79;
            const y = 58 + row * 32;
            return (
              <g key={verb}>
                <rect x={x} y={y} width="72" height="24" rx="6" fill="#F6FBF8" stroke="#B7DFCA" strokeWidth="1" />
                <text x={x + 36} y={y + 16} textAnchor="middle" fill="#157A4B" fontSize="10.5" fontWeight="700">
                  {verb}
                </text>
              </g>
            );
          })}
          <text x="525" y="142" textAnchor="middle" fill="#4E5B70" fontSize="10.8" fontWeight="600">
            &quot;I decided to join and hope to learn more.&quot;
          </text>

          {/* Bottom Watch Out bar (2x2 generous columns) */}
          <rect x="8" y="166" width="684" height="60" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="183" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 366;
            const y = row === 0 ? 201 : 219;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.6" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'past_interruption') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="past-interruption-diagram">
        <svg
          viewBox="0 0 700 228"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Past Continuous timeline showing a longer background action with was or were plus verb-ing interrupted by a sudden Past Simple event"
        >
          {/* Main timeline panel */}
          <rect x="8" y="8" width="684" height="134" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          {/* Base timeline arrow */}
          <line x1="28" y1="68" x2="660" y2="68" stroke="#B5C4DC" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="658,62 672,68 658,74" fill="#B5C4DC" />
          {/* Longer background action bar (Past Continuous) */}
          <rect x="52" y="52" width="468" height="32" rx="16" fill="#EEF3FA" stroke="#183B7E" strokeWidth="2" />
          <text x="286" y="34" textAnchor="middle" fill="#183B7E" fontSize="11.5" fontWeight="800">
            Rule A · Longer Background Action (was / were + verb-ing)
          </text>
          <text x="194" y="72" textAnchor="middle" fill="#183B7E" fontSize="11" fontWeight="700">
            {visual.backgroundExample}
          </text>
          {/* Sudden interrupting event marker (Past Simple) */}
          <line x1="372" y1="46" x2="372" y2="104" stroke="#C93B2B" strokeWidth="2.5" strokeDasharray="4 3" />
          <circle cx="372" cy="68" r="8" fill="#C93B2B" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="218" y="102" width="308" height="28" rx="8" fill="#FDEEEB" stroke="#F3C0B9" strokeWidth="1.1" />
          <text x="372" y="120" textAnchor="middle" fill="#C93B2B" fontSize="10.8" fontWeight="800">
            Rule B · Sudden Event: {visual.eventExample}
          </text>
          {/* NOW vertical marker */}
          <line x1="606" y1="36" x2="606" y2="102" stroke="#7B8798" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="606" cy="68" r="5" fill="#7B8798" />
          <text x="606" y="28" textAnchor="middle" fill="#4E5B70" fontSize="11" fontWeight="800">
            NOW
          </text>

          {/* Bottom two-column While vs When cards */}
          <rect x="8" y="152" width="334" height="68" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="162" width="176" height="22" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="108" y="177" textAnchor="middle" fill="#183B7E" fontSize="10.4" fontWeight="800">
            while + Past Continuous
          </text>
          <text x="22" y="205" fill="#141B29" fontSize="10.8" fontWeight="600">
            {visual.whileExample}
          </text>

          <rect x="358" y="152" width="334" height="68" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="162" width="150" height="22" rx="6" fill="#FDEEEB" stroke="#F3C0B9" strokeWidth="1" />
          <text x="445" y="177" textAnchor="middle" fill="#C93B2B" fontSize="10.4" fontWeight="800">
            when + Past Simple
          </text>
          <text x="372" y="205" fill="#141B29" fontSize="10.8" fontWeight="600">
            {visual.whenExample}
          </text>
        </svg>
      </div>
    );
  }

  if (visual.kind === 'first_conditional') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="first-conditional-diagram">
        <svg
          viewBox="0 0 700 248"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="First Conditional diagram showing Rule A If plus Present Simple leading to Rule B will or won't plus base verb, plus common mix-ups"
        >
          {/* Left box: Rule A Condition */}
          <rect x="8" y="8" width="308" height="106" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="20" width="284" height="26" rx="7" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="162" y="37" textAnchor="middle" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Condition (If + Present Simple)
          </text>
          <text x="162" y="70" textAnchor="middle" fill="#141B29" fontSize="13.5" fontWeight="700">
            &ldquo;{visual.conditionExample}&rdquo;
          </text>
          <text x="162" y="96" textAnchor="middle" fill="#4E5B70" fontSize="10.4" fontWeight="600">
            Never put &quot;will&quot; or &quot;won&rsquo;t&quot; inside the if-clause
          </text>

          {/* Center arrow */}
          <line x1="322" y1="61" x2="366" y2="61" stroke="#183B7E" strokeWidth="3" strokeLinecap="round" />
          <polygon points="364,54 378,61 364,68" fill="#183B7E" />

          {/* Right box: Rule B Likely Result */}
          <rect x="384" y="8" width="308" height="106" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="396" y="20" width="284" height="26" rx="7" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="538" y="37" textAnchor="middle" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule B · Result (will / won&rsquo;t + base verb)
          </text>
          <text x="538" y="70" textAnchor="middle" fill="#141B29" fontSize="13.5" fontWeight="700">
            &ldquo;{visual.resultExample}&rdquo;
          </text>
          <text x="538" y="96" textAnchor="middle" fill="#4E5B70" fontSize="10.4" fontWeight="600">
            Comma after if-clause when If comes first
          </text>

          {/* Middle Flipped Order bar */}
          <rect x="8" y="124" width="684" height="44" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.1" />
          <rect x="20" y="135" width="138" height="22" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="89" y="150" textAnchor="middle" fill="#183B7E" fontSize="10.2" fontWeight="800">
            Flipped · No comma
          </text>
          <text x="174" y="150" fill="#141B29" fontSize="11.2" fontWeight="600">
            &ldquo;{visual.flippedExample}&rdquo;
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="178" width="684" height="62" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="195" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common First Conditional mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 366;
            const y = row === 0 ? 213 : 231;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.3" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'present_perfect_time') {
    const tonePalette = {
      blue: { bg: '#EEF3FA', border: '#C6D5EE', fg: '#183B7E' },
      green: { bg: '#EBF6F0', border: '#B7DFCA', fg: '#157A4B' },
      amber: { bg: '#FEF5E7', border: '#F0D4A2', fg: '#9A5B06' },
    } as const;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="present-perfect-time-diagram">
        <svg
          viewBox="0 0 700 264"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Present Perfect diagram contrasting for with a length of time, since with a starting point, and placement of just, already, and yet"
        >
          {/* Left card: Rule A FOR + Length of Time */}
          <rect x="8" y="8" width="334" height="108" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="24" rx="7" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="34" textAnchor="middle" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · FOR + Length of Time
          </text>
          <text x="175" y="61" textAnchor="middle" fill="#141B29" fontSize="11.5" fontWeight="700">
            {visual.forItems.join('  ·  ')}
          </text>
          <line x1="48" y1="80" x2="302" y2="80" stroke="#183B7E" strokeWidth="3" strokeLinecap="round" />
          <line x1="48" y1="73" x2="48" y2="87" stroke="#183B7E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="302" y1="73" x2="302" y2="87" stroke="#183B7E" strokeWidth="2.5" strokeLinecap="round" />
          <text x="175" y="103" textAnchor="middle" fill="#4E5B70" fontSize="10.2" fontWeight="600">
            Count how long it has lasted up to NOW
          </text>

          {/* Right card: Rule A SINCE + Starting Point */}
          <rect x="358" y="8" width="334" height="108" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="24" rx="7" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="34" textAnchor="middle" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule A · SINCE + Starting Point
          </text>
          <text x="525" y="61" textAnchor="middle" fill="#141B29" fontSize="11.5" fontWeight="700">
            {visual.sinceItems.join('  ·  ')}
          </text>
          <line x1="406" y1="80" x2="642" y2="80" stroke="#157A4B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="406" cy="80" r="6" fill="#157A4B" />
          <polygon points="638,74 652,80 638,86" fill="#157A4B" />
          <text x="525" y="103" textAnchor="middle" fill="#4E5B70" fontSize="10.2" fontWeight="600">
            Exact start point in the past → STILL true NOW
          </text>

          {/* Bottom box: Rule B just / already / yet */}
          <rect x="8" y="126" width="684" height="130" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <text x="22" y="146" fill="#183B7E" fontSize="10.6" fontWeight="800">
            Rule B · Recent Updates &amp; Checklists — where to put just, already &amp; yet
          </text>
          {visual.statusRows.map((row, idx) => {
            const p = tonePalette[row.tone];
            const y = 158 + idx * 31;
            return (
              <g key={row.tag}>
                <rect x="22" y={y} width="72" height="23" rx="6" fill={p.bg} stroke={p.border} strokeWidth="1" />
                <text x="58" y={y + 15.5} textAnchor="middle" fill={p.fg} fontSize="10.8" fontWeight="800">
                  {row.tag}
                </text>
                <text x="108" y={y + 15.5} fill="#4E5B70" fontSize="10.4" fontWeight="700">
                  {row.placement}
                </text>
                <text x="278" y={y + 15.5} fill="#141B29" fontSize="11" fontWeight="600">
                  &ldquo;{row.example}&rdquo;
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'quantifiers_scale') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="quantifiers-scale-diagram">
        <svg
          viewBox="0 0 700 266"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Quantifiers diagram contrasting countable plural nouns with uncountable nouns, some and any, and enough word order"
        >
          {/* Left card: Countable Plural */}
          <rect x="8" y="8" width="334" height="106" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="24" rx="7" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="34" textAnchor="middle" fill="#183B7E" fontSize="11" fontWeight="800">
            Rule A · Countable Plural (1, 2, 3…)
          </text>
          <text x="175" y="60" textAnchor="middle" fill="#183B7E" fontSize="12.5" fontWeight="800">
            many  ·  a few  ·  too many
          </text>
          <text x="175" y="81" textAnchor="middle" fill="#141B29" fontSize="10.8" fontWeight="600">
            {visual.countableExamples.join('  ·  ')}
          </text>
          <text x="175" y="101" textAnchor="middle" fill="#4E5B70" fontSize="10" fontWeight="600">
            Plural nouns you can count (eggs, bags, containers)
          </text>

          {/* Right card: Uncountable */}
          <rect x="358" y="8" width="334" height="106" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="24" rx="7" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="34" textAnchor="middle" fill="#157A4B" fontSize="11" fontWeight="800">
            Rule A · Uncountable (No -s, no a/an)
          </text>
          <text x="525" y="60" textAnchor="middle" fill="#157A4B" fontSize="12.5" fontWeight="800">
            much  ·  a little  ·  too much
          </text>
          <text x="525" y="81" textAnchor="middle" fill="#141B29" fontSize="10.8" fontWeight="600">
            {visual.uncountableExamples.join('  ·  ')}
          </text>
          <text x="525" y="101" textAnchor="middle" fill="#4E5B70" fontSize="10" fontWeight="600">
            Liquids, powders &amp; mass nouns (rice, salt, time, money)
          </text>

          {/* Middle bar: some & any (work with BOTH) */}
          <rect x="8" y="124" width="684" height="42" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.1" />
          <rect x="20" y="134" width="128" height="22" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="84" y="149" textAnchor="middle" fill="#183B7E" fontSize="10.2" fontWeight="800">
            BOTH · some / any
          </text>
          <text x="162" y="149" fill="#141B29" fontSize="10.8" fontWeight="600">
            Positive → some (&ldquo;some eggs / rice&rdquo;)   ·   Negatives &amp; ? → any (&ldquo;not any space / any ingredients?&rdquo;)
          </text>

          {/* Bottom card: Rule B enough placement + watch out */}
          <rect x="8" y="176" width="684" height="82" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="195" fill="#9A5B06" fontSize="10.3" fontWeight="800">
            Rule B · Word order with &ldquo;enough&rdquo; &amp; common mix-ups
          </text>
          <rect x="22" y="204" width="106" height="21" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="75" y="218.5" textAnchor="middle" fill="#183B7E" fontSize="10.2" fontWeight="800">
            enough + NOUN
          </text>
          <text x="138" y="218.5" fill="#141B29" fontSize="10.8" fontWeight="600">
            enough food · enough containers
          </text>
          <rect x="358" y="204" width="128" height="21" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="422" y="218.5" textAnchor="middle" fill="#157A4B" fontSize="10.2" fontWeight="800">
            ADJECTIVE + enough
          </text>
          <text x="496" y="218.5" fill="#141B29" fontSize="10.8" fontWeight="600">
            warm enough · big enough
          </text>
          {visual.watchOut.map((pair, idx) => {
            const xs = [22, 266, 476];
            return (
              <text key={pair.bad} x={xs[idx] ?? 22} y="246" fontSize="10.1" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'relative_clauses') {
    const tonePalette = {
      blue: { bg: '#EEF3FA', border: '#C6D5EE', fg: '#183B7E' },
      green: { bg: '#EBF6F0', border: '#B7DFCA', fg: '#157A4B' },
      amber: { bg: '#FEF5E7', border: '#F0D4A2', fg: '#9A5B06' },
    } as const;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="relative-clauses-diagram">
        <svg
          viewBox="0 0 700 264"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Defining relative clauses diagram contrasting who for people, which and that for things, and where plus subject and verb for places"
        >
          {/* Top 3 connector cards */}
          {visual.cards.map((card, idx) => {
            const p = tonePalette[card.tone];
            const x = 8 + idx * 232;
            const cx = x + 110;
            return (
              <g key={card.tag}>
                <rect x={x} y="8" width="220" height="110" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
                <rect x={x + 12} y="18" width="196" height="23" rx="6" fill={p.bg} stroke={p.border} strokeWidth="1" />
                <text x={cx} y="33.5" textAnchor="middle" fill={p.fg} fontSize="10.6" fontWeight="800">
                  {card.tag}
                </text>
                <text x={cx} y="60" textAnchor="middle" fill={p.fg} fontSize="13" fontWeight="800">
                  {card.connector}
                </text>
                <text x={cx} y="82" textAnchor="middle" fill="#141B29" fontSize="10.4" fontWeight="600">
                  &ldquo;{card.example}&rdquo;
                </text>
                <text x={cx} y="104" textAnchor="middle" fill="#4E5B70" fontSize="9.8" fontWeight="600">
                  {card.note}
                </text>
              </g>
            );
          })}

          {/* Middle Place Test bar */}
          <rect x="8" y="128" width="684" height="42" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.1" />
          <rect x="20" y="138" width="132" height="22" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="86" y="153" textAnchor="middle" fill="#183B7E" fontSize="10.2" fontWeight="800">
            Quick Place Test
          </text>
          <text x="166" y="153" fill="#141B29" fontSize="10.8" fontWeight="600">
            Verb next → which (&ldquo;a room which has windows&rdquo;)   ·   Subject + verb → where (&ldquo;a park where we meet&rdquo;)
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="180" width="684" height="76" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="199" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common relative clause mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 220 : 242;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'past_habits') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="past-habits-diagram">
        <svg
          viewBox="0 0 700 264"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Past habits timeline contrasting used to and didn't use to for changed past habits against usually for present habits and Past Simple for single events"
        >
          {/* Left card: Rule A Past Habits */}
          <rect x="8" y="8" width="334" height="162" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="24" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="34" textAnchor="middle" fill="#183B7E" fontSize="10.8" fontWeight="800">
            Rule A · Past Habits (No Longer True)
          </text>
          {/* Mini timeline dots */}
          <line x1="36" y1="60" x2="220" y2="60" stroke="#183B7E" strokeWidth="2.5" strokeLinecap="round" />
          {[52, 92, 132, 172].map((cx) => (
            <circle key={cx} cx={cx} cy="60" r="4.5" fill="#183B7E" />
          ))}
          <line x1="234" y1="49" x2="234" y2="71" stroke="#C93B2B" strokeWidth="2" strokeDasharray="3 3" />
          <text x="278" y="64" textAnchor="middle" fill="#4E5B70" fontSize="9.8" fontWeight="700">
            STOPPED
          </text>
          {visual.pastExamples.map((ex, i) => (
            <text key={ex} x="24" y={92 + i * 24} fill="#141B29" fontSize="10.5" fontWeight="600">
              <tspan fill="#183B7E" fontWeight="800">
                {i === 0 ? '+ ' : i === 1 ? '− ' : '? '}
              </tspan>
              &ldquo;{ex}&rdquo;
            </text>
          ))}

          {/* Right card: Rule B Contrasts */}
          <rect x="358" y="8" width="334" height="162" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="24" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="34" textAnchor="middle" fill="#157A4B" fontSize="10.8" fontWeight="800">
            Rule B · Do NOT Use &ldquo;used to&rdquo; Here!
          </text>

          <rect x="370" y="52" width="310" height="50" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="382" y="70" fill="#157A4B" fontSize="10.2" fontWeight="800">
            Present Habit → usually + Present Simple
          </text>
          <text x="382" y="90" fill="#141B29" fontSize="10.4" fontWeight="600">
            &ldquo;{visual.presentExample}&rdquo;
          </text>

          <rect x="370" y="110" width="310" height="50" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="382" y="128" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            One Single Past Event → Past Simple
          </text>
          <text x="382" y="148" fill="#141B29" fontSize="10.4" fontWeight="600">
            &ldquo;{visual.singlePastExample}&rdquo;
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="180" width="684" height="76" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="199" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — spelling &amp; contrast traps
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 220 : 242;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'possibility_deduction') {
    const tonePalette = {
      red: { bg: '#FCECEB', border: '#EBB8B4', fg: '#C93B2B' },
      blue: { bg: '#EEF3FA', border: '#C6D5EE', fg: '#183B7E' },
      green: { bg: '#EBF6F0', border: '#B7DFCA', fg: '#157A4B' },
    } as const;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="possibility-deduction-diagram">
        <svg
          viewBox="0 0 700 278"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Certainty scale showing can't be at 0 percent impossible, might may could at 50 percent possible, and must be at 95 percent almost sure"
        >
          {/* Top Certainty Scale Track */}
          <defs>
            <linearGradient id="ff-certainty-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C93B2B" />
              <stop offset="50%" stopColor="#183B7E" />
              <stop offset="100%" stopColor="#157A4B" />
            </linearGradient>
          </defs>
          <rect x="44" y="20" width="612" height="8" rx="4" fill="url(#ff-certainty-grad)" fillOpacity="0.88" />
          {[
            { cx: 118, color: '#C93B2B', label: '0% Impossible' },
            { cx: 350, color: '#183B7E', label: '~50% Possible' },
            { cx: 582, color: '#157A4B', label: '95% Almost Sure' },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.cx} cy="24" r="7.5" fill={pt.color} stroke="#FFFFFF" strokeWidth="2.5" />
              <text x={pt.cx} y="44" textAnchor="middle" fill={pt.color} fontSize="10.4" fontWeight="800">
                {pt.label}
              </text>
            </g>
          ))}

          {/* 3 Certainty Level Cards */}
          {visual.levels.map((lv, idx) => {
            const p = tonePalette[lv.tone];
            const x = 8 + idx * 232;
            const cx = x + 110;
            return (
              <g key={lv.tag}>
                <rect x={x} y="56" width="220" height="122" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
                <rect x={x + 12} y="66" width="196" height="23" rx="6" fill={p.bg} stroke={p.border} strokeWidth="1" />
                <text x={cx} y="81.5" textAnchor="middle" fill={p.fg} fontSize="10.5" fontWeight="800">
                  {lv.tag}
                </text>
                <text x={cx} y="109" textAnchor="middle" fill={p.fg} fontSize="12.6" fontWeight="800">
                  {lv.forms}
                </text>
                <text x={cx} y="133" textAnchor="middle" fill="#141B29" fontSize="10.4" fontWeight="600">
                  &ldquo;{lv.example}&rdquo;
                </text>
                <text x={cx} y="158" textAnchor="middle" fill="#4E5B70" fontSize="9.8" fontWeight="600">
                  {lv.note}
                </text>
              </g>
            );
          })}

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="190" width="684" height="78" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="210" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common possibility &amp; deduction mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 232 : 254;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'state_action') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="state-action-diagram">
        <svg
          viewBox="0 0 700 286"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Present Simple versus Present Continuous diagram contrasting action verbs in routines and temporary situations against state verbs that never take -ing"
        >
          {/* Left card: Rule A Action Verbs */}
          <rect x="8" y="8" width="334" height="184" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="24" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="34" textAnchor="middle" fill="#183B7E" fontSize="10.6" fontWeight="800">
            Rule A · Action Verbs (Simple vs. -ing)
          </text>

          <rect x="20" y="52" width="310" height="58" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="32" y="70" fill="#183B7E" fontSize="10.2" fontWeight="800">
            Permanent Routine → Present Simple
          </text>
          <text x="32" y="92" fill="#141B29" fontSize="10.4" fontWeight="600">
            &ldquo;{visual.routineExample}&rdquo;
          </text>

          <rect x="20" y="120" width="310" height="58" rx="8" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="32" y="138" fill="#157A4B" fontSize="10.2" fontWeight="800">
            Right Now / Temporary → am / is / are + -ing
          </text>
          <text x="32" y="160" fill="#141B29" fontSize="10.4" fontWeight="600">
            &ldquo;{visual.tempExample}&rdquo;
          </text>

          {/* Right card: Rule B State Verbs */}
          <rect x="358" y="8" width="334" height="184" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="24" rx="6" fill="#FEF5E7" stroke="#F0D4A2" strokeWidth="1" />
          <text x="525" y="34" textAnchor="middle" fill="#9A5B06" fontSize="10.6" fontWeight="800">
            Rule B · State Verbs (NO -ing!)
          </text>

          {/* State verb pills (2 rows of 4) */}
          {visual.stateVerbs.map((verb, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const px = 370 + col * 79;
            const py = 52 + row * 28;
            return (
              <g key={verb}>
                <rect x={px} y={py} width="73" height="22" rx="6" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1" />
                <text x={px + 36.5} y={py + 14.5} textAnchor="middle" fill="#9A5B06" fontSize="9.8" fontWeight="700">
                  {verb}
                </text>
              </g>
            );
          })}

          <text x="372" y="124" fill="#141B29" fontSize="10.2" fontWeight="700">
            &ldquo;{visual.stateExample}&rdquo;
          </text>
          <rect x="370" y="134" width="310" height="48" rx="7" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="380" y="152" fill="#4E5B70" fontSize="9.4" fontWeight="700">
            Dual verbs: <tspan fill="#183B7E">{visual.dualPairs[0]?.state}</tspan>
          </text>
          <text x="380" y="170" fill="#4E5B70" fontSize="9.4" fontWeight="700">
            vs. action: <tspan fill="#157A4B">{visual.dualPairs[0]?.action}</tspan>
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="202" width="684" height="76" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="221" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — state verb &amp; temporary-action traps
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 242 : 264;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'articles_map') {
    const tonePalette = {
      blue: { bg: '#EEF3FA', border: '#C6D5EE', fg: '#183B7E' },
      green: { bg: '#EBF6F0', border: '#B7DFCA', fg: '#157A4B' },
      amber: { bg: '#FEF5E7', border: '#F0D4A2', fg: '#9A5B06' },
    } as const;
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="articles-map-diagram">
        <svg
          viewBox="0 0 700 264"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Articles diagram contrasting a and an for first mention and jobs, the for specific and unique items, and zero article for general nouns, meals, and single countries"
        >
          {visual.cards.map((card, idx) => {
            const p = tonePalette[card.tone];
            const x = 8 + idx * 232;
            const cx = x + 110;
            return (
              <g key={card.tag}>
                <rect x={x} y="8" width="220" height="114" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
                <rect x={x + 12} y="18" width="196" height="23" rx="6" fill={p.bg} stroke={p.border} strokeWidth="1" />
                <text x={cx} y="33.5" textAnchor="middle" fill={p.fg} fontSize="10.5" fontWeight="800">
                  {card.tag}
                </text>
                <text x={cx} y="60" textAnchor="middle" fill={p.fg} fontSize="12" fontWeight="800">
                  {card.forms}
                </text>
                <text x={cx} y="84" textAnchor="middle" fill="#141B29" fontSize="10.4" fontWeight="600">
                  &ldquo;{card.example}&rdquo;
                </text>
                <text x={cx} y="106" textAnchor="middle" fill="#4E5B70" fontSize="9.8" fontWeight="600">
                  {card.note}
                </text>
              </g>
            );
          })}

          {/* Middle Sound & Mention Shortcut */}
          <rect x="8" y="132" width="684" height="40" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.1" />
          <rect x="20" y="141" width="128" height="22" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="84" y="156" textAnchor="middle" fill="#183B7E" fontSize="10.2" fontWeight="800">
            2-Step Test
          </text>
          <text x="162" y="156" fill="#141B29" fontSize="10.6" fontWeight="600">
            General plural/uncountable? → Ø   ·   Specific or 2nd mention? → the   ·   One of many / job? → a / an
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="182" width="684" height="74" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="201" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common article mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 222 : 244;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'passive_voice') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="passive-voice-diagram">
        <svg
          viewBox="0 0 700 288"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Passive voice diagram showing active to passive transformation and contrasting Present Passive is or are plus V3 with Past Passive was or were plus V3"
        >
          {/* Top Active -> Passive Flip Banner */}
          <rect x="8" y="8" width="684" height="58" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="84" height="19" rx="5" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="62" y="31" textAnchor="middle" fill="#183B7E" fontSize="9.6" fontWeight="800">
            Active
          </text>
          <text x="114" y="31" fill="#4E5B70" fontSize="10.4" fontWeight="600">
            &ldquo;{visual.activeExample}&rdquo;
          </text>
          <rect x="20" y="41" width="84" height="19" rx="5" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="62" y="54" textAnchor="middle" fill="#157A4B" fontSize="9.6" fontWeight="800">
            Passive
          </text>
          <text x="114" y="54" fill="#141B29" fontSize="10.6" fontWeight="700">
            &ldquo;{visual.passiveExample}&rdquo;
          </text>

          {/* Left Card: Rule A Present Passive */}
          <rect x="8" y="76" width="334" height="114" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="86" width="310" height="23" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="101.5" textAnchor="middle" fill="#183B7E" fontSize="10.5" fontWeight="800">
            Rule A · Present Passive (Processes &amp; Facts)
          </text>
          <text x="175" y="130" textAnchor="middle" fill="#183B7E" fontSize="12.2" fontWeight="800">
            {visual.presentFormula}
          </text>
          <text x="175" y="156" textAnchor="middle" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.presentExample}&rdquo;
          </text>
          <text x="175" y="177" textAnchor="middle" fill="#4E5B70" fontSize="9.6" fontWeight="600">
            Singular: is + V3 · Plural: are + V3
          </text>

          {/* Right Card: Rule B Past Passive */}
          <rect x="358" y="76" width="334" height="114" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="86" width="310" height="23" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="101.5" textAnchor="middle" fill="#157A4B" fontSize="10.5" fontWeight="800">
            Rule B · Past Passive (History + by …)
          </text>
          <text x="525" y="130" textAnchor="middle" fill="#157A4B" fontSize="12.2" fontWeight="800">
            {visual.pastFormula}
          </text>
          <text x="525" y="156" textAnchor="middle" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.pastExample}&rdquo;
          </text>
          <text x="525" y="177" textAnchor="middle" fill="#4E5B70" fontSize="9.6" fontWeight="600">
            Singular: was + V3 · Plural: were + V3
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="200" width="684" height="78" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="220" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common passive voice mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 242 : 264;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'second_conditional') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="second-conditional-diagram">
        <svg
          viewBox="0 0 700 278"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Second Conditional diagram contrasting real First Conditional plans against imaginary If plus Past Simple with would plus base verb and If I were you advice"
        >
          {/* Left card: First Conditional recap */}
          <rect x="8" y="8" width="334" height="114" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="23" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="175" y="33.5" textAnchor="middle" fill="#157A4B" fontSize="10.4" fontWeight="800">
            Compare · Real Plan (Day 9 First Cond.)
          </text>
          <text x="175" y="61" textAnchor="middle" fill="#157A4B" fontSize="11.6" fontWeight="800">
            If + Present Simple, will + base
          </text>
          <text x="175" y="86" textAnchor="middle" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.firstExample}&rdquo;
          </text>
          <text x="175" y="108" textAnchor="middle" fill="#4E5B70" fontSize="9.6" fontWeight="600">
            Realistic &amp; likely to happen
          </text>

          {/* Right card: Second Conditional */}
          <rect x="358" y="8" width="334" height="114" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="23" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="525" y="33.5" textAnchor="middle" fill="#183B7E" fontSize="10.4" fontWeight="800">
            Rule A · Imaginary / Dream (Today!)
          </text>
          <text x="525" y="61" textAnchor="middle" fill="#183B7E" fontSize="11.6" fontWeight="800">
            If + Past Simple, would / wouldn’t + base
          </text>
          <text x="525" y="86" textAnchor="middle" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.secondExample}&rdquo;
          </text>
          <text x="525" y="108" textAnchor="middle" fill="#4E5B70" fontSize="9.6" fontWeight="600">
            Unlikely or imaginary present/future (NO &ldquo;would&rdquo; after If!)
          </text>

          {/* Middle Rule B Advice Spotlight */}
          <rect x="8" y="132" width="684" height="46" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.1" />
          <rect x="20" y="143" width="150" height="24" rx="6" fill="#FEF5E7" stroke="#F0D4A2" strokeWidth="1" />
          <text x="95" y="159" textAnchor="middle" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Rule B · If I were you
          </text>
          <text x="184" y="159" fill="#141B29" fontSize="10.8" fontWeight="700">
            &ldquo;{visual.wereExample}&rdquo;
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="188" width="684" height="80" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="208" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — common Second Conditional mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 230 : 252;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'connectors_flow') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="connectors-flow-diagram">
        <svg
          viewBox="0 0 700 288"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Connectors diagram contrasting although, even though, and however for contrast against because, because of, and so for reason and result"
        >
          {/* Left card: Rule A Contrast */}
          <rect x="8" y="8" width="334" height="178" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="24" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="34" textAnchor="middle" fill="#183B7E" fontSize="10.6" fontWeight="800">
            Rule A · Contrast (Surprising Turn)
          </text>

          <rect x="20" y="50" width="310" height="58" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="32" y="68" fill="#183B7E" fontSize="10.4" fontWeight="800">
            although / even though + subject + verb  (NO &ldquo;but&rdquo;!)
          </text>
          <text x="32" y="92" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.contrastExample}&rdquo;
          </text>

          <rect x="20" y="116" width="310" height="58" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="32" y="134" fill="#183B7E" fontSize="10.4" fontWeight="800">
            Sentence 1. However, Sentence 2.  (New sentence!)
          </text>
          <text x="32" y="158" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.howeverExample}&rdquo;
          </text>

          {/* Right card: Rule B Reason & Result */}
          <rect x="358" y="8" width="334" height="178" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="24" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="34" textAnchor="middle" fill="#157A4B" fontSize="10.6" fontWeight="800">
            Rule B · Reason &amp; Result (Cause → Effect)
          </text>

          <rect x="370" y="50" width="310" height="58" rx="8" fill="#F6FBF8" stroke="#CDE5D7" strokeWidth="1" />
          <text x="382" y="68" fill="#157A4B" fontSize="10.4" fontWeight="800">
            because + clause   ·   because of + noun
          </text>
          <text x="382" y="92" fill="#141B29" fontSize="9.8" fontWeight="600">
            &ldquo;{visual.reasonExample}&rdquo;
          </text>

          <rect x="370" y="116" width="310" height="58" rx="8" fill="#F6FBF8" stroke="#CDE5D7" strokeWidth="1" />
          <text x="382" y="134" fill="#157A4B" fontSize="10.4" fontWeight="800">
            cause, so + result   (NEVER &ldquo;because … so&rdquo;!)
          </text>
          <text x="382" y="158" fill="#141B29" fontSize="10.1" fontWeight="600">
            &ldquo;{visual.resultExample}&rdquo;
          </text>

          {/* Bottom Watch Out bar (2x2) */}
          <rect x="8" y="198" width="684" height="82" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="218" fill="#9A5B06" fontSize="10.2" fontWeight="800">
            Watch out — never double-connect a sentence!
          </text>
          {visual.watchOut.map((pair, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = col === 0 ? 22 : 358;
            const y = row === 0 ? 240 : 264;
            return (
              <text key={pair.bad} x={x} y={y} fontSize="10.2" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798"> → </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'indirect_questions') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="indirect-questions-diagram">
        <svg
          viewBox="0 0 700 336"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Polite indirect questions diagram contrasting direct inverted questions with polite statement word order for Wh- and Yes/No questions"
        >
          {/* Top Direct -> Indirect Transformation Banner */}
          <rect x="8" y="8" width="684" height="62" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="90" height="20" rx="5" fill="#FDEEEB" stroke="#F3C0B9" strokeWidth="1" />
          <text x="65" y="31.5" textAnchor="middle" fill="#C93B2B" fontSize="9.6" fontWeight="800">
            Direct (Blunt)
          </text>
          <text x="120" y="31.5" fill="#4E5B70" fontSize="10.3" fontWeight="600">
            &ldquo;{visual.directWh}&rdquo;
          </text>
          <rect x="20" y="43" width="90" height="20" rx="5" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="65" y="56.5" textAnchor="middle" fill="#157A4B" fontSize="9.6" fontWeight="800">
            Polite Indirect
          </text>
          <text x="120" y="56.5" fill="#141B29" fontSize="10.2" fontWeight="700">
            &ldquo;{visual.indirectWh}&rdquo;
          </text>

          {/* Left Card: Rule A Wh- Indirect Questions */}
          <rect x="8" y="80" width="334" height="112" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="90" width="310" height="23" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="105.5" textAnchor="middle" fill="#183B7E" fontSize="10.5" fontWeight="800">
            Rule A · Wh- Indirect (Statement Order)
          </text>
          <text x="175" y="133" textAnchor="middle" fill="#183B7E" fontSize="11.4" fontWeight="800">
            {visual.whFormula}
          </text>
          <text x="175" y="157" textAnchor="middle" fill="#141B29" fontSize="10.2" fontWeight="600">
            Could you tell me where the entrance is?
          </text>
          <text x="175" y="178" textAnchor="middle" fill="#4E5B70" fontSize="9.6" fontWeight="600">
            Drop &ldquo;do / does / did&rdquo; — keep SUBJECT before VERB!
          </text>

          {/* Right Card: Rule B Yes/No Indirect Questions */}
          <rect x="358" y="80" width="334" height="112" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="90" width="310" height="23" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="105.5" textAnchor="middle" fill="#157A4B" fontSize="10.5" fontWeight="800">
            Rule B · Yes / No Indirect (if / whether)
          </text>
          <text x="525" y="133" textAnchor="middle" fill="#157A4B" fontSize="11.4" fontWeight="800">
            {visual.yesNoFormula}
          </text>
          <text x="525" y="157" textAnchor="middle" fill="#141B29" fontSize="10.1" fontWeight="600">
            &ldquo;{visual.yesNoExample}&rdquo;
          </text>
          <text x="525" y="178" textAnchor="middle" fill="#4E5B70" fontSize="9.6" fontWeight="600">
            Add &ldquo;if&rdquo; or &ldquo;whether&rdquo; — never invert &ldquo;is / are&rdquo;!
          </text>

          {/* Bottom Watch Out bar (4 full-width rows so polite questions never crowd) */}
          <rect x="8" y="202" width="684" height="126" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="222" fill="#9A5B06" fontSize="10.4" fontWeight="800">
            Watch out — word-order traps in polite questions
          </text>
          {visual.watchOut.map((pair, idx) => {
            const y = 244 + idx * 23;
            return (
              <text key={pair.bad} x={22} y={y} fontSize="10.4" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798">   →   </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'question_tags') {
    return (
      <div className="ffl-band" style={{ padding: '18px 20px' }} data-testid="question-tags-diagram">
        <svg
          viewBox="0 0 700 340"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Question Tags and Natural Agreement diagram comparing positive-negative tag flipping with So and Neither plus auxiliary agreement"
        >
          {/* Left card: Rule A Question Tags */}
          <rect x="8" y="8" width="334" height="186" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="20" y="18" width="310" height="24" rx="6" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="34" textAnchor="middle" fill="#183B7E" fontSize="10.6" fontWeight="800">
            Rule A · Question Tags (Flip + / −)
          </text>

          <rect x="20" y="50" width="310" height="44" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="32" y="66" fill="#183B7E" fontSize="9.8" fontWeight="800">
            + statement → − tag
          </text>
          <text x="32" y="84" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.posTagExample}&rdquo;
          </text>

          <rect x="20" y="100" width="310" height="44" rx="8" fill="#FAFBF9" stroke="#DCE5F2" strokeWidth="1" />
          <text x="32" y="116" fill="#183B7E" fontSize="9.8" fontWeight="800">
            − statement → + tag
          </text>
          <text x="32" y="134" fill="#141B29" fontSize="10.2" fontWeight="600">
            &ldquo;{visual.negTagExample}&rdquo;
          </text>

          <rect x="20" y="150" width="310" height="34" rx="8" fill="#EEF3FA" stroke="#C6D5EE" strokeWidth="1" />
          <text x="175" y="171" textAnchor="middle" fill="#183B7E" fontSize="9.8" fontWeight="700">
            Specials: {visual.specialTags}
          </text>

          {/* Right card: Rule B Natural Agreement */}
          <rect x="358" y="8" width="334" height="186" rx="10" fill="#FFFFFF" stroke="#D7DFEC" strokeWidth="1.2" />
          <rect x="370" y="18" width="310" height="24" rx="6" fill="#EBF6F0" stroke="#B7DFCA" strokeWidth="1" />
          <text x="525" y="34" textAnchor="middle" fill="#157A4B" fontSize="10.6" fontWeight="800">
            Rule B · Natural Agreement (So / Neither)
          </text>

          <rect x="370" y="50" width="310" height="58" rx="8" fill="#F6FBF8" stroke="#CDE5D7" strokeWidth="1" />
          <text x="382" y="68" fill="#157A4B" fontSize="10.2" fontWeight="800">
            Agree with + : So + auxiliary + I
          </text>
          <text x="382" y="92" fill="#141B29" fontSize="9.6" fontWeight="600">
            {visual.soExample}
          </text>

          <rect x="370" y="116" width="310" height="68" rx="8" fill="#F6FBF8" stroke="#CDE5D7" strokeWidth="1" />
          <text x="382" y="134" fill="#157A4B" fontSize="10.2" fontWeight="800">
            Agree with − : Neither + auxiliary + I  (NO &ldquo;not&rdquo;!)
          </text>
          <text x="382" y="156" fill="#141B29" fontSize="9.5" fontWeight="600">
            {visual.neitherExample}
          </text>
          <text x="382" y="174" fill="#4E5B70" fontSize="9.2" fontWeight="600">
            Match the exact auxiliary (am / do / did / have / can)
          </text>

          {/* Bottom Watch Out bar (4 full-width rows for clean breathing room) */}
          <rect x="8" y="206" width="684" height="126" rx="10" fill="#FFFBF5" stroke="#EAD8B8" strokeWidth="1.1" />
          <text x="22" y="226" fill="#9A5B06" fontSize="10.4" fontWeight="800">
            Watch out — classic tag &amp; agreement mix-ups
          </text>
          {visual.watchOut.map((pair, idx) => {
            const y = 248 + idx * 23;
            return (
              <text key={pair.bad} x={22} y={y} fontSize="10.4" fontWeight="600">
                <tspan fill="#C93B2B">✗ {pair.bad}</tspan>
                <tspan fill="#7B8798">   →   </tspan>
                <tspan fill="#157A4B" fontWeight="700">
                  ✓ {pair.good}
                </tspan>
              </text>
            );
          })}
        </svg>
      </div>
    );
  }

  // Past Simple Timeline SVG + Compact Irregular Verbs Table
  if (visual.kind !== 'past_timeline') return null;
  return (
    <div className="ffl-stack-lg" data-testid="past-timeline-diagram">
      <div className="ffl-band" style={{ padding: '18px 20px' }}>
        <svg viewBox="0 0 640 112" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Past Simple timeline showing finished events before now">
          {/* Base timeline line */}
          <line x1="28" y1="54" x2="606" y2="54" stroke="#B5C4DC" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="604,48 618,54 604,60" fill="#B5C4DC" />
          {/* Finished past highlight segment */}
          <line x1="90" y1="54" x2="360" y2="54" stroke="#183B7E" strokeWidth="4" strokeLinecap="round" />
          {/* Event dots in finished past */}
          <circle cx="150" cy="54" r="8" fill="#183B7E" />
          <circle cx="290" cy="54" r="8" fill="#183B7E" />
          <circle cx="150" cy="54" r="14" fill="none" stroke="#183B7E" strokeOpacity="0.22" strokeWidth="2" />
          {/* NOW vertical marker */}
          <line x1="470" y1="24" x2="470" y2="82" stroke="#C93B2B" strokeWidth="2.5" strokeDasharray="4 3" />
          <circle cx="470" cy="54" r="6" fill="#C93B2B" />
          {/* Labels */}
          <text x="150" y="28" textAnchor="middle" fill="#183B7E" fontSize="13" fontWeight="700">
            Finished Past
          </text>
          <text x="290" y="28" textAnchor="middle" fill="#183B7E" fontSize="12" fontWeight="600">
            booked · missed · met
          </text>
          <text x="470" y="18" textAnchor="middle" fill="#C93B2B" fontSize="13" fontWeight="800">
            NOW
          </text>
          <text x="560" y="42" textAnchor="middle" fill="#4E5B70" fontSize="12" fontWeight="600">
            Future
          </text>
          {/* Time markers underneath */}
          {visual.markers.map((marker, idx) => (
            <text key={marker} x={78 + idx * 105} y="96" textAnchor="middle" fill="#4E5B70" fontSize="12" fontWeight="600">
              {marker}
            </text>
          ))}
        </svg>
      </div>

      <div>
        <div className="ffl-meta" style={{ marginBottom: 8 }}>
          Common irregular past verbs in today’s story
        </div>
        <div className="ffl-irreg-grid">
          {visual.irregulars.map(([base, past]) => (
            <div key={base} className="ffl-irreg-cell">
              <span className="ffl-meta" style={{ fontWeight: 500 }}>
                {base}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--ff-border-strong)' }}>
                →
              </span>
              <strong style={{ color: 'var(--ff-cloth)' }}>{past}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

function SavedIndicator({ status, savedAt }: { status: SaveStatus; savedAt: Date | null }) {
  const time = savedAt?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  if (status === 'saving')
    return (
      <span className="ffl-saved saving" data-testid="save-status">
        Saving…
      </span>
    );
  if (status === 'error')
    return (
      <span className="ffl-saved error" data-testid="save-status">
        Not saved yet. Trying again…
      </span>
    );
  return (
    <span className="ffl-saved" data-testid="save-status" aria-live="polite">
      <IconCheck size={15} />
      {time ? `Saved on this laptop · ${time}` : 'Your answers save automatically'}
    </span>
  );
}

function highlightMatches(text: string, regex: RegExp): ReactNode[] {
  return text.split(regex).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="ffl-adv">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function LessonPage({ lesson }: { lesson: LessonDefinition }) {
  const { profile, quota, refreshVault, refreshRecap } = useApp();
  const { data, update, saveNow, status, savedAt, loadError } = useLessonState<LessonSavedState>(lesson.id, DEFAULTS);
  const [flagged, setFlagged] = useState<Rule | null>(null);
  const flagTimer = useRef<number | null>(null);
  const [highlight, setHighlight] = useState(false);
  const [playingPara, setPlayingPara] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [matchMsg, setMatchMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [notebookErr, setNotebookErr] = useState<string | null>(null);
  const resumed = useRef(false);
  const wordAudio = useWordAudio(lesson);

  const scrollTo = (n: number) => document.getElementById(`sec-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Reset per-lesson transient UI flags when navigating between Day 1 and Day 2
  useEffect(() => {
    resumed.current = false;
    setFlagged(null);
    setHighlight(false);
    setPlayingPara(null);
    setPicked(null);
    setMatchMsg(null);
    setNotebookErr(null);
  }, [lesson.id]);

  // Resume: jump to the section the learner was last working in
  useEffect(() => {
    if (!data || resumed.current) return;
    resumed.current = true;
    if (data.currentSection > 1) window.setTimeout(() => scrollTo(data.currentSection), 150);
  }, [data]);

  useEffect(
    () => () => {
      if (flagTimer.current !== null) window.clearTimeout(flagTimer.current);
    },
    [],
  );

  const flagRule = (r: Rule) => {
    setFlagged(r);
    if (flagTimer.current !== null) window.clearTimeout(flagTimer.current);
    flagTimer.current = window.setTimeout(() => setFlagged(null), 4000);
  };

  const setIn = (section: number, fn: (s: LessonSavedState) => LessonSavedState) =>
    update((prev) => ({ ...prev, currentSection: section, state: fn(prev.state) }));

  const finishSection = (n: number) => {
    update((prev) => ({
      ...prev,
      sectionsDone: [...new Set([...prev.sectionsDone, n])].sort((a, b) => a - b),
      currentSection: Math.min(SECTION_COUNT, n + 1),
    }));
    saveNow();
    if (n < SECTION_COUNT) window.setTimeout(() => scrollTo(n + 1), 50);
  };

  const onParagraph = useCallback((i: number | null) => setPlayingPara(i), []);

  const topics = profile?.interests ?? [];

  if (loadError) {
    return (
      <div className="ffl" style={{ paddingTop: 32 }}>
        <div className="ff-banner ff-banner-error">{loadError}</div>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="ffl ffl-meta" style={{ paddingTop: 32 }}>
        Loading Day {lesson.day}…
      </div>
    );
  }

  const s = data.state;
  const done = new Set(data.sectionsDone);
  const allDone = done.size === SECTION_COUNT;
  const ex = lesson.exercises;

  const ruleText = (r: Rule) => lesson.grammar.rules[r].wrongHint;

  // Quietly collect real mistakes into Daily Recap (uppercase/lowercase & punctuation differences are never collected)
  const recordRecap = (kind: RecapExerciseKind, refId: string, lastWrong: string) => {
    void api
      .recordRecap({
        lessonId: lesson.id,
        kind,
        refId,
        lastWrong: lastWrong.slice(0, 240),
        date: localTodayIso(),
      })
      .then(() => refreshRecap())
      .catch(() => {});
  };

  // ----- typed answer helpers -----
  const typedResult = (key: string, answers: readonly string[]): boolean | null => {
    const value = s.typed[key] ?? '';
    if (!value.trim() || s.checked[key] !== value) return null;
    return matchesAny(value, answers);
  };

  const checkGroup = (section: number, keys: { key: string; answers: readonly string[]; rule?: Rule }[]) => {
    setIn(section, (st) => {
      const checked = { ...st.checked };
      for (const k of keys) {
        const v = st.typed[k.key] ?? '';
        if (v.trim()) checked[k.key] = v;
      }
      return { ...st, checked };
    });
    saveNow();
    const wrongItems: { kind: RecapExerciseKind; refId: string; lastWrong: string; rule?: Rule }[] = [];
    for (const k of keys) {
      const v = (s.typed[k.key] ?? '').trim();
      if (!v || matchesAny(v, k.answers)) continue;
      const [prefix, refId] = k.key.split('-');
      if ((prefix === 'rw' || prefix === 'vf' || prefix === 'q' || prefix === 'e2') && refId !== undefined) {
        wrongItems.push({ kind: prefix, refId, lastWrong: v, rule: k.rule });
      }
    }
    const firstRule = wrongItems.find((w) => w.rule)?.rule;
    if (firstRule) flagRule(firstRule);
    if (wrongItems.length > 0) {
      const today = localTodayIso();
      void Promise.allSettled(
        wrongItems.map((w) =>
          api.recordRecap({
            lessonId: lesson.id,
            kind: w.kind,
            refId: w.refId,
            lastWrong: w.lastWrong.slice(0, 240),
            date: today,
          }),
        ),
      ).then(() => refreshRecap());
    }
  };

  const groupScore = (keys: { key: string; answers: readonly string[] }[]) => {
    const results = keys.map((k) => typedResult(k.key, k.answers));
    const answered = results.filter((r) => r !== null).length;
    return answered ? `${results.filter((r) => r === true).length} / ${keys.length} correct` : '';
  };

  const typedInput = (section: number, key: string, answers: readonly string[], opts: { width?: number; full?: boolean; label: string }) => {
    const r = typedResult(key, answers);
    return (
      <input
        className={`ffl-inp${opts.full ? ' full' : ''}${r === true ? ' right' : r === false ? ' wrong' : ''}`}
        style={opts.width ? { width: opts.width } : undefined}
        value={s.typed[key] ?? ''}
        onChange={(e) => {
          const value = e.target.value;
          setIn(section, (st) => ({ ...st, typed: { ...st.typed, [key]: value } }));
        }}
        aria-label={opts.label}
        autoComplete="off"
        spellCheck={false}
        data-testid={`typed-${key}`}
      />
    );
  };

  const gapLine = (section: number, prefix: string, items: readonly GapItem[], i: number, width: number) => {
    const g = items[i]!;
    const key = `${prefix}-${i}`;
    const r = typedResult(key, g.answers);
    const joinAfter = g.after.startsWith(',') || g.after.startsWith('.') || g.after.startsWith('?') ? '' : ' ';
    const answerShown = prefix === 'q' ? `${g.before ? `${g.before} ` : ''}${g.answers[0]}${joinAfter}${g.after}` : g.answers[0];
    return (
      <div key={key}>
        <div className="ffl-row">
          <span className="ffl-item-num">{i + 1}.</span>
          {g.before && <span>{g.before}</span>}
          {typedInput(section, key, g.answers, { width, label: `Gap ${i + 1}` })}
          {g.hint && <span className="ffl-meta">({g.hint})</span>}
          <span>{g.after}</span>
        </div>
        {g.answerLine && (
          <div className="ffl-meta" style={{ marginLeft: 26, fontWeight: 400 }}>
            Answer: <em>{g.answerLine}</em>
          </div>
        )}
        {r === true && (
          <div className="ffl-fb ok" style={{ marginLeft: 26 }}>
            Correct
          </div>
        )}
        {r === false && (
          <div className="ffl-fb no" style={{ marginLeft: 26 }}>
            {g.rule ? `${ruleText(g.rule)} ` : prefix === 'q' ? ex.questionsWrongHint : ''}
            Answer: {answerShown}
          </div>
        )}
      </div>
    );
  };

  const keysFor = (prefix: string, items: readonly { answers: readonly string[]; rule?: Rule }[]) =>
    items.map((it, i) => ({ key: `${prefix}-${i}`, answers: it.answers, rule: it.rule }));

  // ----- AI Coach Interview (Section 5) -----
  const handleInterviewUpdate = (next: LessonInterviewState | null, opts?: { markComplete?: boolean }) => {
    update((prev) => ({
      ...prev,
      currentSection: 5,
      sectionsDone: opts?.markComplete
        ? [...new Set([...prev.sectionsDone, 5])].sort((a, b) => a - b)
        : prev.sectionsDone,
      state: { ...prev.state, interview: next },
    }));
    saveNow();
  };

  const sectionHead = (n: number, title: string, lead: ReactNode) => (
    <div>
      <h2 className="ffl-h2">{title}</h2>
      <p className="ffl-lead">
        About {lesson.sectionMinutes[n - 1]} minutes · {lead}
      </p>
    </div>
  );

  const finishButton = (n: number, label: string) => (
    <div className="ffl-end">
      <button type="button" className="ff-btn ff-btn-primary" onClick={() => finishSection(n)} data-testid={`finish-${n}`}>
        {done.has(n) && <IconCheck size={15} />}
        <span>{done.has(n) ? `${label} · Done` : label}</span>
      </button>
    </div>
  );

  return (
    <div data-testid="day-player-page" data-lesson-id={lesson.id}>
      {/* Sticky lesson header */}
      <div className="ffl-head">
        <div className="ffl-head-inner">
          <div className="ffl-row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div className="ffl-meta">
                <Link
                  to={`/week/${getWeekForDay(lesson.day)}`}
                  className="ffl-meta"
                  style={{ textDecoration: 'none' }}
                  data-testid="day-back-course"
                >
                  <span className="ffl-row" style={{ display: 'inline-flex', gap: 4 }}>
                    <IconArrowLeft size={13} /> Week {getWeekForDay(lesson.day)}
                  </span>
                </Link>{' '}
                · Day {lesson.day} · Pre-Intermediate → Intermediate · About {lesson.minutes} minutes
              </div>
              <h1 className="ffl-title">{lesson.title}</h1>
            </div>
            <SavedIndicator status={status} savedAt={savedAt} />
          </div>
          <nav className="ffl-nav" aria-label="Lesson sections">
            {lesson.sections.map((name, i) => {
              const n = i + 1;
              return (
                <button
                  key={name}
                  type="button"
                  className={`ffl-nav-item${done.has(n) ? ' done' : ''}${data.currentSection === n ? ' current' : ''}`}
                  onClick={() => {
                    update((prev) => ({ ...prev, currentSection: n }));
                    scrollTo(n);
                  }}
                  data-testid={`nav-section-${n}`}
                >
                  <span className="ffl-dot">{done.has(n) ? <IconCheck size={12} /> : n}</span>
                  {name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="ffl">
        {/* 1 VOCABULARY */}
        <section className="ffl-sec" id="sec-1" data-testid="section-1">
          <div className="ffl-num">1</div>
          <div className="ffl-body">
            {sectionHead(1, 'Vocabulary', lesson.vocabLead)}
            <div>
              <div className="ffl-task-title">A · Listen and learn</div>
              <div style={{ borderTop: '1px solid var(--ff-border)' }}>
                {lesson.vocab.map((v, i) => {
                  const isSaved = s.savedWords.includes(i);
                  return (
                    <div className="ffl-word-row" key={v.word}>
                      <button
                        type="button"
                        className="ff-btn ff-btn-sm"
                        onClick={() => void wordAudio.play(i)}
                        disabled={wordAudio.missing.has(i)}
                        aria-label={`Listen to ${v.word}`}
                        title={wordAudio.missing.has(i) ? 'Audio for this word is not available right now' : undefined}
                        data-testid={`word-audio-${i}`}
                      >
                        {ICON_SOUND}
                      </button>
                      <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                        <div>
                          <strong style={{ fontSize: '1.02rem' }}>{v.word}</strong>{' '}
                          <span className="ffl-meta" style={{ fontWeight: 400 }}>
                            · {v.meaning}
                          </span>
                        </div>
                        <div className="ffl-meta" style={{ fontWeight: 400, fontStyle: 'italic' }}>
                          {v.example}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="ff-btn ff-btn-sm"
                        style={isSaved ? { color: 'var(--ff-emerald)' } : undefined}
                        disabled={isSaved}
                        onClick={() => {
                          setNotebookErr(null);
                          void api
                            .capture({ wrong: v.word, right: v.meaning, note: v.example, source: 'reading' })
                            .then(() => {
                              setIn(1, (st) => ({
                                ...st,
                                savedWords: st.savedWords.includes(i) ? st.savedWords : [...st.savedWords, i],
                              }));
                              saveNow();
                              void refreshVault();
                            })
                            .catch((err) => setNotebookErr(errorMessage(err)));
                        }}
                        data-testid={`word-save-${i}`}
                      >
                        {isSaved ? <IconCheck size={14} /> : <IconPlus size={14} />}
                        <span>{isSaved ? 'In Word Notebook' : 'Word Notebook'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
              {notebookErr && <div className="ffl-fb no">{notebookErr}</div>}
            </div>

            <div>
              <div className="ffl-task-title">B · Match each word to its meaning</div>
              <p className="ffl-hint">Tap a word, then tap its meaning.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
                <div className="ffl-stack">
                  {lesson.match.map((w, pairIndex) => {
                    const isMatched = s.matched.includes(w);
                    const pairClass = isMatched ? ` right ffl-match-pair-${pairIndex % 8}` : picked === w ? ' picked' : '';
                    return (
                      <button
                        key={w}
                        type="button"
                        className={`ffl-opt ffl-match-opt${pairClass}`}
                        style={{ fontWeight: 600 }}
                        disabled={isMatched}
                        onClick={() => setPicked(w)}
                        data-testid={`match-word-${w}`}
                        data-match-pair={isMatched ? pairIndex : undefined}
                      >
                        <span>{w}</span>
                        {isMatched && (
                          <span className="ffl-match-badge" aria-label={`Match ${pairIndex + 1}`}>
                            {pairIndex + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="ffl-stack">
                  {lesson.matchMeaningOrder.map((w) => {
                    const isMatched = s.matched.includes(w);
                    const pairIndex = lesson.match.indexOf(w);
                    const pairClass = isMatched && pairIndex >= 0 ? ` right ffl-match-pair-${pairIndex % 8}` : '';
                    const meaning = lesson.vocab.find((v) => v.word === w)?.meaning ?? '';
                    return (
                      <button
                        key={w}
                        type="button"
                        className={`ffl-opt ffl-match-opt${pairClass}`}
                        disabled={isMatched}
                        onClick={() => {
                          if (!picked) {
                            setMatchMsg({ ok: false, text: 'Tap a word on the left first.' });
                            return;
                          }
                          if (picked === w) {
                            const totalMatched = s.matched.length + 1;
                            setIn(1, (st) => ({ ...st, matched: [...st.matched, w] }));
                            setMatchMsg({
                              ok: true,
                              text: totalMatched === lesson.match.length ? 'All 6 matched. Nice work!' : 'Correct!',
                            });
                            setPicked(null);
                          } else {
                            setMatchMsg({ ok: false, text: 'Not quite. Try another meaning.' });
                            recordRecap('match', picked, meaning);
                          }
                        }}
                        data-testid={`match-meaning-${w}`}
                        data-match-pair={isMatched && pairIndex >= 0 ? pairIndex : undefined}
                      >
                        <span>{meaning}</span>
                        {isMatched && pairIndex >= 0 && (
                          <span className="ffl-match-badge" aria-label={`Match ${pairIndex + 1}`}>
                            {pairIndex + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              {matchMsg && <div className={`ffl-fb ${matchMsg.ok ? 'ok' : 'no'}`}>{matchMsg.text}</div>}
            </div>
            {finishButton(1, 'Finish Vocabulary')}
          </div>
        </section>

        {/* 2 LISTEN & READ */}
        <section className="ffl-sec" id="sec-2" data-testid="section-2">
          <div className="ffl-num">2</div>
          <div className="ffl-body">
            {sectionHead(2, 'Listen & Read', 'Listen first with the text hidden. Then show the text and read along.')}
            <TextAudioPlayer lesson={lesson} onParagraph={onParagraph} />
            <div>
              <button
                type="button"
                className="ff-btn ff-btn-sm"
                onClick={() => setIn(2, (st) => ({ ...st, textShown: !st.textShown }))}
                data-testid="toggle-text"
              >
                {s.textShown ? 'Hide text' : 'Show text'}
              </button>
            </div>
            {s.textShown && (
              <article className="ffl-article" data-testid="reading-text">
                {lesson.text.map((p, i) => (
                  <div key={i}>
                    {p.heading && <h3>{p.heading}</h3>}
                    <p
                      className={`ffl-para${playingPara === i ? ' playing' : ''}`}
                      style={i === 0 ? { fontStyle: 'italic', color: 'var(--ff-muted)' } : undefined}
                    >
                      {highlight ? highlightMatches(p.text, lesson.grammar.highlightRegex) : p.text}
                    </p>
                  </div>
                ))}
                {lesson.helpfulWords.length > 0 && (
                  <div className="ffl-band" style={{ marginTop: 16, fontSize: '0.9rem' }}>
                    <strong>Helpful words: </strong>
                    {lesson.helpfulWords.map((h, i) => (
                      <span key={h.word} className="ffl-meta" style={{ fontWeight: 400 }}>
                        <strong style={{ color: 'var(--ff-ink)' }}>{h.word}</strong> {h.meaning}
                        {i < lesson.helpfulWords.length - 1 ? ' · ' : ''}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            )}

            <div>
              <div className="ffl-task-title">A · True or false?</div>
              <div className="ffl-stack-lg">
                {lesson.trueFalse.map((t, i) => {
                  const chosen = s.tf[i];
                  const answered = chosen !== undefined;
                  const ok = answered && chosen === t.answer;
                  return (
                    <div key={i} style={{ paddingBottom: 12, borderBottom: '1px solid var(--ff-border)' }}>
                      <div style={{ marginBottom: 6 }}>
                        {i + 1}. {t.statement}
                      </div>
                      <div className="ffl-row">
                        {[true, false].map((v) => (
                          <button
                            key={String(v)}
                            type="button"
                            className={`ffl-opt${chosen === v ? (ok ? ' right' : ' wrong') : ''}`}
                            style={{ width: 'auto', padding: '6px 14px' }}
                            onClick={() => {
                              setIn(2, (st) => ({ ...st, tf: { ...st.tf, [i]: v } }));
                              if (v !== t.answer) recordRecap('tf', String(i), v ? 'True' : 'False');
                            }}
                            data-testid={`tf-${i}-${v ? 'true' : 'false'}`}
                          >
                            {v ? 'True' : 'False'}
                          </button>
                        ))}
                      </div>
                      {answered && <div className={`ffl-fb ${ok ? 'ok' : 'no'}`}>{(ok ? 'Correct. ' : 'Not quite. ') + t.why}</div>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="ffl-task-title">B · Choose the best answer</div>
              <div className="ffl-stack-lg">
                {lesson.choice.map((m, i) => {
                  const chosen = s.mc[i];
                  return (
                    <div key={i}>
                      <div style={{ marginBottom: 8, fontWeight: 600 }}>
                        {lesson.trueFalse.length + i + 1}. {m.question}
                      </div>
                      <div className="ffl-stack">
                        {m.options.map((o, k) => (
                          <button
                            key={o}
                            type="button"
                            className={`ffl-opt${chosen === k ? (k === m.answer ? ' right' : ' wrong') : ''}`}
                            onClick={() => {
                              setIn(2, (st) => ({ ...st, mc: { ...st.mc, [i]: k } }));
                              if (k !== m.answer) recordRecap('mc', String(i), o);
                            }}
                            data-testid={`mc-${i}-${k}`}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                      {chosen !== undefined && (
                        <div className={`ffl-fb ${chosen === m.answer ? 'ok' : 'no'}`}>
                          {chosen === m.answer ? `Correct. ${m.why}` : 'Try again.'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {finishButton(2, 'Finish Listen & Read')}
          </div>
        </section>

        {/* 3 GRAMMAR */}
        <section className="ffl-sec" id="sec-3" data-testid="section-3">
          <div className="ffl-num">3</div>
          <div className="ffl-body">
            {sectionHead(3, lesson.grammar.heading, lesson.grammar.subtitle)}
            <GrammarVisual visual={lesson.grammar.visual} />

            <div className="ffl-stack-lg">
              {(['A', 'B'] as const).map((r) => {
                const rule = lesson.grammar.rules[r];
                return (
                  <div key={r} className="ffl-row" style={{ alignItems: 'flex-start', gap: 16, flexWrap: 'nowrap' }}>
                    <span className={`ffl-rule${flagged === r ? ' flag' : ''}`} data-testid={`rule-${r}`}>
                      {r}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{rule.title}</div>
                      <div className="ffl-meta" style={{ fontWeight: 400 }}>
                        {rule.formula}
                      </div>
                      <ul style={{ marginTop: 6, paddingLeft: 18 }}>
                        {rule.examples.map((exSentence) => (
                          <li key={exSentence}>{exSentence}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}

              {lesson.grammar.notes.map((note) => (
                <div key={note.lead} className="ffl-band" style={{ fontSize: '0.92rem' }}>
                  <strong>{note.lead}</strong> {note.body}
                </div>
              ))}
            </div>

            <div>
              <div className="ffl-task-title">Find it in the text</div>
              <p className="ffl-hint">{lesson.grammar.noticePrompt}</p>
              <button
                type="button"
                className="ff-btn ff-btn-sm"
                style={{ marginBottom: 12 }}
                onClick={() => {
                  const next = !highlight;
                  setHighlight(next);
                  if (next) {
                    setIn(3, (st) => ({ ...st, textShown: true }));
                    window.setTimeout(
                      () => document.querySelector('[data-testid="reading-text"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
                      50,
                    );
                  }
                }}
                data-testid="highlight-adverbs"
              >
                {highlight ? 'Remove highlights' : lesson.grammar.highlightButton}
              </button>
              <div className="ffl-stack">
                {lesson.grammar.notice.map((n, i) => {
                  const chosen = s.notice[i];
                  const ok = chosen === n.rule;
                  return (
                    <div key={i} className="ffl-row" style={{ paddingBottom: 10, borderBottom: '1px solid var(--ff-border)' }}>
                      <span style={{ flex: '1 1 240px' }}>{n.sentence}</span>
                      {(['A', 'B'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          className={`ffl-opt${chosen === r ? (ok ? ' right' : ' wrong') : ''}`}
                          style={{ width: 'auto', padding: '6px 14px' }}
                          onClick={() => {
                            setIn(3, (st) => ({ ...st, notice: { ...st.notice, [i]: r } }));
                            if (r !== n.rule) recordRecap('notice', String(i), `Rule ${r}`);
                          }}
                          data-testid={`notice-${i}-${r}`}
                        >
                          Rule {r}
                        </button>
                      ))}
                      {chosen && (
                        <span className={`ffl-fb ${ok ? 'ok' : 'no'}`} style={{ marginTop: 0 }}>
                          {ok ? 'Correct' : lesson.grammar.rules[n.rule].noticeWrongHint}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {finishButton(3, 'Finish Grammar')}
          </div>
        </section>

        {/* 4 EXERCISES */}
        <section className="ffl-sec" id="sec-4" data-testid="section-4">
          <div className="ffl-num">4</div>
          <div className="ffl-body" style={{ gap: 36 }}>
            {sectionHead(4, 'Exercises', 'Four grammar exercises (A–D), today’s words (E), and word order (F).')}

            <div>
              <div className="ffl-task-title">A · Which sentence is correct?</div>
              <p className="ffl-hint">If you choose the wrong one, the rule you need lights up in red in section 3.</p>
              <div className="ffl-stack-lg">
                {ex.pickSentence.map((e, i) => {
                  const chosen = s.pick[i];
                  return (
                    <div key={i}>
                      <div className="ffl-item-num" style={{ marginBottom: 6 }}>
                        {i + 1}.
                      </div>
                      <div className="ffl-stack">
                        {e.options.map((o, k) => (
                          <button
                            key={o}
                            type="button"
                            className={`ffl-opt${chosen === k ? (k === e.answer ? ' right' : ' wrong') : ''}`}
                            onClick={() => {
                              setIn(4, (st) => ({ ...st, pick: { ...st.pick, [i]: k } }));
                              if (k !== e.answer) {
                                flagRule(e.rule);
                                recordRecap('pick', String(i), o);
                              }
                            }}
                            data-testid={`pick-${i}-${k}`}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                      {chosen !== undefined && (
                        <div className={`ffl-fb ${chosen === e.answer ? 'ok' : 'no'}`}>
                          {chosen === e.answer ? `Correct. Rule ${e.rule}.` : `Not quite. ${ruleText(e.rule)}`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="ffl-task-title">{ex.rewriteTitle}</div>
              <p className="ffl-hint">{ex.rewriteHint}</p>
              <div className="ffl-stack-lg">
                {ex.rewrite.map((e, i) => {
                  const key = `rw-${i}`;
                  const r = typedResult(key, e.answers);
                  return (
                    <div key={key}>
                      <div style={{ marginBottom: 6 }}>
                        <span className="ffl-item-num">{i + 1}.</span> {e.sentence}{' '}
                        <strong style={{ color: 'var(--ff-cloth)' }}>({e.word})</strong>
                      </div>
                      {typedInput(4, key, e.answers, { full: true, label: `Rewrite sentence ${i + 1}` })}
                      {r === true && <div className="ffl-fb ok">Correct</div>}
                      {r === false && (
                        <div className="ffl-fb no">
                          {ruleText(e.rule)} Answer: {e.answers[0]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="ffl-row" style={{ marginTop: 12 }}>
                <button type="button" className="ff-btn" onClick={() => checkGroup(4, keysFor('rw', ex.rewrite))} data-testid="check-rw">
                  Check answers
                </button>
                <span className="ffl-meta" data-testid="score-rw">
                  {groupScore(keysFor('rw', ex.rewrite))}
                </span>
              </div>
            </div>

            <div>
              <div className="ffl-task-title">{ex.verbFormTitle}</div>
              <p className="ffl-hint">{ex.verbFormHint}</p>
              <div className="ffl-stack">{ex.verbForm.map((_, i) => gapLine(4, 'vf', ex.verbForm, i, 180))}</div>
              <div className="ffl-row" style={{ marginTop: 12 }}>
                <button type="button" className="ff-btn" onClick={() => checkGroup(4, keysFor('vf', ex.verbForm))} data-testid="check-vf">
                  Check answers
                </button>
                <span className="ffl-meta" data-testid="score-vf">
                  {groupScore(keysFor('vf', ex.verbForm))}
                </span>
              </div>
            </div>

            <div>
              <div className="ffl-task-title">{ex.questionsTitle}</div>
              <p className="ffl-hint">{ex.questionsHint}</p>
              <div className="ffl-stack-lg">{ex.questions.map((_, i) => gapLine(4, 'q', ex.questions, i, 200))}</div>
              <div className="ffl-row" style={{ marginTop: 12 }}>
                <button type="button" className="ff-btn" onClick={() => checkGroup(4, keysFor('q', ex.questions))} data-testid="check-q">
                  Check answers
                </button>
                <span className="ffl-meta" data-testid="score-q">
                  {groupScore(keysFor('q', ex.questions))}
                </span>
              </div>
            </div>

            <div>
              <div className="ffl-task-title">E · Complete the sentences with today’s words</div>
              <p className="ffl-hint">Use these words and phrases:</p>
              <div className="ffl-row" style={{ marginBottom: 14 }}>
                {ex.wordBank.map((w) => (
                  <span key={w} className="ffl-chip">
                    {w}
                  </span>
                ))}
              </div>
              <div className="ffl-stack">{ex.vocabGaps.map((_, i) => gapLine(4, 'e2', ex.vocabGaps, i, 200))}</div>
              <div className="ffl-row" style={{ marginTop: 12 }}>
                <button type="button" className="ff-btn" onClick={() => checkGroup(4, keysFor('e2', ex.vocabGaps))} data-testid="check-e2">
                  Check answers
                </button>
                <span className="ffl-meta" data-testid="score-e2">
                  {groupScore(keysFor('e2', ex.vocabGaps))}
                </span>
              </div>
            </div>

            <div>
              <div className="ffl-task-title">F · Put the words in order</div>
              <p className="ffl-hint">Tap the words in the right order. Tap a word in your sentence to remove it.</p>
              <div className="ffl-stack-lg">
                {ex.order.map((o, i) => {
                  const built = s.order[i] ?? [];
                  const complete = built.length === o.words.length;
                  const ok = complete && built.join('|') === o.answer.join('|');
                  return (
                    <div key={i}>
                      <div className="ffl-item-num" style={{ marginBottom: 6 }}>
                        {i + 1}.
                      </div>
                      <div className="ffl-order-box" data-testid={`order-box-${i}`}>
                        {built.length === 0 && (
                          <span className="ffl-meta" style={{ fontWeight: 400 }}>
                            Your sentence appears here
                          </span>
                        )}
                        {built.map((w, k) => (
                          <button
                            key={`${w}-${k}`}
                            type="button"
                            className="ffl-chip on"
                            onClick={() =>
                              setIn(4, (st) => ({
                                ...st,
                                order: { ...st.order, [i]: (st.order[i] ?? []).filter((_, idx) => idx !== k) },
                              }))
                            }
                          >
                            {w}
                          </button>
                        ))}
                        {complete && <strong>{o.end}</strong>}
                      </div>
                      <div className="ffl-row" style={{ marginTop: 8 }}>
                        {(() => {
                          const remaining = new Map<string, number>();
                          for (const bw of built) remaining.set(bw, (remaining.get(bw) ?? 0) + 1);
                          return o.words.map((w, wi) => {
                            const usedCount = remaining.get(w) ?? 0;
                            const isUsed = usedCount > 0;
                            if (isUsed) remaining.set(w, usedCount - 1);
                            return (
                              <button
                                key={`${w}-${wi}`}
                                type="button"
                                className={`ffl-chip${isUsed ? ' used' : ''}`}
                                disabled={isUsed}
                                onClick={() => {
                                  if (isUsed) return;
                                  const next = [...built, w];
                                  setIn(4, (st) => ({ ...st, order: { ...st.order, [i]: next } }));
                                  if (next.length === o.words.length && next.join('|') !== o.answer.join('|')) {
                                    flagRule(o.rule);
                                    recordRecap('order', String(i), next.join(' '));
                                  }
                                }}
                                data-testid={`order-${i}-${w}`}
                              >
                                {w}
                              </button>
                            );
                          });
                        })()}
                      </div>
                      {complete && (
                        <div className={`ffl-fb ${ok ? 'ok' : 'no'}`}>
                          {ok ? `Correct: ${o.answer.join(' ')}${o.end}` : 'Not quite. Tap a word to remove it and try again.'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {finishButton(4, 'Finish Exercises')}
          </div>
        </section>

        {/* 5 AI COACH INTERVIEW */}
        <section className="ffl-sec" id="sec-5" data-testid="section-5">
          <div className="ffl-num">5</div>
          <div className="ffl-body">
            {sectionHead(5, lesson.aiTask.heading, 'Your AI coach asks focused questions on one topic, corrects mistakes gently, and wraps up when you hit today’s goals.')}
            <LessonInterviewSection
              lesson={lesson}
              interview={s.interview ?? null}
              learnerName={profile?.displayName ?? 'You'}
              topics={topics}
              aiOnline={quota?.aiMode === 'online'}
              onUpdate={handleInterviewUpdate}
            />
            {finishButton(5, `Finish Day ${lesson.day}`)}
          </div>
        </section>

        {allDone && (
          <div className="ffl-done-banner" data-testid="day-complete-banner">
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--ff-emerald)' }}>Day {lesson.day} complete</div>
            <p style={{ marginTop: 4 }}>
              You finished all 5 sections
              {s.savedWords.length ? ` and saved ${s.savedWords.length} word${s.savedWords.length === 1 ? '' : 's'} to your Word Notebook` : ''}.
              Everything is saved on this laptop.
            </p>
            <div className="ffl-row" style={{ marginTop: 12 }}>
              <Link to="/profile" className="ff-btn ff-btn-sm">
                View Progress in Profile
              </Link>
              {(() => {
                const weekQuiz = getQuizForCompletedDay(lesson.day);
                return weekQuiz ? (
                  <Link
                    to={`/quiz/${weekQuiz.week}`}
                    className="ff-btn ff-btn-primary ff-btn-sm"
                    data-testid={`open-week-${weekQuiz.week}-quiz-banner`}
                  >
                    Take Week {weekQuiz.week} Checkpoint Quiz
                  </Link>
                ) : null;
              })()}
              {getLessonByDay(lesson.day + 1) && (
                <Link to={`/day/${lesson.day + 1}`} className="ff-btn ff-btn-primary ff-btn-sm">
                  Continue to Day {lesson.day + 1}
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
