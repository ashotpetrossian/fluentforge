/**
 * Weekly Checkpoint Quiz routes — autosave drafts, atomic graded submission with
 * guaranteed Daily Recap mistake transfer, and retake reset preserving best scores.
 */
import type { FastifyInstance } from 'fastify';
import {
  QUIZ_IDS,
  QuizRetakeSchema,
  QuizStateSaveSchema,
  QuizSubmitSchema,
  type QuizId,
  type QuizStateResponse,
  type QuizStatesListResponse,
  type QuizSubmitResponse,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';
import type { QuizStateRow } from '../db/repositories';

function isQuizId(value: string): value is QuizId {
  return (QUIZ_IDS as readonly string[]).includes(value);
}

function toResponse(quizId: QuizId, row: QuizStateRow | null): QuizStateResponse {
  if (!row) {
    return {
      quizId,
      status: 'not_started',
      currentPart: 1,
      answers: {},
      attempts: [],
      bestScore: null,
      bestPct: null,
      passed: false,
      updatedAt: null,
    };
  }
  return {
    quizId: row.quizId,
    status: row.status,
    currentPart: row.currentPart,
    answers: row.answers,
    attempts: row.attempts,
    bestScore: row.bestScore,
    bestPct: row.bestPct,
    passed: row.passed,
    updatedAt: row.updatedAt,
  };
}

export function registerQuizRoutes(app: FastifyInstance, ctx: AppContext): void {
  app.get('/api/quiz-states', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const byId = new Map(ctx.repos.listQuizStates(session.profileId).map((r) => [r.quizId, r]));
    const body: QuizStatesListResponse = {
      quizzes: QUIZ_IDS.map((id) => toResponse(id, byId.get(id) ?? null)),
    };
    return reply.send(body);
  });

  app.get<{ Params: { quizId: string } }>('/api/quiz-state/:quizId', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const { quizId } = req.params;
    if (!isQuizId(quizId)) {
      return reply.code(404).send({ error: 'Unknown quiz.', code: 'NOT_FOUND' });
    }
    return reply.send(toResponse(quizId, ctx.repos.getQuizState(session.profileId, quizId)));
  });

  app.post('/api/quiz-state', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = QuizStateSaveSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid quiz state.', code: 'VALIDATION_ERROR' });
    }
    const data = parsed.data;
    const row = ctx.repos.saveQuizDraft(session.profileId, data.quizId, data.currentPart, data.answers, ctx.now());
    return reply.send(toResponse(data.quizId, row));
  });

  app.post('/api/quiz-submit', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = QuizSubmitSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid quiz submission.', code: 'VALIDATION_ERROR' });
    }
    const data = parsed.data;
    const now = ctx.now();
    const missedDate = data.date ?? now.toISOString().slice(0, 10);
    const result = ctx.repos.submitQuizAttempt(
      session.profileId,
      {
        quizId: data.quizId,
        answers: data.answers,
        score: data.score,
        total: data.total,
        perDay: data.perDay,
        missedItems: data.missedItems,
        correctItems: data.correctItems,
        missedDate,
      },
      now,
    );
    const body: QuizSubmitResponse = {
      quiz: toResponse(data.quizId, result.quiz),
      recapAdded: result.recapAdded,
      recapResolved: result.recapResolved,
    };
    return reply.send(body);
  });

  app.post('/api/quiz-retake', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = QuizRetakeSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid quiz retake request.', code: 'VALIDATION_ERROR' });
    }
    const row = ctx.repos.resetQuizDraftForRetake(session.profileId, parsed.data.quizId, ctx.now());
    return reply.send(toResponse(parsed.data.quizId, row));
  });
}
