/**
 * Day 12 — "People & Places That Matter" (American English, A2+ → B1, about 38 minutes).
 * Week 2, Day 5. 100% original text (~230 running words, A2 Key / B1 Preliminary length),
 * American spelling ("color", "neighbor"), international names only (Camila Duarte,
 * Samuel Mensah), zero vocabulary or grammar overlap with Days 1–11, and 100.0%
 * CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY12: LessonDefinition = {
  id: 'day-12',
  day: 12,
  title: 'People & Places That Matter',
  cardSubtitle: 'Mentors, friends & favorite spots · Defining Relative Clauses (who / which / that / where)',
  grammarTopic: 'Defining Relative Clauses: who / which / that / where',
  vocabLead: 'Everyday words for mentors, reliable friends, welcoming spaces, and community places where people feel at home. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'mentor', meaning: 'an experienced person who guides and helps someone learn', example: 'Rosa is a retired painter who was Camila’s first mentor in Miami.', audio: '/audio/day12/v0.mp3' },
    { word: 'encourage', meaning: 'to give someone hope, support, or confidence to keep trying', example: 'She is a generous teacher who always encourages young students.', audio: '/audio/day12/v1.mp3' },
    { word: 'trust', meaning: 'to believe that someone is honest, kind, and dependable', example: 'A city feels like home when you find people that you can trust.', audio: '/audio/day12/v2.mp3' },
    { word: 'reliable', meaning: 'able to be trusted to do what is promised or expected', example: 'Having a reliable friend who listens carefully makes hard weeks lighter.', audio: '/audio/day12/v3.mp3' },
    { word: 'generous', meaning: 'happy to share time, help, or money with other people', example: 'Rosa is generous with her time and always shares helpful ideas.', audio: '/audio/day12/v4.mp3' },
    { word: 'gather', meaning: 'to come together in one place as a group', example: 'Every Tuesday evening, we visit the corner studio where we gather to paint.', audio: '/audio/day12/v5.mp3' },
    { word: 'regularly', meaning: 'often and at the same usual times each week or month', example: 'Families, runners, and musicians meet regularly at the river park.', audio: '/audio/day12/v6.mp3' },
    { word: 'meaningful', meaning: 'important and full of real value or purpose', example: 'She gives kind, meaningful advice on every picture that I finish.', audio: '/audio/day12/v7.mp3' },
    { word: 'support', meaning: 'to help and stand beside someone when they need it', example: 'They are reliable neighbors who truly support everyone in town.', audio: '/audio/day12/v8.mp3' },
    { word: 'belong', meaning: 'to feel happy, welcomed, and accepted as part of a group or place', example: 'We asked two people about the places where they truly feel they belong.', audio: '/audio/day12/v9.mp3' },
  ],

  match: ['mentor', 'encourage', 'reliable', 'generous', 'gather', 'belong'],
  matchMeaningOrder: ['generous', 'mentor', 'belong', 'reliable', 'encourage', 'gather'],

  text: [
    {
      heading: null,
      text: 'Every city has special people and favorite corners that shape our daily lives. We asked two people about the mentors who support them and the places where they truly feel they belong.',
      audio: '/audio/day12/intro.mp3',
    },
    {
      heading: 'Camila Duarte, 30, art teacher, Miami',
      text: '\u201COne person who changed my life is Rosa, a retired painter who was my first mentor in Miami. She is the kind of generous teacher who always encourages young students when they feel worried about a new painting. Every Tuesday evening, I still visit the sunny corner studio where we gather to paint portraits together. It is a bright room which has tall windows and long tables covered in color. Rosa is also someone who gives kind, meaningful advice on every picture that I finish. Having a reliable friend who listens carefully makes hard weeks feel much lighter.\u201D',
      audio: '/audio/day12/camila.mp3',
    },
    {
      heading: 'Samuel Mensah, 34, newspaper writer, Columbus',
      text: '\u201CAs a newspaper writer, I cover the everyday places that bring a city together. My favorite spot is a small river park where families, runners, and musicians meet regularly on Sunday afternoons. There is an old wooden bench near the bridge which looks right across the water\u2014that is the quiet seat where I write most of my best stories. I also admire the kind people who run the free book box on Main Street. They are reliable neighbors who truly support everyone in town. A city feels like home when you find a place where you belong and people that you can trust.\u201D',
      audio: '/audio/day12/samuel.mp3',
    },
  ],

  helpfulWords: [
    { word: 'studio', meaning: 'a bright room where painters, artists, or musicians work' },
    { word: 'corner', meaning: 'the place where two streets or two walls meet' },
    { word: 'bench', meaning: 'a long wooden or metal seat for two or more people in a park' },
    { word: 'portrait', meaning: 'a painting, drawing, or photograph of a person’s face' },
  ],

  trueFalse: [
    { statement: 'Rosa is a retired painter who was Camila’s first mentor in Miami.', answer: true, why: '\u201COne person who changed my life is Rosa, a retired painter who was my first mentor in Miami.\u201D' },
    { statement: 'Camila visits the corner studio only once a year to paint portraits.', answer: false, why: '\u201CEvery Tuesday evening, I still visit the sunny corner studio where we gather to paint portraits together.\u201D' },
    { statement: 'The corner studio is a bright room which has tall windows and long tables.', answer: true, why: '\u201CIt is a bright room which has tall windows and long tables covered in color.\u201D' },
    { statement: 'Samuel writes most of his stories inside the free book box on Main Street.', answer: false, why: '\u201CThere is an old wooden bench near the bridge which looks right across the water\u2014that is the quiet seat where I write most of my best stories.\u201D' },
    { statement: 'Families, runners, and musicians meet regularly at Samuel’s favorite river park on Sunday afternoons.', answer: true, why: '\u201CMy favorite spot is a small river park where families, runners, and musicians meet regularly on Sunday afternoons.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Camila say Rosa makes hard weeks feel much lighter?',
      options: [
        'Because Rosa buys expensive paint for the whole studio.',
        'Because Rosa is a reliable friend who listens carefully and gives meaningful advice.',
        'Because Rosa teaches art classes in Columbus every Sunday.',
      ],
      answer: 1,
      why: '\u201CRosa is also someone who gives kind, meaningful advice… Having a reliable friend who listens carefully makes hard weeks feel much lighter.\u201D',
    },
    {
      question: 'Who does Samuel admire on Main Street in Columbus?',
      options: [
        'The kind neighbors who run the free book box and support everyone in town.',
        'The retired painters who paint portraits near the bridge.',
        'The musicians who built the old wooden bench.',
      ],
      answer: 0,
      why: '\u201CI also admire the kind people who run the free book box on Main Street. They are reliable neighbors who truly support everyone in town.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Defining Relative Clauses (who / which / that / where)',
    subtitle: 'Join two ideas into one smooth sentence to say exactly which person, thing, or place you mean—using who (people), which (things), that (both), and where (places + subject + verb).',
    visual: {
      kind: 'relative_clauses',
      cards: [
        {
          tag: 'Rule A · People',
          connector: 'who / that',
          example: 'a mentor who encourages students',
          note: 'Never use "which" for people',
          tone: 'blue',
        },
        {
          tag: 'Rule A · Things',
          connector: 'which / that',
          example: 'a room which has tall windows',
          note: 'Also for places + direct verb',
          tone: 'green',
        },
        {
          tag: 'Rule B · Places',
          connector: 'where + subj + verb',
          example: 'a studio where we gather',
          note: 'Never add "there" at the end',
          tone: 'amber',
        },
      ],
      watchOut: [
        { bad: 'a teacher which helps', good: 'a teacher who helps' },
        { bad: 'a friend who she listens', good: 'a friend who listens' },
        { bad: 'a room where has windows', good: 'a room which has windows' },
        { bad: 'a park where we meet there', good: 'a park where we meet' },
      ],
    },
    rules: {
      A: {
        title: 'People (who / that) vs. Things (which / that)',
        formula: 'person + who / that + verb  |  thing + which / that + verb (no extra he/she/it!)',
        examples: [
          'Rosa is a generous teacher who always encourages young students.',
          'It is a bright room which has tall windows and long tables.',
          'She gives meaningful advice on every picture that I finish.',
        ],
        wrongHint: 'Rule A: use "who" (or "that") for people, "which" (or "that") for things, and never repeat "he / she / it" after who/which.',
        noticeWrongHint: 'Look again: who / which / that identifies a person or thing (Rule A).',
      },
      B: {
        title: 'Places — where + subject + verb (vs. which + verb)',
        formula: 'place + where + subject + verb  |  place + which / that + verb (NO "there"!)',
        examples: [
          'I visit the sunny corner studio where we gather to paint. (= we gather there)',
          'My favorite spot is a river park where families meet regularly.',
          'Compare: "a bench which looks across the water" (verb directly after → which, NOT where!).',
        ],
        wrongHint: 'Rule B: use "where" + subject + verb when something happens IN/AT a place (never add "there"); use "which / that" directly before a verb.',
        noticeWrongHint: 'Look again: "where" + subject + verb tells what happens at that place (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Quick test for "where" vs. "which" with places:',
        body: 'Look right after the gap! Subject + verb ("___ we gather") → use "where". A verb directly ("___ has tall windows") → use "which" or "that".',
      },
      {
        lead: 'Never repeat a pronoun inside the relative clause:',
        body: 'Say "a friend who listens carefully" (NOT "a friend who she listens carefully") and "a park where we meet" (NOT "a park where we meet there").',
      },
    ],
    highlightButton: 'Highlight relative clauses in the text',
    highlightRegex:
      /\b(that shape our daily lives|who support them|where they truly feel they belong|who changed my life|who was my first mentor|who always encourages young students|where we gather to paint portraits|which has tall windows|who gives kind, meaningful advice|that I finish|who listens carefully|that bring a city together|where families, runners, and musicians meet regularly|which looks right across the water|where I write most of my best stories|who run the free book box|who truly support everyone|where you belong|that you can trust)\b/g,
    noticePrompt: 'Does each relative clause use Rule A (who / which / that for a person or thing) or Rule B (where + subject + verb for a place)?',
    notice: [
      { sentence: 'Rosa is a generous teacher who always encourages young students.', rule: 'A' },
      { sentence: 'Every Tuesday, I visit the corner studio where we gather to paint.', rule: 'B' },
      { sentence: 'There is an old wooden bench which looks right across the water.', rule: 'A' },
      { sentence: 'My favorite spot is a small river park where families meet regularly.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Rosa is a generous teacher which encourages students.', 'Rosa is a generous teacher who encourages students.'], answer: 1, rule: 'A' },
      { options: ['It is a bright room which has tall windows.', 'It is a bright room where has tall windows.'], answer: 0, rule: 'B' },
      { options: ['That is the quiet park where we gather regularly.', 'That is the quiet park where we gather regularly there.'], answer: 0, rule: 'B' },
      { options: ['Having a reliable friend who she listens helps a lot.', 'Having a reliable friend who listens helps a lot.'], answer: 1, rule: 'A' },
      { options: ['This is the sunny studio where we paint portraits.', 'This is the sunny studio who we paint portraits.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the relative clause mistake in each sentence',
    rewriteHint: 'Choose who / which / where accurately, and remove any repeated "he / she / there". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Rosa is a generous mentor which encourages young students.', word: 'fix', answers: ['Rosa is a generous mentor who encourages young students.', 'Rosa is a generous mentor that encourages young students.'], rule: 'A' },
      { sentence: 'It is a bright corner studio where has tall windows.', word: 'fix', answers: ['It is a bright corner studio which has tall windows.', 'It is a bright corner studio that has tall windows.'], rule: 'B' },
      { sentence: 'This is the small river park where families meet regularly there.', word: 'fix', answers: ['This is the small river park where families meet regularly.'], rule: 'B' },
      { sentence: 'Camila has a reliable friend who she listens carefully.', word: 'fix', answers: ['Camila has a reliable friend who listens carefully.'], rule: 'A' },
      { sentence: 'There is an old wooden bench who looks across the water.', word: 'fix', answers: ['There is an old wooden bench which looks across the water.', 'There is an old wooden bench that looks across the water.'], rule: 'A' },
      { sentence: 'That is the quiet seat which I write my best stories.', word: 'fix', answers: ['That is the quiet seat where I write my best stories.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with who, which, or where',
    verbFormHint: 'Use "who" for people, "which" for things or places + verb, and "where" for places + subject + verb.',
    verbForm: [
      { before: 'Rosa is the retired painter', hint: 'who / which / where', after: 'was Camila’s first mentor in Miami.', answers: ['who', 'that'], rule: 'A' },
      { before: 'Every Tuesday, they visit the corner studio', hint: 'who / which / where', after: 'they gather to paint portraits.', answers: ['where'], rule: 'B' },
      { before: 'Samuel sits on an old wooden bench', hint: 'who / which / where', after: 'looks right across the water.', answers: ['which', 'that'], rule: 'A' },
      { before: 'He admires the kind neighbors', hint: 'who / which / where', after: 'run the free book box on Main Street.', answers: ['who', 'that'], rule: 'A' },
      { before: 'My favorite spot is a river park', hint: 'who / which / where', after: 'musicians play on Sunday afternoons.', answers: ['where'], rule: 'B' },
      { before: 'She shares meaningful advice on every portrait', hint: 'who / which / where', after: 'Camila finishes.', answers: ['which', 'that'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the questions using who, which, or where',
    questionsHint: 'Match the relative word to a person (who), a thing or place + verb (which), or a place + subject + verb (where).',
    questionsWrongHint: 'Use "who" for people, "which" before a verb for things/places, and "where" before a subject + verb for places.',
    questions: [
      { before: 'Who is a reliable mentor', hint: 'person', after: 'always encourages you?', answers: ['who', 'that'], answerLine: 'My art teacher Rosa always encourages me.' },
      { before: 'What is the name of the studio', hint: 'place + subject + verb', after: 'you gather every Tuesday?', answers: ['where'], answerLine: 'It is the sunny corner studio on Third Street.' },
      { before: 'Is that the wooden bench', hint: 'thing + verb', after: 'looks across the river?', answers: ['which', 'that'], answerLine: 'Yes, it is my favorite quiet seat in the park.' },
      { before: 'Where is a welcoming place in your town', hint: 'place + subject + verb', after: 'you feel you belong?', answers: ['where'], answerLine: 'The river park on Sunday afternoons feels like home.' },
      { before: 'Are those the generous neighbors', hint: 'people', after: 'support the free book box?', answers: ['who', 'that'], answerLine: 'Yes, they fill it with great books every week.' },
    ],
    wordBank: ['mentor', 'encourage', 'trust', 'reliable', 'gather', 'belong'],
    vocabGaps: [
      { before: 'A good', after: 'guides you patiently when you are learning something new.', answers: ['mentor'] },
      { before: 'Kind teachers always', after: 'students who feel worried about a painting.', answers: ['encourage'] },
      { before: 'It is wonderful to live near neighbors that you can truly', after: '.', answers: ['trust'] },
      { before: 'Samuel counts on', after: 'friends who always keep their promises.', answers: ['reliable'] },
      { before: 'Every Tuesday evening, local painters', after: 'in the bright corner studio.', answers: ['gather'] },
      { before: 'A city feels like home once you find a spot where you', after: '.', answers: ['belong'] },
    ],
    order: [
      { words: ['who', 'a generous mentor', 'Rosa is', 'encourages students'], answer: ['Rosa is', 'a generous mentor', 'who', 'encourages students'], end: '.', rule: 'A' },
      { words: ['where', 'the sunny studio', 'This is', 'we gather', 'every Tuesday'], answer: ['This is', 'the sunny studio', 'where', 'we gather', 'every Tuesday'], end: '.', rule: 'B' },
      { words: ['which', 'a bright room', 'It is', 'has tall windows'], answer: ['It is', 'a bright room', 'which', 'has tall windows'], end: '.', rule: 'A' },
      { words: ['where', 'a quiet park', 'Do you know', 'families meet', 'regularly'], answer: ['Do you know', 'a quiet park', 'where', 'families meet', 'regularly'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: People Who Support You & Places Where You Belong',
    topicTitle: 'People Who Support You & Places Where You Belong',
    goalSummary:
      'Chat for 3–5 short turns about a friend, mentor, or neighbor who supports you and a favorite place where you gather or relax. Use at least 3 Defining Relative Clauses — including BOTH a person/thing clause (who / which / that) AND a place clause (where + subject + verb) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about the people and places that matter in your life. First question: who is a reliable friend, teacher, or mentor who has encouraged or supported you?',
    openingAudio: '/audio/day12/coach_open.mp3',
    prompt: 'Chat with your AI coach about people who support you and places where you belong using who, which, that, and where.',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. My older brother is a generous mentor who always encourages me…',
    grammarRequirement: 'Use at least 3 Defining Relative Clauses — including BOTH Rule A (who / which / that) AND Rule B (where + subject + verb).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Relative clauses (who/which/where)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'relative clause',
    ideas: [
      'My former manager is a generous mentor who always encourages me and gives meaningful advice.',
      'My favorite spot is a quiet river park where my friends gather regularly on Sunday afternoons.',
      'There is a bright corner café which has tall windows and feels like a place where I belong.',
      'I am grateful for reliable neighbors who support everyone on our street and people that I trust.',
    ],
    example:
      'One person who has really shaped my life is my uncle, a generous mentor who always encourages me when work gets tough. He is a reliable listener who gives meaningful advice that I still trust today. In my city, my favorite spot is a cozy library corner which has tall wooden tables and warm light. It is a peaceful place where local readers gather regularly and where I truly feel I belong.',
  },
};
