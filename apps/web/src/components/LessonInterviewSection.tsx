import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LessonInterviewCorrection, LessonInterviewMetrics, LessonInterviewTurn } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import type { LessonDefinition } from '../lessons';
import { announcePlay, useOnOtherAudio } from '../lib/audioBus';
import { localTodayIso } from '../lib/date';
import { normalize } from '../lib/lessonCheck';
import { IconCheck, IconSettings, IconSpark } from './Icons';

export interface InterviewMessage {
  id: string;
  role: 'coach' | 'learner';
  text: string;
  audioUrl?: string | null;
  source?: 'ai' | 'local';
  model?: string;
  offlineReason?: string;
  corrections?: LessonInterviewCorrection[];
  suggestion?: string | null;
}

export interface LessonInterviewState {
  messages: InterviewMessage[];
  metrics: LessonInterviewMetrics;
  completed: boolean;
  closingNote: string | null;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<{ isFinal?: boolean; 0?: { transcript: string } }>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function supportsMediaRecorder(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia)
  );
}

function pickAudioMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg'];
  return candidates.find((m) => MediaRecorder.isTypeSupported(m));
}

function fmtRecClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const ICON_SOUND = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
  </svg>
);

const ICON_STOP_SM = (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" />
  </svg>
);

const ICON_MIC = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path d="M5 10a7 7 0 0 0 14 0" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <line x1="8" y1="21" x2="16" y2="21" />
  </svg>
);

const OFFLINE_REASONS: Record<string, string> = {
  no_api_key: 'No Gemini key is saved yet.',
  rate_limited: 'Your free Gemini limit is busy right now.',
  budget_exhausted: "You've reached today's safe AI limit.",
  ai_error: 'The live AI coach could not be reached.',
};

function defaultMetrics(lesson: LessonDefinition): LessonInterviewMetrics {
  const needsExtra = lesson.id !== 'day-1';
  return {
    turnsCompleted: 0,
    turnsTarget: lesson.aiTask.turnsTarget,
    maxTurns: lesson.aiTask.maxTurns,
    grammarUsed: [],
    grammarTarget: 3,
    grammarExtraRequired: needsExtra,
    grammarExtraMet: !needsExtra,
    grammarMet: false,
    vocabUsed: [],
    vocabTarget: 2,
    vocabMet: false,
    goalSatisfied: false,
  };
}

function makeOpeningMessage(lesson: LessonDefinition): InterviewMessage {
  return {
    id: `${lesson.id}-open`,
    role: 'coach',
    text: lesson.aiTask.openingMessage,
    audioUrl: lesson.aiTask.openingAudio,
  };
}

interface LessonInterviewSectionProps {
  lesson: LessonDefinition;
  interview: LessonInterviewState | null;
  learnerName: string;
  topics: readonly string[];
  aiOnline: boolean;
  onUpdate: (next: LessonInterviewState | null, opts?: { markComplete?: boolean }) => void;
}

