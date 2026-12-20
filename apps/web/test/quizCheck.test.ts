import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { LESSONS } from '../src/lessons';
import {
  findQuizQuestion,
  getQuizById,
  getQuizByWeek,
  getQuizForCompletedDay,
  QUIZZES,
  WEEK1_QUIZ,
  WEEK2_QUIZ,
  WEEK3_QUIZ,
  WEEK4_QUIZ,
  WEEK5_QUIZ,
  WEEK6_QUIZ,
} from '../src/quizzes';
import { countAnswered, getAllQuizQuestions, gradeWeeklyQuiz, isQuizAnswerCorrect } from '../src/lib/quizCheck';

describe('Weekly Checkpoint Quiz definitions & Cambridge coverage', () => {
  it('registers Week 1–6 Quizzes (Days 1–42) with 24 items across 4 parts and 3+ items per day', () => {
    expect(QUIZZES.map((q) => q.id)).toEqual(['week-1', 'week-2', 'week-3', 'week-4', 'week-5', 'week-6']);
    for (let w = 1; w <= 6; w++) {
      expect(getQuizByWeek(w)?.id).toBe(`week-${w}`);
      expect(getQuizById(`week-${w}` as 'week-1')?.week).toBe(w);
      expect(getQuizForCompletedDay(w * 7)?.id).toBe(`week-${w}`);
    }
    expect(getQuizForCompletedDay(6)).toBeNull();

    const publicDir = fileURLToPath(new URL('../public', import.meta.url));
    for (const quiz of [WEEK1_QUIZ, WEEK2_QUIZ, WEEK3_QUIZ, WEEK4_QUIZ, WEEK5_QUIZ, WEEK6_QUIZ]) {
      const questions = getAllQuizQuestions(quiz);
      expect(quiz.parts).toHaveLength(4);
      expect(questions).toHaveLength(24);

      const ids = new Set(questions.map((q) => q.id));
      expect(ids.size).toBe(24);
      for (const q of questions) {
        const found = findQuizQuestion(`${quiz.id}:${q.id}`);
        expect(found?.question.id).toBe(q.id);
        expect(found?.quiz.id).toBe(quiz.id);
      }

      const [startDay, endDay] = quiz.dayRange;
      const countsByDay = new Map<number, number>();
      for (const q of questions) {
        countsByDay.set(q.sourceDay, (countsByDay.get(q.sourceDay) ?? 0) + 1);
        expect(q.sourceLessonId).toBe(`day-${q.sourceDay}`);
      }
      for (let d = startDay; d <= endDay; d++) {
        expect(countsByDay.get(d) ?? 0, `${quiz.id} day ${d} under-covered`).toBeGreaterThanOrEqual(3);
      }

      const audioAbs = join(publicDir, quiz.readingPassage.audio.replace(/^\//, ''));
      expect(existsSync(audioAbs), `Missing quiz audio: ${audioAbs}`).toBe(true);
      expect(statSync(audioAbs).size).toBeGreaterThan(1000);
    }
  });

  it('uses fresh sentences with zero verbatim overlap against Days 1–42 exercises', () => {
    const lessonPrompts = new Set<string>();
    for (const lesson of LESSONS) {
      for (const tf of lesson.trueFalse) lessonPrompts.add(tf.statement.trim().toLowerCase());
      for (const mc of lesson.choice) lessonPrompts.add(mc.question.trim().toLowerCase());
      for (const rw of lesson.exercises.rewrite) lessonPrompts.add(rw.sentence.trim().toLowerCase());
    }
    for (const quiz of QUIZZES) {
      for (const q of getAllQuizQuestions(quiz)) {
        const text =
          q.kind === 'gap' ? `${q.before} ${q.after}`.trim().toLowerCase() : q.prompt.trim().toLowerCase();
        expect(lessonPrompts.has(text)).toBe(false);
      }
    }
  });
});

describe('gradeWeeklyQuiz — lenient checking, mastery bands, and complete Recap mistake transfer', () => {
  it('accepts contractions, uppercase/lowercase, and trailing punctuation on typed gap answers', () => {
    const f1 = getAllQuizQuestions(WEEK1_QUIZ).find((q) => q.id === 'f1')!;
    expect(f1.kind).toBe('gap');
    expect(isQuizAnswerCorrect(f1, "didn't miss")).toBe(true);
    expect(isQuizAnswerCorrect(f1, 'DID NOT MISS.')).toBe(true);
    expect(isQuizAnswerCorrect(f1, 'didnt missed')).toBe(false);
  });

  it('grades all 24 correct answers as 100% Mastered with 0 missedItems for Recap', () => {
    const allRight: Record<string, string> = {};
    for (const q of getAllQuizQuestions(WEEK1_QUIZ)) {
      if (q.kind === 'mc') allRight[q.id] = String(q.answer);
      else if (q.kind === 'tf') allRight[q.id] = String(q.answer);
      else allRight[q.id] = q.answers[0]!;
    }
    expect(countAnswered(WEEK1_QUIZ, allRight)).toBe(24);
    const graded = gradeWeeklyQuiz(WEEK1_QUIZ, allRight);
    expect(graded.score).toBe(24);
    expect(graded.total).toBe(24);
    expect(graded.pct).toBe(100);
    expect(graded.passed).toBe(true);
    expect(graded.band).toBe('mastered');
    expect(graded.missedForRecap).toHaveLength(0);
    expect(graded.correctForRecap).toHaveLength(24);
    expect(graded.perDay).toHaveLength(7);
    expect(graded.perDay.every((d) => d.correct === d.total)).toBe(true);
  });

  it('transfers EVERY wrong AND unanswered question into missedForRecap with human-readable lastWrong', () => {
    const answers: Record<string, string> = {};
    const questions = getAllQuizQuestions(WEEK1_QUIZ);
    for (const q of questions) {
      if (q.id === 'v1') {
        answers[q.id] = '0'; // wrong MC option ("early bird" instead of "night owl")
      } else if (q.id === 'f1') {
        answers[q.id] = "didn't missed"; // wrong typed answer
      } else if (q.id === 'r1') {
        // leave unanswered!
      } else if (q.kind === 'mc') {
        answers[q.id] = String(q.answer);
      } else if (q.kind === 'tf') {
        answers[q.id] = String(q.answer);
      } else {
        answers[q.id] = q.answers[0]!;
      }
    }

    const graded = gradeWeeklyQuiz(WEEK1_QUIZ, answers);
    expect(graded.score).toBe(21);
    expect(graded.total).toBe(24);
    expect(graded.pct).toBe(88);
    expect(graded.passed).toBe(true);
    expect(graded.band).toBe('mastered');
    expect(graded.missedForRecap).toHaveLength(3);
    expect(graded.missedForRecap).toEqual([
      { questionId: 'v1', lessonId: 'day-1', lastWrong: 'early bird' },
      { questionId: 'f1', lessonId: 'day-2', lastWrong: "didn't missed" },
      { questionId: 'r1', lessonId: 'day-1', lastWrong: '(No answer)' },
    ]);
    expect(graded.correctForRecap).toHaveLength(21);

    // Day 1 had 2 misses (v1 + r1), Day 2 had 1 miss (f1)
    const d1 = graded.perDay.find((d) => d.day === 1)!;
    const d2 = graded.perDay.find((d) => d.day === 2)!;
    expect(d1.total - d1.correct).toBe(2);
    expect(d2.total - d2.correct).toBe(1);
  });

  it('assigns Passed (70–84%) and Review Suggested (<70%) bands accurately', () => {
    const questions = getAllQuizQuestions(WEEK1_QUIZ);
    const makeAnswers = (rightCount: number) => {
      const map: Record<string, string> = {};
      questions.forEach((q, idx) => {
        if (idx < rightCount) {
          map[q.id] = q.kind === 'gap' ? q.answers[0]! : String(q.answer);
        }
      });
      return map;
    };

    const passed = gradeWeeklyQuiz(WEEK1_QUIZ, makeAnswers(17)); // 17/24 = 71%
    expect(passed.passed).toBe(true);
    expect(passed.band).toBe('passed');
    expect(passed.missedForRecap).toHaveLength(7);

    const review = gradeWeeklyQuiz(WEEK1_QUIZ, makeAnswers(16)); // 16/24 = 67%
    expect(review.passed).toBe(false);
    expect(review.band).toBe('review');
    expect(review.missedForRecap).toHaveLength(8);
  });
});
