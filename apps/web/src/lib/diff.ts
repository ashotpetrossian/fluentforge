/** Word-level inline diff (LCS) for the Writing workshop: original → improved version. */
export type DiffOp = { type: 'same' | 'add' | 'del'; text: string };

const TOKEN_RE = /\s+|[\p{L}\p{N}'’-]+|[^\s\p{L}\p{N}]/gu;

export function tokenize(text: string): string[] {
  return text.match(TOKEN_RE) ?? [];
}

const MAX_CELLS = 2_000_000;

function push(ops: DiffOp[], type: DiffOp['type'], text: string): void {
  if (!text) return;
  const last = ops[ops.length - 1];
  if (last && last.type === type) last.text += text;
  else ops.push({ type, text });
}

/**
 * Diff two strings at word granularity. Whitespace-only differences are treated as equal so the
 * view focuses on real edits. Returns merged runs of same/add/del text.
 */
export function diffWords(original: string, improved: string): DiffOp[] {
  const a = tokenize(original);
  const b = tokenize(improved);
  const ops: DiffOp[] = [];
  if (a.length * b.length > MAX_CELLS) {
    push(ops, 'del', original);
    push(ops, 'add', improved);
    return ops;
  }
  const eq = (x: string, y: string) => x === y || (/^\s+$/.test(x) && /^\s+$/.test(y));
  const n = a.length;
  const m = b.length;
  // lcs[i][j] = LCS length of a[i..] and b[j..]
  const lcs: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    const row = lcs[i]!;
    const below = lcs[i + 1]!;
    for (let j = m - 1; j >= 0; j--) {
      row[j] = eq(a[i]!, b[j]!) ? below[j + 1]! + 1 : Math.max(below[j]!, row[j + 1]!);
    }
  }
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (eq(a[i]!, b[j]!)) {
      push(ops, 'same', b[j]!);
      i++;
      j++;
    } else if (lcs[i + 1]![j]! >= lcs[i]![j + 1]!) {
      push(ops, 'del', a[i]!);
      i++;
    } else {
      push(ops, 'add', b[j]!);
      j++;
    }
  }
  while (i < n) push(ops, 'del', a[i++]!);
  while (j < m) push(ops, 'add', b[j++]!);
  return ops;
}

/** Number of changed (added or deleted) non-space tokens. */
export function changeCount(ops: DiffOp[]): number {
  return ops.filter((o) => o.type !== 'same' && o.text.trim().length > 0).length;
}
