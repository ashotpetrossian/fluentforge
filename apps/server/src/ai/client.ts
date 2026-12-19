/**
 * Thin adapter over `@google/genai` (^2.29.1) implementing SPEC §4.2 runtime contracts:
 *  - Every outbound call passes `assertFreeTierModel(model)` first.
 *  - `v1beta` client (`httpOptions: { apiVersion: 'v1beta' }`) for TTS, Transcribe, and Live.
 *  - `thinkingConfig: { thinkingLevel: 'minimal' | 'low' }` + `maxOutputTokens: 2048`.
 *  - `gemini-3.8-flash-lite-tts` uses `speechMetadata` + `speechConfig.voiceConfig.voice: 'Kore'`
 *    and returns raw decoded RIFF WAV bytes without re-wrapping headers.
 *  - `gemini-3.5-transcribe` uses verbatim mode (preserves fillers like uh/um) and never mixes
 *    custom vocabulary biasing with timestamps/diarization.
 */
import { GoogleGenAI } from '@google/genai';
import {
  assertFreeTierModel,
  LIVE_MODEL,
  TRANSCRIBE_MODEL,
  TTS_MODEL,
  type AllowedFreeModel,
} from './models';

export interface StructuredGenerateParams {
  model: AllowedFreeModel;
  systemInstruction: string;
  prompt: string;
  thinkingLevel: 'minimal' | 'low';
  maxOutputTokens: number;
  timeoutMs?: number;
  inlineAudio?: { mimeType: string; dataBase64: string };
}

export interface TtsParams {
  model: AllowedFreeModel;
  text: string;
  style: string;
  voice: string;
  timeoutMs?: number;
}

export interface TranscribeParams {
  model: AllowedFreeModel;
  audioBase64: string;
  mimeType: string;
  languageCodes?: string[];
  customVocabulary?: string[];
  timeoutMs?: number;
}

export interface LiveSessionHandle {
  sendPcm16k(chunk: Buffer): void;
  sendText(text: string): void;
  close(): void;
}

export interface LiveConnectParams {
  model: AllowedFreeModel;
  systemInstruction: string;
  onAudio24k: (pcm: Buffer) => void;
  onTranscript: (role: 'user' | 'model', text: string) => void;
  onTurnComplete: () => void;
  onError: (err: Error) => void;
  onClose: () => void;
}

export interface AiClient {
  generateStructuredText(params: StructuredGenerateParams): Promise<string>;
  synthesizeTts(params: TtsParams): Promise<Buffer>;
  transcribeVerbatim(params: TranscribeParams): Promise<string>;
  connectLive(params: LiveConnectParams): Promise<LiveSessionHandle>;
}

export type AiClientFactory = (apiKey: string) => AiClient;

// Narrow structural interfaces at the SDK boundary so strict TS compiles cleanly with zero `any`.
interface SdkPart {
  text?: string;
  inlineData?: { data?: string; mimeType?: string };
}

interface SdkGenerateResponse {
  text?: string;
  output_text?: string;
  output_audio?: { data?: string; mime_type?: string };
  candidates?: Array<{ content?: { parts?: SdkPart[] } }>;
}

interface SdkModelsSurface {
  generateContent(params: Record<string, unknown>): Promise<SdkGenerateResponse>;
}

interface SdkInteractionResponse {
  output_text?: string;
  outputs?: Array<{ type?: string; text?: string }>;
}

interface SdkInteractionsSurface {
  create(params: Record<string, unknown>, options?: Record<string, unknown>): Promise<SdkInteractionResponse>;
}

interface SdkLiveMessage {
  serverContent?: {
    modelTurn?: { parts?: SdkPart[] };
    inputTranscription?: { text?: string };
    outputTranscription?: { text?: string };
    turnComplete?: boolean;
  };
}

interface SdkLiveSession {
  sendRealtimeInput(input: Record<string, unknown>): void;
  close(): void;
}

interface SdkLiveSurface {
  connect(params: Record<string, unknown>): Promise<SdkLiveSession>;
}

