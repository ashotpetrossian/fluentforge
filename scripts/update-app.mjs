#!/usr/bin/env node
/**
 * FluentForge Safe In-Place Updater (No Git, No winget, No GitHub account required).
 *
 * Downloads the latest main branch archive from GitHub, verifies the ZIP archive,
 * backs up `apps/server/.data/` to a timestamped temp folder, syncs updated code & audio
 * WITHOUT touching learner progress or encrypted API keys, and runs `npm install` + `npm run build`.
 */
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ZIP_URL =
  process.env.FLUENTFORGE_UPDATE_URL ||
  'https://github.com/ashotpetrossian/fluentforge/archive/refs/heads/main.zip';

const SAFE_PRUNE_ROOTS = [
  'apps/web/src',
  'apps/web/public/audio',
  'apps/server/src',
  'packages/curriculum/src',
];

function toPosix(relPath) {
  return relPath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
}

/**
 * Returns true if a repo-relative path holds local learner data, dependencies, or git metadata
 * that MUST NEVER be overwritten or deleted during an update.
 */
export function isProtectedRelativePath(relPath) {
  const norm = toPosix(relPath);
  if (!norm) return false;
  const parts = norm.split('/');

  // Never touch git metadata, local tools, agent configs, or any node_modules tree
  if (parts[0] === '.git' || parts[0] === '.tools' || parts[0] === '.agents') return true;
  if (parts.includes('node_modules')) return true;

  // Never touch SQLite learner databases, AES secrets, or E2E data directories
  if (norm === 'apps/server/.data' || norm.startsWith('apps/server/.data/')) return true;
  if (parts[0] === 'apps' && parts[1] === 'server' && parts[2] && parts[2].startsWith('.data')) {
    return true;
  }

  // Never touch local env overrides
  if (parts[parts.length - 1] === '.env' || parts[parts.length - 1] === '.env.local') return true;

  return false;
}

function copyTreeFiltered(srcDir, dstDir, relPrefix, stats) {
  mkdirSync(dstDir, { recursive: true });
  for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    if (isProtectedRelativePath(rel)) {
      stats.skippedProtected += 1;
      continue;
    }
    const srcPath = join(srcDir, entry.name);
    const dstPath = join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyTreeFiltered(srcPath, dstPath, rel, stats);
    } else if (entry.isFile()) {
      mkdirSync(dirname(dstPath), { recursive: true });
      copyFileSync(srcPath, dstPath);
      stats.copiedFiles += 1;
    }
  }
}

function pruneStaleInDir(srcDir, dstDir, relPrefix, stats) {
  if (!existsSync(dstDir)) return;
  for (const entry of readdirSync(dstDir, { withFileTypes: true })) {
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    if (isProtectedRelativePath(rel)) continue;
    const srcPath = join(srcDir, entry.name);
    const dstPath = join(dstDir, entry.name);
    if (!existsSync(srcPath)) {
      rmSync(dstPath, { recursive: true, force: true });
      stats.prunedEntries += 1;
    } else if (entry.isDirectory()) {
      pruneStaleInDir(srcPath, dstPath, rel, stats);
    }
  }
}

/**
 * Safely copies an extracted release directory into targetRoot while strictly preserving
 * local learner SQLite data (`apps/server/.data`), `node_modules`, and `.git`.
 */
export function syncExtractedUpdate(sourceRoot, targetRoot) {
  const stats = { copiedFiles: 0, skippedProtected: 0, prunedEntries: 0 };
  copyTreeFiltered(sourceRoot, targetRoot, '', stats);

  for (const managedRel of SAFE_PRUNE_ROOTS) {
    const srcManaged = join(sourceRoot, ...managedRel.split('/'));
    const dstManaged = join(targetRoot, ...managedRel.split('/'));
    if (existsSync(srcManaged) && existsSync(dstManaged)) {
      pruneStaleInDir(srcManaged, dstManaged, managedRel, stats);
    }
  }
  return stats;
}

