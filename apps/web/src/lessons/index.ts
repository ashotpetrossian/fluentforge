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
import { DAY15 } from './day15';
import { DAY16 } from './day16';
import { DAY17 } from './day17';
import { DAY18 } from './day18';
import { DAY19 } from './day19';
import { DAY20 } from './day20';
import { DAY21 } from './day21';
import { DAY22 } from './day22';
import { DAY23 } from './day23';
import { DAY24 } from './day24';
import { DAY25 } from './day25';
import { DAY26 } from './day26';
import { DAY27 } from './day27';
import { DAY28 } from './day28';
import { DAY29 } from './day29';
import { DAY30 } from './day30';
import { DAY31 } from './day31';
import { DAY32 } from './day32';
import { DAY33 } from './day33';
import { DAY34 } from './day34';
import { DAY35 } from './day35';
import { DAY36 } from './day36';
import { DAY37 } from './day37';
import { DAY38 } from './day38';
import { DAY39 } from './day39';
import { DAY40 } from './day40';
import { DAY41 } from './day41';
import { DAY42 } from './day42';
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
export { DAY15 } from './day15';
export { DAY16 } from './day16';
export { DAY17 } from './day17';
export { DAY18 } from './day18';
export { DAY19 } from './day19';
export { DAY20 } from './day20';
export { DAY21 } from './day21';
export { DAY22 } from './day22';
export { DAY23 } from './day23';
export { DAY24 } from './day24';
export { DAY25 } from './day25';
export { DAY26 } from './day26';
export { DAY27 } from './day27';
export { DAY28 } from './day28';
export { DAY29 } from './day29';
export { DAY30 } from './day30';
export { DAY31 } from './day31';
export { DAY32 } from './day32';
export { DAY33 } from './day33';
export { DAY34 } from './day34';
export { DAY35 } from './day35';
export { DAY36 } from './day36';
export { DAY37 } from './day37';
export { DAY38 } from './day38';
export { DAY39 } from './day39';
export { DAY40 } from './day40';
export { DAY41 } from './day41';
export { DAY42 } from './day42';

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
  DAY15,
  DAY16,
  DAY17,
  DAY18,
  DAY19,
  DAY20,
  DAY21,
  DAY22,
  DAY23,
  DAY24,
  DAY25,
  DAY26,
  DAY27,
  DAY28,
  DAY29,
  DAY30,
  DAY31,
  DAY32,
  DAY33,
  DAY34,
  DAY35,
  DAY36,
  DAY37,
  DAY38,
  DAY39,
  DAY40,
  DAY41,
  DAY42,
];
export const SECTION_COUNT = 5;

export function getLessonByDay(day: number): LessonDefinition | null {
  return LESSONS.find((l) => l.day === day) ?? null;
}

export function getLessonById(id: LessonId): LessonDefinition | null {
  return LESSONS.find((l) => l.id === id) ?? null;
}
