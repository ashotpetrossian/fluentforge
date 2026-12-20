/**
 * Day 27 — "I Finally Managed to Do It" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 6. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Keiko Sato, Andre Costa),
 * zero vocabulary or grammar overlap with Days 1–26.
 */
import type { LessonDefinition } from './types';

export const DAY27: LessonDefinition = {
  id: 'day-27',
  day: 27,
  title: 'I Finally Managed to Do It',
  cardSubtitle: 'Breakthroughs & licenses · Ability & Permission Across Time (could vs. was able to / managed to / will be able to / be allowed to)',
  grammarTopic: 'Ability & Permission Across Time: could vs. was able to / managed to, Future/Perfect Ability & be allowed to',
  vocabLead: 'Motivating Upper-B1 words for learning tough skills, passing license checks, overcoming fear, and celebrating big personal milestones. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'succeed', meaning: 'to reach a goal you worked hard toward after real effort', example: 'With calm coaching, anyone can succeed on a challenging exam day.', audio: '/audio/day27/v0.mp3' },
    { word: 'attempt', meaning: 'an effort or try to accomplish something difficult', example: 'He was able to land smoothly on the runway on his very first attempt.', audio: '/audio/day27/v1.mp3' },
    { word: 'permit', meaning: 'an official paper granting permission, or to allow someone to do something', example: 'Students need a written permit before they are allowed to fly solo.', audio: '/audio/day27/v2.mp3' },
    { word: 'struggle', meaning: 'to find something hard and have to fight through difficulty', example: 'Many adult swimmers struggle with steady freestyle breathing at first.', audio: '/audio/day27/v3.mp3' },
    { word: 'overcome', meaning: 'to defeat a fear, hurdle, or tough problem through patience', example: 'She worked gradually every week to overcome her fear of deep water.', audio: '/audio/day27/v4.mp3' },
    { word: 'confident', meaning: 'feeling calm, steady, and sure of your own abilities', example: 'Reaching that four-lap milestone made the swimmer feel confident right away.', audio: '/audio/day27/v5.mp3' },
    { word: 'license', meaning: 'an official certificate showing you passed tests to drive, fly, or operate safely', example: 'Andre earned his full glider license after mastering windy landings.', audio: '/audio/day27/v6.mp3' },
    { word: 'milestone', meaning: 'a meaningful step forward that marks real progress in a journey', example: 'Swimming four laps nonstop felt like a huge personal milestone.', audio: '/audio/day27/v7.mp3' },
    { word: 'challenge', meaning: 'a demanding test or goal that stretches your current skill', example: 'Next summer she will be able to join the open-bay swim challenge.', audio: '/audio/day27/v8.mp3' },
    { word: 'gradually', meaning: 'slowly and steadily, step by step over time', example: 'Confidence builds gradually when you practice a tricky skill every week.', audio: '/audio/day27/v9.mp3' },
  ],

  match: ['succeed', 'attempt', 'struggle', 'overcome', 'confident', 'milestone'],
  matchMeaningOrder: ['overcome', 'milestone', 'succeed', 'confident', 'attempt', 'struggle'],

  text: [
    {
      heading: null,
      text: 'In American English, "could" works for general past skills ("I could float as a kid"), yet ONE specific hard victory needs "was able to" or "managed to"—and future or perfect tenses always switch to "be able to" and "be allowed to".',
      audio: '/audio/day27/intro.mp3',
    },
    {
      heading: 'Keiko Sato, 38, swim coach, Honolulu',
      text: '\u201CAt my outdoor lap pool in Honolulu, I coach adult learners who snap on bright goggles and face a brand-new challenge. Many of them could float easily as children, yet they struggle with smooth freestyle breathing today. Last month, one shy student couldn\u2019t cross the deep end on her first attempt, so we worked gradually on relaxed rhythm. On Saturday morning, she overcame her nerves and finally managed to swim four full laps without stopping! Reaching that milestone made her feel confident immediately. Since then, she has been able to train twice a week, and next summer she will be able to join our open-bay challenge once safety coaches permit intermediate swimmers past the outer buoy.\u201D',
      audio: '/audio/day27/keiko.mp3',
    },
    {
      heading: 'Andre Costa, 31, glider instructor, Tucson',
      text: '\u201CTeaching desert soaring in Tucson means launching a silent two-seat glider from a sun-baked runway. Before trainees are allowed to fly solo, they must earn a student permit and pass strict checks for a glider license. Years ago, I could read desert cloud patterns easily, yet I struggled to land cleanly in crosswinds. During my final flight exam, a sudden gust shook the wings above the runway—I stayed calm and was able to touch the wheels down straight on the very first attempt! That day proved anyone can overcome a tough skill gradually: once you succeed under pressure, you will be able to fly with quiet confidence for life.\u201D',
      audio: '/audio/day27/andre.mp3',
    },
  ],

  helpfulWords: [
    { word: 'glider', meaning: 'a sleek engineless aircraft that rides warm rising air currents silently' },
    { word: 'runway', meaning: 'the long flat paved strip where aircraft take off and land' },
    { word: 'goggles', meaning: 'snug waterproof eyewear that keeps pool water out of a swimmer’s eyes' },
    { word: 'freestyle', meaning: 'the fast front-crawl swimming stroke using alternating arm pulls' },
  ],

  trueFalse: [
    { statement: 'Keiko’s adult student swam four full laps nonstop on her very first attempt.', answer: false, why: '\u201CLast month, one shy student couldn\u2019t cross the deep end on her first attempt, so we worked gradually on relaxed rhythm.\u201D' },
    { statement: 'Since reaching her four-lap milestone, Keiko’s student has been able to train twice a week.', answer: true, why: '\u201CSince then, she has been able to train twice a week, and next summer she will be able to join our open-bay challenge...\u201D' },
    { statement: 'Glider trainees in Tucson are allowed to fly solo before earning a student permit.', answer: false, why: '\u201CBefore trainees are allowed to fly solo, they must earn a student permit and pass strict checks for a glider license.\u201D' },
    { statement: 'Years ago, Andre could read desert cloud patterns easily even though he struggled with windy landings.', answer: true, why: '\u201CYears ago, I could read desert cloud patterns easily, yet I struggled to land cleanly in crosswinds.\u201D' },
    { statement: 'During his final exam, Andre was able to touch the glider’s wheels down straight despite a sudden gust.', answer: true, why: '\u201C...I stayed calm and was able to touch the wheels down straight on the very first attempt!\u201D' },
  ],

  choice: [
    {
      question: 'When will Keiko’s student be able to join the open-bay swim challenge?',
      options: [
        'Next summer, once safety coaches permit intermediate swimmers past the outer buoy.',
        'Tomorrow morning, before she buys new goggles.',
        'Only after she earns a pilot license.',
      ],
      answer: 0,
      why: '\u201C...and next summer she will be able to join our open-bay challenge once safety coaches permit intermediate swimmers past the outer buoy.\u201D',
    },
    {
      question: 'What made Andre’s final glider exam especially challenging?',
      options: [
        'The Tucson runway was covered in heavy snow.',
        'A sudden gust of wind shook the glider’s wings above the runway.',
        'He could not read any desert cloud patterns at all.',
      ],
      answer: 1,
      why: '\u201CDuring my final flight exam, a sudden gust shook the wings above the runway—I stayed calm and was able to touch the wheels down straight on the very first attempt!\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Ability & Permission Across Time (could vs. was able to / managed to)',
    subtitle: 'Use "could" for general past ability, "was/were able to" or "managed to" for ONE specific hard past success, and "will be able to / have been able to / be allowed to" for future, perfect, and permission!',
    visual: {
      kind: 'ability_time_matrix',
      rows: [
        { time: 'Past', general: 'could / couldn’t (general)', specific: 'was able to / managed to (1 win)', tone: 'blue' },
        { time: 'Present', general: 'can / can’t (skill now)', specific: 'am/is/are allowed to (rules)', tone: 'green' },
        { time: 'Future / Perf.', general: 'will be able to + verb', specific: 'have/has been able to + verb', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'She could swim 4 laps that day!', good: 'She managed to swim 4 laps!' },
        { bad: 'Soon she will can swim far.', good: 'Soon she will be able to swim far.' },
        { bad: 'I have could train all month.', good: 'I have been able to train.' },
        { bad: 'Are trainees allowed fly solo?', good: 'Are trainees allowed to fly solo?' },
      ],
    },
    rules: {
      A: {
        title: 'General Past Ability (could / couldn’t) vs. One Specific Past Success (was able to / managed to)',
        formula: 'General past skill: could / couldn’t   ·   ONE specific hard win: was/were able to OR managed to (NOT "could"!)',
        examples: [
          'Many adult swimmers could float easily as children. (general past ability)',
          'On Saturday morning, she finally managed to swim four full laps! (one specific success)',
          'Despite the gust, Andre was able to land straight on his first attempt. (Note: "couldn’t" works for BOTH general and specific negative past!)',
        ],
        wrongHint: 'Rule A: NEVER use positive "could" for a single difficult achievement on a specific day—use "was/were able to" or "managed to" instead!',
        noticeWrongHint: 'Look again: choosing between general past "could/couldn’t" and one specific past win ("was able to / managed to") follows Rule A.',
      },
      B: {
        title: 'Future / Perfect Ability (be able to) & Permission (be allowed to)',
        formula: 'will / won’t be able to + verb   ·   have / has been able to + verb   ·   am/is/are/was/were allowed to + verb',
        examples: [
          'Since Saturday, she has been able to train twice a week. (NEVER "has could"!)',
          'Next summer she will be able to join the open-bay challenge. (NEVER "will can"!)',
          'Before trainees are allowed to fly solo, they need a student permit.',
        ],
        wrongHint: 'Rule B: "can/could" cannot follow "will" or "have/has"—switch to "will be able to" / "have been able to", and always include "to" in "be allowed to + verb".',
        noticeWrongHint: 'Look again: future/perfect ability ("will be able to", "has been able to") and rule-based permission ("be allowed to") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Why does "couldn’t" work in a specific past moment, while "could" doesn’t?',
        body: 'In the negative, "couldn’t" works everywhere ("She couldn’t cross the deep end on her first attempt" ✓). Only POSITIVE single-event victories require "was/were able to" or "managed to" ("She managed to cross it on Saturday" ✓).',
      },
      {
        lead: '"can" has NO future or present perfect form!',
        body: 'English never stacks two modals ("will can" ✗, "have could" ✗). Whenever you need future, perfect, or after "to" ("want to be able to"), "be able to" steps in smoothly.',
      },
    ],
    highlightButton: 'Highlight ability & permission forms in the text',
    highlightRegex:
      /\b(could float|couldn[’']t cross|managed to swim|has been able to train|will be able to join|are allowed to fly|could read|was able to touch|can overcome|will be able to fly)\b/g,
    noticePrompt: 'Which rule does each sentence show — Rule A (Past general "could" vs. specific win "was able to / managed to") or Rule B (Future/Perfect "be able to" or "be allowed to")?',
    notice: [
      { sentence: 'On Saturday morning, she finally managed to swim four full laps!', rule: 'A' },
      { sentence: 'Since then, she has been able to train twice a week.', rule: 'B' },
      { sentence: 'Years ago, I could read desert cloud patterns easily.', rule: 'A' },
      { sentence: 'Before trainees are allowed to fly solo, they need a student permit.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Despite the sudden gust, Andre could land straight on his exam.', 'Despite the sudden gust, Andre managed to land straight on his exam.'], answer: 1, rule: 'A' },
      { options: ['Next summer she will be able to join our open-bay swim.', 'Next summer she will can join our open-bay swim.'], answer: 0, rule: 'B' },
      { options: ['Before trainees are allowed to fly solo, they need a permit.', 'Before trainees are allowed fly solo, they need a permit.'], answer: 0, rule: 'B' },
      { options: ['Since Saturday, she has been able to practice twice a week.', 'Since Saturday, she has could practice twice a week.'], answer: 0, rule: 'B' },
      { options: ['She couldn’t cross the deep end on her first attempt, so we practiced gradually.', 'She wasn’t managed to cross the deep end on her first attempt.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the ability or permission mistake in each sentence',
    rewriteHint: 'Use "managed to / was able to" for one specific past success, "will / have been able to" for future/perfect, and "be allowed to" for permission. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Next summer she will can join the open-bay swim challenge.', word: 'fix', answers: ['Next summer she will be able to join the open-bay swim challenge.', "Next summer she'll be able to join the open-bay swim challenge."], rule: 'B' },
      { sentence: 'On Saturday, the shy student could finally swim four full laps!', word: 'fix', answers: ['On Saturday, the shy student finally managed to swim four full laps!', 'On Saturday, the shy student was finally able to swim four full laps!', 'On Saturday, the shy student managed to finally swim four full laps!'], rule: 'A' },
      { sentence: 'Since earning her milestone, she has could train twice a week.', word: 'fix', answers: ['Since earning her milestone, she has been able to train twice a week.', "Since earning her milestone, she's been able to train twice a week."], rule: 'B' },
      { sentence: 'Trainees aren’t allowed fly solo without a student permit.', word: 'fix', answers: ["Trainees aren't allowed to fly solo without a student permit.", 'Trainees are not allowed to fly solo without a student permit.'], rule: 'B' },
      { sentence: 'During the windy exam, Andre could touch the wheels down cleanly.', word: 'fix', answers: ['During the windy exam, Andre managed to touch the wheels down cleanly.', 'During the windy exam, Andre was able to touch the wheels down cleanly.'], rule: 'A' },
      { sentence: 'Once you get your license, you will can rent a two-seat glider.', word: 'fix', answers: ['Once you get your license, you will be able to rent a two-seat glider.', "Once you get your license, you'll be able to rent a two-seat glider."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right ability or permission form',
    verbFormHint: 'Use "could" (general past), "was able to / managed to" (one past win), "will / have been able to", or "are allowed to".',
    verbForm: [
      { before: 'Many of Keiko’s adult swimmers', hint: 'float · general past', after: 'easily when they were kids.', answers: ['could float'], rule: 'A' },
      { before: 'On Saturday morning, she finally', hint: 'manage / swim · 1 win', after: 'four full laps nonstop!', answers: ['managed to swim'], rule: 'A' },
      { before: 'Since reaching that milestone, she', hint: 'train · present perfect', after: 'twice a week.', answers: ['has been able to train', "'s been able to train"], rule: 'B' },
      { before: 'With a valid permit, trainees', hint: 'allow / fly · present', after: 'solo from the Tucson runway.', answers: ['are allowed to fly'], rule: 'B' },
      { before: 'Once you overcome crosswind nerves, you', hint: 'fly · future', after: 'with calm confidence.', answers: ['will be able to fly', "'ll be able to fly"], rule: 'B' },
      { before: 'Despite the sudden gust, Andre', hint: 'be able / land · 1 win', after: 'straight on his first attempt.', answers: ['was able to land'], rule: 'A' },
    ],
    questionsTitle: 'D · Answer the coaching & license check-in questions',
    questionsHint: 'Use the exact past, present perfect, future, or permission form asked for in the hint.',
    questionsWrongHint: 'Check: one past win = "managed to / was able to"; perfect = "have/has been able to"; future = "will be able to"; rules = "allowed to".',
    questions: [
      { before: 'Did she cross the deep end on Day 1? — No, she', hint: 'not / cross · past', after: 'it on her first attempt.', answers: ["couldn't cross", 'could not cross', "wasn't able to cross", 'was not able to cross'], answerLine: 'No, she couldn’t cross it on her first attempt.' },
      { before: 'How did Saturday’s swim go? — She finally', hint: 'manage / finish', after: 'four nonstop laps!', answers: ['managed to finish'], answerLine: 'She finally managed to finish four nonstop laps!' },
      { before: 'Have you practiced freestyle lately? — Yes, I', hint: 'practice · perfect', after: 'every morning this week.', answers: ['have been able to practice', "'ve been able to practice"], answerLine: 'Yes, I have been able to practice every morning this week.' },
      { before: 'When can trainees fly alone? — They', hint: 'allow / fly · rule', after: 'solo only after getting a permit.', answers: ['are allowed to fly'], answerLine: 'They are allowed to fly solo only after getting a permit.' },
      { before: 'What will happen next summer? — She', hint: 'join · future', after: 'the open-bay swim challenge.', answers: ['will be able to join', "'ll be able to join"], answerLine: 'She will be able to join the open-bay swim challenge!' },
    ],
    wordBank: ['succeed', 'attempt', 'struggle', 'overcome', 'confident', 'milestone'],
    vocabGaps: [
      { before: 'Steady weekly practice helps nervous learners', after: 'on exam day.', answers: ['succeed'] },
      { before: 'Andre landed the glider cleanly on his very first', after: '.', answers: ['attempt'] },
      { before: 'Even strong kids sometimes', after: 'with smooth freestyle breathing at first.', answers: ['struggle'] },
      { before: 'Keiko’s student worked gradually to', after: 'her fear of deep water.', answers: ['overcome'] },
      { before: 'Finishing four laps made her feel calm and', after: 'immediately.', answers: ['confident'] },
      { before: 'Earning your first solo permit is an unforgettable', after: '.', answers: ['milestone'] },
    ],
    order: [
      { words: ['four full laps', 'finally', 'managed to', 'She', 'swim'], answer: ['She', 'finally', 'managed to', 'swim', 'four full laps'], end: '.', rule: 'A' },
      { words: ['to join', 'Next summer', 'be able', 'she will', 'the challenge'], answer: ['Next summer', 'she will', 'be able', 'to join', 'the challenge'], end: '.', rule: 'B' },
      { words: ['are allowed', 'Before trainees', 'a permit', 'to fly solo,', 'they need'], answer: ['Before trainees', 'are allowed', 'to fly solo,', 'they need', 'a permit'], end: '.', rule: 'B' },
      { words: ['twice a week', 'has been', 'She', 'to train', 'able'], answer: ['She', 'has been', 'able', 'to train', 'twice a week'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Overcoming a Tough Skill or Reaching a Milestone',
    topicTitle: 'Overcoming a Tough Skill or Reaching a Milestone',
    goalSummary:
      'Chat for 3–5 turns about a challenging skill you struggled with at first, a specific victory you finally managed to achieve, and what you will be able to do next. Use at least 3 Day 27 forms — including BOTH Rule A (could/couldn’t vs. was able to / managed to) AND Rule B (will be able to / have been able to / be allowed to) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about learning tough skills and celebrating milestones using ability and permission forms across time. First question: tell me about something you couldn’t do at first—how did you finally manage to succeed, and what will you be able to do next?',
    openingAudio: '/audio/day27/coach_open.mp3',
    prompt: 'Share a skill milestone with your AI coach using general past "could/couldn’t", specific past "was able to / managed to", future/perfect "be able to", and "be allowed to".',
    intent: 'experience',
    placeholder: 'Type or speak your milestone, e.g. At first I couldn’t swim freestyle, yet last month I finally managed to overcome my nerves and finish four laps...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (could/couldn’t vs. managed to / was able to) AND Rule B (will / have been able to or be allowed to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Ability & permission forms',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'ability / permission form',
    ideas: [
      'When I started driving, I couldn’t parallel park at all, yet on exam day I managed to park cleanly on my first attempt!',
      'Before students are allowed to take the license test, they have to practice gradually with a permit.',
      'Since overcoming that challenge, I have been able to commute confidently every week.',
      'Once I reach my next milestone, I will be able to join an advanced class without struggling.',
    ],
    example:
      'Two years ago, I struggled with freestyle swimming—I could float easily, yet I couldn’t swim one full length without stopping. I practiced gradually with goggles twice a week to overcome the challenge. Last summer, during a community pool check, I finally managed to swim ten laps nonstop! Since that milestone, I have been able to train confidently every Saturday, and next year I will be able to join an open-water race once coaches confirm I am allowed to enter the deep lane!',
  },
};
