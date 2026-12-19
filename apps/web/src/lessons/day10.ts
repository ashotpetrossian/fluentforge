/**
 * Day 10 — "Settled In, Still Exploring" (American English, A2+ → B1, about 38 minutes).
 * Week 2, Day 3. 100% original text (~245 running words, A2 Key / B1 Preliminary length),
 * American spelling ("cozy", "color/neighbor"), international names only (Grace Chen,
 * Omar Haddad), zero vocabulary or grammar overlap with Days 1–9, and ~99%
 * CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY10: LessonDefinition = {
  id: 'day-10',
  day: 10,
  title: 'Settled In, Still Exploring',
  cardSubtitle: 'Unfinished time & recent updates · Present Perfect with for / since & just / already / yet',
  grammarTopic: 'Present Perfect: for / since & just / already / yet',
  vocabLead: 'Everyday words for settling into a city, welcoming customers, working with colleagues, and celebrating progress. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'settle in', meaning: 'to start feeling comfortable and at home in a new place', example: 'At first, every street felt new, so it took a few months to settle in.', audio: '/audio/day10/v0.mp3' },
    { word: 'familiar', meaning: 'easy to recognize because you have seen or visited it before', example: 'Now the city feels familiar, and Grace knows her way everywhere.', audio: '/audio/day10/v1.mp3' },
    { word: 'cozy', meaning: 'small, warm, and comfortable in a pleasant way', example: 'She has owned her cozy flower shop since April 2023.', audio: '/audio/day10/v2.mp3' },
    { word: 'recently', meaning: 'not long ago; during the past few days or weeks', example: 'We have improved our website recently so people can order online.', audio: '/audio/day10/v3.mp3' },
    { word: 'colleague', meaning: 'a person you work with at the same job', example: 'My colleague and I have just delivered twenty fresh bouquets.', audio: '/audio/day10/v4.mp3' },
    { word: 'customer', meaning: 'a person who buys goods or services from a shop or business', example: 'I have known many of my regular customers for a long time.', audio: '/audio/day10/v5.mp3' },
    { word: 'deliver', meaning: 'to bring packages, food, or goods to a person or place', example: 'They have just delivered fresh flowers to a school event.', audio: '/audio/day10/v6.mp3' },
    { word: 'improve', meaning: 'to make something better or become better at doing something', example: 'Our team has worked hard to improve every guest room.', audio: '/audio/day10/v7.mp3' },
    { word: 'repair', meaning: 'to fix something that is broken or damaged', example: 'A local worker has just repaired the wooden stairs near the garden.', audio: '/audio/day10/v8.mp3' },
    { word: 'celebrate', meaning: 'to do something special and happy for an important event', example: 'Next Sunday, we are going to celebrate our fifth year together.', audio: '/audio/day10/v9.mp3' },
  ],

  match: ['settle in', 'familiar', 'cozy', 'colleague', 'deliver', 'repair'],
  matchMeaningOrder: ['deliver', 'settle in', 'repair', 'familiar', 'colleague', 'cozy'],

  text: [
    {
      heading: null,
      text: 'Moving to a new city or opening a new place takes time. We asked two people how long they have lived in their cities and what they have already finished—or have not done yet.',
      audio: '/audio/day10/intro.mp3',
    },
    {
      heading: 'Grace Chen, 31, flower shop owner, Madison',
      text: '\u201CI have lived in Madison for four years, and I have owned my cozy flower shop since April 2023. At first, every street felt new, so it took a few months to settle in. Now the city feels familiar, and I have known many of my customers for a long time. This week has been very busy! My colleague and I have just delivered twenty fresh bouquets to a school event, and we have already cleaned the front windows. We have also improved our website recently so people can order online. Have we planted the spring flowers in the back courtyard yet? No, we haven\u2019t had time yet, so we plan to do that tomorrow.\u201D',
      audio: '/audio/day10/grace.mp3',
    },
    {
      heading: 'Omar Haddad, 36, small hotel manager, Savannah',
      text: '\u201CI have worked at this quiet old hotel since 2021, and I have loved living in Savannah for five years. Over the last few months, our team has worked hard to improve every guest room. We have already painted the bright front lobby, and a local worker has just repaired the wooden stairs near the garden. Recently, we have welcomed visitors from across the country who come to see the famous city landmarks. Have I visited every old square in Savannah yet? Believe it or not, I haven\u2019t seen all of them yet! Next Sunday, my colleagues and I are going to celebrate our fifth year together with dinner in the courtyard.\u201D',
      audio: '/audio/day10/omar.mp3',
    },
  ],

  helpfulWords: [
    { word: 'bouquet', meaning: 'a bunch of cut flowers arranged neatly together' },
    { word: 'lobby', meaning: 'the main entrance hall inside a hotel or large building' },
    { word: 'courtyard', meaning: 'an open outdoor garden space surrounded by walls or buildings' },
    { word: 'landmark', meaning: 'a famous building or place that is easy to recognize' },
  ],

  trueFalse: [
    { statement: 'Grace has owned her flower shop in Madison since April 2023.', answer: true, why: '\u201CI have lived in Madison for four years, and I have owned my cozy flower shop since April 2023.\u201D' },
    { statement: 'Grace and her colleague have already planted the spring flowers in the back courtyard.', answer: false, why: '\u201CHave we planted the spring flowers in the back courtyard yet? No, we haven\u2019t had time yet…\u201D' },
    { statement: 'Omar has worked at his hotel in Savannah since 2021.', answer: true, why: '\u201CI have worked at this quiet old hotel since 2021…\u201D' },
    { statement: 'Omar’s hotel team has not painted the front lobby yet.', answer: false, why: '\u201CWe have already painted the bright front lobby…\u201D' },
    { statement: 'Even after five years in Savannah, Omar still has not seen every old square in the city.', answer: true, why: '\u201CBelieve it or not, I haven\u2019t seen all of them yet!\u201D' },
  ],

  choice: [
    {
      question: 'What have Grace and her colleague just done this week?',
      options: [
        'They have just planted spring flowers in the courtyard.',
        'They have just delivered twenty fresh bouquets to a school event.',
        'They have just opened a second shop downtown.',
      ],
      answer: 1,
      why: '\u201CMy colleague and I have just delivered twenty fresh bouquets to a school event…\u201D',
    },
    {
      question: 'What has a local worker just finished at Omar’s hotel?',
      options: [
        'Repairing the wooden stairs near the garden.',
        'Painting every city landmark.',
        'Preparing Sunday dinner for the guests.',
      ],
      answer: 0,
      why: '\u201C…and a local worker has just repaired the wooden stairs near the garden.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Present Perfect with for / since & just / already / yet',
    subtitle: 'Use Present Perfect (have / has + V3) for situations that started in the past and are still true now (for / since), and for recent updates or checklists (just / already / yet).',
    visual: {
      kind: 'present_perfect_time',
      forItems: ['for four years', 'for a long time', 'for five years'],
      sinceItems: ['since 2021', 'since April 2023', 'since Monday'],
      statusRows: [
        {
          tag: 'just',
          placement: 'have/has + just + V3',
          example: 'We have just delivered twenty fresh bouquets.',
          tone: 'blue',
        },
        {
          tag: 'already',
          placement: 'have/has + already + V3',
          example: 'We have already painted the bright front lobby.',
          tone: 'green',
        },
        {
          tag: 'yet',
          placement: 'end of negatives & ?',
          example: 'Have you visited yet? I haven’t seen all of them yet.',
          tone: 'amber',
        },
      ],
    },
    rules: {
      A: {
        title: 'How long? — for (length of time) vs. since (starting point)',
        formula: 'have / has + V3 + for (4 years / a long time) OR since (2021 / April)',
        examples: [
          'I have lived in Madison for four years. (length of time)',
          'I have worked at this hotel since 2021. (starting point)',
          'I have known many of my customers for a long time.',
        ],
        wrongHint: 'Rule A: use Present Perfect (have/has + V3) with "for" + a length of time (for 4 years) and "since" + a starting point (since 2021).',
        noticeWrongHint: 'Look again: for / since answers "How long?" for something still true now (Rule A).',
      },
      B: {
        title: 'Recent updates & checklists — just, already & yet',
        formula: 'have / has + just / already + V3  |  haven’t / Have you … + yet?',
        examples: [
          'My colleague and I have just delivered twenty bouquets. (moments ago)',
          'We have already painted the front lobby. (done sooner than expected)',
          'We haven’t had time yet. / Have I visited every square yet? (at the end!)',
        ],
        wrongHint: 'Rule B: put "just" and "already" between have/has and V3; put "yet" at the END of negative sentences and questions.',
        noticeWrongHint: 'Look again: just / already / yet gives a recent update or checklist status (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Never use Present Simple with "for / since" for ongoing duration:',
        body: 'Say "I have lived here since 2021" (NOT "I live here since 2021") because the action started in the past and continues into now.',
      },
      {
        lead: 'Watch "already" vs. "yet" in negatives:',
        body: 'Use "already" in positive sentences ("We have already cleaned the windows") and "yet" at the end of negatives and questions ("We haven’t planted them yet.").',
      },
    ],
    highlightButton: 'Highlight for / since & just / already / yet in the text',
    highlightRegex:
      /\b(have lived in Madison for four years|have owned my cozy flower shop since April 2023|have known many of my customers for a long time|have just delivered|have already cleaned|Have we planted the spring flowers in the back courtyard yet|haven’t had time yet|have worked at this quiet old hotel since 2021|have loved living in Savannah for five years|have already painted|has just repaired|Have I visited every old square in Savannah yet|haven’t seen all of them yet|have already finished|have not done yet)\b/g,
    noticePrompt: 'Does each sentence show Rule A (how long — for / since) or Rule B (recent update — just / already / yet)?',
    notice: [
      { sentence: 'I have lived in Madison for four years.', rule: 'A' },
      { sentence: 'We have already painted the bright front lobby.', rule: 'B' },
      { sentence: 'Omar has worked at the hotel since 2021.', rule: 'A' },
      { sentence: 'Have we planted the spring flowers in the courtyard yet?', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['I have lived in Madison since four years.', 'I have lived in Madison for four years.'], answer: 1, rule: 'A' },
      { options: ['Omar has worked at this hotel since 2021.', 'Omar works at this hotel since 2021.'], answer: 0, rule: 'A' },
      { options: ['We haven’t planted the spring flowers yet.', 'We haven’t already planted the spring flowers.'], answer: 0, rule: 'B' },
      { options: ['Have you yet visited the old square?', 'Have you visited the old square yet?'], answer: 1, rule: 'B' },
      { options: ['A local worker has just repaired the wooden stairs.', 'A local worker has repaired just the wooden stairs.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Present Perfect mistake in each sentence',
    rewriteHint: 'Fix "for / since", change Present Simple to Present Perfect, or move "just / already / yet" to its natural spot. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Grace has lived in Madison since four years.', word: 'fix', answers: ['Grace has lived in Madison for four years.'], rule: 'A' },
      { sentence: 'Omar has worked at the hotel for 2021.', word: 'fix', answers: ['Omar has worked at the hotel since 2021.'], rule: 'A' },
      { sentence: 'I know many of my customers for a long time.', word: 'fix', answers: ['I have known many of my customers for a long time.', "I've known many of my customers for a long time."], rule: 'A' },
      { sentence: 'We haven’t already planted the spring flowers.', word: 'fix', answers: ["We haven't planted the spring flowers yet.", 'We have not planted the spring flowers yet.'], rule: 'B' },
      { sentence: 'Have you yet seen the famous city landmarks?', word: 'fix', answers: ['Have you seen the famous city landmarks yet?'], rule: 'B' },
      { sentence: 'Grace owns her cozy flower shop since April 2023.', word: 'fix', answers: ['Grace has owned her cozy flower shop since April 2023.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right Present Perfect form or time word',
    verbFormHint: 'Use have/has + V3, for / since (Rule A), or just / already / yet (Rule B).',
    verbForm: [
      { before: 'Grace', hint: 'live', after: 'in Madison for four years.', answers: ['has lived'], rule: 'A' },
      { before: 'Omar has worked at the quiet old hotel', hint: 'for / since', after: '2021.', answers: ['since'], rule: 'A' },
      { before: 'My colleague and I', hint: 'just / deliver', after: 'twenty fresh bouquets.', answers: ['have just delivered', "'ve just delivered"], rule: 'B' },
      { before: 'I have known many of my customers', hint: 'for / since', after: 'a long time.', answers: ['for'], rule: 'A' },
      { before: 'Our team', hint: 'already / paint', after: 'the bright front lobby.', answers: ['has already painted'], rule: 'B' },
      { before: 'Omar still hasn’t seen every old square in Savannah', hint: 'already / yet', after: '.', answers: ['yet'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the Present Perfect questions',
    questionsHint: 'Use "How long have/has + subject + V3" (Rule A) or "Have/Has + subject + V3 … yet?" (Rule B).',
    questionsWrongHint: 'Start duration questions with "How long have/has + subject + V3", and put "yet" at the end of checklist questions.',
    questions: [
      { before: 'How long', hint: 'Grace / live', after: 'in Madison?', answers: ['has Grace lived'], answerLine: 'She has lived there for four years.' },
      { before: 'How long', hint: 'Omar / work', after: 'at the hotel in Savannah?', answers: ['has Omar worked'], answerLine: 'He has worked there since 2021.' },
      { before: '', hint: 'Grace / clean', after: 'the front windows already?', answers: ['Has Grace cleaned'], answerLine: 'Yes, she and her colleague have already cleaned them.' },
      { before: 'Have they planted the spring flowers in the courtyard', hint: 'yet / already', after: '?', answers: ['yet'], answerLine: 'No, they haven’t had time yet.' },
      { before: 'How long', hint: 'you / know', after: 'your closest colleague?', answers: ['have you known'], answerLine: 'I have known her for almost three years.' },
    ],
    wordBank: ['settle in', 'cozy', 'colleague', 'deliver', 'repair', 'celebrate'],
    vocabGaps: [
      { before: 'After moving to a new city, it takes a few months to', after: 'and feel at home.', answers: ['settle in'] },
      { before: 'Grace owns a warm,', after: 'flower shop on a friendly street.', answers: ['cozy'] },
      { before: 'She and her', after: 'worked together all morning on the school order.', answers: ['colleague'] },
      { before: 'They drove across town to', after: 'twenty fresh bouquets on time.', answers: ['deliver'] },
      { before: 'A local worker came by to', after: 'the wooden stairs near the garden.', answers: ['repair'] },
      { before: 'Next Sunday, Omar’s team will', after: 'five great years at the hotel.', answers: ['celebrate'] },
    ],
    order: [
      { words: ['for four years', 'have lived', 'I', 'in Madison'], answer: ['I', 'have lived', 'in Madison', 'for four years'], end: '.', rule: 'A' },
      { words: ['the front lobby', 'already', 'We', 'have', 'painted'], answer: ['We', 'have', 'already', 'painted', 'the front lobby'], end: '.', rule: 'B' },
      { words: ['since 2021', 'has worked', 'Omar', 'at this hotel'], answer: ['Omar', 'has worked', 'at this hotel', 'since 2021'], end: '.', rule: 'A' },
      { words: ['visited', 'every square', 'Have', 'yet', 'you'], answer: ['Have', 'you', 'visited', 'every square', 'yet'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your City, Your Work & Recent Progress',
    topicTitle: 'Your City, Your Work & Recent Progress',
    goalSummary:
      'Chat for 3–5 short turns about how long you have lived in your city or worked on a project, plus what you have just/already done or haven’t done yet. Use at least 3 Present Perfect verbs (have / has + V3), both a duration phrase (for / since) and an update word (just / already / yet), and 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about where you live and what you have been working on recently. First question: how long have you lived in your current city or home—and does it feel familiar and cozy yet?',
    openingAudio: '/audio/day10/coach_open.mp3',
    prompt: 'Chat with your AI coach about how long you have lived or worked somewhere and what you have already done or haven’t done yet.',
    intent: 'experience',
    placeholder: 'Type or speak a full sentence, e.g. I have lived in my city for four years, and I have already found a cozy café…',
    grammarRequirement: 'Use at least 3 Present Perfect forms (have / has + V3) plus BOTH a duration marker (for / since) and an update word (just / already / yet).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Present Perfect (for/since/yet)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Present Perfect form',
    ideas: [
      'I have lived in my city for three years, so the streets feel completely familiar now.',
      'I have worked with my colleagues since 2022, and we have just improved our main project.',
      'We have already repaired our kitchen table, and we plan to celebrate this weekend.',
      'I haven’t visited every famous landmark in my city yet, even though I settled in a long time ago.',
    ],
    example:
      'I have lived in my city for three years, and I have worked with the same colleagues since 2023. It took a few months to settle in, but now my neighborhood feels cozy and familiar. Recently, we have already improved our workspace, and I have just delivered a big project for a customer. I haven’t visited every museum downtown yet, so I want to explore more this weekend.',
  },
};
