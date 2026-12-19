import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  checkComparisonWriting,
  checkExperienceWriting,
  checkFirstConditionalWriting,
  checkFuturePlansWriting,
  checkModalsWriting,
  checkPastContinuousWriting,
  checkPastHabitsWriting,
  checkPastStoryWriting,
  checkPossibilityModalsWriting,
  checkPresentPerfectTimeWriting,
  checkQuantifiersWriting,
  checkRelativeClausesWriting,
  checkRoutineWriting,
  checkVerbPatternsWriting,
  matchesAny,
  normalize,
} from '../src/lib/lessonCheck';
import { DAY1, DAY2, DAY3, DAY4, DAY5, DAY6, DAY7, DAY8, DAY9, DAY10, DAY11, DAY12, DAY13, DAY14, LESSONS } from '../src/lessons';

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

  it('finds Past Continuous mistakes in Day 8 free writing without flagging "if I were" or counting malformed forms', () => {
    const r = checkPastContinuousWriting(
      "We was waiting for the storm to pass. I was walk home with an umbrella when the power suddenly went out. They didn't were carrying a flashlight, while a neighbor was bringing hot tea and we were laughing. If I were there, I would help.",
    );
    expect(r.grammarMatches).toEqual(['was bringing', 'were laughing']);
    expect(r.grammarMatches).not.toContain('was waiting');
    expect(r.grammarMatches).not.toContain('were carrying');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(['We were', 'was walking', "weren't"]);
  });

  it('finds First Conditional mistakes in Day 9 free writing without counting malformed will forms', () => {
    const r = checkFirstConditionalWriting(
      "If it will rain on Saturday, we will to pack our backup gear in the backpack. If she won't check the forecast, the sound don't will work. If everyone brings sunscreen, we will hike the canyon trail during cool daylight and won't feel tired.",
    );
    expect(r.grammarMatches).toEqual(['will hike', "won't feel"]);
    expect(r.grammarMatches).not.toContain('will rain');
    expect(r.grammarMatches).not.toContain('will to');
    expect(r.grammarMatches).not.toContain('will work');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual(['if it rains', "if she doesn't check", 'will pack', "won't"]);
  });

  it('finds Present Perfect for/since & just/already/yet mistakes in Day 10 free writing', () => {
    const r = checkPresentPerfectTimeWriting(
      "I live in Madison since 2022, and I have owned my cozy flower shop since four years. Omar has worked at the hotel for 2021. We haven't already painted the lobby, and have you yet repaired the stairs? My colleague and I have just delivered flowers and have improved our website recently.",
    );
    expect(r.grammarMatches.length).toBeGreaterThanOrEqual(4);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual([
      'for four years',
      'since 2021',
      'I have lived',
      "haven't painted ... yet",
      'have you repaired ... yet',
    ]);
  });

  it('finds Countable/Uncountable & Quantifier mistakes in Day 11 free writing without counting malformed pairs', () => {
    const r = checkQuantifiersWriting(
      'I never buy too much snacks, and I avoid a few salt. This bowl is enough warm for two portions. I buy a few fresh vegetables, a little cooking oil, and keep enough containers so we avoid food waste and stay on budget. Avoid informations too.',
    );
    expect(r.grammarMatches).toEqual(['a few fresh', 'a little cooking', 'enough containers']);
    expect(r.grammarMatches).not.toContain('too much snacks');
    expect(r.grammarMatches).not.toContain('a few salt');
    expect(r.grammarMatches).not.toContain('enough warm');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual(['too many snacks', 'a little salt', 'warm enough', 'information']);
  });

  it('finds Defining Relative Clause mistakes in Day 12 free writing without counting malformed clauses', () => {
    const r = checkRelativeClausesWriting(
      'Rosa is a generous mentor which encourages students, and she is a reliable friend who she listens. It is a bright studio where has tall windows and a quiet park where we gather regularly there. I trust neighbors who support everyone, a room which has warm light, and a café where we belong.',
    );
    expect(r.grammarMatches).toEqual(['neighbors who support', 'room which has', 'café where we']);
    expect(r.grammarMatches).not.toContain('mentor which encourages');
    expect(r.grammarMatches).not.toContain('studio where has');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(6);
    expect(r.fixes.map((f) => f.to)).toEqual(['mentor who', 'studio which has', 'where we gather regularly', 'who listens']);
  });

  it('finds Past Habit mistakes in Day 13 free writing without counting malformed forms', () => {
    const r = checkPastHabitsWriting(
      "During my childhood, my family didn't used to have internet, and we used to walked to the bookstore. Did you used to keep a diary? Now I use to stream digital playlists. Back then I used to borrow books, we didn't use to stream songs, and today I usually listen to the radio.",
    );
    expect(r.grammarMatches).toEqual(['used to borrow', "didn't use to stream", 'usually listen']);
    expect(r.grammarMatches).not.toContain('used to walked');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual(["didn't use to", 'Did you use to', 'Now I usually', 'used to walk']);
  });

  it('finds Possibility & Deduction modal mistakes in Day 14 free writing without counting malformed forms', () => {
    const r = checkPossibilityModalsWriting(
      "The gate is locked, so the boat mustn't be here yet, and my train might to leave early. The crew could opens another boat, and she must being nearby. Because of the delay clue, there must be heavy fog, they can't be far away, and they might return soon to confirm.",
    );
    expect(r.grammarMatches).toEqual(['must be', "can't be", 'might return']);
    expect(r.grammarMatches).not.toContain('might to');
    expect(r.grammarMatches).not.toContain('could opens');
    expect(r.grammarMatches).not.toContain('must being');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(["can't be", 'might leave', 'must be', 'could open']);
  });

  it('Day 1 through Day 14 answer keys are self-consistent and have zero grammar or vocabulary overlap across days', () => {
    expect(LESSONS.map((l) => l.id)).toEqual([
      'day-1',
      'day-2',
      'day-3',
      'day-4',
      'day-5',
      'day-6',
      'day-7',
      'day-8',
      'day-9',
      'day-10',
      'day-11',
      'day-12',
      'day-13',
      'day-14',
    ]);
    const seenGrammar = new Set<string>();
    const seenWords = new Set<string>();
    for (const lesson of [DAY1, DAY2, DAY3, DAY4, DAY5, DAY6, DAY7, DAY8, DAY9, DAY10, DAY11, DAY12, DAY13, DAY14]) {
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
