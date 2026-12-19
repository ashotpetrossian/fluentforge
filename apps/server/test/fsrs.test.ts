import { describe, expect, it } from 'vitest';
import { createEmptyCard } from 'ts-fsrs';
import { SEED_FOSSILS } from '@fluentforge/curriculum';
import { openSqliteDatabase } from '../src/db/sqlite';
import { initializeSchema } from '../src/db/schema';
import { Repositories } from '../src/db/repositories';
import {
  computePreviews,
  scheduleFsrsStep,
  TARGET_RETENTION,
  VaultService,
} from '../src/services/vault';

describe('ts-fsrs Error Vault interval progression', () => {
  it('uses target retention 0.90 and grows intervals across Good and Easy reviews while lapsing on Again', () => {
    expect(TARGET_RETENTION).toBe(0.9);

    const t0 = new Date('2026-01-01T09:00:00.000Z');
    const fresh = createEmptyCard(t0);
    const previews = computePreviews(fresh, t0);
    expect(previews[1]).toBeTruthy();
    expect(previews[2]).toBeTruthy();
    expect(previews[3]).toBeTruthy();
    expect(previews[4]).toBeTruthy();

    // Easy schedules farther ahead than Good, which schedules farther ahead than Again
    const afterAgain = scheduleFsrsStep(fresh, 1, t0);
    const afterGood1 = scheduleFsrsStep(fresh, 3, t0);
    const afterEasy1 = scheduleFsrsStep(fresh, 4, t0);

    expect(afterEasy1.due.getTime()).toBeGreaterThan(afterGood1.due.getTime());
    expect(afterGood1.due.getTime()).toBeGreaterThanOrEqual(afterAgain.due.getTime());
    expect(afterEasy1.stability).toBeGreaterThan(afterGood1.stability);

    // Consecutive Good reviews expand interval and stability monotonically
    const t1 = new Date(afterGood1.due.getTime() + 60_000);
    const afterGood2 = scheduleFsrsStep(afterGood1, 3, t1);
    const t2 = new Date(afterGood2.due.getTime() + 60_000);
    const afterGood3 = scheduleFsrsStep(afterGood2, 3, t2);

    const interval2 = afterGood2.due.getTime() - t1.getTime();
    const interval3 = afterGood3.due.getTime() - t2.getTime();
    expect(afterGood3.reps).toBe(3);
    expect(afterGood3.stability).toBeGreaterThan(afterGood2.stability);
    expect(interval3).toBeGreaterThan(interval2);

    // Lapsing a Review card with Again increments lapses and shortens the next due date
    const t3 = new Date(afterGood3.due.getTime() + 60_000);
    const lapsed = scheduleFsrsStep(afterGood3, 1, t3);
    expect(lapsed.lapses).toBe(afterGood3.lapses + 1);
    expect(lapsed.due.getTime() - t3.getTime()).toBeLessThan(interval3);
  });

  it('seeds all 15 Appendix A fossils idempotently and deduplicates captured mistakes', async () => {
    const db = await openSqliteDatabase(':memory:');
    try {
      initializeSchema(db);
      const repos = new Repositories(db);
      const vault = new VaultService(repos);
      const now = new Date('2026-01-01T10:00:00.000Z');
      const profile = repos.createDefaultProfile(now);

      const firstSeed = vault.seedFlagshipFossils(profile.id, now);
      const secondSeed = vault.seedFlagshipFossils(profile.id, now);

      expect(firstSeed).toBe(SEED_FOSSILS.length);
      expect(firstSeed).toBe(15);
      expect(secondSeed).toBe(0);

      const snapshot = vault.getVault(profile.id, now);
      expect(snapshot.cards).toHaveLength(15);
      expect(snapshot.dueCount).toBe(15);
      expect(snapshot.targetRetention).toBe(0.9);

      // Deduplicated capture (case-insensitive)
      const dup = vault.captureCard(
        profile.id,
        { front: 'MENAGER', back: 'manager', note: 'dup', source: 'game' },
        now,
      );
      expect(dup.created).toBe(false);

      const novel = vault.captureCard(
        profile.id,
        { front: 'responsable', back: 'responsible', note: 'ends in -ible', source: 'writing' },
        now,
      );
      expect(novel.created).toBe(true);

      // Review card via VaultService
      const reviewed = vault.reviewCard(profile.id, novel.card.id, 4, now);
      expect(reviewed).not.toBeNull();
      expect(reviewed!.reps).toBe(1);
      expect(new Date(reviewed!.due).getTime()).toBeGreaterThan(now.getTime());
    } finally {
      db.close();
    }
  });
});
