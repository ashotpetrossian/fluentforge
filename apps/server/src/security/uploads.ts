/**
 * Audio & backup upload guards (SPEC §5.2).
 *
 * NOTE(security): Enterprise antivirus / CDR content-disarm pipelines are intentionally omitted
 * because FluentForge accepts short local microphone clips exclusively from the single local
 * browser user on 127.0.0.1. Strict byte-size limits, magic-byte header verification (full
 * 12-byte WAV RIFF+WAVE check rejecting RIFF+WEBP spoofing), random UUID filenames, and
 * resolved-prefix containment are enforced instead.
 */
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, resolve, sep } from 'node:path';

export const MAX_AUDIO_BYTES = 4 * 1024 * 1024; // 4 MB
export const MAX_BACKUP_BYTES = 2 * 1024 * 1024; // 2 MB

export interface DetectedAudioFormat {
  ext: 'webm' | 'wav' | 'ogg';
  mimeType: 'audio/webm' | 'audio/wav' | 'audio/ogg';
}

/**
 * Verifies exact magic bytes:
 *  - WebM EBML: 1A 45 DF A3 at offset 0
 *  - WAV RIFF+WAVE: 52 49 46 46 at offset 0 AND 57 41 56 45 at offset 8 (rejects RIFF....WEBP!)
 *  - Ogg: 4F 67 67 53 at offset 0
 */
export function detectAudioFormat(buf: Buffer): DetectedAudioFormat | null {
  if (buf.length < 4) return null;

  // WebM EBML header: 1A 45 DF A3
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) {
    return { ext: 'webm', mimeType: 'audio/webm' };
  }

  // WAV full 12-byte RIFF....WAVE header
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x41 &&
    buf[10] === 0x56 &&
    buf[11] === 0x45
  ) {
    return { ext: 'wav', mimeType: 'audio/wav' };
  }

  // Ogg container header: OggS
  if (buf[0] === 0x4f && buf[1] === 0x67 && buf[2] === 0x67 && buf[3] === 0x53) {
    return { ext: 'ogg', mimeType: 'audio/ogg' };
  }

  return null;
}

/**
 * Validates that `filename` is a strict single-segment basename and that its resolved path stays
 * strictly inside `uploadDir + path.sep`. Throws on any traversal (`..`, `/`, `\`, NUL, absolute).
 */
export function resolveSafeUploadPath(uploadDir: string, filename: string): string {
  if (!filename || filename.includes('\0')) {
    throw new Error('Invalid upload filename.');
  }
  if (filename.includes('/') || filename.includes('\\') || filename.includes('..')) {
    throw new Error('Path traversal detected in upload filename.');
  }
  const base = basename(filename);
  if (base !== filename || base === '.' || base === '..') {
    throw new Error('Upload filename must be a plain basename.');
  }
  const resolvedDir = resolve(uploadDir);
  const resolvedTarget = resolve(resolvedDir, base);
  const prefix = resolvedDir.endsWith(sep) ? resolvedDir : `${resolvedDir}${sep}`;
  const isWin = process.platform === 'win32';
  const matches = isWin
    ? resolvedTarget.toLowerCase().startsWith(prefix.toLowerCase())
    : resolvedTarget.startsWith(prefix);
  if (!matches) {
    throw new Error('Resolved upload path escaped upload directory.');
  }
  return resolvedTarget;
}

export interface SavedAudioUpload {
  filePath: string;
  filename: string;
  format: DetectedAudioFormat;
}

export function saveValidatedAudioUpload(uploadDir: string, buffer: Buffer): SavedAudioUpload {
  if (buffer.length === 0) {
    throw new Error('Audio upload is empty.');
  }
  if (buffer.length > MAX_AUDIO_BYTES) {
    throw new Error(`Audio upload exceeds maximum size of ${MAX_AUDIO_BYTES} bytes.`);
  }
  const format = detectAudioFormat(buffer);
  if (!format) {
    throw new Error('Unsupported or spoofed audio format. Expected WebM, WAV (RIFF+WAVE), or Ogg.');
  }
  mkdirSync(uploadDir, { recursive: true });
  const filename = `${randomUUID()}.${format.ext}`;
  const filePath = resolveSafeUploadPath(uploadDir, filename);
  writeFileSync(filePath, buffer);
  return { filePath, filename, format };
}
