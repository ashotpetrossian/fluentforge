import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// NOTE(security): FluentForge is a single-machine app. The dev server binds to 127.0.0.1 only and
// refuses any other HOST value (e.g. HOST=0.0.0.0) so it is never exposed on the LAN.
const LOOPBACK = '127.0.0.1';
const requestedHost = process.env.HOST;
if (requestedHost && requestedHost !== LOOPBACK) {
  throw new Error(`FluentForge web: refusing to bind to HOST=${requestedHost}. Only ${LOOPBACK} is allowed.`);
}

const BFF = 'http://127.0.0.1:4321';

export default defineConfig({
  plugins: [react()],
  server: {
    host: LOOPBACK,
    port: 5173,
    strictPort: true,
    proxy: {
      // Same-origin proxy to the Fastify BFF (cookies stay SameSite=Strict, Origin is preserved).
      '/api': { target: BFF, changeOrigin: false },
      '/ws': { target: 'ws://127.0.0.1:4321', ws: true, changeOrigin: false },
    },
  },
  preview: {
    host: LOOPBACK,
    port: 4173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Never inline assets as data: URIs (fonts must load from 'self' under the strict CSP).
    assetsInlineLimit: 0,
    sourcemap: false,
    target: 'es2022',
    chunkSizeWarningLimit: 1500,
  },
});
