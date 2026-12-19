/**
 * Zero-network browser speech synthesis, Web Speech Recognition, and live mic level monitor.
 * Never throws in headless browsers or Node tests; never triggers network requests.
 */

export function hasSpeechSynthesis(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopEnglishSpeech(): void {
  if (!hasSpeechSynthesis()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    /* ignore speechSynthesis cancel errors */
  }
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

/** Speak English text via built-in browser speechSynthesis (General American en-US preferred). */
export function speakEnglish(text: string, opts: SpeakOptions = {}): boolean {
  const clean = text.trim();
  if (!clean || !hasSpeechSynthesis()) {
    opts.onEnd?.();
    return false;
  }
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'en-US';
    utterance.rate = opts.rate ?? 0.94;
    utterance.pitch = opts.pitch ?? 1;

    const voices = synth.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase() === 'en-us' && /natural|samantha|aria|google us|zira|david/i.test(v.name)) ??
      voices.find((v) => v.lang.toLowerCase() === 'en-us') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => opts.onStart?.();
    utterance.onend = () => opts.onEnd?.();
    utterance.onerror = () => opts.onEnd?.();

    synth.speak(utterance);
    return true;
  } catch {
    opts.onEnd?.();
    return false;
  }
}

// ---------------------------------------------------------------------------
// Minimal typed SpeechRecognition wrapper (no `any`)
// ---------------------------------------------------------------------------

interface SpeechRecognitionAlt {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionResultItem {
  readonly isFinal: boolean;
  readonly length: number;
  readonly [index: number]: SpeechRecognitionAlt | undefined;
}

interface SpeechRecognitionResultListLike {
  readonly length: number;
  readonly [index: number]: SpeechRecognitionResultItem | undefined;
}

interface SpeechRecognitionEventLike {
  readonly results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionErrorEventLike {
  readonly error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as Window & {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionAvailable(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export interface RecognitionHandle {
  stop: () => void;
}

export function startEnglishRecognition(callbacks: {
  onTranscript: (transcript: string, isFinal: boolean) => void;
  onError: (code: string) => void;
  onEnd: () => void;
}): RecognitionHandle | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;
  try {
    const rec = new Ctor();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    rec.onresult = (event) => {
      const chunks: string[] = [];
      let finalHit = false;
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (!res) continue;
        if (res.isFinal) finalHit = true;
        const alt = res[0];
        if (alt?.transcript) chunks.push(alt.transcript);
      }
      const joined = chunks.join(' ').trim();
      if (joined) callbacks.onTranscript(joined, finalHit);
    };
    rec.onerror = (event) => callbacks.onError(event.error || 'recognition_error');
    rec.onend = () => callbacks.onEnd();
    rec.start();
    return {
      stop: () => {
        try {
          rec.stop();
        } catch {
          /* ignore stop errors */
        }
      },
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Live microphone energy meter (safe, auto-cleaning, optional)
// ---------------------------------------------------------------------------

type AudioContextCtor = new () => AudioContext;

export async function startLiveMicMeter(onLevel: (level: number) => void): Promise<() => void> {
  if (
    typeof window === 'undefined' ||
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices ||
    typeof navigator.mediaDevices.getUserMedia !== 'function'
  ) {
    return () => {};
  }

  const g = globalThis as typeof globalThis & {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  const AudioCtx = g.AudioContext ?? g.webkitAudioContext;
  if (!AudioCtx) return () => {};

  let stream: MediaStream | null = null;
  let ctx: AudioContext | null = null;
  let rafId = 0;
  let stopped = false;

  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    ctx = new AudioCtx();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const buf = new Float32Array(analyser.fftSize);

    const loop = () => {
      if (stopped) return;
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) {
        const s = buf[i] ?? 0;
        sum += s * s;
      }
      const rms = Math.sqrt(sum / buf.length);
      onLevel(Math.min(1, rms * 4.5));
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
  } catch {
    onLevel(0);
    return () => {};
  }

  return () => {
    stopped = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    stream?.getTracks().forEach((t) => t.stop());
    if (ctx && ctx.state !== 'closed') {
      void ctx.close().catch(() => {
        /* ignore close errors */
      });
    }
    onLevel(0);
  };
}
