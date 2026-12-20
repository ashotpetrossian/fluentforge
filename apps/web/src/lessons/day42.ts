/**
 * Day 42 — "What Really Counts Is Showing Up" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 7 (Week 6 Finale before Week 6 Checkpoint Quiz). 100% original text (~255 running words),
 * American spelling, international names only (Yuna Kim, Arthur Mendes), zero vocabulary or grammar
 * overlap with Days 1–41.
 */
import type { LessonDefinition } from './types';

export const DAY42: LessonDefinition = {
  id: 'day-42',
  day: 42,
  title: 'What Really Counts Is Showing Up',
  cardSubtitle: 'Community, purpose & clarity · Cleft Sentences for Natural Emphasis (What-Clefts & It-Clefts)',
  grammarTopic: 'Cleft Sentences for Natural Emphasis: What-Clefts (What really helps is…) & It-Clefts (It was … who / that…)',
  vocabLead: 'Thoughtful B1 words for expressing what truly matters—genuine connection, creative spark, clear emphasis, and fulfilling community work. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'emphasis', meaning: 'special focus or stress placed on one idea so listeners notice it right away', example: 'Cleft sentences place clear emphasis on the single detail you want heard most.', audio: '/audio/day42/v0.mp3' },
    { word: 'stand out', meaning: 'to be noticeably distinct, memorable, or impressive compared to the rest', example: 'Handwritten staff notes help Arthur’s small bookstore stand out immediately.', audio: '/audio/day42/v1.mp3' },
    { word: 'matter', meaning: 'to be truly important or meaningful in life or work', example: 'What matters most at the core of our choir is welcoming every newcomer.', audio: '/audio/day42/v2.mp3' },
    { word: 'inspire', meaning: 'to fill someone with fresh motivation, courage, or creative energy', example: 'It was a thoughtful teacher who first inspired Yuna to lead a community choir.', audio: '/audio/day42/v3.mp3' },
    { word: 'genuine', meaning: 'real, honest, and sincere rather than forced or pretend', example: 'Readers quickly recognize genuine recommendations written with care.', audio: '/audio/day42/v4.mp3' },
    { word: 'core', meaning: 'the central, most essential heart of an idea, habit, or community', example: 'At its core, singing together every Tuesday builds quiet confidence.', audio: '/audio/day42/v5.mp3' },
    { word: 'clarity', meaning: 'clearness of thought, purpose, or speech that makes ideas easy to grasp', example: 'Starting a sentence with "What helps most is…" gives your opinion real clarity.', audio: '/audio/day42/v6.mp3' },
    { word: 'spark', meaning: 'to suddenly start or ignite lively interest, warmth, or conversation', example: 'A single favorite book note can spark a friendly chat across the bookshelf.', audio: '/audio/day42/v7.mp3' },
    { word: 'bond', meaning: 'a close, lasting connection of trust and friendship between people', example: 'Weekly choir rehearsals build a genuine bond among neighbors of all ages.', audio: '/audio/day42/v8.mp3' },
    { word: 'fulfilling', meaning: 'bringing deep, quiet satisfaction because your effort feels meaningful', example: 'Watching a child find a favorite story makes bookstore work deeply fulfilling.', audio: '/audio/day42/v9.mp3' },
  ],

  match: ['emphasis', 'stand out', 'inspire', 'genuine', 'clarity', 'fulfilling'],
  matchMeaningOrder: ['genuine', 'fulfilling', 'emphasis', 'clarity', 'stand out', 'inspire'],

  text: [
    {
      heading: null,
      text: 'Sometimes you want to shine a bright spotlight on the single detail that matters most. English speakers add natural emphasis using "What"-clefts ("What really counts is…") and "It"-clefts ("It was my neighbor who…") to give their ideas real clarity and warmth.',
      audio: '/audio/day42/intro.mp3',
    },
    {
      heading: 'Yuna Kim, 32, community choir leader, Tacoma',
      text: '\u201CWhen people join our Tacoma community choir, they often worry about hitting every high note perfectly. I tell them on night one: what really counts is showing up with genuine warmth. It isn\u2019t perfect pitch that builds a joyful chorus\u2014it\u2019s steady Tuesday rehearsal that turns strangers into friends. What I love most is watching shy newcomers stand out with confidence by winter. Actually, it was my retired neighbor who first invited me to lead a small singing circle five years ago. What surprised me was how quickly shared songs spark a lasting bond. At its core, making music together feels deeply fulfilling.\u201D',
      audio: '/audio/day42/yuna.mp3',
    },
    {
      heading: 'Arthur Mendes, 38, independent bookstore founder, Richmond',
      text: '\u201COpening an independent bookstore in Richmond taught me which small touches truly matter to readers. What helps our shop stand out isn\u2019t a giant catalog\u2014what really inspires visitors is a handwritten staff note tucked on a wooden bookshelf. It\u2019s those genuine recommendations that spark lively conversations by the counter. Years ago, it was a quiet epilogue in a borrowed novel that convinced me to open these doors. What matters most at the core of our work is clarity and care. People remember the emphasis we put on listening, and watching a child discover a favorite story is what makes every long day fulfilling.\u201D',
      audio: '/audio/day42/arthur.mp3',
    },
  ],

  helpfulWords: [
    { word: 'choir', meaning: 'an organized group of singers who practice and perform songs together' },
    { word: 'rehearsal', meaning: 'a regular group practice session held before a public concert or show' },
    { word: 'bookshelf', meaning: 'a wooden or metal frame of shelves holding books for display or storage' },
    { word: 'epilogue', meaning: 'a short closing section at the end of a book reflecting on what happens next' },
  ],

  trueFalse: [
    { statement: 'Yuna tells new choir members that hitting every high note perfectly matters more than showing up warmly.', answer: false, why: '\u201CI tell them on night one: what really counts is showing up with genuine warmth. It isn\u2019t perfect pitch that builds a joyful chorus\u2014it\u2019s steady Tuesday rehearsal that turns strangers into friends.\u201D' },
    { statement: 'Yuna’s retired neighbor first invited her to lead a small singing circle five years ago.', answer: true, why: '\u201CActually, it was my retired neighbor who first invited me to lead a small singing circle five years ago.\u201D' },
    { statement: 'Yuna was surprised by how quickly shared songs spark a lasting bond.', answer: true, why: '\u201CWhat surprised me was how quickly shared songs spark a lasting bond.\u201D' },
    { statement: 'Arthur believes a giant catalog is the main thing that helps his Richmond bookstore stand out.', answer: false, why: '\u201CWhat helps our shop stand out isn\u2019t a giant catalog\u2014what really inspires visitors is a handwritten staff note tucked on a wooden bookshelf.\u201D' },
    { statement: 'A quiet epilogue in a borrowed novel originally convinced Arthur to open his independent bookstore.', answer: true, why: '\u201CYears ago, it was a quiet epilogue in a borrowed novel that convinced me to open these doors.\u201D' },
  ],

  choice: [
    {
      question: 'According to Yuna, what turns strangers into friends in her Tacoma choir?',
      options: [
        'Auditioning solo on the first night.',
        'Steady Tuesday rehearsal and showing up with genuine warmth.',
        'Practicing silently at home without joining a group.',
      ],
      answer: 1,
      why: '\u201CIt isn\u2019t perfect pitch that builds a joyful chorus\u2014it\u2019s steady Tuesday rehearsal that turns strangers into friends.\u201D',
    },
    {
      question: 'What sparks lively conversations by the counter in Arthur’s bookstore?',
      options: [
        'Genuine handwritten staff recommendations tucked on the wooden bookshelves.',
        'Loud background music played near the entrance.',
        'Weekly discounts on giant online catalogs.',
      ],
      answer: 0,
      why: '\u201C...what really inspires visitors is a handwritten staff note tucked on a wooden bookshelf. It\u2019s those genuine recommendations that spark lively conversations by the counter.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Cleft Sentences for Natural Emphasis (What-Clefts & It-Clefts)',
    subtitle: 'Put a clear spotlight on the exact idea, person, or reason that matters most: use "What + clause + is/was + focus" (Rule A) or "It is/was + focus + who/that + clause" (Rule B)!',
    visual: {
      kind: 'cleft_emphasis_map',
      whatFormula: 'What + subject + verb + is / was + focus',
      whatExample: 'What really counts is showing up together.',
      itFormula: 'It + is / was + focus + who / that + clause',
      itExample: 'It was my neighbor who inspired the choir.',
      watchOut: [
        { bad: 'What really counts showing up.', good: 'What really counts is showing up.' },
        { bad: 'That I love most is clarity.', good: 'What I love most is clarity.' },
        { bad: 'It was Arthur which inspired us.', good: 'It was Arthur who inspired us.' },
        { bad: 'What surprised me were his calm.', good: 'What surprised me was his calm.' },
      ],
    },
    rules: {
      A: {
        title: 'What-Clefts — Highlighting an Action, Feeling, or Core Truth',
        formula: 'What + clause + is / was + emphasized phrase (noun, -ing, or that-clause)   — NEVER drop "is / was"!',
        examples: [
          'What really counts is showing up with genuine warmth. (present truth → is)',
          'What I love most is watching shy newcomers stand out with confidence.',
          'What surprised me was how quickly shared songs spark a lasting bond. (past → was)',
        ],
        wrongHint: 'Rule A: start with "What …" (never "That …") and ALWAYS include the linking verb "is / was" right before the emphasized part!',
        noticeWrongHint: 'Look again: emphasis sentences built with "What … is / was …" follow Rule A.',
      },
      B: {
        title: 'It-Clefts — Putting a Spotlight on a Specific Person, Thing, or Contrast',
        formula: 'It is / isn’t / was / wasn’t + focused person/thing + who / that + rest of clause',
        examples: [
          'It was my retired neighbor who first invited me to lead a singing circle. (person → who / that)',
          'It isn’t perfect pitch that builds a joyful chorus—it’s steady Tuesday rehearsal that turns strangers into friends.',
          'It was a quiet epilogue in a borrowed novel that convinced me to open these doors. (thing → that)',
        ],
        wrongHint: 'Rule B: use "It is / was + focus + WHO (for a person) / THAT (for a person or thing) + rest of sentence"—never use "which" for a person!',
        noticeWrongHint: 'Look again: emphasis sentences built with "It is / isn’t / was + focus + who / that …" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Match tense and singular "is / was" in What-clefts:',
        body: 'When the focused idea is an action (-ing), an uncountable noun, or a whole clause, keep the verb singular: "What really helps IS practicing aloud" · "What surprised me WAS his calm clarity".',
      },
      {
        lead: 'Use "It isn’t X that… — it’s Y that…" for crystal-clear contrasts:',
        body: 'Native speakers love pairing negative + positive It-clefts to correct a myth gracefully: "It isn’t a huge catalog that makes our shop special—it’s genuine care that brings readers back."',
      },
    ],
    highlightButton: 'Highlight What-clefts & It-clefts in the text',
    highlightRegex:
      /\b(What really counts is|what really counts is|It isn[’']t perfect pitch that|it[’']s steady Tuesday rehearsal that|What I love most is|it was my retired neighbor who|What surprised me was|What helps our shop stand out|what really inspires visitors is|It[’']s those genuine recommendations that|it was a quiet epilogue in a borrowed novel that|What matters most at the core of our work is|what makes every long day fulfilling)\b/g,
    noticePrompt: 'Does each emphatic sentence use Rule A (What-Cleft: What … is / was …) or Rule B (It-Cleft: It is / was … who / that …)?',
    notice: [
      { sentence: 'What really counts is showing up with genuine warmth.', rule: 'A' },
      { sentence: 'It was my retired neighbor who first invited me to lead a singing circle.', rule: 'B' },
      { sentence: 'What surprised me was how quickly shared songs spark a lasting bond.', rule: 'A' },
      { sentence: 'It’s those genuine recommendations that spark lively conversations by the counter.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['What really counts showing up with genuine warmth.', 'What really counts is showing up with genuine warmth.'], answer: 1, rule: 'A' },
      { options: ['It was my retired neighbor who first invited me to lead the choir.', 'It was my retired neighbor which first invited me to lead the choir.'], answer: 0, rule: 'B' },
      { options: ['That I love most about Tacoma is Tuesday rehearsal.', 'What I love most about Tacoma is Tuesday rehearsal.'], answer: 1, rule: 'A' },
      { options: ['It isn’t perfect pitch that builds a chorus—it’s steady practice that does.', 'It isn’t perfect pitch what builds a chorus—it’s steady practice what does.'], answer: 0, rule: 'B' },
      { options: ['What surprised Yuna was how quickly songs sparked a lasting bond.', 'What surprised Yuna were how quickly songs sparked a lasting bond.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the cleft-sentence emphasis mistake in each line',
    rewriteHint: 'Start What-clefts with "What … is/was …" (keep "is/was"!) and use "who / that" (never "which" for people or "what") in It-clefts. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'That really matters in our bookstore is genuine clarity.', word: 'fix', answers: ['What really matters in our bookstore is genuine clarity.'], rule: 'A' },
      { sentence: 'What I love most watching shy newcomers gain confidence.', word: 'fix', answers: ['What I love most is watching shy newcomers gain confidence.'], rule: 'A' },
      { sentence: 'What surprised Arthur were how many readers read his notes.', word: 'fix', answers: ['What surprised Arthur was how many readers read his notes.'], rule: 'A' },
      { sentence: 'It was Yuna which inspired our Tuesday community choir.', word: 'fix', answers: ['It was Yuna who inspired our Tuesday community choir.', 'It was Yuna that inspired our Tuesday community choir.'], rule: 'B' },
      { sentence: 'It was a quiet epilogue what convinced Arthur to open his shop.', word: 'fix', answers: ['It was a quiet epilogue that convinced Arthur to open his shop.'], rule: 'B' },
      { sentence: 'It is steady rehearsal who turns strangers into close friends.', word: 'fix', answers: ['It is steady rehearsal that turns strangers into close friends.', "It's steady rehearsal that turns strangers into close friends."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each What-cleft or It-cleft cleanly',
    verbFormHint: 'Fill in the missing cleft opener, linking verb (is / was), or connector (who / that).',
    verbForm: [
      { before: '', hint: 'What-cleft · counts', after: 'is showing up consistently with genuine warmth.', answers: ['What really counts', 'What counts'], rule: 'A' },
      { before: 'What helps Arthur’s bookstore stand out', hint: 'be · present', after: 'handwritten staff notes on every shelf.', answers: ['is'], rule: 'A' },
      { before: 'What surprised Yuna five years ago', hint: 'be · past', after: 'how quickly group songs built a lasting bond.', answers: ['was'], rule: 'A' },
      { before: 'It was my retired neighbor', hint: 'person connector', after: 'first encouraged me to lead the singing group.', answers: ['who', 'that'], rule: 'B' },
      { before: 'It isn’t a giant catalog', hint: 'thing connector', after: 'inspires readers—it’s genuine human care.', answers: ['that'], rule: 'B' },
      { before: '', hint: 'It-cleft · past', after: 'a quiet epilogue in a borrowed novel that sparked Arthur’s dream.', answers: ['It was'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the reflective conversations using cleft emphasis',
    questionsHint: 'Add a natural What-cleft or It-cleft chunk to highlight the key point in each reply.',
    questionsWrongHint: 'Check Rule A ("What + clause + is/was") and Rule B ("It is/was + focus + who/that").',
    questions: [
      { before: 'What’s your favorite part of leading choir? —', hint: 'What I love most + be', after: 'watching shy singers find their voice.', answers: ['What I love most is'], answerLine: 'What I love most is watching shy singers find their voice.' },
      { before: 'Did a famous singer invite you to lead the group? — No,', hint: 'It / past / my neighbor', after: 'who first asked me.', answers: ['it was my neighbor', 'it was my retired neighbor'], answerLine: 'No, it was my neighbor who first asked me.' },
      { before: 'Did you expect strangers to bond so fast? — Not at all!', hint: 'What surprised me + be', after: 'how warm the very first Tuesday felt.', answers: ['What surprised me was'], answerLine: 'What surprised me was how warm the very first Tuesday felt.' },
      { before: 'Does a big catalog keep readers coming back? — No,', hint: 'It / present / genuine care', after: 'that makes our shop stand out.', answers: ["it's genuine care", 'it is genuine care'], answerLine: 'No, it’s genuine care that makes our shop stand out.' },
      { before: 'What keeps a long workday meaningful? —', hint: 'What really matters + be', after: 'seeing a child fall in love with a book.', answers: ['What really matters is', 'What matters is'], answerLine: 'What really matters is seeing a child fall in love with a book.' },
    ],
    wordBank: ['emphasis', 'stand out', 'inspire', 'genuine', 'clarity', 'fulfilling'],
    vocabGaps: [
      { before: 'Using a cleft sentence puts natural', after: 'on the single detail you want heard first.', answers: ['emphasis'] },
      { before: 'Thoughtful handwritten notes help a small neighborhood shop', after: 'immediately.', answers: ['stand out'] },
      { before: 'Passionate community leaders', after: 'quiet newcomers to try something brave.', answers: ['inspire'] },
      { before: 'Listeners always respond warmly to', after: 'curiosity and sincere kindness.', answers: ['genuine'] },
      { before: 'Speaking with calm', after: 'makes complex opinions effortless to follow.', answers: ['clarity'] },
      { before: 'Helping neighbors build a real bond through music feels deeply', after: '.', answers: ['fulfilling'] },
    ],
    order: [
      { words: ['is showing up', 'really counts', 'What', 'with genuine warmth'], answer: ['What', 'really counts', 'is showing up', 'with genuine warmth'], end: '.', rule: 'A' },
      { words: ['was how fast', 'What surprised me', 'sparked a bond', 'shared songs'], answer: ['What surprised me', 'was how fast', 'shared songs', 'sparked a bond'], end: '.', rule: 'A' },
      { words: ['who invited me', 'It was', 'to lead the choir', 'my retired neighbor'], answer: ['It was', 'my retired neighbor', 'who invited me', 'to lead the choir'], end: '.', rule: 'B' },
      { words: ['that makes', 'It’s steady practice', 'every rehearsal', 'truly fulfilling'], answer: ['It’s steady practice', 'that makes', 'every rehearsal', 'truly fulfilling'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: What Really Matters to You (Week 6 Finale)',
    topicTitle: 'What Really Matters to You',
    goalSummary:
      'Chat for 3–5 short turns celebrating what truly matters in your work, hobbies, or English learning journey—who inspired you and what keeps it fulfilling. Use at least 3 Day 42 clefts — including BOTH Rule A (What-Clefts: What I love most is… / What really counts is… / What surprised me was…) AND Rule B (It-Clefts: It was … who… / It’s … that…) — plus 2 lesson words.',
    openingMessage:
      'Hi! Welcome to our Week 6 Finale! Today let’s put natural emphasis on what truly matters to you. First question: thinking about your learning, work, or favorite hobby, what really counts most to you—and was there a specific person or moment that first inspired you?',
    openingAudio: '/audio/day42/coach_open.mp3',
    prompt: 'Chat with your AI coach about what truly matters and inspires you using What-clefts (Rule A) and It-clefts (Rule B).',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. What really counts is showing up with genuine curiosity, and it was a kind teacher who first inspired me…',
    grammarRequirement: 'Use at least 3 cleft forms — including BOTH Rule A (What … is / was …) AND Rule B (It is / was … who / that …).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'What-clefts & It-clefts',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'cleft emphasis form',
    ideas: [
      'What really counts in learning English is showing up every day with genuine curiosity.',
      'What surprised me most this month was how quickly steady practice built real clarity.',
      'It was a generous mentor who first inspired me to speak up without worrying about mistakes.',
      'It isn’t perfection that makes a community stand out—it’s a warm bond that makes life fulfilling.',
    ],
    example:
      'Looking back over the past six weeks, what really counts is showing up with genuine curiosity even on busy days. What surprised me most was how quickly daily speaking practice built real clarity and confidence. Years ago, it was a patient mentor who first inspired me to keep learning languages. Today, it’s small everyday conversations that spark the strongest bond with new people. At its core, sharing clear ideas across cultures is what makes this whole journey so deeply fulfilling!',
  },
};
