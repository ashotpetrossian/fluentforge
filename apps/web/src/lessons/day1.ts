/**
 * Day 1 — "Early Bird or Night Owl?" (American English, A2 → B1, about 39 minutes).
 * 100% original text. Verified: 234 running words (A2 Key Reading Part 3 length) and
 * CEFR-J vocabulary coverage ≈ 98% known or taught words (see CONTENT-01).
 */
import type { LessonDefinition } from './types';

export type {
  ChoiceItem,
  GapItem,
  NoticeItem,
  OrderItem,
  PickSentenceItem,
  RewriteItem,
  Rule,
  TextPart,
  TrueFalseItem,
  VocabItem,
} from './types';

export const DAY1: LessonDefinition = {
  id: 'day-1',
  day: 1,
  title: 'Early Bird or Night Owl?',
  cardSubtitle: 'Daily routines · always, usually, often, sometimes, rarely, never',
  grammarTopic: 'Present Simple & Frequency Adverbs',
  vocabLead: 'Words for daily routines and sleep. You will hear all of them in today’s text.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'wake up', meaning: 'to stop sleeping', example: 'I usually wake up before my alarm.', audio: '/audio/day1/v0.wav' },
    { word: 'get up', meaning: 'to get out of bed', example: 'Maya gets up right away.', audio: '/audio/day1/v1.wav' },
    { word: 'set an alarm', meaning: 'to make a phone or clock ring at a certain time', example: 'I set an alarm for 6:45.', audio: '/audio/day1/v2.wav' },
    { word: 'early bird', meaning: 'a person who likes getting up early', example: "My sister is an early bird. She's up at five.", audio: '/audio/day1/v3.wav' },
    { word: 'night owl', meaning: 'a person who likes staying up late', example: 'Night owls often feel their best after dark.', audio: '/audio/day1/v4.wav' },
    { word: 'stay up late', meaning: 'to go to bed later than usual', example: 'I rarely stay up late on weeknights.', audio: '/audio/day1/v5.wav' },
    { word: 'take a nap', meaning: 'to sleep for a short time during the day', example: 'He sometimes takes a nap after lunch.', audio: '/audio/day1/v6.wav' },
    { word: 'work the night shift', meaning: 'to work during the night, not the day', example: 'Leo works the night shift at a hospital.', audio: '/audio/day1/v7.wav' },
    { word: 'sleepy', meaning: 'feeling that you want to sleep', example: 'I always feel sleepy after a big lunch.', audio: '/audio/day1/v8.mp3' },
    { word: 'energy', meaning: 'the feeling of being strong and active', example: 'A short walk gives me energy.', audio: '/audio/day1/v9.mp3' },
  ],

  match: ['early bird', 'night owl', 'take a nap', 'stay up late', 'sleepy', 'energy'],
  matchMeaningOrder: ['stay up late', 'early bird', 'energy', 'night owl', 'sleepy', 'take a nap'],

  text: [
    {
      heading: null,
      text: 'Some people love mornings. Others feel their best late at night. We asked two people about their daily routines.',
      audio: '/audio/day1/intro.wav',
    },
    {
      heading: 'Maya Torres, 29, baker, Chicago',
      text: "\u201CI set an alarm for 3:30 every morning, but I usually wake up before it rings. My friends think that's crazy, but I'm a real early bird. I get up right away, drink a big glass of water, and walk to the bakery. The streets are dark and quiet, and I love that. By six o'clock, the bread is ready and the first customers are at the door. I finish work at noon. In the afternoon, I sometimes take a nap. I'm always in bed by nine, so I rarely see my friends on weekday evenings.\u201D",
      audio: '/audio/day1/maya.wav',
    },
    {
      heading: 'Leo Brooks, 34, nurse, Seattle',
      text: "\u201CI work the night shift at a children's hospital, and it's perfect for me because I'm a night owl. I start at seven in the evening and finish at seven in the morning. The hospital is usually calm at night, so I often have time to talk with the kids and their parents. When I get home, I have breakfast, close the curtains, and go to sleep. I wake up at two or three in the afternoon. Even on my days off, I stay up late. People sometimes ask me, 'Do you ever feel sleepy at work?' Of course I do! But I never drink coffee after midnight, and I usually go for a run before work. It gives me energy.\u201D",
      audio: '/audio/day1/leo.wav',
    },
  ],

  helpfulWords: [
    { word: 'routine', meaning: 'the things you do every day in the same order' },
    { word: 'bakery', meaning: 'a shop that makes and sells bread' },
    { word: 'calm', meaning: 'quiet and peaceful' },
    { word: 'curtains', meaning: 'cloth you pull across a window' },
  ],

  trueFalse: [
    { statement: 'Maya usually wakes up before her alarm rings.', answer: true, why: '\u201CI usually wake up before it rings.\u201D' },
    { statement: 'Maya often sees her friends on weekday evenings.', answer: false, why: "She rarely sees them. She's always in bed by nine." },
    { statement: 'Leo works at a hospital for children.', answer: true, why: "\u201CI work the night shift at a children's hospital.\u201D" },
    { statement: 'Leo wakes up at noon.', answer: false, why: 'He wakes up at two or three in the afternoon.' },
    { statement: 'Leo goes to bed early on his days off.', answer: false, why: '\u201CEven on my days off, I stay up late.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Maya enjoy her walk to work?',
      options: ['She meets her friends on the way.', 'The streets are dark and quiet.', 'The weather is always warm.'],
      answer: 1,
      why: '\u201CThe streets are dark and quiet, and I love that.\u201D',
    },
    {
      question: 'What gives Leo energy?',
      options: ['Drinking coffee at night', 'Taking a nap at work', 'Going for a run before work'],
      answer: 2,
      why: '\u201CI usually go for a run before work. It gives me energy.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: how often?',
    subtitle: 'Present simple with always, usually, often, sometimes, rarely, never.',
    visual: {
      kind: 'frequency_scale',
      words: ['always', 'usually', 'often', 'sometimes', 'rarely', 'never'],
    },
    rules: {
      A: {
        title: 'Before the main verb',
        formula: 'subject + adverb + verb',
        examples: [
          'I usually wake up before it rings.',
          'I never drink coffee after midnight.',
          'Maya sometimes takes a nap.',
        ],
        wrongHint: 'Rule A: the adverb goes before the main verb.',
        noticeWrongHint: 'Look again: there’s no am / is / are here.',
      },
      B: {
        title: 'After be (am, is, are)',
        formula: 'subject + be + adverb',
        examples: [
          'I’m always in bed by nine.',
          'The hospital is usually calm at night.',
        ],
        wrongHint: 'Rule B: the adverb goes after am / is / are.',
        noticeWrongHint: 'Look again: find am / is / are.',
      },
    },
    notes: [
      {
        lead: 'Remember he / she / it:',
        body: 'the verb still takes -s. She always gets up early. · He never drinks coffee.',
      },
      {
        lead: 'Asking questions:',
        body: 'How often do you take a nap? · Do you ever feel sleepy at work? → Yes, sometimes. / No, never.',
      },
    ],
    highlightButton: 'Highlight adverbs in the text',
    highlightRegex: /\b(always|usually|often|sometimes|rarely|never|ever)\b/g,
    noticePrompt: 'Is each sentence from the text rule A or rule B?',
    notice: [
      { sentence: 'I usually wake up before it rings.', rule: 'A' },
      { sentence: "I'm always in bed by nine.", rule: 'B' },
      { sentence: 'The hospital is usually calm at night.', rule: 'B' },
      { sentence: 'I never drink coffee after midnight.', rule: 'A' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Maya always is in bed by nine.', 'Maya is always in bed by nine.'], answer: 1, rule: 'B' },
      { options: ['Leo never drinks coffee after midnight.', 'Leo drinks never coffee after midnight.'], answer: 0, rule: 'A' },
      { options: ['I take sometimes a nap after lunch.', 'I sometimes take a nap after lunch.'], answer: 1, rule: 'A' },
      { options: ['My brother is often sleepy in the morning.', 'My brother often is sleepy in the morning.'], answer: 0, rule: 'B' },
      { options: ['We usually walk to work.', 'We walk usually to work.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Add the word in parentheses',
    rewriteHint: 'Rewrite each sentence with the word in parentheses in the right place.',
    rewrite: [
      { sentence: 'I drink coffee in the evening.', word: 'never', answers: ['I never drink coffee in the evening.'], rule: 'A' },
      { sentence: 'Leo is tired after work.', word: 'often', answers: ['Leo is often tired after work.', "Leo's often tired after work."], rule: 'B' },
      { sentence: 'We have pizza on Fridays.', word: 'usually', answers: ['We usually have pizza on Fridays.', 'Usually we have pizza on Fridays.'], rule: 'A' },
      { sentence: 'My parents are at home on Sundays.', word: 'always', answers: ['My parents are always at home on Sundays.'], rule: 'B' },
      {
        sentence: 'She goes to the gym before work.',
        word: 'sometimes',
        answers: ['She sometimes goes to the gym before work.', 'Sometimes she goes to the gym before work.'],
        rule: 'A',
      },
      { sentence: "I'm late for class.", word: 'rarely', answers: ["I'm rarely late for class.", 'I am rarely late for class.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Write the words in the right order and form',
    verbFormHint: 'Use the adverb and the verb in parentheses. Watch for he / she / it + -s and for be.',
    verbForm: [
      { before: 'Maya', hint: 'always / get up', after: 'at 3:30.', answers: ['always gets up'], rule: 'A' },
      { before: 'Leo', hint: 'usually / be', after: 'calm at work.', answers: ['is usually'], rule: 'B' },
      { before: 'My brother', hint: 'never / eat', after: 'breakfast.', answers: ['never eats'], rule: 'A' },
      { before: 'I', hint: 'often / be', after: 'sleepy after lunch.', answers: ['am often', "'m often"], rule: 'B' },
      { before: 'They', hint: 'sometimes / watch', after: 'movies on Friday nights.', answers: ['sometimes watch'], rule: 'A' },
      { before: 'My cat', hint: 'rarely / go', after: 'outside in winter.', answers: ['rarely goes'], rule: 'A' },
    ],
    questionsTitle: 'D · Make the questions',
    questionsHint: 'Complete each question. Read the answer to help you.',
    questionsWrongHint: 'Use do / does + subject (+ ever) + verb. ',
    questions: [
      { before: 'How often', hint: 'you / go', after: 'swimming?', answers: ['do you go'], answerLine: 'Twice a week.' },
      { before: '', hint: 'you / ever / take', after: 'a nap?', answers: ['Do you ever take'], answerLine: 'Yes, sometimes. After lunch.' },
      { before: 'How often', hint: 'she / stay up', after: 'late?', answers: ['does she stay up'], answerLine: 'Only on weekends.' },
      { before: '', hint: 'Leo / ever / drink', after: 'coffee after midnight?', answers: ['Does Leo ever drink'], answerLine: 'No, never.' },
      { before: 'How often', hint: 'your parents / visit', after: 'you?', answers: ['do your parents visit'], answerLine: 'About once a month.' },
    ],
    wordBank: ['sleepy', 'work the night shift', 'early bird', 'energy', 'stay up late', 'takes a nap'],
    vocabGaps: [
      { before: "I'm an", after: '. I love getting up at 5 a.m.', answers: ['early bird'] },
      { before: 'My dad often', after: 'on the sofa after lunch.', answers: ['takes a nap'] },
      { before: 'Nurses sometimes', after: ', from 7 p.m. to 7 a.m.', answers: ['work the night shift'] },
      { before: 'I never', after: "on weeknights. I'm always in bed by eleven.", answers: ['stay up late'] },
      { before: 'I feel', after: '. I think I need some coffee.', answers: ['sleepy'] },
      { before: 'A morning run gives me lots of', after: '.', answers: ['energy'] },
    ],
    order: [
      { words: ['get up', 'I', 'at seven', 'always'], answer: ['I', 'always', 'get up', 'at seven'], end: '.', rule: 'A' },
      { words: ['usually', 'on Saturdays', 'The bakery', 'busy', 'is'], answer: ['The bakery', 'is', 'usually', 'busy', 'on Saturdays'], end: '.', rule: 'B' },
      { words: ['ever', 'take a nap', 'Do', 'you'], answer: ['Do', 'you', 'ever', 'take a nap'], end: '?', rule: 'A' },
      { words: ['stays up late', 'My sister', 'rarely'], answer: ['My sister', 'rarely', 'stays up late'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your Daily Routine',
    topicTitle: 'Your Daily Routine & Energy',
    goalSummary: 'Chat for 3–5 short turns on one topic using at least 3 frequency adverbs and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      "Hi! Let's have a short chat about your daily routine and energy. First question: are you more of an early bird or a night owl, and what time do you usually wake up?",
    openingAudio: '/audio/day1/coach_open.mp3',
    prompt: 'Are you an early bird or a night owl? Chat with your AI coach about your daily routine and energy.',
    intent: 'present_routine',
    placeholder: "Type or speak a full sentence, e.g. I'm a night owl and I usually wake up at 8:30…",
    grammarRequirement: 'Use at least 3 frequency words (always, usually, often, sometimes, rarely, never).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Frequency adverbs',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'frequency word',
    ideas: [
      "I'm an early bird / a night owl, so I usually wake up at…",
      'I rarely stay up late on weeknights, and I never drink coffee at night.',
      'I sometimes feel sleepy after lunch, so I take a short nap for energy.',
      "I'm always full of energy when I…",
    ],
    example:
      "I'm a night owl. I usually wake up at 8:30 because I never set an alarm on weekends. I often stay up late to watch a TV series, so I'm sometimes sleepy in the morning. I rarely take a nap, and a short walk always gives me energy.",
  },
};

export const SECTION_COUNT = DAY1.sections.length;
