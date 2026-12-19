/**
 * Tiny shared connection state (REQ-03).
 * The ConnectionGuard pings the local server; lessons listen so they can re-send
 * any unsaved answers the moment FluentForge is running again.
 */
type Listener = (online: boolean) => void;

let online = true;
let lastSavedAt: Date | null = null;
const listeners = new Set<Listener>();
let checker: (() => void) | null = null;

export function isOnline(): boolean {
  return online;
}

export function setOnline(value: boolean): void {
  if (value === online) return;
  online = value;
  listeners.forEach((l) => l(value));
}

export function onConnectionChange(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function registerConnectionChecker(fn: (() => void) | null): void {
  checker = fn;
}

/** Ask the guard to check the server right now (e.g. after a failed save). */
export function requestConnectionCheck(): void {
  checker?.();
}

export function markSaved(at: Date): void {
  lastSavedAt = at;
}

export function getLastSavedAt(): Date | null {
  return lastSavedAt;
}
