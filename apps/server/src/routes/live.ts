/**
 * Hardened BFF WebSocket relay for Gemini 3.8 Live Standup (`/ws/live-standup`, SPEC §4.2).
 *  - Verifies Origin allow-list (`http://127.0.0.1:5173` / `http://127.0.0.1:4321`) + valid HttpOnly session cookie.
 *  - Keeps the Gemini API key strictly server-side.
 *  - Relays 16 kHz PCM16 LE client binary frames to `gemini-3.8-live` and 24 kHz PCM16 LE audio back.
 *  - Enforces the hard 240-second daily cap (`LIVE_DAILY_SECONDS_CAP`), sending
 *    `{ type: 'session_limit_reached' }` and cleanly closing both sockets when exhausted.
 */
import type { FastifyInstance } from 'fastify';
import type { WebSocket, RawData } from 'ws';
import {
  LIVE_DAILY_SECONDS_CAP,
  type LiveClientMessage,
  type LiveServerMessage,
} from '@fluentforge/curriculum';
import type { LiveSessionHandle } from '../ai/client';
import { assertFreeTierModel, LIVE_MODEL } from '../ai/models';
import type { AppContext } from '../context';
import { readSessionFromCookieHeader } from '../security/auth';
import { isAllowedLocalOrigin } from '../security/host';

const LIVE_SYSTEM_INSTRUCTION = [
  'You are FluentForge Live Standup Coach conducting a crisp 2-to-4 minute workplace English standup.',
  'Speak exclusively in clear, natural General American English at a calm B1 pace.',
  'Ask one brief follow-up question at a time, encourage 3-sentence PREP answers, and gently model natural workplace phrasing.',
].join(' ');

function sendJson(socket: WebSocket, msg: LiveServerMessage): void {
  if (socket.readyState === socket.OPEN) {
    socket.send(JSON.stringify(msg));
  }
}

function rawDataToBuffer(data: RawData): Buffer {
  if (Buffer.isBuffer(data)) return data;
  if (Array.isArray(data)) return Buffer.concat(data);
  return Buffer.from(data);
}

