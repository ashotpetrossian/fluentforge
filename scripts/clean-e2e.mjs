#!/usr/bin/env node
// Removes the isolated Playwright E2E data directory BEFORE Playwright starts the webServer
// so SQLite never hits Windows EBUSY file locks during globalSetup.
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
rmSync(join(root, 'apps', 'server', '.data-e2e'), { recursive: true, force: true });
