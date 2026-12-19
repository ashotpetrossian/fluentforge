/**
 * Pure analytics calculator for the Learner Profile & Progress diagrams.
 * Computes real per-lesson and 5-pillar competency metrics from saved SQLite lesson states.
 */
import {
  QUIZ_MASTERY_PCT,
  QUIZ_PASS_PCT,
  type LessonId,
  type LessonStateResponse,
  type QuizId,
  type QuizStateResponse,
  type QuizStatus,
} from '@fluentforge/curriculum';
import type { LessonDefinition } from '../lessons';
import type { WeeklyQuizDefinition } from '../quizzes';
import { checkLessonWriting, matchesAny } from './lessonCheck';
import { countAnswered, getAllQuizQuestions, type QuizBand } from './quizCheck';
import type { LessonSavedState } from '../pages/LessonPage';

export interface SkillMetric {
  key: 'vocabulary' | 'reading' | 'grammar' | 'exercises' | 'writing';
  label: string;
  shortLabel: string;
  pct: number;
  detail: string;
}

export interface LessonAnalytics {
  lessonId: LessonId;
  day: number;
  title: string;
  grammarTopic: string;
  started: boolean;
  finished: boolean;
  sectionsDone: number[];
  currentSection: number;
  updatedAt: string | null;
  answered: number;
  correct: number;
  totalQuestions: number;
  accuracyPct: number | null;
  pillarPcts: {
    vocabulary: number;
    reading: number;
    grammar: number;
    exercises: number;
    writing: number;
  };
}

export interface ProfileAnalytics {
  overallCompletionPct: number;
  totalSectionsDone: number;
  totalSectionsAvailable: number;
  lessonsCompleted: number;
  lessonsAvailable: number;
  totalAnswered: number;
  totalCorrect: number;
  totalQuestionsAvailable: number;
  overallAccuracyPct: number | null;
  skills: SkillMetric[];
  lessons: LessonAnalytics[];
}

function asSavedState(raw: Record<string, unknown> | null): Partial<LessonSavedState> {
  return raw ? (raw as Partial<LessonSavedState>) : {};
}

function pct(num: number, den: number): number {
  if (den <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((num / den) * 100)));
}

function countTyped(
  prefix: string,
  items: readonly { answers: readonly string[] }[],
  typed: Record<string, string>,
  checked: Record<string, string>,
): { answered: number; correct: number } {
  let answered = 0;
  let correct = 0;
  items.forEach((item, i) => {
    const key = `${prefix}-${i}`;
    const v = typed[key] ?? '';
    if (!v.trim() || checked[key] !== v) return;
    answered++;
    if (matchesAny(v, item.answers)) correct++;
  });
  return { answered, correct };
}

