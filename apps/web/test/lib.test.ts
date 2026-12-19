import { describe, expect, it } from 'vitest';
import { changeCount, diffWords, tokenize } from '../src/lib/diff';
import {
  clamp,
  collocationCloze,
  countSentences,
  countWords,
  formatClock,
  isDue,
  normalizeAnswer,
  pct,
  relativeDue,
  sameAnswer,
  sanitizeMistakes,
  sentenceContaining,
  shuffle,
  slug,
} from '../src/lib/format';
import { paragraphs, segmentText } from '../src/lib/highlight';
import {
  floatToPcm16,
  LinearResampler,
  pcm16ToFloat,
  resample,
  rmsLevel,
  scheduleChunk,
} from '../src/lib/pcm';
import { analyzeSignal, detectPitch, waveformPeaks } from '../src/lib/pitch';
import { findSignal, INTENT_FRAMES } from '../src/lib/radar';
import { parseStress, parseStrike, strike } from '../src/lib/xray';
import { encodeWavBlob } from '../src/lib/wav';
import { ApiClient } from '../src/api/client';

describe('diff helpers', () => {
  it('tokenizes words, whitespace, and punctuation', () => {
    expect(tokenize('I like reading.')).toEqual(['I', ' ', 'like', ' ', 'reading', '.']);
  });

  it('computes word-level inline diffs and change counts', () => {
    const ops = diffWords('i whatch a TV', 'I watch TV');
    expect(ops.some((o) => o.type === 'del' && o.text.includes('whatch'))).toBe(true);
    expect(ops.some((o) => o.type === 'add' && o.text.includes('watch'))).toBe(true);
    expect(ops.some((o) => o.type === 'same' && o.text.includes('TV'))).toBe(true);
    expect(changeCount(ops)).toBeGreaterThan(0);
  });

  it('returns zero changes for identical text', () => {
    const ops = diffWords('I work as a manager.', 'I work as a manager.');
    expect(changeCount(ops)).toBe(0);
  });
});

describe('pcm helpers', () => {
  it('round-trips Float32 to PCM16 LE and back cleanly', () => {
    const input = new Float32Array([-1, -0.5, 0, 0.5, 0.99]);
    const buf = floatToPcm16(input);
    expect(buf.byteLength).toBe(input.length * 2);
    const decoded = pcm16ToFloat(buf);
    expect(decoded.length).toBe(input.length);
    for (let i = 0; i < input.length; i++) {
      expect(Math.abs(decoded[i]! - input[i]!)).toBeLessThan(0.002);
    }
  });

  it('resamples continuously from 48 kHz to 16 kHz across chunks', () => {
    const resampler = new LinearResampler(48_000, 16_000);
    const c1 = new Float32Array(480).fill(0.25);
    const c2 = new Float32Array(480).fill(0.25);
    const o1 = resampler.process(c1);
    const o2 = resampler.process(c2);
    expect(o1.length + o2.length).toBeGreaterThanOrEqual(318);
    expect(o1.length + o2.length).toBeLessThanOrEqual(322);
    expect(resample(new Float32Array(480).fill(0.5), 48_000, 16_000).length).toBeGreaterThan(150);
  });

  it('schedules jitter-buffer chunks without overlap or underrun drift', () => {
    const first = scheduleChunk(10, 0, 0.05, 0.12);
    expect(first.start).toBeCloseTo(10.12, 4);
    expect(first.nextStart).toBeCloseTo(10.17, 4);
    const second = scheduleChunk(10.13, first.nextStart, 0.05, 0.12);
    expect(second.start).toBeCloseTo(10.17, 4);
  });

  it('computes RMS level accurately', () => {
    expect(rmsLevel([])).toBe(0);
    expect(rmsLevel([0.5, -0.5, 0.5, -0.5])).toBeCloseTo(0.5, 5);
  });
});

describe('xray helpers', () => {
  it('builds and parses combining strikethrough runs', () => {
    const struck = `${strike('wh')}atch → watch`;
    const runs = parseStrike(struck);
    expect(runs[0]).toEqual({ text: 'wh', struck: true });
    expect(runs[1]).toEqual({ text: 'atch → watch', struck: false });
  });

  it('parses stress dot patterns into boolean arrays', () => {
    expect(parseStress('● · ·')).toEqual([true, false, false]);
    expect(parseStress('· ● · ·')).toEqual([false, true, false, false]);
  });
});

describe('highlight helpers', () => {
  it('segments collocations and pattern highlights respecting word boundaries', () => {
    const segs = segmentText('She works as a marketplace manager every day.', [
      { phrase: 'marketplace manager', kind: 'collocation', caseSensitive: false },
      { phrase: 'work', kind: 'pattern', caseSensitive: false }, // should NOT match inside "works"
    ]);
    expect(segs.some((s) => s.mark?.kind === 'collocation' && s.text === 'marketplace manager')).toBe(true);
    expect(segs.some((s) => s.mark?.kind === 'pattern')).toBe(false);
  });

  it('splits articles on blank lines', () => {
    expect(paragraphs('Para one.\n\nPara two.\n\n\nPara three.')).toEqual(['Para one.', 'Para two.', 'Para three.']);
  });
});

