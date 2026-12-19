/**
 * Unit tests for FluentForge arcade games: pure scoring, RNG, mistake capture,
 * procedural SFX safety in Node, all 8 games' logic helpers, metadata & scene coverage.
 */
import { describe, expect, it } from 'vitest';
import {
  BOSS_EPISODES,
  CONTRAST_KEYS,
  GAME_IDS,
  INTENTS,
  SCENE_KEYS,
  type MarketplaceBossItem,
  type VerbMagnetItem,
} from '@fluentforge/curriculum';
import { sfx } from '../../src/audio/procedural-sfx';
import { SCENE_LABELS } from '../../src/components/scenes/labels';
import { GAME_META } from '../../src/games/meta';
import {
  applyBossDelta,
  applyFossilFix,
  BOSS_EPISODE_META,
  BOSS_INITIAL_METER,
  buildBridgeSentence,
  buildIntentOptions,
  buildReplyChunkPool,
  buildVerbComplementOptions,
  checkBonusWordOrder,
  clampBossMeter,
  computeTowerStability,
  CONTRAST_CUES,
  extractBaseVerbCue,
  fillVerbGap,
  findFossilSpan,
  groupBossEpisodes,
  highlightTrickyLetters,
  isSpellingCorrect,
  matchMinimalPairTranscript,
  RELATION_META,
  splitBridgeGap,
  splitSignalRuns,
  toGerund,
  tokenizeSentence,
} from '../../src/games/shared/logic';
import { makeMistake, mergeMistake } from '../../src/games/shared/mistakes';
import { hashSeed, itemSeed, roundSeed, seededShuffle } from '../../src/games/shared/rng';
import {
  accuracyPct,
  addRawPoints,
  formatClock,
  INITIAL_SCORE,
  performanceLabel,
  resolveTimeLimit,
  roundSize,
  scoreItem,
  scoreStep,
  speedBonus,
  streakMultiplier,
} from '../../src/games/shared/scoring';

describe('procedural-sfx (Node / headless safety)', () => {
  it('never throws when AudioContext is missing and toggles mute state cleanly', () => {
    const initial = sfx.isMuted();
    sfx.setMuted(false);
    expect(sfx.isMuted()).toBe(false);
    expect(() => {
      sfx.correct();
      sfx.wrong();
      sfx.tick();
      sfx.levelUp();
      sfx.click();
      sfx.combo(1);
      sfx.combo(6);
      sfx.combo(99);
    }).not.toThrow();

    sfx.setMuted(true);
    expect(sfx.isMuted()).toBe(true);
    expect(() => {
      sfx.correct();
      sfx.combo(3);
    }).not.toThrow();
    sfx.setMuted(initial);
  });
});

describe('coverage contracts (games, scenes, contrasts, episodes)', () => {
  it('defines GAME_META for all 8 canonical GAME_IDS', () => {
    expect(Object.keys(GAME_META).sort()).toEqual([...GAME_IDS].sort());
    for (const id of GAME_IDS) {
      expect(GAME_META[id].title.length).toBeGreaterThan(2);
      expect(GAME_META[id].controls.length).toBeGreaterThan(10);
      expect(GAME_META[id].accent).toContain('var(--ff-');
    }
  });

  it('defines SCENE_LABELS for all 16 canonical SCENE_KEYS', () => {
    expect(Object.keys(SCENE_LABELS).sort()).toEqual([...SCENE_KEYS].sort());
    for (const key of SCENE_KEYS) {
      expect(SCENE_LABELS[key].trim().length).toBeGreaterThan(4);
    }
  });

  it('covers every ContrastKey and every BossEpisode', () => {
    expect(Object.keys(CONTRAST_CUES).sort()).toEqual([...CONTRAST_KEYS].sort());
    expect(Object.keys(BOSS_EPISODE_META).sort()).toEqual([...BOSS_EPISODES].sort());
  });
});

