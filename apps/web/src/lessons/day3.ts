/**
 * Day 3 — "A Fresh Start Next Month" (American English, A2 → B1, about 39 minutes).
 * 100% original text. Verified: 241 running words (A2 Key Reading Part 3 length),
 * American spelling ("neighborhood", "calmer"), international names only, and
 * full CEFR A1–A2 / taught-vocabulary coverage with Helpful Words notes (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY3: LessonDefinition = {
  id: 'day-3',
  day: 3,
  title: 'A Fresh Start Next Month',
  cardSubtitle: 'Future plans · be going to vs. Present Continuous (fixed arrangements)',
  grammarTopic: 'Future Plans: going to & Present Continuous',
  vocabLead: 'Everyday words for plans, moving, and personal goals. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'move in', meaning: 'to start living in a new home or apartment', example: "Next Saturday, Clara is moving into a smaller apartment.", audio: '/audio/day3/v0.mp3' },
    { word: 'pack', meaning: 'to put your things into boxes or bags before moving or traveling', example: "I'm going to pack my books and kitchen things into boxes.", audio: '/audio/day3/v1.mp3' },
    { word: 'neighborhood', meaning: 'the area of a town or city around where you live', example: 'Her new neighborhood is quiet and near the river.', audio: '/audio/day3/v2.mp3' },
    { word: 'furniture', meaning: 'large things in a home, like tables, chairs, and beds', example: 'My brother is helping me carry the heavy furniture.', audio: '/audio/day3/v3.mp3' },
    { word: 'save money', meaning: 'to keep money instead of spending it', example: 'She wants to save money and walk to work.', audio: '/audio/day3/v4.mp3' },
    { word: 'sign up', meaning: 'to join a class, club, or event by putting your name down', example: 'David signed up for a local running club last week.', audio: '/audio/day3/v5.mp3' },
    { word: 'goal', meaning: 'something you want to reach or achieve in the future', example: 'His big goal this spring is to get healthier.', audio: '/audio/day3/v6.mp3' },
    { word: 'invite', meaning: 'to ask someone to come to a meal, party, or visit', example: "On Sunday evening, I'm inviting two close friends over for pizza.", audio: '/audio/day3/v7.mp3' },
    { word: 'decision', meaning: 'a choice you make after thinking carefully', example: 'She made the decision to move last month.', audio: '/audio/day3/v8.mp3' },
    { word: 'look forward to', meaning: 'to feel happy and excited about something coming up', example: "I'm really looking forward to starting a calmer chapter.", audio: '/audio/day3/v9.mp3' },
  ],

  match: ['move in', 'neighborhood', 'furniture', 'sign up', 'decision', 'look forward to'],
  matchMeaningOrder: ['furniture', 'decision', 'move in', 'look forward to', 'neighborhood', 'sign up'],

  text: [
    {
      heading: null,
      text: 'Planning a change can feel exciting and a little scary at the same time. We asked two people about their plans for next month.',
      audio: '/audio/day3/intro.mp3',
    },
    {
      heading: 'Clara Novak, 28, graphic designer, Austin',
      text: "\u201CNext Saturday, I'm moving into a smaller apartment in a quiet neighborhood near the river. I made the decision last month because I want to save money and walk to work. This week, I'm going to pack my books and kitchen things into boxes. On Friday afternoon, my brother is driving a van over to help me carry the heavy furniture. I'm not going to buy everything new right away\u2014I'm going to take my time and choose simple pieces I really love. On Sunday evening, I'm inviting two close friends over for pizza on the floor. I'm really looking forward to starting a calmer chapter.\u201D",
      audio: '/audio/day3/clara.mp3',
    },
    {
      heading: 'David Okafor, 35, chef, Denver',
      text: "\u201CMy big goal this spring is to get healthier and spend more time outdoors. Last week, I signed up for a local running club, and I'm meeting the group in the park this Tuesday at six. I'm going to train three mornings a week before my kitchen shift starts. Next month, I'm also taking a weekend cooking workshop in Santa Fe with my sister. Are we going to drive there? No, we're taking the morning train so we can relax and read along the way. I know the first few weeks aren't going to be easy, but I'm excited to keep going.\u201D",
      audio: '/audio/day3/david.mp3',
    },
  ],

  helpfulWords: [
    { word: 'van', meaning: 'a large vehicle used for carrying boxes or furniture' },
    { word: 'chapter', meaning: 'a new stage or period in your life' },
    { word: 'outdoors', meaning: 'outside, in the open air' },
    { word: 'workshop', meaning: 'a short practical class where you learn or practice a skill' },
  ],

  trueFalse: [
    { statement: 'Clara is moving into a larger apartment next Saturday.', answer: false, why: '\u201CNext Saturday, I\u2019m moving into a smaller apartment in a quiet neighborhood.\u201D' },
    { statement: 'Clara’s brother is helping her carry the heavy furniture on Friday afternoon.', answer: true, why: '\u201COn Friday afternoon, my brother is driving a van over to help me carry the heavy furniture.\u201D' },
    { statement: 'Clara plans to buy all new furniture right away.', answer: false, why: '\u201CI\u2019m not going to buy everything new right away.\u201D' },
    { statement: 'David is meeting his running club in the park on Tuesday at six.', answer: true, why: '\u201CI\u2019m meeting the group in the park this Tuesday at six.\u201D' },
    { statement: 'David and his sister are driving to Santa Fe next month.', answer: false, why: '\u201CNo, we\u2019re taking the morning train so we can relax and read along the way.\u201D' },
  ],

  choice: [
    {
      question: 'Why did Clara decide to move to a new apartment?',
      options: ['She wants a bigger kitchen for cooking.', 'She wants to save money and walk to work.', 'Her friends live in the same building.'],
      answer: 1,
      why: '\u201CI made the decision last month because I want to save money and walk to work.\u201D',
    },
    {
      question: 'Why are David and his sister taking the train to Santa Fe?',
      options: ['Because the train ticket was free', 'Because David does not own a car', 'So they can relax and read along the way'],
      answer: 2,
      why: '\u201CWe\u2019re taking the morning train so we can relax and read along the way.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: future plans & arrangements',
    subtitle: 'Use be going to for personal intentions, and Present Continuous (am / is / are + -ing) for fixed arrangements.',
    visual: {
      kind: 'future_compare',
      markers: ['this week', 'Friday afternoon', 'next Saturday', 'next month'],
      goingToExample: "I'm going to pack my books this week.",
      arrangementExample: "I'm meeting the group Tuesday at 6:00.",
    },
    rules: {
      A: {
        title: 'Personal plans & intentions (be going to + base verb)',
        formula: 'subject + am / is / are + going to + base verb',
        examples: [
          "I'm going to pack my books and kitchen things this week.",
          "I'm going to train three mornings a week.",
          "I'm not going to buy everything new right away.",
        ],
        wrongHint: 'Rule A: use am / is / are + going to + base verb (never -ing after going to).',
        noticeWrongHint: 'Look again: find going to + a base verb for a personal plan.',
      },
      B: {
        title: 'Fixed arrangements (am / is / are + verb-ing)',
        formula: 'subject + am / is / are + verb-ing (+ future time)',
        examples: [
          "Next Saturday, I'm moving into a smaller apartment.",
          'On Friday afternoon, my brother is driving a van over.',
          "I'm meeting the group in the park this Tuesday at six.",
        ],
        wrongHint: 'Rule B: for a fixed date, time, or person, use am / is / are + verb-ing.',
        noticeWrongHint: 'Look again: there is no going to here—it uses am / is / are + verb-ing with a set time.',
      },
    },
    notes: [
      {
        lead: 'Negatives & questions:',
        body: "Put not after am / is / are (I'm not going to buy it · We aren't driving). For questions, put am / is / are first (Are we going to drive there? · What time are you meeting them?).",
      },
      {
        lead: 'Quick test (Rule A vs. Rule B):',
        body: 'If it is already on your calendar with a set time, ticket, or another person, Present Continuous sounds most natural. If it is your personal intention or goal, use going to.',
      },
    ],
    highlightButton: 'Highlight future forms in the text',
    highlightRegex:
      /\b(I'm moving|I'm going to pack|is driving|I'm not going to buy|I'm going to take|I'm inviting|I'm meeting|I'm going to train|I'm also taking|Are we going to drive|we're taking|aren't going to be)\b/g,
    noticePrompt: 'Is each sentence from the text rule A (personal plan with going to) or rule B (fixed arrangement with be + -ing)?',
    notice: [
      { sentence: "This week, I'm going to pack my books into boxes.", rule: 'A' },
      { sentence: "Next Saturday, I'm moving into a smaller apartment.", rule: 'B' },
      { sentence: "I'm meeting the group in the park this Tuesday at six.", rule: 'B' },
      { sentence: "I'm going to train three mornings a week.", rule: 'A' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ["I'm going to packing my bags tonight.", "I'm going to pack my bags tonight."], answer: 1, rule: 'A' },
      { options: ['We are meeting the coach on Tuesday at six.', 'We are meet the coach on Tuesday at six.'], answer: 0, rule: 'B' },
      { options: ['Clara going to save money this year.', 'Clara is going to save money this year.'], answer: 1, rule: 'A' },
      { options: ["They aren't driving to Santa Fe next month.", "They don't driving to Santa Fe next month."], answer: 0, rule: 'B' },
      { options: ['Are you going to sign up for the workshop?', 'Do you going to sign up for the workshop?'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Make each sentence negative',
    rewriteHint: "Rewrite each sentence in the negative using 'm not / isn't / aren't (or am not / is not / are not).",
    rewrite: [
      { sentence: 'I am going to buy new furniture.', word: 'negative', answers: ["I'm not going to buy new furniture.", 'I am not going to buy new furniture.'], rule: 'A' },
      { sentence: 'Clara is moving into a big house.', word: 'negative', answers: ["Clara isn't moving into a big house.", 'Clara is not moving into a big house.'], rule: 'B' },
      { sentence: 'They are going to drive to Santa Fe.', word: 'negative', answers: ["They aren't going to drive to Santa Fe.", 'They are not going to drive to Santa Fe.'], rule: 'A' },
      { sentence: 'David is meeting his sister on Monday.', word: 'negative', answers: ["David isn't meeting his sister on Monday.", 'David is not meeting his sister on Monday.'], rule: 'B' },
      { sentence: 'We are taking the late bus.', word: 'negative', answers: ["We aren't taking the late bus.", 'We are not taking the late bus.'], rule: 'B' },
      { sentence: 'The first weeks are going to be easy.', word: 'negative', answers: ["The first weeks aren't going to be easy.", 'The first weeks are not going to be easy.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete the plans with going to or Present Continuous',
    verbFormHint: 'Use the clue in parentheses. Remember am / is / are before going to or verb-ing.',
    verbForm: [
      { before: 'This weekend, I', hint: 'going to / pack', after: 'all my winter clothes.', answers: ['am going to pack', "'m going to pack"], rule: 'A' },
      { before: 'On Friday at three, my brother', hint: 'drive / arrangement', after: 'a van over to my place.', answers: ['is driving', "'s driving"], rule: 'B' },
      { before: 'She', hint: 'going to / save', after: 'money for a trip next year.', answers: ['is going to save', "'s going to save"], rule: 'A' },
      { before: 'Tomorrow morning, we', hint: 'take / arrangement', after: 'the eight o’clock train.', answers: ['are taking', "'re taking"], rule: 'B' },
      { before: 'David', hint: 'not / going to / skip', after: 'his morning run.', answers: ["isn't going to skip", 'is not going to skip'], rule: 'A' },
      { before: 'On Sunday night, they', hint: 'invite / arrangement', after: 'their new neighbors for dinner.', answers: ['are inviting', "'re inviting"], rule: 'B' },
    ],
    questionsTitle: 'D · Make future questions',
    questionsHint: 'Complete each question using am / is / are + subject (+ going to / verb-ing). Read the answer to help you.',
    questionsWrongHint: 'Put am / is / are before the subject. ',
    questions: [
      { before: 'When', hint: 'Clara / move', after: 'into her new apartment?', answers: ['is Clara moving', 'is Clara going to move'], answerLine: 'Next Saturday.' },
      { before: '', hint: 'you / going to / sign up', after: 'for the running club?', answers: ['Are you going to sign up'], answerLine: 'Yes, I am!' },
      { before: 'What time', hint: 'David / meet', after: 'the group in the park?', answers: ['is David meeting', 'is David going to meet'], answerLine: 'At six o’clock on Tuesday.' },
      { before: 'How', hint: 'they / travel', after: 'to Santa Fe next month?', answers: ['are they traveling', 'are they travelling', 'are they going to travel'], answerLine: 'They are taking the morning train.' },
      { before: '', hint: 'you / going to / buy', after: 'new furniture right away?', answers: ['Are you going to buy'], answerLine: 'No, I’m going to take my time.' },
    ],
    wordBank: ['neighborhood', 'furniture', 'save money', 'sign up', 'decision', 'looking forward to'],
    vocabGaps: [
      { before: 'Our new', after: 'has a sunny park and a small bakery.', answers: ['neighborhood'] },
      { before: 'Cooking lunch at home helps me', after: 'every week.', answers: ['save money'] },
      { before: 'We carried the sofa and other heavy', after: 'up the stairs.', answers: ['furniture'] },
      { before: 'I want to', after: 'for an evening photography class.', answers: ['sign up'] },
      { before: 'Moving to a new city was a big', after: 'for our family.', answers: ['decision'] },
      { before: "I'm really", after: 'seeing my cousins next weekend.', answers: ['looking forward to'] },
    ],
    order: [
      { words: ['going to', 'I', 'pack', 'am', 'my books'], answer: ['I', 'am', 'going to', 'pack', 'my books'], end: '.', rule: 'A' },
      { words: ['meeting', 'the group', 'on Tuesday', 'is', 'David'], answer: ['David', 'is', 'meeting', 'the group', 'on Tuesday'], end: '.', rule: 'B' },
      { words: ['you', 'going to', 'Are', 'drive', 'there'], answer: ['Are', 'you', 'going to', 'drive', 'there'], end: '?', rule: 'A' },
      { words: ['taking', 'We', 'the morning train', 'are'], answer: ['We', 'are', 'taking', 'the morning train'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your Next-Month Plans',
    topicTitle: 'Your Plans & Goals for Next Month',
    goalSummary: 'Chat for 3–5 short turns about one upcoming plan or goal using at least 3 future forms (including at least one fixed arrangement with am/is/are + -ing) and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      "Hi! Today let's talk about your plans for next month. First question: what is one thing you're going to do or change soon, and why did you make that decision?",
    openingAudio: '/audio/day3/coach_open.mp3',
    prompt: 'Chat with your AI coach about your plans and goals for next month.',
    intent: 'future_goal',
    placeholder: "Type or speak a full sentence, e.g. Next month I'm going to sign up for a class…",
    grammarRequirement: 'Use at least 3 future forms (going to + base verb and at least 1 fixed arrangement with am/is/are + -ing).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Future forms + -ing plan',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'future form',
    ideas: [
      "Next month, I'm going to save money / sign up for…",
      "My main goal is to…, so I'm going to start this week.",
      "This weekend, I'm meeting / inviting a friend to…",
      "I'm really looking forward to… because it was a good decision.",
    ],
    example:
      "Next month, I'm going to sign up for a local cooking class because my goal is to cook healthier meals and save money. On Saturday morning, I'm meeting my sister at the market to buy fresh food. I'm also inviting two friends over next Friday evening. I'm really looking forward to trying new recipes.",
  },
};
