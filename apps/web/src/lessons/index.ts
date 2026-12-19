import type { LessonId } from '@fluentforge/curriculum';
import { DAY1 } from './day1';
import { DAY2 } from './day2';
import { DAY3 } from './day3';
import { DAY4 } from './day4';
import { DAY5 } from './day5';
import { DAY6 } from './day6';
import { DAY7 } from './day7';
import { DAY8 } from './day8';
import { DAY9 } from './day9';
import { DAY10 } from './day10';
import { DAY11 } from './day11';
import { DAY12 } from './day12';
import { DAY13 } from './day13';
import { DAY14 } from './day14';
import type { LessonDefinition } from './types';

export * from './types';
export { DAY1 } from './day1';
export { DAY2 } from './day2';
export { DAY3 } from './day3';
export { DAY4 } from './day4';
export { DAY5 } from './day5';
export { DAY6 } from './day6';
export { DAY7 } from './day7';
export { DAY8 } from './day8';
export { DAY9 } from './day9';
export { DAY10 } from './day10';
export { DAY11 } from './day11';
export { DAY12 } from './day12';
export { DAY13 } from './day13';
export { DAY14 } from './day14';

export const LESSONS: readonly LessonDefinition[] = [
  DAY1,
  DAY2,
  DAY3,
  DAY4,
  DAY5,
  DAY6,
  DAY7,
  DAY8,
  DAY9,
  DAY10,
  DAY11,
  DAY12,
  DAY13,
  DAY14,
];
export const SECTION_COUNT = 5;

export function getLessonByDay(day: number): LessonDefinition | null {
  return LESSONS.find((l) => l.day === day) ?? null;
}

export function getLessonById(id: LessonId): LessonDefinition | null {
  return LESSONS.find((l) => l.id === id) ?? null;
}
