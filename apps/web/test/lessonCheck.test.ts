import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  checkArticlesWriting,
  checkComparisonWriting,
  checkConnectorsWriting,
  checkExperienceWriting,
  checkFirstConditionalWriting,
  checkFuturePlansWriting,
  checkIndirectQuestionsWriting,
  checkLessonWriting,
  checkModalsWriting,
  checkPastContinuousWriting,
  checkPastHabitsWriting,
  checkPastStoryWriting,
  checkPassiveWriting,
  checkPossibilityModalsWriting,
  checkPresentPerfectTimeWriting,
  checkQuantifiersWriting,
  checkQuestionTagsWriting,
  checkRelativeClausesWriting,
  checkRoutineWriting,
  checkSecondConditionalWriting,
  checkStateActionWriting,
  checkVerbPatternsWriting,
  matchesAny,
  normalize,
} from '../src/lib/lessonCheck';
import { LESSONS } from '../src/lessons';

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

  it('finds State Verb & Present Continuous mistakes in Day 15 free writing without counting malformed forms', () => {
    const r = checkStateActionWriting(
      "I am understanding the project now, and she is preferring quiet mornings. I currently working on a deadline. Normally I manage a team, this week I'm covering reception, I'm learning new phrases, and I believe communication helps us adapt.",
    );
    expect(r.grammarMatches).toEqual(["i'm covering", "i'm learning", 'i believe']);
    expect(r.grammarMatches).not.toContain('am understanding');
    expect(r.grammarMatches).not.toContain('is preferring');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual(['I understand', 'she prefers', 'I am currently working']);
  });

  it('finds Article mistakes in Day 16 free writing', () => {
    const r = checkArticlesWriting(
      'I am architect who waited a hour outside an university after the dinner in United States. Yesterday I visited an independent café, the café had warm sunlight, and good design improves coffee culture.',
    );
    expect(r.grammarMatches).toContain('an independent');
    expect(r.grammarMatches).toContain('the café');
    expect(r.grammarMatches).toContain('good design');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(['I am an architect', 'an hour', 'a university', 'after dinner', 'the United States']);
  });

  it('finds Passive Voice mistakes in Day 17 free writing', () => {
    const r = checkPassiveWriting(
      'Every mug is bake inside a kiln, and old bikes is restored here. The bridge was build in 1924. In our craft workshop, clay cups are shaped by hand, scraps are recycled, and our studio was founded in 1988.',
    );
    expect(r.grammarMatches).toEqual(['are shaped', 'are recycled', 'was founded']);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(['is baked', 'was built', 'bikes are restored']);
  });

  it('finds Second Conditional mistakes in Day 18 free writing', () => {
    const r = checkSecondConditionalWriting(
      'If I would have freedom, I would to explore a remote island. If I am you, I would rest. If I had an extra day, I would donate to a charity, and if I were you, I would not hesitate.',
    );
    expect(r.grammarMatches).toContain('would rest');
    expect(r.grammarMatches).toContain('would donate');
    expect(r.grammarMatches).toContain('if i were');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual(['if I had', 'if I were you', 'would explore']);
  });

  it('finds Connector mistakes in Day 19 free writing without counting malformed pairs', () => {
    const r = checkConnectorsWriting(
      'Although it rained steadily, but we ran. Because the wind was loud, so we moved inside. We stopped because of it was slippery. It felt chaotic, however we persisted. Even though we hit an unexpected obstacle, we switched plans because we stayed determined, so the outcome was worthwhile. However, everyone felt exhausted.',
    );
    expect(r.grammarMatches).toEqual(['even though', 'because', 'so', 'however']);
    expect(r.grammarMatches).not.toContain('although');
    expect(r.grammarMatches).not.toContain('because of');
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(6);
    expect(r.fixes.map((f) => f.to)).toEqual([
      'Although it rained steadily,',
      'because the wind was loud,',
      'because it was',
      '. However,',
    ]);
  });

  it('finds Polite Indirect Question mistakes in Day 20 free writing without counting inverted forms', () => {
    const r = checkIndirectQuestionsWriting(
      'Could you tell me where is the entrance? Do you know what time does the exhibit open? Do you know is this seat available? Could you tell me which platform the Boston departure leaves from, and could you let me know whether audio assistance is available?',
    );
    expect(r.grammarMatches).toEqual([
      'could you tell me which platform the boston departure',
      'could you let me know whether audio',
    ]);
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(5);
    expect(r.fixes.map((f) => f.to)).toEqual([
      'Could you tell me where the entrance is',
      'Do you know what time the exhibit opens',
      'Do you know if this seat is',
    ]);
  });

  it('finds Question Tag & Natural Agreement mistakes in Day 21 free writing without counting malformed forms', () => {
    const r = checkQuestionTagsWriting(
      "You love live jazz, isn't it? I'm early tonight, amn't I? Neither don't I! So do I! Neither have I! The orchid room smells charming, doesn't it? Friendly conversations help people connect.",
    );
    expect(r.grammarMatches).toEqual(['so do i', 'neither have i', "doesn't it"]);
    expect(r.grammarMatches).not.toContain("isn't it");
    expect(r.grammarMatches).not.toContain("amn't i");
    expect(r.vocabularyCount).toBeGreaterThanOrEqual(4);
    expect(r.fixes.map((f) => f.to)).toEqual(["You love live jazz, don't you", "aren't I", 'Neither do I']);
  });

  it('checks Weeks 4–6 (Days 22–42) offline writing checkers, mistake detection, and contractions', () => {
    expect(matchesAny("I'd already packed.", ['I had already packed.'])).toBe(true);
    expect(matchesAny("You'd better check first.", ['You had better check first.'])).toBe(true);
    expect(matchesAny("I'd rather walk than drive.", ['I would rather walk than drive.'])).toBe(true);
    expect(matchesAny("We'll have finished by May.", ['We will have finished by May.'])).toBe(true);
    expect(matchesAny("She hadn't left yet.", ['She had not left yet.'])).toBe(true);
    expect(matchesAny("They couldn't come.", ['They could not come.'])).toBe(true);
    expect(matchesAny("I can't wait.", ['I cannot wait.'])).toBe(true);

    // Week 4 spot checks
    expect(checkLessonWriting('day-22', 'By the time we arrived, the bus had went without our luggage.').fixes.map((f) => f.to)).toContain('had gone');
    expect(checkLessonWriting('day-23', 'She said me the announcement was early and told that everyone waited.').fixes.map((f) => f.to)).toEqual(['told me', 'said that']);
    expect(checkLessonWriting('day-24', 'I have been knowing my progress for months.').fixes.map((f) => f.to)).toContain('have known');
    expect(checkLessonWriting('day-25', 'Do not put off it—pick up it and figure out it today!').fixes.map((f) => f.to)).toEqual(['put it off', 'pick it up', 'figure it out']);
    expect(checkLessonWriting('day-26', 'The wind was very freezing and I felt boring during the talk.').fixes.map((f) => f.to)).toEqual(['absolutely freezing', 'I felt bored']);
    expect(checkLessonWriting('day-27', 'Next year I will can swim, and I could to float easily.').fixes.map((f) => f.to)).toEqual(['could float', 'will be able to']);
    expect(checkLessonWriting('day-28', 'He said me we had went through a turning point and picked up it.').fixes.length).toBeGreaterThanOrEqual(2);

    // Week 5 spot checks
    expect(checkLessonWriting('day-29', "She mustn't have left it, and I should of checked.").fixes.map((f) => f.to)).toEqual(["can't have", 'should have']);
    expect(checkLessonWriting('day-30', 'If I would have known earlier, I would have went home.').fixes.map((f) => f.to)).toEqual(['if I had known', 'would have gone']);
    expect(checkLessonWriting('day-31', 'I wish I have more flexibility and wish I would have started earlier.').fixes.map((f) => f.to)).toEqual(['wish I had', 'wish I had']);
    expect(checkLessonWriting('day-32', "The shop, that opened a century ago, honors a founder who's craftsmanship lasts.").fixes.map((f) => f.to)).toEqual([', which opened', 'whose craftsmanship']);
    expect(checkLessonWriting('day-33', 'We had fixed our roof, and I painted the shed by my own.').fixes.map((f) => f.to)).toEqual(['had our roof fixed', 'on my own']);
    expect(checkLessonWriting('day-34', "Don't forget packing the checklist, and I'll never forget to visit that ridge.").fixes.length).toBeGreaterThanOrEqual(2);
    expect(checkLessonWriting('day-35', 'At noon I will be work, and by May we will have went abroad.').fixes.map((f) => f.to)).toEqual(['will be working', 'will have gone']);

    // Week 6 spot checks
    expect(checkLessonWriting('day-36', "Despite of the muddy tide, we'll go unless you don't hurry in case it will rain.").fixes.map((f) => f.to)).toEqual(['despite', 'unless you hurry', 'in case it rains']);
    expect(checkLessonWriting('day-37', 'I am used to wake early while getting used to live here.').fixes.map((f) => f.to)).toEqual(['am used to waking', 'getting used to living']);
    expect(checkLessonWriting('day-38', 'It was so a vivid show and such remarkable that it felt enough warm to stay.').fixes.map((f) => f.to)).toEqual(['such a vivid show', 'so remarkable that', 'warm enough to']);
    expect(checkLessonWriting('day-39', 'My rhythm is very easier and as smoother as before.').fixes.map((f) => f.to)).toEqual(['much easier', 'as smooth as']);
    expect(checkLessonWriting('day-40', "You had better to check, hadn't better rush, and I'd rather to walk.").fixes.map((f) => f.to)).toEqual(['had better check', 'had better not', "'d rather walk"]);
    expect(checkLessonWriting('day-41', 'The tram is being build and the plan must approved soon.').fixes.map((f) => f.to)).toEqual(['is being built', 'must be approved']);
    expect(checkLessonWriting('day-42', 'What I love most it is clarity, and it was our bond what mattered.').fixes.map((f) => f.to)).toEqual(['What I love most is', 'It was our bond that']);

    // Every single Days 22–42 model example passes its own checker with 0 mistakes and >=2 vocab
    for (const lesson of LESSONS.filter((l) => l.day >= 22 && l.day <= 42)) {
      const r = checkLessonWriting(lesson.id, lesson.aiTask.example);
      expect(r.fixes, `${lesson.id} model example triggered unexpected fixes: ${JSON.stringify(r.fixes)}`).toEqual([]);
      expect(r.vocabularyCount, `${lesson.id} model example vocab count too low`).toBeGreaterThanOrEqual(2);
      expect(r.grammarMatches.length, `${lesson.id} model example grammar match count too low`).toBeGreaterThanOrEqual(2);
    }
  });

  it('checks Weeks 7–10 (Days 43–70) offline writing checkers, mistake detection, and model examples', () => {
    // Week 7 spot checks
    expect(checkLessonWriting('day-43', 'As soon as my flight will land at the terminal, I going to claim my bag.').fixes.map((f) => f.to)).toEqual([
      'As soon as my flight lands',
      'I am going to claim',
    ]);
    expect(
      checkLessonWriting('day-44', "I didn't buy nothing warm, everyone are resting, and I want warm something.").fixes.map((f) => f.to),
    ).toEqual(["didn't buy anything", 'everyone is', 'something warm']);
    expect(
      checkLessonWriting('day-45', 'Neither oak or beige worked, both rugs is cozy, and neither of us are worried.').fixes.map((f) => f.to),
    ).toEqual(['Neither oak nor', 'both rugs are', 'neither of us is']);
    expect(
      checkLessonWriting('day-46', 'Submit the form until Friday, stay open by six, and we spoke during forty minutes.').fixes.map((f) => f.to),
    ).toEqual(['Submit the form by Friday', 'stay open until six', 'for forty minutes']);
    expect(
      checkLessonWriting('day-47', 'He sprints fastly, slices evenly the apples, cooks very good, and trained hardly.').fixes.map((f) => f.to),
    ).toEqual(['fast', 'slices the apples evenly', 'cooks very well', 'trained hard']);
    expect(
      checkLessonWriting('day-48', 'If water will freeze, it expands; when it rains tomorrow, we stay inside.').fixes.map((f) => f.to),
    ).toEqual(['If water freezes', 'if it rains tomorrow']);
    expect(
      checkLessonWriting('day-49', 'These metal one are sturdy, show me another straps, and others customers agree.').fixes.map((f) => f.to),
    ).toEqual(['These metal ones', 'other straps', 'other customers']);

    // Week 8 spot checks
    expect(
      checkLessonWriting('day-50', 'She did a mistake, made research online, and made a short break.').fixes.map((f) => f.to),
    ).toEqual(['made a mistake', 'did research', 'took a short break']);
    expect(
      checkLessonWriting('day-51', 'She is good in soccer, proud for her team, interested to code, and different of us.').fixes.map((f) => f.to),
    ).toEqual(['good at soccer', 'proud of', 'interested in coding', 'different from']);
    expect(
      checkLessonWriting('day-52', 'It depends of traffic, we discussed about timing, and she called to the clinic.').fixes.map((f) => f.to),
    ).toEqual(['depends on', 'discussed', 'called the']);
    expect(
      checkLessonWriting('day-53', 'Meet me on the fountain, walk across the dark tunnel, and step in the warm greenhouse.').fixes.map((f) => f.to),
    ).toEqual(['Meet me at the fountain', 'walk through the dark tunnel', 'step into the warm greenhouse']);
    expect(
      checkLessonWriting('day-54', 'Explain me this worksheet, she suggested me to study, and can you borrow me a clamp?').fixes.map((f) => f.to),
    ).toEqual(['Explain this worksheet to me', 'suggested studying', 'lend me a clamp']);
    expect(
      checkLessonWriting('day-55', 'Every stalls open at nine, we worked whole the day, and most of people love fairs.').fixes.map((f) => f.to),
    ).toEqual(['the whole day', 'Every stall', 'most people']);
    expect(
      checkLessonWriting('day-56', 'Would you mind to wait, I was wondering if could we sit, and would you like sitting outside?').fixes.map((f) => f.to),
    ).toEqual(['Would you mind waiting', 'I was wondering if we could', 'Would you like to sit']);

    // Week 9 spot checks
    expect(
      checkLessonWriting('day-57', 'We arrived early for to test audio, and besides check clamps we set up chairs.').fixes.map((f) => f.to),
    ).toEqual(['in order to test', 'besides checking']);
    expect(
      checkLessonWriting('day-58', "In my view, I think it is slow, I'm disagree with you, and readers tend preferring novels.").fixes.map((f) => f.to),
    ).toEqual(['In my view,', 'I disagree', 'tend to prefer']);
    expect(
      checkLessonWriting('day-59', 'In one hand the lodge is worth to book, and instead of drive we walked.').fixes.map((f) => f.to),
    ).toEqual(['On the one hand', 'worth booking', 'instead of driving']);
    expect(
      checkLessonWriting('day-60', 'It runs two times faster as before, costs nearly around $40, and I ride every other days.').fixes.map((f) => f.to),
    ).toEqual(['twice as fast as', 'roughly', 'every other day']);
    expect(
      checkLessonWriting('day-61', "It suppose to arrive Tuesday, turned out be cracked, and I didn't meant to rush.").fixes.map((f) => f.to),
    ).toEqual(['It was supposed to', 'turned out to be', "didn't mean to"]);
    expect(
      checkLessonWriting('day-62', 'We ended up to stay late, she gets along everyone, and let us check out it!').fixes.map((f) => f.to),
    ).toEqual(['ended up staying', 'gets along with everyone', 'check it out']);
    expect(
      checkLessonWriting('day-63', 'To be honest with, you kidding! What relief, that make sense!').fixes.map((f) => f.to),
    ).toEqual(['To be honest', "You're kidding", 'What a relief', 'That makes sense']);

    // Week 10 spot checks
    expect(
      checkLessonWriting('day-64', 'He had went early, since January I scanned photos, and when the reunion will start we share.').fixes.map((f) => f.to),
    ).toEqual(['when the reunion starts', 'had gone', 'I have scanned']);
    expect(
      checkLessonWriting('day-65', 'Could you tell me where is the south pier, would you mind to check, and if the ferry will cancel we bus.').fixes.map((f) => f.to),
    ).toEqual(['Could you tell me where the south pier is', 'would you mind checking', 'if the ferry cancels']);
    expect(
      checkLessonWriting('day-66', 'The chart is painting now, they made careful research, and submit the draft until Friday.').fixes.map((f) => f.to),
    ).toEqual(['The chart is being painted', 'did careful research', 'submit the draft by Friday']);
    expect(
      checkLessonWriting('day-67', "You'd better to hydrate, I am used to unplug early, and I avoid to sit all day.").fixes.map((f) => f.to),
    ).toEqual(["'d better hydrate", 'am used to unplugging', 'avoid sitting']);
    expect(
      checkLessonWriting('day-68', 'It had so a gripping plotline, I felt gripping by it, and the film, that won awards, shone.').fixes.map((f) => f.to),
    ).toEqual(['such a gripping plotline', 'felt gripped by', ', which won']);
    expect(
      checkLessonWriting('day-69', 'Explain me this phrase, it depends of practice, despite of rain I live here since three years.').fixes.map((f) => f.to),
    ).toEqual(['Explain this phrase to me', 'depends on', 'despite', 'I have lived here for three years']);
    expect(
      checkLessonWriting('day-70', 'I used to dreading calls, now I am used to speak aloud, and once the ceremony will finish we celebrate.').fixes.map((f) => f.to),
    ).toEqual(['used to dread', 'am used to speaking', 'once the ceremony finishes']);

    // Every single Days 43–70 model example passes its own checker with 0 fixes, >=2 vocab, >=2 grammar matches, and both rules covered
    for (const lesson of LESSONS.filter((l) => l.day >= 43 && l.day <= 70)) {
      const r = checkLessonWriting(lesson.id, lesson.aiTask.example);
      expect(r.fixes, `${lesson.id} model example triggered unexpected fixes: ${JSON.stringify(r.fixes)}`).toEqual([]);
      expect(r.vocabularyCount, `${lesson.id} model example vocab count too low`).toBeGreaterThanOrEqual(2);
      expect(r.grammarMatches.length, `${lesson.id} model example grammar match count too low`).toBeGreaterThanOrEqual(2);
      expect(r.nextTip, `${lesson.id} model example missed Rule A or Rule B`).not.toContain('BOTH');
    }
  });

  it('Day 1 through Day 70 answer keys are self-consistent and have zero grammar or vocabulary overlap across days', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(Array.from({ length: 70 }, (_, i) => `day-${i + 1}`));
    const seenGrammar = new Set<string>();
    const seenWords = new Set<string>();
    for (const lesson of LESSONS) {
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
      const lowerBank = lesson.exercises.wordBank.map((w) => w.toLowerCase());
      for (const g of lesson.exercises.vocabGaps) expect(lowerBank).toContain(g.answers[0]!.toLowerCase());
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
