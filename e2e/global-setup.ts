import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export default async function globalSetup(): Promise<void> {
  // Data cleanup happens in scripts/clean-e2e.mjs BEFORE Playwright spawns webServer,
  // avoiding Windows SQLite EBUSY locks. Here we simply confirm the production bundle exists.
  const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const serverDist = resolve(projectRoot, 'apps/server/dist/index.js');
  if (!existsSync(serverDist)) {
    throw new Error('Missing apps/server/dist/index.js — run `npm run build` before Playwright.');
  }
}