export function computeProfileAnalytics(
  lessons: readonly LessonDefinition[],
  savedList: readonly LessonStateResponse[],
): ProfileAnalytics {
  const byId = new Map(savedList.map((r) => [r.lessonId, r]));

  let totalSectionsDone = 0;
  let lessonsCompleted = 0;
  let totalAnswered = 0;
  let totalCorrect = 0;
  let totalQuestionsAvailable = 0;

  // Aggregates across all lessons for the 5-pillar radar
  let vocabEarned = 0;
  let vocabPossible = 0;
  let readCorrect = 0;
  let readPossible = 0;
  let gramCorrect = 0;
  let gramPossible = 0;
  let exCorrect = 0;
  let exPossible = 0;
  let writeSum = 0;

  const perLesson: LessonAnalytics[] = lessons.map((lesson) => {
    const row = byId.get(lesson.id);
    const s = asSavedState(row?.state ?? null);
    const sectionsDone = row?.sectionsDone ?? [];
    const currentSection = row?.currentSection ?? 1;
    const started = Boolean(row?.updatedAt);
    const finished = sectionsDone.length === lesson.sections.length;

    totalSectionsDone += sectionsDone.length;
    if (finished) lessonsCompleted++;

    const matched = Array.isArray(s.matched) ? s.matched : [];
    const tf = s.tf ?? {};
    const mc = s.mc ?? {};
    const notice = s.notice ?? {};
    const pick = s.pick ?? {};
    const typed = s.typed ?? {};
    const checked = s.checked ?? {};
    const order = s.order ?? {};
    const aiDraft = typeof s.aiDraft === 'string' ? s.aiDraft : '';
    const aiFeedback = s.aiFeedback ?? null;

    // 1. Vocabulary (match pairs + vocab gap exercise E)
    const vocabGapStats = countTyped('e2', lesson.exercises.vocabGaps, typed, checked);
    const vPossible = lesson.match.length + lesson.exercises.vocabGaps.length;
    const vCorrect = Math.min(lesson.match.length, matched.length) + vocabGapStats.correct;
    vocabEarned += vCorrect;
    vocabPossible += vPossible;

    // 2. Listen & Read (True/False + Multiple Choice)
    let tfAns = 0;
    let tfOk = 0;
    lesson.trueFalse.forEach((item, i) => {
      if (tf[i] !== undefined) {
        tfAns++;
        if (tf[i] === item.answer) tfOk++;
      }
    });
    let mcAns = 0;
    let mcOk = 0;
    lesson.choice.forEach((item, i) => {
      if (mc[i] !== undefined) {
        mcAns++;
        if (mc[i] === item.answer) mcOk++;
      }
    });
    const rPossible = lesson.trueFalse.length + lesson.choice.length;
    const rCorrect = tfOk + mcOk;
    readCorrect += rCorrect;
    readPossible += rPossible;

    // 3. Grammar (Notice + Pick + Rewrite + VerbForm + Questions)
    let noticeAns = 0;
    let noticeOk = 0;
    lesson.grammar.notice.forEach((item, i) => {
      if (notice[i] !== undefined) {
        noticeAns++;
        if (notice[i] === item.rule) noticeOk++;
      }
    });
    let pickAns = 0;
    let pickOk = 0;
    lesson.exercises.pickSentence.forEach((item, i) => {
      if (pick[i] !== undefined) {
        pickAns++;
        if (pick[i] === item.answer) pickOk++;
      }
    });
    const rwStats = countTyped('rw', lesson.exercises.rewrite, typed, checked);
    const vfStats = countTyped('vf', lesson.exercises.verbForm, typed, checked);
    const qStats = countTyped('q', lesson.exercises.questions, typed, checked);

    const gPossible =
      lesson.grammar.notice.length +
      lesson.exercises.pickSentence.length +
      lesson.exercises.rewrite.length +
      lesson.exercises.verbForm.length +
      lesson.exercises.questions.length;
    const gCorrect = noticeOk + pickOk + rwStats.correct + vfStats.correct + qStats.correct;
    gramCorrect += gCorrect;
    gramPossible += gPossible;

    // 4. Exercises (A-F combined)
    let orderAns = 0;
    let orderOk = 0;
    lesson.exercises.order.forEach((item, i) => {
      const built = order[i] ?? [];
      if (built.length === item.words.length) {
        orderAns++;
        if (built.join('|') === item.answer.join('|')) orderOk++;
      }
    });
    const ePossible =
      lesson.exercises.pickSentence.length +
      lesson.exercises.rewrite.length +
      lesson.exercises.verbForm.length +
      lesson.exercises.questions.length +
      lesson.exercises.vocabGaps.length +
      lesson.exercises.order.length;
    const eCorrect = pickOk + rwStats.correct + vfStats.correct + qStats.correct + vocabGapStats.correct + orderOk;
    exCorrect += eCorrect;
    exPossible += ePossible;

    // 5. AI Coach Interview (with backward compatibility for legacy aiDraft states)
    let writePct = 0;
    const interview = s.interview ?? null;
    if (interview && interview.metrics && interview.metrics.turnsCompleted > 0) {
      const m = interview.metrics;
      const turnsScore = Math.min(1, m.turnsCompleted / Math.max(1, m.turnsTarget)) * 35;
      const grammarScore = m.grammarMet
        ? 30
        : Math.min(1, m.grammarUsed.length / Math.max(1, m.grammarTarget)) * (m.grammarExtraRequired && !m.grammarExtraMet ? 20 : 30);
      const vocabScore = Math.min(1, m.vocabUsed.length / Math.max(1, m.vocabTarget)) * 20;
      const completeBonus = interview.completed ? 15 : 0;
      writePct = Math.min(100, Math.round(turnsScore + grammarScore + vocabScore + completeBonus));
    } else if (aiDraft.trim().length >= 15) {
      const check = checkLessonWriting(lesson.id, aiDraft);
      const targetScore =
        Math.min(1, check.sentences / 5) * 35 +
        Math.min(1, check.grammarMatches.length / 3) * 30 +
        Math.min(1, check.vocabularyCount / 2) * 20;
      const submittedBonus = aiFeedback ? 15 : 0;
      writePct = Math.min(100, Math.round(targetScore + submittedBonus));
    }
    if (sectionsDone.includes(5) && writePct < 60) writePct = 60;
    writeSum += writePct;

    // Per-lesson unique objective question counts
    const lessonTotalQ =
      lesson.match.length +
      rPossible +
      lesson.grammar.notice.length +
      ePossible;
    const lessonAnswered =
      matched.length +
      tfAns +
      mcAns +
      noticeAns +
      pickAns +
      rwStats.answered +
      vfStats.answered +
      qStats.answered +
      vocabGapStats.answered +
      orderAns;
    const lessonCorrect =
      Math.min(lesson.match.length, matched.length) +
      rCorrect +
      noticeOk +
      eCorrect;

    totalQuestionsAvailable += lessonTotalQ;
    totalAnswered += lessonAnswered;
    totalCorrect += lessonCorrect;

    return {
      lessonId: lesson.id,
      day: lesson.day,
      title: lesson.title,
      grammarTopic: lesson.grammarTopic,
      started,
      finished,
      sectionsDone,
      currentSection,
      updatedAt: row?.updatedAt ?? null,
      answered: lessonAnswered,
      correct: lessonCorrect,
      totalQuestions: lessonTotalQ,
      accuracyPct: lessonAnswered > 0 ? pct(lessonCorrect, lessonAnswered) : null,
      pillarPcts: {
        vocabulary: pct(vCorrect, vPossible),
        reading: pct(rCorrect, rPossible),
        grammar: pct(gCorrect, gPossible),
        exercises: pct(eCorrect, ePossible),
        writing: writePct,
      },
    };
  });

  const totalSectionsAvailable = lessons.length * 5;
  const writingAvg = lessons.length > 0 ? Math.round(writeSum / lessons.length) : 0;

  const skills: SkillMetric[] = [
    {
      key: 'vocabulary',
      label: 'Vocabulary',
      shortLabel: 'Vocab',
      pct: pct(vocabEarned, vocabPossible),
      detail: `${vocabEarned} of ${vocabPossible} matching & word-gap items mastered`,
    },
    {
      key: 'reading',
      label: 'Listen & Read',
      shortLabel: 'Read',
      pct: pct(readCorrect, readPossible),
      detail: `${readCorrect} of ${readPossible} comprehension checks correct`,
    },
    {
      key: 'grammar',
      label: 'Grammar',
      shortLabel: 'Grammar',
      pct: pct(gramCorrect, gramPossible),
      detail: `${gramCorrect} of ${gramPossible} grammar rules & drills correct`,
    },
    {
      key: 'exercises',
      label: 'Exercises',
      shortLabel: 'Practice',
      pct: pct(exCorrect, exPossible),
      detail: `${exCorrect} of ${exPossible} exercises (A–F) correct`,
    },
    {
      key: 'writing',
      label: 'AI Coach',
      shortLabel: 'AI Coach',
      pct: writingAvg,
      detail:
        writingAvg > 0
          ? 'Based on your spoken AI Coach interview turns, grammar & vocabulary targets, and completion'
          : 'Complete your first AI Coach interview in Section 5 to light up this pillar',
    },
  ];

  return {
    overallCompletionPct: pct(totalSectionsDone, totalSectionsAvailable),
    totalSectionsDone,
    totalSectionsAvailable,
    lessonsCompleted,
    lessonsAvailable: lessons.length,
    totalAnswered,
    totalCorrect,
    totalQuestionsAvailable,
    overallAccuracyPct: totalAnswered > 0 ? pct(totalCorrect, totalAnswered) : null,
    skills,
    lessons: perLesson,
  };
}

