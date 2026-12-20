/**
 * Day 17 — "How Things Are Made" (American English, B1, about 39 minutes).
 * Week 3, Day 3. 100% original text (~240 running words, B1 Preliminary length),
 * American spelling, international names only (Claire Deschamps, Rafael Morales),
 * zero vocabulary or grammar overlap with Days 1–16.
 */
import type { LessonDefinition } from './types';

export const DAY17: LessonDefinition = {
  id: 'day-17',
  day: 17,
  title: 'How Things Are Made',
  cardSubtitle: 'Workshops & restoration · Present & Past Passive (is/are + V3 vs. was/were + V3 + by)',
  grammarTopic: 'Present & Past Passive: is/are + V3 vs. was/were + V3 & by',
  vocabLead: 'Everyday B1 words for handcrafts, pottery clay, recycling, careful inspection, and restoring classic objects. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'craft', meaning: 'a skilled activity of making useful or artistic objects by hand', example: 'We visited two workshops to see how traditional craft and history come together.', audio: '/audio/day17/v0.mp3' },
    { word: 'clay', meaning: 'soft natural earth that turns hard when shaped and baked in high heat', example: 'Every mug and bowl in Claire’s workshop is shaped by hand from local clay.', audio: '/audio/day17/v1.mp3' },
    { word: 'bake', meaning: 'to cook food or harden pottery inside a hot oven or kiln', example: 'After drying for three days, each piece is baked inside a hot kiln.', audio: '/audio/day17/v2.mp3' },
    { word: 'polish', meaning: 'to rub a surface until it becomes smooth, bright, and clean', example: 'Before any cup is wrapped, the rim is inspected and polished by hand.', audio: '/audio/day17/v3.mp3' },
    { word: 'recycle', meaning: 'to process used materials so they can be turned into something new', example: 'Even broken scraps of clay are recycled into fresh batches every week.', audio: '/audio/day17/v4.mp3' },
    { word: 'inspect', meaning: 'to look closely at something to check its quality or safety', example: 'Every finished mug is carefully inspected before it reaches a shelf.', audio: '/audio/day17/v5.mp3' },
    { word: 'restore', meaning: 'to repair and clean an old object so it works and looks like new', example: 'In Rafael’s Philadelphia shop, classic steel bikes are restored instead of thrown away.', audio: '/audio/day17/v6.mp3' },
    { word: 'frame', meaning: 'the strong main structure that holds a bicycle, picture, or building together', example: 'The rusty steel frame was stripped, cleaned, and repainted in deep blue.', audio: '/audio/day17/v7.mp3' },
    { word: 'factory', meaning: 'a large building where products are made in big numbers with machines', example: 'Nothing in Claire’s small studio is rushed by factory machines.', audio: '/audio/day17/v8.mp3' },
    { word: 'invent', meaning: 'to design and create a brand-new tool, machine, or method for the first time', example: 'Many of today’s finest bicycle gears were invented over seventy years ago.', audio: '/audio/day17/v9.mp3' },
  ],

  match: ['craft', 'clay', 'recycle', 'inspect', 'restore', 'invent'],
  matchMeaningOrder: ['restore', 'craft', 'invent', 'clay', 'inspect', 'recycle'],

  text: [
    {
      heading: null,
      text: 'When we describe how everyday objects are created or how landmarks were built, the object itself often takes center stage. We visited two workshops in Vermont and Pennsylvania to see how craft and history come together.',
      audio: '/audio/day17/intro.mp3',
    },
    {
      heading: 'Claire Deschamps, 35, ceramic artist, Burlington',
      text: '\u201CIn our small Vermont workshop, every mug and bowl is shaped by hand from local clay. Nothing is rushed by factory machines here. First, each piece is dried slowly on wooden racks for three days, and then it is baked inside a hot kiln. Next, a bright mineral glaze is brushed across the surface before the pottery is fired a second time. Our studio was founded in 1988 by my grandmother, and her original wheel is still used every morning. Even broken scraps of clay are recycled into fresh batches so almost nothing goes to waste. Before any cup is wrapped for a visitor, the rim is carefully inspected and polished by hand.\u201D',
      audio: '/audio/day17/claire.mp3',
    },
    {
      heading: 'Rafael Morales, 39, bicycle restorer, Philadelphia',
      text: '\u201CClassic steel bicycles are built to last for decades when they are cared for properly. In my Philadelphia shop, old bikes are restored instead of thrown away. Last month, a rusty 1974 touring bike was brought in by a retired teacher whose father originally rode it across Ohio. The steel frame was stripped, cleaned, and repainted in deep blue, and every loose wheel spoke was tightened by hand. Many of today\u2019s finest gears were invented over seventy years ago, yet those smart designs are still admired by riders everywhere. Once a bike is completely rebuilt and polished, it is tested on a quiet street before it is returned to its proud owner.\u201D',
      audio: '/audio/day17/rafael.mp3',
    },
  ],

  helpfulWords: [
    { word: 'kiln', meaning: 'a very hot special oven used for baking and hardening clay pottery' },
    { word: 'glaze', meaning: 'a smooth coating brushed onto clay that turns shiny when heated' },
    { word: 'steel', meaning: 'a very strong gray metal used for bridges, tools, and bike frames' },
    { word: 'spoke', meaning: 'one of the thin metal rods connecting the center of a bike wheel to its rim' },
  ],

  trueFalse: [
    { statement: 'In Claire’s Vermont workshop, every mug and bowl is rushed through factory machines.', answer: false, why: '\u201CIn our small Vermont workshop, every mug and bowl is shaped by hand from local clay. Nothing is rushed by factory machines here.\u201D' },
    { statement: 'Claire’s pottery studio was founded in 1988 by her grandmother.', answer: true, why: '\u201COur studio was founded in 1988 by my grandmother, and her original wheel is still used every morning.\u201D' },
    { statement: 'Broken scraps of clay in Claire’s studio are recycled into fresh batches.', answer: true, why: '\u201CEven broken scraps of clay are recycled into fresh batches so almost nothing goes to waste.\u201D' },
    { statement: 'Last month, a brand-new carbon bike was brought into Rafael’s shop by a college athlete.', answer: false, why: '\u201CLast month, a rusty 1974 touring bike was brought in by a retired teacher whose father originally rode it across Ohio.\u201D' },
    { statement: 'Before a restored bicycle is returned to its owner, it is tested on a quiet street.', answer: true, why: '\u201COnce a bike is completely rebuilt and polished, it is tested on a quiet street before it is returned to its proud owner.\u201D' },
  ],

  choice: [
    {
      question: 'What happens to each clay piece in Claire’s workshop after it dries for three days?',
      options: [
        'It is shipped to a factory in Philadelphia to be painted.',
        'It is baked inside a hot kiln, brushed with mineral glaze, and fired a second time.',
        'It is thrown away unless it is completely flat.',
      ],
      answer: 1,
      why: '\u201CFirst, each piece is dried slowly on wooden racks for three days, and then it is baked inside a hot kiln. Next, a bright mineral glaze is brushed across the surface before the pottery is fired a second time.\u201D',
    },
    {
      question: 'What work was done on the 1974 touring bike in Rafael’s shop?',
      options: [
        'The steel frame was stripped, cleaned, and repainted in deep blue, and every loose spoke was tightened.',
        'The frame was melted down to build a new wooden rack.',
        'The gears were removed so it could hang in a museum.',
      ],
      answer: 0,
      why: '\u201CThe steel frame was stripped, cleaned, and repainted in deep blue, and every loose wheel spoke was tightened by hand.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Present & Past Passive (is/are + V3 vs. was/were + V3)',
    subtitle: 'Use the Passive Voice (be + past participle V3) when the object, process, or result matters more than who performed the action—and add "by …" only when naming the doer adds key information.',
    visual: {
      kind: 'passive_voice',
      activeExample: 'My grandmother founded the studio in 1988.',
      passiveExample: 'The studio was founded in 1988 by my grandmother.',
      presentFormula: 'am / is / are + past participle (V3)',
      presentExample: 'Every mug is shaped by hand, and clay scraps are recycled.',
      pastFormula: 'was / were + past participle (V3)',
      pastExample: 'The frame was repainted, and the gears were invented years ago.',
      watchOut: [
        { bad: 'Every mug is shape by hand', good: 'Every mug is shaped by hand' },
        { bad: 'Old bikes is restored here', good: 'Old bikes are restored here' },
        { bad: 'The bridge was build in 1924', good: 'The bridge was built in 1924' },
        { bad: 'The gears was invented early', good: 'The gears were invented early' },
      ],
    },
    rules: {
      A: {
        title: 'Present Simple Passive — Processes, Crafts & Regular Facts',
        formula: 'singular: is + V3  |  plural: are + V3  |  negative: isn’t / aren’t + V3',
        examples: [
          'Every mug is shaped by hand, dried slowly, and baked inside a hot kiln.',
          'Broken scraps of clay are recycled into fresh batches every week.',
          'Classic steel bicycles are built to last for decades.',
        ],
        wrongHint: 'Rule A: Present Passive uses "is + V3" (singular) or "are + V3" (plural) for regular processes and facts.',
        noticeWrongHint: 'Look again: "is / are + past participle (V3)" describes how something is regularly made or done (Rule A).',
      },
      B: {
        title: 'Past Simple Passive — Finished History + Optional "by …"',
        formula: 'singular: was + V3  |  plural: were + V3  (+ by + doer only when important)',
        examples: [
          'Our studio was founded in 1988 by my grandmother.',
          'The rusty steel frame was stripped, cleaned, and repainted in deep blue.',
          'Many of today’s finest bicycle gears were invented over seventy years ago.',
        ],
        wrongHint: 'Rule B: Past Passive uses "was + V3" (singular) or "were + V3" (plural) for finished past actions—always use the V3 past participle!',
        noticeWrongHint: 'Look again: "was / were + past participle (V3)" describes a completed past event (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Match singular vs. plural "be" to the NEW subject:',
        body: '"Every mug IS inspected" (singular) vs. "Old bicycles ARE restored" (plural); "The frame WAS painted" vs. "The gears WERE invented".',
      },
      {
        lead: 'Always use the V3 Past Participle (never base verb):',
        body: 'Regular verbs take "-ed" ("shaped", "inspected", "polished"). Watch key irregular V3s: build → built, make → made, bring → brought, write → written, grow → grown, sell → sold.',
      },
    ],
    highlightButton: 'Highlight passive voice verbs in the text',
    highlightRegex:
      /\b(are created|were built|is shaped|is rushed|is dried|is baked|is brushed|is fired|was founded|is still used|are recycled|is wrapped|is carefully inspected|are built|are cared for|are restored|was brought|was stripped|was tightened|were invented|are still admired|is completely rebuilt|is tested|is returned)\b/g,
    noticePrompt: 'Does each sentence use Rule A (Present Passive: is / are + V3) or Rule B (Past Passive: was / were + V3)?',
    notice: [
      { sentence: 'Every ceramic mug is shaped by hand from local Vermont clay.', rule: 'A' },
      { sentence: 'Claire’s pottery studio was founded in 1988 by her grandmother.', rule: 'B' },
      { sentence: 'Even broken scraps of clay are recycled into fresh batches.', rule: 'A' },
      { sentence: 'Many classic bicycle gears were invented over seventy years ago.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Every ceramic mug is shape by hand in Vermont.', 'Every ceramic mug is shaped by hand in Vermont.'], answer: 1, rule: 'A' },
      { options: ['Our pottery studio was founded in 1988 by my grandmother.', 'Our pottery studio were founded in 1988 by my grandmother.'], answer: 0, rule: 'B' },
      { options: ['Broken clay scraps is recycled into fresh batches.', 'Broken clay scraps are recycled into fresh batches.'], answer: 1, rule: 'A' },
      { options: ['Last month, a 1974 touring bike was brought in by a retired teacher.', 'Last month, a 1974 touring bike was bring in by a retired teacher.'], answer: 0, rule: 'B' },
      { options: ['Many classic gears were invented over seventy years ago.', 'Many classic gears was invented over seventy years ago.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Present or Past Passive mistake in each sentence',
    rewriteHint: 'Match singular/plural (is/are or was/were) to the subject and always use the V3 past participle. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Every ceramic cup is bake inside a hot kiln.', word: 'fix', answers: ['Every ceramic cup is baked inside a hot kiln.'], rule: 'A' },
      { sentence: 'Old steel bicycles is restored in Rafael’s Philadelphia shop.', word: 'fix', answers: ["Old steel bicycles are restored in Rafael's Philadelphia shop."], rule: 'A' },
      { sentence: 'The workshop was found in 1988 by Claire’s grandmother.', word: 'fix', answers: ["The workshop was founded in 1988 by Claire's grandmother."], rule: 'B' },
      { sentence: 'The rusty bike frame was build in 1974.', word: 'fix', answers: ['The rusty bike frame was built in 1974.'], rule: 'B' },
      { sentence: 'Many fine bicycle gears was invented seventy years ago.', word: 'fix', answers: ['Many fine bicycle gears were invented seventy years ago.'], rule: 'B' },
      { sentence: 'Before wrapping, each rim is carefully inspect and polished.', word: 'fix', answers: ['Before wrapping, each rim is carefully inspected and polished.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence in Present Passive or Past Passive',
    verbFormHint: 'Use "is / are + V3" for regular processes today, and "was / were + V3" for finished past events.',
    verbForm: [
      { before: 'In Claire’s studio, every bowl', hint: 'present · shape', after: 'by hand from local clay.', answers: ['is shaped'], rule: 'A' },
      { before: 'Broken scraps of clay', hint: 'present · recycle', after: 'into fresh batches every week.', answers: ['are recycled'], rule: 'A' },
      { before: 'The Vermont pottery studio', hint: 'past · found', after: 'in 1988 by Claire’s grandmother.', answers: ['was founded'], rule: 'B' },
      { before: 'Last month, a 1974 touring bike', hint: 'past · bring', after: 'into Rafael’s shop by a retired teacher.', answers: ['was brought'], rule: 'B' },
      { before: 'Many smart bicycle gears', hint: 'past · invent', after: 'more than seventy years ago.', answers: ['were invented'], rule: 'B' },
      { before: 'Once a bike is polished, it', hint: 'present · test', after: 'on a quiet street before pickup.', answers: ['is tested'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the passive questions',
    questionsHint: 'Put "is / are" (Present Passive) or "was / were" (Past Passive) right before the subject, followed by the V3 past participle.',
    questionsWrongHint: 'Remember: "is / are + subject + V3" for Present Passive, and "was / were + subject + V3" for Past Passive.',
    questions: [
      { before: 'How', hint: 'present · every mug / bake', after: 'after it dries for three days?', answers: ['is every mug baked'], answerLine: 'It is baked inside a hot ceramic kiln.' },
      { before: 'When', hint: 'past · the Vermont studio / found', after: 'by Claire’s grandmother?', answers: ['was the Vermont studio founded'], answerLine: 'It was founded in 1988.' },
      { before: 'Where', hint: 'present · old steel bikes / restore', after: 'in Philadelphia?', answers: ['are old steel bikes restored'], answerLine: 'They are restored in Rafael’s small neighborhood shop.' },
      { before: 'What color', hint: 'past · the steel frame / repaint', after: 'last month?', answers: ['was the steel frame repainted'], answerLine: 'It was repainted in deep blue.' },
      { before: 'When', hint: 'past · those classic gears / invent', after: 'originally?', answers: ['were those classic gears invented'], answerLine: 'They were invented over seventy years ago.' },
    ],
    wordBank: ['craft', 'clay', 'recycle', 'inspect', 'restore', 'invent'],
    vocabGaps: [
      { before: 'Shaping ceramic bowls on a wheel is a peaceful traditional', after: '.', answers: ['craft'] },
      { before: 'Claire digs and mixes smooth local', after: 'before throwing each mug.', answers: ['clay'] },
      { before: 'Workshops that', after: 'glass, metal, and paper scraps cut down on waste.', answers: ['recycle'] },
      { before: 'Before shipping an order, workers carefully', after: 'every surface for cracks.', answers: ['inspect'] },
      { before: 'Rafael loves to', after: 'vintage touring bikes so they ride like new again.', answers: ['restore'] },
      { before: 'Smart mechanics helped', after: 'durable bicycle gears more than seventy years ago.', answers: ['invent'] },
    ],
    order: [
      { words: ['is shaped', 'Every mug', 'from local clay', 'by hand'], answer: ['Every mug', 'is shaped', 'by hand', 'from local clay'], end: '.', rule: 'A' },
      { words: ['was founded', 'The studio', 'by my grandmother', 'in 1988'], answer: ['The studio', 'was founded', 'in 1988', 'by my grandmother'], end: '.', rule: 'B' },
      { words: ['are recycled', 'Broken clay scraps', 'into fresh batches', 'every week'], answer: ['Broken clay scraps', 'are recycled', 'into fresh batches', 'every week'], end: '.', rule: 'A' },
      { words: ['were', 'When', 'those bicycle gears', 'invented'], answer: ['When', 'were', 'those bicycle gears', 'invented'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: How Something You Love Is Made or Was Built',
    topicTitle: 'How Something You Love Is Made or Was Built',
    goalSummary:
      'Chat for 3–5 short turns describing a favorite handmade item, local food, or historic landmark—how it is made/cared for today AND when/how it was built or invented in the past. Use at least 3 Passive Voice forms — including BOTH Rule A (Present Passive: is/are + V3) AND Rule B (Past Passive: was/were + V3) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about craft, history, and how things are made. First question: tell me about a favorite object, dish, or famous landmark—how is it made, grown, or cared for today?',
    openingAudio: '/audio/day17/coach_open.mp3',
    prompt: 'Chat with your AI coach about how something is made or was built using Present Passive (is/are + V3) and Past Passive (was/were + V3).',
    intent: 'process',
    placeholder: 'Type or speak a full sentence, e.g. Traditional pottery is shaped from local clay, and our city’s main bridge was built in 1924…',
    grammarRequirement: 'Use at least 3 Passive Voice forms — including BOTH Rule A (Present Passive: is/are + V3) AND Rule B (Past Passive: was/were + V3).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Passive voice (is/are & was/were + V3)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'passive form',
    ideas: [
      'Traditional ceramic bowls are shaped from local clay, baked in a hot kiln, and carefully inspected by hand.',
      'In my hometown, classic wooden violins are restored by local craftspeople instead of made in a factory.',
      'Our favorite stone bridge was built over a hundred years ago and was repainted by city workers last summer.',
      'Old metal frames are recycled and polished so useful designs invented decades ago still last today.',
    ],
    example:
      'One local craft I truly admire is handmade pottery. Every cup is shaped from smooth clay, dried slowly, and baked inside a hot kiln—nothing is rushed in a loud factory. Each rim is inspected and polished before it is sold. In my city, our historic market hall was built in 1912 by local stoneworkers, and the old roof was restored three years ago so it can still be enjoyed by families every weekend.',
  },
};