function extractTextFromResponse(res: SdkGenerateResponse): string {
  if (typeof res.text === 'string' && res.text.trim().length > 0) return res.text;
  if (typeof res.output_text === 'string' && res.output_text.trim().length > 0) return res.output_text;
  const parts = res.candidates?.[0]?.content?.parts ?? [];
  return parts
    .map((p) => (typeof p.text === 'string' ? p.text : ''))
    .join('')
    .trim();
}

function extractAudioBase64(res: SdkGenerateResponse): string | null {
  if (res.output_audio?.data) return res.output_audio.data;
  const parts = res.candidates?.[0]?.content?.parts ?? [];
  for (const part of parts) {
    if (part.inlineData?.data) return part.inlineData.data;
  }
  return null;
}

const DEFAULT_GENERATE_TIMEOUT_MS = 15_000;
const DEFAULT_TTS_TIMEOUT_MS = 8_000;

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${timeoutMs}ms`)), timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export function createGoogleGenAiClient(apiKey: string): AiClient {
  const standardClient = new GoogleGenAI({ apiKey });
  // SPEC §4.2: v1beta client required for gemini-3.8-flash-lite-tts, gemini-3.5-transcribe, gemini-3.8-live
  const betaClient = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: 'v1beta' } });

  const standardModels = standardClient.models as unknown as SdkModelsSurface;
  const betaModels = betaClient.models as unknown as SdkModelsSurface;
  const betaInteractions = (betaClient as unknown as { interactions?: SdkInteractionsSurface }).interactions;
  const betaLive = betaClient.live as unknown as SdkLiveSurface;

  return {
    async generateStructuredText(params: StructuredGenerateParams): Promise<string> {
      assertFreeTierModel(params.model);
      const contents: unknown = params.inlineAudio
        ? [
            {
              role: 'user',
              parts: [
                { text: params.prompt },
                {
                  inlineData: {
                    mimeType: params.inlineAudio.mimeType,
                    data: params.inlineAudio.dataBase64,
                  },
                },
              ],
            },
          ]
        : params.prompt;

      const timeoutMs = params.timeoutMs ?? DEFAULT_GENERATE_TIMEOUT_MS;
      const response = await withTimeout(
        standardModels.generateContent({
          model: params.model,
          contents,
          config: {
            systemInstruction: params.systemInstruction,
            maxOutputTokens: params.maxOutputTokens,
            responseMimeType: 'application/json',
            abortSignal: AbortSignal.timeout(timeoutMs),
            thinkingConfig: {
              thinkingLevel: params.thinkingLevel,
            },
          },
        }),
        timeoutMs + 250,
        `Gemini ${params.model}`,
      );
      return extractTextFromResponse(response);
    },

    async synthesizeTts(params: TtsParams): Promise<Buffer> {
      assertFreeTierModel(params.model);
      if (params.model !== TTS_MODEL) {
        throw new Error(`Expected TTS model ${TTS_MODEL}, got ${params.model}`);
      }
      const timeoutMs = params.timeoutMs ?? DEFAULT_TTS_TIMEOUT_MS;
      // SPEC §4.2: pass speaking style via speechMetadata (never prepend style instructions into text!)
      const response = await withTimeout(
        betaModels.generateContent({
          model: params.model,
          contents: [
            {
              role: 'user',
              parts: [{ text: params.text }],
            },
          ],
          speechMetadata: {
            style: params.style,
          },
          config: {
            responseModalities: ['AUDIO'],
            abortSignal: AbortSignal.timeout(timeoutMs),
            speechConfig: {
              voiceConfig: {
                voice: params.voice,
              },
            },
          },
        }),
        timeoutMs + 250,
        `Gemini TTS ${params.model}`,
      );

      const b64 = extractAudioBase64(response);
      if (!b64) {
        throw new Error('TTS response did not contain audio bytes.');
      }
      // Unary 3.8 TTS returns a complete RIFF audio/wav buffer — stream decoded bytes directly.
      return Buffer.from(b64, 'base64');
    },

    async transcribeVerbatim(params: TranscribeParams): Promise<string> {
      assertFreeTierModel(params.model);
      if (params.model !== TRANSCRIBE_MODEL) {
        throw new Error(`Expected transcribe model ${TRANSCRIBE_MODEL}, got ${params.model}`);
      }
      const timeoutMs = params.timeoutMs ?? 10_000;
      const languageCodes = params.languageCodes?.length ? params.languageCodes : ['en-US'];
      const customVocabulary = params.customVocabulary?.filter((w) => w.trim().length > 0).slice(0, 80) ?? [];

      // Official Gemini 3.5 Transcribe v1beta Interactions API (supports custom_vocabulary + language_codes without mixing timestamps/diarization)
      if (betaInteractions?.create) {
        const res = await withTimeout(
          betaInteractions.create(
            {
              model: params.model,
              input: [
                {
                  type: 'audio',
                  data: params.audioBase64,
                  mime_type: params.mimeType,
                },
              ],
              generation_config: {
                transcription_config: {
                  mode: 'verbatim',
                  language_codes: languageCodes,
                  ...(customVocabulary.length > 0 ? { custom_vocabulary: customVocabulary } : {}),
                },
              },
            },
            { timeout: timeoutMs },
          ),
          timeoutMs + 250,
          `Gemini Transcribe ${params.model}`,
        );
        if (typeof res.output_text === 'string' && res.output_text.trim().length > 0) {
          return res.output_text.trim();
        }
        const fromOutputs = (res.outputs ?? [])
          .map((o) => (typeof o.text === 'string' ? o.text : ''))
          .join(' ')
          .trim();
        if (fromOutputs) return fromOutputs;
      }

      // Fallback path via generateContent if interactions surface returned empty
      const response = await withTimeout(
        betaModels.generateContent({
          model: params.model,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  inlineData: {
                    mimeType: params.mimeType,
                    data: params.audioBase64,
                  },
                },
              ],
            },
          ],
          config: {
            abortSignal: AbortSignal.timeout(timeoutMs),
            transcriptionConfig: {
              mode: 'verbatim',
            },
          },
        }),
        timeoutMs + 250,
        `Gemini Transcribe ${params.model}`,
      );
      return extractTextFromResponse(response);
    },

    async connectLive(params: LiveConnectParams): Promise<LiveSessionHandle> {
      assertFreeTierModel(params.model);
      if (params.model !== LIVE_MODEL) {
        throw new Error(`Expected live model ${LIVE_MODEL}, got ${params.model}`);
      }
      const session = await betaLive.connect({
        model: params.model,
        config: {
          responseModalities: ['AUDIO'],
          systemInstruction: {
            parts: [{ text: params.systemInstruction }],
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onmessage: (msg: SdkLiveMessage) => {
            const sc = msg.serverContent;
            if (!sc) return;
            const parts = sc.modelTurn?.parts ?? [];
            for (const part of parts) {
              if (part.inlineData?.data) {
                params.onAudio24k(Buffer.from(part.inlineData.data, 'base64'));
              }
            }
            if (sc.inputTranscription?.text) {
              params.onTranscript('user', sc.inputTranscription.text);
            }
            if (sc.outputTranscription?.text) {
              params.onTranscript('model', sc.outputTranscription.text);
            }
            if (sc.turnComplete) {
              params.onTurnComplete();
            }
          },
          onerror: (err: unknown) => {
            params.onError(err instanceof Error ? err : new Error(String(err)));
          },
          onclose: () => {
            params.onClose();
          },
        },
      });

      return {
        sendPcm16k(chunk: Buffer): void {
          session.sendRealtimeInput({
            audio: {
              data: chunk.toString('base64'),
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        },
        sendText(text: string): void {
          session.sendRealtimeInput({ text });
        },
        close(): void {
          session.close();
        },
      };
    },
  };
}
