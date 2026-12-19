import type { FastifyInstance } from 'fastify';
import {
  AttemptSchema,
  computeTrackPlan,
  DIAGNOSTIC_PROMPTS,
  DiagnosticSubmitSchema,
  LocalDeterministicCoach,
  ProgressPositionSchema,
  ProgressStepSchema,
  VaultCaptureSchema,
  VaultDeleteSchema,
  VaultReviewSchema,
  type AttemptResponse,
  type CardSource,
  type DiagnosticResult,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';

function mapAttemptSourceToCardSource(source: string): CardSource {
  switch (source) {
    case 'game':
    case 'writing':
    case 'speaking':
    case 'reading':
    case 'diagnostic':
    case 'studio':
      return source;
    default:
      return 'studio';
  }
}

export function registerLearningRoutes(app: FastifyInstance, ctx: AppContext): void {
  const coach = new LocalDeterministicCoach();
  const promptById = new Map(DIAGNOSTIC_PROMPTS.map((p) => [p.id, p]));

  app.get('/api/progress', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    return reply.send(ctx.progress.getProgress(session.profileId, ctx.now()));
  });

  app.post('/api/progress/step', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = ProgressStepSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid progress step payload.', code: 'VALIDATION_ERROR' });
    }
    const updated = ctx.progress.completeStep(
      session.profileId,
      parsed.data.day,
      parsed.data.step,
      parsed.data.score,
      ctx.now(),
    );
    return reply.send(updated);
  });

  app.post('/api/progress/position', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = ProgressPositionSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid position payload.', code: 'VALIDATION_ERROR' });
    }
    const saved = ctx.progress.savePosition(session.profileId, parsed.data.day, parsed.data.step, ctx.now());
    return reply.send(saved);
  });

  app.post('/api/attempts', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = AttemptSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid attempt payload.', code: 'VALIDATION_ERROR' });
    }

    const now = ctx.now();
    const data = parsed.data;
    const log = ctx.repos.insertAttemptLog({
      profileId: session.profileId,
      source: data.source,
      ...(data.gameId ? { gameId: data.gameId } : {}),
      ...(data.day !== undefined ? { day: data.day } : {}),
      correct: data.correct,
      total: data.total,
      ...(data.score !== undefined ? { score: data.score } : {}),
      ...(data.durationMs !== undefined ? { durationMs: data.durationMs } : {}),
      createdAt: now.toISOString(),
    });

    const cardSource = mapAttemptSourceToCardSource(data.source);
    let capturedCards = 0;
    for (const mistake of data.mistakes) {
      const res = ctx.vault.captureCard(
        session.profileId,
        {
          front: mistake.wrong,
          back: mistake.right,
          note: mistake.note,
          source: cardSource,
          lensId: mistake.lensId,
        },
        now,
      );
      if (res.created) capturedCards++;
    }

    const response: AttemptResponse = { id: log.id, capturedCards };
    return reply.send(response);
  });

  app.get('/api/vault', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    return reply.send(ctx.vault.getVault(session.profileId, ctx.now()));
  });

  app.post('/api/vault/review', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = VaultReviewSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid review payload.', code: 'VALIDATION_ERROR' });
    }
    const card = ctx.vault.reviewCard(session.profileId, parsed.data.cardId, parsed.data.rating, ctx.now());
    if (!card) {
      return reply.code(404).send({ error: 'Error Vault card not found.', code: 'NOT_FOUND' });
    }
    return reply.send({ card });
  });

  app.post('/api/vault/capture', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = VaultCaptureSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid capture payload.', code: 'VALIDATION_ERROR' });
    }
    const res = ctx.vault.captureCard(
      session.profileId,
      {
        front: parsed.data.wrong,
        back: parsed.data.right,
        note: parsed.data.note,
        source: parsed.data.source,
        lensId: parsed.data.lensId,
      },
      ctx.now(),
    );
    return reply.send(res);
  });

  app.post('/api/vault/delete', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = VaultDeleteSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid delete payload.', code: 'VALIDATION_ERROR' });
    }
    if (parsed.data.clearAll) {
      const deleted = ctx.repos.deleteAllFsrsCards(session.profileId);
      return reply.send({ deleted });
    }
    if (parsed.data.cardId) {
      const deleted = ctx.repos.deleteFsrsCard(session.profileId, parsed.data.cardId);
      return reply.send({ deleted });
    }
    return reply.code(400).send({ error: 'Specify cardId or clearAll.', code: 'VALIDATION_ERROR' });
  });

  app.get('/api/diagnostic', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    return reply.send({ prompts: DIAGNOSTIC_PROMPTS });
  });

  app.post('/api/diagnostic', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = DiagnosticSubmitSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid diagnostic submission.', code: 'VALIDATION_ERROR' });
    }

    const now = ctx.now();
    const profile = ctx.repos.getProfileById(session.profileId);
    if (!profile) {
      return reply.code(404).send({ error: 'Profile not found.', code: 'NOT_FOUND' });
    }

    const reports = parsed.data.answers.map((ans) => {
      const promptDef = promptById.get(ans.id as `Q${number}`);
      const report = coach.analyze(ans.text, {
        intent: promptDef?.intent ?? null,
        prompt: promptDef?.prompt,
      });
      return { id: ans.id, report };
    });

    const plan = computeTrackPlan(
      reports.map((r) => r.report),
      { jobTitle: profile.jobTitle, interests: profile.interests },
    );

    ctx.repos.updateProfile(
      session.profileId,
      {
        diagnosticCompleted: true,
        vocabEmphasis: plan.vocabEmphasis,
        weekWeights: plan.weekWeights,
      },
      now,
    );

    // Seed personal Error Vault cards from diagnostic issues (deduplicated)
    let seededCards = 0;
    const skipCategories = new Set(['empty', 'expansion', 'timeframe']);
    for (const { report } of reports) {
      for (const issue of report.issues) {
        if (skipCategories.has(issue.category) || !issue.original.trim() || !issue.suggestion.trim()) continue;
        const captured = ctx.vault.captureCard(
          session.profileId,
          {
            front: issue.original,
            back: issue.suggestion,
            note: issue.message,
            source: 'diagnostic',
            lensId: issue.lensId,
          },
          now,
        );
        if (captured.created) seededCards++;
      }
    }

    // SPEC §1.1: at most 1 optional AI evaluation call during diagnostic
    let aiUsed = false;
    if (parsed.data.useAi) {
      const combined = reports
        .filter((r) => !r.report.skipped)
        .map((r) => `${r.id}: ${r.report.text}`)
        .join('\n')
        .slice(0, 4500);
      if (combined.trim()) {
        const aiRes = await ctx.ai.evaluateText(
          session.profileId,
          {
            kind: 'writing',
            prompt: 'Day-0 English Placement Diagnostic overall snapshot',
            text: combined,
          },
          now,
        );
        aiUsed = aiRes.source === 'ai';
      }
    }

    const avgScore =
      reports.length > 0 ? Math.round(reports.reduce((sum, r) => sum + r.report.score, 0) / reports.length) : 0;
    ctx.repos.insertAttemptLog({
      profileId: session.profileId,
      source: 'diagnostic',
      correct: reports.filter((r) => r.report.score >= 70).length,
      total: reports.length,
      score: avgScore,
      createdAt: now.toISOString(),
    });

    const result: DiagnosticResult = {
      reports,
      plan,
      seededCards,
      aiUsed,
    };
    return reply.send(result);
  });
}
