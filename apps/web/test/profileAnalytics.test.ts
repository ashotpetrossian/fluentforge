import { describe, expect, it } from 'vitest';
import type { LessonStateResponse, QuizStateResponse } from '@fluentforge/curriculum';
import { LESSONS } from '../src/lessons';
import { QUIZZES } from '../src/quizzes';
import { computeProfileAnalytics, computeQuizAnalytics } from '../src/lib/profileAnalytics';

describe('profile analytics engine', () => {
  it('returns clean empty metrics for a brand-new learner with no saved answers', () => {
    const empty: LessonStateResponse[] = [
      { lessonId: 'day-1', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-2', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-3', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-4', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-5', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-6', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-7', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-8', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-9', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-10', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-11', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-12', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-13', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
      { lessonId: 'day-14', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
    ];
    const res = computeProfileAnalytics(LESSONS, empty);
    expect(res.overallCompletionPct).toBe(0);
    expect(res.totalSectionsDone).toBe(0);
    expect(res.totalSectionsAvailable).toBe(70);
    expect(res.overallAccuracyPct).toBeNull();
    expect(res.skills).toHaveLength(5);
    expect(res.skills.every((s) => s.pct === 0)).toBe(true);
  });

  it('computes real accuracy, section completion, and 5-skill radar scores across Day 1 and Day 2', () => {
    const saved: LessonStateResponse[] = [
      {
        lessonId: 'day-1',
        currentSection: 5,
        sectionsDone: [1, 2, 3, 4, 5],
        updatedAt: '2026-12-13T10:00:00.000Z',
        state: {
          matched: ['early bird', 'night owl', 'take a nap', 'stay up late', 'sleepy', 'energy'],
          tf: { '0': true, '1': false, '2': true, '3': false, '4': false },
          mc: { '0': 1, '1': 2 },
          notice: { '0': 'A', '1': 'B', '2': 'B', '3': 'A' },
          pick: { '0': 1, '1': 0, '2': 1, '3': 0, '4': 0 },
          typed: { 'rw-0': 'I never drink coffee in the evening.', 'rw-1': 'Leo often is tired after work.' },
          checked: { 'rw-0': 'I never drink coffee in the evening.', 'rw-1': 'Leo often is tired after work.' },
          aiDraft:
            "I'm a night owl. I usually wake up at eight. I often stay up late watching movies. I rarely take a nap. I never drink coffee at night.",
          aiFeedback: { source: 'local', corrections: [], worked: ['Great'], nextTip: 'Nice' },
        },
      },
      {
        lessonId: 'day-2',
        currentSection: 2,
        sectionsDone: [1],
        updatedAt: '2026-12-13T11:00:00.000Z',
        state: {
          matched: ['book a flight', 'cancel'],
          tf: { '0': false },
        },
      },
    ];
    const res = computeProfileAnalytics(LESSONS, saved);
    expect(res.totalSectionsDone).toBe(6);
    expect(res.overallCompletionPct).toBe(9);
    expect(res.lessonsCompleted).toBe(1);
    expect(res.overallAccuracyPct).toBeGreaterThan(90);
    expect(res.lessons[0]?.finished).toBe(true);
    expect(res.lessons[0]?.pillarPcts.reading).toBe(100);
    expect(res.lessons[0]?.pillarPcts.writing).toBe(100);
    expect(res.lessons[1]?.started).toBe(true);
    expect(res.lessons[1]?.finished).toBe(false);
    expect(res.skills.find((s) => s.key === 'reading')?.pct).toBeGreaterThanOrEqual(8);
  });

  it('scores Section 5 AI Coach interview metrics accurately on the 5-skill radar', () => {
    const saved: LessonStateResponse[] = [
      {
        lessonId: 'day-1',
        currentSection: 5,
        sectionsDone: [5],
        updatedAt: '2026-12-13T12:00:00.000Z',
        state: {
          interview: {
            messages: [
              { id: 'open', role: 'coach', text: 'Question 1' },
              { id: 'l1', role: 'learner', text: 'Answer 1' },
            ],
            metrics: {
              turnsCompleted: 3,
              turnsTarget: 3,
              maxTurns: 5,
              grammarUsed: ['usually', 'often', 'never'],
              grammarTarget: 3,
              grammarExtraRequired: false,
              grammarExtraMet: true,
              grammarMet: true,
              vocabUsed: ['night owl', 'wake up'],
              vocabTarget: 2,
              vocabMet: true,
              goalSatisfied: true,
            },
            completed: true,
            closingNote: 'Goal complete!',
          },
        },
      },
      { lessonId: 'day-2', currentSection: 1, sectionsDone: [], state: null, updatedAt: null },
    ];
    const res = computeProfileAnalytics(LESSONS, saved);
    expect(res.lessons[0]?.pillarPcts.writing).toBe(100);
    expect(res.lessons[1]?.pillarPcts.writing).toBe(0);
    expect(res.skills.find((s) => s.key === 'writing')?.pct).toBe(7);
  });

  it('computes Weekly Checkpoint Quiz analytics cleanly for new and completed quizzes', () => {
    const empty = computeQuizAnalytics(QUIZZES, []);
    expect(empty).toHaveLength(1);
    expect(empty[0]).toMatchObject({
      quizId: 'week-1',
      week: 1,
      status: 'not_started',
      bestPct: null,
      passed: false,
      attemptsCount: 0,
      totalQuestions: 24,
    });

    const saved: QuizStateResponse[] = [
      {
        quizId: 'week-1',
        status: 'submitted',
        currentPart: 4,
        answers: { v1: '1' },
        attempts: [
          {
            attemptNumber: 1,
            submittedAt: '2026-12-19T14:00:00.000Z',
            score: 21,
            total: 24,
            pct: 88,
            passed: true,
            perDay: [],
            wrongIds: ['g2', 'f5', 'r4'],
          },
        ],
        bestScore: 21,
        bestPct: 88,
        passed: true,
        updatedAt: '2026-12-19T14:00:00.000Z',
      },
    ];
    const done = computeQuizAnalytics(QUIZZES, saved);
    expect(done[0]).toMatchObject({
      quizId: 'week-1',
      status: 'submitted',
      bestScore: 21,
      bestPct: 88,
      passed: true,
      attemptsCount: 1,
      band: 'mastered',
    });
  });
});
