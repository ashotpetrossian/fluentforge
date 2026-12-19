/**
 * Cryptographic helpers built exclusively on Node's built-in `node:crypto` (zero native C++ deps).
 *
 * NOTE(security): FluentForge is a single-user localhost (127.0.0.1) personal study app.
 * Enterprise identity controls (external OAuth/OIDC, hardware MFA, HIBP leaked-password
 * network lookups, and cloud KMS envelope encryption) are intentionally omitted to keep the
 * app 100% offline-capable and zero-account while still applying strong local cryptography
 * (scrypt passphrase hashing + AES-256-GCM key storage + constant-time comparisons).
 */
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_KEYLEN = 64;
const SCRYPT_SALT_BYTES = 16;

const AES_ALGO = 'aes-256-gcm';
const AES_IV_BYTES = 12;

export function generateToken(bytes = 32): string {
  return randomBytes(bytes).toString('base64url');
}

export function sha256Hex(value: string | Buffer): string {
  return createHash('sha256').update(value).digest('hex');
}

export function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Hashes an optional local profile passphrase using Node built-in `scrypt`
 * (16-byte random salt, N=16384, r=8, p=1).
 */
export function hashPassphrase(passphrase: string): string {
  const salt = randomBytes(SCRYPT_SALT_BYTES);
  const derived = scryptSync(passphrase, salt, SCRYPT_KEYLEN, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString('hex')}$${derived.toString('hex')}`;
}

export function verifyPassphrase(passphrase: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const n = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(p) || n < 1024) return false;
  const salt = Buffer.from(parts[4], 'hex');
  const expected = Buffer.from(parts[5], 'hex');
  if (salt.length < 8 || expected.length < 16) return false;
  const actual = scryptSync(passphrase, salt, expected.length, { N: n, r, p });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export interface ResolvedEncryptionKey {
  key: Buffer;
  source: 'env' | 'file' | 'ephemeral';
  warning?: string;
}

/**
 * Resolves the 32-byte AES-256-GCM key in priority order (SPEC §5.2):
 *  1. `SESSION_SECRET` environment variable
 *  2. `<dataDir>/.ff_secret` (0600 file created once on disk)
 *  3. Ephemeral `crypto.randomBytes(32)` fallback with warning
 */
export function resolveEncryptionKey(dataDir: string, envSecret?: string): ResolvedEncryptionKey {
  const trimmedEnv = envSecret?.trim();
  if (trimmedEnv && trimmedEnv.length > 0) {
    return {
      key: createHash('sha256').update(trimmedEnv, 'utf8').digest(),
      source: 'env',
    };
  }

  const secretPath = join(dataDir, '.ff_secret');
  try {
    if (existsSync(secretPath)) {
      const raw = readFileSync(secretPath, 'utf8').trim();
      if (raw.length >= 32) {
        return {
          key: createHash('sha256').update(raw, 'utf8').digest(),
          source: 'file',
        };
      }
    }
    mkdirSync(dataDir, { recursive: true });
    const generated = randomBytes(32).toString('hex');
    writeFileSync(secretPath, `${generated}\n`, { encoding: 'utf8', mode: 0o600 });
    try {
      chmodSync(secretPath, 0o600);
    } catch {
      // Windows NTFS ignores POSIX chmod; file remains scoped to user profile.
    }
    return {
      key: createHash('sha256').update(generated, 'utf8').digest(),
      source: 'file',
    };
  } catch (err) {
    const warning = `Could not persist ${secretPath} (${(err as Error).message}); using ephemeral AES key. Stored API keys will require re-entry after restart.`;
    return {
      key: randomBytes(32),
      source: 'ephemeral',
      warning,
    };
  }
}

export function encryptSecret(plaintext: string, key: Buffer): string {
  const iv = randomBytes(AES_IV_BYTES);
  const cipher = createCipheriv(AES_ALGO, key, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `v1:${iv.toString('base64')}:${authTag.toString('base64')}:${ciphertext.toString('base64')}`;
}

/**
 * Decrypts an AES-256-GCM secret. Returns `null` if the key rotated or ciphertext is corrupt
 * so the BFF can surface `keyNeedsReentry: true` cleanly instead of crashing.
 */
export function decryptSecret(encoded: string, key: Buffer): string | null {
  try {
    const parts = encoded.split(':');
    if (parts.length !== 4 || parts[0] !== 'v1') return null;
    const iv = Buffer.from(parts[1], 'base64');
    const authTag = Buffer.from(parts[2], 'base64');
    const ciphertext = Buffer.from(parts[3], 'base64');
    if (iv.length !== AES_IV_BYTES || authTag.length !== 16) return null;
    const decipher = createDecipheriv(AES_ALGO, key, iv);
    decipher.setAuthTag(authTag);
    const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return plaintext.toString('utf8');
  } catch {
    return null;
  }
}

/** Masks an API key for UI display (e.g. "AIza••••8fQ"). Never exposes raw middle characters. */
export function maskApiKey(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length <= 8) return '••••';
  return `${trimmed.slice(0, 4)}••••${trimmed.slice(-3)}`;
}
