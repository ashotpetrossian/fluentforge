import type { FastifyInstance } from 'fastify';
import {
  AiChatRequestSchema,
  AiEvaluateSchema,
  ApiKeySchema,
  CoachAnalyzeSchema,
  LESSON_IDS,
  LessonInterviewRequestSchema,
  LocalDeterministicCoach,
  TtsRequestSchema,
  type LessonId,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';
import { detectAudioFormat, MAX_AUDIO_BYTES, saveValidatedAudioUpload, type SavedAudioUpload } from '../security/uploads';

export function registerAiRoutes(app: FastifyInstance, ctx: AppContext): void {
  const coach = new LocalDeterministicCoach();

  app.post('/api/coach/analyze', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = CoachAnalyzeSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid coach analyze payload.', code: 'VALIDATION_ERROR' });
    }
    const report = coach.analyze(parsed.data.text, {
      intent: parsed.data.intent ?? null,
      prompt: parsed.data.prompt,
    });
    return reply.send(report);
  });

  app.post('/api/ai/evaluate', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = AiEvaluateSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid AI evaluation payload.', code: 'VALIDATION_ERROR' });
    }
    const result = await ctx.ai.evaluateText(session.profileId, parsed.data, ctx.now());
    return reply.send(result);
  });

  app.post('/api/ai/chat', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = AiChatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid AI chat payload.', code: 'VALIDATION_ERROR' });
    }
    const result = await ctx.ai.chatTurn(session.profileId, parsed.data, ctx.now());
    return reply.send(result);
  });

  app.post('/api/ai/lesson-interview', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = LessonInterviewRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid lesson interview payload.', code: 'VALIDATION_ERROR' });
    }
    const result = await ctx.ai.lessonInterview(session.profileId, parsed.data, ctx.now());
    return reply.send(result);
  });

  // Encapsulated scope for raw binary audio uploads (max 4 MB, magic-byte verified)
  app.register(async (audioScope) => {
    audioScope.addContentTypeParser('*', { parseAs: 'buffer' }, (_req, body, done) => {
      done(null, body);
    });

    audioScope.post<{ Querystring: { expected?: string; intent?: string } }>(
      '/api/audio/evaluate',
      { bodyLimit: MAX_AUDIO_BYTES },
      async (req, reply) => {
        const session = requireAuth(ctx, req, reply);
        if (!session) return;

        const rawBody = req.body;
        const buffer = Buffer.isBuffer(rawBody) ? rawBody : Buffer.alloc(0);
        if (buffer.length === 0) {
          return reply.code(400).send({ error: 'Empty audio payload.', code: 'EMPTY_AUDIO' });
        }
        if (buffer.length > MAX_AUDIO_BYTES) {
          return reply.code(413).send({ error: 'Audio exceeds 4 MB limit.', code: 'PAYLOAD_TOO_LARGE' });
        }

        let saved: SavedAudioUpload;
        try {
          saved = saveValidatedAudioUpload(ctx.uploadDir, buffer);
        } catch (err) {
          return reply.code(400).send({
            error: (err as Error).message,
            code: 'INVALID_AUDIO_FORMAT',
          });
        }

        const expected = typeof req.query.expected === 'string' ? req.query.expected.slice(0, 400) : undefined;
        const intent = typeof req.query.intent === 'string' ? req.query.intent.slice(0, 60) : undefined;

        const result = await ctx.ai.evaluateAudio(
          session.profileId,
          {
            audioBuffer: buffer,
            mimeType: saved.format.mimeType,
            expected,
            intent,
          },
          ctx.now(),
        );
        return reply.send(result);
      },
    );

    audioScope.post<{ Querystring: { lessonId?: string } }>(
      '/api/audio/transcribe',
      { bodyLimit: MAX_AUDIO_BYTES },
      async (req, reply) => {
        const session = requireAuth(ctx, req, reply);
        if (!session) return;

        const rawBody = req.body;
        const buffer = Buffer.isBuffer(rawBody) ? rawBody : Buffer.alloc(0);
        if (buffer.length === 0) {
          return reply.code(400).send({ error: 'Empty audio payload.', code: 'EMPTY_AUDIO' });
        }
        if (buffer.length > MAX_AUDIO_BYTES) {
          return reply.code(413).send({ error: 'Audio exceeds 4 MB limit.', code: 'PAYLOAD_TOO_LARGE' });
        }

        const format = detectAudioFormat(buffer);
        if (!format) {
          return reply.code(400).send({
            error: 'Unsupported or spoofed audio format. Expected WebM, WAV (RIFF+WAVE), or Ogg.',
            code: 'INVALID_AUDIO_FORMAT',
          });
        }

        const rawLesson = typeof req.query.lessonId === 'string' ? req.query.lessonId : '';
        const lessonId = (LESSON_IDS as readonly string[]).includes(rawLesson) ? (rawLesson as LessonId) : undefined;

        const result = await ctx.ai.transcribeAudio(
          session.profileId,
          { audioBuffer: buffer, mimeType: format.mimeType, lessonId },
          ctx.now(),
        );
        return reply.send(result);
      },
    );
  });

  app.post('/api/tts', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = TtsRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid TTS text.', code: 'VALIDATION_ERROR' });
    }
    const wav = await ctx.ai.synthesizeSpeech(session.profileId, parsed.data.text, ctx.now());
    if (!wav) {
      return reply.code(204).send();
    }
    reply.header('Content-Type', 'audio/wav');
    return reply.code(200).send(wav);
  });

  app.get('/api/settings', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    return reply.send(ctx.ai.resolveKeyState(session.profileId).settings);
  });

  app.post('/api/settings/api-key', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = ApiKeySchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error:
          'Invalid API key format — paste the key value itself (at least 16 characters, no spaces; usually starts with AIza… or AQ.…), not the key name.',
        code: 'INVALID_API_KEY',
      });
    }
    const updated = ctx.ai.saveApiKey(session.profileId, parsed.data.apiKey, ctx.now());
    return reply.send(updated);
  });

  app.post('/api/settings/api-key/delete', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const updated = ctx.ai.deleteApiKey(session.profileId);
    return reply.send(updated);
  });

  app.post('/api/settings/api-key/test', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const result = await ctx.ai.testConnection(session.profileId, ctx.now());
    return reply.send(result);
  });

  app.get('/api/quota', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    return reply.send(ctx.ai.getQuota(session.profileId, ctx.now()));
  });
}
