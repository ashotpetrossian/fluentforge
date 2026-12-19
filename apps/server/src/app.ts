/**
 * FluentForge hardened localhost BFF (`buildApp` factory for production & `app.inject()` tests).
 */
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import cookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import fastifyStatic from '@fastify/static';
import websocket from '@fastify/websocket';
import Fastify, { type FastifyInstance } from 'fastify';
import type { Curriculum } from '@fluentforge/curriculum';
import { loadCurriculum } from '@fluentforge/curriculum/node';
import type { AiClientFactory } from './ai/client';
import { AiService } from './ai/service';
import type { AppContext } from './context';
import { Repositories } from './db/repositories';
import { initializeSchema } from './db/schema';
import { openSqliteDatabase, type SqliteDatabase } from './db/sqlite';
import { registerAiRoutes } from './routes/ai';
import { registerAuthRoutes } from './routes/auth';
import { registerBackupRoutes } from './routes/backup';
import { registerCurriculumRoutes } from './routes/curriculum';
import { registerLearningRoutes } from './routes/learning';
import { registerLessonRoutes } from './routes/lesson';
import { registerLiveRoutes } from './routes/live';
import { registerQuizRoutes } from './routes/quiz';
import { registerRecapRoutes } from './routes/recap';
import { hasValidCsrf, readSessionFromRequest } from './security/auth';
import { resolveEncryptionKey } from './security/crypto';
import { MAX_BACKUP_BYTES } from './security/uploads';
import { ProgressService } from './services/progress';
import { VaultService } from './services/vault';

export interface BuildAppOptions {
  /** Directory for SQLite DB, `.ff_secret`, `uploads/`, and `tts-cache/`. */
  dataDir?: string;
  /** Optional explicit SQLite filename (`:memory:` supported for isolated unit tests). */
  dbPath?: string;
  /** Optional pre-loaded curriculum (tests can pass null or a fixture). */
  curriculum?: Curriculum | null;
  /** Optional curriculum directory override. */
  curriculumDir?: string;
  /** Injectable AI client factory (for mocking Gemini SDK in tests). */
  aiClientFactory?: AiClientFactory;
  /** Injectable clock for deterministic FSRS / streak / quota tests. */
  now?: () => Date;
  /** Override `SESSION_SECRET` (for secret-rotation tests). */
  sessionSecret?: string;
  /** Override `GEMINI_API_KEY` (pass `''` in tests to guarantee offline mode). */
  geminiApiKey?: string;
  /** Override per-minute rate limit (default 1500 for localhost). */
  rateLimitMax?: number;
  /** Override daily AI request budget (default 250). */
  dailyAiBudget?: number;
  /** Path to built web client (`apps/web/dist`). Served automatically when present. */
  webDistDir?: string;
  /** Port used for Origin allow-list matching on WebSocket upgrades. */
  serverPort?: number;
  /** Enable Fastify logger (default false). */
  logger?: boolean;
}

export interface BuiltApp {
  app: FastifyInstance;
  db: SqliteDatabase;
  ctx: AppContext;
  close(): Promise<void>;
}

const ALLOWED_HTTP_METHODS = new Set(['GET', 'POST']);

function tryLoadCurriculum(opts: BuildAppOptions): Curriculum | null {
  if (opts.curriculum !== undefined) return opts.curriculum;
  try {
    return loadCurriculum(opts.curriculumDir);
  } catch {
    // Allow isolated tests or early boots to run even if curriculum JSON is not on disk yet.
    return null;
  }
}

