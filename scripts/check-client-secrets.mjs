#!/usr/bin/env node
// NOTE(security): static guard for `npm run security:check`.
// Fails if any browser code touches localStorage/sessionStorage, or if an API key–shaped
// string (AIza... or AQ....) is hard-coded anywhere in the web client source or built bundle.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const targets = [join(root, 'apps/web/src'), join(root, 'apps/web/public'), join(root, 'apps/web/dist')];
const exts = new Set(['.ts', '.tsx', '.js', '.mjs', '.html']);
const storagePattern = /\b(localStorage|sessionStorage)\b/;
const keyPattern = /(?:AIza[0-9A-Za-z_-]{20,}|AQ\.[0-9A-Za-z_.-]{20,})/;

const failures = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else if (exts.has(extname(name))) {
      const text = readFileSync(full, 'utf8');
      text.split(/\r?\n/).forEach((line, i) => {
        if (storagePattern.test(line)) failures.push(`${full}:${i + 1} uses browser storage: ${line.trim().slice(0, 120)}`);
        if (keyPattern.test(line)) failures.push(`${full}:${i + 1} contains an API-key-shaped literal`);
      });
    }
  }
}
for (const t of targets) if (existsSync(t)) walk(t);

if (failures.length) {
  console.error('✗ Client secret/storage check failed:');
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}
console.log('✓ Client secret/storage check passed (zero localStorage/sessionStorage usage, zero hard-coded keys).');
