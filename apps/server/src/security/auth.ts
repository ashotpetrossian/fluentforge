import type { FastifyReply, FastifyRequest } from 'fastify';
import { CSRF_HEADER, SESSION_COOKIE } from '@fluentforge/curriculum';
import type { Repositories, SessionRow } from '../db/repositories';
import { generateToken, safeEqualString, sha256Hex } from './crypto';

export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
export const PREAUTH_TTL_MS = 30 * 60 * 1000; // 30 minutes for locked unlock flow

export function setSessionCookie(reply: FastifyReply, rawToken: string, maxAgeSeconds: number): void {
  reply.setCookie(SESSION_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    maxAge: maxAgeSeconds,
    // NOTE(security): `secure` is intentionally false on plain http://127.0.0.1 localhost so
    // browsers send the HttpOnly cookie without self-signed TLS friction.
    secure: false,
  });
}

export function clearSessionCookie(reply: FastifyReply): void {
  reply.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    secure: false,
  });
}

export function issueSession(
  repos: Repositories,
  reply: FastifyReply,
  profileId: string,
  authenticated: boolean,
  now: Date,
): SessionRow {
  const rawToken = generateToken(32);
  const csrfToken = generateToken(32);
  const ttlMs = authenticated ? SESSION_TTL_MS : PREAUTH_TTL_MS;
  const expiresAt = new Date(now.getTime() + ttlMs);
  const session = repos.createSession({
    profileId,
    tokenHash: sha256Hex(rawToken),
    csrfToken,
    authenticated,
    expiresAt,
    now,
  });
  setSessionCookie(reply, rawToken, Math.floor(ttlMs / 1000));
  return session;
}

export function readSessionFromRequest(
  repos: Repositories,
  req: FastifyRequest,
  now: Date,
): SessionRow | null {
  const rawToken = req.cookies?.[SESSION_COOKIE];
  if (!rawToken || typeof rawToken !== 'string') return null;
  return repos.getValidSessionByTokenHash(sha256Hex(rawToken), now);
}

export function readSessionFromCookieHeader(
  repos: Repositories,
  cookieHeader: string | undefined,
  now: Date,
): SessionRow | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx <= 0) continue;
    const name = pair.slice(0, idx).trim();
    if (name !== SESSION_COOKIE) continue;
    let val = '';
    try {
      val = decodeURIComponent(pair.slice(idx + 1).trim());
    } catch {
      return null;
    }
    if (!val) return null;
    return repos.getValidSessionByTokenHash(sha256Hex(val), now);
  }
  return null;
}

export function hasValidCsrf(req: FastifyRequest, session: SessionRow | null): boolean {
  if (!session) return false;
  const headerVal = req.headers[CSRF_HEADER];
  const token = Array.isArray(headerVal) ? headerVal[0] : headerVal;
  if (!token || typeof token !== 'string') return false;
  return safeEqualString(token, session.csrfToken);
}
