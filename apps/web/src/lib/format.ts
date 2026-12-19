/** Small pure helpers shared across screens. */
import type { Intent, Mistake } from '@fluentforge/curriculum';

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function pct(correct: number, total: number): number {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Normalise a typed answer for forgiving comparison (spaces, curly quotes, final punctuation). */
export function normalizeAnswer(text: string): string {
  return text
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?]+$/, '')
    .trim();
}

export function sameAnswer(a: string, b: string, caseSensitive = true): boolean {
  const x = normalizeAnswer(a);
  const y = normalizeAnswer(b);
  return caseSensitive ? x === y : x.toLowerCase() === y.toLowerCase();
}

export function countWords(text: string): number {
  const m = text.trim().match(/[\p{L}\p{N}'’-]+/gu);
  return m ? m.length : 0;
}

export function countSentences(text: string): number {
  const t = text.trim();
  if (!t) return 0;
  return t.split(/(?<=[.!?])\s+|\n+/).filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
}

/** "2026-11-25T10:00:00Z" → "due now" / "in 3d" / "in 5h" / "in 12m". */
export function relativeDue(iso: string, now: number = Date.now()): string {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return '—';
  const diff = t - now;
  if (diff <= 0) return 'due now';
  const min = Math.round(diff / 60_000);
  if (min < 60) return `in ${Math.max(1, min)}m`;
  const h = Math.round(min / 60);
  if (h < 48) return `in ${h}h`;
  const d = Math.round(h / 24);
  if (d < 60) return `in ${d}d`;
  return `in ${Math.round(d / 30)}mo`;
}

export function isDue(iso: string, now: number = Date.now()): boolean {
  const t = Date.parse(iso);
  return !Number.isNaN(t) && t <= now;
}

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Clamp mistakes to the AttemptSchema limits (non-empty, ≤200/300 chars, ≤50, wrong ≠ right). */
export function sanitizeMistakes(mistakes: readonly Mistake[]): Mistake[] {
  const seen = new Set<string>();
  const out: Mistake[] = [];
  for (const m of mistakes) {
    const wrong = (m.wrong ?? '').trim().slice(0, 200);
    const right = (m.right ?? '').trim().slice(0, 200);
    if (!wrong || !right || wrong === right) continue;
    const key = `${wrong.toLowerCase()}→${right.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const clean: Mistake = { wrong, right };
    if (m.note) clean.note = m.note.slice(0, 300);
    if (m.lensId) clean.lensId = m.lensId.slice(0, 80);
    out.push(clean);
    if (out.length >= 50) break;
  }
  return out;
}

/** Click-to-Save collocation → a cloze front ("team ___") and the full phrase as the back. */
export function collocationCloze(phrase: string): string {
  const words = phrase.trim().split(/\s+/);
  if (words.length <= 1) {
    const w = words[0] ?? '';
    return w.length > 3 ? `${w.slice(0, 2)}${'_'.repeat(w.length - 2)}` : '___';
  }
  return [...words.slice(0, -1), '___'].join(' ');
}

/** The sentence in `text` that contains `phrase` (case-insensitive), for context notes. */
export function sentenceContaining(text: string, phrase: string): string | undefined {
  const lower = phrase.toLowerCase();
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .find((s) => s.toLowerCase().includes(lower));
}

export const INTENT_LABELS: Record<Intent, string> = {
  self_intro: 'Self-introduction',
  present_routine: 'Routine · Present Simple',
  present_now: 'Right now · Present Continuous',
  past_story: 'Past story · Past Simple',
  experience: 'Experience · Present Perfect',
  future_goal: 'Future goal · going to / will',
  hypothetical: 'Hypothetical · would + verb',
  opinion: 'Opinion · I think… because…',
  polite_request: 'Polite request · Could you…?',
  comparison: 'Comparison · -er than / more…',
  process: 'Process · first, then, finally',
  interview: 'Interview · STAR story',
};
