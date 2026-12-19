/** Sound-Spelling X-Ray: parse combining strikethrough (U+0336) into struck / plain runs. */
export interface XRayRun {
  text: string;
  struck: boolean;
}

const STRIKE = '\u0336';

export function parseStrike(text: string): XRayRun[] {
  const chars = Array.from(text);
  const runs: XRayRun[] = [];
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i]!;
    if (c === STRIKE) continue;
    const struck = chars[i + 1] === STRIKE;
    const last = runs[runs.length - 1];
    if (last && last.struck === struck) last.text += c;
    else runs.push({ text: c, struck });
  }
  return runs;
}

/** Build a struck word, e.g. strike("wh") → "w̶h̶". */
export function strike(text: string): string {
  return Array.from(text)
    .map((c) => c + STRIKE)
    .join('');
}

/** Stress dots "● · ·" → boolean[] (true = stressed syllable). */
export function parseStress(stress: string): boolean[] {
  return stress
    .split(/\s+/)
    .filter(Boolean)
    .map((d) => d === '●');
}
