import type { FastifyInstance } from 'fastify';
import {
  BACKUP_FORMAT,
  BackupFileSchema,
  type BackupFile,
  type CardSource,
  type DayProgressDTO,
  type StepKey,
  type StepState,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';
import { MAX_BACKUP_BYTES } from '../security/uploads';

const VALID_CARD_SOURCES = new Set<CardSource>([
  'seed',
  'diagnostic',
  'game',
  'studio',
  'writing',
  'speaking',
  'reading',
  'manual',
]);

export function registerBackupRoutes(app: FastifyInstance, ctx: AppContext): void {
  // SPEC §5.2: NEVER exports api_keys or sessions!
  app.get('/api/backup/export', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const profile = ctx.repos.getProfileById(session.profileId);
    if (!profile) {
      return reply.code(404).send({ error: 'Profile not found.', code: 'NOT_FOUND' });
    }

    const dayProgress = ctx.repos.listDayProgress(session.profileId);
    const cards = ctx.repos.listFsrsCards(session.profileId);
    const logs = ctx.repos.listAttemptLogs(session.profileId);
    const lessonStates = ctx.repos.listLessonStates(session.profileId);
    const recapItems = ctx.repos.listRecapItems(session.profileId);
    const quizStates = ctx.repos.listQuizStates(session.profileId);

    const payload: BackupFile = {
      format: BACKUP_FORMAT,
      version: 1,
      exportedAt: ctx.now().toISOString(),
      profile: {
        displayName: profile.displayName,
        city: profile.city,
        jobTitle: profile.jobTitle,
        interests: profile.interests,
        track: profile.track,
        onboarded: profile.onboarded,
        diagnosticCompleted: profile.diagnosticCompleted,
        vocabEmphasis: profile.vocabEmphasis,
        weekWeights: profile.weekWeights,
        startDate: profile.startDate,
      },
      dayProgress: dayProgress.map((dp) => {
        const cleanSteps: Record<string, { completed: boolean; score?: number; at: string }> = {};
        for (const [key, val] of Object.entries(dp.steps)) {
          if (val) cleanSteps[key] = val;
        }
        return {
          day: dp.day,
          steps: cleanSteps,
          completed: dp.completed,
          xp: dp.xp,
          updatedAt: dp.updatedAt,
        };
      }),
      fsrsCards: cards.map((c) => ({
        front: c.front,
        back: c.back,
        note: c.note,
        source: c.source,
        ...(c.lensId ? { lensId: c.lensId } : {}),
        fsrs: {
          due: c.due,
          stability: c.stability,
          difficulty: c.difficulty,
          elapsed_days: c.elapsedDays,
          scheduled_days: c.scheduledDays,
          learning_steps: c.learningSteps,
          reps: c.reps,
          lapses: c.lapses,
          state: c.state,
          ...(c.lastReview ? { last_review: c.lastReview } : {}),
        },
      })),
      attemptLogs: logs.map((l) => ({
        source: l.source,
        ...(l.gameId ? { gameId: l.gameId } : {}),
        ...(l.day !== undefined ? { day: l.day } : {}),
        correct: l.correct,
        total: l.total,
        ...(l.score !== undefined ? { score: l.score } : {}),
        createdAt: l.createdAt,
      })),
      lessonStates: lessonStates.map((ls) => ({
        lessonId: ls.lessonId as NonNullable<BackupFile['lessonStates']>[number]['lessonId'],
        currentSection: ls.currentSection,
        sectionsDone: ls.sectionsDone,
        state: ls.state,
        updatedAt: ls.updatedAt,
      })),
      recapItems: recapItems.map((ri) => ({
        itemKey: ri.itemKey,
        lessonId: ri.lessonId,
        kind: ri.kind,
        refId: ri.refId,
        payload: ri.payload,
        lastWrong: ri.lastWrong,
        missedDate: ri.missedDate,
        missCount: ri.missCount,
        updatedAt: ri.updatedAt,
      })),
      quizStates: quizStates.map((qs) => ({
        quizId: qs.quizId,
        status: qs.status,
        currentPart: qs.currentPart,
        answers: qs.answers,
        attempts: qs.attempts,
        bestScore: qs.bestScore,
        bestPct: qs.bestPct,
        passed: qs.passed,
        updatedAt: qs.updatedAt,
      })),
    };

    return reply.send(payload);
  });

  // SPEC §5.2: max 2 MB, Zod-validated, NEVER imports api_keys or sessions!
  app.post('/api/backup/import', { bodyLimit: MAX_BACKUP_BYTES }, async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const rawBody = req.body;
    if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
      const rec = rawBody as Record<string, unknown>;
      if ('api_keys' in rec || 'apiKeys' in rec || 'sessions' in rec) {
        return reply.code(400).send({
          error: 'Backup files must not include api_keys or sessions.',
          code: 'FORBIDDEN_BACKUP_FIELDS',
        });
      }
    }

    const parsed = BackupFileSchema.safeParse(rawBody);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Invalid backup file format.',
        code: 'INVALID_BACKUP',
      });
    }

    const now = ctx.now();
    const data = parsed.data;
    const dayProgress: DayProgressDTO[] = data.dayProgress.map((dp) => ({
      day: dp.day,
      steps: dp.steps as Partial<Record<StepKey, StepState>>,
      completed: dp.completed,
      xp: dp.xp,
      updatedAt: dp.updatedAt,
    }));

    const fsrsCards = data.fsrsCards.map((c) => {
      const source: CardSource = VALID_CARD_SOURCES.has(c.source as CardSource)
        ? (c.source as CardSource)
        : 'manual';
      return {
        front: c.front,
        back: c.back,
        note: c.note,
        source,
        ...(c.lensId ? { lensId: c.lensId } : {}),
        due: c.fsrs.due,
        stability: c.fsrs.stability,
        difficulty: c.fsrs.difficulty,
        elapsedDays: c.fsrs.elapsed_days ?? 0,
        scheduledDays: c.fsrs.scheduled_days,
        learningSteps: c.fsrs.learning_steps ?? 0,
        reps: c.fsrs.reps,
        lapses: c.fsrs.lapses,
        state: c.fsrs.state,
        ...(c.fsrs.last_review ? { lastReview: c.fsrs.last_review } : {}),
        createdAt: now.toISOString(),
      };
    });

    const attemptLogs = data.attemptLogs.map((l) => ({
      source: l.source,
      ...(l.gameId ? { gameId: l.gameId } : {}),
      ...(l.day !== undefined ? { day: l.day } : {}),
      correct: l.correct,
      total: l.total,
      ...(l.score !== undefined ? { score: l.score } : {}),
      createdAt: l.createdAt,
    }));

    const imported = ctx.repos.replaceProfileLearningData(
      session.profileId,
      {
        profile: data.profile,
        dayProgress,
        fsrsCards,
        attemptLogs,
        lessonStates: data.lessonStates ?? [],
        recapItems: (data.recapItems ?? []).map((ri) => ({
          itemKey: ri.itemKey,
          lessonId: ri.lessonId,
          kind: ri.kind,
          refId: ri.refId,
          payload: ri.payload ?? null,
          lastWrong: ri.lastWrong,
          missedDate: ri.missedDate,
          missCount: ri.missCount,
          updatedAt: ri.updatedAt,
        })),
        quizStates: (data.quizStates ?? []).map((qs) => ({
          quizId: qs.quizId,
          status: qs.status,
          currentPart: qs.currentPart,
          answers: qs.answers,
          attempts: qs.attempts,
          bestScore: qs.bestScore,
          bestPct: qs.bestPct,
          passed: qs.passed,
          updatedAt: qs.updatedAt,
        })),
      },
      now,
    );

    return reply.send({ imported });
  });
}
