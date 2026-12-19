/**
 * Day 4 — "City Buzz or Quiet Coast?" (American English, A2 → B1, about 39 minutes).
 * 100% original text. Verified: 232 running words (A2 Key Reading Part 3 length),
 * American spelling ("downtown", "favorite", "farther"), international names only,
 * and 100% CEFR-J A1–A2 / taught-vocabulary coverage with Helpful Words notes (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY4: LessonDefinition = {
  id: 'day-4',
  day: 4,
  title: 'City Buzz or Quiet Coast?',
  cardSubtitle: 'Comparing places & choices · comparatives (-er / more … than) & superlatives (the -est / the most)',
  grammarTopic: 'Comparatives & Superlatives',
  vocabLead: 'Useful words for describing cities, towns, and everyday places. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'downtown', meaning: 'the busy center of a city with offices, shops, and restaurants', example: 'Living downtown is far more convenient than driving everywhere.', audio: '/audio/day4/v0.mp3' },
    { word: 'crowded', meaning: 'full of too many people', example: 'At first, the streets felt much noisier and more crowded than my hometown.', audio: '/audio/day4/v1.mp3' },
    { word: 'convenient', meaning: 'easy to reach or use, saving you time and effort', example: 'Taking the train to work is convenient and fast.', audio: '/audio/day4/v2.mp3' },
    { word: 'lively', meaning: 'full of energy, people, music, and things to do', example: 'Summer by the lake is the liveliest time of the year.', audio: '/audio/day4/v3.mp3' },
    { word: 'peaceful', meaning: 'calm and quiet, with no noise or stress', example: 'Sofia grew up in a peaceful coastal town.', audio: '/audio/day4/v4.mp3' },
    { word: 'commute', meaning: 'the regular daily trip between your home and your workplace', example: 'My commute takes only fifteen minutes by train.', audio: '/audio/day4/v5.mp3' },
    { word: 'affordable', meaning: 'not too expensive; priced so most people can pay for it', example: 'A smaller town on the coast is more affordable than a big city.', audio: '/audio/day4/v6.mp3' },
    { word: 'scenery', meaning: 'the natural view around you, such as mountains, trees, or the sea', example: 'The scenery by the sea is the most beautiful view Ben has ever lived near.', audio: '/audio/day4/v7.mp3' },
    { word: 'local', meaning: 'belonging to the neighborhood or town near where you live', example: 'Warm local cafés make the small town feel like home.', audio: '/audio/day4/v8.mp3' },
    { word: 'atmosphere', meaning: 'the general mood or feeling of a place', example: 'For Sofia, Chicago has the best atmosphere.', audio: '/audio/day4/v9.mp3' },
  ],

  match: ['downtown', 'crowded', 'convenient', 'commute', 'affordable', 'scenery'],
  matchMeaningOrder: ['commute', 'affordable', 'downtown', 'scenery', 'crowded', 'convenient'],

  text: [
    {
      heading: null,
      text: 'Where do you feel happiest: in the middle of a busy city or in a small town by the water? We asked two people who tried both to compare them.',
      audio: '/audio/day4/intro.mp3',
    },
    {
      heading: 'Sofia Morales, 31, architect, Chicago',
      text: '\u201CI grew up in a peaceful coastal town, so moving to downtown Chicago was a big change. At first, the streets felt much noisier and more crowded than my hometown. Now, living downtown is far more convenient than driving everywhere. My commute takes only fifteen minutes by train, and I can walk to a lively market and my favorite coffee shop. Rent is higher here, and apartments are smaller than houses by the coast, but Chicago has the best atmosphere for me. Summer by the lake is the liveliest time of the year, and every block has something new to explore.\u201D',
      audio: '/audio/day4/sofia.mp3',
    },
    {
      heading: 'Ben Carter, 37, software tester, Portland, Maine',
      text: '\u201CFive years ago, I left a big city because the traffic was getting worse every month. My smaller town on the coast is quieter and more affordable than the city, and the sea air feels better right away. My commute is shorter too, because I work from home three days a week. Of course, a small town is less lively late at night, and the airport is farther away when I visit family. Still, the scenery by the sea is the most beautiful view I have ever lived near. Warm local caf\u00E9s and quiet evenings are the easiest way for me to relax.\u201D',
      audio: '/audio/day4/ben.mp3',
    },
  ],

  helpfulWords: [
    { word: 'coastal', meaning: 'next to or near the ocean coast' },
    { word: 'hometown', meaning: 'the town or city where you grew up' },
    { word: 'rent', meaning: 'the money you pay each month to live in an apartment or house' },
    { word: 'block', meaning: 'one short section of a city street between two corners' },
  ],

  trueFalse: [
    { statement: 'Sofia grew up in a busy downtown neighborhood.', answer: false, why: '\u201CI grew up in a peaceful coastal town, so moving to downtown Chicago was a big change.\u201D' },
    { statement: 'Sofia’s morning commute takes fifteen minutes by train.', answer: true, why: '\u201CMy commute takes only fifteen minutes by train.\u201D' },
    { statement: 'Apartments in downtown Chicago are smaller than houses by the coast.', answer: true, why: '\u201CRent is higher here, and apartments are smaller than houses by the coast.\u201D' },
    { statement: 'Ben works from home three days a week.', answer: true, why: '\u201CMy commute is shorter too, because I work from home three days a week.\u201D' },
    { statement: 'The airport is closer to Ben’s small town than to the big city.', answer: false, why: '\u201CThe airport is farther away when I visit family.\u201D' },
  ],

  choice: [
    {
      question: 'What does Sofia enjoy most about living in downtown Chicago?',
      options: [
        'Rent is much cheaper than by the coast.',
        'Everything is convenient and the atmosphere is lively.',
        'The streets are always quiet and empty.',
      ],
      answer: 1,
      why: '\u201CLiving downtown is far more convenient than driving everywhere… Chicago has the best atmosphere for me.\u201D',
    },
    {
      question: 'Why did Ben leave the big city five years ago?',
      options: [
        'Because he wanted a longer daily commute',
        'Because the small town had a bigger airport',
        'Because the city traffic was getting worse every month',
      ],
      answer: 2,
      why: '\u201CFive years ago, I left a big city because the traffic was getting worse every month.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: comparatives & superlatives',
    subtitle: 'Use comparatives (-er / more … than) to compare two things, and superlatives (the -est / the most) for the #1 in a group.',
    visual: {
      kind: 'compare_ladder',
      rows: [
        { label: '1 syllable', base: 'short · small', comparative: 'shorter · smaller', superlative: 'the shortest · smallest' },
        { label: 'Ends in -y', base: 'lively · easy', comparative: 'livelier · easier', superlative: 'the liveliest · easiest' },
        { label: '2+ syllables', base: 'crowded · peaceful', comparative: 'more crowded · more peaceful', superlative: 'the most crowded · most peaceful' },
        { label: 'Irregular', base: 'good · bad · far', comparative: 'better · worse · farther', superlative: 'the best · worst · farthest' },
      ],
    },
    rules: {
      A: {
        title: 'Comparatives — comparing 2 things (-er / more + than)',
        formula: 'short adj + -er + than  ·  more / less + long adj + than',
        examples: [
          'Apartments are smaller than houses by the coast.',
          'Living downtown is far more convenient than driving everywhere.',
          'The sea air feels better, and traffic was getting worse.',
        ],
        wrongHint: 'Rule A: use -er for short adjectives (quieter, not more quieter) and more + long adjective + than (never then).',
        noticeWrongHint: 'Look again: this compares two things using -er or more + adjective + than.',
      },
      B: {
        title: 'Superlatives — #1 in a group of 3+ (the -est / the most)',
        formula: 'the + short adj + -est  ·  the most + long adj',
        examples: [
          'Chicago has the best atmosphere for me.',
          'Summer by the lake is the liveliest time of the year.',
          'The scenery by the sea is the most beautiful view I have ever lived near.',
        ],
        wrongHint: 'Rule B: always put "the" before a superlative (the best, the liveliest, the most beautiful — never the most liveliest).',
        noticeWrongHint: 'Look again: this names the #1 in a group using the + -est, the most, or the best.',
      },
    },
    notes: [
      {
        lead: 'Watch out — never double up:',
        body: 'Say "quieter" (NOT "more quieter") and "the liveliest" (NOT "the most liveliest"). For comparisons, spell the word "than" with an A (NOT "then").',
      },
      {
        lead: 'Spelling & strength boosters:',
        body: 'Double the last letter in short C-V-C adjectives (big → bigger → the biggest, hot → hotter → the hottest). Add "much" or "far" to make a comparison stronger (much noisier, far more convenient).',
      },
    ],
    highlightButton: 'Highlight comparisons in the text',
    highlightRegex:
      /\b(happiest|noisier|more crowded than|more convenient than|higher|smaller than|the best|the liveliest|worse|smaller|quieter|more affordable than|better|shorter|less lively|farther|the most beautiful|the easiest)\b/g,
    noticePrompt: 'Is each sentence from the text rule A (comparing 2 things) or rule B (superlative — #1 in a group)?',
    notice: [
      { sentence: 'The streets felt much noisier and more crowded than my hometown.', rule: 'A' },
      { sentence: 'Chicago has the best atmosphere for me.', rule: 'B' },
      { sentence: 'My smaller town on the coast is quieter and more affordable than the city.', rule: 'A' },
      { sentence: 'The scenery by the sea is the most beautiful view I have ever lived near.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['This town is more quieter than the city.', 'This town is quieter than the city.'], answer: 1, rule: 'A' },
      { options: ['Chicago has the best summer atmosphere.', 'Chicago has the most good summer atmosphere.'], answer: 0, rule: 'B' },
      { options: ['The train is more convenient than driving.', 'The train is convenienter than driving.'], answer: 0, rule: 'A' },
      { options: ['July is the liveliest month of the year.', 'July is the most liveliest month of the year.'], answer: 0, rule: 'B' },
      { options: ['Traffic was worse this morning than yesterday.', 'Traffic was badder this morning than yesterday.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the mistake in each sentence',
    rewriteHint: 'Each sentence has one common comparison mistake. Rewrite the full sentence correctly.',
    rewrite: [
      { sentence: 'The coastal town is more quieter than the city.', word: 'fix', answers: ['The coastal town is quieter than the city.'], rule: 'A' },
      { sentence: 'This café has the most good coffee on the block.', word: 'fix', answers: ['This café has the best coffee on the block.', 'This cafe has the best coffee on the block.'], rule: 'B' },
      { sentence: 'Taking the train is convenienter than driving.', word: 'fix', answers: ['Taking the train is more convenient than driving.'], rule: 'A' },
      { sentence: 'Summer is the most liveliest time by the lake.', word: 'fix', answers: ['Summer is the liveliest time by the lake.'], rule: 'B' },
      { sentence: 'The noise in the city was badder last year.', word: 'fix', answers: ['The noise in the city was worse last year.'], rule: 'A' },
      { sentence: 'This park is more peaceful then the main street.', word: 'fix', answers: ['This park is more peaceful than the main street.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with the comparative or superlative',
    verbFormHint: 'Use the adjective in parentheses. Remember "the" before superlatives.',
    verbForm: [
      { before: 'Living downtown is much', hint: 'convenient', after: 'than driving everywhere.', answers: ['more convenient'], rule: 'A' },
      { before: 'Small towns are usually', hint: 'affordable', after: 'than big cities.', answers: ['more affordable'], rule: 'A' },
      { before: 'For Sofia, Chicago has', hint: 'good', after: 'atmosphere of any city.', answers: ['the best'], rule: 'B' },
      { before: 'Ben’s daily commute is', hint: 'short', after: 'than it was five years ago.', answers: ['shorter'], rule: 'A' },
      { before: 'The coastal scenery is', hint: 'beautiful', after: 'view Ben has ever seen.', answers: ['the most beautiful'], rule: 'B' },
      { before: 'Friday evening is', hint: 'busy', after: 'time at the local market.', answers: ['the busiest'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the comparison questions',
    questionsHint: 'Write the comparative or superlative form of the adjective in parentheses. Read the answer to help you.',
    questionsWrongHint: 'Check whether the question compares two choices (Rule A) or asks for the #1 overall (Rule B). ',
    questions: [
      { before: 'Which city is', hint: 'crowded', after: ', Chicago or Portland?', answers: ['more crowded'], answerLine: 'Chicago is much more crowded.' },
      { before: 'What is', hint: 'peaceful', after: 'place in your neighborhood?', answers: ['the most peaceful'], answerLine: 'The small park near the river.' },
      { before: 'Is your commute', hint: 'easy', after: 'by train than by car?', answers: ['easier'], answerLine: 'Yes, it takes only fifteen minutes.' },
      { before: 'Which season is', hint: 'lively', after: 'by the lake?', answers: ['the liveliest', 'the most lively'], answerLine: 'Summer is the liveliest season.' },
      { before: 'Is the airport', hint: 'far', after: 'from your town than before?', answers: ['farther', 'further'], answerLine: 'Yes, it takes an hour to get there.' },
    ],
    wordBank: ['downtown', 'commute', 'peaceful', 'affordable', 'scenery', 'atmosphere'],
    vocabGaps: [
      { before: 'My morning', after: 'takes twenty minutes on the subway.', answers: ['commute'] },
      { before: 'We found a bright,', after: 'apartment that easily fits our monthly budget.', answers: ['affordable'] },
      { before: 'The warm lighting and soft music give this café a great', after: '.', answers: ['atmosphere'] },
      { before: 'On Sundays, the mountain road is quiet and', after: '.', answers: ['peaceful'] },
      { before: 'Most of the tall office buildings and theaters are', after: '.', answers: ['downtown'] },
      { before: 'From the train window, we enjoyed the coastal', after: 'the whole way.', answers: ['scenery'] },
    ],
    order: [
      { words: ['than', 'is', 'The coast', 'the city', 'quieter'], answer: ['The coast', 'is', 'quieter', 'than', 'the city'], end: '.', rule: 'A' },
      { words: ['more', 'Taking the train', 'convenient', 'is', 'than driving'], answer: ['Taking the train', 'is', 'more', 'convenient', 'than driving'], end: '.', rule: 'A' },
      { words: ['has', 'This neighborhood', 'atmosphere', 'the best'], answer: ['This neighborhood', 'has', 'the best', 'atmosphere'], end: '.', rule: 'B' },
      { words: ['the most', 'What is', 'place', 'in your city', 'peaceful'], answer: ['What is', 'the most', 'peaceful', 'place', 'in your city'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Comparing Two Places',
    topicTitle: 'Comparing Two Places You Know',
    goalSummary:
      'Chat for 3–5 short turns comparing two places you know (cities, neighborhoods, or cafés) using at least 3 comparisons (including at least 1 superlative like the best / the most …) and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      'Hi! Today let’s compare two places you know well—two cities, neighborhoods, or favorite spots. First question: which two places would you compare, and how is one better or more convenient than the other?',
    openingAudio: '/audio/day4/coach_open.mp3',
    prompt: 'Chat with your AI coach comparing two places you know well.',
    intent: 'comparison',
    placeholder: 'Type or speak a full sentence, e.g. My neighborhood is quieter and more affordable than downtown…',
    grammarRequirement: 'Use at least 3 comparisons (comparatives with -er / more … than and at least 1 superlative with the -est / the most / the best).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Comparisons + superlative',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'comparison',
    ideas: [
      'My neighborhood is quieter and more affordable than downtown.',
      'The commute is shorter, and the local cafés are more peaceful.',
      'Downtown is more crowded, but it is far more convenient.',
      'For me, the park by the water has the best atmosphere and the most beautiful scenery.',
    ],
    example:
      'I would compare downtown with my quiet neighborhood near the park. Downtown is much more crowded and louder, but it is far more convenient for work and shopping. My neighborhood is more affordable and peaceful, and my commute is easier by train. For me, the little local café near the river has the best atmosphere and the most relaxing scenery in town.',
  },
};
