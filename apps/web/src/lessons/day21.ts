/**
 * Day 21 — "It's a Great Day, Isn't It?" (American English, B1, about 39 minutes).
 * Week 3, Day 7 (Week 3 Finale before Week 3 Checkpoint Quiz). 100% original text
 * (~245 running words, B1 Preliminary length), American spelling, international names
 * only (Chloe Bennett, Yusuf Demir), zero vocabulary or grammar overlap with Days 1–20.
 */
import type { LessonDefinition } from './types';

export const DAY21: LessonDefinition = {
  id: 'day-21',
  day: 21,
  title: 'It’s a Great Day, Isn’t It?',
  cardSubtitle: 'Warm small talk & shared tastes · Question Tags (isn’t it? / don’t you?) & Natural Agreement (So do I / Neither do I)',
  grammarTopic: 'Question Tags & Natural Agreement: isn’t it / don’t you / aren’t I & So do I / Neither do I',
  vocabLead: 'Warm B1 words for starting natural conversations, sharing opinions, making a friendly impression, and finding things in common. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'friendly', meaning: 'warm, kind, and easy to talk to when greeting people', example: 'Starting a friendly chat at the conservatory makes visitors relax right away.', audio: '/audio/day21/v0.mp3' },
    { word: 'agree', meaning: 'to share the same view, feeling, or preference as someone else', example: 'Guests naturally agree with each other using short phrases like "So do I!"', audio: '/audio/day21/v1.mp3' },
    { word: 'conversation', meaning: 'a natural back-and-forth talk between two or more people', example: 'A light question tag keeps an everyday conversation flowing smoothly.', audio: '/audio/day21/v2.mp3' },
    { word: 'impression', meaning: 'a quick feeling or thought you form when you meet someone or visit a place', example: 'A warm smile and polite tag create a great first impression.', audio: '/audio/day21/v3.mp3' },
    { word: 'charming', meaning: 'delightfully pleasant, warm, and full of character', example: 'The orchid room smells charming today, doesn’t it?', audio: '/audio/day21/v4.mp3' },
    { word: 'awkward', meaning: 'slightly uncomfortable or unsure in a social moment', example: 'Simple icebreakers help a new chat feel relaxed instead of awkward.', audio: '/audio/day21/v5.mp3' },
    { word: 'enthusiastic', meaning: 'showing bright excitement and genuine interest in something', example: 'Enthusiastic travelers gather on the balcony long before the band starts.', audio: '/audio/day21/v6.mp3' },
    { word: 'opinion', meaning: 'your personal view or judgment about a topic, place, or show', example: 'Using a question tag invites the other person to share their opinion.', audio: '/audio/day21/v7.mp3' },
    { word: 'common', meaning: 'shared by two or more people, or familiar in everyday life', example: 'Half the time, strangers discover hobbies they have in common.', audio: '/audio/day21/v8.mp3' },
    { word: 'connect', meaning: 'to build an easy, friendly bond with another person', example: 'Even one warm question helps neighbors connect in seconds.', audio: '/audio/day21/v9.mp3' },
  ],

  match: ['friendly', 'impression', 'charming', 'awkward', 'enthusiastic', 'connect'],
  matchMeaningOrder: ['awkward', 'connect', 'friendly', 'enthusiastic', 'impression', 'charming'],

  text: [
    {
      heading: null,
      text: 'Great small talk feels like an easy game of catch. In American English, short question tags like "isn’t it?" invite the other person in, while quick responses like "So do I!" and "Neither have I!" show you share something in common.',
      audio: '/audio/day21/intro.mp3',
    },
    {
      heading: 'Chloe Bennett, 29, botanical garden host, Seattle',
      text: '\u201CWorking at a botanical conservatory in Seattle means starting dozens of friendly conversations every morning. A light question tag is my favorite icebreaker because it makes a warm first impression and never feels awkward. When visitors admire the glass roof, I often smile and say, \u2018The orchid room smells charming today, doesn\u2019t it?\u2019 Guests immediately share their opinion, and half the time we discover things in common! Yesterday a couple said, \u2018We love peaceful morning walks here.\u2019 I laughed and replied, \u2018So do I!\u2019 Then they added, \u2018We don\u2019t enjoy noisy malls on weekends.\u2019 \u2018Neither do I!\u2019 I answered. Even a simple tag like \u2018You\u2019ve visited our rose garden before, haven\u2019t you?\u2019 helps strangers connect in seconds.\u201D',
      audio: '/audio/day21/chloe.mp3',
    },
    {
      heading: 'Yusuf Demir, 36, jazz club host, New Orleans',
      text: '\u201CIn New Orleans, music brings enthusiastic travelers together before the first trumpet note even plays. On our wooden balcony before shows, guests naturally agree with each other using short echoes. Last Friday, one visitor said, \u2018I\u2019m so excited for live jazz tonight,\u2019 and the woman beside him beamed, \u2018So am I!\u2019 When she mentioned, \u2018I\u2019ve never heard a brass band up close before,\u2019 he replied, \u2018Neither have I! This street feels magical, doesn\u2019t it?\u2019 People relax right away when a chat flows easily. Even when I greet regulars at the door, I\u2019ll joke, \u2018I\u2019m right on time with the playlist tonight, aren\u2019t I? Let\u2019s enjoy the music, shall we?\u2019\u201D',
      audio: '/audio/day21/yusuf.mp3',
    },
  ],

  helpfulWords: [
    { word: 'botanical', meaning: 'relating to gardens where diverse plants and flowers are grown for visitors' },
    { word: 'trumpet', meaning: 'a bright brass musical instrument often heard in jazz bands' },
    { word: 'balcony', meaning: 'a small raised outdoor platform on the upper side of a building' },
    { word: 'icebreaker', meaning: 'a light, friendly remark that makes starting a chat feel effortless' },
  ],

  trueFalse: [
    { statement: 'Chloe believes a light question tag makes a warm first impression without feeling awkward.', answer: true, why: '\u201CA light question tag is my favorite icebreaker because it makes a warm first impression and never feels awkward.\u201D' },
    { statement: 'Chloe told the couple that she loves spending weekends inside noisy shopping malls.', answer: false, why: '\u201CThen they added, \u2018We don\u2019t enjoy noisy malls on weekends.\u2019 \u2018Neither do I!\u2019 I answered.\u201D' },
    { statement: 'Yusuf works as a jazz club host in New Orleans where guests gather on a wooden balcony before shows.', answer: true, why: '\u201CYusuf Demir, 36, jazz club host, New Orleans... On our wooden balcony before shows, guests naturally agree with each other using short echoes.\u201D' },
    { statement: 'Both visitors on Yusuf’s balcony had heard a live brass band up close many times before.', answer: false, why: '\u201CWhen she mentioned, \u2018I\u2019ve never heard a brass band up close before,\u2019 he replied, \u2018Neither have I!\u2019\u201D' },
    { statement: 'Yusuf jokes with regulars using the special tags "aren’t I?" and "shall we?".', answer: true, why: '\u201C...I\u2019ll joke, \u2018I\u2019m right on time with the playlist tonight, aren\u2019t I? Let\u2019s enjoy the music, shall we?\u2019\u201D' },
  ],

  choice: [
    {
      question: 'How did Chloe respond when the couple said, "We love peaceful morning walks here"?',
      options: [
        'She replied, "Neither do I!"',
        'She replied, "So do I!"',
        'She replied, "So am I!"',
      ],
      answer: 1,
      why: '\u201CYesterday a couple said, \u2018We love peaceful morning walks here.\u2019 I laughed and replied, \u2018So do I!\u2019\u201D',
    },
    {
      question: 'How did the woman on Yusuf’s balcony agree with "I’m so excited for live jazz tonight"?',
      options: [
        'She beamed, "So am I!"',
        'She said, "So do I!"',
        'She answered, "Neither am I!"',
      ],
      answer: 0,
      why: '\u201CLast Friday, one visitor said, \u2018I\u2019m so excited for live jazz tonight,\u2019 and the woman beside him beamed, \u2018So am I!\u2019\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Question Tags & Natural Agreement (So / Neither + Auxiliary + I)',
    subtitle: 'Flip positive ↔ negative in question tags and match the verb’s auxiliary—and use "So + aux + I" (positive) or "Neither + aux + I" (negative) to agree naturally!',
    visual: {
      kind: 'question_tags',
      posTagExample: 'The room smells charming, doesn’t it?',
      negTagExample: 'You aren’t leaving early, are you?',
      specialTags: 'I’m on time, aren’t I?  ·  Let’s listen, shall we?',
      soExample: '“I love live jazz.” → “So do I!” · “I’m excited.” → “So am I!”',
      neitherExample: '“I don’t.” → “Neither do I!” · “I haven’t.” → “Neither have I!”',
      watchOut: [
        { bad: 'You enjoy live jazz, isn’t it?', good: 'You enjoy live jazz, don’t you?' },
        { bad: 'I’m right on time, amn’t I?', good: 'I’m right on time, aren’t I?' },
        { bad: '“I don’t like loud malls.” — Neither don’t I!', good: '“I don’t like loud malls.” — Neither do I!' },
        { bad: '“I’m excited tonight!” — So do I!', good: '“I’m excited tonight!” — So am I!' },
      ],
    },
    rules: {
      A: {
        title: 'Question Tags — Flip Positive ↔ Negative & Match the Auxiliary',
        formula: '+ statement, − tag (isn’t it? / don’t you? / haven’t you?)   ·   − statement, + tag (are you? / did she?)',
        examples: [
          'The orchid room smells charming today, doesn’t it? (Present Simple → doesn’t)',
          'You’ve visited our rose garden before, haven’t you? (Present Perfect → haven’t)',
          'I’m right on time tonight, aren’t I?  ·  Let’s enjoy the music, shall we?',
        ],
        wrongHint: 'Rule A: flip positive ↔ negative, match the exact auxiliary (be / do / did / have / can), and use "aren’t I?" for "I’m…" and "shall we?" for "Let’s…".',
        noticeWrongHint: 'Look again: short end-of-sentence tags ("doesn’t it?", "haven’t you?", "aren’t I?", "shall we?") follow Rule A.',
      },
      B: {
        title: 'Natural Agreement — So + Auxiliary + I (+) vs. Neither + Auxiliary + I (−)',
        formula: 'Agree with + statement: So + aux + I (So do I / So am I / So have I)   ·   Agree with − statement: Neither + aux + I (NO "not"!)',
        examples: [
          '“We love peaceful morning walks.” — “So do I!” (positive verb → So do I)',
          '“I’m so excited for live jazz tonight.” — “So am I!” (positive be → So am I)',
          '“I’ve never heard a brass band up close.” — “Neither have I!” (negative meaning → Neither have I)',
        ],
        wrongHint: 'Rule B: match the speaker’s exact auxiliary (am / do / did / have / can) and NEVER add "not" after "Neither" ("Neither do I", NOT "Neither don’t I").',
        noticeWrongHint: 'Look again: short agreement replies ("So do I!", "So am I!", "Neither do I!", "Neither have I!") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never use "isn’t it?" for every verb!',
        body: 'Only use "isn’t it?" when the statement has "is" ("It’s charming, isn’t it?"). With regular verbs, borrow "do / does / did": "You like jazz, don’t you?" · "She called yesterday, didn’t she?"',
      },
      {
        lead: '"never" makes a sentence negative!',
        body: 'Because "never" is already negative, agree with "Neither": "I’ve never visited Seattle." → "Neither have I!" And pair it with a positive tag: "She never misses jazz night, does she?"',
      },
    ],
    highlightButton: 'Highlight question tags & agreement in the text',
    highlightRegex:
      /\b(isn[’']t it|doesn[’']t it|haven[’']t you|aren[’']t I|shall we|So do I|Neither do I|So am I|Neither have I)\b/g,
    noticePrompt: 'Is each sentence demonstrating Rule A (Question Tag) or Rule B (Natural Agreement with So / Neither)?',
    notice: [
      { sentence: 'The orchid room smells charming today, doesn’t it?', rule: 'A' },
      { sentence: '“We love peaceful morning walks here.” — “So do I!”', rule: 'B' },
      { sentence: 'I’m right on time with the playlist tonight, aren’t I?', rule: 'A' },
      { sentence: '“I’ve never heard a brass band up close.” — “Neither have I!”', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['The orchid room smells charming, isn’t it?', 'The orchid room smells charming, doesn’t it?'], answer: 1, rule: 'A' },
      { options: ['“I don’t enjoy noisy malls.” — “Neither do I!”', '“I don’t enjoy noisy malls.” — “Neither don’t I!”'], answer: 0, rule: 'B' },
      { options: ['I’m right on time tonight, amn’t I?', 'I’m right on time tonight, aren’t I?'], answer: 1, rule: 'A' },
      { options: ['“I’m excited for live jazz!” — “So am I!”', '“I’m excited for live jazz!” — “So do I!”'], answer: 0, rule: 'B' },
      { options: ['You’ve visited the rose garden before, haven’t you?', 'You’ve visited the rose garden before, didn’t you?'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the question tag or agreement mistake in each line',
    rewriteHint: 'Match the exact auxiliary (be / do / did / have), use "aren’t I?" for "I’m…", and never add "not" after "Neither". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'You love peaceful morning walks, isn’t it?', word: 'fix', answers: ["You love peaceful morning walks, don't you?", 'You love peaceful morning walks, do you not?'], rule: 'A' },
      { sentence: 'I’m early for the trumpet show, amn’t I?', word: 'fix', answers: ["I'm early for the trumpet show, aren't I?", "I am early for the trumpet show, aren't I?"], rule: 'A' },
      { sentence: 'She visited the botanical garden yesterday, doesn’t she?', word: 'fix', answers: ["She visited the botanical garden yesterday, didn't she?"], rule: 'A' },
      { sentence: 'We don’t enjoy crowded rooms. — Neither don’t I!', word: 'fix', answers: ["We don't enjoy crowded rooms. — Neither do I!", "We don't enjoy crowded rooms. Neither do I!", "We do not enjoy crowded rooms. Neither do I!"], rule: 'B' },
      { sentence: 'I’m enthusiastic about tonight’s show. — So do I!', word: 'fix', answers: ["I'm enthusiastic about tonight's show. — So am I!", "I'm enthusiastic about tonight's show. So am I!", "I am enthusiastic about tonight's show. So am I!"], rule: 'B' },
      { sentence: 'I’ve never heard a brass band live. — So have I!', word: 'fix', answers: ["I've never heard a brass band live. — Neither have I!", "I've never heard a brass band live. Neither have I!", 'I have never heard a brass band live. Neither have I!'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each question tag or short agreement',
    verbFormHint: 'Flip + / − for tags, and match the auxiliary for "So / Neither + aux + I".',
    verbForm: [
      { before: 'This street feels magical at night,', hint: 'tag', after: '?', answers: ["doesn't it"], rule: 'A' },
      { before: 'You haven’t missed the opening song,', hint: 'tag', after: '?', answers: ['have you'], rule: 'A' },
      { before: 'Let’s sit out on the wooden balcony,', hint: 'special tag', after: '?', answers: ['shall we'], rule: 'A' },
      { before: '“I love charming neighborhood cafés.” — “', hint: 'agree · +', after: '!”', answers: ['So do I'], rule: 'B' },
      { before: '“I’m not feeling awkward anymore.” — “', hint: 'agree · −', after: '!”', answers: ['Neither am I'], rule: 'B' },
      { before: '“I’ve never visited Seattle in spring.” — “', hint: 'agree · −', after: '!”', answers: ['Neither have I'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the friendly small-talk exchanges',
    questionsHint: 'Add the matching question tag or natural agreement reply ("So / Neither + aux + I").',
    questionsWrongHint: 'Check whether the first verb is be, do/does/did, have/has, or can — and whether the statement is positive or negative.',
    questions: [
      { before: 'The conservatory is charming today,', hint: 'tag · is', after: '?', answers: ["isn't it"], answerLine: 'Yes, it really is!' },
      { before: 'You’ve met Chloe at the front desk before,', hint: 'tag · have', after: '?', answers: ["haven't you"], answerLine: 'Yes, she gave us a warm welcome!' },
      { before: 'I’m on the guest list for tonight’s jazz set,', hint: 'special tag', after: '?', answers: ["aren't I"], answerLine: 'Right here—welcome inside!' },
      { before: '“We really enjoyed the trumpet solo!” — “', hint: 'agree · past', after: '!”', answers: ['So did I', 'So did we'], answerLine: 'So did I! That musician was amazing.' },
      { before: '“I can’t believe how friendly everyone is here!” — “', hint: 'agree · can’t', after: '!”', answers: ['Neither can I'], answerLine: 'Neither can I—it makes connecting effortless.' },
    ],
    wordBank: ['friendly', 'impression', 'charming', 'awkward', 'enthusiastic', 'connect'],
    vocabGaps: [
      { before: 'Chloe starts dozens of warm,', after: 'conversations with garden visitors every morning.', answers: ['friendly'] },
      { before: 'A sincere smile and a light question tag make a wonderful first', after: '.', answers: ['impression'] },
      { before: 'Visitors always comment on how', after: 'the glass orchid room looks.', answers: ['charming'] },
      { before: 'Having one easy icebreaker keeps a new chat from feeling', after: '.', answers: ['awkward'] },
      { before: 'Yusuf greets', after: 'music fans waiting on the wooden balcony before shows.', answers: ['enthusiastic'] },
      { before: 'Discovering hobbies in common helps strangers', after: 'in seconds.', answers: ['connect'] },
    ],
    order: [
      { words: ['doesn’t it', 'smells charming,', 'The orchid room'], answer: ['The orchid room', 'smells charming,', 'doesn’t it'], end: '?', rule: 'A' },
      { words: ['haven’t you', 'the rose garden,', 'You’ve visited'], answer: ['You’ve visited', 'the rose garden,', 'haven’t you'], end: '?', rule: 'A' },
      { words: ['shall we', 'enjoy the music,', 'Let’s'], answer: ['Let’s', 'enjoy the music,', 'shall we'], end: '?', rule: 'A' },
      { words: ['have I', 'brass band live —', 'Neither', 'Never heard a'], answer: ['Never heard a', 'brass band live —', 'Neither', 'have I'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Warm Small Talk & Finding Common Ground',
    topicTitle: 'Warm Small Talk & Finding Common Ground',
    goalSummary:
      'Have a lively 3–5 turn friendly chat finding common interests and sharing opinions about places, music, or weekend habits. Use at least 3 Day 21 forms — including BOTH Rule A (Question Tags: isn’t it? / don’t you? / haven’t you? / aren’t I?) AND Rule B (Natural Agreement: So do I / So am I / Neither do I / Neither have I) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice warm, natural American small talk using question tags and quick agreement! First up: I love peaceful parks and live music on weekends, and I don’t enjoy crowded malls. How would you agree with me using "So…" or "Neither…"—and ask me back with a friendly question tag?',
    openingAudio: '/audio/day21/coach_open.mp3',
    prompt: 'Chat with your AI coach using Question Tags (isn’t it?, don’t you?, haven’t you?, aren’t I?) and Natural Agreement (So do I, So am I, Neither do I, Neither have I).',
    intent: 'opinion',
    placeholder: 'Type or speak a friendly reply, e.g. So do I! And neither do I—peaceful parks make a charming impression, don’t they?',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (Question Tags: isn’t it / don’t you / haven’t you) AND Rule B (Natural Agreement: So / Neither + aux + I).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Tags & So/Neither',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'tag or agreement form',
    ideas: [
      'So do I! Peaceful gardens feel much more charming than noisy malls, don’t they?',
      'Neither do I—crowded stores feel awkward, and it is easier to connect in a friendly café, isn’t it?',
      'I’m really enthusiastic about live jazz, and I’ve never heard a street brass band—neither have I, let’s listen soon, shall we?',
      'Sharing an honest opinion helps people find things in common quickly, doesn’t it?',
    ],
    example:
      'So do I! Peaceful neighborhood parks and live music make such a charming impression, don’t they? And neither do I—I never enjoy noisy shopping malls on weekends. When you meet someone enthusiastic about the same hobbies, conversation stops feeling awkward right away, doesn’t it? You’ve visited a botanical garden or local jazz night before, haven’t you? Finding something in common is the easiest way to connect!',
  },
};
