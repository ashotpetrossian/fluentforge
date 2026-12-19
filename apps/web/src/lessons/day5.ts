/**
 * Day 5 — "Have You Ever Tried That?" (American English, A2 → B1, about 39 minutes).
 * 100% original text. Verified: 230 running words (A2 Key Reading Part 3 length),
 * American spelling ("traveled", "favorite"), international names only, and
 * 100.0% CEFR-J A1–A2 / taught-vocabulary coverage with Helpful Words notes (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY5: LessonDefinition = {
  id: 'day-5',
  day: 5,
  title: 'Have You Ever Tried That?',
  cardSubtitle: 'Life experiences · Present Perfect (have / has + V3, ever / never) vs. Past Simple',
  grammarTopic: 'Present Perfect vs. Past Simple',
  vocabLead: 'Everyday words for new experiences, feelings, cooking, and performing. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'experience', meaning: 'something you have done or lived through', example: 'We asked two people about experiences they have never forgotten.', audio: '/audio/day5/v0.mp3' },
    { word: 'brave', meaning: 'ready to try something new or hard without giving up', example: 'In the end, Nadia crossed the quiet lake and felt so brave.', audio: '/audio/day5/v1.mp3' },
    { word: 'nervous', meaning: 'a little worried or tense before doing something new', example: 'I felt really nervous when I saw the audience sitting close to the stage.', audio: '/audio/day5/v2.mp3' },
    { word: 'proud', meaning: 'feeling happy and good about something you did', example: 'After crossing the lake on her own, she felt really proud.', audio: '/audio/day5/v3.mp3' },
    { word: 'abroad', meaning: 'in or to another country', example: 'I have never traveled abroad, though I hope to go next year.', audio: '/audio/day5/v4.mp3' },
    { word: 'dish', meaning: 'a type of prepared food served as part of a meal', example: 'Have you ever cooked a dish from a country you have never visited?', audio: '/audio/day5/v5.mp3' },
    { word: 'recipe', meaning: 'a list of ingredients and steps for cooking a meal', example: 'I love food, and I have tried recipes from all over the world.', audio: '/audio/day5/v6.mp3' },
    { word: 'perform', meaning: 'to play music, sing, or act in front of other people', example: 'Lucas had always wanted to perform on a real stage.', audio: '/audio/day5/v7.mp3' },
    { word: 'stage', meaning: 'the raised area where musicians or actors perform', example: 'Two months ago, he played his guitar on a small café stage.', audio: '/audio/day5/v8.mp3' },
    { word: 'unforgettable', meaning: 'so special that you will always remember it', example: 'I have also been on one unforgettable weekend trip.', audio: '/audio/day5/v9.mp3' },
  ],

  match: ['brave', 'nervous', 'proud', 'abroad', 'recipe', 'perform'],
  matchMeaningOrder: ['abroad', 'perform', 'brave', 'recipe', 'nervous', 'proud'],

  text: [
    {
      heading: null,
      text: 'Trying something for the first time can feel hard, yet it often brings our best stories. We asked two people about experiences they have never forgotten.',
      audio: '/audio/day5/intro.mp3',
    },
    {
      heading: 'Nadia Benali, 29, nurse, Seattle',
      text: '\u201CHave you ever cooked a dish from a country you have never visited? I love food, and I have tried recipes from all over the world. I have never traveled abroad, though I hope to go next year. Still, I have eaten spicy food at local markets and made fresh soup for my friends. I have also been on one unforgettable weekend trip. Last July, my sister invited me to try a kayak on the lake. I felt very nervous at first because I have never been strong at water sports. In the end, I crossed the quiet lake and felt so brave and proud.\u201D',
      audio: '/audio/day5/nadia.mp3',
    },
    {
      heading: 'Lucas Meyer, 34, music teacher, San Diego',
      text: '\u201CI have loved music all my life, and I have written many short songs in my notebook. Still, I have only performed on a real stage once. Two months ago, a local caf\u00E9 invited new musicians to play on Friday night. I felt really nervous when I saw the audience sitting close to the stage. My hands shook at first, yet I played my guitar and sang two songs from start to finish. When the audience started to clap, I smiled so wide. I have taken on many small challenges, and that evening was unforgettable.\u201D',
      audio: '/audio/day5/lucas.mp3',
    },
  ],

  helpfulWords: [
    { word: 'kayak', meaning: 'a small, narrow boat for one or two people moved with a paddle' },
    { word: 'spicy', meaning: 'having a strong, hot flavor from spices' },
    { word: 'audience', meaning: 'the group of people watching a show or concert' },
    { word: 'clap', meaning: 'to hit your hands together to show you enjoyed a show' },
  ],

  trueFalse: [
    { statement: 'Nadia has already traveled to three countries abroad.', answer: false, why: '\u201CI have never traveled abroad, though I hope to go next year.\u201D' },
    { statement: 'Nadia tried a kayak on the lake last July after her sister invited her.', answer: true, why: '\u201CLast July, my sister invited me to try a kayak on the lake.\u201D' },
    { statement: 'Nadia felt calm right away when she tried the kayak.', answer: false, why: '\u201CI felt very nervous at first because I have never been strong at water sports.\u201D' },
    { statement: 'Lucas performed two songs at a local café two months ago.', answer: true, why: '\u201CTwo months ago, a local caf\u00E9 invited new musicians… I played my guitar and sang two songs.\u201D' },
    { statement: 'The audience clapped after Lucas finished his songs.', answer: true, why: '\u201CWhen the audience started to clap, I smiled so wide.\u201D' },
  ],

  choice: [
    {
      question: 'How does Nadia enjoy food from other countries even though she has never been abroad?',
      options: [
        'She only watches cooking videos online.',
        'She tries international recipes and eats spicy food at local markets.',
        'Her sister brings her meals from another country.',
      ],
      answer: 1,
      why: '\u201CI have tried recipes from all over the world… I have eaten spicy food at local markets.\u201D',
    },
    {
      question: 'Why was Friday night at the local café special for Lucas?',
      options: [
        'It was his first time performing on a real stage in front of an audience.',
        'He bought a brand-new guitar that evening.',
        'He won first prize in a singing contest.',
      ],
      answer: 0,
      why: '\u201CI have only performed on a real stage once. Two months ago, a local caf\u00E9 invited new musicians to play on Friday night.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Present Perfect vs. Past Simple',
    subtitle: 'Use Present Perfect (have / has + past participle) for life experiences at any time up to now, and Past Simple when you say exactly when it happened.',
    visual: {
      kind: 'experience_bridge',
      participles: [
        ['be', 'was / were', 'been'],
        ['eat', 'ate', 'eaten'],
        ['see', 'saw', 'seen'],
        ['take', 'took', 'taken'],
        ['write', 'wrote', 'written'],
        ['sing', 'sang', 'sung'],
        ['make', 'made', 'made'],
        ['forget', 'forgot', 'forgotten'],
      ],
    },
    rules: {
      A: {
        title: 'Life experiences — any time up to now (have / has + V3)',
        formula: 'I / you / we / they + have + V3  ·  he / she / it + has + V3',
        examples: [
          'Have you ever cooked a dish from a country you have never visited?',
          'I have eaten spicy food at local markets, and I have written many songs.',
          'I have never traveled abroad. (NOT: I haven’t never…)',
        ],
        wrongHint: 'Rule A: use have / has + past participle (been, eaten, seen, taken, written) for life experiences—and never double up haven’t + never.',
        noticeWrongHint: 'Look again: there is no finished past date—it uses have / has + past participle for life up to now.',
      },
      B: {
        title: 'Specific finished time in the past (Past Simple)',
        formula: 'subject + past verb (+ last July / two months ago / yesterday / in 2022)',
        examples: [
          'Last July, my sister invited me to try a kayak on the lake.',
          'Two months ago, a local café invited new musicians to play.',
          'I felt really nervous when I saw the audience.',
        ],
        wrongHint: 'Rule B: when you name an exact finished time (last July, two months ago, yesterday), switch to Past Simple—not Present Perfect.',
        noticeWrongHint: 'Look again: notice the exact past time ("Last July", "Two months ago")—that calls for Past Simple.',
      },
    },
    notes: [
      {
        lead: 'Ever & never go before the past participle:',
        body: 'Use "ever" in questions ("Have you ever been abroad?") and "never" with a positive verb ("I have never tried a kayak." — never "haven’t never").',
      },
      {
        lead: 'Natural conversation pattern (Rule A → Rule B):',
        body: 'Start with Present Perfect to ask about an experience ("Have you ever performed on stage?"), then switch to Past Simple for the story details ("Yes, I have! Two months ago, I played at a local café.").',
      },
    ],
    highlightButton: 'Highlight Present Perfect forms in the text',
    highlightRegex:
      /\b(have never forgotten|Have you ever cooked|have never visited|have tried|have never traveled|have eaten|have also been|have never been|have loved|have written|have only performed|have taken)\b/g,
    noticePrompt: 'Is each sentence from the text rule A (Present Perfect — life up to now) or rule B (Past Simple — exact past time)?',
    notice: [
      { sentence: 'Have you ever cooked a dish from a country you have never visited?', rule: 'A' },
      { sentence: 'Last July, my sister invited me to try a kayak on the lake.', rule: 'B' },
      { sentence: 'I have loved music all my life, and I have written many short songs.', rule: 'A' },
      { sentence: 'Two months ago, a local café invited new musicians to play on Friday night.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Have you ever went to Japan?', 'Have you ever been to Japan?'], answer: 1, rule: 'A' },
      { options: ['I have tried a new spicy recipe last weekend.', 'I tried a new spicy recipe last weekend.'], answer: 1, rule: 'B' },
      { options: ['Lucas has never performed on a stage before.', 'Lucas never has perform on a stage before.'], answer: 0, rule: 'A' },
      { options: ['Nadia has eaten spicy food at local markets.', 'Nadia has ate spicy food at local markets.'], answer: 0, rule: 'A' },
      { options: ['Two months ago, he played his guitar at a café.', 'Two months ago, he has played his guitar at a café.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the mistake in each sentence',
    rewriteHint: 'Each sentence has one common Present Perfect or Past Simple mistake. Rewrite the full sentence correctly.',
    rewrite: [
      { sentence: 'Have you ever ate spicy street food?', word: 'fix', answers: ['Have you ever eaten spicy street food?'], rule: 'A' },
      { sentence: 'I have tried a kayak last July.', word: 'fix', answers: ['I tried a kayak last July.'], rule: 'B' },
      { sentence: 'She has never went abroad.', word: 'fix', answers: ['She has never been abroad.', 'She has never gone abroad.', "She's never been abroad.", "She's never gone abroad."], rule: 'A' },
      { sentence: 'Two months ago, Lucas has performed two songs.', word: 'fix', answers: ['Two months ago, Lucas performed two songs.'], rule: 'B' },
      { sentence: 'I haven’t never written a song.', word: 'fix', answers: ['I have never written a song.', "I've never written a song.", "I haven't ever written a song.", 'I have not ever written a song.'], rule: 'A' },
      { sentence: 'He has took many photos on his trips.', word: 'fix', answers: ['He has taken many photos on his trips.', "He's taken many photos on his trips."], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with Present Perfect or Past Simple',
    verbFormHint: 'Look for a specific past time ("Last July", "Two months ago") → Past Simple. Life up to now → have / has + past participle.',
    verbForm: [
      { before: 'Nadia', hint: 'never / travel', after: 'abroad, but she hopes to go next year.', answers: ['has never traveled', 'has never travelled'], rule: 'A' },
      { before: 'Last July, her sister', hint: 'invite', after: 'her to try a kayak on the lake.', answers: ['invited'], rule: 'B' },
      { before: 'I', hint: 'eat', after: 'spicy dishes from many different countries.', answers: ['have eaten', "'ve eaten"], rule: 'A' },
      { before: 'Two months ago, Lucas', hint: 'sing', after: 'two songs in front of a warm audience.', answers: ['sang'], rule: 'B' },
      { before: 'We', hint: 'never / see', after: 'such an unforgettable show before.', answers: ['have never seen', "'ve never seen"], rule: 'A' },
      { before: 'Lucas', hint: 'write', after: 'many short songs in his notebook.', answers: ['has written'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the experience & story questions',
    questionsHint: 'Use Have / Has + subject + ever + V3 for life experiences, or Did + subject + base verb for specific past details.',
    questionsWrongHint: 'Check whether the question asks about life up to now (Rule A: Have/Has… ever + V3) or a specific past time (Rule B: did + base verb). ',
    questions: [
      { before: '', hint: 'you / ever / cook', after: 'a dish from another country?', answers: ['Have you ever cooked'], answerLine: 'Yes, I have! I made spicy soup last week.' },
      { before: 'When', hint: 'Nadia / try', after: 'a kayak for the first time?', answers: ['did Nadia try'], answerLine: 'She tried it last July.' },
      { before: '', hint: 'he / ever / perform', after: 'on a real stage?', answers: ['Has he ever performed'], answerLine: 'Yes, he played at a local café two months ago.' },
      { before: 'How', hint: 'Lucas / feel', after: 'when he saw the audience?', answers: ['did Lucas feel'], answerLine: 'He felt really nervous at first.' },
      { before: '', hint: 'you / ever / be', after: 'abroad?', answers: ['Have you ever been'], answerLine: 'No, I haven’t traveled abroad yet.' },
    ],
    wordBank: ['brave', 'nervous', 'proud', 'abroad', 'recipe', 'unforgettable'],
    vocabGaps: [
      { before: 'She felt', after: 'before walking onto the stage, then smiled as soon as she began.', answers: ['nervous'] },
      { before: 'My grandfather shared his favorite soup', after: 'with our whole family.', answers: ['recipe'] },
      { before: 'Next spring, I hope to study', after: 'for one semester.', answers: ['abroad'] },
      { before: 'After crossing the lake on her own, Nadia felt really', after: 'of herself.', answers: ['proud'] },
      { before: 'Trying a brand-new sport takes a', after: 'first step.', answers: ['brave'] },
      { before: 'Seeing our favorite band live was an', after: 'evening.', answers: ['unforgettable'] },
    ],
    order: [
      { words: ['ever', 'you', 'Have', 'abroad', 'traveled'], answer: ['Have', 'you', 'ever', 'traveled', 'abroad'], end: '?', rule: 'A' },
      { words: ['never', 'have', 'I', 'on a stage', 'performed'], answer: ['I', 'have', 'never', 'performed', 'on a stage'], end: '.', rule: 'A' },
      { words: ['tried', 'Last July,', 'a kayak', 'Nadia', 'on the lake'], answer: ['Last July,', 'Nadia', 'tried', 'a kayak', 'on the lake'], end: '.', rule: 'B' },
      { words: ['an unforgettable', 'has', 'She', 'experience', 'had'], answer: ['She', 'has', 'had', 'an unforgettable', 'experience'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: New Things You’ve Tried',
    topicTitle: 'Memorable Experiences & Trying New Things',
    goalSummary:
      'Chat for 3–5 short turns about new things you have tried (or have never tried yet) using at least 3 Present Perfect forms (including at least one with ever or never) and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      'Hi! Today let’s talk about memorable experiences and trying new things. First question: have you ever tried something that made you feel nervous at first, or is there an experience you have always wanted to try?',
    openingAudio: '/audio/day5/coach_open.mp3',
    prompt: 'Chat with your AI coach about memorable experiences and new things you have tried.',
    intent: 'experience',
    placeholder: "Type or speak a full sentence, e.g. I've tried a new recipe from abroad, and I've never performed on stage…",
    grammarRequirement: 'Use at least 3 Present Perfect forms (have / has + past participle, including at least 1 with ever or never).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Present Perfect + ever/never',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Present Perfect form',
    ideas: [
      'I have tried a new dish / recipe from another country, and it was unforgettable.',
      'I have never performed on a stage, because I would feel nervous.',
      'Have you ever traveled abroad? I visited a new city last summer.',
      'I have taken on a hard challenge before, and I felt really proud after.',
    ],
    example:
      'I have tried cooking a spicy dish from a new recipe, and my friends loved it! I have also traveled abroad once—two years ago, I visited Lisbon and it was an unforgettable experience. I have never performed on a real stage because I get nervous in front of an audience, though I want to be brave and try someday.',
  },
};
