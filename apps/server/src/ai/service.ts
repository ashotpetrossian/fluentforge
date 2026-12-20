/**
 * Zero-cost Free-Tier AI orchestration:
 *  - Automatic 429 cascade: gemini-4-hydrogen → gemini-3.8-flash → gemini-3.5-flash-lite → gemini-3.1-flash-lite → LocalDeterministicCoach
 *  - Byte-identical static systemInstruction prefix for Free-Tier Implicit Context Caching
 *  - SQLite ai_cache + daily quota_usage budget guard (250/day)
 *  - Disk-cached RIFF WAV TTS under `<dataDir>/tts-cache/<sha256>.wav`
 *  - Graceful key decryption recovery (`keyNeedsReentry: true`) when AES secret rotates
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import {
  DEFAULT_AI_DAILY_BUDGET,
  ISSUE_CATEGORIES,
  LIVE_DAILY_SECONDS_CAP,
  LocalDeterministicCoach,
  type AiChatRequest,
  type AiChatResponse,
  type AiEvaluateRequest,
  type ApiKeyTestResponse,
  type AudioEvaluationResult,
  type AudioTranscribeResponse,
  type CoachReport,
  type Correction,
  type EvaluationResult,
  type LessonId,
  type LessonInterviewRequest,
  type LessonInterviewResponse,
  type QuotaResponse,
  type SettingsResponse,
} from '@fluentforge/curriculum';
import type { Repositories } from '../db/repositories';
import { decryptSecret, encryptSecret, maskApiKey, sha256Hex } from '../security/crypto';
import { createGoogleGenAiClient, type AiClient, type AiClientFactory } from './client';
import {
  buildInterviewUserPrompt,
  buildOfflineInterviewResponse,
  detectLessonMistakes,
  evaluateInterviewProgress,
  filterMeaningfulCorrections,
  INTERVIEW_CONFIGS,
  LESSON_INTERVIEW_SYSTEM_INSTRUCTION,
  LessonInterviewJsonSchema,
} from './lessonInterview';
import {
  assertFreeTierModel,
  getThinkingLevelForModel,
  INTERVIEW_MODEL_CASCADE,
  LIVE_MODEL,
  STRUCTURED_MAX_OUTPUT_TOKENS,
  TEXT_MODEL_CASCADE,
  TRANSCRIBE_MODEL,
  TTS_MODEL,
  TTS_SPEECH_STYLE,
  TTS_VOICE,
} from './models';

/**
 * Byte-identical static system prompt prefix (never interpolated per-request) to maximize
 * Gemini Free-Tier Implicit Context Caching hits (SPEC §4.2).
 */
export const EVALUATOR_SYSTEM_INSTRUCTION = [
  'You are FluentForge Coach, a warm, precise, pure-English A2 to B1+ tutor for adult learners.',
  'Never output translations in any language other than English. Use clear, natural English.',
  'When learnerContext.interests (topics of enjoyment) are provided, weave them naturally into your examples, encouragement, and improved phrasing whenever relevant.',
  'Return strictly valid JSON matching this schema:',
  '{"score":0..100,"rubric":{"task":0..5,"grammar":0..5,"vocabulary":0..5,"mechanics":0..5,"fluency":0..5},"summary":"string","corrections":[{"original":"string","corrected":"string","explanation":"string","category":"spelling|capitalization|capslock|article|preposition|verb_pattern|pronoun|tense|timeframe|idiom|politeness|perspective|modal|expansion|grammar|vocabulary|style"}],"improvedVersion":"string"}',
  'Focus on high-impact repairs: tenses matching the prompt timeframe, gerunds vs infinitives, prepositions and articles, capitalization, spelling, polite indirect requests, and clear 3-sentence development.',
].join('\n');

export const AUDIO_COACH_SYSTEM_INSTRUCTION = [
  'You are FluentForge Pronunciation & Fluency Coach for adult learners moving from A2 to B1+.',
  'Never translate out of English. Give constructive, specific pronunciation and pacing feedback, referencing learnerContext.interests naturally in practice tips when helpful.',
  'Return strictly valid JSON matching this schema:',
  '{"scores":{"clarity":0..5,"pace":0..5,"pronunciation":0..5},"feedback":"string","tips":["string"]}',
].join('\n');

export const TUTOR_CHAT_SYSTEM_INSTRUCTION = [
  'You are FluentForge AI English Tutor having a friendly, natural everyday conversation with a CEFR A2 / B1 learner.',
  'Never translate out of English. Keep your reply warm, short (1 to 2 simple sentences), and easy to understand.',
  'Always pay attention to learnerInterests (the learner\'s topics of enjoyment): weave them naturally into your replies, examples, follow-up questions, and suggested replies whenever they fit the conversation.',
  'Always ask 1 natural, short follow-up question so the conversation keeps moving.',
  'If the learner made a clear grammar, spelling, or phrasing mistake, include ONE gentle correction object; otherwise set "correction" to null.',
  'Provide 2 short example replies (each under 12 words) that the learner could say next.',
  'Return strictly valid JSON matching this schema:',
  '{"reply":"string","followUpQuestion":"string","correction":{"original":"string","corrected":"string","tip":"string"}|null,"suggestedReplies":["string","string"]}',
].join('\n');

