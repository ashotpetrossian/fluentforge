import { defineProject } from 'vitest/config';

// Web unit tests: pure helpers only (diff, PCM math, API client CSRF header…), Node environment.
export default defineProject({
  test: {
    name: 'web',
    environment: 'node',
    include: ['test/**/*.test.ts', 'src/**/*.test.ts'],
  },
});
