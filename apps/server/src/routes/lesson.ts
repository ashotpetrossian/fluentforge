/**
 * Coursebook lesson autosave (REQ-03).
 * Every checked answer, typed draft and finished section is written to SQLite
 * so a learner always resumes exactly where they stopped, even after a crash.
 */
import type { FastifyInstance } from 'fastify';
import {
  LESSON_IDS,
  LessonStateSaveSchema,
  type LessonId,
  type LessonStateResponse,
  type LessonStatesListResponse,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';
import type { LessonStateRow } from '../db/repositories';

function toResponse(lessonId: LessonId, row: LessonStateRow | null): LessonStateResponse {
  if (!row) {
    return { lessonId, currentSection: 1, sectionsDone: [], state: null, updatedAt: null };
  }
  return {
    lessonId,
    currentSection: row.currentSection,
    sectionsDone: row.sectionsDone,
    state: row.state,
    updatedAt: row.updatedAt,
  };
}

function isLessonId(value: string): value is LessonId {
  return (LESSON_IDS as readonly string[]).includes(value);
}

export function registerLessonRoutes(app: FastifyInstance, ctx: AppContext): void {
  app.get('/api/lesson-states', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const byId = new Map(ctx.repos.listLessonStates(session.profileId).map((r) => [r.lessonId, r]));
    const body: LessonStatesListResponse = {
      lessons: LESSON_IDS.map((id) => toResponse(id, byId.get(id) ?? null)),
    };
    return reply.send(body);
  });

  app.get<{ Params: { lessonId: string } }>('/api/lesson-state/:lessonId', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const { lessonId } = req.params;
    if (!isLessonId(lessonId)) {
      return reply.code(404).send({ error: 'Unknown lesson.', code: 'NOT_FOUND' });
    }
    return reply.send(toResponse(lessonId, ctx.repos.getLessonState(session.profileId, lessonId)));
  });

  app.post('/api/lesson-state', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = LessonStateSaveSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid lesson state.', code: 'VALIDATION_ERROR' });
    }
    const data = parsed.data;
    const row = ctx.repos.saveLessonState(
      session.profileId,
      data.lessonId,
      data.currentSection,
      data.sectionsDone,
      JSON.stringify(data.state),
      ctx.now(),
    );
    return reply.send(toResponse(data.lessonId, row));
  });
}
