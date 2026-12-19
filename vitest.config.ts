import { defineConfig } from 'vitest/config';

// Root Vitest entry: `npm test` runs every workspace project.
export default defineConfig({
  test: {
    projects: ['packages/curriculum', 'apps/server', 'apps/web'],
  },
});
