import type { Curriculum, DayKind, DayProgressDTO, ProgressResponse, StepKey } from '@fluentforge/curriculum';
import type { Repositories } from '../db/repositories';

const STEP_XP: Readonly<Record<StepKey, number>> = {
  warmup: 15,
  reading: 20,
  lab: 20,
  game: 25,
  output: 30,
  review: 15,
  arena: 35,
  boss: 50,
  consolidation: 40,
  exam: 100,
};

function requiredStepsForKind(kind: DayKind | undefined): readonly StepKey[] {
  switch (kind) {
    case 'arena':
      return ['warmup', 'arena', 'output', 'review'];
    case 'boss':
      return ['warmup', 'boss', 'output', 'review'];
    case 'consolidation':
      return ['warmup', 'consolidation', 'output', 'review'];
    case 'milestone_exam':
      return ['exam'];
    case 'core':
    default:
      return ['warmup', 'reading', 'lab', 'game', 'output', 'review'];
  }
}

function toUtcDateKey(iso: string): string {
  return iso.slice(0, 10);
}

function prevUtcDateKey(dateKey: string): string {
  const dt = new Date(`${dateKey}T00:00:00.000Z`);
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

export class ProgressService {
  constructor(
    private readonly repos: Repositories,
    private readonly curriculum: Curriculum | null,
  ) {}

  completeStep(profileId: string, day: number, step: StepKey, score: number | undefined, now: Date): DayProgressDTO {
    const existing = this.repos.getDayProgress(profileId, day);
    const steps = { ...(existing?.steps ?? {}) };
    const prevStep = steps[step];
    const isNewCompletion = !prevStep?.completed;

    steps[step] = {
      completed: true,
      ...(score !== undefined
        ? { score: prevStep?.score !== undefined ? Math.max(prevStep.score, score) : score }
        : prevStep?.score !== undefined
          ? { score: prevStep.score }
          : {}),
      at: now.toISOString(),
    };

    const bonus = score !== undefined && score >= 90 ? 5 : 0;
    const addedXp = isNewCompletion ? STEP_XP[step] + bonus : 0;

    const dayKind = this.curriculum?.dayByNumber.get(day)?.kind;
    const required = requiredStepsForKind(dayKind);
    const completed = required.every((key) => Boolean(steps[key]?.completed));

    const updated: DayProgressDTO = {
      day,
      steps,
      completed,
      xp: (existing?.xp ?? 0) + addedXp,
      updatedAt: now.toISOString(),
    };

    this.repos.upsertDayProgress(profileId, updated);

    // Advance the learner's saved pause/resume bookmark automatically to the next uncompleted step
    if (completed) {
      const nextDay = Math.min(90, day + 1);
      this.repos.updateProfilePosition(profileId, nextDay, 'warmup', now);
    } else {
      const nextStep = required.find((key) => !steps[key]?.completed) ?? step;
      this.repos.updateProfilePosition(profileId, day, nextStep, now);
    }

    return updated;
  }

  savePosition(profileId: string, day: number, step: StepKey, now: Date): { lastDay: number; lastStep: StepKey } {
    const safeDay = Math.max(1, Math.min(90, Math.trunc(day)));
    this.repos.updateProfilePosition(profileId, safeDay, step, now);
    return { lastDay: safeDay, lastStep: step };
  }

  getProgress(profileId: string, now: Date): ProgressResponse {
    const profile = this.repos.getProfileById(profileId);
    const days = this.repos.listDayProgress(profileId);
    const attempts = this.repos.listAttemptLogs(profileId);

    const totalXp = days.reduce((sum, d) => sum + d.xp, 0);
    const completedSet = new Set(days.filter((d) => d.completed).map((d) => d.day));
    let currentDay = 1;
    for (let d = 1; d <= 90; d++) {
      if (!completedSet.has(d)) {
        currentDay = d;
        break;
      }
      if (d === 90) currentDay = 90;
    }

    // Collect distinct UTC activity dates from completed steps and logged attempts
    const activeDates = new Set<string>();
    for (const d of days) {
      for (const st of Object.values(d.steps)) {
        if (st?.completed && st.at) activeDates.add(toUtcDateKey(st.at));
      }
    }
    for (const a of attempts) {
      if (a.createdAt) activeDates.add(toUtcDateKey(a.createdAt));
    }

    const todayKey = now.toISOString().slice(0, 10);
    const yesterdayKey = prevUtcDateKey(todayKey);
    let cursor = activeDates.has(todayKey) ? todayKey : activeDates.has(yesterdayKey) ? yesterdayKey : null;
    let streakDays = 0;
    while (cursor && activeDates.has(cursor)) {
      streakDays++;
      cursor = prevUtcDateKey(cursor);
    }

    return {
      days,
      totalXp,
      streakDays,
      currentDay,
      lastDay: profile?.lastDay ?? currentDay,
      lastStep: profile?.lastStep ?? 'warmup',
    };
  }
}
