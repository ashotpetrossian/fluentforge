/**
 * Daily Recap routes — collects real missed exercises per learner (ignoring uppercase/lowercase
 * or punctuation-only differences), suggests a once-per-day review on subsequent days, and
 * removes an exercise immediately once answered correctly.
 */
import type { FastifyInstance } from 'fastify';
import {
  ISO_DATE_RE,
  RecapPromptSeenSchema,
  RecapRecordSchema,
  RecapResolveSchema,
  type RecapItemDTO,
  type RecapListResponse,
  type RecapPromptSeenResponse,
  type RecapRecordResponse,
  type RecapResolveResponse,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';
import type { RecapItemRow } from '../db/repositories';

function stripCaseAndPunct(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[.,!?;:'"\u201C\u201D()\-–—]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function toDto(row: RecapItemRow): RecapItemDTO {
  return {
    id: row.id,
    itemKey: row.itemKey,
    lessonId: row.lessonId,
    kind: row.kind,
    refId: row.refId,
    payload: row.payload,
    lastWrong: row.lastWrong,
    missedDate: row.missedDate,
    missCount: row.missCount,
    updatedAt: row.updatedAt,
  };
}

export function registerRecapRoutes(app: FastifyInstance, ctx: AppContext): void {
  app.get<{ Querystring: { today?: string } }>('/api/recap', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const rawToday = typeof req.query.today === 'string' ? req.query.today.trim() : '';
    const today = ISO_DATE_RE.test(rawToday) ? rawToday : ctx.now().toISOString().slice(0, 10);

    const profile = ctx.repos.getProfileById(session.profileId);
    const rows = ctx.repos.listRecapItems(session.profileId);
    const items = rows.map(toDto);
    const dueCount = items.filter((item) => item.missedDate < today).length;
    const lastPromptDate = profile?.lastRecapPromptDate ?? null;
    const shouldSuggestToday = dueCount > 0 && lastPromptDate !== today;

    const body: RecapListResponse = {
      items,
      dueCount,
      totalCount: items.length,
      shouldSuggestToday,
      lastPromptDate,
    };
    return reply.send(body);
  });

  app.post('/api/recap/record', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const parsed = RecapRecordSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid recap item payload.', code: 'VALIDATION_ERROR' });
    }

    const data = parsed.data;
    if (data.kind === 'interview') {
      if (!data.payload) {
        return reply.code(400).send({ error: 'Interview recap items require original, natural, and reason.', code: 'VALIDATION_ERROR' });
      }
      // Never record capitalization-only or punctuation-only differences
      if (stripCaseAndPunct(data.payload.original) === stripCaseAndPunct(data.payload.natural)) {
        const skipped: RecapRecordResponse = { recorded: false, item: null };
        return reply.send(skipped);
      }
    }

    const missedDate = data.date ?? ctx.now().toISOString().slice(0, 10);
    const normalizedRef = data.refId.trim().toLowerCase().slice(0, 100);
    const itemKey = `${data.lessonId}:${data.kind}:${normalizedRef}`;
    const saved = ctx.repos.upsertRecapItem(
      session.profileId,
      {
        itemKey,
        lessonId: data.lessonId,
        kind: data.kind,
        refId: data.refId.trim(),
        payload: data.payload ?? null,
        lastWrong: data.lastWrong,
        missedDate,
      },
      ctx.now(),
    );

    const body: RecapRecordResponse = { recorded: true, item: toDto(saved) };
    return reply.send(body);
  });

  app.post('/api/recap/resolve', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const parsed = RecapResolveSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid recap resolve payload.', code: 'VALIDATION_ERROR' });
    }

    const res: RecapResolveResponse = ctx.repos.resolveRecapItem(session.profileId, parsed.data.itemKey);
    return reply.send(res);
  });

  app.post('/api/recap/prompt-seen', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const parsed = RecapPromptSeenSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Valid YYYY-MM-DD date is required.', code: 'VALIDATION_ERROR' });
    }

    ctx.repos.setLastRecapPromptDate(session.profileId, parsed.data.date, ctx.now());
    const body: RecapPromptSeenResponse = { ok: true, lastPromptDate: parsed.data.date };
    return reply.send(body);
  });
}