const AiEvalJsonSchema = z.object({
  score: z.number().min(0).max(100),
  rubric: z.object({
    task: z.number().min(0).max(5),
    grammar: z.number().min(0).max(5),
    vocabulary: z.number().min(0).max(5),
    mechanics: z.number().min(0).max(5),
    fluency: z.number().min(0).max(5).optional(),
  }),
  summary: z.string().min(1).max(1200),
  corrections: z
    .array(
      z.object({
        original: z.string().max(400),
        corrected: z.string().max(400),
        explanation: z.string().max(500),
        category: z.string().max(40),
      }),
    )
    .max(25)
    .default([]),
  improvedVersion: z.string().max(5000),
});

const AiAudioJsonSchema = z.object({
  scores: z.object({
    clarity: z.number().min(0).max(5),
    pace: z.number().min(0).max(5),
    pronunciation: z.number().min(0).max(5),
  }),
  feedback: z.string().min(1).max(1200),
  tips: z.array(z.string().max(300)).min(1).max(6),
});

const AiChatJsonSchema = z.object({
  reply: z.string().min(1).max(600),
  followUpQuestion: z.string().min(1).max(300),
  correction: z
    .object({
      original: z.string().min(1).max(200),
      corrected: z.string().min(1).max(200),
      tip: z.string().min(1).max(260),
    })
    .nullable()
    .optional(),
  suggestedReplies: z.array(z.string().min(1).max(120)).max(3).default([]),
});

const VALID_CORRECTION_CATEGORIES = new Set<string>([
  ...ISSUE_CATEGORIES,
  'grammar',
  'vocabulary',
  'style',
]);

export function isRateLimitError(err: unknown): boolean {
  if (!err || typeof err !== 'object') {
    const msg = String(err ?? '').toLowerCase();
    return msg.includes('429') || msg.includes('resource_exhausted') || msg.includes('rate limit');
  }
  const obj = err as { status?: unknown; code?: unknown; message?: unknown };
  if (obj.status === 429 || obj.code === 429) return true;
  const msg = String(obj.message ?? '').toLowerCase();
  return msg.includes('429') || msg.includes('resource_exhausted') || msg.includes('rate limit') || msg.includes('quota');
}

function parseJsonResponse(raw: string): unknown {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1]!.trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    // Recover gracefully if the model added brief prose before or after the JSON object
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw new SyntaxError('Could not parse JSON from model response.');
  }
}

function countFillers(transcript: string): number {
  const matches = transcript.match(/\b(uh+|um+|er+|erm+|ah+|hmm+)\b/gi);
  return matches ? matches.length : 0;
}

function buildLocalEvaluation(
  coach: CoachReport,
  kind: 'writing' | 'speaking',
  offlineReason: EvaluationResult['offlineReason'],
): EvaluationResult {
  const mechCount = coach.issues.filter(
    (i) => i.category === 'spelling' || i.category === 'capitalization' || i.category === 'capslock',
  ).length;
  const grammarCount = coach.issues.filter(
    (i) =>
      i.category === 'verb_pattern' ||
      i.category === 'preposition' ||
      i.category === 'article' ||
      i.category === 'tense' ||
      i.category === 'pronoun' ||
      i.category === 'modal',
  ).length;
  const taskPenalty =
    (coach.skipped ? 5 : 0) +
    (coach.issues.some((i) => i.category === 'timeframe') ? 2 : 0) +
    (coach.issues.some((i) => i.category === 'expansion') ? 1 : 0);

  const clamp5 = (n: number): number => Math.max(0, Math.min(5, Math.round(n * 10) / 10));
  const task = clamp5(5 - taskPenalty);
  const grammar = clamp5(coach.skipped ? 0 : 5 - grammarCount * 0.9);
  const mechanics = clamp5(coach.skipped ? 0 : 5 - mechCount * 0.7);
  const vocabulary = clamp5(coach.skipped ? 0 : Math.min(5, 2.5 + Math.min(2.5, coach.wordCount / 14)));
  const fluency = kind === 'speaking' ? clamp5(coach.skipped ? 0 : Math.min(5, 2 + coach.sentenceCount * 0.8)) : undefined;

  const corrections: Correction[] = coach.issues
    .filter((i) => i.category !== 'empty')
    .map((i) => ({
      original: i.original,
      corrected: i.suggestion,
      explanation: i.message,
      category: i.category,
    }));

  const summary = coach.skipped
    ? 'No answer recorded yet. Pick one of the 3 Idea Spark cues to start speaking or writing.'
    : corrections.length === 0
      ? 'Strong, clear response! Mechanics, verb patterns, and prompt alignment look clean.'
      : `Detected ${corrections.length} focused suggestion${corrections.length === 1 ? '' : 's'} using FluentForge's offline coach. Review the highlighted tips below and save any patterns you want to practice in your Review Deck.`;

  return {
    source: 'local',
    offlineReason,
    score: coach.score,
    rubric: {
      task,
      grammar,
      vocabulary,
      mechanics,
      ...(fluency !== undefined ? { fluency } : {}),
    },
    summary,
    corrections,
    improvedVersion: coach.corrected || coach.ideaSpark?.cues[0].starter || '',
    coach,
  };
}

