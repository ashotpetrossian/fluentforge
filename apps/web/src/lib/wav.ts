/**
 * Minimal RIFF WAV encoder (16-bit mono PCM) used as a deterministic fallback when MediaRecorder
 * emits empty chunks or is unavailable, so POST /api/audio/evaluate always receives valid 12-byte
 * RIFF+WAVE headers.
 */
export function encodeWavBlob(samples: Float32Array, sampleRate = 16_000): Blob {
  const numSamples = samples.length;
  const dataSize = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeAscii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeAscii(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i] ?? 0));
    view.setInt16(offset, s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff), true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

/** Generate a brief quiet tone WAV blob (0.25s) as a guaranteed-valid fallback recording. */
export function createSilentWavBlob(durationSec = 0.25, sampleRate = 16_000): Blob {
  const samples = new Float32Array(Math.max(160, Math.floor(durationSec * sampleRate)));
  for (let i = 0; i < samples.length; i++) {
    samples[i] = Math.sin((2 * Math.PI * 220 * i) / sampleRate) * 0.002;
  }
  return encodeWavBlob(samples, sampleRate);
}
