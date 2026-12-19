/**
 * Zero-native-compile SQLite wrapper over Node 22's built-in `node:sqlite` (`DatabaseSync`).
 *
 * NOTE(security): FluentForge runs as a single-user localhost (127.0.0.1) application with a
 * local file database under `apps/server/.data/`. Enterprise client-server database controls
 * such as DB network mTLS, connection-pool IAM roles, and external secrets-manager DB rotation
 * are intentionally omitted because there is no network-reachable database server.
 */
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export type SqlValue = string | number | null | Uint8Array;

export interface SqlRunResult {
  changes: number | bigint;
  lastInsertRowid: number | bigint;
}

export interface SqliteStatement {
  run(...params: SqlValue[]): SqlRunResult;
  get(...params: SqlValue[]): Record<string, unknown> | undefined;
  all(...params: SqlValue[]): Record<string, unknown>[];
}

export interface SqliteDatabase {
  exec(sql: string): void;
  prepare(sql: string): SqliteStatement;
  close(): void;
}

interface NodeSqliteModule {
  DatabaseSync: new (location: string) => SqliteDatabase;
}

type ProcessWithBuiltin = typeof process & {
  getBuiltinModule?: (id: string) => unknown;
};

let cachedSqliteModule: NodeSqliteModule | null = null;

async function loadNodeSqlite(): Promise<NodeSqliteModule> {
  if (cachedSqliteModule) return cachedSqliteModule;
  const proc = process as ProcessWithBuiltin;
  if (typeof proc.getBuiltinModule === 'function') {
    const mod = proc.getBuiltinModule('node:sqlite') as NodeSqliteModule | undefined;
    if (mod?.DatabaseSync) {
      cachedSqliteModule = mod;
      return mod;
    }
  }
  const mod = (await import('node:sqlite')) as unknown as NodeSqliteModule;
  if (!mod?.DatabaseSync) {
    throw new Error('Node 22+ built-in node:sqlite (DatabaseSync) is required to run FluentForge.');
  }
  cachedSqliteModule = mod;
  return mod;
}

export async function openSqliteDatabase(filePath: string): Promise<SqliteDatabase> {
  if (filePath !== ':memory:') {
    mkdirSync(dirname(filePath), { recursive: true });
  }
  const { DatabaseSync } = await loadNodeSqlite();
  const db = new DatabaseSync(filePath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');
  return db;
}

export function runInTransaction<T>(db: SqliteDatabase, fn: () => T): T {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}
