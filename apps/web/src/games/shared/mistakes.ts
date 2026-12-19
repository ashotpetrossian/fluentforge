/** Error Vault capture helpers (pure). Limits mirror MistakeSchema in @fluentforge/curriculum. */
import type { Mistake } from '@fluentforge/curriculum';

function clip(s: string, max: number): string {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}

export function makeMistake(wrong: string, right: string, note?: string, lensId?: string): Mistake {
  const m: Mistake = {
    wrong: clip(wrong, 200) || '(no answer)',
    right: clip(right, 200) || '(see note)',
  };
  if (note && note.trim()) m.note = clip(note, 300);
  if (lensId && lensId.trim()) m.lensId = lensId.trim().slice(0, 80);
  return m;
}

const keyOf = (m: Mistake): string => `${m.wrong.toLowerCase()}\u2192${m.right.toLowerCase()}`;

/** Append unless an identical wrong→right pair is already captured (or the cap is reached). */
export function mergeMistake(list: readonly Mistake[], m: Mistake, cap = 60): Mistake[] {
  if (list.length >= cap || list.some((x) => keyOf(x) === keyOf(m))) return list.slice();
  return [...list, m];
}