describe('radar helpers', () => {
  it('detects time and intent signals in prompts', () => {
    const s1 = findSignal('What are your goals for the next five years?');
    expect(s1?.text.toLowerCase()).toBe('goals');
    const s2 = findSignal('Where will you be in five years?');
    expect(s2?.text.toLowerCase()).toBe('in five years');
    const s3 = findSignal('If you could live anywhere, where would you choose?');
    expect(s3?.text.toLowerCase()).toBe('if you could');
    expect(INTENT_FRAMES.future_goal.tense).toContain('Future');
  });
});

describe('format helpers', () => {
  it('formats clocks, percentages, clamps, and slugs', () => {
    expect(formatClock(240)).toBe('04:00');
    expect(formatClock(65)).toBe('01:05');
    expect(pct(3, 4)).toBe(75);
    expect(pct(0, 0)).toBe(0);
    expect(clamp(120, 1, 90)).toBe(90);
    expect(slug('Reading & Speaking!')).toBe('reading-and-speaking');
  });

  it('normalizes answers, counts words/sentences, and builds collocation clozes', () => {
    expect(normalizeAnswer('  I work as a manager! ')).toBe('I work as a manager');
    expect(sameAnswer('Watch TV.', 'watch tv', false)).toBe(true);
    expect(countWords('I work as a marketplace manager.')).toBe(6);
    expect(countSentences('First sentence. Second sentence! Third?')).toBe(3);
    expect(collocationCloze('on-time delivery')).toBe('on-time ___');
    expect(sentenceContaining('First line. We ship on-time delivery daily. End.', 'on-time delivery')).toBe(
      'We ship on-time delivery daily.',
    );
  });

  it('computes due state, relative due strings, deterministic shuffle, and sanitized mistakes', () => {
    const now = Date.parse('2026-11-25T12:00:00Z');
    expect(isDue('2026-11-25T11:00:00Z', now)).toBe(true);
    expect(relativeDue('2026-11-25T11:00:00Z', now)).toBe('due now');
    expect(relativeDue('2026-11-28T12:00:00Z', now)).toBe('in 3d');
    expect(shuffle([1, 2, 3, 4], () => 0.1).sort()).toEqual([1, 2, 3, 4]);
    expect(
      sanitizeMistakes([
        { wrong: 'menager', right: 'manager' },
        { wrong: 'MENAGER', right: 'manager' },
        { wrong: 'same', right: 'same' },
      ]),
    ).toHaveLength(1);
  });
});

describe('pitch & wav helpers', () => {
  it('detects pitch of a 200 Hz sine wave and generates waveform peaks', () => {
    const sr = 8000;
    const samples = new Float32Array(sr / 2);
    for (let i = 0; i < samples.length; i++) {
      samples[i] = Math.sin((2 * Math.PI * 200 * i) / sr) * 0.6;
    }
    const hz = detectPitch(samples.subarray(0, 320), sr);
    expect(hz).not.toBeNull();
    expect(hz!).toBeGreaterThan(190);
    expect(hz!).toBeLessThan(210);
    const analysis = analyzeSignal(samples, sr);
    expect(analysis.energy.length).toBeGreaterThan(5);
    expect(waveformPeaks(samples, 20)).toHaveLength(20);
  });

  it('encodes valid RIFF+WAVE 12-byte magic header', async () => {
    const blob = encodeWavBlob(new Float32Array([0, 0.2, -0.2, 0]), 16_000);
    const bytes = new Uint8Array(await blob.arrayBuffer());
    expect(String.fromCharCode(bytes[0]!, bytes[1]!, bytes[2]!, bytes[3]!)).toBe('RIFF');
    expect(String.fromCharCode(bytes[8]!, bytes[9]!, bytes[10]!, bytes[11]!)).toBe('WAVE');
  });
});

describe('ApiClient CSRF synchronizer', () => {
  it('attaches X-CSRF-Token after bootstrap and retries once on 403', async () => {
    let postAttempts = 0;
    let lastHeader: string | null = null;
    const mockFetch: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.endsWith('/api/auth/bootstrap')) {
        return new Response(JSON.stringify({ csrfToken: `tok-${postAttempts}`, locked: false, profile: null }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      postAttempts += 1;
      lastHeader = new Headers(init?.headers).get('x-csrf-token');
      if (postAttempts === 1) {
        return new Response(JSON.stringify({ error: 'stale csrf' }), {
          status: 403,
          headers: { 'content-type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const client = new ApiClient({ fetchImpl: mockFetch });
    await client.bootstrap();
    expect(client.hasCsrfToken).toBe(true);
    const out = await client.post<{ ok: boolean }>('/api/test', { a: 1 });
    expect(out.ok).toBe(true);
    expect(postAttempts).toBe(2);
    expect(lastHeader).toBe('tok-1');
  });
});
