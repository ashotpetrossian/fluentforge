import { useEffect, useMemo, useRef, useState } from 'react';

/** Live `prefers-reduced-motion: reduce` flag. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** "1".."9" → 0..8, anything else → -1. */
export function digitIndex(key: string): number {
  return /^[1-9]$/.test(key) ? Number(key) - 1 : -1;
}

export interface GameKeyOptions {
  /** Also receive keys typed into inputs/textareas (default false). */
  allowInInputs?: boolean;
}

/**
 * Window-level keyboard controls while `active`. Ignores modifier chords, keys typed into form
 * fields, and Enter/Space on focused buttons (the native click already handles those).
 */
export function useGameKeys(handler: (e: KeyboardEvent) => void, active = true, options?: GameKeyOptions): void {
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  });
  const allowInInputs = options?.allowInInputs ?? false;
  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const t = e.target instanceof HTMLElement ? e.target : null;
      const tag = t?.tagName ?? '';
      if (!allowInInputs && (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable)) return;
      if ((e.key === 'Enter' || e.key === ' ') && (tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY')) return;
      ref.current(e);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, allowInInputs]);
}

export interface Timers {
  after: (ms: number, fn: () => void) => number;
  clearAll: () => void;
}

/** setTimeout wrapper whose pending timers are cleared on unmount. */
export function useTimers(): Timers {
  const ids = useRef<Set<number>>(new Set());
  useEffect(() => {
    const set = ids.current;
    return () => {
      set.forEach((id) => window.clearTimeout(id));
      set.clear();
    };
  }, []);
  return useMemo<Timers>(
    () => ({
      after(ms, fn) {
        const set = ids.current;
        const id = window.setTimeout(() => {
          set.delete(id);
          fn();
        }, ms);
        set.add(id);
        return id;
      },
      clearAll() {
        ids.current.forEach((id) => window.clearTimeout(id));
        ids.current.clear();
      },
    }),
    [],
  );
}

/** Always-current reference to a value (for callbacks fired from timers / rAF). */
export function useLatest<T>(value: T): { readonly current: T } {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  });
  return ref;
}

export interface CountdownControls {
  /** Fraction elapsed, 0…1. */
  progress: () => number;
  elapsedMs: () => number;
}

/**
 * rAF-driven per-item countdown that never re-renders: `onFrame(p)` lets the caller mutate
 * styles through refs; `onExpire` fires once when p reaches 1. Paused while `running` is false.
 */
export function useFrameCountdown(
  durationMs: number,
  running: boolean,
  onFrame: (p: number) => void,
  onExpire: () => void,
): CountdownControls {
  const elapsed = useRef(0);
  const runningRef = useLatest(running);
  const frameRef = useLatest(onFrame);
  const expireRef = useLatest(onExpire);
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let fired = false;
    const loop = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (runningRef.current) elapsed.current += dt;
      const p = Math.min(1, elapsed.current / durationMs);
      frameRef.current(p);
      if (p >= 1 && !fired) {
        fired = true;
        expireRef.current();
        return;
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [durationMs, runningRef, frameRef, expireRef]);
  return useMemo<CountdownControls>(
    () => ({
      progress: () => Math.min(1, elapsed.current / durationMs),
      elapsedMs: () => elapsed.current,
    }),
    [durationMs],
  );
}