export async function buildApp(options: BuildAppOptions = {}): Promise<BuiltApp> {
  const dataDir = resolve(options.dataDir ?? join(process.cwd(), '.data'));
  const dbPath = options.dbPath ?? join(dataDir, 'fluentforge.db');
  const uploadDir = join(dataDir, 'uploads');
  const now = options.now ?? (() => new Date());

  const db = await openSqliteDatabase(dbPath);
  initializeSchema(db);
  const repos = new Repositories(db);

  const keyInfo = resolveEncryptionKey(
    dataDir,
    options.sessionSecret !== undefined ? options.sessionSecret : process.env.SESSION_SECRET,
  );
  if (keyInfo.warning) {
    console.warn(`[fluentforge] ${keyInfo.warning}`);
  }

  const curriculum = tryLoadCurriculum(options);
  const vault = new VaultService(repos);
  const progress = new ProgressService(repos, curriculum);
  const ai = new AiService(
    repos,
    keyInfo.key,
    dataDir,
    options.geminiApiKey !== undefined ? options.geminiApiKey : process.env.GEMINI_API_KEY,
    options.aiClientFactory,
    options.dailyAiBudget,
  );

  const ctx: AppContext = {
    repos,
    vault,
    progress,
    ai,
    curriculum,
    dataDir,
    uploadDir,
    now,
    serverPort: options.serverPort,
    version: '1.0.0',
  };

  const app = Fastify({
    logger: options.logger ?? false,
    bodyLimit: MAX_BACKUP_BYTES,
    exposeHeadRoutes: false,
    forceCloseConnections: true,
    routerOptions: { ignoreTrailingSlash: false },
  });

  // Strict security headers & exact SPEC §5.2 CSP (no upgrade-insecure-requests on http://127.0.0.1)
  await app.register(helmet, {
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
        'style-src': ["'self'", "'unsafe-inline'"],
        'img-src': ["'self'", 'data:', 'blob:'],
        'media-src': ["'self'", 'blob:'],
        'connect-src': ["'self'", 'ws://127.0.0.1:*'],
        'frame-ancestors': ["'none'"],
        'object-src': ["'none'"],
      },
    },
    frameguard: { action: 'deny' },
    noSniff: true,
    crossOriginEmbedderPolicy: false,
    hsts: false,
  });

  await app.register(cookie);

  await app.register(rateLimit, {
    max: options.rateLimitMax ?? 1500,
    timeWindow: '1 minute',
    // Never throttle static assets (/audio/*, /assets/*, SPA routes) or /api/health heartbeats
    allowList: (req) => req.method === 'GET' && (!req.url.startsWith('/api/') || req.url === '/api/health'),
  });

  await app.register(websocket);

  // Enforce GET/POST allow-list on matched routes (PUT, DELETE, PATCH, TRACE, OPTIONS, HEAD -> 405)
  app.addHook('onRequest', async (req, reply) => {
    if (!ALLOWED_HTTP_METHODS.has(req.method)) {
      reply.header('Allow', 'GET, POST');
      return reply.code(405).send({ error: 'Method Not Allowed.', code: 'METHOD_NOT_ALLOWED' });
    }
  });

  // Synchronizer CSRF token enforcement on EVERY POST route (missing/invalid -> 403)
  app.addHook('preHandler', async (req, reply) => {
    if (req.method !== 'POST') return;
    if (!req.url.startsWith('/api/')) return;
    const session = readSessionFromRequest(ctx.repos, req, ctx.now());
    if (!hasValidCsrf(req, session)) {
      return reply.code(403).send({
        error: 'Invalid or missing CSRF token.',
        code: 'CSRF_INVALID',
      });
    }
  });

  // Permissions-Policy on all responses + Cache-Control: no-store on /api/*
  app.addHook('onSend', async (req, reply, payload) => {
    reply.header('Permissions-Policy', 'microphone=(self), camera=(), geolocation=()');
    if (req.url.startsWith('/api/')) {
      reply.header('Cache-Control', 'no-store');
      reply.header('Pragma', 'no-cache');
    }
    return payload;
  });

  // Register all API & WebSocket routes
  registerAuthRoutes(app, ctx);
  registerCurriculumRoutes(app, ctx);
  registerLearningRoutes(app, ctx);
  registerLessonRoutes(app, ctx);
  registerQuizRoutes(app, ctx);
  registerRecapRoutes(app, ctx);
  registerAiRoutes(app, ctx);
  registerBackupRoutes(app, ctx);
  registerLiveRoutes(app, ctx);

  // Serve built web SPA in production if apps/web/dist exists
  const webDist = options.webDistDir ? resolve(options.webDistDir) : null;
  const hasWebDist = Boolean(webDist && existsSync(join(webDist, 'index.html')));
  if (hasWebDist && webDist) {
    await app.register(fastifyStatic, {
      root: webDist,
      prefix: '/',
      wildcard: false,
    });
  }

  // Unmatched routes: reject non-GET/POST with 405, serve SPA index.html for browser routes, else 404
  app.setNotFoundHandler(async (req, reply) => {
    if (!ALLOWED_HTTP_METHODS.has(req.method)) {
      reply.header('Allow', 'GET, POST');
      return reply.code(405).send({ error: 'Method Not Allowed.', code: 'METHOD_NOT_ALLOWED' });
    }
    if (
      hasWebDist &&
      req.method === 'GET' &&
      !req.url.startsWith('/api/') &&
      !req.url.startsWith('/ws/')
    ) {
      return reply.sendFile('index.html');
    }
    return reply.code(404).send({ error: 'Not Found.', code: 'NOT_FOUND' });
  });

  // Map payload-too-large errors cleanly
  app.setErrorHandler((err, _req, reply) => {
    const status = (err as { statusCode?: number }).statusCode ?? 500;
    if (status === 413) {
      return reply.code(413).send({ error: 'Payload too large.', code: 'PAYLOAD_TOO_LARGE' });
    }
    if (status === 429) {
      return reply.code(429).send({ error: 'Too many requests. Please slow down.', code: 'RATE_LIMITED' });
    }
    if (status >= 400 && status < 500) {
      const message = err instanceof Error ? err.message : 'Bad request.';
      return reply.code(status).send({ error: message, code: 'BAD_REQUEST' });
    }
    return reply.code(500).send({ error: 'Internal server error.', code: 'INTERNAL_ERROR' });
  });

  return {
    app,
    db,
    ctx,
    async close(): Promise<void> {
      await app.close();
      db.close();
    },
  };
}
