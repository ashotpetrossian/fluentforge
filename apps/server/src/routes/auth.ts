import type { FastifyInstance } from 'fastify';
import {
  ProfileSelectSchema,
  ProfileUpdateSchema,
  UnlockRequestSchema,
  type BootstrapResponse,
  type HealthResponse,
  type LessonId,
  type ProfileListResponse,
} from '@fluentforge/curriculum';
import { requireAuth, type AppContext } from '../context';
import { toProfileDTO } from '../db/repositories';
import { clearSessionCookie, issueSession, readSessionFromRequest } from '../security/auth';
import { hashPassphrase, verifyPassphrase } from '../security/crypto';

export function registerAuthRoutes(app: FastifyInstance, ctx: AppContext): void {
  app.get('/api/health', async (): Promise<HealthResponse> => {
    const profile = ctx.repos.getFirstProfile();
    const aiMode = profile ? ctx.ai.resolveKeyState(profile.id).settings.aiMode : 'offline';
    return {
      ok: true,
      version: ctx.version,
      aiMode,
    };
  });

  app.get('/api/auth/bootstrap', async (req, reply): Promise<BootstrapResponse> => {
    const now = ctx.now();
    ctx.repos.pruneExpiredSessions(now);

    const existing = readSessionFromRequest(ctx.repos, req, now);
    let profile = existing ? ctx.repos.getProfileById(existing.profileId) : null;
    if (!profile) {
      profile = ctx.repos.getFirstProfile();
    }
    if (!profile) {
      profile = ctx.repos.createDefaultProfile(now);
    }

    if (existing && existing.profileId === profile.id) {
      if (profile.passphraseHash && !existing.authenticated) {
        return {
          csrfToken: existing.csrfToken,
          locked: true,
          profile: null,
        };
      }
      if (existing.authenticated) {
        return {
          csrfToken: existing.csrfToken,
          locked: false,
          profile: toProfileDTO(profile),
        };
      }
    }

    if (profile.passphraseHash) {
      // Issue a pre-auth session so POST /api/auth/unlock still enforces Synchronizer CSRF
      const preAuth = issueSession(ctx.repos, reply, profile.id, false, now);
      return {
        csrfToken: preAuth.csrfToken,
        locked: true,
        profile: null,
      };
    }

    const session = issueSession(ctx.repos, reply, profile.id, true, now);
    return {
      csrfToken: session.csrfToken,
      locked: false,
      profile: toProfileDTO(profile),
    };
  });

  app.get('/api/profiles', async (): Promise<ProfileListResponse> => {
    const rows = ctx.repos.listOnboardedProfiles();
    return {
      profiles: rows.map((row) => {
        const stats = ctx.repos.getProfileStats(row.id);
        const lesson = ctx.repos.getLatestLessonState(row.id);
        return {
          id: row.id,
          displayName: row.displayName,
          city: row.city,
          jobTitle: row.jobTitle,
          track: row.track,
          hasPassphrase: row.passphraseHash !== null,
          lastDay: row.lastDay,
          lastStep: row.lastStep,
          completedDays: stats.completedDays,
          totalXp: stats.totalXp,
          createdAt: row.createdAt,
          lesson: lesson
            ? {
                lessonId: lesson.lessonId as LessonId,
                currentSection: lesson.currentSection,
                sectionsDone: lesson.sectionsDone.length,
                updatedAt: lesson.updatedAt,
              }
            : null,
        };
      }),
    };
  });

  app.post('/api/profiles/create', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = ProfileUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid profile payload.', code: 'VALIDATION_ERROR' });
    }

    const now = ctx.now();
    const data = parsed.data;
    const passphraseHash =
      data.passphrase !== undefined && data.passphrase !== '' ? hashPassphrase(data.passphrase) : null;

    const created = ctx.repos.createProfile(
      {
        displayName: data.displayName,
        city: data.city,
        jobTitle: data.jobTitle,
        interests: data.interests,
        track: data.track,
        onboarded: true,
        passphraseHash,
      },
      now,
    );

    const nextSession = issueSession(ctx.repos, reply, created.id, true, now);
    const body: BootstrapResponse = {
      csrfToken: nextSession.csrfToken,
      locked: false,
      profile: toProfileDTO(created),
    };
    return reply.send(body);
  });

  app.post('/api/profiles/select', async (req, reply) => {
    const parsed = ProfileSelectSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Profile ID is required.', code: 'VALIDATION_ERROR' });
    }

    const now = ctx.now();
    const target = ctx.repos.getProfileById(parsed.data.profileId);
    if (!target || !target.onboarded) {
      return reply.code(404).send({ error: 'Saved learner profile not found.', code: 'NOT_FOUND' });
    }

    if (target.passphraseHash) {
      const provided = parsed.data.passphrase ?? '';
      if (!provided || !verifyPassphrase(provided, target.passphraseHash)) {
        return reply.code(401).send({ error: 'Incorrect or missing passphrase.', code: 'INVALID_PASSPHRASE' });
      }
    }

    const nextSession = issueSession(ctx.repos, reply, target.id, true, now);
    const body: BootstrapResponse = {
      csrfToken: nextSession.csrfToken,
      locked: false,
      profile: toProfileDTO(target),
    };
    return reply.send(body);
  });

  app.post('/api/auth/unlock', async (req, reply) => {
    const now = ctx.now();
    const parsed = UnlockRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Passphrase is required.', code: 'VALIDATION_ERROR' });
    }

    const session = readSessionFromRequest(ctx.repos, req, now);
    const profile = session ? ctx.repos.getProfileById(session.profileId) : ctx.repos.getFirstProfile();
    if (!profile) {
      return reply.code(404).send({ error: 'Profile not found.', code: 'NOT_FOUND' });
    }

    if (profile.passphraseHash && !verifyPassphrase(parsed.data.passphrase, profile.passphraseHash)) {
      return reply.code(401).send({ error: 'Incorrect passphrase.', code: 'INVALID_PASSPHRASE' });
    }

    // Rotate session on privilege upgrade (pre-auth -> authenticated 7-day session)
    ctx.repos.deleteSessionsForProfile(profile.id);
    const nextSession = issueSession(ctx.repos, reply, profile.id, true, now);
    const body: BootstrapResponse = {
      csrfToken: nextSession.csrfToken,
      locked: false,
      profile: toProfileDTO(profile),
    };
    return reply.send(body);
  });

  app.post('/api/auth/logout', async (req, reply) => {
    const now = ctx.now();
    const session = readSessionFromRequest(ctx.repos, req, now);
    if (session) {
      ctx.repos.deleteSessionsForProfile(session.profileId);
    }
    clearSessionCookie(reply);
    return reply.send({ ok: true });
  });

  app.post('/api/profile', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    const parsed = ProfileUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: 'Invalid profile payload.', code: 'VALIDATION_ERROR' });
    }

    const now = ctx.now();
    const existing = ctx.repos.getProfileById(session.profileId);
    if (!existing) {
      return reply.code(404).send({ error: 'Profile not found.', code: 'NOT_FOUND' });
    }

    const data = parsed.data;
    let passphraseHash: string | null | undefined;
    if (data.passphrase !== undefined) {
      passphraseHash = data.passphrase === '' ? null : hashPassphrase(data.passphrase);
    }

    const updated = ctx.repos.updateProfile(
      session.profileId,
      {
        displayName: data.displayName,
        city: data.city,
        jobTitle: data.jobTitle,
        interests: data.interests,
        track: data.track,
        onboarded: data.completeOnboarding ? true : existing.onboarded,
        ...(passphraseHash !== undefined ? { passphraseHash } : {}),
      },
      now,
    );

    return reply.send(toProfileDTO(updated));
  });

  app.post('/api/profile/delete', async (req, reply) => {
    const session = requireAuth(ctx, req, reply);
    if (!session) return;
    ctx.repos.deleteProfileCompletely(session.profileId);
    clearSessionCookie(reply);
    return reply.send({ ok: true });
  });
}
