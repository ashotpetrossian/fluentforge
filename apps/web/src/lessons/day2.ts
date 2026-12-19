/**
 * Day 2 — "A Trip That Changed Plans" (American English, A2 → B1, about 39 minutes).
 * 100% original text. Verified: 253 running words (A2 Key / B1 Preliminary length) and
 * CEFR-J vocabulary coverage 98.8% known or taught words (0% B2/unknown — see CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY2: LessonDefinition = {
  id: 'day-2',
  day: 2,
  title: 'A Trip That Changed Plans',
  cardSubtitle: 'Travel stories · Past Simple (regular, irregular & did / didn’t)',
  grammarTopic: 'Past Simple: Regular, Irregular & Questions',
  vocabLead: 'Everyday travel words and phrases. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'book a flight', meaning: 'to buy a ticket for a plane trip ahead of time', example: 'Marco booked a flight to visit his cousin.', audio: '/audio/day2/v0.mp3' },
    { word: 'miss the bus', meaning: 'to arrive too late to get on a bus', example: 'Hannah missed the last bus back to her hotel.', audio: '/audio/day2/v1.mp3' },
    { word: 'cancel', meaning: 'to decide that a planned trip or event will not happen', example: 'The airline canceled our flight because of snow.', audio: '/audio/day2/v2.mp3' },
    { word: 'gate', meaning: 'the door at an airport where you wait to get on your plane', example: 'We waited at the gate for an hour.', audio: '/audio/day2/v3.mp3' },
    { word: 'passenger', meaning: 'a person traveling in a plane, train, bus, or car', example: 'He talked to two other passengers from the same flight.', audio: '/audio/day2/v4.mp3' },
    { word: 'rent a car', meaning: 'to pay to use a car for a short time', example: 'They decided to rent a car and drive north.', audio: '/audio/day2/v5.mp3' },
    { word: 'disappointed', meaning: 'sad because something did not happen as you hoped', example: 'Marco felt disappointed when the plans changed.', audio: '/audio/day2/v6.mp3' },
    { word: 'on schedule', meaning: 'happening at the exact time planned', example: 'Did the train arrive on schedule?', audio: '/audio/day2/v7.mp3' },
    { word: 'road trip', meaning: 'a long journey made by car for fun or adventure', example: 'It was the best road trip of his life.', audio: '/audio/day2/v8.mp3' },
    { word: 'make memories', meaning: 'to have special experiences you will remember happily', example: 'She made great memories on that rainy weekend.', audio: '/audio/day2/v9.mp3' },
  ],

  match: ['book a flight', 'cancel', 'passenger', 'rent a car', 'disappointed', 'on schedule'],
  matchMeaningOrder: ['disappointed', 'book a flight', 'on schedule', 'passenger', 'rent a car', 'cancel'],

  text: [
    {
      heading: null,
      text: 'Sometimes the best part of a trip is the plan that goes wrong. We asked two travelers about a weekend that surprised them.',
      audio: '/audio/day2/intro.mp3',
    },
    {
      heading: 'Hannah Kim, 27, photographer, Portland',
      text: '\u201CLast October, I took a train to a small town by the ocean. I wanted a quiet weekend to read and take photos. Everything started well, but on Saturday evening I missed the last bus back to my hotel. It started to rain hard, and my phone battery died. I walked into a small cafe near the water to get dry. A local band played guitar inside, and the owner gave me a hot cup of tea. I met two friendly musicians there, and we talked for two hours. When the rain stopped, they drove me back to my hotel. I did not get the quiet weekend I planned, but I made great memories.\u201D',
      audio: '/audio/day2/hannah.mp3',
    },
    {
      heading: 'Marco Silva, 32, teacher, Boston',
      text: "\u201CTwo winters ago, I booked a flight to visit my cousin in Montreal. I arrived at the airport early, checked my bag, and waited at the gate. Then it started to snow heavily, and the airline canceled our flight. I felt disappointed because I really wanted to see my family. At the gate, I started talking to two other passengers from the same flight. We decided to rent a car together and drive north. The roads were slow, so we stopped at a small restaurant for warm soup. We laughed the whole way and arrived in Montreal just in time for breakfast. Did we arrive on schedule? No, we didn't, but it was the best road trip of my life.\u201D",
      audio: '/audio/day2/marco.mp3',
    },
  ],

  helpfulWords: [
    { word: 'ocean', meaning: 'the very large sea beside the coast' },
    { word: 'airline', meaning: 'a company that flies passengers by plane' },
  ],

  trueFalse: [
    { statement: 'Hannah traveled to the small coastal town by bus.', answer: false, why: '\u201CLast October, I took a train to a small town by the ocean.\u201D' },
    { statement: 'Hannah’s phone battery died in the rain.', answer: true, why: '\u201CIt started to rain hard, and my phone battery died.\u201D' },
    { statement: 'The two musicians drove Hannah back to her hotel.', answer: true, why: '\u201CWhen the rain stopped, they drove me back to my hotel.\u201D' },
    { statement: 'Marco’s airline canceled the flight because of heavy snow.', answer: true, why: '\u201CThen it started to snow heavily, and the airline canceled our flight.\u201D' },
    { statement: 'Marco drove to Montreal by himself.', answer: false, why: 'He rented a car together with two other passengers from the same flight.' },
  ],

  choice: [
    {
      question: 'Why did Hannah walk into the small cafe near the water?',
      options: ['She wanted to listen to a famous band.', 'She wanted to get out of the rain and get dry.', 'She planned to meet two friends there.'],
      answer: 1,
      why: '\u201CI walked into a small cafe near the water to get dry.\u201D',
    },
    {
      question: 'When did Marco and the other passengers reach Montreal?',
      options: ['Right on schedule the evening before', 'Just in time for breakfast', 'Late the next afternoon'],
      answer: 1,
      why: '\u201CWe laughed the whole way and arrived in Montreal just in time for breakfast.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Past Simple (telling what happened)',
    subtitle: 'Talk about finished events in the past with regular -ed verbs, irregular verbs, and did / didn’t.',
    visual: {
      kind: 'past_timeline',
      markers: ['two winters ago', 'last October', 'on Saturday', 'yesterday'],
      irregulars: [
        ['take', 'took'],
        ['go', 'went'],
        ['meet', 'met'],
        ['give', 'gave'],
        ['drive', 'drove'],
        ['make', 'made'],
        ['feel', 'felt'],
        ['get', 'got'],
      ],
    },
    rules: {
      A: {
        title: 'Positive past sentences (regular -ed & irregular)',
        formula: 'subject + past verb (-ed or irregular)',
        examples: [
          'I missed the last bus and walked into a small cafe.',
          'The airline canceled our flight.',
          'I took a train and met two friendly musicians.',
        ],
        wrongHint: 'Rule A: use the past form (-ed or irregular) in positive sentences.',
        noticeWrongHint: 'Look again: positive past sentences do not use did or didn’t.',
      },
      B: {
        title: 'Negatives & questions use did / didn’t + base verb',
        formula: 'subject + didn’t + base verb   ·   Did + subject + base verb?',
        examples: [
          'I didn’t get the quiet weekend I planned. (not: didn’t got)',
          'Did we arrive on schedule? (not: Did we arrived?)',
          'No, we didn’t.',
        ],
        wrongHint: 'Rule B: use did / didn’t + base verb (no -ed, no irregular past), or wasn’t / weren’t for the verb be.',
        noticeWrongHint: 'Look again: find did or did not / didn’t plus the base verb.',
      },
    },
    notes: [
      {
        lead: 'Remember was / were (past of be):',
        body: 'Do not use did with was / were. The roads were slow. · It was the best road trip. · Were you tired?',
      },
      {
        lead: 'American spelling note:',
        body: 'In American English, cancel becomes canceled (one l) and travel becomes traveled.',
      },
    ],
    highlightButton: 'Highlight past verbs in the text',
    highlightRegex:
      /\b(asked|surprised|took|wanted|started|missed|died|walked|played|gave|met|talked|stopped|drove|did not get|planned|made|booked|arrived|checked|waited|canceled|felt|decided|were|laughed|Did|didn't|was)\b/g,
    noticePrompt: 'Is each sentence from the text rule A (positive past) or rule B (did / didn’t + base verb)?',
    notice: [
      { sentence: 'I took a train to a small town by the ocean.', rule: 'A' },
      { sentence: 'I did not get the quiet weekend I planned.', rule: 'B' },
      { sentence: 'We decided to rent a car together.', rule: 'A' },
      { sentence: 'Did we arrive on schedule?', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['We didn’t took the late bus.', 'We didn’t take the late bus.'], answer: 1, rule: 'B' },
      { options: ['Hannah met two musicians at the cafe.', 'Hannah meeted two musicians at the cafe.'], answer: 0, rule: 'A' },
      { options: ['Did Marco arrived on schedule?', 'Did Marco arrive on schedule?'], answer: 1, rule: 'B' },
      { options: ['The airline canceled our evening flight.', 'The airline did canceled our evening flight.'], answer: 0, rule: 'A' },
      { options: ['They didn’t stay at the airport.', 'They didn’t stayed at the airport.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Make each sentence negative',
    rewriteHint: 'Rewrite each sentence in the negative using didn’t (or did not) + base verb. Watch out for was / were.',
    rewrite: [
      { sentence: 'Hannah took a taxi to the town.', word: 'negative', answers: ["Hannah didn't take a taxi to the town.", 'Hannah did not take a taxi to the town.'], rule: 'B' },
      { sentence: 'We arrived on schedule.', word: 'negative', answers: ["We didn't arrive on schedule.", 'We did not arrive on schedule.'], rule: 'B' },
      { sentence: 'Marco booked a hotel room.', word: 'negative', answers: ["Marco didn't book a hotel room.", 'Marco did not book a hotel room.'], rule: 'B' },
      { sentence: 'They went to Montreal by train.', word: 'negative', answers: ["They didn't go to Montreal by train.", 'They did not go to Montreal by train.'], rule: 'B' },
      { sentence: 'She felt bored at the cafe.', word: 'negative', answers: ["She didn't feel bored at the cafe.", 'She did not feel bored at the cafe.'], rule: 'B' },
      { sentence: 'The roads were empty.', word: 'negative', answers: ["The roads weren't empty.", 'The roads were not empty.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete the story with the past simple',
    verbFormHint: 'Write the past simple form of the verb in parentheses (regular -ed or irregular).',
    verbForm: [
      { before: 'Last summer, we', hint: 'go', after: 'to a quiet lake in Canada.', answers: ['went'], rule: 'A' },
      { before: 'We', hint: 'arrive', after: 'late at night because of traffic.', answers: ['arrived'], rule: 'A' },
      { before: 'On Sunday morning, my friend', hint: 'make', after: 'hot pancakes for everyone.', answers: ['made'], rule: 'A' },
      { before: 'In town, we', hint: 'meet', after: 'a kind shop owner who gave us a map.', answers: ['met'], rule: 'A' },
      { before: 'We', hint: 'not / want', after: 'to leave when the weekend ended.', answers: ["didn't want", 'did not want'], rule: 'B' },
      { before: 'My brother', hint: 'drive', after: 'us home through the mountains.', answers: ['drove'], rule: 'A' },
    ],
    questionsTitle: 'D · Make past questions',
    questionsHint: 'Complete each question using did + subject + base verb. Read the answer to help you.',
    questionsWrongHint: 'Use did + subject + base verb (never -ed after did). ',
    questions: [
      { before: 'Where', hint: 'you / go', after: 'last weekend?', answers: ['did you go'], answerLine: 'We went to a small town by the ocean.' },
      { before: '', hint: 'Hannah / miss', after: 'the last bus?', answers: ['Did Hannah miss'], answerLine: 'Yes, she did.' },
      { before: 'Why', hint: 'the airline / cancel', after: 'the flight?', answers: ['did the airline cancel'], answerLine: 'Because it snowed heavily.' },
      { before: 'What', hint: 'they / eat', after: 'on the road trip?', answers: ['did they eat'], answerLine: 'They stopped for warm soup.' },
      { before: '', hint: 'you / enjoy', after: 'your last vacation?', answers: ['Did you enjoy'], answerLine: 'Yes, it was wonderful!' },
    ],
    wordBank: ['booked a flight', 'canceled', 'passengers', 'rent a car', 'disappointed', 'on schedule'],
    vocabGaps: [
      { before: 'I', after: 'to Chicago two weeks before the trip.', answers: ['booked a flight'] },
      { before: 'The train arrived right', after: 'at 8:15 a.m.', answers: ['on schedule'] },
      { before: 'Heavy rain', after: 'the outdoor concert.', answers: ['canceled'] },
      { before: 'Three friendly', after: 'helped me carry my suitcase.', answers: ['passengers'] },
      { before: 'We decided to', after: 'and explore the coast at our own pace.', answers: ['rent a car'] },
      { before: 'Leo was', after: 'when the museum closed early.', answers: ['disappointed'] },
    ],
    order: [
      { words: ['took', 'Last October,', 'a train', 'Hannah'], answer: ['Last October,', 'Hannah', 'took', 'a train'], end: '.', rule: 'A' },
      { words: ['arrive', 'we', 'Did', 'on schedule'], answer: ['Did', 'we', 'arrive', 'on schedule'], end: '?', rule: 'B' },
      { words: ['did not', 'the quiet weekend', 'I', 'get'], answer: ['I', 'did not', 'get', 'the quiet weekend'], end: '.', rule: 'B' },
      { words: ['drove', 'to my hotel', 'They', 'me back'], answer: ['They', 'drove', 'me back', 'to my hotel'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: When Plans Changed',
    topicTitle: 'A Time Your Plans Changed',
    goalSummary: 'Chat for 3–5 short turns telling one story in the Past Simple (including at least one didn’t + base verb) with 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      "Hi! Today let's talk about a time your plans changed on a trip or weekend. First question: where did you go, and what did you originally plan to do?",
    openingAudio: '/audio/day2/coach_open.mp3',
    prompt: 'Chat with your AI coach about a trip, weekend, or day when your plans changed.',
    intent: 'past_story',
    placeholder: 'Type or speak a full sentence, e.g. Last summer I booked a flight to…',
    grammarRequirement: 'Use at least 3 Past Simple verbs, including 1 negative (didn’t + base verb) or past question.',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Past verbs + didn’t',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'past verb',
    ideas: [
      'Last summer, I booked a flight / took a train to…',
      'The airline canceled our flight / I missed the bus, so I felt disappointed.',
      "We didn't arrive on schedule, so we decided to rent a car.",
      'In the end, it turned into a great road trip and we made great memories.',
    ],
    example:
      "Last summer, I booked a flight to visit a friend in Seattle. I arrived at the gate early, but the airline canceled our flight because of a storm. I felt disappointed at first, then I met another passenger and we talked over coffee for two hours. We didn't arrive on schedule, but I made great memories.",
  },
};
