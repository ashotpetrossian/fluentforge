/**
 * Day 60 — "Twice as Fast as Before" (American English, CEFR B1, about 39 minutes).
 * Week 9, Day 4. 100% original text (~254 running words), American spelling,
 * international names only (Sonia Mehta, David Morales), zero vocabulary overlap with Days 1–42 or Days 57–59.
 */
import type { LessonDefinition } from './types';

export const DAY_60: LessonDefinition = {
  id: 'day-60',
  day: 60,
  title: 'Twice as Fast as Before',
  cardSubtitle: 'Home energy & cycling stats · Numbers, Frequency & Trends (twice as much / nearly / roughly / every other day / increase by)',
  grammarTopic: 'Numbers, Multipliers, Frequency & Trends: twice as much/fast & nearly/roughly vs. every other day & increase/drop by / from…to',
  vocabLead: 'Sharp B1 words for talking about bills, energy usage, average figures, cycling mileage, and clear monthly trends. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'roughly', meaning: 'approximately, giving a sensible estimate close to the exact figure', example: 'Attic insulation saved the household roughly $50 every winter month.', audio: '/audio/day60/v0.mp3' },
    { word: 'nearly', meaning: 'almost, very close to reaching a specific number, goal, or distance', example: 'David biked nearly 180 miles across town last September.', audio: '/audio/day60/v1.mp3' },
    { word: 'average', meaning: 'the typical middle figure found across several days, weeks, or bills', example: 'Her average electric bill dropped by twenty percent after January.', audio: '/audio/day60/v2.mp3' },
    { word: 'rate', meaning: 'the speed, frequency, or price charged per unit of time or energy', example: 'Evening utility rates cost almost twice as much during peak hours.', audio: '/audio/day60/v3.mp3' },
    { word: 'figure', meaning: 'a specific number or statistic listed on a bill, meter, or chart', example: 'Checking the monthly figure helped them spot an easy savings step.', audio: '/audio/day60/v4.mp3' },
    { word: 'decline', meaning: 'a steady drop or downward movement in cost, speed, or usage', example: 'Sonia recorded a sharp decline in winter gas usage after sealing windows.', audio: '/audio/day60/v5.mp3' },
    { word: 'usage', meaning: 'the total amount of power, water, or fuel consumed over a period', example: 'Lowering the thermostat overnight cut heating usage by fifteen percent.', audio: '/audio/day60/v6.mp3' },
    { word: 'peak', meaning: 'the highest point or busiest, most expensive period of a daily cycle', example: 'Running laundry before noon avoids the late-afternoon peak rate.', audio: '/audio/day60/v7.mp3' },
    { word: 'track', meaning: 'to record and follow numbers, bills, or routines regularly over time', example: 'David uses a small bike odometer to track his weekly mileage.', audio: '/audio/day60/v8.mp3' },
    { word: 'mileage', meaning: 'the total number of miles biked or driven during a week, month, or year', example: 'His monthly bike mileage rose from 80 to 160 miles in one spring.', audio: '/audio/day60/v9.mp3' },
  ],

  match: ['roughly', 'nearly', 'average', 'decline', 'usage', 'track'],
  matchMeaningOrder: ['usage', 'track', 'nearly', 'average', 'decline', 'roughly'],

  text: [
    {
      heading: null,
      text: 'Talking about everyday stats sounds effortless when you pair multipliers ("twice as fast as", "half as much") and approximations ("nearly", "roughly") with clean trend prepositions ("increase by 20%", "from 10 to 20") and "every other day".',
      audio: '/audio/day60/intro.mp3',
    },
    {
      heading: 'Sonia Mehta, 30, home energy advisor, Madison',
      text: '\u201CI help Madison homeowners track their winter heating bills and cut wasted power. Most families don\u2019t realize that peak evening utility rates can cost nearly twice as much as morning hours! Last November my neighbor added fresh attic insulation and programmed her smart thermostat to drop two degrees overnight. Within two billing cycles, her average heating usage fell from 320 to 240 units—a steady decline of roughly 25 percent. Even better, her rooms warmed up twice as fast as before! She now checks her utility figure once a week and runs the dishwasher every other day at noon to keep savings steady.\u201D',
      audio: '/audio/day60/sonia.mp3',
    },
    {
      heading: 'David Morales, 35, commuter cyclist, Eugene',
      text: '\u201CThree years ago I drove everywhere in Eugene, spending roughly $140 a month on gas. Then I bought a light commuter bike with a simple odometer to track my weekly mileage. At first I rode only every other day so my legs could adjust. Soon my weekly mileage increased from 18 to 36 miles—an increase by exactly 100 percent—and riding across downtown turned out nearly twice as fast as sitting in five-o\u2019clock traffic! This spring my fuel usage dropped by more than half, and my average weekday commute stays roughly twenty minutes. Watching those honest figures improve keeps me smiling every morning.\u201D',
      audio: '/audio/day60/david.mp3',
    },
  ],

  helpfulWords: [
    { word: 'thermostat', meaning: 'a wall control that monitors and sets indoor heating or cooling levels' },
    { word: 'odometer', meaning: 'a small meter on a bike or car that counts total distance traveled' },
    { word: 'utility', meaning: 'an essential home service such as electricity, gas, or tap water' },
    { word: 'insulation', meaning: 'thick material inside attics or walls that slows heat from escaping' },
  ],

  trueFalse: [
    { statement: 'In Madison, peak evening utility rates can cost nearly twice as much as morning rates.', answer: true, why: '\u201CMost families don\u2019t realize that peak evening utility rates can cost nearly twice as much as morning hours!\u201D' },
    { statement: 'After adding attic insulation, Sonia’s neighbor saw her heating usage increase from 240 to 320 units.', answer: false, why: '\u201CWithin two billing cycles, her average heating usage fell from 320 to 240 units—a steady decline of roughly 25 percent.\u201D' },
    { statement: 'Sonia’s neighbor runs her dishwasher every other day at noon to avoid peak evening prices.', answer: true, why: '\u201CShe now checks her utility figure once a week and runs the dishwasher every other day at noon to keep savings steady.\u201D' },
    { statement: 'When David first started biking in Eugene, he immediately rode every single day of the week.', answer: false, why: '\u201CAt first I rode only every other day so my legs could adjust.\u201D' },
    { statement: 'David’s weekly cycling mileage doubled from 18 to 36 miles, and his fuel usage dropped by more than half.', answer: true, why: '\u201CSoon my weekly mileage increased from 18 to 36 miles... This spring my fuel usage dropped by more than half...\u201D' },
  ],

  choice: [
    {
      question: 'What two changes helped Sonia’s neighbor cut her heating usage by roughly 25 percent?',
      options: [
        'Turning off the heat completely and opening every window.',
        'Adding fresh attic insulation and programming her smart thermostat to drop two degrees overnight.',
        'Running laundry every evening during peak utility hours.',
      ],
      answer: 1,
      why: '\u201CLast November my neighbor added fresh attic insulation and programmed her smart thermostat to drop two degrees overnight. Within two billing cycles, her average heating usage fell from 320 to 240 units...\u201D',
    },
    {
      question: 'What surprised David about biking across downtown Eugene at five o’clock?',
      options: [
        'It cost twice as much as buying gas.',
        'It turned out nearly twice as fast as sitting in five-o’clock car traffic.',
        'His bike odometer stopped tracking weekly mileage.',
      ],
      answer: 1,
      why: '\u201C...and riding across downtown turned out nearly twice as fast as sitting in five-o\u2019clock traffic!\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Numbers, Multipliers, Frequency & Trends',
    subtitle: 'Compare amounts cleanly with "twice as much/fast as" and "nearly / roughly" (Rule A), and describe habits and changes accurately with "every other day" and "by / from…to" (Rule B)!',
    visual: {
      kind: 'numbers_trends_chart',
      multiplierExample: 'Rooms warm up twice as fast as before and use half as much gas.',
      approxExample: 'Usage fell by roughly 25%—nearly $50 saved each winter month.',
      trendExample: 'Weekly mileage increased from 18 to 36 miles—up by 100%.',
      freqExample: 'I ride every other day and log my odometer figure once a week.',
      watchOut: [
        { bad: 'It runs two times faster as old.', good: 'It runs twice as fast as before.' },
        { bad: 'Usage fell down to 25 percent.', good: 'Usage fell by 25 percent.' },
        { bad: 'I ride every second days now.', good: 'I ride every other day now.' },
        { bad: 'It costs nearly around $40.', good: 'It costs roughly $40.' },
      ],
    },
    rules: {
      A: {
        title: 'Multipliers & Approximations — twice / half as + adj/much/many + as · nearly / roughly',
        formula: 'twice / three times / half + as + adj / adv / much / many + as   ·   nearly / roughly + number',
        examples: [
          'Peak evening utility rates can cost nearly twice as much as morning hours.',
          'Her rooms warmed up twice as fast as before! (NOT "two times faster as")',
          'Before biking, David spent roughly $140 a month on gas.',
        ],
        wrongHint: 'Rule A: use "twice / half + as + adj/much/many + as" (never mix "faster" with "as"), and use ONE approximation word ("nearly $50" OR "roughly $50", never "nearly around")!',
        noticeWrongHint: 'Look again: multipliers ("twice as fast as", "twice as much as") and estimates ("nearly", "roughly") follow Rule A.',
      },
      B: {
        title: 'Alternating Frequency & Trend Prepositions — every other day · increase/drop by / from…to',
        formula: 'every other + SINGULAR noun (day / week)   ·   increase / drop + BY (size of change)   ·   FROM X TO Y (start → end)',
        examples: [
          'At first I rode only every other day so my legs could adjust. (singular "day"!)',
          'Her average heating usage fell from 320 to 240 units.',
          'This spring my fuel usage dropped by more than half. ("by" = amount of change!)',
        ],
        wrongHint: 'Rule B: use SINGULAR after "every other" ("every other day"), use "by" for the size of a change ("dropped by 25%"), and use "from X to Y" for start and end figures!',
        noticeWrongHint: 'Look again: alternating habits ("every other day") and trend prepositions ("fell from…to", "dropped by") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Know the difference between "dropped BY 20%" and "dropped TO 20%":',
        body: '"BY" measures the size of the change (from 100 down to 80 = dropped BY 20%). "TO" names the final landing number (from 100 down to 20 = dropped TO 20).',
      },
      {
        lead: '"Every other + singular noun" = skipping one each time:',
        body: 'Say "every other day" (Monday, Wednesday, Friday) or "every other week" — ALWAYS singular, never "every other days".',
      },
      {
        lead: 'Countable vs. uncountable after "twice as":',
        body: 'Use "twice as MUCH" for uncountable nouns ("twice as much power / gas / time") and "twice as MANY" for plural countable nouns ("twice as many miles / bikes").',
      },
    ],
    highlightButton: 'Highlight multipliers, estimates, frequency & trends in the text',
    highlightRegex:
      /\b(nearly twice as much as|fell from 320 to 240|roughly 25 percent|twice as fast as|every other day|roughly \$140|increased from 18 to 36|by exactly 100 percent|nearly twice as fast as|dropped by more than half|roughly twenty minutes)\b/g,
    noticePrompt: 'Does each sentence feature Rule A (Multipliers / Approximations: twice as… / nearly / roughly) or Rule B (Frequency / Trend Prepositions: every other day / by / from…to)?',
    notice: [
      { sentence: 'Peak evening utility rates can cost nearly twice as much as morning hours.', rule: 'A' },
      { sentence: 'At first I rode only every other day so my legs could adjust.', rule: 'B' },
      { sentence: 'Her rooms warmed up twice as fast as before.', rule: 'A' },
      { sentence: 'Her average heating usage fell from 320 to 240 units.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Biking downtown is nearly two times faster as driving.', 'Biking downtown is nearly twice as fast as driving.'], answer: 1, rule: 'A' },
      { options: ['David checks his bike odometer every other days.', 'David checks his bike odometer every other day.'], answer: 1, rule: 'B' },
      { options: ['Our winter heating usage dropped by roughly 25 percent.', 'Our winter heating usage dropped to roughly 25 percent down.'], answer: 0, rule: 'B' },
      { options: ['Evening rates cost nearly around twice as much.', 'Evening rates cost roughly twice as much.'], answer: 1, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the numbers, frequency, or trend mistake in each sentence',
    rewriteHint: 'Use "twice as + adj/much/many + as", ONE estimate word, "every other + singular noun", and "by" vs. "from…to". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'The new thermostat warms rooms two times as faster as the old one.', word: 'fix', answers: ['The new thermostat warms rooms twice as fast as the old one.'], rule: 'A' },
      { sentence: 'Peak hours use twice as many electricity as midnight hours.', word: 'fix', answers: ['Peak hours use twice as much electricity as midnight hours.'], rule: 'A' },
      { sentence: 'David spent nearly around $140 on fuel each month.', word: 'use roughly', answers: ['David spent roughly $140 on fuel each month.'], rule: 'A' },
      { sentence: 'She runs the dishwasher every other days at noon.', word: 'fix', answers: ['She runs the dishwasher every other day at noon.'], rule: 'B' },
      { sentence: 'Weekly mileage increased of 18 to 36 miles this spring.', word: 'fix', answers: ['Weekly mileage increased from 18 to 36 miles this spring.'], rule: 'B' },
      { sentence: 'Gas spending fell with 50 percent after David bought his bike.', word: 'fix', answers: ['Gas spending fell by 50 percent after David bought his bike.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each stat or trend sentence accurately',
    verbFormHint: 'Fill in the missing multiplier, estimate word, alternating frequency phrase, or trend preposition.',
    verbForm: [
      { before: 'With new attic insulation, the living room heats up', hint: 'twice / fast', after: 'as before.', answers: ['twice as fast'], rule: 'A' },
      { before: 'Peak utility rates cost nearly twice', hint: 'uncountable · 2 words', after: 'as morning hours.', answers: ['as much'], rule: 'A' },
      { before: 'David rides', hint: 'approx · 1 word', after: 'twenty minutes each weekday morning.', answers: ['roughly', 'nearly', 'about'], rule: 'A' },
      { before: 'In March he biked', hint: 'alternating · 3 words', after: 'to build leg strength steadily.', answers: ['every other day'], rule: 'B' },
      { before: 'His weekly cycling mileage rose', hint: '18 → 36', after: '36 miles in just six weeks.', answers: ['from 18 to'], rule: 'B' },
      { before: 'Lowering the thermostat overnight cut winter gas usage', hint: 'size of drop · 1 word', after: 'fifteen percent.', answers: ['by'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the household energy and cycling check-in replies',
    questionsHint: 'Add the exact multiplier, frequency, or trend phrase prompted.',
    questionsWrongHint: 'Check Rule A ("twice as much/fast as", "roughly / nearly") and Rule B ("every other day", "dropped by", "from…to").',
    questions: [
      { before: 'How much more do peak evening rates cost? — They cost', hint: 'twice / much / as', after: 'morning rates.', answers: ['twice as much as'], answerLine: 'They cost twice as much as morning rates.' },
      { before: 'How often do you run the dishwasher? — I run it', hint: 'every / day', after: 'around noon.', answers: ['every other day'], answerLine: 'I run it every other day around noon.' },
      { before: 'How did your weekly bike mileage change? — It increased', hint: 'from 18 / 36', after: 'miles.', answers: ['from 18 to 36'], answerLine: 'It increased from 18 to 36 miles.' },
      { before: 'How big was the decline in fuel spending? — My monthly gas bill', hint: 'drop / by', after: 'more than half.', answers: ['dropped by'], answerLine: 'My monthly gas bill dropped by more than half.' },
    ],
    wordBank: ['roughly', 'nearly', 'average', 'decline', 'usage', 'track'],
    vocabGaps: [
      { before: 'David’s weekday bike commute takes', after: 'twenty minutes each way.', answers: ['roughly'] },
      { before: 'Peak electric prices can reach', after: 'double the early-morning rate.', answers: ['nearly'] },
      { before: 'Our', after: 'winter utility bill dropped once we sealed the attic.', answers: ['average'] },
      { before: 'Sonia smiled at the steady', after: 'in wasted household power.', answers: ['decline'] },
      { before: 'Smart thermostats help homeowners lower nighttime heating', after: '.', answers: ['usage'] },
      { before: 'A small odometer makes it simple to', after: 'weekly cycling mileage.', answers: ['track'] },
    ],
    order: [
      { words: ['twice as fast', 'Rooms warmed up', 'as before', 'after insulation'], answer: ['Rooms warmed up', 'twice as fast', 'as before', 'after insulation'], end: '.', rule: 'A' },
      { words: ['as morning rates', 'cost nearly', 'Evening hours', 'twice as much'], answer: ['Evening hours', 'cost nearly', 'twice as much', 'as morning rates'], end: '.', rule: 'A' },
      { words: ['to work', 'every other day', 'David biked', 'at first'], answer: ['David biked', 'to work', 'every other day', 'at first'], end: '.', rule: 'B' },
      { words: ['from 320', 'Heating usage', 'to 240 units', 'fell steadily'], answer: ['Heating usage', 'fell steadily', 'from 320', 'to 240 units'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Tracking Habits, Bills & Everyday Numbers',
    topicTitle: 'Tracking Habits, Bills & Everyday Numbers',
    goalSummary:
      'Chat for 3–5 short turns about a habit, commute, fitness stat, or monthly bill you track. Use at least 3 Day 60 forms — including BOTH Rule A (twice as much/fast as / nearly / roughly) AND Rule B (every other day / increase or drop by / from…to) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice talking naturally about real numbers, habits, and trends. First question: is there something you track—like walking distance, study minutes, or a monthly bill—that has changed noticeably over the past year?',
    openingAudio: '/audio/day60/coach_open.mp3',
    prompt: 'Describe a personal routine, commute, or savings trend to your AI coach using multipliers and approximations (Rule A) plus alternating frequency and trend prepositions (Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. I bike every other day, so my monthly fuel usage dropped by roughly 40 percent...',
    grammarRequirement: 'Use at least 3 Day 60 forms — including BOTH Rule A (twice as much/fast / nearly / roughly) AND Rule B (every other day / increase or drop by / from…to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Multipliers, frequency & trends',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'number / trend form',
    ideas: [
      'I started biking every other day, and my weekly mileage rose from 15 to 30 miles.',
      'Turning down the thermostat cut our winter utility usage by roughly twenty percent.',
      'Taking the express trail feels nearly twice as fast as driving during peak traffic.',
    ],
    example:
      'Last autumn I began using a simple app to track my weekly walking mileage and my home utility bills. Now I walk to the store every other day instead of driving, so my gas usage dropped by roughly thirty percent. My average weekly steps increased from 25,000 to nearly 45,000, and I reach the downtown bakery almost twice as fast as cars stuck in peak traffic.',
  },
};
