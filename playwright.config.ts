import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

// Ensure Playwright's loopback health probe never routes through a corporate/local HTTP proxy.
process.env.NO_PROXY = [process.env.NO_PROXY, '127.0.0.1', 'localhost'].filter(Boolean).join(',');

const PROJECT_ROOT = dirname(fileURLToPath(import.meta.url));
const E2E_PORT = process.env.PLAYWRIGHT_PORT ?? '4321';
const E2E_URL = `http://127.0.0.1:${E2E_PORT}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  globalSetup: './e2e/global-setup.ts',
  reporter: [['list']],
  use: {
    baseURL: E2E_URL,
    permissions: ['microphone'],
    acceptDownloads: true,
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: {
          args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'],
        },
      },
    },
  ],
  webServer: {
    command: 'node --disable-warning=ExperimentalWarning apps/server/dist/index.js',
    cwd: PROJECT_ROOT,
    url: `${E2E_URL}/api/health`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      FF_DATA_DIR: resolve(PROJECT_ROOT, 'apps/server/.data-e2e'),
      PORT: E2E_PORT,
      HOST: '127.0.0.1',
    },
  },
});
