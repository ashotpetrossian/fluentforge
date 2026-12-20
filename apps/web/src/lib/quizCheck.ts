/**
 * Pure grading & breakdown helpers for Weekly Checkpoint Quizzes.
 * Reuses `matchesAny` + `expandContractions` so capitalization, punctuation, and
 * contracted/full forms are never unfairly penalized, and ensures 100% of real
 * mistakes (including unanswered items) are packaged for atomic Daily Recap transfer.
 */
import {
  QUIZ_MASTERY_PCT,
  QUIZ_PASS_PCT,
  type QuizCorrectRecapItem,
  type QuizDayBreakdown,
  type QuizMissedRecapItem,
} from '@fluentforge/curriculum';
import type { QuizQuestion, WeeklyQuizDefinition } from '../quizzes/types';
import { matchesAny } from './lessonCheck';

export type QuizBand = 'mastered' | 'passed' | 'review';

export interface GradedQuestionResult {
  question: QuizQuestion;
  rawAnswer: string;
  userDisplay: string;
  correctDisplay: string;
  correct: boolean;
}

export interface QuizWeekBreakdown {
  week: number;
  correct: number;
  total: number;
}

export interface GradedWeeklyQuiz {
  score: number;
  total: number;
  pct: number;
  passed: boolean;
  band: QuizBand;
  perDay: QuizDayBreakdown[];
  perWeek: QuizWeekBreakdown[];
  results: GradedQuestionResult[];
  /** EVERY wrong or unanswered item, ready for atomic Daily Recap transfer. */
  missedForRecap: QuizMissedRecapItem[];
  /** Correctly answered items so a retake clears previously missed quiz items from Daily Recap. */
  correctForRecap: QuizCorrectRecapItem[];
}

export function getAllQuizQuestions(quiz: WeeklyQuizDefinition): QuizQuestion[] {
  return quiz.parts.flatMap((p) => [...p.questions]);
}

export function isQuizAnswerCorrect(question: QuizQuestion, rawAnswer: string | undefined): boolean {
  const trimmed = (rawAnswer ?? '').trim();
  if (!trimmed) return false;
  if (question.kind === 'mc') {
    const parsed = Number.parseInt(trimmed, 10);
    return Number.isInteger(parsed) && parsed === question.answer;
  }
  if (question.kind === 'tf') {
    return trimmed === String(question.answer);
  }
  return matchesAny(trimmed, question.answers);
}

export function formatQuizAnswerDisplay(question: QuizQuestion, rawAnswer: string | undefined): string {
  const trimmed = (rawAnswer ?? '').trim();
  if (!trimmed) return '(No answer)';
  if (question.kind === 'mc') {
    const idx = Number.parseInt(trimmed, 10);
    return Number.isInteger(idx) && question.options[idx] !== undefined ? question.options[idx]! : trimmed;
  }
  if (question.kind === 'tf') {
    if (trimmed === 'true') return 'True';
    if (trimmed === 'false') return 'False';
    return trimmed;
  }
  return trimmed;
}

export function formatQuizCorrectDisplay(question: QuizQuestion): string {
  if (question.kind === 'mc') return question.options[question.answer] ?? '';
  if (question.kind === 'tf') return question.answer ? 'True' : 'False';
  return question.answers[0] ?? '';
}

export function countAnswered(quiz: WeeklyQuizDefinition, answers: Record<string, string>): number {
  let count = 0;
  for (const q of getAllQuizQuestions(quiz)) {
    if ((answers[q.id] ?? '').trim().length > 0) count++;
  }
  return count;
}

export function gradeWeeklyQuiz(quiz: WeeklyQuizDefinition, answers: Record<string, string>): GradedWeeklyQuiz {
  const questions = getAllQuizQuestions(quiz);
  const [startDay, endDay] = quiz.dayRange;
  const dayStats = new Map<number, { correct: number; total: number }>();
  if (!quiz.isFinalExam) {
    for (let d = startDay; d <= endDay; d++) {
      dayStats.set(d, { correct: 0, total: 0 });
    }
  }
  const weekStats = new Map<number, { correct: number; total: number }>();
  const startWeek = Math.floor((startDay - 1) / 7) + 1;
  const endWeek = Math.floor((endDay - 1) / 7) + 1;
  for (let w = startWeek; w <= endWeek; w++) {
    weekStats.set(w, { correct: 0, total: 0 });
  }

  let score = 0;
  const results: GradedQuestionResult[] = [];
  const missedForRecap: QuizMissedRecapItem[] = [];
  const correctForRecap: QuizCorrectRecapItem[] = [];

  for (const question of questions) {
    const rawAnswer = answers[question.id] ?? '';
    const correct = isQuizAnswerCorrect(question, rawAnswer);
    const userDisplay = formatQuizAnswerDisplay(question, rawAnswer);
    const correctDisplay = formatQuizCorrectDisplay(question);

    const bucket = dayStats.get(question.sourceDay) ?? { correct: 0, total: 0 };
    bucket.total += 1;
    const weekNum = Math.floor((question.sourceDay - 1) / 7) + 1;
    const weekBucket = weekStats.get(weekNum) ?? { correct: 0, total: 0 };
    weekBucket.total += 1;
    if (correct) {
      score += 1;
      bucket.correct += 1;
      weekBucket.correct += 1;
      correctForRecap.push({ questionId: question.id, lessonId: question.sourceLessonId });
    } else {
      missedForRecap.push({
        questionId: question.id,
        lessonId: question.sourceLessonId,
        lastWrong: userDisplay.slice(0, 240),
      });
    }
    dayStats.set(question.sourceDay, bucket);
    weekStats.set(weekNum, weekBucket);

    results.push({ question, rawAnswer, userDisplay, correctDisplay, correct });
  }

  const total = questions.length;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = pct >= QUIZ_PASS_PCT;
  const band: QuizBand = pct >= QUIZ_MASTERY_PCT ? 'mastered' : passed ? 'passed' : 'review';
  const perDay: QuizDayBreakdown[] = [...dayStats.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([day, st]) => ({ day, correct: st.correct, total: st.total }));
  const perWeek: QuizWeekBreakdown[] = [...weekStats.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([week, st]) => ({ week, correct: st.correct, total: st.total }));

  return { score, total, pct, passed, band, perDay, perWeek, results, missedForRecap, correctForRecap };
}
