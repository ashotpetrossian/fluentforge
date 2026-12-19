import { useCallback, useEffect, useRef, useState } from 'react';
import type { QuizId, QuizStateResponse, QuizSubmitRequest, QuizSubmitResponse } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { markSaved, onConnectionChange, requestConnectionCheck } from './connection';
import type { SaveStatus } from './useLessonState';

const SAVE_DELAY_MS = 500;

interface DraftPayload {
  currentPart: number;
  answers: Record<string, string>;
}

/**
 * Loads a learner's Weekly Checkpoint Quiz state, autosaves every tap/keystroke
 * with keepalive protection on close, and coordinates graded submission + retake.
 */
export function useQuizState(quizId: QuizId) {
  const [data, setData] = useState<QuizStateResponse | null>(null);
  const [status, setStatus] = useState<SaveStatus>('idle');
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const pending = useRef<DraftPayload | null>(null);
  const latest = useRef<QuizStateResponse | null>(null);
  const timer = useRef<number | null>(null);
  const inFlight = useRef(false);

  const flush = useCallback(
    async (keepalive = false) => {
      const snapshot = pending.current;
      if (!snapshot) return;
      if (inFlight.current && !keepalive) return;
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
      inFlight.current = true;
      setStatus('saving');
      let failed = false;
      try {
        const res = await api.saveQuizState(
          { quizId, currentPart: snapshot.currentPart, answers: snapshot.answers },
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
    [quizId],
  );

  useEffect(() => {
    let active = true;
    setData(null);
    setLoadError(null);
    pending.current = null;
    latest.current = null;
    api
      .quizState(quizId)
      .then((res) => {
        if (!active) return;
        latest.current = res;
        setData(res);
        if (res.updatedAt) setSavedAt(new Date(res.updatedAt));
      })
      .catch(() => {
        if (active) setLoadError('Could not load your saved quiz. Check that FluentForge is running, then refresh.');
      });
    return () => {
      active = false;
    };
  }, [quizId]);

  const setAnswer = useCallback(
    (questionId: string, value: string, partNum: number) => {
      const prev = latest.current;
      if (!prev || prev.status === 'submitted') return;
      const nextAnswers = { ...prev.answers, [questionId]: value };
      const next: QuizStateResponse = {
        ...prev,
        status: 'in_progress',
        currentPart: partNum,
        answers: nextAnswers,
      };
      latest.current = next;
      pending.current = { currentPart: partNum, answers: nextAnswers };
      setData(next);
      setStatus('saving');
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => void flush(), SAVE_DELAY_MS);
    },
    [flush],
  );

  const setCurrentPart = useCallback(
    (partNum: number) => {
      const prev = latest.current;
      if (!prev || prev.status === 'submitted' || prev.currentPart === partNum) return;
      const next: QuizStateResponse = { ...prev, status: 'in_progress', currentPart: partNum };
      latest.current = next;
      pending.current = { currentPart: partNum, answers: prev.answers };
      setData(next);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => void flush(), SAVE_DELAY_MS);
    },
    [flush],
  );

  const submit = useCallback(async (payload: QuizSubmitRequest): Promise<QuizSubmitResponse> => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    pending.current = null;
    setSubmitting(true);
    setStatus('saving');
    try {
      const res = await api.submitQuiz(payload);
      latest.current = res.quiz;
      setData(res.quiz);
      const at = res.quiz.updatedAt ? new Date(res.quiz.updatedAt) : new Date();
      markSaved(at);
      setSavedAt(at);
      setStatus('saved');
      return res;
    } catch (err) {
      setStatus('error');
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, []);

  const retake = useCallback(async (): Promise<QuizStateResponse> => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    pending.current = null;
    setStatus('saving');
    const res = await api.retakeQuiz(quizId);
    latest.current = res;
    setData(res);
    const at = res.updatedAt ? new Date(res.updatedAt) : new Date();
    markSaved(at);
    setSavedAt(at);
    setStatus('saved');
    return res;
  }, [quizId]);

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

  return { data, status, savedAt, loadError, submitting, setAnswer, setCurrentPart, submit, retake };
}
