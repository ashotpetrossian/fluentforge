/**
 * Deterministic seeded randomness for games (pure, no DOM).
 * Every round shuffles with a seed derived from the item ids + round number, so a round is
 * reproducible (tests, bug reports) yet different on "Play again".
 */

export type Rng = () => number;

/** FNV-1a 32-bit string hash → unsigned int. */
export function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Mulberry32 PRNG: fast, good enough for gameplay, returns floats in [0, 1). */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates shuffle into a new array (input untouched). */
export function shuffleWith<T>(items: readonly T[], rng: Rng): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

export function seededShuffle<T>(items: readonly T[], seed: number | string): T[] {
  const s = typeof seed === 'number' ? seed >>> 0 : hashSeed(seed);
  return shuffleWith(items, mulberry32(s));
}

/** Pick `n` distinct elements (order randomised). */
export function pickN<T>(items: readonly T[], n: number, rng: Rng): T[] {
  return shuffleWith(items, rng).slice(0, Math.max(0, n));
}

/** Seed for one round of a game. */
export function roundSeed(ids: readonly string[], round: number): number {
  return hashSeed(`${ids.join('|')}#${round}`);
}

/** Per-item salt so each item's options shuffle independently but deterministically. */
export function itemSeed(roundSeedValue: number, itemId: string): number {
  return (roundSeedValue ^ hashSeed(itemId)) >>> 0;
}
