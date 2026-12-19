/* FluentForge mic capture AudioWorklet (served from 'self' — no blob: URLs under the CSP).
 * Collects mono Float32 frames from the microphone and posts ~43 ms batches to the main thread,
 * where they are resampled to 16 kHz and encoded as PCM16 little-endian (src/lib/pcm.ts).
 */
class PcmCaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.batchSize = 2048;
    this.buffer = new Float32Array(this.batchSize);
    this.filled = 0;
    this.active = true;
    this.port.onmessage = (event) => {
      if (event.data && event.data.type === 'stop') this.active = false;
    };
  }

  process(inputs) {
    if (!this.active) return false;
    const input = inputs[0];
    if (!input || input.length === 0) return true;
    const channel = input[0];
    if (!channel) return true;
    let offset = 0;
    while (offset < channel.length) {
      const take = Math.min(channel.length - offset, this.batchSize - this.filled);
      this.buffer.set(channel.subarray(offset, offset + take), this.filled);
      this.filled += take;
      offset += take;
      if (this.filled === this.batchSize) {
        const out = this.buffer;
        this.port.postMessage({ type: 'audio', sampleRate: sampleRate, samples: out }, [out.buffer]);
        this.buffer = new Float32Array(this.batchSize);
        this.filled = 0;
      }
    }
    return true;
  }
}

registerProcessor('pcm-capture', PcmCaptureProcessor);