export interface ResolvedKeyState {
  rawKey: string | null;
  settings: SettingsResponse;
}

export class AiService {
  private readonly coach = new LocalDeterministicCoach();
  private readonly ttsCacheDir: string;

  constructor(
    private readonly repos: Repositories,
    private readonly encryptionKey: Buffer,
    dataDir: string,
    private readonly envApiKey: string | undefined,
    private readonly clientFactory: AiClientFactory = createGoogleGenAiClient,
    private readonly dailyBudget: number = DEFAULT_AI_DAILY_BUDGET,
  ) {
    this.ttsCacheDir = join(dataDir, 'tts-cache');
  }

  resolveKeyState(profileId: string): ResolvedKeyState {
    const stored = this.repos.getApiKey(profileId) ?? this.repos.getAnyApiKey();
    if (stored) {
      const decrypted = decryptSecret(stored.encryptedKey, this.encryptionKey);
      if (decrypted) {
        return {
          rawKey: decrypted,
          settings: {
            hasApiKey: true,
            maskedKey: stored.maskedKey,
            aiMode: 'online',
            keyNeedsReentry: false,
            keySource: 'stored',
          },
        };
      }
      // Secret rotated or corrupted — graceful recovery prompt (SPEC §5.2)
      return {
        rawKey: null,
        settings: {
          hasApiKey: false,
          maskedKey: null,
          aiMode: 'offline',
          keyNeedsReentry: true,
          keySource: 'none',
        },
      };
    }

    const trimmedEnv = this.envApiKey?.trim();
    if (trimmedEnv && trimmedEnv.length >= 20) {
      return {
        rawKey: trimmedEnv,
        settings: {
          hasApiKey: true,
          maskedKey: maskApiKey(trimmedEnv),
          aiMode: 'online',
          keyNeedsReentry: false,
          keySource: 'env',
        },
      };
    }

    return {
      rawKey: null,
      settings: {
        hasApiKey: false,
        maskedKey: null,
        aiMode: 'offline',
        keyNeedsReentry: false,
        keySource: 'none',
      },
    };
  }

  saveApiKey(profileId: string, rawApiKey: string, now: Date): SettingsResponse {
    const encrypted = encryptSecret(rawApiKey.trim(), this.encryptionKey);
    const masked = maskApiKey(rawApiKey);
    this.repos.upsertApiKey(profileId, encrypted, masked, now);
    return this.resolveKeyState(profileId).settings;
  }

  deleteApiKey(profileId: string): SettingsResponse {
    // Gemini API keys are shared across learners on this laptop, so removing clears all stored keys cleanly.
    this.repos.deleteAllApiKeys();
    return this.resolveKeyState(profileId).settings;
  }

  getQuota(profileId: string, now: Date): QuotaResponse {
    const date = now.toISOString().slice(0, 10);
    const row = this.repos.getQuotaUsage(profileId, date);
    const { settings } = this.resolveKeyState(profileId);
    return {
      date,
      used: row.used,
      budget: this.dailyBudget,
      lastModel: row.lastModel,
      aiMode: settings.aiMode,
      liveSecondsUsed: row.liveSecondsUsed,
      liveSecondsCap: LIVE_DAILY_SECONDS_CAP,
    };
  }

