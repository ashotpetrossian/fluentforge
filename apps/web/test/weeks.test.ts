import { describe, expect, it } from 'vitest';
import { LESSONS } from '../src/lessons';
import { buildCourseWeeks, COURSE_WEEKS, getCourseWeek, getWeekForDay } from '../src/lib/weeks';

describe('Course weeks grouping', () => {
  it('groups all 70 lessons into 10 weeks of exactly 7 lessons + 1 checkpoint quiz each', () => {
    expect(COURSE_WEEKS).toHaveLength(10);

    const seenDays: number[] = [];
    for (const [idx, week] of COURSE_WEEKS.entries()) {
      const expectedWeek = idx + 1;
      expect(week.week).toBe(expectedWeek);
      expect(week.lessons).toHaveLength(7);
      expect(week.dayStart).toBe((expectedWeek - 1) * 7 + 1);
      expect(week.dayEnd).toBe(expectedWeek * 7);
      expect(week.quiz).not.toBeNull();
      expect(week.quiz?.week).toBe(expectedWeek);
      expect(week.quiz?.dayRange).toEqual([week.dayStart, week.dayEnd]);
      expect(week.stage.length).toBeGreaterThan(0);
      expect(week.stage).not.toMatch(/B2|B1\+/);
      expect(week.title.length).toBeGreaterThan(0);
      expect(week.focus.length).toBeGreaterThan(0);

      for (const lesson of week.lessons) {
        seenDays.push(lesson.day);
        expect(getWeekForDay(lesson.day)).toBe(expectedWeek);
      }
    }

    expect(seenDays).toEqual(LESSONS.map((l) => l.day));
  });

  it('resolves valid and invalid week lookups cleanly', () => {
    expect(getCourseWeek(1)?.dayStart).toBe(1);
    expect(getCourseWeek(2)?.dayStart).toBe(8);
    expect(getCourseWeek(3)?.dayStart).toBe(15);
    expect(getCourseWeek(4)?.dayStart).toBe(22);
    expect(getCourseWeek(5)?.dayStart).toBe(29);
    expect(getCourseWeek(6)?.dayStart).toBe(36);
    expect(getCourseWeek(7)?.dayStart).toBe(43);
    expect(getCourseWeek(8)?.dayStart).toBe(50);
    expect(getCourseWeek(9)?.dayStart).toBe(57);
    expect(getCourseWeek(10)?.dayStart).toBe(64);
    expect(getCourseWeek(0)).toBeNull();
    expect(getCourseWeek(11)).toBeNull();
    expect(getCourseWeek(-1)).toBeNull();
  });

  it('provides a clean fallback when future weeks beyond metadata are added', () => {
    const customWeeks = buildCourseWeeks(LESSONS.slice(0, 7), () => null);
    expect(customWeeks).toHaveLength(1);
    expect(customWeeks[0]?.quiz).toBeNull();
  });
});
