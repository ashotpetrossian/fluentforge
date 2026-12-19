import type { Curriculum } from '@fluentforge/curriculum';
import type { FastifyReply, FastifyRequest } from 'fastify';
import type { AiService } from './ai/service';
import type { Repositories, SessionRow } from './db/repositories';
import { readSessionFromRequest } from './security/auth';
import type { ProgressService } from './services/progress';
import type { VaultService } from './services/vault';

export interface AppContext {
  repos: Repositories;
  vault: VaultService;
  progress: ProgressService;
  ai: AiService;
  curriculum: Curriculum | null;
  dataDir: string;
  uploadDir: string;
  now: () => Date;
  serverPort?: number;
  version: string;
}

export function requireAuth(
  ctx: AppContext,
  req: FastifyRequest,
  reply: FastifyReply,
): SessionRow | null {
  const session = readSessionFromRequest(ctx.repos, req, ctx.now());
  if (!session || !session.authenticated) {
    reply.code(401).send({ error: 'Authentication required.', code: 'UNAUTHORIZED' });
    return null;
  }
  return session;
}
