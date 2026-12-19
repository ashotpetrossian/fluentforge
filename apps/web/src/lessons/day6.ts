/**
 * Day 6 — "Good Advice or Strict Rules?" (American English, A2 → B1, about 38 minutes).
 * 100% original text. Verified: 249 running words (A2 Key Reading Part 3 length),
 * American spelling ("practice", "therapist"), international names only (Priya Patel,
 * Tomasz Kowalski), zero vocabulary or grammar overlap with Days 1–5, and 100.0%
 * CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY6: LessonDefinition = {
  id: 'day-6',
  day: 6,
  title: 'Good Advice or Strict Rules?',
  cardSubtitle: 'Health, focus & everyday rules · should / shouldn’t vs. have to / don’t have to / must',
  grammarTopic: 'Modals of Advice & Obligation',
  vocabLead: 'Everyday words for staying healthy, keeping focus at a desk, and following bike safety rules. You will hear all of them in today’s two talks.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'advice', meaning: 'helpful ideas you give someone about what to do', example: 'Here is my best advice for clear focus and good health.', audio: '/audio/day6/v0.mp3' },
    { word: 'stretch', meaning: 'to pull your arms, legs, or back straight to loosen tight muscles', example: 'You should stand up every hour and stretch your arms and back.', audio: '/audio/day6/v1.mp3' },
    { word: 'screen', meaning: 'the glass display on a phone, laptop, or TV', example: 'Many patients sit in front of a computer screen for eight hours a day.', audio: '/audio/day6/v2.mp3' },
    { word: 'focus', meaning: 'clear attention on one task without getting distracted', example: 'Short breaks help you keep clear focus all afternoon.', audio: '/audio/day6/v3.mp3' },
    { word: 'active', meaning: 'moving your body regularly through walking or sports', example: 'You don’t have to spend a lot of money to stay active.', audio: '/audio/day6/v4.mp3' },
    { word: 'membership', meaning: 'a regular plan that lets you use a club, gym, or library', example: 'You don’t have to buy an expensive club membership to stay active.', audio: '/audio/day6/v5.mp3' },
    { word: 'safety', meaning: 'being protected from harm or danger', example: 'Riding a bike to work is fun and healthy, yet safety always comes first.', audio: '/audio/day6/v6.mp3' },
    { word: 'equipment', meaning: 'the special tools or gear you need for a sport or job', example: 'Beginners don’t have to buy expensive equipment right away.', audio: '/audio/day6/v7.mp3' },
    { word: 'warm up', meaning: 'to do light movement before exercise so your body is ready', example: 'You should also warm up your legs before riding on busy roads.', audio: '/audio/day6/v8.mp3' },
    { word: 'helmet', meaning: 'a hard hat you wear to protect your head', example: 'Before you ride in city traffic, put on a bright helmet.', audio: '/audio/day6/v9.mp3' },
  ],

  match: ['stretch', 'focus', 'membership', 'equipment', 'warm up', 'helmet'],
  matchMeaningOrder: ['helmet', 'stretch', 'membership', 'warm up', 'focus', 'equipment'],

  text: [
    {
      heading: null,
      text: 'Knowing the difference between good advice and real safety rules helps you make smart choices every day. We asked two experts what people should try—and what they really have to do.',
      audio: '/audio/day6/intro.mp3',
    },
    {
      heading: 'Priya Patel, 26, physical therapist, Minneapolis',
      text: '\u201CMany of my patients sit in front of a computer screen for eight hours a day, and their shoulders and neck soon start to hurt. Here is my best advice for clear focus and good health. You should stand up every hour and stretch your arms and back for two minutes. Good posture helps a lot, so you shouldn\u2019t sit too close to your screen. You also shouldn\u2019t forget to drink water when you are busy. The good news is that you don\u2019t have to buy an expensive club membership to stay active. A quick walk outside after lunch does not cost anything, and your body does not have to work hard to feel great.\u201D',
      audio: '/audio/day6/priya.mp3',
    },
    {
      heading: 'Tomasz Kowalski, 38, cycling coach, Phoenix',
      text: '\u201CRiding a bike to work is fun and healthy, yet safety always comes first. Before you ride in city traffic, you have to check both brakes and put on a bright helmet. At every corner, everyone on a bike must stop at red lights and stay in the bike lane. You mustn\u2019t wear headphones in heavy traffic, because you have to hear cars and buses around you. Still, beginners don\u2019t have to buy expensive equipment right away. You can borrow a simple bike first. You should also warm up your legs and practice on quiet park paths before riding on busy roads.\u201D',
      audio: '/audio/day6/tomasz.mp3',
    },
  ],

  helpfulWords: [
    { word: 'posture', meaning: 'the way you hold your back and shoulders when sitting or standing' },
    { word: 'neck', meaning: 'the part of your body between your head and your shoulders' },
    { word: 'lane', meaning: 'a marked strip on a road or path made for bikes or cars' },
    { word: 'brake', meaning: 'the part of a bicycle that makes it slow down or stop' },
  ],

  trueFalse: [
    { statement: 'Priya says you have to buy an expensive club membership to stay active.', answer: false, why: '\u201CYou don\u2019t have to buy an expensive club membership to stay active.\u201D' },
    { statement: 'Priya recommends standing up every hour to stretch your arms and back.', answer: true, why: '\u201CYou should stand up every hour and stretch your arms and back for two minutes.\u201D' },
    { statement: 'Tomasz says you have to check both brakes and wear a bright helmet before city riding.', answer: true, why: '\u201CBefore you ride in city traffic, you have to check both brakes and put on a bright helmet.\u201D' },
    { statement: 'Tomasz thinks wearing headphones in heavy city traffic is a safe habit.', answer: false, why: '\u201CYou mustn\u2019t wear headphones in heavy traffic, because you have to hear cars and buses around you.\u201D' },
    { statement: 'Beginners can borrow a simple bike instead of buying expensive equipment right away.', answer: true, why: '\u201CStill, beginners don\u2019t have to buy expensive equipment right away. You can borrow a simple bike first.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Priya recommend a quick walk outside after lunch?',
      options: [
        'It costs nothing, and your body does not have to work hard to feel great.',
        'Every office worker must walk five miles at lunch by law.',
        'Walking replaces the need to drink water during the day.',
      ],
      answer: 0,
      why: '\u201CA quick walk outside after lunch does not cost anything, and your body does not have to work hard to feel great.\u201D',
    },
    {
      question: 'Why does Tomasz say you mustn’t wear headphones in heavy traffic?',
      options: [
        'Because helmets do not fit over headphones.',
        'Because you have to hear cars and buses around you.',
        'Because headphones are only for quiet park paths.',
      ],
      answer: 1,
      why: '\u201CYou mustn\u2019t wear headphones in heavy traffic, because you have to hear cars and buses around you.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Modals of Advice & Obligation',
    subtitle: 'Use should / shouldn’t to give friendly advice, have to / must for real rules, don’t have to when something is optional, and mustn’t when something is not allowed.',
    visual: {
      kind: 'modal_scale',
      rows: [
        {
          tag: 'Rule A · Advice',
          forms: 'should / shouldn’t + base verb',
          meaning: 'Good idea / not a good idea',
          example: 'You should stretch every hour.',
          tone: 'blue',
        },
        {
          tag: 'Rule B · Required',
          forms: 'have to / has to / must + base',
          meaning: 'Necessary — safety or rule',
          example: 'Everyone must stop at red lights.',
          tone: 'green',
        },
        {
          tag: 'Rule B · Optional',
          forms: 'don’t / doesn’t have to + base',
          meaning: 'Not necessary — your choice',
          example: 'You don’t have to buy new gear.',
          tone: 'teal',
        },
        {
          tag: 'Rule B · Forbidden',
          forms: 'mustn’t + base verb',
          meaning: 'Not allowed — stop / danger',
          example: 'You mustn’t wear headphones.',
          tone: 'red',
        },
      ],
    },
    rules: {
      A: {
        title: 'Advice & recommendations (should / shouldn’t + base verb)',
        formula: 'I / you / he / she / we / they + should / shouldn’t + base verb',
        examples: [
          'You should stand up every hour and stretch your arms and back.',
          'You shouldn’t sit too close to your screen. (NOT: shouldn’t to sit)',
          'What should I do if my neck hurts?',
        ],
        wrongHint: 'Rule A: use should / shouldn’t + base verb (never "should to" and never "doesn’t should").',
        noticeWrongHint: 'Look again: this is friendly advice (should / shouldn’t), not a strict rule.',
      },
      B: {
        title: 'Rules, necessity & choice (have to / don’t have to / must / mustn’t)',
        formula: 'have to / has to / must (required)  ·  don’t / doesn’t have to (optional)  ·  mustn’t (not allowed)',
        examples: [
          'Before you ride, you have to check both brakes and put on a helmet.',
          'You don’t have to buy expensive equipment right away. (= optional!)',
          'You mustn’t wear headphones in heavy traffic. (= NOT allowed!)',
        ],
        wrongHint: 'Rule B: use have to / has to / must for real rules, don’t / doesn’t have to for optional things, and mustn’t (no "to") when something is forbidden.',
        noticeWrongHint: 'Look again: this expresses a real safety rule, obligation, or prohibition (have to / must / mustn’t).',
      },
    },
    notes: [
      {
        lead: 'Never put "to" after should or must:',
        body: 'Say "You should stretch" and "Everyone must stop" — never "should to stretch" or "must to stop". Only have to / has to takes "to".',
      },
      {
        lead: 'Big meaning difference: don’t have to ≠ mustn’t:',
        body: '"You don’t have to buy a membership" means it is optional (it’s your choice). "You mustn’t wear headphones in traffic" means it is forbidden because it is unsafe. (In everyday American speech, people also say "must not" or "can’t" for strict rules.)',
      },
    ],
    highlightButton: 'Highlight advice & rule modals in the text',
    highlightRegex:
      /\b(should try|have to do|should stand up|shouldn[’']t sit|shouldn[’']t forget|don[’']t have to buy|does not have to work|have to check|must stop|mustn[’']t wear|have to hear|should also warm up)\b/g,
    noticePrompt: 'Is each sentence from the text rule A (Advice: should / shouldn’t) or rule B (Rule / Obligation: have to / must / mustn’t)?',
    notice: [
      { sentence: 'You should stand up every hour and stretch your arms and back for two minutes.', rule: 'A' },
      { sentence: 'Before you ride in city traffic, you have to check both brakes and put on a bright helmet.', rule: 'B' },
      { sentence: 'You also shouldn’t forget to drink water when you are busy.', rule: 'A' },
      { sentence: 'You mustn’t wear headphones in heavy traffic, because you have to hear cars and buses around you.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['You should to stretch your back every hour.', 'You should stretch your back every hour.'], answer: 1, rule: 'A' },
      { options: ['Beginners don’t have to buy expensive equipment right away.', 'Beginners mustn’t buy expensive equipment right away.'], answer: 0, rule: 'B' },
      { options: ['Every bike rider has to wear a bright helmet in traffic.', 'Every bike rider have to wear a bright helmet in traffic.'], answer: 0, rule: 'B' },
      { options: ['You mustn’t wear headphones in heavy traffic because it is unsafe.', 'You don’t have to wear headphones in heavy traffic because it is unsafe.'], answer: 0, rule: 'B' },
      { options: ['She shouldn’t sit too close to her computer screen.', 'She doesn’t should sit too close to her computer screen.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the mistake in each sentence',
    rewriteHint: 'Each sentence has one common modal mistake (extra "to", wrong negative, or has/have to). Rewrite the full sentence correctly.',
    rewrite: [
      { sentence: 'You should to drink more water during work.', word: 'fix', answers: ['You should drink more water during work.'], rule: 'A' },
      { sentence: 'He have to check both brakes before riding.', word: 'fix', answers: ['He has to check both brakes before riding.'], rule: 'B' },
      { sentence: 'Everyone must to stop at red lights.', word: 'fix', answers: ['Everyone must stop at red lights.'], rule: 'B' },
      { sentence: 'She doesn’t should sit at her desk for eight straight hours.', word: 'fix', answers: ["She shouldn't sit at her desk for eight straight hours.", 'She should not sit at her desk for eight straight hours.'], rule: 'A' },
      { sentence: 'Priya doesn’t has to join an expensive club.', word: 'fix', answers: ["Priya doesn't have to join an expensive club.", 'Priya does not have to join an expensive club.'], rule: 'B' },
      { sentence: 'You shouldn’t to forget your helmet.', word: 'fix', answers: ["You shouldn't forget your helmet.", 'You should not forget your helmet.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right modal and verb',
    verbFormHint: 'Use should / shouldn’t for advice, have to / has to for rules, don’t / doesn’t have to for optional things, and mustn’t for forbidden actions.',
    verbForm: [
      { before: 'You', hint: 'should / stretch', after: 'your arms and back after an hour at a desk.', answers: ['should stretch'], rule: 'A' },
      { before: 'Every bike rider', hint: 'have to / wear', after: 'a bright helmet in busy city traffic.', answers: ['has to wear'], rule: 'B' },
      { before: 'Beginners', hint: 'not have to / buy', after: 'expensive equipment right away—they can borrow a bike.', answers: ["don't have to buy", 'do not have to buy'], rule: 'B' },
      { before: 'You', hint: 'mustn’t / wear', after: 'headphones in heavy traffic because you need to hear cars.', answers: ["mustn't wear", 'must not wear'], rule: 'B' },
      { before: 'People', hint: 'shouldn’t / sit', after: 'too close to a computer screen.', answers: ["shouldn't sit", 'should not sit'], rule: 'A' },
      { before: 'Priya’s patient', hint: 'not have to / join', after: 'an expensive club to stay active.', answers: ["doesn't have to join", 'does not have to join'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the advice & rule questions',
    questionsHint: 'Use should + subject + base verb for advice questions, or Do / Does + subject + have to + base verb for rule questions.',
    questionsWrongHint: 'Check the pattern: advice uses "should + subject + base verb" (Rule A); obligation uses "Do / Does + subject + have to + base verb" (Rule B).',
    questions: [
      { before: 'What', hint: 'I / should / do', after: 'if my neck hurts after working on a laptop?', answers: ['should I do'], answerLine: 'You should stand up every hour and stretch.' },
      { before: '', hint: 'beginners / have to / buy', after: 'expensive equipment on day one?', answers: ['Do beginners have to buy'], answerLine: 'No, they don’t have to buy anything right away.' },
      { before: 'Why', hint: 'we / should / warm up', after: 'before riding a bike?', answers: ['should we warm up'], answerLine: 'So your legs and muscles are ready.' },
      { before: '', hint: 'she / have to / check', after: 'both brakes before every city ride?', answers: ['Does she have to check'], answerLine: 'Yes, safety always comes first.' },
      { before: 'Where', hint: 'a beginner / should / practice', after: 'at first?', answers: ['should a beginner practice', 'should a beginner practise'], answerLine: 'On quiet park paths before busy roads.' },
    ],
    wordBank: ['advice', 'stretch', 'focus', 'membership', 'safety', 'helmet'],
    vocabGaps: [
      { before: 'Before you ride into city traffic, always put on a bright', after: 'to protect your head.', answers: ['helmet'] },
      { before: 'Stand up for two minutes every hour to', after: 'your shoulders and back.', answers: ['stretch'] },
      { before: 'You don’t need an expensive club', after: 'when a brisk walk outside is free.', answers: ['membership'] },
      { before: 'Turning off phone alerts helps you keep clear', after: 'on one task.', answers: ['focus'] },
      { before: 'When riding near cars and buses,', after: 'always comes first.', answers: ['safety'] },
      { before: 'Thanks for the helpful', after: '—taking short breaks really eased my neck pain.', answers: ['advice'] },
    ],
    order: [
      { words: ['every hour', 'stand up', 'should', 'You', 'and stretch'], answer: ['You', 'should', 'stand up', 'and stretch', 'every hour'], end: '.', rule: 'A' },
      { words: ['expensive equipment', 'to buy', 'have', 'don’t', 'Beginners'], answer: ['Beginners', 'don’t', 'have', 'to buy', 'expensive equipment'], end: '.', rule: 'B' },
      { words: ['in heavy traffic', 'wear headphones', 'mustn’t', 'You'], answer: ['You', 'mustn’t', 'wear headphones', 'in heavy traffic'], end: '.', rule: 'B' },
      { words: ['a bright helmet', 'Do', 'to wear', 'have', 'riders'], answer: ['Do', 'riders', 'have', 'to wear', 'a bright helmet'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Smart Advice & Everyday Rules',
    topicTitle: 'Healthy Habits, Focus & Everyday Rules',
    goalSummary:
      'Chat for 3–5 short turns sharing healthy advice and real everyday rules using at least 3 modals (including both should / shouldn’t AND have to / don’t have to / must / mustn’t) and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      'Hi! Today let’s talk about healthy habits, focus, and everyday rules. First question: what advice would you give someone who sits in front of a screen all day—what should or shouldn’t they do?',
    openingAudio: '/audio/day6/coach_open.mp3',
    prompt: 'Chat with your AI coach about healthy habits, focus, and everyday rules.',
    intent: 'opinion',
    placeholder: "Type or speak a full sentence, e.g. You should stretch every hour, and you don't have to buy a club membership…",
    grammarRequirement: 'Use at least 3 modals — including both advice (should / shouldn’t) and rules/choice (have to / don’t have to / must / mustn’t).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Advice & rule modals',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'modal expression',
    ideas: [
      'You should stand up and stretch every hour to keep clear focus.',
      'You shouldn’t look at a screen right before bed, and you should drink water.',
      'You don’t have to buy an expensive membership or equipment to stay active.',
      'For safety on a bike, you have to wear a helmet and you mustn’t wear headphones.',
    ],
    example:
      'If you work at a computer screen all day, you should stand up every hour and stretch your arms and back for clear focus. You shouldn’t forget to drink water when work gets busy. You don’t have to buy an expensive club membership to stay active—a walk outside helps a lot. When you ride a bike, you have to wear a bright helmet for safety, and you mustn’t wear headphones in heavy traffic.',
  },
};