describe('shared scoring, rng, and mistake capture', () => {
  it('applies streak multiplier progression and caps at 4x', () => {
    expect(streakMultiplier(0)).toBe(1);
    expect(streakMultiplier(2)).toBe(1);
    expect(streakMultiplier(3)).toBe(2);
    expect(streakMultiplier(6)).toBe(3);
    expect(streakMultiplier(9)).toBe(4);
    expect(streakMultiplier(25)).toBe(4);
  });

  it('computes score steps, resets streak on error, and formats clocks', () => {
    let st = INITIAL_SCORE;
    const s1 = scoreStep(st, true, 100, 20);
    expect(s1.points).toBe(120);
    st = s1.state;
    st = scoreStep(st, true, 100, 0).state;
    const s3 = scoreStep(st, true, 100, 0);
    expect(s3.multiplier).toBe(2);
    expect(s3.points).toBe(200);
    st = scoreStep(s3.state, false).state;
    expect(st.streak).toBe(0);
    expect(st.maxStreak).toBe(3);
    st = addRawPoints(st, 50);
    st = scoreItem(st, true);
    expect(st.correct).toBe(1);
    expect(st.answered).toBe(1);
    expect(speedBonus(0, 10_000, 50)).toBe(50);
    expect(speedBonus(10_000, 10_000, 50)).toBe(0);
    expect(accuracyPct(7, 8)).toBe(88);
    expect(formatClock(125)).toBe('2:05');
    expect(resolveTimeLimit('lesson', undefined, { lesson: 120, arcade: 150 })).toBe(120);
    expect(resolveTimeLimit('arcade', 10, { lesson: 120, arcade: 150 })).toBe(20);
    expect(roundSize('lesson', 30)).toBe(8);
    expect(roundSize('arcade', 30)).toBe(20);
    expect(performanceLabel(95)).toContain('Outstanding');
  });

  it('shuffles deterministically per round seed and deduplicates mistakes', () => {
    const ids = ['a', 'b', 'c', 'd', 'e'];
    const s1 = roundSeed(ids, 1);
    const s2 = roundSeed(ids, 2);
    expect(s1).toBe(roundSeed(ids, 1));
    expect(s1).not.toBe(s2);
    expect(seededShuffle(ids, s1)).toEqual(seededShuffle(ids, s1));
    expect(itemSeed(s1, 'a')).not.toBe(itemSeed(s1, 'b'));
    expect(hashSeed('fluentforge')).toBeGreaterThan(0);

    const m1 = makeMistake('menager', 'manager', 'Open jaw /æ/');
    const m2 = makeMistake('MENAGER', 'manager', 'Duplicate case');
    let list = mergeMistake([], m1);
    list = mergeMistake(list, m2);
    expect(list).toHaveLength(1);
    expect(list[0]?.right).toBe('manager');
  });
});

describe('1. Fossil Hunter logic', () => {
  it('flags every token overlapping a multi-word fossil and handles punctuation', () => {
    const tokens = tokenizeSentence('I work at marketplace manager.', 'at marketplace manager');
    const flagged = tokens.filter((t) => t.isFossil).map((t) => t.text);
    expect(flagged).toEqual(['at', 'marketplace', 'manager.']);
  });

  it('respects word boundaries for single-letter fossils like lowercase i', () => {
    const sentence = 'In my free time i watch TV.';
    const span = findFossilSpan(sentence, 'i');
    expect(span).not.toBeNull();
    expect(sentence.slice(span!.start, span!.end)).toBe('i');
    const tokens = tokenizeSentence(sentence, 'i');
    expect(tokens.filter((t) => t.isFossil).map((t) => t.text)).toEqual(['i']);
  });

  it('applies replacement fixes and clean Ø deletions', () => {
    expect(applyFossilFix('I watch a TV every evening.', 'a', 'Ø')).toBe('I watch TV every evening.');
    expect(applyFossilFix('I am a menager.', 'menager', 'manager')).toBe('I am a manager.');
  });
});

describe('2. Verb Magnet logic', () => {
  const sampleIng: VerbMagnetItem = {
    id: 'vm-1',
    verb: 'enjoy',
    magnet: 'ing',
    sentence: 'I enjoy ___ (read) business biographies on flights.',
    answer: 'reading',
    bonus: ['I', 'enjoy', 'reading', 'on', 'flights.'],
  };

  it('extracts base cue, derives gerunds cleanly, builds 4 unique options, and fills gaps', () => {
    expect(extractBaseVerbCue(sampleIng.sentence)).toBe('read');
    expect(toGerund('make')).toBe('making');
    expect(toGerund('plan')).toBe('planning');
    expect(toGerund('lie')).toBe('lying');

    const opts = buildVerbComplementOptions(sampleIng, 42);
    expect(opts).toHaveLength(4);
    expect(opts).toContain('reading');
    expect(opts).toContain('to read');
    expect(opts).toContain('read');

    expect(fillVerbGap(sampleIng.sentence, 'reading')).toBe('I enjoy reading business biographies on flights.');
    expect(checkBonusWordOrder(['I', 'enjoy', 'reading'], ['I', 'enjoy', 'reading'])).toBe(true);
    expect(checkBonusWordOrder(['enjoy', 'I', 'reading'], ['I', 'enjoy', 'reading'])).toBe(false);
  });
});

describe('3. Sound-Spelling X-Ray logic', () => {
  it('highlights contiguous and non-contiguous tricky letters and validates spelling', () => {
    const runs = highlightTrickyLetters('because', 'au');
    expect(runs).toEqual([
      { text: 'bec', tricky: false },
      { text: 'au', tricky: true },
      { text: 'se', tricky: false },
    ]);

    const splitRuns = highlightTrickyLetters('manager', 'a, e');
    expect(splitRuns.some((r) => r.tricky && r.text === 'a')).toBe(true);
    expect(splitRuns.some((r) => r.tricky && r.text === 'e')).toBe(true);

    expect(isSpellingCorrect('  Marketplace ', 'marketplace')).toBe(true);
    expect(isSpellingCorrect('marcetplace', 'marketplace')).toBe(false);
  });
});

