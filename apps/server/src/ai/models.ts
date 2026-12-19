/**
 * Canonical 7-Model Free-Tier Allowlist (SPEC §4.1 — Single Source of Truth).
 * Every outbound Gemini API call MUST pass `assertFreeTierModel(model)` before firing.
 */

export const ALLOWED_FREE_TIER_MODELS = new Set([
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.5-transcribe',
  'gemini-3.8-flash-lite-tts',
  'gemini-3.8-live',
] as const);

export type AllowedFreeModel =
  typeof ALLOWED_FREE_TIER_MODELS extends Set<infer T> ? T : never;

export function assertFreeTierModel(model: string): asserts model is AllowedFreeModel {
  if (!ALLOWED_FREE_TIER_MODELS.has(model as AllowedFreeModel)) {
    throw new Error(`Disallowed paid or deprecated model: ${model}`);
  }
}

/** Automatic 429 cascade order for text & multimodal rubric evaluation (SPEC §4.2). */
export const TEXT_MODEL_CASCADE: readonly AllowedFreeModel[] = [
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
] as const;

/** Low-latency free-tier cascade for real-time interactive Section 5 coach interviews. */
export const INTERVIEW_MODEL_CASCADE: readonly AllowedFreeModel[] = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
  'gemini-4-hydrogen',
] as const;

export const TTS_MODEL: AllowedFreeModel = 'gemini-3.8-flash-lite-tts';
export const TRANSCRIBE_MODEL: AllowedFreeModel = 'gemini-3.5-transcribe';
export const LIVE_MODEL: AllowedFreeModel = 'gemini-3.8-live';

/** Combined thinking + output token ceiling for structured JSON calls (SPEC §4.2). */
export const STRUCTURED_MAX_OUTPUT_TOKENS = 2048;

export const TTS_SPEECH_STYLE =
  'Clear, warm, natural General American English tutor at moderate pace';
export const TTS_VOICE = 'Kore';

/**
 * Tier 1 (Flash-Lite) uses 'minimal'; Tier 2 (Hydrogen / 3.8 Flash) uses 'low'
 * because 'minimal' is not supported on Hydrogen / 3.8 Flash (SPEC §4.2).
 */
export function getThinkingLevelForModel(model: AllowedFreeModel): 'minimal' | 'low' {
  if (model === 'gemini-3.5-flash-lite' || model === 'gemini-3.1-flash-lite') {
    return 'minimal';
  }
  return 'low';
}
