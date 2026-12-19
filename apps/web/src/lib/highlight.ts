/** Text segmentation for Click-to-Save collocations and Pattern Spotter highlights. */
export interface Mark {
  phrase: string;
  kind: 'collocation' | 'pattern' | 'signal';
  caseSensitive: boolean;
}

export interface Segment {
  text: string;
  mark?: Mark;
}

const isWordChar = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);

interface Range {
  start: number;
  end: number;
  mark: Mark;
}

/**
 * Split `text` into plain and marked segments. All (word-bounded) occurrences of every mark are
 * found; overlaps are resolved by earliest start, then longest match.
 */
export function segmentText(text: string, marks: readonly Mark[]): Segment[] {
  const ranges: Range[] = [];
  const lowerText = text.toLowerCase();
  for (const mark of marks) {
    const phrase = mark.phrase.trim();
    if (!phrase) continue;
    const hay = mark.caseSensitive ? text : lowerText;
    const needle = mark.caseSensitive ? phrase : phrase.toLowerCase();
    let from = 0;
    while (from <= hay.length) {
      const idx = hay.indexOf(needle, from);
      if (idx < 0) break;
      const end = idx + needle.length;
      const boundedLeft = !isWordChar(needle[0]) || !isWordChar(text[idx - 1]);
      const boundedRight = !isWordChar(needle[needle.length - 1]) || !isWordChar(text[end]);
      if (boundedLeft && boundedRight) ranges.push({ start: idx, end, mark });
      from = idx + Math.max(1, needle.length);
    }
  }
  ranges.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const chosen: Range[] = [];
  let cursor = 0;
  for (const r of ranges) {
    if (r.start >= cursor) {
      chosen.push(r);
      cursor = r.end;
    }
  }
  const out: Segment[] = [];
  let pos = 0;
  for (const r of chosen) {
    if (r.start > pos) out.push({ text: text.slice(pos, r.start) });
    out.push({ text: text.slice(r.start, r.end), mark: r.mark });
    pos = r.end;
  }
  if (pos < text.length) out.push({ text: text.slice(pos) });
  return out;
}

/** Split a reading into paragraphs (blank-line separated). */
export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
