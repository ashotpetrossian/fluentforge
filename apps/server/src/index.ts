/**
 * FluentForge Localhost BFF entry point.
 * Enforces strict `HOST === '127.0.0.1'` binding (SPEC §5.2) before starting Fastify.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildApp } from './app';
import { assertLocalhostHost } from './security/host';

function loadDotEnvIfPresent(startDir: string): void {
  const candidates = [join(startDir, '.env'), resolve(startDir, '..', '..', '.env'), join(process.cwd(), '.env')];
  for (const file of candidates) {
    if (!existsSync(file)) continue;
    const raw = readFileSync(file, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
    break;
  }
}

async function main(): Promise<void> {
  const here = dirname(fileURLToPath(import.meta.url));
  const serverRoot = resolve(here, '..');
  loadDotEnvIfPresent(serverRoot);

  // Security gate: MUST throw if HOST is 0.0.0.0 or anything other than 127.0.0.1
  const host = assertLocalhostHost(process.env.HOST);
  const rawPort = Number(process.env.PORT ?? '4321');
  const port = Number.isInteger(rawPort) && rawPort > 0 && rawPort <= 65535 ? rawPort : 4321;

  const dataDir = process.env.FF_DATA_DIR ? resolve(process.env.FF_DATA_DIR) : join(serverRoot, '.data');
  const webDistDir = resolve(serverRoot, '..', 'web', 'dist');

  const built = await buildApp({
    dataDir,
    webDistDir,
    serverPort: port,
    logger: process.env.FF_LOG === '1',
  });

  await built.app.listen({ host, port });
  console.log(`FluentForge BFF listening on http://${host}:${port}`);

  let stopping = false;
  const shutdown = async (): Promise<void> => {
    if (stopping) {
      process.exit(0);
    }
    stopping = true;
    const forceTimer = setTimeout(() => {
      process.exit(0);
    }, 1500);
    forceTimer.unref();
    try {
      built.app.server.closeAllConnections?.();
      await built.close();
      console.log('FluentForge BFF stopped.');
    } finally {
      clearTimeout(forceTimer);
      process.exit(0);
    }
  };
  process.on('SIGINT', () => void shutdown());
  process.on('SIGTERM', () => void shutdown());
}

void main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
