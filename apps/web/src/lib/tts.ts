/**
 * Speech playback helper:
 *  - Calls POST /api/tts first (for natural Gemini neural voice when online).
 *  - Falls back cleanly to window.speechSynthesis (en-US) when offline.
 *  - Supports adjustable playback rate (e.g. 0.82 Slow vs 1.0 Normal) and
 *    full multi-paragraph story playback with active paragraph highlighting.
 *  - Never throws or logs console errors in headless/offline environments.
 */
import { api } from '../api/client';

let activeAudio: HTMLAudioElement | null = null;
let activeUrl: string | null = null;
let sequenceToken = 0;

export function stopSpeech(): void {
  sequenceToken += 1;
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      /* ignore */
    }
    activeAudio = null;
  }
  if (activeUrl) {
    try {
      URL.revokeObjectURL(activeUrl);
    } catch {
      /* ignore */
    }
    activeUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
}

function speakWithSynthesis(text: string, rate: number): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      resolve();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}

async function playSingleChunk(text: string, rate: number, token: number): Promise<void> {
  const clean = text.trim();
  if (!clean || token !== sequenceToken) return;

  try {
    const blob = await api.tts(clean);
    if (token !== sequenceToken) return;
    if (blob && blob.size > 0 && typeof URL !== 'undefined' && typeof Audio !== 'undefined') {
      const url = URL.createObjectURL(blob);
      activeUrl = url;
      const audio = new Audio(url);
      audio.playbackRate = rate;
      activeAudio = audio;
      await new Promise<void>((resolve) => {
        const finish = () => {
          if (activeUrl === url) {
            try {
              URL.revokeObjectURL(url);
            } catch {
              /* ignore */
            }
            activeUrl = null;
          }
          if (activeAudio === audio) activeAudio = null;
          resolve();
        };
        audio.onended = finish;
        audio.onerror = finish;
        void audio.play().catch(finish);
      });
      return;
    }
  } catch {
    /* Fall through to browser speech synthesis */
  }

  if (token !== sequenceToken) return;
  await speakWithSynthesis(clean, rate);
}

export async function speakText(text: string, opts: { rate?: number } = {}): Promise<void> {
  const clean = text.trim();
  if (!clean) return;
  stopSpeech();
  const token = sequenceToken;
  await playSingleChunk(clean, opts.rate ?? 0.96, token);
}

/**
 * Reads an entire multi-paragraph story sequentially without cutting off mid-text,
 * notifying the caller which paragraph is currently playing.
 */
export async function speakParagraphs(
  chunks: readonly string[],
  opts: { rate?: number; onIndex?: (index: number) => void; onDone?: () => void } = {},
): Promise<void> {
  stopSpeech();
  const token = sequenceToken;
  const rate = opts.rate ?? 0.96;

  for (let i = 0; i < chunks.length; i++) {
    if (token !== sequenceToken) break;
    opts.onIndex?.(i);
    await playSingleChunk(chunks[i] ?? '', rate, token);
  }

  if (token === sequenceToken) {
    opts.onDone?.();
  }
}
