import type { QuizId } from '@fluentforge/curriculum';
import type { QuizQuestion, WeeklyQuizDefinition } from './types';
import { WEEK1_QUIZ } from './week1';

export * from './types';
export { WEEK1_QUIZ } from './week1';

export const QUIZZES: readonly WeeklyQuizDefinition[] = [WEEK1_QUIZ];

export function getQuizByWeek(week: number): WeeklyQuizDefinition | null {
  return QUIZZES.find((q) => q.week === week) ?? null;
}

export function getQuizById(id: QuizId): WeeklyQuizDefinition | null {
  return QUIZZES.find((q) => q.id === id) ?? null;
}

/** Returns the checkpoint quiz triggered right after completing day 7, 14, 21, etc. */
export function getQuizForCompletedDay(day: number): WeeklyQuizDefinition | null {
  if (day <= 0 || day % 7 !== 0) return null;
  return getQuizByWeek(day / 7);
}

/** Resolves a Daily Recap refId formatted as "<quizId>:<questionId>" (e.g. "week-1:g5"). */
export function findQuizQuestion(refId: string): { quiz: WeeklyQuizDefinition; question: QuizQuestion } | null {
  const idx = refId.indexOf(':');
  if (idx <= 0) return null;
  const quizId = refId.slice(0, idx).trim().toLowerCase();
  const questionId = refId.slice(idx + 1).trim().toLowerCase();
  const quiz = QUIZZES.find((q) => q.id === quizId);
  if (!quiz) return null;
  for (const part of quiz.parts) {
    const question = part.questions.find((q) => q.id.toLowerCase() === questionId);
    if (question) return { quiz, question };
  }
  return null;
}
