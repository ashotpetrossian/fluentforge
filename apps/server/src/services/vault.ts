/**
 * Personal Error Vault powered by the official `ts-fsrs` (FSRS-4.5) algorithm
 * with target retention 0.90 (SPEC §3.2, §7).
 */
import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from 'ts-fsrs';
import {
  SEED_FOSSILS,
  type CardSource,
  type CardState,
  type Rating as ApiRating,
  type VaultCardDTO,
  type VaultResponse,
} from '@fluentforge/curriculum';
import type { FsrsCardRow, Repositories } from '../db/repositories';

export const TARGET_RETENTION = 0.9;

const scheduler = fsrs({ request_retention: TARGET_RETENTION });

const RATING_TO_GRADE: Readonly<Record<ApiRating, Grade>> = {
  1: Rating.Again,
  2: Rating.Hard,
  3: Rating.Good,
  4: Rating.Easy,
};

function stateToLabel(state: number): CardState {
  switch (state) {
    case State.Learning:
      return 'Learning';
    case State.Review:
      return 'Review';
    case State.Relearning:
      return 'Relearning';
    default:
      return 'New';
  }
}

export function formatInterval(from: Date, to: Date): string {
  const diffMs = Math.max(0, to.getTime() - from.getTime());
  const minutes = Math.round(diffMs / 60_000);
  if (minutes < 1) return '<1m';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(diffMs / 3_600_000);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(diffMs / 86_400_000);
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.max(1, Math.round(days / 30))}mo`;
  return `${Math.max(1, Math.round(days / 365))}y`;
}

export function rowToFsrsCard(row: FsrsCardRow): Card {
  const base = createEmptyCard(new Date(row.due));
  const card: Card = {
    ...base,
    due: new Date(row.due),
    stability: row.stability,
    difficulty: row.difficulty,
    elapsed_days: row.elapsedDays,
    scheduled_days: row.scheduledDays,
    reps: row.reps,
    lapses: row.lapses,
    state: row.state as State,
    ...(row.lastReview ? { last_review: new Date(row.lastReview) } : {}),
  };
  if ('learning_steps' in card) {
    (card as Card & { learning_steps: number }).learning_steps = row.learningSteps;
  }
  return card;
}

export function extractLearningSteps(card: Card): number {
  const maybe = (card as Card & { learning_steps?: number }).learning_steps;
  return typeof maybe === 'number' && Number.isFinite(maybe) ? maybe : 0;
}

export function computePreviews(card: Card, now: Date): Record<ApiRating, string> {
  const scheduling = scheduler.repeat(card, now);
  return {
    1: formatInterval(now, scheduling[Rating.Again].card.due),
    2: formatInterval(now, scheduling[Rating.Hard].card.due),
    3: formatInterval(now, scheduling[Rating.Good].card.due),
    4: formatInterval(now, scheduling[Rating.Easy].card.due),
  };
}

export function toVaultCardDTO(row: FsrsCardRow, now: Date): VaultCardDTO {
  const card = rowToFsrsCard(row);
  return {
    id: row.id,
    front: row.front,
    back: row.back,
    note: row.note,
    source: row.source,
    ...(row.lensId ? { lensId: row.lensId } : {}),
    due: row.due,
    state: stateToLabel(row.state),
    reps: row.reps,
    lapses: row.lapses,
    stability: Math.round(row.stability * 1000) / 1000,
    difficulty: Math.round(row.difficulty * 1000) / 1000,
    ...(row.lastReview ? { lastReview: row.lastReview } : {}),
    previews: computePreviews(card, now),
  };
}

/** Pure FSRS step helper (exported for direct unit testing of ts-fsrs progression). */
export function scheduleFsrsStep(card: Card, rating: ApiRating, now: Date): Card {
  const grade = RATING_TO_GRADE[rating];
  const recordLog = scheduler.repeat(card, now);
  return recordLog[grade].card;
}

export class VaultService {
  constructor(private readonly repos: Repositories) {}

  /** Idempotently seeds all 15 Appendix A baseline fossils for Flagship Track learners. */
  seedFlagshipFossils(profileId: string, now: Date): number {
    let createdCount = 0;
    const empty = createEmptyCard(now);
    const iso = now.toISOString();
    for (const fossil of SEED_FOSSILS) {
      const res = this.repos.insertFsrsCardIfAbsent({
        profileId,
        front: fossil.wrong,
        back: fossil.right,
        note: fossil.note,
        source: 'seed',
        due: empty.due.toISOString(),
        stability: empty.stability,
        difficulty: empty.difficulty,
        elapsedDays: empty.elapsed_days,
        scheduledDays: empty.scheduled_days,
        learningSteps: extractLearningSteps(empty),
        reps: empty.reps,
        lapses: empty.lapses,
        state: empty.state,
        createdAt: iso,
      });
      if (res.created) createdCount++;
    }
    return createdCount;
  }

  captureCard(
    profileId: string,
    input: { front: string; back: string; note?: string; source: CardSource; lensId?: string },
    now: Date,
  ): { card: VaultCardDTO; created: boolean } {
    const empty = createEmptyCard(now);
    const res = this.repos.insertFsrsCardIfAbsent({
      profileId,
      front: input.front.trim(),
      back: input.back.trim(),
      note: (input.note ?? '').trim(),
      source: input.source,
      ...(input.lensId ? { lensId: input.lensId } : {}),
      due: empty.due.toISOString(),
      stability: empty.stability,
      difficulty: empty.difficulty,
      elapsedDays: empty.elapsed_days,
      scheduledDays: empty.scheduled_days,
      learningSteps: extractLearningSteps(empty),
      reps: empty.reps,
      lapses: empty.lapses,
      state: empty.state,
      createdAt: now.toISOString(),
    });
    return {
      card: toVaultCardDTO(res.card, now),
      created: res.created,
    };
  }

  getVault(profileId: string, now: Date): VaultResponse {
    const rows = this.repos.listFsrsCards(profileId);
    const nowMs = now.getTime();
    let dueCount = 0;
    const cards = rows.map((row) => {
      if (new Date(row.due).getTime() <= nowMs) dueCount++;
      return toVaultCardDTO(row, now);
    });
    return {
      cards,
      dueCount,
      targetRetention: TARGET_RETENTION,
    };
  }

  reviewCard(profileId: string, cardId: string, rating: ApiRating, now: Date): VaultCardDTO | null {
    const existing = this.repos.getFsrsCardById(profileId, cardId);
    if (!existing) return null;
    const currentCard = rowToFsrsCard(existing);
    const nextCard = scheduleFsrsStep(currentCard, rating, now);
    const updated = this.repos.updateFsrsCardSchedule(profileId, cardId, {
      due: nextCard.due.toISOString(),
      stability: nextCard.stability,
      difficulty: nextCard.difficulty,
      elapsedDays: nextCard.elapsed_days,
      scheduledDays: nextCard.scheduled_days,
      learningSteps: extractLearningSteps(nextCard),
      reps: nextCard.reps,
      lapses: nextCard.lapses,
      state: nextCard.state,
      lastReview: (nextCard.last_review ?? now).toISOString(),
    });
    return updated ? toVaultCardDTO(updated, now) : null;
  }
}
