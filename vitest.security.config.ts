import { defineConfig } from 'vitest/config';

// `npm run security:check` — runs only the hardened-BFF security suite.
export default defineConfig({
  test: {
    include: ['apps/server/test/security/**/*.test.ts'],
    environment: 'node',
    pool: 'forks',
    testTimeout: 30_000,
  },
});
