import { useCallback, useEffect, useRef, useState } from 'react';
import type { LessonId } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { markSaved, onConnectionChange, requestConnectionCheck } from './connection';

export interface LessonSnapshot<S> {
  currentSection: number;
  sectionsDone: number[];
  state: S;
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

const SAVE_DELAY_MS = 600;

/**
 * Loads a learner's saved lesson and autosaves every change to the local server (REQ-03).
 * - Debounced save ~0.6 s after each change; immediate save on `saveNow()`.
 * - Final save with `keepalive` when the tab is hidden or closed.
 * - Failed saves stay pending and are re-sent as soon as the server is reachable again.
 */
export function useLessonState<S extends object>(lessonId: LessonId, defaults: S) {
  const [data, setData] = useState<LessonSnapshot<S> | null>(null);
  const [status, setStatus] = useState<SaveStatus>('idle');
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const pending = useRef<LessonSnapshot<S> | null>(null);
  const latest = useRef<LessonSnapshot<S> | null>(null);
  const timer = useRef<number | null>(null);
  const inFlight = useRef(false);
  const defaultsRef = useRef(defaults);

  const flush = useCallback(
    async (keepalive = false) => {
      const snapshot = pending.current;
      if (!snapshot) return;
      if (inFlight.current && !keepalive) return; // the running save re-schedules itself when it finishes
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
      inFlight.current = true;
      setStatus('saving');
      let failed = false;
      try {
        const res = await api.saveLessonState(
          {
            lessonId,
            currentSection: snapshot.currentSection,
            sectionsDone: snapshot.sectionsDone,
            state: snapshot.state as Record<string, unknown>,
          },
          { keepalive },
        );
        if (pending.current === snapshot) pending.current = null;
        const at = res.updatedAt ? new Date(res.updatedAt) : new Date();
        markSaved(at);
        setSavedAt(at);
        setStatus(pending.current ? 'saving' : 'saved');
      } catch {
        failed = true;
        setStatus('error');
        requestConnectionCheck();
      } finally {
        inFlight.current = false;
        if (pending.current && (failed || pending.current !== snapshot)) {
          const delay = failed ? 3000 : SAVE_DELAY_MS;
          timer.current = window.setTimeout(() => void flush(), delay);
        }
      }
    },
    [lessonId],
  );

  // Load saved progress once
  useEffect(() => {
    let active = true;
    api
      .lessonState(lessonId)
      .then((res) => {
        if (!active) return;
        const loaded = {
          currentSection: res.currentSection,
          sectionsDone: res.sectionsDone,
          state: { ...defaultsRef.current, ...(res.state ?? {}) } as S,
        };
        latest.current = loaded;
        setData(loaded);
        if (res.updatedAt) setSavedAt(new Date(res.updatedAt));
      })
      .catch(() => {
        if (active) setLoadError('Could not load your saved lesson. Check that FluentForge is running, then refresh.');
      });
    return () => {
      active = false;
    };
  }, [lessonId]);

  const update = useCallback(
    (fn: (prev: LessonSnapshot<S>) => LessonSnapshot<S>) => {
      const prev = latest.current;
      if (!prev) return;
      // Compute synchronously so an immediate saveNow() always sends the newest answers.
      const next = fn(prev);
      latest.current = next;
      pending.current = next;
      setData(next);
      setStatus('saving');
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => void flush(), SAVE_DELAY_MS);
    },
    [flush],
  );

  const saveNow = useCallback(() => {
    void flush();
  }, [flush]);

  // Re-send unsaved work when the server comes back; final save when leaving
  useEffect(() => {
    const off = onConnectionChange((online) => {
      if (online && pending.current) void flush();
    });
    const onHide = () => {
      if (document.visibilityState === 'hidden' && pending.current) void flush(true);
    };
    const onPageHide = () => {
      if (pending.current) void flush(true);
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      off();
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onPageHide);
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
      if (pending.current) void flush(true);
    };
  }, [flush]);

  return { data, update, saveNow, status, savedAt, loadError };
}
