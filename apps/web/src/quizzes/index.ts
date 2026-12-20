import type { QuizId } from '@fluentforge/curriculum';
import type { QuizQuestion, WeeklyQuizDefinition } from './types';
import { WEEK1_QUIZ } from './week1';
import { WEEK2_QUIZ } from './week2';
import { WEEK3_QUIZ } from './week3';
import { WEEK4_QUIZ } from './week4';
import { WEEK5_QUIZ } from './week5';
import { WEEK6_QUIZ } from './week6';
import { WEEK_7_QUIZ as WEEK7_QUIZ } from './week7';
import { WEEK_8_QUIZ as WEEK8_QUIZ } from './week8';
import { WEEK_9_QUIZ as WEEK9_QUIZ } from './week9';
import { WEEK_10_QUIZ as WEEK10_QUIZ } from './week10';
import { FINAL_EXAM } from './finalExam';

export * from './types';
export { WEEK1_QUIZ } from './week1';
export { WEEK2_QUIZ } from './week2';
export { WEEK3_QUIZ } from './week3';
export { WEEK4_QUIZ } from './week4';
export { WEEK5_QUIZ } from './week5';
export { WEEK6_QUIZ } from './week6';
export { WEEK_7_QUIZ as WEEK7_QUIZ } from './week7';
export { WEEK_8_QUIZ as WEEK8_QUIZ } from './week8';
export { WEEK_9_QUIZ as WEEK9_QUIZ } from './week9';
export { WEEK_10_QUIZ as WEEK10_QUIZ } from './week10';
export { FINAL_EXAM } from './finalExam';

export const QUIZZES: readonly WeeklyQuizDefinition[] = [
  WEEK1_QUIZ,
  WEEK2_QUIZ,
  WEEK3_QUIZ,
  WEEK4_QUIZ,
  WEEK5_QUIZ,
  WEEK6_QUIZ,
  WEEK7_QUIZ,
  WEEK8_QUIZ,
  WEEK9_QUIZ,
  WEEK10_QUIZ,
];

/** All graded assessments: Weeks 1–10 Checkpoint Quizzes plus the Final 10-Week B1 Graduation Exam. */
export const ALL_ASSESSMENTS: readonly WeeklyQuizDefinition[] = [...QUIZZES, FINAL_EXAM];

export function getQuizByWeek(week: number): WeeklyQuizDefinition | null {
  return QUIZZES.find((q) => q.week === week) ?? null;
}

export function getQuizById(id: QuizId): WeeklyQuizDefinition | null {
  return ALL_ASSESSMENTS.find((q) => q.id === id) ?? null;
}

/** Returns the checkpoint quiz triggered right after completing day 7, 14, 21, 28, 35, 42, etc. */
export function getQuizForCompletedDay(day: number): WeeklyQuizDefinition | null {
  if (day <= 0 || day % 7 !== 0) return null;
  return getQuizByWeek(day / 7);
}

/** Resolves a Daily Recap refId formatted as "<quizId>:<questionId>" (e.g. "week-1:g5" or "final-exam:v4"). */
export function findQuizQuestion(refId: string): { quiz: WeeklyQuizDefinition; question: QuizQuestion } | null {
  const idx = refId.indexOf(':');
  if (idx <= 0) return null;
  const quizId = refId.slice(0, idx).trim().toLowerCase();
  const questionId = refId.slice(idx + 1).trim().toLowerCase();
  const quiz = ALL_ASSESSMENTS.find((q) => q.id === quizId);
  if (!quiz) return null;
  for (const part of quiz.parts) {
    const question = part.questions.find((q) => q.id.toLowerCase() === questionId);
    if (question) return { quiz, question };
  }
  return null;
}