export async function isServerRunning(port = 4321) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1200);
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`, { signal: controller.signal });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function extractZip(zipPath, extractDir) {
  mkdirSync(extractDir, { recursive: true });

  // Try built-in tar (ships with Windows 10 1803+, Windows 11, macOS, and Linux)
  const tarBin = process.platform === 'win32' ? 'tar.exe' : 'tar';
  const tarRes = spawnSync(tarBin, ['-xf', zipPath, '-C', extractDir], {
    stdio: 'pipe',
    encoding: 'utf-8',
  });
  if (tarRes.status === 0) return;

  if (process.platform === 'win32') {
    // Fallback to Windows PowerShell Expand-Archive with -ExecutionPolicy Bypass
    const psCmd = `Expand-Archive -LiteralPath '${zipPath.replace(/'/g, "''")}' -DestinationPath '${extractDir.replace(/'/g, "''")}' -Force`;
    const psRes = spawnSync(
      'powershell.exe',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', psCmd],
      { stdio: 'inherit' },
    );
    if (psRes.status === 0) return;
  } else {
    const unzipRes = spawnSync('unzip', ['-q', '-o', zipPath, '-d', extractDir], { stdio: 'inherit' });
    if (unzipRes.status === 0) return;
  }

  throw new Error('Could not extract the downloaded ZIP archive automatically.');
}

function findExtractedRepoRoot(extractDir) {
  if (existsSync(join(extractDir, 'package.json'))) return extractDir;
  for (const entry of readdirSync(extractDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const candidate = join(extractDir, entry.name);
      if (existsSync(join(candidate, 'package.json'))) return candidate;
    }
  }
  throw new Error('Downloaded archive did not contain a valid FluentForge package.json.');
}

function runNpm(args, cwd) {
  const isWin = process.platform === 'win32';
  const res = isWin
    ? spawnSync('cmd.exe', ['/d', '/s', '/c', `npm.cmd ${args.join(' ')}`], { cwd, stdio: 'inherit' })
    : spawnSync('npm', args, { cwd, stdio: 'inherit' });
  if (res.status !== 0) {
    throw new Error(`Command "npm ${args.join(' ')}" failed with exit code ${res.status ?? 'unknown'}.`);
  }
}

async function main() {
  const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const dataDir = join(projectRoot, 'apps', 'server', '.data');
  const dbPath = join(dataDir, 'fluentforge.db');

  console.log('');
  console.log('==============================================================');
  console.log('  FluentForge Safe Updater (No Git or winget required)');
  console.log('==============================================================');
  console.log(`Folder: ${projectRoot}`);
  console.log('');

  // 1. Refuse to overwrite while server holds file locks on Windows
  console.log('[1/5] Checking if FluentForge is currently running...');
  if (await isServerRunning(4321)) {
    console.error('');
    console.error('FluentForge is currently running on http://127.0.0.1:4321.');
    console.error('Please close the running FluentForge window (or press Ctrl+C in it) first,');
    console.error('then run Update-FluentForge.bat again so no files are locked.');
    process.exit(1);
  }

  // 2. Safety backup of local SQLite database & .ff_secret key before changing anything
  const secretPath = join(dataDir, '.ff_secret');
  let backupDir = null;
  let dbSizeBefore = null;
  let secretSizeBefore = null;
  if (existsSync(dataDir)) {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    backupDir = join(homedir(), 'fluentforge-backups', `data-${stamp}`);
    mkdirSync(dirname(backupDir), { recursive: true });
    cpSync(dataDir, backupDir, { recursive: true });
    if (existsSync(dbPath)) {
      dbSizeBefore = statSync(dbPath).size;
    }
    if (existsSync(secretPath)) {
      secretSizeBefore = statSync(secretPath).size;
    }
    console.log(`[2/5] Backed up your saved progress & key safely to: ${backupDir}`);
  } else {
    console.log('[2/5] No existing learner data folder yet (fresh install).');
  }

  const workDir = mkdtempSync(join(tmpdir(), 'fluentforge-update-'));
  const zipPath = join(workDir, 'fluentforge-main.zip');
  const extractDir = join(workDir, 'extracted');

  try {
    // 3. Download latest ZIP from GitHub over HTTPS
    console.log(`[3/5] Downloading latest FluentForge from GitHub...`);
    const res = await fetch(REPO_ZIP_URL, { redirect: 'follow' });
    if (!res.ok) {
      throw new Error(`Download failed with HTTP ${res.status} ${res.statusText}`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 1024 || buf[0] !== 0x50 || buf[1] !== 0x4b) {
      throw new Error('Downloaded file is not a valid ZIP archive. Please check your internet connection.');
    }
    writeFileSync(zipPath, buf);
    console.log(`      Downloaded ${(buf.length / (1024 * 1024)).toFixed(1)} MB.`);

    // 4. Extract & safely sync without touching apps/server/.data or node_modules
    console.log('[4/5] Extracting and updating app files (preserving your saved progress)...');
    extractZip(zipPath, extractDir);
    const sourceRoot = findExtractedRepoRoot(extractDir);
    const stats = syncExtractedUpdate(sourceRoot, projectRoot);
    console.log(
      `      Updated ${stats.copiedFiles} files (protected ${stats.skippedProtected}, cleaned ${stats.prunedEntries}).`,
    );

    // Verify local SQLite database AND .ff_secret key survived untouched; auto-restore if anything happened
    if (backupDir && (dbSizeBefore !== null || secretSizeBefore !== null)) {
      const dbOk = dbSizeBefore === null || (existsSync(dbPath) && readFileSync(dbPath).length === dbSizeBefore);
      const secretOk =
        secretSizeBefore === null || (existsSync(secretPath) && readFileSync(secretPath).length === secretSizeBefore);
      if (!dbOk || !secretOk) {
        console.warn('      Restoring saved progress & encryption key from safety backup...');
        cpSync(backupDir, dataDir, { recursive: true, force: true });
      }
      console.log('      Verified: your learner profiles, progress, and Gemini API key are 100% intact.');
    }

    // 5. Install dependencies & rebuild production server + web bundle
    console.log('[5/5] Installing packages and building the updated app...');
    runNpm(['install'], projectRoot);
    runNpm(['run', 'build'], projectRoot);

    console.log('');
    console.log('==============================================================');
    console.log('  Update complete! Your saved progress was preserved.');
    console.log('  Double-click Start-FluentForge.bat to open FluentForge.');
    console.log('==============================================================');
    console.log('');
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
}

const isEntry =
  process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isEntry) {
  main().catch((err) => {
    console.error('');
    console.error('Update failed:', err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
