import type { LessonId, QuizId } from '@fluentforge/curriculum';

export type QuizSkill = 'vocabulary' | 'grammar' | 'reading';

interface QuizQuestionBase {
  id: string;
  sourceDay: number;
  sourceLessonId: LessonId;
  skill: QuizSkill;
  /** Section number (1 = Vocabulary, 2 = Listen & Read, 3 = Grammar) to jump to when reviewing. */
  reviewSection: 1 | 2 | 3;
  ruleLabel: string;
  explanation: string;
}

export interface QuizChoiceQuestion extends QuizQuestionBase {
  kind: 'mc';
  prompt: string;
  options: readonly string[];
  answer: number;
}

export interface QuizTrueFalseQuestion extends QuizQuestionBase {
  kind: 'tf';
  prompt: string;
  answer: boolean;
}

export interface QuizGapQuestion extends QuizQuestionBase {
  kind: 'gap';
  before: string;
  hint: string;
  after: string;
  answers: readonly string[];
}

export type QuizQuestion = QuizChoiceQuestion | QuizTrueFalseQuestion | QuizGapQuestion;

export interface QuizPartDefinition {
  number: 1 | 2 | 3 | 4;
  title: string;
  shortTitle: string;
  instructions: string;
  questions: readonly QuizQuestion[];
}

export interface QuizReadingPassage {
  title: string;
  lead: string;
  text: string;
  audio: string;
}

export interface WeeklyQuizDefinition {
  id: QuizId;
  week: number;
  /** True for the cumulative 10-week B1 Graduation Exam spanning Days 1–70. */
  isFinalExam?: boolean;
  dayRange: readonly [number, number];
  title: string;
  subtitle: string;
  minutes: number;
  readingPassage: QuizReadingPassage;
  parts: readonly [QuizPartDefinition, QuizPartDefinition, QuizPartDefinition, QuizPartDefinition];
}