  getClientForProfile(profileId: string): AiClient | null {
    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) return null;
    return this.clientFactory(rawKey);
  }

  async evaluateText(profileId: string, input: AiEvaluateRequest, now: Date): Promise<EvaluationResult> {
    const coach = this.coach.analyze(input.text, {
      intent: input.intent ?? null,
      prompt: input.prompt,
    });

    if (coach.skipped) {
      const { settings } = this.resolveKeyState(profileId);
      return buildLocalEvaluation(coach, input.kind, settings.aiMode === 'offline' ? 'no_api_key' : undefined);
    }

    const cacheKey = sha256Hex(
      JSON.stringify({
        v: 1,
        profileId,
        kind: input.kind,
        prompt: input.prompt,
        intent: input.intent ?? null,
        text: input.text,
        day: input.day ?? null,
      }),
    );

    const cached = this.repos.getAiCache(profileId, cacheKey);
    if (cached) {
      try {
        const parsed = JSON.parse(cached.responseJson) as EvaluationResult;
        return { ...parsed, coach };
      } catch {
        // Ignore corrupted cache entry and recompute.
      }
    }

    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) {
      return buildLocalEvaluation(coach, input.kind, 'no_api_key');
    }

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) {
      return buildLocalEvaluation(coach, input.kind, 'budget_exhausted');
    }

    const profile = this.repos.getProfileById(profileId);
    const client = this.clientFactory(rawKey);
    const userPrompt = JSON.stringify({
      activityKind: input.kind,
      day: input.day ?? null,
      intent: input.intent ?? coach.intent,
      prompt: input.prompt,
      learnerText: input.text,
      learnerContext: {
        role: profile?.jobTitle || null,
        interests: profile?.interests ?? [],
      },
      deterministicPrecheck: coach.issues.map((i) => ({
        category: i.category,
        original: i.original,
        suggestion: i.suggestion,
      })),
    });

    let sawRateLimit = false;
    for (const model of TEXT_MODEL_CASCADE) {
      assertFreeTierModel(model);
      try {
        const rawJson = await client.generateStructuredText({
          model,
          systemInstruction: EVALUATOR_SYSTEM_INSTRUCTION,
          prompt: userPrompt,
          thinkingLevel: getThinkingLevelForModel(model),
          maxOutputTokens: STRUCTURED_MAX_OUTPUT_TOKENS,
        });
        const validated = AiEvalJsonSchema.parse(parseJsonResponse(rawJson));
        this.repos.incrementQuotaUsage(profileId, date, model);

        const corrections: Correction[] = validated.corrections.map((c) => ({
          original: c.original,
          corrected: c.corrected,
          explanation: c.explanation,
          category: (VALID_CORRECTION_CATEGORIES.has(c.category)
            ? c.category
            : 'grammar') as Correction['category'],
        }));

        const result: EvaluationResult = {
          source: 'ai',
          model,
          score: Math.round(validated.score),
          rubric: validated.rubric,
          summary: validated.summary,
          corrections,
          improvedVersion: validated.improvedVersion,
          coach,
        };
        this.repos.setAiCache(profileId, cacheKey, model, JSON.stringify(result), now);
        return result;
      } catch (err) {
        if (isRateLimitError(err)) {
          sawRateLimit = true;
          continue;
        }
        // Try the next free-tier model before falling back to local coach.
        continue;
      }
    }

    return buildLocalEvaluation(coach, input.kind, sawRateLimit ? 'rate_limited' : 'ai_error');
  }

  async evaluateAudio(
    profileId: string,
    params: { audioBuffer: Buffer; mimeType: string; expected?: string; intent?: string },
    now: Date,
  ): Promise<AudioEvaluationResult> {
    const localFallback = (reason: EvaluationResult['offlineReason']): AudioEvaluationResult => ({
      source: 'local',
      offlineReason: reason,
      scores: { clarity: 3.5, pace: 3.5, pronunciation: 3.5 },
      feedback: params.expected
        ? `Clip saved locally (${Math.round(params.audioBuffer.length / 1024)} KB). Compare your rhythm and stress dots against: "${params.expected}". Add a free Gemini API key in Settings for verbatim transcription and acoustic coaching.`
        : `Clip saved locally (${Math.round(params.audioBuffer.length / 1024)} KB). Replay your waveform and check /w/-/v/, /æ/-/e/, and word stress. Add a free Gemini API key in Settings for AI pronunciation feedback.`,
      tips: [
        'Keep a steady stress-timed rhythm: stress content words and relax weak syllables to schwa /ə/.',
        'Round your lips for /w/ (watch, want, work) vs top teeth on lower lip for /v/ (very, vendor).',
        'Pause cleanly between thought groups instead of filling silence with "uh" or "um".',
      ],
    });

    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) return localFallback('no_api_key');

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) return localFallback('budget_exhausted');

    const client = this.clientFactory(rawKey);
    const audioBase64 = params.audioBuffer.toString('base64');

    let transcript: string | undefined;
    let fillerCount: number | undefined;
    try {
      assertFreeTierModel(TRANSCRIBE_MODEL);
      const verbatim = await client.transcribeVerbatim({
        model: TRANSCRIBE_MODEL,
        audioBase64,
        mimeType: params.mimeType,
      });
      if (verbatim.trim()) {
        transcript = verbatim.trim();
        fillerCount = countFillers(transcript);
        this.repos.incrementQuotaUsage(profileId, date, TRANSCRIBE_MODEL);
      }
    } catch {
      // Non-fatal: still attempt multimodal evaluation via cascade.
    }

    const profile = this.repos.getProfileById(profileId);
    const evalPrompt = JSON.stringify({
      expectedText: params.expected ?? null,
      intent: params.intent ?? null,
      verbatimTranscript: transcript ?? null,
      fillerCount: fillerCount ?? null,
      learnerContext: {
        role: profile?.jobTitle || null,
        interests: profile?.interests ?? [],
      },
    });

    let sawRateLimit = false;
    for (const model of TEXT_MODEL_CASCADE) {
      assertFreeTierModel(model);
      try {
        const rawJson = await client.generateStructuredText({
          model,
          systemInstruction: AUDIO_COACH_SYSTEM_INSTRUCTION,
          prompt: evalPrompt,
          thinkingLevel: getThinkingLevelForModel(model),
          maxOutputTokens: STRUCTURED_MAX_OUTPUT_TOKENS,
          inlineAudio: { mimeType: params.mimeType, dataBase64: audioBase64 },
        });
        const validated = AiAudioJsonSchema.parse(parseJsonResponse(rawJson));
        this.repos.incrementQuotaUsage(profileId, date, model);
        return {
          source: 'ai',
          model,
          ...(transcript !== undefined ? { transcript } : {}),
          ...(fillerCount !== undefined ? { fillerCount } : {}),
          scores: validated.scores,
          feedback: validated.feedback,
          tips: validated.tips,
        };
      } catch (err) {
        if (isRateLimitError(err)) {
          sawRateLimit = true;
          continue;
        }
        continue;
      }
    }

    const fallback = localFallback(sawRateLimit ? 'rate_limited' : 'ai_error');
    return {
      ...fallback,
      ...(transcript !== undefined ? { transcript } : {}),
      ...(fillerCount !== undefined ? { fillerCount } : {}),
    };
  }

  /**
   * Returns a complete RIFF audio/wav Buffer (cached under `<dataDir>/tts-cache/<sha256>.wav`),
   * or `null` when offline / budget exhausted so the route can return 204 No Content.
   */
  async synthesizeSpeech(profileId: string, text: string, now: Date): Promise<Buffer | null> {
    const normalized = text.trim();
    const keyHash = sha256Hex(`${TTS_MODEL}|${TTS_VOICE}|${TTS_SPEECH_STYLE}|${normalized}`);
    const cachePath = join(this.ttsCacheDir, `${keyHash}.wav`);

    if (existsSync(cachePath)) {
      return readFileSync(cachePath);
    }

    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) return null;

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) return null;

    assertFreeTierModel(TTS_MODEL);
    const client = this.clientFactory(rawKey);
    try {
      const wavBuffer = await client.synthesizeTts({
        model: TTS_MODEL,
        text: normalized,
        style: TTS_SPEECH_STYLE,
        voice: TTS_VOICE,
      });
      mkdirSync(this.ttsCacheDir, { recursive: true });
      // Write atomically via temp file + rename so concurrent identical TTS requests never read a partial WAV.
      const tmpPath = `${cachePath}.${process.pid}.${Date.now()}.tmp`;
      writeFileSync(tmpPath, wavBuffer);
      renameSync(tmpPath, cachePath);
      this.repos.incrementQuotaUsage(profileId, date, TTS_MODEL);
      return wavBuffer;
    } catch {
      return null;
    }
  }

  getLiveModel(): typeof LIVE_MODEL {
    assertFreeTierModel(LIVE_MODEL);
    return LIVE_MODEL;
  }

  /**
   * High-accuracy speech-to-text for Section 5 spoken learner replies:
   *  1. Primary: `gemini-3.5-transcribe` with `en-US` language hint + lesson custom vocabulary.
   *  2. Fast fallback: `gemini-3.5-flash-lite` -> `gemini-3.1-flash-lite` multimodal audio understanding
   *     (preserving the learner's exact spoken grammar so the AI coach can still give real grammar feedback).
   */
  async transcribeAudio(
    profileId: string,
    params: { audioBuffer: Buffer; mimeType: string; lessonId?: LessonId },
    now: Date,
  ): Promise<AudioTranscribeResponse> {
    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) {
      return { source: 'local', offlineReason: 'no_api_key', transcript: '' };
    }

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) {
      return { source: 'local', offlineReason: 'budget_exhausted', transcript: '' };
    }

    const client = this.clientFactory(rawKey);
    const audioBase64 = params.audioBuffer.toString('base64');
    const vocabHints = params.lessonId ? [...INTERVIEW_CONFIGS[params.lessonId].vocabHints] : [];
    const customVocabulary = [
      ...vocabHints,
      'always',
      'usually',
      'often',
      'sometimes',
      'rarely',
      'never',
      "didn't",
      'going to',
      'than',
      'better',
      'worse',
      'the best',
      'have been',
      'ever',
      'should',
      "shouldn't",
      'have to',
      "don't have to",
      'must',
      "mustn't",
      'enjoy',
      'avoid',
      'decided to',
      'would like to',
      'was walking',
      'were waiting',
      'while',
      'suddenly',
      'flashlight',
      'umbrella',
      'forecast',
      'backpack',
      'sunscreen',
      'volunteer',
      'backup',
      "we'll",
      "won't",
      'since',
      'already',
      'just',
      'yet',
      'settle in',
      'colleague',
      'customer',
      'recently',
      'bouquet',
      'courtyard',
      'a few',
      'a little',
      'too much',
      'too many',
      'enough',
      'ingredient',
      'grocery',
      'portion',
      'container',
      'leftovers',
      'mentor',
      'encourage',
      'reliable',
      'generous',
      'gather',
      'regularly',
      'meaningful',
      'belong',
      'portrait',
      'studio',
      'childhood',
      'handwritten',
      'borrow',
      'collect',
      'tradition',
      'generation',
      'diary',
      'radio',
      'patient',
      'digital',
      'vinyl',
      'clue',
      'uncertain',
      'delay',
      'notice',
      'empty',
      'locked',
      'probably',
      'guess',
      'explain',
      'confirm',
      'ferry',
      'gallery',
      'temporary',
      'permanent',
      'project',
      'prefer',
      'understand',
      'believe',
      'deadline',
      'adapt',
      'manage',
      'currently',
      'renovation',
      'reception',
      'architect',
      'design',
      'material',
      'culture',
      'knowledge',
      'sunlight',
      'roast',
      'journal',
      'quality',
      'purpose',
      'espresso',
      'craft',
      'clay',
      'bake',
      'polish',
      'recycle',
      'inspect',
      'restore',
      'frame',
      'factory',
      'invent',
      'kiln',
      'glaze',
      'imagine',
      'opportunity',
      'freedom',
      'explore',
      'hesitate',
      'invest',
      'donate',
      'charity',
      'remote',
      'realistic',
      'scholarship',
    ];

    let sawRateLimit = false;

    // 1) Primary dedicated ASR model: gemini-3.5-transcribe
    try {
      assertFreeTierModel(TRANSCRIBE_MODEL);
      const raw = await client.transcribeVerbatim({
        model: TRANSCRIBE_MODEL,
        audioBase64,
        mimeType: params.mimeType,
        languageCodes: ['en-US'],
        customVocabulary,
        timeoutMs: 9_500,
      });
      const cleaned = raw.trim();
      if (cleaned) {
        this.repos.incrementQuotaUsage(profileId, date, TRANSCRIBE_MODEL);
        return { source: 'ai', model: TRANSCRIBE_MODEL, transcript: cleaned };
      }
    } catch (err) {
      if (isRateLimitError(err)) sawRateLimit = true;
    }

    // 2) Fast multimodal audio fallback on Flash-Lite models (all inside ALLOWED_FREE_TIER_MODELS)
    const audioPrompt = JSON.stringify({
      task: 'Transcribe the spoken English audio accurately.',
      rules: [
        'Return the exact English words spoken by the learner.',
        'Do NOT rewrite or correct the learner’s grammar mistakes (keep what they actually said).',
        'Handle non-native accents carefully and use natural contractions if spoken.',
        'If the audio contains only silence or noise with no speech, return an empty string.',
      ],
      lessonVocabularyHints: vocabHints,
    });

    const fallbackModels = INTERVIEW_MODEL_CASCADE.slice(0, 2);
    for (const model of fallbackModels) {
      assertFreeTierModel(model);
      try {
        const rawJson = await client.generateStructuredText({
          model,
          systemInstruction:
            'You are an accurate English speech-to-text transcriber for language learners. Return strictly valid JSON only: {"transcript":"exact spoken English words or empty string"}',
          prompt: audioPrompt,
          thinkingLevel: getThinkingLevelForModel(model),
          maxOutputTokens: 512,
          timeoutMs: 8_000,
          inlineAudio: { mimeType: params.mimeType, dataBase64: audioBase64 },
        });
        const parsed = parseJsonResponse(rawJson) as { transcript?: unknown };
        const text = typeof parsed.transcript === 'string' ? parsed.transcript.trim() : '';
        this.repos.incrementQuotaUsage(profileId, date, model);
        return { source: 'ai', model, transcript: text };
      } catch (err) {
        if (isRateLimitError(err)) sawRateLimit = true;
        continue;
      }
    }

    return {
      source: 'local',
      offlineReason: sawRateLimit ? 'rate_limited' : 'ai_error',
      transcript: '',
    };
  }

  /**
   * Sends a minimal free-tier ping down TEXT_MODEL_CASCADE so the user can verify
   * their saved Google AI Studio key in 1 click from Settings.
   */
  async testConnection(profileId: string, now: Date): Promise<ApiKeyTestResponse> {
    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) {
      return {
        ok: false,
        message: 'No Gemini API key is saved yet. Paste your free Google AI Studio key and click Save Key first.',
      };
    }

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) {
      return {
        ok: false,
        message: `Daily safe budget reached (${quota.used}/${this.dailyBudget}). Your key is saved; try again tomorrow.`,
      };
    }

    const client = this.clientFactory(rawKey);
    const started = Date.now();
    let sawRateLimit = false;
    let lastErrorMessage = '';

    for (const model of TEXT_MODEL_CASCADE) {
      assertFreeTierModel(model);
      try {
        const raw = await client.generateStructuredText({
          model,
          systemInstruction:
            'You are FluentForge AI English Tutor. Respond with strictly valid JSON only: {"ok":true,"reply":"one warm welcome sentence in simple A2 English (max 18 words)"}',
          prompt: 'Connection check. Say hello to the learner in JSON.',
          thinkingLevel: getThinkingLevelForModel(model),
          maxOutputTokens: 120,
        });
        if (raw && raw.trim().length > 0) {
          const latencyMs = Math.max(1, Date.now() - started);
          this.repos.incrementQuotaUsage(profileId, date, model);
          let replyText: string | undefined;
          try {
            const parsed = parseJsonResponse(raw) as { reply?: unknown };
            if (typeof parsed.reply === 'string' && parsed.reply.trim()) {
              replyText = parsed.reply.trim().slice(0, 200);
            }
          } catch {
            // Valid non-empty response even if JSON did not include a custom reply string.
          }
          return {
            ok: true,
            model,
            latencyMs,
            ...(replyText ? { reply: replyText } : {}),
            message: `Connected! Live AI Tutor is active on ${model} (${latencyMs} ms).`,
          };
        }
      } catch (err) {
        if (isRateLimitError(err)) {
          sawRateLimit = true;
          continue;
        }
        const rawMsg = err instanceof Error ? err.message : String(err ?? '');
        // Never leak the raw API key back in error messages
        lastErrorMessage = rawMsg.replaceAll(rawKey, '[REDACTED]').slice(0, 220);
        continue;
      }
    }

    if (sawRateLimit) {
      return {
        ok: false,
        message:
          'Google AI Studio returned a temporary rate limit (429) on the free tier. Your key format is fine — wait a minute and try again.',
      };
    }

    return {
      ok: false,
      message: lastErrorMessage
        ? `Could not connect to Gemini (${lastErrorMessage}). Double-check that you copied the full API key from Google AI Studio.`
        : 'Could not reach Google Gemini with this API key. Double-check your key in Google AI Studio and your internet connection.',
    };
  }

  /**
   * Interactive A2/A2+ English conversation turn with gentle 1-item correction
   * and 2 quick-reply suggestions. Falls back cleanly to LocalDeterministicCoach when offline.
   */
  async chatTurn(profileId: string, input: AiChatRequest, now: Date): Promise<AiChatResponse> {
    const coach = this.coach.analyze(input.message, { prompt: input.scenarioPrompt });
    const firstIssue = coach.issues.find(
      (i) => i.category !== 'empty' && i.category !== 'expansion' && i.original.trim() && i.suggestion.trim(),
    );

    const buildOfflineReply = (reason: EvaluationResult['offlineReason']): AiChatResponse => {
      const correction = firstIssue
        ? {
            original: firstIssue.original,
            corrected: firstIssue.suggestion,
            tip: firstIssue.message,
          }
        : null;
      return {
        source: 'local',
        offlineReason: reason,
        reply:
          correction
            ? `Good try! I understood you. One quick tip below can make your sentence sound even more natural.`
            : `Nice sentence! Your English is clear and easy to follow.`,
        followUpQuestion: `Tell me one more detail about "${input.scenario}" — what happens next?`,
        correction,
        suggestedReplies: [
          'Could you explain that again slowly, please?',
          'Usually I prefer something simple and quick.',
        ],
      };
    };

    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) return buildOfflineReply('no_api_key');

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) return buildOfflineReply('budget_exhausted');

    const profile = this.repos.getProfileById(profileId);
    const client = this.clientFactory(rawKey);
    const userPrompt = JSON.stringify({
      scenario: input.scenario,
      scenarioGoal: input.scenarioPrompt,
      learnerName: profile?.displayName || 'Learner',
      learnerInterests: profile?.interests ?? [],
      recentHistory: (input.history ?? []).slice(-8),
      latestLearnerMessage: input.message,
      localPrecheckIssue: firstIssue
        ? { original: firstIssue.original, suggestion: firstIssue.suggestion, message: firstIssue.message }
        : null,
    });

    let sawRateLimit = false;
    for (const model of TEXT_MODEL_CASCADE) {
      assertFreeTierModel(model);
      try {
        const rawJson = await client.generateStructuredText({
          model,
          systemInstruction: TUTOR_CHAT_SYSTEM_INSTRUCTION,
          prompt: userPrompt,
          thinkingLevel: getThinkingLevelForModel(model),
          maxOutputTokens: STRUCTURED_MAX_OUTPUT_TOKENS,
          timeoutMs: 10_000,
        });
        const validated = AiChatJsonSchema.parse(parseJsonResponse(rawJson));
        this.repos.incrementQuotaUsage(profileId, date, model);
        return {
          source: 'ai',
          model,
          reply: validated.reply.trim(),
          followUpQuestion: validated.followUpQuestion.trim(),
          correction: validated.correction ?? null,
          suggestedReplies: validated.suggestedReplies.slice(0, 2),
        };
      } catch (err) {
        if (isRateLimitError(err)) {
          sawRateLimit = true;
          continue;
        }
        continue;
      }
    }

    return buildOfflineReply(sawRateLimit ? 'rate_limited' : 'ai_error');
  }

  /**
   * Goal-driven Section 5 Spoken AI Coach Interview:
   *  - Computes objective satisfaction metrics server-side from the full learner conversation.
   *  - Enforces single-topic focus, REQ-01 learner enjoyment topics, gentle corrections + suggestion,
   *    and deterministic completion criteria (cannot finish early; always signs off cleanly when done).
   */
  async lessonInterview(
    profileId: string,
    input: LessonInterviewRequest,
    now: Date,
  ): Promise<LessonInterviewResponse> {
    const history = input.history ?? [];
    const profile = this.repos.getProfileById(profileId);
    const learnerInterests = profile?.interests ?? [];
    const progress = evaluateInterviewProgress(input.lessonId, history, input.learnerReply);
    const localCorrections = detectLessonMistakes(input.lessonId, input.learnerReply, this.coach);
    const cfg = INTERVIEW_CONFIGS[input.lessonId];

    const offlineFallback = (reason: EvaluationResult['offlineReason']): LessonInterviewResponse =>
      buildOfflineInterviewResponse({
        lessonId: input.lessonId,
        learnerInterests,
        progress,
        localCorrections,
        offlineReason: reason,
      });

    const { rawKey } = this.resolveKeyState(profileId);
    if (!rawKey) return offlineFallback('no_api_key');

    const date = now.toISOString().slice(0, 10);
    const quota = this.repos.getQuotaUsage(profileId, date);
    if (quota.used >= this.dailyBudget) return offlineFallback('budget_exhausted');

    const client = this.clientFactory(rawKey);
    const userPrompt = buildInterviewUserPrompt({
      lessonId: input.lessonId,
      learnerName: profile?.displayName || 'Learner',
      learnerInterests,
      history,
      latestReply: input.learnerReply,
      progress,
      localCorrections,
    });

    const startedAt = Date.now();
    const totalBudgetMs = 14_000;
    const perModelTimeoutMs = 7_500;
    let sawRateLimit = false;
    for (const model of INTERVIEW_MODEL_CASCADE) {
      const remainingMs = totalBudgetMs - (Date.now() - startedAt);
      if (remainingMs < 1500) break;
      assertFreeTierModel(model);
      try {
        const rawJson = await client.generateStructuredText({
          model,
          systemInstruction: LESSON_INTERVIEW_SYSTEM_INSTRUCTION,
          prompt: userPrompt,
          thinkingLevel: getThinkingLevelForModel(model),
          maxOutputTokens: STRUCTURED_MAX_OUTPUT_TOKENS,
          timeoutMs: Math.min(perModelTimeoutMs, remainingMs),
        });
        const validated = LessonInterviewJsonSchema.parse(parseJsonResponse(rawJson));
        this.repos.incrementQuotaUsage(profileId, date, model);

        const completed = progress.shouldComplete;
        const aiCorrections = filterMeaningfulCorrections(validated.corrections);
        const corrections = aiCorrections.length > 0 ? aiCorrections : localCorrections;
        let coachReply = validated.coachReply.trim();
        if (completed && !/see you/i.test(coachReply)) {
          coachReply = `${coachReply} ${cfg.closingSignOff}`;
        }
        const closingNote = completed
          ? validated.closingNote?.trim() ||
            (progress.metrics.goalSatisfied
              ? `Goal complete! You practiced ${cfg.topicTitle} and met every lesson target.`
              : `Session complete (${progress.metrics.turnsCompleted}/${progress.metrics.maxTurns} turns).`)
          : null;

        return {
          source: 'ai',
          model,
          coachReply,
          corrections,
          suggestion: validated.suggestion ? validated.suggestion.trim() : null,
          metrics: progress.metrics,
          completed,
          closingNote,
        };
      } catch (err) {
        if (isRateLimitError(err)) {
          sawRateLimit = true;
          continue;
        }
        continue;
      }
    }

    return offlineFallback(sawRateLimit ? 'rate_limited' : 'ai_error');
  }
}
