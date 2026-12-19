import { useCallback, useEffect, useRef, useState } from 'react';
import {
  LIVE_DAILY_SECONDS_CAP,
  type AudioEvaluationResult,
  type Intent,
  type LiveServerMessage,
} from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { AiCoachingWarningBanner } from '../components/ApiKeyGuide';
import { formatClock } from '../lib/format';
import {
  floatToPcm16,
  LinearResampler,
  LIVE_INPUT_RATE,
  LIVE_OUTPUT_RATE,
  pcm16ToFloat,
  rmsLevel,
  scheduleChunk,
} from '../lib/pcm';
import { createSilentWavBlob } from '../lib/wav';
import { sfx } from '../audio/procedural-sfx';
import { IconClock, IconLightbulb, IconMic, IconSpark, IconStop } from '../components/Icons';

export interface SpeakingPrep {
  point: string;
  reason: string;
  example: string;
  pointAgain: string;
}

export interface SpeakingRoleplayStudioProps {
  prompt?: string;
  intent?: Intent;
  seconds?: number;
  phase?: 1 | 2 | 3;
  prep?: SpeakingPrep;
  ideaSpark?: [string, string, string];
  day?: number;
  defaultTab?: 'guided' | 'live';
  onEvaluated?: (result: AudioEvaluationResult) => void;
}

const DEFAULT_PROMPT = 'Tell a friend about a typical day in your life — from morning coffee to how you relax in the evening.';
const DEFAULT_PREP: SpeakingPrep = {
  point: 'Start with how your morning usually begins.',
  reason: 'Share one thing you focus on during the day.',
  example: 'Give one concrete detail or favorite moment.',
  pointAgain: 'End with how you unwind in the evening.',
};
const DEFAULT_SPARKS: [string, string, string] = ['Morning coffee', 'Main focus', 'Evening unwind'];

function pickRecorderMime(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg'];
  return candidates.find((c) => MediaRecorder.isTypeSupported(c)) ?? '';
}

