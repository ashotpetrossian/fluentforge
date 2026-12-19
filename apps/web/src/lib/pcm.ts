/**
 * PCM helpers for the Live Standup client (SPEC §4.2.5):
 *  mic Float32 @ device rate → 16 kHz mono PCM16 LE (upstream), 24 kHz PCM16 LE → Float32 (playback).
 */
export const LIVE_INPUT_RATE = 16_000;
export const LIVE_OUTPUT_RATE = 24_000;

/**
 * Streaming linear-interpolation resampler. Keeps its fractional read position and the last
 * sample between chunks, so consecutive chunks resample seamlessly.
 */
export class LinearResampler {
  private readonly step: number;
  /** Read position in the virtual signal v = [last, ...chunk]. */
  private pos = 1;
  private last = 0;

  constructor(
    readonly inputRate: number,
    readonly outputRate: number,
  ) {
    if (!(inputRate > 0) || !(outputRate > 0)) throw new Error('Sample rates must be positive');
    this.step = inputRate / outputRate;
  }

  process(chunk: Float32Array): Float32Array {
    const n = chunk.length;
    if (n === 0) return new Float32Array(0);
    if (this.inputRate === this.outputRate) return chunk.slice();
    const out = new Float32Array(Math.ceil((n + 1) / this.step) + 1);
    let count = 0;
    let pos = this.pos;
    while (pos <= n) {
      const i = Math.floor(pos);
      const frac = pos - i;
      const s0 = i === 0 ? this.last : chunk[i - 1]!;
      const s1 = i >= n ? chunk[n - 1]! : chunk[i]!;
      out[count++] = s0 + (s1 - s0) * frac;
      pos += this.step;
    }
    this.pos = pos - n;
    this.last = chunk[n - 1]!;
    return out.subarray(0, count);
  }

  reset(): void {
    this.pos = 1;
    this.last = 0;
  }
}

/** One-shot resample of a whole buffer. */
export function resample(input: Float32Array, inputRate: number, outputRate: number): Float32Array {
  return new LinearResampler(inputRate, outputRate).process(input);
}

/** Float32 [-1, 1] → signed 16-bit little-endian PCM bytes. */
export function floatToPcm16(input: Float32Array): ArrayBuffer {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]!));
    view.setInt16(i * 2, s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff), true);
  }
  return buffer;
}

/** Signed 16-bit little-endian PCM bytes → Float32 [-1, 1). */
export function pcm16ToFloat(buffer: ArrayBuffer): Float32Array {
  const view = new DataView(buffer);
  const count = Math.floor(buffer.byteLength / 2);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) out[i] = view.getInt16(i * 2, true) / 0x8000;
  return out;
}

/**
 * Jitter-buffer scheduling: returns when the next chunk should start and when the following one
 * may start. If playback fell behind (underrun), restart `leadSec` ahead of `now`.
 */
export function scheduleChunk(
  now: number,
  nextStart: number,
  durationSec: number,
  leadSec = 0.12,
): { start: number; nextStart: number } {
  const start = nextStart < now + 0.01 ? now + leadSec : nextStart;
  return { start, nextStart: start + durationSec };
}

/** Root-mean-square level of a signal (0..1). */
export function rmsLevel(samples: ArrayLike<number>): number {
  if (samples.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i]!;
    sum += s * s;
  }
  return Math.sqrt(sum / samples.length);
}
