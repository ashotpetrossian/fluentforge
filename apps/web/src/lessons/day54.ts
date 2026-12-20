/**
 * Day 54 — "Explain It to Me Again" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 5. 100% original text (~254 running words, B1 Preliminary length),
 * American spelling, international names only (Rosa Fuentes, Trevor Nguyen),
 * zero vocabulary overlap with Days 1–42 or other Week 8 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_54: LessonDefinition = {
  id: 'day-54',
  day: 54,
  title: 'Explain It to Me Again',
  cardSubtitle: 'Study tutoring & tool libraries · Tricky Verb Objects (explain it to me, suggest + -ing, borrow/lend, bring/take)',
  grammarTopic: 'Tricky Verb Objects: "to + person" Verbs & suggest + -ing vs. Direction Pairs (borrow / lend & bring / take)',
  vocabLead: 'Helpful B1 words for study coaching, neighborhood tool libraries, and high-frequency verb-object patterns that often trip up learners. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'lend', meaning: 'to allow someone to use an item that belongs to you for a limited time', example: 'Our neighborhood library can lend a sturdy wood clamp to any member.', audio: '/audio/day54/v0.mp3' },
    { word: 'suggest', meaning: 'to propose an idea, study method, or helpful next step to consider', example: 'Rosa suggested reviewing a clean worksheet before writing the final essay.', audio: '/audio/day54/v1.mp3' },
    { word: 'describe', meaning: 'to tell someone in clear words how something looks, works, or happened', example: 'Could you describe the broken shelf bracket to Trevor before picking a tool?', audio: '/audio/day54/v2.mp3' },
    { word: 'introduce', meaning: 'to present a person, study technique, or tool to someone for the first time', example: 'Every semester we introduce first-year students to simple review outlines.', audio: '/audio/day54/v3.mp3' },
    { word: 'tutor', meaning: 'a teacher or experienced student who gives focused one-on-one study help', example: 'Working with a patient peer tutor helped Leo master chemistry equations.', audio: '/audio/day54/v4.mp3' },
    { word: 'outline', meaning: 'a short structured plan showing the main sections of an essay or speech', example: 'Writing a three-point outline first keeps your report clear and logical.', audio: '/audio/day54/v5.mp3' },
    { word: 'worksheet', meaning: 'a structured practice sheet with guided questions, examples, or review exercises', example: 'She handed out a neat worksheet to explain each biology step to her group.', audio: '/audio/day54/v6.mp3' },
    { word: 'sandpaper', meaning: 'rough coated paper used to smooth wooden edges before painting or staining', example: 'Don’t forget to take a fresh sheet of fine sandpaper home for that table.', audio: '/audio/day54/v7.mp3' },
    { word: 'clamp', meaning: 'a strong handheld tool that grips two pieces of wood tightly together', example: 'Trevor lent me a metal bar clamp while the chair leg glue dried.', audio: '/audio/day54/v8.mp3' },
    { word: 'pliers', meaning: 'a hinged metal hand tool with strong jaws for gripping or bending wire', example: 'Members can borrow sturdy pliers or a handsaw for a full week.', audio: '/audio/day54/v9.mp3' },
  ],

  match: ['lend', 'suggest', 'describe', 'tutor', 'outline', 'clamp'],
  matchMeaningOrder: ['outline', 'clamp', 'lend', 'tutor', 'describe', 'suggest'],

  text: [
    {
      heading: null,
      text: 'Some everyday English verbs follow strict object patterns. You must say "explain it to me" (never "explain me"), pair "suggest" with "-ing" or a "that"-clause, and keep direction pairs like "borrow / lend" and "bring / take" pointed the right way.',
      audio: '/audio/day54/intro.mp3',
    },
    {
      heading: 'Rosa Fuentes, 25, college study tutor, Ann Arbor',
      text: '\u201CAs a peer tutor in Ann Arbor, I meet sophomores every Tuesday evening in the library study hall. When a student feels stuck on biology, I ask them to bring their lecture binder here and describe the tricky chapter to me in their own words. Then I pull out a clean worksheet and explain each step to them slowly. Instead of cramming at midnight, I always suggest reviewing one study guide and making a short outline before bed. I also introduce newcomers to color-coded tabs, and I suggest that they take one thin study folder to the bus stop for five minutes of relaxed review.\u201D',
      audio: '/audio/day54/rosa.mp3',
    },
    {
      heading: 'Trevor Nguyen, 38, tool-library coordinator, Pittsburgh',
      text: '\u201CAt our neighborhood tool library in Pittsburgh, residents never need to buy pricey gear for one weekend repair. Members register once a year, and then we gladly lend them sturdy pliers, a bar clamp, or a sharp handsaw for seven days. Last Saturday a retired baker borrowed two bar clamps from our counter and asked me to explain the release latch to him. Before he left, I suggested using fine sandpaper on the tabletop first—and reminded him to take our printed safety card home and bring every clean tool back here by Saturday noon to avoid a small late fee.\u201D',
      audio: '/audio/day54/trevor.mp3',
    },
  ],

  helpfulWords: [
    { word: 'binder', meaning: 'a sturdy ringed folder that keeps class notes and worksheets organized' },
    { word: 'handsaw', meaning: 'a manual toothed blade used for making clean straight cuts in wood' },
    { word: 'late fee', meaning: 'a small charge owed when a borrowed item returns past its due date' },
    { word: 'study guide', meaning: 'a compact review sheet listing key concepts and practice questions' },
  ],

  trueFalse: [
    { statement: 'Rosa asks stuck students to bring their lecture binder and describe the tricky chapter to her in their own words.', answer: true, why: '\u201CWhen a student feels stuck on biology, I ask them to bring their lecture binder here and describe the tricky chapter to me in their own words.\u201D' },
    { statement: 'Rosa recommends cramming at midnight rather than reviewing a study guide before bed.', answer: false, why: '\u201CInstead of cramming at midnight, I always suggest reviewing one study guide and making a short outline before bed.\u201D' },
    { statement: 'Members at Trevor’s Pittsburgh tool library have to register all over again every single week.', answer: false, why: '\u201CMembers register once a year, and then we gladly lend them sturdy pliers, a bar clamp, or a sharp handsaw for seven days.\u201D' },
    { statement: 'Last Saturday a retired baker borrowed two bar clamps from Trevor’s counter.', answer: true, why: '\u201CLast Saturday a retired baker borrowed two bar clamps from our counter and asked me to explain the release latch to him.\u201D' },
    { statement: 'Trevor reminded the baker to bring the clean tools back by Saturday noon to avoid a late fee.', answer: true, why: '\u201C...and reminded him to take our printed safety card home and bring every clean tool back here by Saturday noon to avoid a small late fee.\u201D' },
  ],

  choice: [
    {
      question: 'What does Rosa introduce newcomers to at the Ann Arbor study hall?',
      options: [
        'Color-coded tabs and a thin study folder they can take to the bus stop for five minutes of review.',
        'Bar clamps and fine sandpaper for library desks.',
        'Midnight group quizzes on biology chapters.',
      ],
      answer: 0,
      why: '\u201CI also introduce newcomers to color-coded tabs, and I suggest that they take one thin study folder to the bus stop for five minutes of relaxed review.\u201D',
    },
    {
      question: 'What did Trevor suggest to the retired baker before he left the tool counter?',
      options: [
        'Buying a brand-new handsaw at a hardware store.',
        'Using fine sandpaper on the tabletop first.',
        'Leaving his own wooden chair overnight at the library.',
      ],
      answer: 1,
      why: '\u201CBefore he left, I suggested using fine sandpaper on the tabletop first...\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Tricky Verb Objects (explain / suggest / borrow / lend / bring / take)',
    subtitle: 'Put "to + person" after explain / describe / introduce and "-ing / that-clause" after suggest (Rule A), and keep borrow/lend and bring/take moving in the right direction (Rule B)!',
    visual: {
      kind: 'tricky_verb_objects',
      toVerbsExample: 'Explain the worksheet to me. (NOT: explain me)',
      suggestExample: 'I suggest making an outline. (NOT: suggest you to)',
      pairContrasts: [
        { left: 'borrow FROM (receive)', right: 'lend TO (give temporarily)' },
        { left: 'bring HERE (toward us)', right: 'take THERE (carry away)' },
      ],
      watchOut: [
        { bad: 'Explain me this worksheet.', good: 'Explain this worksheet to me.' },
        { bad: 'She suggested me to study.', good: 'She suggested studying early.' },
        { bad: 'Can you borrow me a clamp?', good: 'Can you lend me a clamp?' },
        { bad: 'Take your notes here today.', good: 'Bring your notes here today.' },
      ],
    },
    rules: {
      A: {
        title: '"to + person" Verbs (explain / describe / introduce) & suggest Patterns',
        formula: 'explain / describe / introduce + [thing/person] + TO + [person]   ·   suggest + -ing  OR  suggest (that) + subject + base verb',
        examples: [
          'Please describe the tricky chapter to me, and I will explain each step to you.',
          'Every semester I introduce newcomers to color-coded flashcards.',
          'I suggest reviewing one study guide—or I suggest that you make a short outline.',
        ],
        wrongHint: 'Rule A: NEVER put a person right after "explain / describe" ("explain it to me", NOT "explain me") and NEVER use "suggest + person + to" ("suggest reviewing" or "suggest that you review")!',
        noticeWrongHint: 'Look again: "explain / describe / introduce … to [person]" and "suggest + -ing / that-clause" follow Rule A.',
      },
      B: {
        title: 'Direction Pairs — borrow vs. lend & bring vs. take',
        formula: 'borrow [item] FROM [person] (receive)  ↔  lend [person] [item] / lend [item] TO [person] (give)   |   bring HERE  ↔  take THERE',
        examples: [
          'The baker borrowed two bar clamps from our counter; we gladly lent him a sturdy clamp.',
          'Please bring your lecture notes here to the study hall on Tuesday.',
          'Take our printed safety card home with you, and bring the clean tools back here by noon.',
        ],
        wrongHint: 'Rule B: you BORROW from someone (receive) and LEND to someone (give); you BRING items toward the speaker/here and TAKE items away to another place!',
        noticeWrongHint: 'Look again: direction contrasts using "borrow / lend" or "bring / take" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Why "explain me" sounds unnatural in English:',
        body: 'Unlike "tell me" or "show me", Latin-origin verbs like "explain", "describe", "introduce", and "mention" ALWAYS need "to" before the listener: "Explain the latch TO him" (never "Explain him the latch").',
      },
      {
        lead: 'Two clean shapes for "suggest" — zero "to + verb":',
        body: 'Say "Trevor suggested USING fine sandpaper" (verb + -ing) or "Rosa suggested THAT they TAKE flashcards" (that + subject + base verb). Never say "suggested him to use".',
      },
      {
        lead: 'Quick memory test for borrow / lend and bring / take:',
        body: 'Borrow = arrow IN (I borrow a handsaw FROM Trevor). Lend = arrow OUT (Trevor lends a handsaw TO me / lends me a handsaw). Bring = toward HERE; Take = away to THERE.',
      },
    ],
    highlightButton: 'Highlight tricky verb-object patterns in the text',
    highlightRegex:
      /\b(bring their lecture binder here|describe the tricky chapter to me|explain each step to them|suggest reviewing one study guide|introduce newcomers to|suggest that they take|lend them sturdy pliers|borrowed two bar clamps from|explain the release latch to him|suggested using fine sandpaper|take our printed safety card home|bring every clean tool back here)\b/g,
    noticePrompt: 'Which rule does each underlined verb pattern illustrate — Rule A (explain/describe/introduce + to OR suggest + -ing/that) or Rule B (borrow/lend OR bring/take direction)?',
    notice: [
      { sentence: 'I pull out a clean worksheet and explain each step to them slowly.', rule: 'A' },
      { sentence: 'A retired baker borrowed two bar clamps from our counter.', rule: 'B' },
      { sentence: 'Before he left, Trevor suggested using fine sandpaper on the wood first.', rule: 'A' },
      { sentence: 'Please take our printed safety card home and bring the tools back here Saturday.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Could you explain this biology worksheet to me one more time?', 'Could you explain me this biology worksheet one more time?'], answer: 0, rule: 'A' },
      { options: ['Our tool library can borrow you sturdy pliers for seven days.', 'Our tool library can lend you sturdy pliers for seven days.'], answer: 1, rule: 'B' },
      { options: ['Rosa suggested making a brief outline before writing the essay.', 'Rosa suggested me to make a brief outline before writing the essay.'], answer: 0, rule: 'A' },
      { options: ['Please bring your clean bar clamps back here by Saturday noon.', 'Please take your clean bar clamps back here by Saturday noon.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the verb-object or direction mistake in each sentence',
    rewriteHint: 'Fix explain / describe / suggest patterns (Rule A) or swap borrow/lend and bring/take cleanly (Rule B). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Can you explain me how this clamp release latch works?', word: 'fix', answers: ['Can you explain to me how this clamp release latch works?'], rule: 'A' },
      { sentence: 'My tutor suggested me to review the study guide before bed.', word: 'fix', answers: ['My tutor suggested reviewing the study guide before bed.', 'My tutor suggested that I review the study guide before bed.'], rule: 'A' },
      { sentence: 'Please describe your neighbor the new tool-library late fee rule.', word: 'fix', answers: ['Please describe the new tool-library late fee rule to your neighbor.', 'Please describe to your neighbor the new tool-library late fee rule.'], rule: 'A' },
      { sentence: 'Could you borrow me two sheets of fine sandpaper until tomorrow?', word: 'fix', answers: ['Could you lend me two sheets of fine sandpaper until tomorrow?'], rule: 'B' },
      { sentence: 'I lent a sharp handsaw from Trevor at the Pittsburgh counter.', word: 'fix', answers: ['I borrowed a sharp handsaw from Trevor at the Pittsburgh counter.'], rule: 'B' },
      { sentence: 'Remember to take your biology index cards here next Tuesday evening.', word: 'fix', answers: ['Remember to bring your biology index cards here next Tuesday evening.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right verb or verb-object chunk',
    verbFormHint: 'Watch who receives vs. gives (borrow / lend), movement toward here vs. away (bring / take), and clean explain / suggest patterns.',
    verbForm: [
      { before: 'Rosa always asks new students to explain the tricky chapter', hint: 'to + her', after: 'in plain words.', answers: ['to her'], rule: 'A' },
      { before: 'Instead of staying up late, our tutor suggested', hint: 'make · -ing', after: 'a short three-point outline.', answers: ['making'], rule: 'A' },
      { before: 'Last weekend I', hint: 'borrow / lend · past', after: 'a heavy bar clamp from the tool library.', answers: ['borrowed'], rule: 'B' },
      { before: 'Trevor happily', hint: 'borrow / lend · past', after: 'the retired baker a sturdy handsaw for free.', answers: ['lent'], rule: 'B' },
      { before: 'When you leave the study hall, please', hint: 'bring / take · away', after: 'this pocket study guide home with you.', answers: ['take'], rule: 'B' },
      { before: 'Could you describe the wooden frame', hint: 'to + Trevor', after: 'so he picks the right sandpaper?', answers: ['to Trevor'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the tutoring and tool-library dialogues',
    questionsHint: 'Supply the natural verb + object phrase that fixes each request or tip.',
    questionsWrongHint: 'Check: explain [thing] to [person], suggest + -ing, lend [person] [item] / borrow from, bring here vs. take home.',
    questions: [
      { before: 'Did you understand the clamp lock? — Not at first, so Trevor had to', hint: 'explain / it / to me', after: '.', answers: ['explain it to me'], answerLine: 'Yes, Trevor had to explain it to me slowly.' },
      { before: 'How should I prepare for Friday’s quiz? — I', hint: 'suggest / review', after: 'your color-coded index cards twice a day.', answers: ['suggest reviewing'], answerLine: 'I suggest reviewing your index cards for ten minutes a day.' },
      { before: 'Do I have to buy a handsaw for one shelf? — No, our counter can', hint: 'lend / you', after: 'one for seven days.', answers: ['lend you'], answerLine: 'Our tool library can lend you one once you register.' },
      { before: 'Should I leave my textbook at home tomorrow? — No, please', hint: 'bring / it / here', after: 'so we can outline Chapter 4.', answers: ['bring it here'], answerLine: 'Please bring it here so we can outline Chapter 4 together.' },
    ],
    wordBank: ['lend', 'suggest', 'describe', 'tutor', 'outline', 'clamp'],
    vocabGaps: [
      { before: 'Once residents register for the year, the library will gladly', after: 'them clean woodworking gear.', answers: ['lend'] },
      { before: 'Experienced coaches often', after: 'studying in short twenty-minute bursts instead of cramming.', answers: ['suggest'] },
      { before: 'Can you', after: 'your project to the volunteer so she finds the right tool?', answers: ['describe'] },
      { before: 'Meeting a patient peer', after: 'once a week made chemistry much clearer.', answers: ['tutor'] },
      { before: 'Drafting a clean', after: 'before writing keeps every essay paragraph focused.', answers: ['outline'] },
      { before: 'Tighten the metal', after: 'gently so the glued chair leg stays straight overnight.', answers: ['clamp'] },
    ],
    order: [
      { words: ['to me', 'the worksheet', 'Could you', 'explain'], answer: ['Could you', 'explain', 'the worksheet', 'to me'], end: '?', rule: 'A' },
      { words: ['a short outline', 'making', 'before bed', 'Rosa suggested'], answer: ['Rosa suggested', 'making', 'a short outline', 'before bed'], end: '.', rule: 'A' },
      { words: ['from the library', 'two clamps', 'borrowed', 'Last week I'], answer: ['Last week I', 'borrowed', 'two clamps', 'from the library'], end: '.', rule: 'B' },
      { words: ['back here', 'every clean tool', 'by Saturday noon', 'Please bring'], answer: ['Please bring', 'every clean tool', 'back here', 'by Saturday noon'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Learning Together & Sharing Tools',
    topicTitle: 'Learning Together & Sharing Tools',
    goalSummary:
      'Have a helpful 3–5 turn chat about studying with a friend or sharing tools and books with neighbors. Use at least 3 Day 54 verb-object patterns — including BOTH Rule A (explain/describe/introduce … to [person] OR suggest + -ing / that-clause) AND Rule B (borrow from / lend to OR bring here / take there) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice tricky verb objects like "explain it to me", "suggest + -ing", "borrow vs. lend", and "bring vs. take". First question: when someone asks you for study advice or wants to borrow a book or tool from you, what do you usually suggest or explain to them?',
    openingAudio: '/audio/day54/coach_open.mp3',
    prompt: 'Chat with your AI coach about tutoring, study tips, or borrowing/lending items using Rule A (explain…to / suggest + -ing) and Rule B (borrow/lend & bring/take).',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. When a friend borrows a study guide from me, I explain my outline to them and suggest making flashcards…',
    grammarRequirement: 'Use at least 3 verb-object patterns — including BOTH Rule A (explain/describe…to or suggest + -ing/that) AND Rule B (borrow/lend or bring/take).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Tricky Verb Objects',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'verb-object pattern',
    ideas: [
      'When I tutor a friend, I ask them to describe the worksheet to me and suggest making a clean outline.',
      'Last weekend I borrowed pliers and a clamp from my neighbor, and he happily lent me fresh sandpaper too.',
      'Please bring your study guide here on Tuesday, and take these index cards home for evening practice.',
    ],
    example:
      'When my younger cousin needs math help, I ask him to bring his notebook here and describe the tricky worksheet to me first. Then I explain each formula to him calmly and suggest making a short outline before bed. I also lend him my spare index cards to take home until his Friday test.',
  },
};
