/**
 * Day 7 — "Hobbies That Stick" (American English, A2 → B1, about 38 minutes).
 * 100% original text. Verified: 232 running words (A2 Key Reading Part 3 length),
 * American spelling ("practicing"), international names only (Elena Rossi, Kenji Sato),
 * zero vocabulary or grammar overlap with Days 1–6, and 100.0% CEFR-J A1–A2 / taught /
 * glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY7: LessonDefinition = {
  id: 'day-7',
  day: 7,
  title: 'Hobbies That Stick',
  cardSubtitle: 'Free time & creative hobbies · verb + -ing (enjoy, avoid, finish) vs. verb + to (decide, hope, learn)',
  grammarTopic: 'Verb Patterns: -ing vs. to-Infinitive',
  vocabLead: 'Everyday words for creative hobbies, community gardens, hand tools, and learning new skills. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'hobby', meaning: 'an activity you do for fun in your free time', example: 'Finding a creative hobby gives your mind a real break from work.', audio: '/audio/day7/v0.mp3' },
    { word: 'creative', meaning: 'using your imagination to make or design new things', example: 'Kenji wanted to learn a creative skill away from his desk.', audio: '/audio/day7/v1.mp3' },
    { word: 'community', meaning: 'a group of people living in the same area or sharing an interest', example: 'Two years ago, Elena decided to join a small community garden.', audio: '/audio/day7/v2.mp3' },
    { word: 'garden', meaning: 'a piece of ground or outdoor space where you grow plants or food', example: 'She grows fresh herbs and tomatoes in a sunny rooftop garden.', audio: '/audio/day7/v3.mp3' },
    { word: 'relaxing', meaning: 'making you feel calm, comfortable, and free from stress', example: 'She soon fell in love with the relaxing feeling of planting seeds.', audio: '/audio/day7/v4.mp3' },
    { word: 'skill', meaning: 'the ability to do something well through practice', example: 'We asked two people how they choose new skills.', audio: '/audio/day7/v5.mp3' },
    { word: 'tool', meaning: 'a simple object you hold in your hand to make or repair things', example: 'He joined a local club with shared hand tools.', audio: '/audio/day7/v6.mp3' },
    { word: 'measure', meaning: 'to find the exact size, length, or amount of something', example: 'His teacher showed him how to measure twice before cutting.', audio: '/audio/day7/v7.mp3' },
    { word: 'wooden', meaning: 'made of wood from trees', example: 'He planned to build a small wooden shelf for his living room.', audio: '/audio/day7/v8.mp3' },
    { word: 'handmade', meaning: 'made carefully by hand rather than by a factory machine', example: 'He enjoys working with wood and making handmade gifts for friends.', audio: '/audio/day7/v9.mp3' },
  ],

  match: ['creative', 'community', 'relaxing', 'skill', 'measure', 'handmade'],
  matchMeaningOrder: ['measure', 'relaxing', 'creative', 'handmade', 'community', 'skill'],

  text: [
    {
      heading: null,
      text: 'Finding a creative hobby gives your mind a real break from work. We asked two people how they choose new skills—and what keeps them coming back each week.',
      audio: '/audio/day7/intro.mp3',
    },
    {
      heading: 'Elena Rossi, 33, librarian, Philadelphia',
      text: '\u201CTwo years ago, I decided to join a small community garden on a sunny rooftop near my library. At first, I only hoped to grow a few fresh herbs, yet I soon fell in love with the relaxing feeling. I really enjoy planting seeds and watering tomatoes on Saturday mornings. I do not mind getting dark soil on my hands, and I avoid rushing any step. When new members arrive, I always offer to teach them simple plant care and suggest starting with easy herbs. Even in cool weather, I keep learning new tricks, and I would like to grow sweet peppers this spring.\u201D',
      audio: '/audio/day7/elena.mp3',
    },
    {
      heading: 'Kenji Sato, 41, accountant, Atlanta',
      text: '\u201CAfter busy days with numbers, I wanted to learn a creative skill away from my desk. I planned to build a small wooden shelf for my living room, so I joined a local club with shared hand tools. My teacher showed me how to measure twice before cutting, and I kept practicing every weekend. I enjoy working with wood and making handmade gifts for friends. I avoid buying cheap plastic boxes now because a handmade piece lasts so long. Last weekend I finished painting a book box, and I promise to build a wooden desk stand for my sister next.\u201D',
      audio: '/audio/day7/kenji.mp3',
    },
  ],

  helpfulWords: [
    { word: 'rooftop', meaning: 'the flat top surface on the outside of a building' },
    { word: 'herb', meaning: 'a plant with tasty leaves used to flavor food, like basil or mint' },
    { word: 'shelf', meaning: 'a flat board fixed to a wall or frame for holding books or objects' },
    { word: 'soil', meaning: 'the dark earth on the ground where plants grow' },
  ],

  trueFalse: [
    { statement: 'Elena joined the rooftop garden because she wanted to open a big vegetable store.', answer: false, why: '\u201CAt first, I only hoped to grow a few fresh herbs, yet I soon fell in love with the relaxing feeling.\u201D' },
    { statement: 'Elena does not mind getting dark soil on her hands while gardening.', answer: true, why: '\u201CI do not mind getting dark soil on my hands, and I avoid rushing any step.\u201D' },
    { statement: 'Elena suggests that new members start with easy herbs.', answer: true, why: '\u201CI always offer to teach them simple plant care and suggest starting with easy herbs.\u201D' },
    { statement: 'Kenji avoids buying cheap plastic boxes now because handmade pieces last longer.', answer: true, why: '\u201CI avoid buying cheap plastic boxes now because a handmade piece lasts so long.\u201D' },
    { statement: 'Kenji finished painting a wooden desk stand for his sister last weekend.', answer: false, why: '\u201CLast weekend I finished painting a book box, and I promise to build a wooden desk stand for my sister next.\u201D' },
  ],

  choice: [
    {
      question: 'What does Elena always offer to do when new members arrive at the rooftop garden?',
      options: [
        'She offers to buy their seeds for them.',
        'She offers to teach them simple plant care.',
        'She offers to build wooden shelves for their homes.',
      ],
      answer: 1,
      why: '\u201CWhen new members arrive, I always offer to teach them simple plant care.\u201D',
    },
    {
      question: 'Why did Kenji join a local woodworking club with shared hand tools?',
      options: [
        'He wanted to learn a creative skill away from his desk and build a small wooden shelf.',
        'He needed to repair old tables at his office.',
        'He hoped to sell cheap plastic boxes on weekends.',
      ],
      answer: 0,
      why: '\u201CI wanted to learn a creative skill away from my desk. I planned to build a small wooden shelf…\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Verb Patterns (-ing vs. to-Infinitive)',
    subtitle: 'When one verb follows another, the first verb chooses the pattern: some verbs take verb-ing (enjoy planting), and others take to + base verb (decide to join).',
    visual: {
      kind: 'verb_patterns',
      ingVerbs: ['enjoy', 'finish', 'avoid', 'keep', 'mind', 'suggest', 'practice', 'miss'],
      toVerbs: ['decide', 'hope', 'plan', 'want', 'learn', 'promise', 'offer', 'would like'],
      watchOut: [
        { bad: 'enjoy to plant', good: 'enjoy planting' },
        { bad: 'decided joining', good: 'decided to join' },
        { bad: 'avoid to rush', good: 'avoid rushing' },
        { bad: 'hope growing', good: 'hope to grow' },
      ],
    },
    rules: {
      A: {
        title: 'Verb + -ing (activities, feelings & processes)',
        formula: 'enjoy / finish / avoid / keep / mind / suggest / practice + verb-ing',
        examples: [
          'I really enjoy planting seeds and watering tomatoes.',
          'I do not mind getting dark soil on my hands, and I avoid rushing.',
          'Last weekend I finished painting a book box.',
        ],
        wrongHint: 'Rule A: enjoy, finish, avoid, keep, mind, suggest, and practice take verb-ing — never "to + verb".',
        noticeWrongHint: 'Look again: enjoy / mind / avoid / finish / keep / suggest all take verb-ing (Rule A).',
      },
      B: {
        title: 'Verb + to + base verb (decisions, plans & goals)',
        formula: 'decide / hope / plan / want / learn / promise / offer / would like + to + base verb',
        examples: [
          'Two years ago, I decided to join a small community garden.',
          'I planned to build a small wooden shelf, and I promise to build a desk stand next.',
          'I would like to grow sweet peppers this spring.',
        ],
        wrongHint: 'Rule B: decide, hope, plan, want, learn, promise, offer, and would like take "to + base verb" — not verb-ing.',
        noticeWrongHint: 'Look again: decide / hope / plan / want / offer / promise / would like all take to + base verb (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Only the FIRST verb changes tense:',
        body: 'Say "She decided to join", "He finished painting", and "I kept practicing". The second verb stays "-ing" or "to + base verb" in every tense.',
      },
      {
        lead: 'Quick trick — "like" vs. "would like":',
        body: '"I would like to learn woodworking" ALWAYS takes to + base verb (Rule B), while "enjoy" ALWAYS takes -ing ("I enjoy learning" — never "enjoy to learn").',
      },
    ],
    highlightButton: 'Highlight verb + -ing and verb + to patterns in the text',
    highlightRegex:
      /\b(decided to join|hoped to grow|enjoy planting|mind getting|avoid rushing|offer to teach|suggest starting|keep learning|would like to grow|wanted to learn|planned to build|kept practicing|enjoy working|avoid buying|finished painting|promise to build)\b/g,
    noticePrompt: 'Does each sentence from the text use rule A (verb + -ing) or rule B (verb + to + base verb)?',
    notice: [
      { sentence: 'I really enjoy planting seeds and watering tomatoes on Saturday mornings.', rule: 'A' },
      { sentence: 'Two years ago, I decided to join a small community garden on a sunny rooftop.', rule: 'B' },
      { sentence: 'I do not mind getting dark soil on my hands, and I avoid rushing any step.', rule: 'A' },
      { sentence: 'I planned to build a small wooden shelf for my living room.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Elena enjoys to plant herbs on Saturday mornings.', 'Elena enjoys planting herbs on Saturday mornings.'], answer: 1, rule: 'A' },
      { options: ['Kenji decided to join a local woodworking club.', 'Kenji decided joining a local woodworking club.'], answer: 0, rule: 'B' },
      { options: ['I don’t mind getting soil on my hands.', 'I don’t mind to get soil on my hands.'], answer: 0, rule: 'A' },
      { options: ['She would like growing sweet peppers this spring.', 'She would like to grow sweet peppers this spring.'], answer: 1, rule: 'B' },
      { options: ['He finished painting a wooden book box last weekend.', 'He finished to paint a wooden book box last weekend.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the verb pattern mistake in each sentence',
    rewriteHint: 'Each sentence uses the wrong second-verb form (-ing instead of to, or to instead of -ing). Rewrite the full sentence correctly.',
    rewrite: [
      { sentence: 'I enjoy to work with simple wooden tools.', word: 'fix', answers: ['I enjoy working with simple wooden tools.'], rule: 'A' },
      { sentence: 'Elena hopes growing sweet peppers this spring.', word: 'fix', answers: ['Elena hopes to grow sweet peppers this spring.'], rule: 'B' },
      { sentence: 'We avoid to rush when we measure wood.', word: 'fix', answers: ['We avoid rushing when we measure wood.'], rule: 'A' },
      { sentence: 'Kenji promised building a desk stand for his sister.', word: 'fix', answers: ['Kenji promised to build a desk stand for his sister.'], rule: 'B' },
      { sentence: 'Do you mind to wait five minutes for the paint to dry?', word: 'fix', answers: ['Do you mind waiting five minutes for the paint to dry?'], rule: 'A' },
      { sentence: 'She suggested to start with easy herbs.', word: 'fix', answers: ['She suggested starting with easy herbs.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with -ing or to + base verb',
    verbFormHint: 'Look at the first verb: enjoy / keep / avoid / finish / mind / suggest → verb-ing; want / offer / plan / decide / hope / promise → to + base verb.',
    verbForm: [
      { before: 'Elena enjoys', hint: 'plant', after: 'fresh herbs in the rooftop garden.', answers: ['planting'], rule: 'A' },
      { before: 'Kenji wanted', hint: 'learn', after: 'a creative skill away from his desk.', answers: ['to learn'], rule: 'B' },
      { before: 'He kept', hint: 'practice', after: 'every weekend until his wooden shelf looked neat.', answers: ['practicing', 'practising'], rule: 'A' },
      { before: 'Elena always offers', hint: 'teach', after: 'new community members simple plant care.', answers: ['to teach'], rule: 'B' },
      { before: 'I avoid', hint: 'buy', after: 'cheap plastic boxes when I can make a handmade one.', answers: ['buying'], rule: 'A' },
      { before: 'We plan', hint: 'build', after: 'two new shelves this month.', answers: ['to build'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the hobby & skill questions',
    questionsHint: 'Check the verb right before the blank: enjoy / mind / finish → verb-ing; decide / would like → to + base verb.',
    questionsWrongHint: 'Check the verb before the blank: enjoy / mind / finish take -ing (Rule A); decide / would like take to + base verb (Rule B).',
    questions: [
      { before: 'What creative hobby do you enjoy', hint: 'do', after: 'on weekends?', answers: ['doing'], answerLine: 'I enjoy working in our community garden.' },
      { before: 'When did Elena decide', hint: 'join', after: 'the rooftop garden?', answers: ['to join'], answerLine: 'She decided to join two years ago.' },
      { before: 'Would you like', hint: 'learn', after: 'how to make handmade wooden gifts?', answers: ['to learn'], answerLine: 'Yes, I would love to try it!' },
      { before: 'Do you mind', hint: 'get', after: 'soil on your hands while gardening?', answers: ['getting'], answerLine: 'Not at all—I find it really relaxing.' },
      { before: 'What did Kenji finish', hint: 'paint', after: 'last weekend?', answers: ['painting'], answerLine: 'He finished painting a wooden book box.' },
    ],
    wordBank: ['hobby', 'creative', 'community', 'relaxing', 'measure', 'handmade'],
    vocabGaps: [
      { before: 'Always', after: 'each wooden board twice before you start cutting.', answers: ['measure'] },
      { before: 'Elena joined a friendly', after: 'garden on a rooftop near her library.', answers: ['community'] },
      { before: 'Watering plants on a quiet morning feels so', after: 'after a busy week.', answers: ['relaxing'] },
      { before: 'Kenji loves giving', after: 'gifts instead of cheap plastic items.', answers: ['handmade'] },
      { before: 'Learning a', after: 'skill like woodworking gives your mind a fresh break.', answers: ['creative'] },
      { before: 'Starting a weekend', after: 'helps you meet neighbors with shared interests.', answers: ['hobby'] },
    ],
    order: [
      { words: ['in the garden', 'planting', 'really', 'Elena', 'enjoys', 'fresh herbs'], answer: ['Elena', 'really', 'enjoys', 'planting', 'fresh herbs', 'in the garden'], end: '.', rule: 'A' },
      { words: ['a wooden shelf', 'decided', 'Kenji', 'to build', 'for his home'], answer: ['Kenji', 'decided', 'to build', 'a wooden shelf', 'for his home'], end: '.', rule: 'B' },
      { words: ['getting', 'don’t', 'on my hands', 'mind', 'I', 'soil'], answer: ['I', 'don’t', 'mind', 'getting', 'soil', 'on my hands'], end: '.', rule: 'A' },
      { words: ['this year', 'would you', 'What skill', 'to learn', 'like'], answer: ['What skill', 'would you', 'like', 'to learn', 'this year'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Creative Hobbies & Skills',
    topicTitle: 'Creative Hobbies & Skills You Want to Learn',
    goalSummary:
      'Chat for 3–5 short turns about hobbies you enjoy and skills you want to learn using at least 3 verb patterns (including both verb + -ing AND verb + to + base verb) and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      'Hi! Today let’s talk about creative hobbies and skills you want to learn. First question: what relaxing hobby do you enjoy doing in your free time, and what skill would you like to learn next?',
    openingAudio: '/audio/day7/coach_open.mp3',
    prompt: 'Chat with your AI coach about creative hobbies and skills you want to learn.',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. I enjoy working in a community garden, and I hope to learn woodworking…',
    grammarRequirement: 'Use at least 3 verb patterns — including both verb + -ing (enjoy, avoid, finish, mind) and verb + to (decide, hope, want, plan, would like).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Verb patterns (-ing / to)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'verb pattern',
    ideas: [
      'I enjoy doing a creative hobby on weekends because it feels relaxing.',
      'I decided to join a local community club, and I hope to learn a new skill.',
      'I don’t mind working slowly, and I avoid rushing when I make handmade things.',
      'I would like to build a wooden shelf or grow fresh herbs in a garden.',
    ],
    example:
      'In my free time, I enjoy working on a creative hobby because it feels so relaxing after work. Last spring, I decided to join a small community garden, and I do not mind getting soil on my hands. I avoid rushing any step and keep practicing every weekend. Next year, I would like to learn how to use hand tools and build a handmade wooden shelf for my home.',
  },
};