export function SpeakingRoleplayStudio({
  prompt = DEFAULT_PROMPT,
  intent = 'present_routine',
  seconds = 60,
  prep = DEFAULT_PREP,
  ideaSpark = DEFAULT_SPARKS,
  day,
  defaultTab = 'guided',
  onEvaluated,
}: SpeakingRoleplayStudioProps) {
  const { quota, refreshQuota } = useApp();
  const [tab, setTab] = useState<'guided' | 'live'>(defaultTab);

  // Guided Recording state
  const [recording, setRecording] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const [showIdeas, setShowIdeas] = useState(false);
  const [activeSparks, setActiveSparks] = useState<string[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [evalResult, setEvalResult] = useState<AudioEvaluationResult | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const meterCtxRef = useRef<AudioContext | null>(null);
  const meterRafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const silenceStartRef = useRef<number>(Date.now());
  const audioUrlRef = useRef<string | null>(null);

  // Live Voice Chat state (gemini-3.8-live BFF relay)
  const [liveStatus, setLiveStatus] = useState<'idle' | 'connecting' | 'live' | 'ended'>('idle');
  const [liveModel, setLiveModel] = useState<string | null>(null);
  const [liveSecondsLeft, setLiveSecondsLeft] = useState<number>(() => {
    const cap = quota?.liveSecondsCap ?? LIVE_DAILY_SECONDS_CAP;
    return Math.max(0, cap - (quota?.liveSecondsUsed ?? 0));
  });
  const [liveTranscript, setLiveTranscript] = useState<{ role: 'user' | 'model' | 'system'; text: string }[]>([]);
  const [liveError, setLiveError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const liveCtxRef = useRef<AudioContext | null>(null);
  const liveStreamRef = useRef<MediaStream | null>(null);
  const workletNodeRef = useRef<AudioWorkletNode | null>(null);
  const nextPlayTimeRef = useRef<number>(0);

  useEffect(() => {
    const cap = quota?.liveSecondsCap ?? LIVE_DAILY_SECONDS_CAP;
    setLiveSecondsLeft(Math.max(0, cap - (quota?.liveSecondsUsed ?? 0)));
  }, [quota]);

  const cleanupGuidedRecording = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (meterRafRef.current !== null) {
      window.cancelAnimationFrame(meterRafRef.current);
      meterRafRef.current = null;
    }
    if (meterCtxRef.current) {
      void meterCtxRef.current.close().catch(() => {});
      meterCtxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    recorderRef.current = null;
    setMicLevel(0);
  }, []);

  const stopLiveSession = useCallback(() => {
    const ws = wsRef.current;
    wsRef.current = null;
    if (ws) {
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'stop' }));
        }
        ws.close();
      } catch {
        /* ignore */
      }
    }
    if (workletNodeRef.current) {
      try {
        workletNodeRef.current.port.postMessage({ type: 'stop' });
        workletNodeRef.current.disconnect();
      } catch {
        /* ignore */
      }
      workletNodeRef.current = null;
    }
    if (liveStreamRef.current) {
      liveStreamRef.current.getTracks().forEach((t) => t.stop());
      liveStreamRef.current = null;
    }
    if (liveCtxRef.current) {
      void liveCtxRef.current.close().catch(() => {});
      liveCtxRef.current = null;
    }
    nextPlayTimeRef.current = 0;
    setLiveStatus((prev) => (prev === 'live' || prev === 'connecting' ? 'ended' : prev));
    void refreshQuota();
  }, [refreshQuota]);

  useEffect(() => {
    return () => {
      cleanupGuidedRecording();
      stopLiveSession();
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }
    };
  }, [cleanupGuidedRecording, stopLiveSession]);

  const startRecording = async () => {
    setEvalError(null);
    setEvalResult(null);
    setElapsedSec(0);
    chunksRef.current = [];

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Microphone capture is not available in this browser.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      try {
        const ctx = new AudioContext();
        meterCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        source.connect(analyser);
        const buf = new Float32Array(analyser.fftSize);
        silenceStartRef.current = Date.now();

        const tick = () => {
          if (!meterCtxRef.current) return;
          analyser.getFloatTimeDomainData(buf);
          const level = rmsLevel(buf);
          setMicLevel(Math.min(1, level * 5));
          if (level > 0.015) {
            silenceStartRef.current = Date.now();
          } else if (Date.now() - silenceStartRef.current >= 8000) {
            setShowIdeas(true);
          }
          meterRafRef.current = window.requestAnimationFrame(tick);
        };
        meterRafRef.current = window.requestAnimationFrame(tick);
      } catch {
        /* fallback without level meter */
      }

      const mime = pickRecorderMime();
      const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.start(200);
      setRecording(true);
      sfx.click();

      const started = Date.now();
      timerRef.current = window.setInterval(() => {
        const sec = Math.floor((Date.now() - started) / 1000);
        setElapsedSec(sec);
      }, 250);
    } catch (err) {
      cleanupGuidedRecording();
      setEvalError(errorMessage(err));
    }
  };

  const stopAndEvaluate = async () => {
    const recorder = recorderRef.current;
    setRecording(false);
    setEvaluating(true);
    setEvalError(null);

    try {
      let blob: Blob;
      if (recorder && recorder.state !== 'inactive') {
        blob = await new Promise<Blob>((resolve) => {
          const fallbackMime = recorder.mimeType || 'audio/webm';
          recorder.onstop = () => {
            const assembled = new Blob(chunksRef.current, { type: fallbackMime });
            resolve(assembled.size >= 16 ? assembled : createSilentWavBlob());
          };
          try {
            recorder.requestData();
          } catch {
            /* ignore */
          }
          recorder.stop();
        });
      } else {
        blob = createSilentWavBlob();
      }

      cleanupGuidedRecording();

      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      setAudioUrl(url);

      const res = await api.evaluateAudio(blob, { expected: prompt, intent });
      setEvalResult(res);
      sfx.correct();
      await refreshQuota();

      const avgScore = Math.round(((res.scores.clarity + res.scores.pace + res.scores.pronunciation) / 15) * 100);
      if (day) {
        await api
          .attempt({
            source: 'speaking',
            day,
            correct: avgScore >= 60 ? 1 : 0,
            total: 1,
            score: avgScore,
            durationMs: Math.max(500, elapsedSec * 1000),
            mistakes: [],
          })
          .catch(() => {});
      }
      onEvaluated?.(res);
    } catch (err) {
      cleanupGuidedRecording();
      setEvalError(errorMessage(err));
    } finally {
      setEvaluating(false);
    }
  };

  const startLiveStandup = async () => {
    setLiveError(null);
    setLiveTranscript([]);
    setLiveStatus('connecting');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Microphone access is required for Live Voice Chat.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      liveStreamRef.current = stream;

      const ctx = new AudioContext();
      liveCtxRef.current = ctx;
      nextPlayTimeRef.current = ctx.currentTime;

      await ctx.audioWorklet.addModule('/audio/pcm-worklet.js');
      const source = ctx.createMediaStreamSource(stream);
      const worklet = new AudioWorkletNode(ctx, 'pcm-capture');
      workletNodeRef.current = worklet;
      source.connect(worklet);

      const resampler = new LinearResampler(ctx.sampleRate, LIVE_INPUT_RATE);
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/ws/live-standup`);
      ws.binaryType = 'arraybuffer';
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(JSON.stringify({ type: 'start', topic: prompt }));
      };

      worklet.port.onmessage = (event: MessageEvent<{ type?: string; samples?: Float32Array }>) => {
        if (event.data?.type !== 'audio' || !event.data.samples) return;
        if (ws.readyState !== WebSocket.OPEN) return;
        const resampled = resampler.process(event.data.samples);
        if (resampled.length > 0) {
          ws.send(floatToPcm16(resampled));
        }
      };

      ws.onmessage = (event: MessageEvent) => {
        if (event.data instanceof ArrayBuffer) {
          const playCtx = liveCtxRef.current;
          if (!playCtx || event.data.byteLength < 2) return;
          const floats = pcm16ToFloat(event.data);
          const audioBuf = playCtx.createBuffer(1, floats.length, LIVE_OUTPUT_RATE);
          audioBuf.getChannelData(0).set(floats);
          const scheduled = scheduleChunk(playCtx.currentTime, nextPlayTimeRef.current, audioBuf.duration);
          nextPlayTimeRef.current = scheduled.nextStart;
          const node = playCtx.createBufferSource();
          node.buffer = audioBuf;
          node.connect(playCtx.destination);
          node.start(scheduled.start);
          return;
        }
        if (typeof event.data === 'string') {
          try {
            const msg = JSON.parse(event.data) as LiveServerMessage;
            switch (msg.type) {
              case 'ready':
                setLiveStatus('live');
                setLiveModel(msg.model);
                setLiveSecondsLeft(msg.secondsRemaining);
                setLiveTranscript((prev) => [...prev, { role: 'system', text: 'Connected! Start speaking naturally.' }]);
                break;
              case 'transcript':
                setLiveTranscript((prev) => [...prev, { role: msg.role, text: msg.text }]);
                break;
              case 'time':
                setLiveSecondsLeft(Math.max(0, msg.secondsCap - msg.secondsUsed));
                break;
              case 'session_limit_reached':
                setLiveTranscript((prev) => [
                  ...prev,
                  { role: 'system', text: 'Daily 4-minute Live Voice limit reached. Great practice today!' },
                ]);
                stopLiveSession();
                break;
              case 'error':
                setLiveError(msg.message);
                stopLiveSession();
                break;
              case 'turn_complete':
                break;
            }
          } catch {
            /* ignore malformed message */
          }
        }
      };

      ws.onerror = () => {
        setLiveError('Could not connect to Live Voice Chat. Check your Gemini API key in Settings.');
        stopLiveSession();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) stopLiveSession();
      };
    } catch (err) {
      setLiveError(errorMessage(err));
      stopLiveSession();
    }
  };

  const toggleSparkChip = (chip: string) => {
    setActiveSparks((prev) => (prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]));
  };

  const isOffline = quota?.aiMode !== 'online';

  return (
    <section className="ff-card ff-stack" style={{ padding: '26px 28px' }} data-testid="speaking-studio">
      {/* Clean Task Header */}
      <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
        <div style={{ maxWidth: '62ch' }}>
          <span className="ff-kicker">
            <IconMic size={14} />
            <span>Speaking Practice</span>
          </span>
          <h3 style={{ fontSize: '1.18rem', lineHeight: 1.4, fontWeight: 700 }}>{prompt}</h3>
        </div>

        <div className="ff-row" style={{ gap: 6 }}>
          <span className="ff-badge">
            <IconClock size={13} /> ~{seconds}s
          </span>
          <button
            type="button"
            className="ff-btn ff-btn-ghost ff-btn-sm"
            onClick={() => setTab((prev) => (prev === 'guided' ? 'live' : 'guided'))}
          >
            <IconSpark size={14} />
            <span>{tab === 'guided' ? `Live AI Chat (${formatClock(liveSecondsLeft)})` : 'Back to Recording'}</span>
          </button>
        </div>
      </div>

      {tab === 'guided' ? (
        <div className="ff-stack">
          {isOffline && <AiCoachingWarningBanner context="speaking" />}

          {/* Clean Centerpiece Recording Stage */}
          <div className="ff-card-subtle ff-stack" style={{ padding: '24px 22px', alignItems: 'center', textAlign: 'center' }}>
            {!recording ? (
              <button
                type="button"
                className="ff-btn ff-btn-primary ff-btn-lg"
                style={{ padding: '14px 28px', fontSize: '1rem' }}
                onClick={() => void startRecording()}
                disabled={evaluating}
                data-testid="mic-record-btn"
              >
                <IconMic size={18} />
                <span>{evaluating ? 'Reviewing your voice…' : 'Start Speaking'}</span>
              </button>
            ) : (
              <div className="ff-stack-sm" style={{ alignItems: 'center', width: '100%' }}>
                <button
                  type="button"
                  className="ff-btn ff-btn-danger ff-btn-lg"
                  style={{ padding: '14px 28px', fontSize: '1rem' }}
                  onClick={() => void stopAndEvaluate()}
                  data-testid="mic-stop-btn"
                >
                  <IconStop size={17} />
                  <span>Stop &amp; Get Feedback ({formatClock(elapsedSec)})</span>
                </button>
                <div className="ff-row" style={{ gap: 10 }}>
                  <span className="ff-mono" style={{ fontSize: '0.8rem', color: 'var(--ff-coral)', fontWeight: 600 }}>
                    RECORDING
                  </span>
                  <div className="ff-bar-track" style={{ width: 140 }}>
                    <div
                      className="ff-bar-fill emerald"
                      style={{ width: `${Math.max(10, Math.round(micLevel * 100))}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              className="ff-btn ff-btn-ghost ff-btn-sm"
              onClick={() => setShowIdeas((s) => !s)}
              data-testid="idea-spark-btn"
            >
              <IconLightbulb size={15} />
              <span>{showIdeas ? 'Hide Speaking Ideas' : 'Need Ideas What to Say?'}</span>
            </button>
          </div>

          {/* Optional Speaking Helper (hidden until user asks!) */}
          {showIdeas && (
            <div className="ff-card-subtle ff-stack-sm" data-testid="idea-spark-panel">
              <strong style={{ fontSize: '0.88rem' }}>Quick ideas to help you get started:</strong>
              <div className="ff-row">
                {ideaSpark.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className={`ff-chip${activeSparks.includes(chip) ? ' active' : ''}`}
                    onClick={() => toggleSparkChip(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <ol style={{ margin: '6px 0 0', paddingLeft: 20, fontSize: '0.86rem', color: 'var(--ff-muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <li>{prep.point}</li>
                <li>{prep.reason}</li>
                <li>{prep.example}</li>
                <li>{prep.pointAgain}</li>
              </ol>
            </div>
          )}

          {evalError && <div className="ff-banner ff-banner-error">{evalError}</div>}

          {audioUrl && (
            <div className="ff-row">
              <span className="ff-muted" style={{ fontSize: '0.84rem' }}>
                Play back your recording:
              </span>
              <audio controls src={audioUrl} style={{ height: 34 }} />
            </div>
          )}

          {evalResult && (
            <div className="ff-card-subtle ff-stack-sm" style={{ padding: '18px 20px' }} data-testid="audio-eval-result">
              <div className="ff-row-between">
                <strong>Speaking Feedback</strong>
                <span className={`ff-badge ${evalResult.source === 'ai' ? 'ff-badge-emerald' : 'ff-badge-indigo'}`}>
                  {evalResult.source === 'ai' ? `AI Coach (${evalResult.model || 'Gemini'})` : 'Local Audio Check'}
                </span>
              </div>

              <div className="ff-grid-3">
                <div className="ff-stat-tile">
                  <div className="ff-stat-value">{evalResult.scores.clarity}/5</div>
                  <div className="ff-stat-label">Clarity</div>
                </div>
                <div className="ff-stat-tile">
                  <div className="ff-stat-value">{evalResult.scores.pace}/5</div>
                  <div className="ff-stat-label">Natural Pace</div>
                </div>
                <div className="ff-stat-tile">
                  <div className="ff-stat-value">{evalResult.scores.pronunciation}/5</div>
                  <div className="ff-stat-label">Pronunciation</div>
                </div>
              </div>

              {evalResult.transcript && (
                <div className="ff-card" style={{ padding: '12px 16px' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ff-muted)', marginBottom: 4 }}>
                    WHAT YOU SAID {typeof evalResult.fillerCount === 'number' ? `· ${evalResult.fillerCount} filler words` : ''}
                  </div>
                  <p>{evalResult.transcript}</p>
                </div>
              )}

              <p style={{ fontSize: '0.94rem' }}>{evalResult.feedback}</p>
              {evalResult.tips.length > 0 && (
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {evalResult.tips.map((tip, i) => (
                    <li key={i} style={{ fontSize: '0.88rem', color: 'var(--ff-muted)' }}>
                      {tip}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="ff-stack">
          {isOffline ? (
            <AiCoachingWarningBanner context="live" />
          ) : (
            <div className="ff-banner ff-banner-info">
              Have a real-time spoken conversation with your AI tutor about today&apos;s topic. Remaining free time today:{' '}
              <strong className="ff-mono">{formatClock(liveSecondsLeft)}</strong>.
            </div>
          )}

          {liveError && <div className="ff-banner ff-banner-error">{liveError}</div>}

          <div className="ff-row">
            {liveStatus !== 'live' && liveStatus !== 'connecting' ? (
              <button
                type="button"
                className="ff-btn ff-btn-primary ff-btn-lg"
                disabled={isOffline || liveSecondsLeft <= 0}
                onClick={() => void startLiveStandup()}
                data-testid="live-standup-start"
              >
                <IconMic size={17} />
                <span>Start Live Voice Chat</span>
              </button>
            ) : (
              <button type="button" className="ff-btn ff-btn-danger ff-btn-lg" onClick={stopLiveSession} data-testid="live-standup-stop">
                <IconStop size={17} />
                <span>End Chat ({formatClock(liveSecondsLeft)} left)</span>
              </button>
            )}
            {liveModel && <span className="ff-badge ff-badge-emerald">{liveModel}</span>}
          </div>

          {liveTranscript.length > 0 && (
            <div className="ff-card-subtle ff-stack-sm" style={{ maxHeight: 260, overflowY: 'auto' }}>
              {liveTranscript.map((entry, idx) => (
                <div key={idx} style={{ fontSize: '0.9rem' }}>
                  <strong style={{ color: entry.role === 'model' ? 'var(--ff-indigo)' : 'var(--ff-ink)' }}>
                    {entry.role === 'user' ? 'You' : entry.role === 'model' ? 'Tutor' : 'Status'}:
                  </strong>{' '}
                  {entry.text}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
