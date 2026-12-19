/**
 * Procedural Web Audio synthesizer for FluentForge arcade games.
 * Zero external audio files — every sound is synthesized from oscillators and filtered noise.
 * Lazily initializes and resumes a single AudioContext on user gesture; never throws when
 * Web Audio is unavailable (headless browsers, Node unit tests, or restricted autoplay).
 */

export interface ProceduralSfx {
  correct(): void;
  wrong(): void;
  tick(): void;
  levelUp(): void;
  click(): void;
  combo(n: number): void;
  setMuted(muted: boolean): void;
  isMuted(): boolean;
}

type AudioContextCtor = new () => AudioContext;

function resolveAudioContextCtor(): AudioContextCtor | null {
  if (typeof globalThis === 'undefined') return null;
  const g = globalThis as typeof globalThis & {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return g.AudioContext ?? g.webkitAudioContext ?? null;
}

class ProceduralSfxEngine implements ProceduralSfx {
  private ctx: AudioContext | null = null;
  private muted = false;

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean): void {
    this.muted = Boolean(muted);
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const Ctor = resolveAudioContextCtor();
        if (!Ctor) return null;
        this.ctx = new Ctor();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          /* autoplay policy may block until next gesture */
        });
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(
    ctx: AudioContext,
    opts: {
      type: OscillatorType;
      freq: number;
      endFreq?: number;
      startOffset: number;
      duration: number;
      peakGain: number;
      attack?: number;
    },
  ): void {
    const now = ctx.currentTime + opts.startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freq, now);
    if (opts.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), now + opts.duration);
    }

    const attack = opts.attack ?? 0.008;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(opts.peakGain, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + opts.duration + 0.02);
  }

  private noiseBurst(
    ctx: AudioContext,
    opts: {
      startOffset: number;
      duration: number;
      peakGain: number;
      filterFreq: number;
      filterQ?: number;
    },
  ): void {
    const sampleRate = ctx.sampleRate || 44100;
    const length = Math.max(1, Math.floor(sampleRate * opts.duration));
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    // Deterministic-ish short burst of white noise shaped by envelope
    let seed = 0x1337beef;
    for (let i = 0; i < length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      data[i] = (seed / 4294967296) * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(opts.filterFreq, ctx.currentTime + opts.startOffset);
    filter.Q.setValueAtTime(opts.filterQ ?? 1.6, ctx.currentTime + opts.startOffset);

    const gain = ctx.createGain();
    const now = ctx.currentTime + opts.startOffset;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(opts.peakGain, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + opts.duration + 0.02);
  }

  /** Crisp ascending two-note harmonic chime (C5 → G5). */
  correct(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      this.tone(ctx, { type: 'triangle', freq: 523.25, startOffset: 0, duration: 0.14, peakGain: 0.13 });
      this.tone(ctx, { type: 'sine', freq: 783.99, startOffset: 0.065, duration: 0.22, peakGain: 0.14 });
    } catch {
      /* ignore audio scheduling errors */
    }
  }

  /** Soft muted low double-thud + brief filtered noise (never harsh). */
  wrong(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      this.tone(ctx, { type: 'sawtooth', freq: 215, endFreq: 162, startOffset: 0, duration: 0.13, peakGain: 0.075 });
      this.tone(ctx, { type: 'triangle', freq: 155, endFreq: 118, startOffset: 0.08, duration: 0.17, peakGain: 0.095 });
      this.noiseBurst(ctx, { startOffset: 0, duration: 0.07, peakGain: 0.035, filterFreq: 420, filterQ: 1.2 });
    } catch {
      /* ignore audio scheduling errors */
    }
  }

  /** Tactile metronome wood-click tick for countdowns. */
  tick(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      this.tone(ctx, { type: 'sine', freq: 980, endFreq: 660, startOffset: 0, duration: 0.045, peakGain: 0.07, attack: 0.003 });
      this.noiseBurst(ctx, { startOffset: 0, duration: 0.025, peakGain: 0.03, filterFreq: 1900, filterQ: 2.5 });
    } catch {
      /* ignore audio scheduling errors */
    }
  }

  /** Warm four-note major-9th fanfare when completing a round or milestone. */
  levelUp(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        this.tone(ctx, {
          type: idx === notes.length - 1 ? 'sine' : 'triangle',
          freq,
          startOffset: idx * 0.075,
          duration: idx === notes.length - 1 ? 0.38 : 0.18,
          peakGain: idx === notes.length - 1 ? 0.14 : 0.11,
        });
      });
    } catch {
      /* ignore audio scheduling errors */
    }
  }

  /** Subtle mechanical UI press click. */
  click(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      this.tone(ctx, { type: 'sine', freq: 620, endFreq: 410, startOffset: 0, duration: 0.032, peakGain: 0.06, attack: 0.002 });
    } catch {
      /* ignore audio scheduling errors */
    }
  }

  /** Rising harmonic streak chime pitched up with combo count `n`. */
  combo(n: number): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const clamped = Math.max(1, Math.min(12, Math.floor(Number.isFinite(n) ? n : 1)));
      // Pentatonic semitone steps so high streaks always sound musical
      const pentatonic = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26];
      const semitones = pentatonic[clamped - 1] ?? 12;
      const root = 440 * Math.pow(2, semitones / 12);
      this.tone(ctx, { type: 'triangle', freq: root, startOffset: 0, duration: 0.12, peakGain: 0.11 });
      this.tone(ctx, { type: 'sine', freq: root * 1.25, startOffset: 0.055, duration: 0.16, peakGain: 0.12 });
      if (clamped >= 3) {
        this.tone(ctx, { type: 'sine', freq: root * 1.5, startOffset: 0.11, duration: 0.22, peakGain: 0.11 });
      }
    } catch {
      /* ignore audio scheduling errors */
    }
  }
}

export const sfx: ProceduralSfx = new ProceduralSfxEngine();
