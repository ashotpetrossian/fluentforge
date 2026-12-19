import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  checkComparisonWriting,
  checkExperienceWriting,
  checkFuturePlansWriting,
  checkModalsWriting,
  checkPastStoryWriting,
  checkRoutineWriting,
  checkVerbPatternsWriting,
  matchesAny,
  normalize,
} from '../src/lib/lessonCheck';
import { DAY1, DAY2, DAY3, DAY4, DAY5, DAY6, DAY7, LESSONS } from '../src/lessons';

describe('lesson answer checking', () => {
  it('ignores case, punctuation and extra spaces', () => {
    expect(normalize('  I never drink   coffee in the evening. ')).toBe('i never drink coffee in the evening');
    expect(matchesAny('i NEVER drink coffee in the evening', ['I never drink coffee in the evening.'])).toBe(true);
  });

  it("accepts contractions and full forms including didn't / weren't and curly apostrophes", () => {
    expect(matchesAny("I'm rarely late for class", ["I'm rarely late for class."])).toBe(true);
    expect(matchesAny('I am rarely late for class.', ["I'm rarely late for class."])).toBe(true);
    expect(matchesAny('I\u2019m rarely late for class.', ['I am rarely late for class.'])).toBe(true);
    expect(matchesAny("'m often", ['am often'])).toBe(true);
    expect(matchesAny("We didn't arrive on schedule", ['We did not arrive on schedule.'])).toBe(true);
    expect(matchesAny('The roads were not empty.', ["The roads weren't empty."])).toBe(true);
  });

  it('rejects wrong word order and missing -s', () => {
    expect(matchesAny('Leo often is tired after work.', ['Leo is often tired after work.'])).toBe(false);
    expect(matchesAny('rarely go', ['rarely goes'])).toBe(false);
    expect(matchesAny('', ['energy'])).toBe(false);
  });

  it('finds adverb position mistakes in Day 1 free writing', () => {
    const r = checkRoutineWriting("I'm a night owl. I always am tired in the morning. I drink usually coffee at 9. I often stay up late.");
    expect(r.frequencyWords).toEqual(['always', 'usually', 'often']);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(2);
    expect(r.fixes.map((f) => f.to)).toEqual(['I am always', 'I usually drink']);
    expect(r.sentences).toBe(4);
  });

  it('finds Past Simple mistakes in Day 2 free writing', () => {
    const r = checkPastStoryWriting("Last summer I booked a flight. We didn't went on schedule. Did you arrived late? I meeted a passenger.");
    expect(r.grammarMatches.length).toBeGreaterThanOrEqual(3);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(2);
    expect(r.fixes.map((f) => f.to)).toEqual(["didn't go", 'Did you arrive', 'met']);
  });

  it('finds Future Plans mistakes in Day 3 free writing', () => {
    const r = checkFuturePlansWriting(
      "Next month I going to sign up for a class. I'm going to packing my books. Do you going to save money? On Saturday I'm meeting friends.",
    );
    expect(r.grammarMatches.length).toBeGreaterThanOrEqual(2);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(3);
    expect(r.fixes.map((f) => f.to)).toEqual(['going to pack', 'I am going to', 'Are you going to']);
  });

  it('finds Comparison mistakes in Day 4 free writing', () => {
    const r = checkComparisonWriting(
      'This neighborhood is more quieter then downtown. The train is convenienter, and this café has the most good atmosphere.',
    );
    expect(r.grammarMatches.length).toBeGreaterThanOrEqual(1);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(2);
    expect(r.fixes.map((f) => f.to)).toEqual(['quieter', 'more convenient', 'best', 'quieter than']);
  });

  it('finds Present Perfect mistakes in Day 5 free writing', () => {
    const r = checkExperienceWriting(
      "I have ate a spicy dish from abroad. I haven't never performed on a stage. Have you ever went there? I have tried many recipes.",
    );
    expect(r.grammarMatches.length).toBeGreaterThanOrEqual(2);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(['have eaten', 'Have you ever been', 'have never']);
  });

  it('finds Modal mistakes in Day 6 free writing', () => {
    const r = checkModalsWriting(
      "You should to stretch every hour for focus. She doesn't should skip water. He have to wear a helmet, and she doesn't has to buy a membership. Everyone must stop at red lights, and you should drink water.",
    );
    expect(r.grammarMatches).toEqual(['must stop', 'should drink']);
    expect(r.grammarMatches).not.toContain('should to');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(['should stretch', "shouldn't", 'He has to', "doesn't have to"]);
  });

  it('finds Verb Pattern mistakes in Day 7 free writing without flagging non-gerund nouns', () => {
    const r = checkVerbPatternsWriting(
      'I enjoy to work on a creative hobby. I avoid rushing. Elena decided joining a community garden, and I hope to learn woodworking.',
    );
    expect(r.grammarMatches).toEqual(['avoid rushing', 'hope to learn']);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(3);
    expect(r.fixes.map((f) => f.to)).toEqual(['enjoy working', 'decided to join']);

    // Regression checks from audit: non-gerund pronouns/nouns, contractions, temporal then, and going to + noun
    expect(checkVerbPatternsWriting('I want something relaxing in the morning and enjoy spring.').fixes).toEqual([]);
    expect(checkFuturePlansWriting("Tomorrow I'm going to running club and cooking class.").fixes).toEqual([]);
    expect(checkPastStoryWriting('What I did yesterday made me happy.').fixes).toEqual([]);
    expect(checkComparisonWriting('It was quieter then. We walked through the forest.').fixes).toEqual([]);
    expect(matchesAny("She's never been abroad.", ['She has never been abroad.'])).toBe(true);
    expect(matchesAny('He is taken many photos on his trips.', ['He has taken many photos on his trips.', "He's taken many photos on his trips."])).toBe(false);
    expect(matchesAny('This cafe has the best coffee on the block.', ['This café has the best coffee on the block.'])).toBe(true);
  });

  it('Day 1 through Day 7 answer keys are self-consistent and have zero grammar or vocabulary overlap across days', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(['day-1', 'day-2', 'day-3', 'day-4', 'day-5', 'day-6', 'day-7']);
    const seenGrammar = new Set<string>();
    const seenWords = new Set<string>();
    for (const lesson of [DAY1, DAY2, DAY3, DAY4, DAY5, DAY6, DAY7]) {
      expect(seenGrammar.has(lesson.grammarTopic.toLowerCase()), `Duplicate grammar topic: ${lesson.grammarTopic}`).toBe(false);
      seenGrammar.add(lesson.grammarTopic.toLowerCase());
      for (const v of lesson.vocab) {
        const key = v.word.toLowerCase();
        expect(seenWords.has(key), `Duplicate vocab word "${v.word}" in ${lesson.id}`).toBe(false);
        seenWords.add(key);
      }
      for (const h of lesson.helpfulWords) {
        const key = h.word.toLowerCase();
        expect(seenWords.has(key), `Duplicate helpful word "${h.word}" in ${lesson.id}`).toBe(false);
        seenWords.add(key);
      }
      for (const item of lesson.exercises.order) expect([...item.answer].sort()).toEqual([...item.words].sort());
      for (const w of lesson.match) expect(lesson.vocab.some((v) => v.word === w)).toBe(true);
      expect([...lesson.matchMeaningOrder].sort()).toEqual([...lesson.match].sort());
      for (const g of lesson.exercises.vocabGaps) expect(lesson.exercises.wordBank).toContain(g.answers[0]);
      expect(lesson.sectionMinutes.reduce((a, b) => a + b, 0)).toBe(lesson.minutes);
    }
  });

  it('every lesson text track and vocabulary word has a real pre-recorded audio file on disk', () => {
    const publicDir = fileURLToPath(new URL('../public', import.meta.url));
    for (const lesson of LESSONS) {
      for (const part of lesson.text) {
        expect(part.audio, `${lesson.id} text missing audio`).toBeTruthy();
        const abs = join(publicDir, part.audio!.replace(/^\//, ''));
        expect(existsSync(abs), `Missing audio file: ${abs}`).toBe(true);
        expect(statSync(abs).size).toBeGreaterThan(1000);
      }
      for (const v of lesson.vocab) {
        expect(v.audio, `${lesson.id} vocab "${v.word}" missing audio`).toBeTruthy();
        const abs = join(publicDir, v.audio!.replace(/^\//, ''));
        expect(existsSync(abs), `Missing audio file: ${abs}`).toBe(true);
        expect(statSync(abs).size).toBeGreaterThan(1000);
      }
      expect(lesson.aiTask.openingAudio, `${lesson.id} missing coach opening audio`).toBeTruthy();
      const coachAbs = join(publicDir, lesson.aiTask.openingAudio.replace(/^\//, ''));
      expect(existsSync(coachAbs), `Missing coach audio file: ${coachAbs}`).toBe(true);
      expect(statSync(coachAbs).size).toBeGreaterThan(1000);
    }
  });
});