export function LessonInterviewSection({
  lesson,
  interview,
  learnerName,
  topics,
  aiOnline,
  onUpdate,
}: LessonInterviewSectionProps) {
  const { refreshRecap } = useApp();
  const [replyText, setReplyText] = useState('');
  const [pendingLearnerText, setPendingLearnerText] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [showStarters, setShowStarters] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [recordMode, setRecordMode] = useState<'none' | 'gemini' | 'browser'>('none');
  const [transcribing, setTranscribing] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [interimSpeech, setInterimSpeech] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const speechGenRef = useRef(0);
  const transcribeGenRef = useRef(0);
  const submitGenRef = useRef(0);
  const replyTextRef = useRef('');
  const busyRef = useRef(false);
  const completedRef = useRef(false);
  const submitReplyRef = useRef<(overrideText?: string, opts?: { voiceNoteAfter?: string }) => Promise<void>>(
    async () => {},
  );
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const browserStopIntentRef = useRef<'idle' | 'send' | 'cancel'>('idle');
  const browserInterimRef = useRef('');
  const browserBaseTextRef = useRef('');
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recChunksRef = useRef<Blob[]>([]);
  const recTimerRef = useRef<number | null>(null);
  const recCanceledRef = useRef(false);
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const speechRecCtor = useMemo(() => getSpeechRecognitionCtor(), []);
  const canMediaRecord = useMemo(() => supportsMediaRecorder(), []);
  const canSpeak = canMediaRecord || Boolean(speechRecCtor);
  const listeningMic = recordMode !== 'none';

  const updateReplyText = useCallback((next: string | ((prev: string) => string)) => {
    const value = typeof next === 'function' ? next(replyTextRef.current) : next;
    replyTextRef.current = value;
    setReplyText(value);
  }, []);

  const releaseRecorder = useCallback(() => {
    if (recTimerRef.current !== null) {
      window.clearInterval(recTimerRef.current);
      recTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    mediaRecRef.current = null;
    recChunksRef.current = [];
    setRecordSeconds(0);
  }, []);

  const stopAnyMic = useCallback(
    (cancel = true, restoreBrowserDraft = false) => {
      if (cancel) transcribeGenRef.current += 1;
      if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') {
        recCanceledRef.current = cancel;
        try {
          mediaRecRef.current.stop();
        } catch {
          releaseRecorder();
        }
      } else {
        releaseRecorder();
      }
      if (recRef.current) {
        browserStopIntentRef.current = cancel ? 'cancel' : 'send';
        if (cancel) {
          browserInterimRef.current = '';
          if (restoreBrowserDraft) {
            updateReplyText(browserBaseTextRef.current);
          }
        }
        const activeRec = recRef.current;
        try {
          activeRec.stop();
        } catch {
          if (recRef.current === activeRec) recRef.current = null;
          setRecordMode('none');
          setInterimSpeech('');
          if (!cancel) {
            const combined = [replyTextRef.current.trim(), browserInterimRef.current.trim()].filter(Boolean).join(' ').trim();
            browserInterimRef.current = '';
            browserStopIntentRef.current = 'idle';
            if (combined) {
              void submitReplyRef.current(combined, { voiceNoteAfter: 'Voice reply sent automatically.' });
            }
          }
        }
        if (cancel) {
          recRef.current = null;
          setRecordMode('none');
          setInterimSpeech('');
        }
      } else {
        setRecordMode('none');
        setInterimSpeech('');
      }
    },
    [releaseRecorder, updateReplyText],
  );

  const stopCoachVoice = useCallback(() => {
    speechGenRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  useOnOtherAudio('coach', stopCoachVoice);

  useEffect(() => {
    submitGenRef.current += 1;
    busyRef.current = false;
    setBusy(false);
    updateReplyText('');
    setPendingLearnerText(null);
    setErrMsg(null);
    setVoiceNote(null);
    setShowStarters(false);
    setShowExample(false);
    setTranscribing(false);
    stopCoachVoice();
    stopAnyMic(true);
    return () => {
      submitGenRef.current += 1;
      stopCoachVoice();
      stopAnyMic(true);
    };
  }, [lesson.id, stopCoachVoice, stopAnyMic, updateReplyText]);

  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      cache.forEach((u) => URL.revokeObjectURL(u));
      cache.clear();
    };
  }, []);

  const messages: InterviewMessage[] = useMemo(() => {
    if (interview && Array.isArray(interview.messages) && interview.messages.length > 0) {
      return interview.messages;
    }
    return [makeOpeningMessage(lesson)];
  }, [interview, lesson]);

  const metrics: LessonInterviewMetrics = interview?.metrics ?? defaultMetrics(lesson);
  const completed = Boolean(interview?.completed);
  const closingNote = interview?.closingNote ?? null;

  const speakMessage = useCallback(
    async (msgId: string, text: string, staticUrl?: string | null, allowBrowserFallback = false) => {
      if (allowBrowserFallback) setVoiceNote(null);
      if (speakingId === msgId) {
        stopCoachVoice();
        return;
      }
      stopCoachVoice();
      const gen = speechGenRef.current;
      setSpeakingId(msgId);
      announcePlay('coach');

      let src: string | null = staticUrl ?? blobCacheRef.current.get(msgId) ?? null;
      if (!src) {
        const blob = await api.tts(text.slice(0, 600)).catch(() => null);
        if (gen !== speechGenRef.current) return; // Superseded by a newer turn or Stop
        if (blob) {
          src = URL.createObjectURL(blob);
          blobCacheRef.current.set(msgId, src);
        }
      }

      if (gen !== speechGenRef.current) return;

      if (src) {
        const a = new Audio(src);
        a.preservesPitch = true;
        audioRef.current = a;
        a.addEventListener('ended', () => {
          if (audioRef.current === a) {
            audioRef.current = null;
            setSpeakingId(null);
          }
        });
        a.addEventListener('error', () => {
          if (audioRef.current === a) {
            audioRef.current = null;
            setSpeakingId(null);
          }
        });
        try {
          await a.play();
          return;
        } catch {
          if (gen === speechGenRef.current) setSpeakingId(null);
          return;
        }
      }

      // Dynamic TTS quota exhausted or offline
      if (allowBrowserFallback && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const synth = window.speechSynthesis;
        const voices = synth.getVoices();
        const preferred =
          voices.find((v) => /en-US/i.test(v.lang) && /(Google US|Aria|Jenny|Natural|Samantha)/i.test(v.name)) ??
          voices.find((v) => /en-US/i.test(v.lang)) ??
          null;
        if (preferred) {
          const u = new SpeechSynthesisUtterance(text);
          u.voice = preferred;
          u.lang = 'en-US';
          u.rate = 0.96;
          u.onend = () => {
            if (gen === speechGenRef.current) setSpeakingId(null);
          };
          u.onerror = () => {
            if (gen === speechGenRef.current) setSpeakingId(null);
          };
          synth.speak(u);
          return;
        }
      }

      if (gen === speechGenRef.current) setSpeakingId(null);
      if (allowBrowserFallback) {
        setVoiceNote('Live coach voice is taking a break right now — you can read the reply above.');
      }
    },
    [speakingId, stopCoachVoice],
  );

  const startBrowserSpeechFallback = () => {
    if (!speechRecCtor) {
      setVoiceNote('Microphone transcription requires either a Gemini API key or a browser with speech input.');
      return;
    }
    const rec = new speechRecCtor();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    browserBaseTextRef.current = replyTextRef.current;
    browserInterimRef.current = '';
    browserStopIntentRef.current = 'idle';

    rec.onresult = (ev) => {
      if (browserStopIntentRef.current === 'cancel') return;
      const finals: string[] = [];
      const interims: string[] = [];
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const res = ev.results[i];
        const txt = res?.[0]?.transcript?.trim();
        if (!txt) continue;
        if (res?.isFinal) finals.push(txt);
        else interims.push(txt);
      }
      if (finals.length > 0) {
        const added = finals.join(' ');
        updateReplyText((prev) => (prev.trim() ? `${prev.trim()} ${added}` : added));
      }
      const nextInterim = interims.join(' ');
      browserInterimRef.current = nextInterim;
      setInterimSpeech(nextInterim);
    };
    rec.onerror = (ev) => {
      if (recRef.current === rec) recRef.current = null;
      browserStopIntentRef.current = 'idle';
      browserInterimRef.current = '';
      setRecordMode('none');
      setInterimSpeech('');
      const code = ev?.error ?? '';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        setVoiceNote('Microphone access was blocked in Chrome. Allow mic permission in the address bar or type your answer.');
      } else if (code === 'no-speech') {
        setVoiceNote('No speech was heard. Click Speak again or type your answer below.');
      } else if (code && code !== 'aborted') {
        setVoiceNote('Browser voice input could not connect — please type your answer below.');
      }
    };
    rec.onend = () => {
      if (recRef.current === rec) recRef.current = null;
      setRecordMode('none');
      setInterimSpeech('');
      const intent = browserStopIntentRef.current;
      browserStopIntentRef.current = 'idle';
      const tail = browserInterimRef.current.trim();
      browserInterimRef.current = '';

      if (intent === 'send') {
        const combined = [replyTextRef.current.trim(), tail].filter(Boolean).join(' ').trim();
        if (combined) {
          void submitReplyRef.current(combined, { voiceNoteAfter: 'Voice reply sent automatically.' });
        } else {
          setVoiceNote("Didn't hear clear speech — click Speak again or type your answer below.");
        }
      } else if (intent === 'idle' && tail) {
        updateReplyText((prev) => (prev.trim() ? `${prev.trim()} ${tail}` : tail));
      }
    };
    recRef.current = rec;
    setRecordMode('browser');
    try {
      rec.start();
    } catch {
      recRef.current = null;
      setRecordMode('none');
      setVoiceNote('Could not start the microphone — please type your answer below.');
    }
  };

  const toggleMic = async () => {
    if (!canSpeak || busy || transcribing) return;

    // Stopping an active recording -> transcribe (if Gemini) and auto-send to the AI coach
    if (listeningMic) {
      if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') {
        recCanceledRef.current = false;
        mediaRecRef.current.stop();
        setRecordMode('none');
      } else {
        stopAnyMic(false);
      }
      return;
    }

    stopCoachVoice();
    setVoiceNote(null);
    setErrMsg(null);

    // Prefer high-accuracy Gemini neural transcription whenever AI is online and MediaRecorder is supported
    if (aiOnline && canMediaRecord) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
        });
        const mimeType = pickAudioMimeType();
        const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
        mediaStreamRef.current = stream;
        mediaRecRef.current = recorder;
        recChunksRef.current = [];
        recCanceledRef.current = false;

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) recChunksRef.current.push(ev.data);
        };

        recorder.onstop = () => {
          const canceled = recCanceledRef.current;
          const chunks = [...recChunksRef.current];
          const finalMime = recorder.mimeType || mimeType || 'audio/webm';
          releaseRecorder();
          setRecordMode('none');
          if (canceled) return;

          const blob = new Blob(chunks, { type: finalMime });
          if (blob.size < 400) {
            setVoiceNote('Recording was too short — click Speak, say your full answer, then click Stop & Send.');
            return;
          }

          const gen = ++transcribeGenRef.current;
          setTranscribing(true);
          void api
            .transcribeAudio(blob, { lessonId: lesson.id })
            .then((res) => {
              if (gen !== transcribeGenRef.current) return;
              const spoken = res.transcript.trim();
              if (spoken) {
                const existing = replyTextRef.current.trim();
                const combined = existing ? `${existing} ${spoken}` : spoken;
                setTranscribing(false);
                void submitReplyRef.current(combined, {
                  voiceNoteAfter: 'Transcribed with Gemini and sent automatically.',
                });
              } else if (res.source === 'local') {
                setVoiceNote(
                  res.offlineReason === 'rate_limited'
                    ? 'Free Gemini transcription limit is busy right now — please type your answer or try again in a minute.'
                    : 'Could not transcribe audio right now — please type your answer below.',
                );
              } else {
                setVoiceNote("Didn't hear clear speech — try speaking a little closer to your microphone.");
              }
            })
            .catch(() => {
              if (gen !== transcribeGenRef.current) return;
              setVoiceNote('Could not reach Gemini transcription right now — please type your answer below.');
            })
            .finally(() => {
              if (gen === transcribeGenRef.current) setTranscribing(false);
            });
        };

        recorder.start(250);
        setRecordSeconds(0);
        setRecordMode('gemini');
        recTimerRef.current = window.setInterval(() => {
          setRecordSeconds((prev) => {
            const next = prev + 1;
            if (next >= 60 && mediaRecRef.current && mediaRecRef.current.state !== 'inactive') {
              recCanceledRef.current = false;
              mediaRecRef.current.stop();
            }
            return next;
          });
        }, 1000);
        return;
      } catch (err) {
        releaseRecorder();
        const name = err instanceof Error ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setVoiceNote('Microphone access was blocked in Chrome. Allow mic permission in the address bar or type your answer.');
          return;
        }
        // If MediaRecorder failed for another device reason, fall back cleanly to browser speech
        if (speechRecCtor) {
          startBrowserSpeechFallback();
          return;
        }
        setVoiceNote('Could not access your microphone — please type your answer below.');
        return;
      }
    }

    // Offline fallback: improved continuous browser speech recognition
    startBrowserSpeechFallback();
  };

  const submitReply = async (overrideText?: string, opts?: { voiceNoteAfter?: string }) => {
    const isAutoSend = overrideText !== undefined;
    const clean = (isAutoSend ? overrideText : replyTextRef.current).trim();
    if (!clean || busyRef.current || completedRef.current) return;
    if (!isAutoSend && transcribing) return;

    stopCoachVoice();
    if (!isAutoSend && listeningMic) stopAnyMic(true);
    const reqGen = ++submitGenRef.current;
    busyRef.current = true;
    setBusy(true);
    setErrMsg(null);
    setVoiceNote(opts?.voiceNoteAfter ?? null);
    setPendingLearnerText(clean);
    updateReplyText('');
    window.setTimeout(() => feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);

    const history: LessonInterviewTurn[] = messages.map((m) => ({ role: m.role, text: m.text }));
    try {
      const res = await api.lessonInterview({
        lessonId: lesson.id,
        history,
        learnerReply: clean,
      });
      if (reqGen !== submitGenRef.current) return;

      const learnerMsg: InterviewMessage = {
        id: `${lesson.id}-l-${messages.length}`,
        role: 'learner',
        text: clean,
      };
      const coachMsgId = `${lesson.id}-c-${messages.length + 1}`;
      const coachMsg: InterviewMessage = {
        id: coachMsgId,
        role: 'coach',
        text: res.coachReply,
        audioUrl: null,
        source: res.source,
        model: res.model,
        offlineReason: res.offlineReason,
        corrections: res.corrections,
        suggestion: res.suggestion,
      };

      const nextState: LessonInterviewState = {
        messages: [...messages, learnerMsg, coachMsg],
        metrics: res.metrics,
        completed: res.completed,
        closingNote: res.closingNote,
      };
      setPendingLearnerText(null);
      onUpdate(nextState, { markComplete: res.completed });
      window.setTimeout(() => feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);

      // Quietly save genuine grammar/word-choice corrections into Daily Recap (case/punctuation nitpicks are already filtered out)
      if (res.corrections.length > 0) {
        const today = localTodayIso();
        void Promise.allSettled(
          res.corrections.map((c) => {
            const refId = normalize(c.original).slice(0, 80) || c.original.slice(0, 80);
            return api.recordRecap({
              lessonId: lesson.id,
              kind: 'interview',
              refId,
              lastWrong: c.original.slice(0, 240),
              payload: c,
              date: today,
            });
          }),
        ).then(() => refreshRecap());
      }

      if (autoSpeak) {
        void speakMessage(coachMsgId, res.coachReply, null, false);
      }
    } catch (err) {
      if (reqGen !== submitGenRef.current) return;
      setPendingLearnerText(null);
      updateReplyText(clean);
      setVoiceNote(null);
      const isTimeout = err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      setErrMsg(
        isTimeout
          ? 'The coach took too long to respond. Click Send Answer to try again.'
          : `${errorMessage(err)} Click Send Answer to try again.`,
      );
    } finally {
      if (reqGen === submitGenRef.current) {
        busyRef.current = false;
        setBusy(false);
      }
    }
  };

  useEffect(() => {
    completedRef.current = completed;
  }, [completed]);

  useEffect(() => {
    submitReplyRef.current = submitReply;
  });

  const handleReset = () => {
    submitGenRef.current += 1;
    busyRef.current = false;
    setBusy(false);
    setPendingLearnerText(null);
    stopCoachVoice();
    stopAnyMic(true);
    updateReplyText('');
    setErrMsg(null);
    setVoiceNote(null);
    onUpdate(null);
  };

  const learnerInitial = (learnerName || 'You').trim().slice(0, 1).toUpperCase();
  const lastCoachMsg = [...messages].reverse().find((m) => m.role === 'coach' && m.source);

  return (
    <div className="ffl-stack-lg" data-testid="lesson-interview">
      {/* Focused Single-Topic & Objective Goal Bar */}
      <div className="ffl-band ffl-stack">
        <div className="ffl-row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontWeight: 750, fontSize: '1.04rem', color: 'var(--ff-ink)' }} data-testid="interview-topic">
              Topic: {lesson.aiTask.topicTitle}
            </div>
            <p className="ffl-meta" style={{ fontWeight: 400, marginTop: 4, maxWidth: '64ch' }}>
              {lesson.aiTask.goalSummary}
            </p>
          </div>
          <button
            type="button"
            className={`ff-btn ff-btn-sm${autoSpeak ? ' ff-btn-primary' : ''}`}
            onClick={() => setAutoSpeak((v) => !v)}
            aria-pressed={autoSpeak}
            data-testid="interview-autospeak"
          >
            {ICON_SOUND}
            <span>{autoSpeak ? 'Auto-speak: On' : 'Auto-speak: Off'}</span>
          </button>
        </div>

        {/* Live Objective Satisfaction Metrics */}
        <div className="ffl-goal-strip" data-testid="interview-metrics">
          <span
            className={`ffl-metric-pill${metrics.turnsCompleted >= metrics.turnsTarget ? ' met' : ''}`}
            data-testid="metric-turns"
          >
            {metrics.turnsCompleted >= metrics.turnsTarget && <IconCheck size={13} />}
            Answers: {metrics.turnsCompleted} / {metrics.turnsTarget}
          </span>
          <span className={`ffl-metric-pill${metrics.grammarMet ? ' met' : ''}`} data-testid="metric-grammar">
            {metrics.grammarMet && <IconCheck size={13} />}
            {lesson.aiTask.grammarGoalLabel}: {Math.min(metrics.grammarUsed.length, metrics.grammarTarget)} / {metrics.grammarTarget}
            {metrics.grammarExtraRequired
              ? lesson.id === 'day-2'
                ? metrics.grammarExtraMet
                  ? ' · didn’t ✓'
                  : ' · add didn’t'
                : lesson.id === 'day-3'
                  ? metrics.grammarExtraMet
                    ? ' · -ing plan ✓'
                    : ' · add -ing plan'
                  : lesson.id === 'day-4'
                    ? metrics.grammarExtraMet
                      ? ' · superlative ✓'
                      : ' · add superlative'
                    : lesson.id === 'day-5'
                      ? metrics.grammarExtraMet
                        ? ' · ever/never ✓'
                        : ' · add ever/never'
                      : lesson.id === 'day-6'
                        ? metrics.grammarExtraMet
                          ? ' · advice & rules ✓'
                          : ' · use should & have to/must'
                        : lesson.id === 'day-7'
                          ? metrics.grammarExtraMet
                            ? ' · -ing & to ✓'
                            : ' · use both -ing & to'
                          : lesson.id === 'day-8'
                            ? metrics.grammarExtraMet
                              ? ' · when/while ✓'
                              : ' · add when/while'
                            : lesson.id === 'day-9'
                              ? metrics.grammarExtraMet
                                ? ' · if-clause ✓'
                                : ' · add if-clause'
                              : lesson.id === 'day-10'
                                ? metrics.grammarExtraMet
                                  ? ' · for/since & yet ✓'
                                  : ' · add for/since & just/already/yet'
                                : lesson.id === 'day-11'
                                  ? metrics.grammarExtraMet
                                    ? ' · too/enough ✓'
                                    : ' · add too/enough'
                                  : lesson.id === 'day-12'
                                    ? metrics.grammarExtraMet
                                      ? ' · who/which & where ✓'
                                      : ' · add who/which & where'
                                    : lesson.id === 'day-13'
                                      ? metrics.grammarExtraMet
                                        ? ' · used to & contrast ✓'
                                        : ' · add didn’t use to / usually'
                                      : lesson.id === 'day-14'
                                        ? metrics.grammarExtraMet
                                          ? ' · might & must/can’t ✓'
                                          : ' · add must be / can’t be'
                                        : lesson.id === 'day-15'
                                          ? metrics.grammarExtraMet
                                            ? ' · -ing & state verb ✓'
                                            : ' · add -ing & state verb'
                                          : lesson.id === 'day-16'
                                            ? metrics.grammarExtraMet
                                              ? ' · a/an, the & Ø ✓'
                                              : ' · add a/an, the & general noun'
                                            : lesson.id === 'day-17'
                                              ? metrics.grammarExtraMet
                                                ? ' · present & past passive ✓'
                                                : ' · add is/are & was/were + V3'
                                              : lesson.id === 'day-18'
                                                ? metrics.grammarExtraMet
                                                  ? ' · would & If I were ✓'
                                                  : ' · add If I were / would'
                                                : lesson.id === 'day-19'
                                                  ? metrics.grammarExtraMet
                                                    ? ' · contrast & cause ✓'
                                                    : ' · add although & because/so'
                                                  : lesson.id === 'day-20'
                                                    ? metrics.grammarExtraMet
                                                      ? ' · wh- & if/whether ✓'
                                                      : ' · add wh- & if/whether'
                                                    : metrics.grammarExtraMet
                                                      ? ' · tags & So/Neither ✓'
                                                      : ' · add tag & So/Neither'
              : ''}
          </span>
          <span className={`ffl-metric-pill${metrics.vocabMet ? ' met' : ''}`} data-testid="metric-vocab">
            {metrics.vocabMet && <IconCheck size={13} />}
            {lesson.aiTask.vocabGoalLabel}: {Math.min(metrics.vocabUsed.length, metrics.vocabTarget)} / {metrics.vocabTarget}
          </span>
          {metrics.goalSatisfied && (
            <span className="ffl-metric-pill met" data-testid="metric-goal-met">
              <IconCheck size={13} /> Goal met
            </span>
          )}
        </div>

        {topics.length > 0 && (
          <div className="ffl-row" style={{ marginTop: 4 }}>
            <span className="ffl-meta" style={{ fontWeight: 400 }}>
              Your topics woven in:
            </span>
            {topics.slice(0, 5).map((t) => (
              <span key={t} className="ffl-chip" style={{ fontSize: '0.78rem', padding: '3px 10px' }}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Live / Offline AI status */}
      {aiOnline ? (
        <div className="ffl-row ffl-meta" style={{ color: 'var(--ff-emerald)' }}>
          <IconSpark size={15} /> AI coach connected · Press Listen on any message to hear it aloud
        </div>
      ) : (
        <details className="ffl-details" open data-testid="ai-key-help">
          <summary>The live AI coach needs a free Gemini API key (built-in offline coach is active right now)</summary>
          <div className="ffl-stack">
            <ol style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li>
                Open <strong>aistudio.google.com/apikey</strong> in your browser.
              </li>
              <li>
                Sign in with your Google account and click <strong>Create API key</strong>.
              </li>
              <li>Copy the key and save it in Settings.</li>
            </ol>
            <div>
              <Link to="/settings" className="ff-btn ff-btn-sm">
                <IconSettings size={14} />
                <span>Open Settings</span>
              </Link>
            </div>
          </div>
        </details>
      )}

      {lastCoachMsg?.source === 'local' && (
        <div className="ffl-meta" style={{ fontWeight: 400 }} data-testid="interview-offline-note">
          {lastCoachMsg.offlineReason ? `${OFFLINE_REASONS[lastCoachMsg.offlineReason] ?? ''} ` : ''}
          Running with the built-in offline coach so you can still complete the full interview and get instant grammar checks.
        </div>
      )}

      {/* Spoken Conversation Feed */}
      <div className="ffl-chat-feed" data-testid="interview-feed" aria-live="polite">
        {messages.map((msg, idx) => {
          const isCoach = msg.role === 'coach';
          const isSpeaking = speakingId === msg.id;
          return (
            <div
              key={msg.id}
              className={`ffl-msg ${isCoach ? 'ffl-msg-coach' : 'ffl-msg-learner'}`}
              data-testid={isCoach ? 'interview-msg-coach' : 'interview-msg-learner'}
            >
              <div className="ffl-msg-avatar" aria-hidden="true">
                {isCoach ? 'AI' : learnerInitial}
              </div>
              <div className="ffl-msg-body">
                <div className="ffl-msg-bubble">
                  <div>{msg.text}</div>
                  {isCoach && (
                    <div className="ffl-row" style={{ marginTop: 10 }}>
                      <button
                        type="button"
                        className="ff-btn ff-btn-sm"
                        onClick={() => void speakMessage(msg.id, msg.text, msg.audioUrl, true)}
                        data-testid={`interview-listen-${idx}`}
                      >
                        {isSpeaking ? ICON_STOP_SM : ICON_SOUND}
                        <span>{isSpeaking ? 'Stop voice' : idx === 0 ? 'Listen to question' : 'Listen'}</span>
                      </button>
                      {msg.model && (
                        <span className="ffl-meta" style={{ fontWeight: 400, fontSize: '0.76rem' }}>
                          {msg.model}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {isCoach && msg.corrections && msg.corrections.length > 0 && (
                  <div className="ffl-correction-box" data-testid="interview-correction">
                    <div style={{ fontWeight: 700, color: 'var(--ff-cloth)', fontSize: '0.82rem' }}>Quick fix</div>
                    {msg.corrections.map((c, ci) => (
                      <div key={ci}>
                        <span style={{ textDecoration: 'line-through', color: '#8f261b' }}>{c.original}</span> →{' '}
                        <strong style={{ color: '#0e5a37' }}>{c.natural}</strong>
                        <div className="ffl-meta" style={{ fontWeight: 400, fontSize: '0.82rem' }}>
                          {c.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {isCoach && msg.suggestion && (
                  <div className="ffl-suggestion-chip" data-testid="interview-suggestion">
                    <strong>Natural phrasing: </strong>
                    {msg.suggestion}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Optimistic learner reply + live typing indicator while the coach replies */}
        {pendingLearnerText && (
          <>
            <div className="ffl-msg ffl-msg-learner" data-testid="interview-msg-pending-learner">
              <div className="ffl-msg-avatar" aria-hidden="true">
                {learnerInitial}
              </div>
              <div className="ffl-msg-body">
                <div className="ffl-msg-bubble">{pendingLearnerText}</div>
              </div>
            </div>
            <div className="ffl-msg ffl-msg-coach" data-testid="interview-pending">
              <div className="ffl-msg-avatar" aria-hidden="true">
                AI
              </div>
              <div className="ffl-msg-body">
                <div className="ffl-msg-bubble ffl-row" style={{ gap: 10 }}>
                  <span className="ffl-typing-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="ffl-meta" style={{ fontWeight: 500 }}>
                    Coach is replying…
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
        <div ref={feedEndRef} />
      </div>

      {voiceNote && (
        <div className="ffl-meta" style={{ fontWeight: 400 }} data-testid="interview-voice-note">
          {voiceNote}
        </div>
      )}

      {/* Composer (active until goals are met / closing sign-off delivered) */}
      {!completed ? (
        <div className="ffl-composer" data-testid="interview-composer">
          <div className="ffl-row">
            <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShowStarters((v) => !v)}>
              Need a phrase?
            </button>
            <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShowExample((v) => !v)}>
              Show an example
            </button>
          </div>

          {showStarters && (
            <div className="ffl-row">
              {lesson.aiTask.ideas.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  className="ffl-chip"
                  style={{ fontWeight: 500, fontSize: '0.84rem' }}
                  onClick={() => updateReplyText((prev) => (prev.trim() ? `${prev.trim()} ${starter}` : starter))}
                >
                  {starter}
                </button>
              ))}
            </div>
          )}

          {showExample && (
            <div className="ffl-band" style={{ maxWidth: '66ch', fontSize: '0.92rem' }}>
              {lesson.aiTask.example}
            </div>
          )}

          <label htmlFor={`interview-input-${lesson.id}`} className="ffl-task-title" style={{ marginBottom: 0 }}>
            Your answer
          </label>
          <textarea
            id={`interview-input-${lesson.id}`}
            className="ffl-inp ffl-composer-input"
            value={replyText}
            disabled={busy || transcribing}
            onChange={(e) => updateReplyText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void submitReply();
              }
            }}
            placeholder={transcribing ? 'Transcribing your voice and sending to the coach…' : lesson.aiTask.placeholder}
            data-testid="interview-input"
          />

          {interimSpeech && (
            <div className="ffl-meta" style={{ fontWeight: 400, fontStyle: 'italic' }}>
              Hearing: “{interimSpeech}”
            </div>
          )}

          {listeningMic && (
            <div className="ffl-meta" style={{ fontWeight: 500, color: 'var(--ff-coral)' }} data-testid="interview-rec-status">
              {recordMode === 'gemini'
                ? `Recording (${fmtRecClock(recordSeconds)}) — pause as long as you need, then click Stop & Send to reply automatically.`
                : 'Listening — speak your answer, then click Stop & Send to reply automatically.'}
            </div>
          )}

          {errMsg && (
            <div className="ffl-fb no" data-testid="interview-error">
              {errMsg}
            </div>
          )}

          <div className="ffl-row" style={{ justifyContent: 'space-between' }}>
            <span className="ffl-meta" style={{ fontWeight: 400 }}>
              Click Speak → Stop &amp; Send for hands-free replies, or type and press Enter
            </span>
            <div className="ffl-row">
              {listeningMic && (
                <button
                  type="button"
                  className="ff-btn ff-btn-sm"
                  onClick={() => stopAnyMic(true, true)}
                  data-testid="interview-mic-cancel"
                >
                  Cancel
                </button>
              )}
              {canSpeak && (
                <button
                  type="button"
                  className={`ff-btn ff-btn-sm${listeningMic ? ' ff-btn-danger' : ''}`}
                  onClick={() => void toggleMic()}
                  disabled={busy || transcribing}
                  data-testid="interview-mic"
                >
                  {listeningMic ? <span className="ffl-rec-dot" aria-hidden="true" /> : ICON_MIC}
                  <span>
                    {transcribing
                      ? 'Transcribing & sending…'
                      : recordMode === 'gemini'
                        ? `Stop & Send (${fmtRecClock(recordSeconds)})`
                        : recordMode === 'browser'
                          ? 'Stop & Send'
                          : 'Speak'}
                  </span>
                </button>
              )}
              <button
                type="button"
                className="ff-btn ff-btn-primary"
                disabled={busy || transcribing || listeningMic || replyText.trim().length < 1}
                onClick={() => void submitReply()}
                data-testid="interview-send"
              >
                {busy ? 'Coach is replying…' : 'Send Answer'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="ffl-signoff-card" data-testid="interview-complete-card">
          <div>
            <div style={{ fontWeight: 800, color: 'var(--ff-emerald)', fontSize: '1.02rem' }}>
              Interview complete — Section 5 done
            </div>
            <p className="ffl-meta" style={{ fontWeight: 400, marginTop: 2 }}>
              {closingNote ?? 'Great practice today! Your conversation and progress are saved on this laptop.'}
            </p>
          </div>
          <button type="button" className="ff-btn ff-btn-sm" onClick={handleReset} data-testid="interview-reset">
            Practice again
          </button>
        </div>
      )}
    </div>
  );
}
