import type { FastifyInstance } from 'fastify';
import {
  GameIdSchema,
  type CurriculumOverviewResponse,
  type DayResponse,
  type GameBlock,
  type GameId,
  type GameItemsResponse,
  type LensesResponse,
  type WeekSummary,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';

export function registerCurriculumRoutes(app: FastifyInstance, ctx: AppContext): void {
  app.get('/api/curriculum/overview', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const profile = ctx.repos.getProfileById(session.profileId);
    const weights = profile?.weekWeights ?? Array.from({ length: 12 }, () => 1);
    const weeks: WeekSummary[] = (ctx.curriculum?.weeks ?? []).map((week) => ({
      week: week.week,
      phase: week.phase,
      theme: week.theme,
      grammarFocus: week.grammarFocus,
      pronunciationFocus: week.pronunciationFocus,
      outputDeliverable: week.outputDeliverable,
      featuredGame: week.featuredGame,
      weight: weights[week.week - 1] ?? 1,
      days: week.days.map((d) => ({
        day: d.day,
        week: d.week,
        dayOfWeek: d.dayOfWeek,
        kind: d.kind,
        title: d.title,
        gameIds: d.games.map((g) => g.gameId),
        estimatedMinutes: d.estimatedMinutes,
      })),
    }));

    const payload: CurriculumOverviewResponse = { weeks };
    return reply.send(payload);
  });

  app.get<{ Params: { day: string } }>('/api/curriculum/day/:day', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const dayNum = Number(req.params.day);
    if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 90) {
      return reply.code(400).send({ error: 'Day must be an integer between 1 and 90.', code: 'INVALID_DAY' });
    }
    const day = ctx.curriculum?.dayByNumber.get(dayNum);
    if (!day) {
      return reply.code(404).send({ error: `Day ${dayNum} not found.`, code: 'NOT_FOUND' });
    }

    const lensIds = new Set<string>([
      ...day.contrastiveLensIds,
      ...day.review.focusLensIds,
      ...day.warmup.items.flatMap((w) => (w.lensId ? [w.lensId] : [])),
    ]);
    const lenses = Array.from(lensIds)
      .map((id) => ctx.curriculum?.lensById.get(id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));

    const payload: DayResponse = { day, lenses };
    return reply.send(payload);
  });

  app.get('/api/curriculum/lenses', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;

    const payload: LensesResponse = {
      lenses: ctx.curriculum?.lenses ?? [],
    };
    return reply.send(payload);
  });

  app.get<{ Params: { gameId: string }; Querystring: { upToDay?: string } }>(
    '/api/games/:gameId/items',
    async (req, reply) => {
      const session = requireAuth(ctx, req, reply);
      if (!session) return;

      const parsedGame = GameIdSchema.safeParse(req.params.gameId);
      if (!parsedGame.success) {
        return reply.code(400).send({ error: 'Unknown gameId.', code: 'INVALID_GAME' });
      }
      const gameId: GameId = parsedGame.data;

      const rawUpTo = req.query.upToDay !== undefined ? Number(req.query.upToDay) : 90;
      const upToDay = Number.isInteger(rawUpTo) ? Math.max(1, Math.min(90, rawUpTo)) : 90;

      const items: Array<GameBlock['items'][number]> = [];
      const sourceDays: number[] = [];

      for (const day of ctx.curriculum?.days ?? []) {
        if (day.day > upToDay) break;
        let matched = false;
        for (const block of day.games) {
          if (block.gameId === gameId) {
            items.push(...block.items);
            matched = true;
          }
        }
        if (matched) sourceDays.push(day.day);
      }

      const payload: GameItemsResponse = {
        gameId,
        items: items as unknown as GameItemsResponse['items'],
        sourceDays,
      };
      return reply.send(payload);
    },
  );
}
