import { LESSONS, type LessonDefinition } from '../lessons';
import { getQuizByWeek, type WeeklyQuizDefinition } from '../quizzes';

export interface WeekMetadata {
  readonly stage: string;
  readonly title: string;
  readonly focus: string;
}

export interface CourseWeek {
  readonly week: number;
  readonly dayStart: number;
  readonly dayEnd: number;
  readonly stage: string;
  readonly title: string;
  readonly focus: string;
  readonly lessons: readonly LessonDefinition[];
  readonly quiz: WeeklyQuizDefinition | null;
}

const WEEK_METADATA: Readonly<Record<number, WeekMetadata>> = {
  1: {
    stage: 'A2 Core',
    title: 'Everyday Foundations',
    focus: 'Routines, past stories, future plans, comparisons, life experiences, advice & rules, and verb patterns.',
  },
  2: {
    stage: 'A2+ Bridge',
    title: 'Bridge to Intermediate',
    focus: 'Interrupted stories, first conditional, for/since & yet, quantifiers, relative clauses, past habits, and deduction.',
  },
  3: {
    stage: 'B1 Core',
    title: 'Core Intermediate Structures',
    focus: 'State vs. action verbs, articles, passive voice, second conditional, contrast connectors, polite questions, and question tags.',
  },
  4: {
    stage: 'B1 Fluency',
    title: 'Storytelling & Everyday Fluency',
    focus: 'Past Perfect, reported speech, Present Perfect Continuous, everyday phrasal verbs, -ed/-ing modifiers, ability across time, and narrative integration.',
  },
  5: {
    stage: 'B1 Precision',
    title: 'Precision & Hypotheticals',
    focus: 'Past deduction & regrets, third conditional, wishes, non-defining relative clauses, causative have/get, meaning-changing verbs, and future continuous/perfect.',
  },
  6: {
    stage: 'B1 Upper',
    title: 'Upper-B1 Fluency & Emphasis',
    focus: 'Despite/unless/in case, be/get used to, so/such & too/enough, double comparatives, had better & would rather, extended passive, and cleft emphasis.',
  },
  7: {
    stage: 'B1 Essentials',
    title: 'Everyday B1 Precision',
    focus: 'Future time clauses, indefinite pronouns, both/either/neither, time prepositions, tricky adverbs, zero conditional, and reference words.',
  },
  8: {
    stage: 'B1 Natural',
    title: 'Collocations & Spoken Grammar',
    focus: 'Make vs. do, adjective & verb prepositions, place & movement prepositions, tricky verb objects, whole-group determiners, and polite requests.',
  },
  9: {
    stage: 'B1 Discourse',
    title: 'Real-World Communication',
    focus: 'Purpose & result linkers, opinions & polite disagreement, weighing options, numbers & trends, clarifying problems, social phrasal verbs, and storytelling flow.',
  },
  10: {
    stage: 'B1 Graduation',
    title: 'A2 → B1 Consolidation & Mastery',
    focus: 'Tense mixing lab, real-world travel, work/study, health, and culture scenarios, B1 fossil-error detox clinic, and graduation showcase.',
  },
};

export function getWeekForDay(day: number): number {
  return Math.max(1, Math.floor((day - 1) / 7) + 1);
}

export function buildCourseWeeks(
  lessons: readonly LessonDefinition[] = LESSONS,
  quizLookup: (week: number) => WeeklyQuizDefinition | null = getQuizByWeek,
): CourseWeek[] {
  const weeks: CourseWeek[] = [];
  for (let i = 0; i < lessons.length; i += 7) {
    const slice = lessons.slice(i, i + 7);
    const week = Math.floor(i / 7) + 1;
    const meta = WEEK_METADATA[week] ?? {
      stage: 'B1 Mastery',
      title: `Week ${week}`,
      focus: '7 guided lessons and a 24-question Weekly Checkpoint Quiz.',
    };
    const dayStart = slice[0]?.day ?? (week - 1) * 7 + 1;
    const dayEnd = slice[slice.length - 1]?.day ?? dayStart + slice.length - 1;
    weeks.push({
      week,
      dayStart,
      dayEnd,
      stage: meta.stage,
      title: meta.title,
      focus: meta.focus,
      lessons: slice,
      quiz: quizLookup(week),
    });
  }
  return weeks;
}

export const COURSE_WEEKS: readonly CourseWeek[] = buildCourseWeeks();

export function getCourseWeek(weekNumber: number): CourseWeek | null {
  return COURSE_WEEKS.find((w) => w.week === weekNumber) ?? null;
}