export interface QuizAnalytics {
  quizId: QuizId;
  week: number;
  dayRange: readonly [number, number];
  title: string;
  subtitle: string;
  status: QuizStatus;
  answeredCount: number;
  totalQuestions: number;
  bestScore: number | null;
  bestPct: number | null;
  passed: boolean;
  band: QuizBand | null;
  attemptsCount: number;
  updatedAt: string | null;
}

export function computeQuizAnalytics(
  quizzes: readonly WeeklyQuizDefinition[],
  saved: readonly QuizStateResponse[],
): QuizAnalytics[] {
  const byId = new Map(saved.map((s) => [s.quizId, s]));
  return quizzes.map((quiz) => {
    const row = byId.get(quiz.id);
    const totalQuestions = getAllQuizQuestions(quiz).length;
    const answers = row?.answers ?? {};
    const answeredCount = countAnswered(quiz, answers);
    const bestPct = row?.bestPct ?? null;
    const band: QuizBand | null =
      bestPct === null ? null : bestPct >= QUIZ_MASTERY_PCT ? 'mastered' : bestPct >= QUIZ_PASS_PCT ? 'passed' : 'review';
    return {
      quizId: quiz.id,
      week: quiz.week,
      dayRange: quiz.dayRange,
      title: quiz.title,
      subtitle: quiz.subtitle,
      status: row?.status ?? 'not_started',
      answeredCount,
      totalQuestions,
      bestScore: row?.bestScore ?? null,
      bestPct,
      passed: row?.passed ?? false,
      band,
      attemptsCount: row?.attempts.length ?? 0,
      updatedAt: row?.updatedAt ?? null,
    };
  });
}
