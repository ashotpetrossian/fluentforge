/** Pitch + energy envelope analysis for the Pronunciation & Rhythm Lab canvas. */
import { rmsLevel } from './pcm';

export interface SignalAnalysis {
  /** RMS energy per frame (0..1). */
  energy: number[];
  /** Fundamental frequency per frame in Hz, or null for unvoiced/silent frames. */
  pitch: (number | null)[];
  /** Seconds per frame (hop). */
  frameSec: number;
  durationSec: number;
}

const ANALYSIS_RATE = 8000;

/** Box-filter decimation to roughly `targetRate` (keeps the analysis cheap for long takes). */
export function decimate(samples: Float32Array, sampleRate: number, targetRate = ANALYSIS_RATE): { data: Float32Array; rate: number } {
  const factor = Math.max(1, Math.floor(sampleRate / targetRate));
  if (factor === 1) return { data: samples, rate: sampleRate };
  const out = new Float32Array(Math.floor(samples.length / factor));
  for (let i = 0; i < out.length; i++) {
    let sum = 0;
    for (let k = 0; k < factor; k++) sum += samples[i * factor + k]!;
    out[i] = sum / factor;
  }
  return { data: out, rate: sampleRate / factor };
}

/**
 * Normalised autocorrelation pitch detector. Returns null when the frame is too quiet or not
 * periodic enough (clarity below `minClarity`).
 */
export function detectPitch(
  frame: Float32Array,
  sampleRate: number,
  minHz = 70,
  maxHz = 400,
  minClarity = 0.55,
): number | null {
  if (rmsLevel(frame) < 0.01) return null;
  const minLag = Math.max(2, Math.floor(sampleRate / maxHz));
  const maxLag = Math.min(frame.length - 2, Math.ceil(sampleRate / minHz));
  if (maxLag <= minLag) return null;
  let bestLag = -1;
  let best = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let num = 0;
    let e1 = 0;
    let e2 = 0;
    for (let i = 0; i + lag < frame.length; i++) {
      const x = frame[i]!;
      const y = frame[i + lag]!;
      num += x * y;
      e1 += x * x;
      e2 += y * y;
    }
    const denom = Math.sqrt(e1 * e2);
    const r = denom > 0 ? num / denom : 0;
    if (r > best) {
      best = r;
      bestLag = lag;
    }
  }
  if (bestLag < 0 || best < minClarity) return null;
  return sampleRate / bestLag;
}

export function analyzeSignal(samples: Float32Array, sampleRate: number, frameSec = 0.04, hopSec = 0.02): SignalAnalysis {
  const { data, rate } = decimate(samples, sampleRate);
  const frameLen = Math.max(32, Math.round(frameSec * rate));
  const hop = Math.max(16, Math.round(hopSec * rate));
  const energy: number[] = [];
  const pitch: (number | null)[] = [];
  for (let start = 0; start + frameLen <= data.length; start += hop) {
    const frame = data.subarray(start, start + frameLen);
    energy.push(rmsLevel(frame));
    pitch.push(detectPitch(frame, rate));
  }
  return { energy, pitch, frameSec: hop / rate, durationSec: samples.length / sampleRate };
}

/** Downsample a waveform to `buckets` min/max pairs for drawing. */
export function waveformPeaks(samples: Float32Array, buckets: number): { min: number; max: number }[] {
  const out: { min: number; max: number }[] = [];
  if (buckets <= 0 || samples.length === 0) return out;
  const size = samples.length / buckets;
  for (let b = 0; b < buckets; b++) {
    const start = Math.floor(b * size);
    const end = Math.max(start + 1, Math.floor((b + 1) * size));
    let min = 1;
    let max = -1;
    for (let i = start; i < end && i < samples.length; i++) {
      const s = samples[i]!;
      if (s < min) min = s;
      if (s > max) max = s;
    }
    out.push({ min: Math.min(min, 0), max: Math.max(max, 0) });
  }
  return out;
}
