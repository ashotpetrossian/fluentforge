import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  platform: 'node',
  target: 'node22',
  noExternal: [/^@fluentforge\//],
  external: ['node:sqlite'],
  clean: true,
  sourcemap: true,
});