export function registerLiveRoutes(app: FastifyInstance, ctx: AppContext): void {
  app.get('/ws/live-standup', { websocket: true }, (socket, req) => {
    const origin = typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
    if (!isAllowedLocalOrigin(origin, ctx.serverPort)) {
      sendJson(socket, { type: 'error', message: 'Forbidden WebSocket origin.' });
      socket.close(1008, 'Forbidden origin');
      return;
    }

    const now = ctx.now();
    const session = readSessionFromCookieHeader(ctx.repos, req.headers.cookie, now);
    if (!session || !session.authenticated) {
      sendJson(socket, { type: 'error', message: 'Authentication required.' });
      socket.close(1008, 'Unauthorized');
      return;
    }

    const profileId = session.profileId;
    const dateKey = now.toISOString().slice(0, 10);
    const initialQuota = ctx.repos.getQuotaUsage(profileId, dateKey);
    let secondsUsed = initialQuota.liveSecondsUsed;

    if (secondsUsed >= LIVE_DAILY_SECONDS_CAP) {
      sendJson(socket, { type: 'session_limit_reached' });
      socket.close(1000, 'Daily live limit reached');
      return;
    }

    const aiClient = ctx.ai.getClientForProfile(profileId);
    if (!aiClient) {
      sendJson(socket, {
        type: 'error',
        message: 'Live Standup requires a free Gemini API key in Settings. Use Push-to-Talk Recording for offline speaking practice.',
        offline: true,
      });
      socket.close(1000, 'Offline mode');
      return;
    }

    let upstream: LiveSessionHandle | null = null;
    let starting = false;
    let timer: NodeJS.Timeout | null = null;
    let closed = false;

    const redactKey = (msg: string): string =>
      msg.replace(/AIza[0-9A-Za-z_-]{10,}|AQ\.[0-9A-Za-z_.-]{10,}/g, '[redacted-key]');

    const cleanup = (closeClient = false, reason = 'Closed'): void => {
      if (closed) return;
      closed = true;
      starting = false;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (upstream) {
        try {
          upstream.close();
        } catch {
          // Ignore close races
        }
        upstream = null;
      }
      if (closeClient && socket.readyState === socket.OPEN) {
        socket.close(1000, reason);
      }
    };

    const startUpstream = async (topic?: string): Promise<void> => {
      if (upstream || starting || closed) return;
      starting = true;
      assertFreeTierModel(LIVE_MODEL);
      const profile = ctx.repos.getProfileById(profileId);
      const contextBits: string[] = [];
      if (profile?.jobTitle) contextBits.push(`Learner goal or role: ${profile.jobTitle.slice(0, 80)}.`);
      if (profile?.interests && profile.interests.length > 0) {
        contextBits.push(
          `Learner topics of enjoyment (weave these naturally into examples and follow-up questions): ${profile.interests.slice(0, 12).join(', ')}.`,
        );
      }
      if (topic) contextBits.push(`Today's standup topic: ${topic.slice(0, 200)}.`);
      const instruction =
        contextBits.length > 0 ? `${LIVE_SYSTEM_INSTRUCTION} ${contextBits.join(' ')}` : LIVE_SYSTEM_INSTRUCTION;

      try {
        const handle = await aiClient.connectLive({
          model: LIVE_MODEL,
          systemInstruction: instruction,
          onAudio24k: (pcm) => {
            if (!closed && socket.readyState === socket.OPEN) {
              socket.send(pcm, { binary: true });
            }
          },
          onTranscript: (role, text) => {
            if (!closed) sendJson(socket, { type: 'transcript', role, text });
          },
          onTurnComplete: () => {
            if (!closed) sendJson(socket, { type: 'turn_complete' });
          },
          onError: (err) => {
            if (!closed) {
              sendJson(socket, { type: 'error', message: redactKey(err.message) });
              cleanup(true, 'Upstream error');
            }
          },
          onClose: () => {
            cleanup(true, 'Upstream closed');
          },
        });

        if (closed) {
          try {
            handle.close();
          } catch {
            // Ignore close races
          }
          return;
        }
        upstream = handle;
        starting = false;

        const latestQuota = ctx.repos.getQuotaUsage(profileId, ctx.now().toISOString().slice(0, 10));
        secondsUsed = latestQuota.liveSecondsUsed;
        const remaining = Math.max(0, LIVE_DAILY_SECONDS_CAP - secondsUsed);
        sendJson(socket, { type: 'ready', model: LIVE_MODEL, secondsRemaining: remaining });

        timer = setInterval(() => {
          if (closed) return;
          const updated = ctx.repos.addLiveSecondsUsed(profileId, ctx.now().toISOString().slice(0, 10), 1, LIVE_MODEL);
          secondsUsed = updated.liveSecondsUsed;
          sendJson(socket, {
            type: 'time',
            secondsUsed,
            secondsCap: LIVE_DAILY_SECONDS_CAP,
          });
          if (secondsUsed >= LIVE_DAILY_SECONDS_CAP) {
            sendJson(socket, { type: 'session_limit_reached' });
            cleanup(true, 'Daily live cap reached');
          }
        }, 1000);
      } catch (err) {
        starting = false;
        sendJson(socket, {
          type: 'error',
          message: `Could not connect to Gemini Live (${redactKey((err as Error).message)}).`,
        });
        cleanup(true, 'Connect failed');
      }
    };

    socket.on('message', (rawData: RawData, isBinary: boolean) => {
      if (closed) return;
      if (isBinary) {
        const chunk = rawDataToBuffer(rawData);
        if (upstream && chunk.length > 0) {
          upstream.sendPcm16k(chunk);
        }
        return;
      }
      try {
        const text = rawDataToBuffer(rawData).toString('utf8');
        const msg = JSON.parse(text) as LiveClientMessage;
        if (msg.type === 'start') {
          void startUpstream(msg.topic);
        } else if (msg.type === 'stop') {
          cleanup(true, 'Stopped by user');
        }
      } catch {
        sendJson(socket, { type: 'error', message: 'Invalid WebSocket control message.' });
      }
    });

    socket.on('close', () => cleanup(false));
    socket.on('error', () => cleanup(false));
  });
}
