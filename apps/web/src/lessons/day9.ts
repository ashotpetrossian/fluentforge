/**
 * Day 9 — "If the Weather Holds" (American English, A2+ → B1, about 38 minutes).
 * Week 2, Day 2. 100% original text (~243 running words, A2 Key / B1 Preliminary length),
 * American spelling ("organize", "center"), international names only (Chloe Bennett,
 * Tariq Mansour), zero vocabulary or grammar overlap with Days 1–8, and ~98.8%
 * CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY9: LessonDefinition = {
  id: 'day-9',
  day: 9,
  title: 'If the Weather Holds',
  cardSubtitle: 'Real future choices & backups · First Conditional (If + Present Simple, will / won’t + base verb)',
  grammarTopic: 'First Conditional: If + Present Simple, will / won’t',
  vocabLead: 'Everyday words for weather forecasts, canyon trails, outdoor events, and smart backup plans. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'forecast', meaning: 'a report telling what the weather will probably be like', example: 'Before every trip, Chloe checks the morning forecast carefully.', audio: '/audio/day9/v0.mp3' },
    { word: 'trail', meaning: 'a dirt or rock path through mountains, parks, or forests', example: 'This Saturday, she is leading a group hike along a long canyon trail.', audio: '/audio/day9/v1.mp3' },
    { word: 'backpack', meaning: 'a bag with two straps that you carry on your back', example: 'Pack water, sunscreen, and a light layer in your backpack.', audio: '/audio/day9/v2.mp3' },
    { word: 'sunscreen', meaning: 'a cream you put on your skin to protect it from the sun', example: 'If everyone brings sunscreen, nobody will get sunburned on the trail.', audio: '/audio/day9/v3.mp3' },
    { word: 'daylight', meaning: 'the natural light from the sun during the day', example: 'If we leave at seven, we will get plenty of cool daylight.', audio: '/audio/day9/v4.mp3' },
    { word: 'backup', meaning: 'a second plan ready in case the first plan does not work', example: 'If a storm rolls in, we will use our backup plan instead.', audio: '/audio/day9/v5.mp3' },
    { word: 'tent', meaning: 'a light cloth shelter held up by poles for camping or outdoor events', example: 'Volunteers will set up every tent before the first guests arrive.', audio: '/audio/day9/v6.mp3' },
    { word: 'volunteer', meaning: 'a person who offers to help with an event or group without pay', example: 'If our volunteers arrive early at eight, everything will be ready on time.', audio: '/audio/day9/v7.mp3' },
    { word: 'remind', meaning: 'to help someone remember to do something important', example: 'Tariq always reminds his team to check the speakers twice.', audio: '/audio/day9/v8.mp3' },
    { word: 'organize', meaning: 'to plan and arrange an event, group, or activity carefully', example: 'He organizes a summer street festival in the square every June.', audio: '/audio/day9/v9.mp3' },
  ],

  match: ['forecast', 'backpack', 'daylight', 'backup', 'volunteer', 'remind'],
  matchMeaningOrder: ['volunteer', 'forecast', 'backup', 'remind', 'backpack', 'daylight'],

  text: [
    {
      heading: null,
      text: 'Good plans always depend on what happens next. We asked two people how they make smart choices and prepare a backup when the weather or timing changes.',
      audio: '/audio/day9/intro.mp3',
    },
    {
      heading: 'Chloe Bennett, 27, park guide, Salt Lake City',
      text: '\u201CThis Saturday, I am leading a group hike along a long canyon trail outside the city. Before every trip, I check the morning forecast carefully. If the sky stays clear, we will leave at seven so we get plenty of cool daylight. If everyone packs water, sunscreen, and a light layer in their backpack, the whole walk will feel safe and fun. On the other hand, if the afternoon heat gets too strong, we will stop early at the river and rest in the shade. If anyone forgets water, I will share an extra bottle\u2014and if a storm rolls in, we will use our backup plan and visit the nature center instead.\u201D',
      audio: '/audio/day9/chloe.mp3',
    },
    {
      heading: 'Tariq Mansour, 34, event planner, New Orleans',
      text: '\u201CI organize a summer street festival in our square every June, so a clear backup plan saves me a lot of worry. If our volunteers arrive early at eight, we will set up every tent, food booth, and welcome banner before the first guests walk in. I always remind the team about one simple rule: if you check the speakers twice, the sound system will not fail during the concert. If rain starts in the afternoon, we will move the musicians into the hall next door so the show will go on. People will still have a wonderful time if we stay ready.\u201D',
      audio: '/audio/day9/tariq.mp3',
    },
  ],

  helpfulWords: [
    { word: 'canyon', meaning: 'a deep valley with tall rock walls, often with a river at the bottom' },
    { word: 'layer', meaning: 'one piece of clothing worn over or under another for changing weather' },
    { word: 'banner', meaning: 'a long cloth or paper sign hung up with a name or message' },
    { word: 'booth', meaning: 'a small covered stand or table at a market or festival' },
  ],

  trueFalse: [
    { statement: 'If the sky stays clear on Saturday, Chloe’s group will leave at seven for cool daylight.', answer: true, why: '\u201CIf the sky stays clear, we will leave at seven so we get plenty of cool daylight.\u201D' },
    { statement: 'If the afternoon heat gets too strong, Chloe will keep hiking straight to the top without stopping.', answer: false, why: '\u201C…if the afternoon heat gets too strong, we will stop early at the river and rest in the shade.\u201D' },
    { statement: 'Chloe’s backup plan in a storm is to visit the nature center instead.', answer: true, why: '\u201C…and if a storm rolls in, we will use our backup plan and visit the nature center instead.\u201D' },
    { statement: 'Tariq’s team waits until after the first guests arrive to set up tents and food booths.', answer: false, why: '\u201CIf our volunteers arrive early at eight, we will set up every tent, food booth, and welcome banner before the first guests walk in.\u201D' },
    { statement: 'If afternoon rain starts during Tariq’s festival, the musicians will move into the hall next door.', answer: true, why: '\u201CIf rain starts in the afternoon, we will move the musicians into the hall next door so the show will go on.\u201D' },
  ],

  choice: [
    {
      question: 'What does Chloe say she will do if someone in the group forgets water?',
      options: [
        'She will cancel the hike right away.',
        'She will share an extra bottle of water.',
        'She will drive back to Salt Lake City.',
      ],
      answer: 1,
      why: '\u201CIf anyone forgets water, I will share an extra bottle…\u201D',
    },
    {
      question: 'Why does Tariq remind his volunteers to check the speakers twice?',
      options: [
        'So the sound system will not fail during the concert.',
        'So the welcome banner stays dry in the rain.',
        'So guests can find the food booths faster.',
      ],
      answer: 0,
      why: '\u201C…if you check the speakers twice, the sound system will not fail during the concert.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: First Conditional (If + Present Simple, will / won’t)',
    subtitle: 'Use the First Conditional to talk about real, likely future situations and their results: Present Simple in the if-clause, and will / won’t + base verb in the result.',
    visual: {
      kind: 'first_conditional',
      conditionExample: 'If the sky stays clear,',
      resultExample: 'we will leave at seven.',
      flippedExample: 'People will still have a wonderful time if we stay ready.',
      watchOut: [
        { bad: 'If it will rain, we stay home.', good: 'If it rains, we’ll stay home.' },
        { bad: 'If she won’t hurry…', good: 'If she doesn’t hurry…' },
        { bad: 'We will to pack extra water.', good: 'We will pack extra water.' },
        { bad: 'It don’t will fail.', good: 'It won’t fail.' },
      ],
    },
    rules: {
      A: {
        title: 'The if-clause — Real Condition (Present Simple, NEVER will)',
        formula: 'If + subject + Present Simple (stays / packs / arrives / don’t / doesn’t)',
        examples: [
          'If the sky stays clear, we will leave at seven.',
          'If everyone packs water and sunscreen, the walk will feel safe.',
          'If you don’t check the forecast, you might miss a sudden storm.',
        ],
        wrongHint: 'Rule A: always use Present Simple inside the if-clause (If it rains / If she doesn’t pack) — never put "will" or "won’t" right after "if".',
        noticeWrongHint: 'Look again: the if-clause states the condition in Present Simple (Rule A).',
      },
      B: {
        title: 'The result clause — Likely Future Result (will / won’t + base verb)',
        formula: 'subject + will (’ll) / won’t + base verb (no "to")',
        examples: [
          '…we will set up every tent and food booth before eight.',
          '…the sound system will not fail during the concert.',
          'People will still have a wonderful time if we stay ready.',
        ],
        wrongHint: 'Rule B: use will (’ll) or won’t + base verb for the future result — never "will to + verb" or "don’t will".',
        noticeWrongHint: 'Look again: will / won’t + base verb states the likely future result (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Comma rule (two valid orders):',
        body: 'Start with If → add a comma ("If rain starts, we’ll move inside."). Start with the result → NO comma ("We’ll move inside if rain starts.").',
      },
      {
        lead: 'Remember third-person -s in the if-clause:',
        body: 'Because the if-clause uses Present Simple, he / she / it / everyone / anyone takes -s or doesn’t: "If anyone forgets…", "If the heat gets strong…".',
      },
    ],
    highlightButton: 'Highlight First Conditional clauses in the text',
    highlightRegex:
      /\b(If the sky stays clear|we will leave|If everyone packs|will feel|if the afternoon heat gets|we will stop|If anyone forgets|I will share|if a storm rolls in|we will use|If our volunteers arrive|we will set up|if you check|will not fail|If rain starts|we will move|will go on|will still have|if we stay ready)\b/g,
    noticePrompt: 'Does the first part of each sentence give Rule A (the if-condition first) or Rule B (the will-result first)?',
    notice: [
      { sentence: 'If the sky stays clear, we will leave at seven.', rule: 'A' },
      { sentence: 'People will still have a wonderful time if we stay ready.', rule: 'B' },
      { sentence: 'If our volunteers arrive early at eight, we will set up every tent.', rule: 'A' },
      { sentence: 'I will share an extra bottle if anyone forgets water.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['If it will rain this afternoon, we will move inside.', 'If it rains this afternoon, we will move inside.'], answer: 1, rule: 'A' },
      { options: ['If everyone packs sunscreen, the hike will feel safe.', 'If everyone packs sunscreen, the hike will to feel safe.'], answer: 0, rule: 'B' },
      { options: ['The sound system won’t fail if you check the speakers twice.', 'The sound system don’t will fail if you check the speakers twice.'], answer: 0, rule: 'B' },
      { options: ['If the volunteers won’t arrive early, the booths will open late.', 'If the volunteers don’t arrive early, the booths will open late.'], answer: 1, rule: 'A' },
      { options: ['We will use our backup plan if a storm rolls in.', 'We use our backup plan if a storm will roll in.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the First Conditional mistake in each sentence',
    rewriteHint: 'Remove "will / won’t" from the if-clause (use Present Simple), or fix "will to / don’t will" in the result. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'If the sky will stay clear, we will leave at seven.', word: 'fix', answers: ['If the sky stays clear, we will leave at seven.', "If the sky stays clear, we'll leave at seven."], rule: 'A' },
      { sentence: 'If you will check the speakers twice, the sound will work.', word: 'fix', answers: ['If you check the speakers twice, the sound will work.'], rule: 'A' },
      { sentence: 'Chloe will to share an extra bottle if anyone forgets water.', word: 'fix', answers: ['Chloe will share an extra bottle if anyone forgets water.'], rule: 'B' },
      { sentence: 'If Tariq won’t remind the team, they will forget the banner.', word: 'fix', answers: ["If Tariq doesn't remind the team, they will forget the banner.", 'If Tariq does not remind the team, they will forget the banner.'], rule: 'A' },
      { sentence: 'The concert don’t will stop if rain starts in the afternoon.', word: 'fix', answers: ["The concert won't stop if rain starts in the afternoon.", 'The concert will not stop if rain starts in the afternoon.'], rule: 'B' },
      { sentence: 'If we won’t pack a light layer, we will feel cold on the trail.', word: 'fix', answers: ["If we don't pack a light layer, we will feel cold on the trail.", 'If we do not pack a light layer, we will feel cold on the trail.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with Present Simple or will / won’t',
    verbFormHint: 'Inside the if-clause → Present Simple (Rule A). In the result clause → will / won’t + base verb (Rule B).',
    verbForm: [
      { before: 'If the morning forecast', hint: 'look', after: 'good, we will hike the canyon trail.', answers: ['looks'], rule: 'A' },
      { before: 'If our volunteers arrive at eight, we', hint: 'set up', after: 'every tent on time.', answers: ['will set up', "'ll set up"], rule: 'B' },
      { before: 'We will stop early at the river if the afternoon heat', hint: 'get', after: 'too strong.', answers: ['gets'], rule: 'A' },
      { before: 'If you check the speakers twice, the sound system', hint: 'not / fail', after: 'during the show.', answers: ["won't fail", 'will not fail'], rule: 'B' },
      { before: 'If anyone', hint: 'forget', after: 'water, Chloe will share an extra bottle.', answers: ['forgets'], rule: 'A' },
      { before: 'People', hint: 'have', after: 'a wonderful time if the team stays ready.', answers: ['will have'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the First Conditional questions',
    questionsHint: 'Use will + subject + base verb in the question part, and Present Simple inside the if-clause.',
    questionsWrongHint: 'In First Conditional questions, use "will + subject + base verb" for the result question, and Present Simple inside the if-clause.',
    questions: [
      { before: 'What', hint: 'will / you / do', after: 'if a storm rolls in on Saturday?', answers: ['will you do'], answerLine: 'We will visit the nature center instead.' },
      { before: 'Where will Tariq move the musicians if rain', hint: 'start', after: 'in the afternoon?', answers: ['starts'], answerLine: 'He will move them into the hall next door.' },
      { before: 'What time will the group leave if the sky', hint: 'stay', after: 'clear?', answers: ['stays'], answerLine: 'They will leave at seven for cool daylight.' },
      { before: 'Who', hint: 'will / set up', after: 'the food booths if volunteers arrive early?', answers: ['will set up'], answerLine: 'Tariq and the volunteers will set them up before eight.' },
      { before: 'Will the trail feel safe if everyone', hint: 'pack', after: 'water and sunscreen?', answers: ['packs'], answerLine: 'Yes, the whole walk will feel safe and fun.' },
    ],
    wordBank: ['forecast', 'backpack', 'daylight', 'backup', 'volunteer', 'remind'],
    vocabGaps: [
      { before: 'Chloe always checks the morning weather', after: 'before leading a hike.', answers: ['forecast'] },
      { before: 'Put your water bottle, sunscreen, and a light layer inside your', after: '.', answers: ['backpack'] },
      { before: 'Leaving at seven gives the hikers plenty of cool morning', after: '.', answers: ['daylight'] },
      { before: 'Visiting the nature center is Chloe’s indoor', after: 'plan in a storm.', answers: ['backup'] },
      { before: 'Every friendly', after: 'arrived at eight to help set up the festival tents.', answers: ['volunteer'] },
      { before: 'Please', after: 'the team to test the speakers twice before the concert.', answers: ['remind'] },
    ],
    order: [
      { words: ['we will leave', 'stays clear,', 'If', 'at seven', 'the sky'], answer: ['If', 'the sky', 'stays clear,', 'we will leave', 'at seven'], end: '.', rule: 'A' },
      { words: ['our backup plan', 'rolls in', 'We will use', 'a storm', 'if'], answer: ['We will use', 'our backup plan', 'if', 'a storm', 'rolls in'], end: '.', rule: 'B' },
      { words: ['into the hall', 'starts,', 'we will move', 'If', 'rain'], answer: ['If', 'rain', 'starts,', 'we will move', 'into the hall'], end: '.', rule: 'A' },
      { words: ['if', 'What', 'forgets water', 'will you do', 'anyone'], answer: ['What', 'will you do', 'if', 'anyone', 'forgets water'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Weekend Plans & Backups',
    topicTitle: 'Weekend Plans, Choices & Backup Plans',
    goalSummary:
      'Chat for 3–5 short turns about an upcoming weekend plan and your backup options using at least 3 future results (will / won’t / ’ll + base verb), at least 1 real "if"-clause in Present Simple, and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      'Hi! Today let’s talk about real weekend choices and backup plans. First question: if the weather forecast looks sunny this weekend, what will you do—and what will your backup plan be if it rains?',
    openingAudio: '/audio/day9/coach_open.mp3',
    prompt: 'Chat with your AI coach about your weekend plans and backup ideas using First Conditional.',
    intent: 'future_goal',
    placeholder: 'Type or speak a full sentence, e.g. If the forecast stays sunny, I will hike a trail with my backpack…',
    grammarRequirement: 'Use at least 3 future results (will / won’t / ’ll + base verb) and at least 1 "if"-clause in Present Simple.',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'First Conditional (if + will)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'First Conditional result',
    ideas: [
      'If the forecast stays clear on Saturday, I will pack my backpack and hike a trail.',
      'If it rains in the afternoon, we will use our indoor backup plan and won’t cancel our day.',
      'I will remind my friends to bring sunscreen so we get the most out of the daylight.',
      'If volunteers arrive early to organize the event, we will set up every tent before noon.',
    ],
    example:
      'If the weather forecast stays clear this Saturday, I will leave early and hike a canyon trail during cool daylight. I will remind my friends to pack water, sunscreen, and a light layer in their backpacks. If the heat gets too strong or a storm rolls in, we will use our backup plan and visit a local museum instead, so we won’t feel disappointed.',
  },
};