describe('4. Prompt Radar logic', () => {
  it('splits signal runs case-insensitively, builds 4 distinct intents, and shuffles chunk pools', () => {
    const runs = splitSignalRuns('What are your goals in five years?', 'in five years');
    expect(runs.find((r) => r.isSignal)?.text).toBe('in five years');

    for (const intent of INTENTS) {
      const choices = buildIntentOptions(intent, 77);
      expect(choices).toHaveLength(4);
      expect(new Set(choices).size).toBe(4);
      expect(choices).toContain(intent);
    }

    const pool = buildReplyChunkPool(['In five years,', 'I plan', 'to lead a team.'], ['I worked yesterday'], 12);
    expect(pool).toHaveLength(4);
    expect(pool.filter((t) => t.isDistractor)).toHaveLength(1);
    expect(pool.filter((t) => !t.isDistractor)).toHaveLength(3);
  });
});

describe('5. Preposition Bridge logic', () => {
  it('splits around ___ and handles zero-article Ø tiles cleanly', () => {
    expect(splitBridgeGap('I work ___ marketplace manager.')).toEqual(['I work', 'marketplace manager.']);
    expect(buildBridgeSentence('I work ___ marketplace manager.', 'as a')).toBe('I work as a marketplace manager.');
    expect(buildBridgeSentence('I rarely watch ___ TV on weekdays.', 'Ø')).toBe('I rarely watch TV on weekdays.');
  });
});

describe('6. Minimal Pair Duel logic', () => {
  it('matches spoken transcripts accurately to target, foil, or unclear', () => {
    expect(matchMinimalPairTranscript('west', 'west', 'vest')).toBe('target');
    expect(matchMinimalPairTranscript('I said vest.', 'west', 'vest')).toBe('foil');
    expect(matchMinimalPairTranscript('not vest, west!', 'west', 'vest')).toBe('target');
    expect(matchMinimalPairTranscript('hello there', 'ship', 'sheep')).toBe('unclear');
  });
});

describe('7. Logic Linker Towers logic', () => {
  it('computes bounded tower stability and provides metadata for every relation', () => {
    expect(computeTowerStability(0, 0)).toBe(100);
    expect(computeTowerStability(1, 2)).toBe(68);
    expect(computeTowerStability(0, 20)).toBe(15);
    expect(RELATION_META.concession.label).toBe('Concession');
    expect(RELATION_META.result.label).toBe('Result');
  });
});

describe('8. Marketplace Boss logic', () => {
  it('groups episodes in order and clamps Clarity/Politeness meters to 0..100', () => {
    const scenes: MarketplaceBossItem[] = [
      {
        id: 's-1',
        episode: 'vip_seller_launch',
        speaker: 'Account Director',
        line: 'Can you confirm our launch timeline?',
        choices: [
          { text: 'Yes, we launch Monday.', clarity: 2, politeness: 1, feedback: 'Clear and reassuring.', best: true },
          { text: 'Maybe soon.', clarity: -2, politeness: -1, feedback: 'Too vague.' },
        ],
      },
      {
        id: 's-2',
        episode: 'wrong_restaurant_order',
        speaker: 'Server',
        line: 'Here is your pasta.',
        choices: [
          { text: 'Excuse me, could you change this for the salad, please?', clarity: 2, politeness: 2, feedback: 'Polite and specific.', best: true },
          { text: 'Wrong food.', clarity: -1, politeness: -2, feedback: 'Too abrupt.' },
        ],
      },
      {
        id: 's-3',
        episode: 'vip_seller_launch',
        speaker: 'Account Director',
        line: 'What about catalog photos?',
        choices: [
          { text: 'Our operations team uploaded them today.', clarity: 2, politeness: 1, feedback: 'Great follow-up.', best: true },
          { text: 'No idea.', clarity: -2, politeness: -2, feedback: 'Unprepared.' },
        ],
      },
    ];

    const grouped = groupBossEpisodes(scenes);
    expect(grouped).toHaveLength(2);
    expect(grouped[0]?.episode).toBe('vip_seller_launch');
    expect(grouped[0]?.scenes.map((s) => s.id)).toEqual(['s-1', 's-3']);
    expect(grouped[1]?.episode).toBe('wrong_restaurant_order');

    expect(clampBossMeter(-10)).toBe(0);
    expect(clampBossMeter(140)).toBe(100);
    expect(applyBossDelta(BOSS_INITIAL_METER, 2)).toBe(84);
    expect(applyBossDelta(BOSS_INITIAL_METER, -2)).toBe(36);
    expect(applyBossDelta(95, 2)).toBe(100);
    expect(applyBossDelta(5, -2)).toBe(0);
  });
});
