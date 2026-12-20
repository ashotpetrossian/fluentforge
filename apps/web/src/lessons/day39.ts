/**
 * Day 39 — "The More You Practice, the Easier It Gets" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 4. 100% original text (~255 running words), American spelling, international names
 * only (Mei-Ling Zhou, Caleb Wright), zero vocabulary or grammar overlap with Days 1–38.
 */
import type { LessonDefinition } from './types';

export const DAY39: LessonDefinition = {
  id: 'day-39',
  day: 39,
  title: 'The More You Practice, the Easier It Gets',
  cardSubtitle: 'Skill mastery & rhythm · Double Comparatives (The more…, the easier…) & Equal / Modified Comparisons (as…as, far/much)',
  grammarTopic: 'Double Comparatives & Equal Comparisons: The + comp…, the + comp… & (not) as…as / far / much + comp',
  vocabLead: 'Focused B1 words for mastering physical and artistic skills—building stamina, precision, rhythm, and effortless fluency through steady practice. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'fluency', meaning: 'smooth, confident ease in performing a language, art, or complex skill', example: 'Calm daily drills build real brushstroke fluency faster than rushed sessions.', audio: '/audio/day39/v0.mp3' },
    { word: 'rhythm', meaning: 'a steady, repeated timing or beat that keeps movement flowing smoothly', example: 'The cleaner a rowing crew’s rhythm stays, the easier long races feel.', audio: '/audio/day39/v1.mp3' },
    { word: 'balance', meaning: 'even steadiness and harmony so nothing feels too heavy or rushed', example: 'Consistent practice brings noticeable balance to every handwritten page.', audio: '/audio/day39/v2.mp3' },
    { word: 'precision', meaning: 'careful accuracy in small details and exact movements', example: 'In calligraphy, patience is just as important as precision.', audio: '/audio/day39/v3.mp3' },
    { word: 'patience', meaning: 'the calm willingness to keep working steadily without rushing results', example: 'The more patience beginners show in week one, the steadier their lines look.', audio: '/audio/day39/v4.mp3' },
    { word: 'stamina', meaning: 'physical or mental staying power to keep going through a long effort', example: 'Good timing is almost as valuable as physical stamina on a two-kilometer course.', audio: '/audio/day39/v5.mp3' },
    { word: 'technique', meaning: 'a specific, well-practiced method for doing a skilled task well', example: 'Down at the boathouse, smart technique always beats raw force.', audio: '/audio/day39/v6.mp3' },
    { word: 'consistent', meaning: 'steady and dependable in quality or habit day after day', example: 'Short, consistent mornings are far more effective than one tiring weekend session.', audio: '/audio/day39/v7.mp3' },
    { word: 'effortless', meaning: 'looking smooth, light, and natural because of careful practice', example: 'After two months of practice, every ink curve begins to feel effortless.', audio: '/audio/day39/v8.mp3' },
    { word: 'noticeable', meaning: 'clear and easy to see or recognize as a real change', example: 'Within three weeks, the crew’s smoother glide became noticeable from shore.', audio: '/audio/day39/v9.mp3' },
  ],

  match: ['fluency', 'precision', 'stamina', 'technique', 'consistent', 'effortless'],
  matchMeaningOrder: ['stamina', 'effortless', 'fluency', 'technique', 'consistent', 'precision'],

  text: [
    {
      heading: null,
      text: 'Real mastery rarely happens overnight—two things grow together step by step. English shows cause-and-effect scaling with "The + comparative …, the + comparative …", and makes sharp, fair comparisons using "as … as" and intensifiers like "far" or "much".',
      audio: '/audio/day39/intro.mp3',
    },
    {
      heading: 'Mei-Ling Zhou, 36, calligraphy teacher, San Francisco',
      text: '\u201CIn my San Francisco calligraphy studio, beginners often worry their hands shake when dipping bamboo pens into dark ink. I always smile and remind them: the more calmly you breathe, the steadier each brushstroke becomes. Brushwork is not as difficult as it looks once your wrist relaxes. In fact, patience is just as important as precision when you are building visual fluency. The slower students trace the basic curves during week one, the faster their lines turn smooth and effortless by month two. Daily ten-minute sessions are far more effective than one long Sunday marathon, and consistent practice brings noticeable balance to every page.\u201D',
      audio: '/audio/day39/meiling.mp3',
    },
    {
      heading: 'Caleb Wright, 31, rowing coach, Cambridge',
      text: '\u201CDown at our Charles River boathouse in Cambridge, crews quickly discover that smart technique beats raw force. The harder eight rowers pull out of sync, the slower the shell actually moves. On the other hand, the cleaner our rhythm stays, the easier long races feel\u2014even when wind pushes against every wooden oar. Good timing is almost as valuable as physical stamina on a two-kilometer course. A relaxed crew glides much more smoothly and far faster than a tense one. When teammates stay consistent morning after morning, their progress becomes noticeable within weeks, and the more they trust the rhythm, the closer their boat feels to flying.\u201D',
      audio: '/audio/day39/caleb.mp3',
    },
  ],

  helpfulWords: [
    { word: 'oar', meaning: 'a long wooden or carbon pole with a flat blade used to row a boat through water' },
    { word: 'brushstroke', meaning: 'one smooth single mark made by drawing a brush or calligraphy pen across paper' },
    { word: 'ink', meaning: 'colored liquid used in pens and brushes for writing or drawing' },
    { word: 'boathouse', meaning: 'a riverside building where rowing shells and oars are stored and launched' },
  ],

  trueFalse: [
    { statement: 'Mei-Ling tells beginners that breathing more calmly makes each brushstroke steadier.', answer: true, why: '\u201CI always smile and remind them: the more calmly you breathe, the steadier each brushstroke becomes.\u201D' },
    { statement: 'Mei-Ling believes one long Sunday marathon is far more effective than daily ten-minute sessions.', answer: false, why: '\u201CDaily ten-minute sessions are far more effective than one long Sunday marathon, and consistent practice brings noticeable balance to every page.\u201D' },
    { statement: 'In Mei-Ling’s studio, patience is considered just as important as precision.', answer: true, why: '\u201CIn fact, patience is just as important as precision when you are building visual fluency.\u201D' },
    { statement: 'Caleb says rowing harder out of sync makes the boat move much faster.', answer: false, why: '\u201CThe harder eight rowers pull out of sync, the slower the shell actually moves.\u201D' },
    { statement: 'Caleb explains that a relaxed rowing crew glides much more smoothly and far faster than a tense one.', answer: true, why: '\u201CA relaxed crew glides much more smoothly and far faster than a tense one.\u201D' },
  ],

  choice: [
    {
      question: 'According to Mei-Ling, what happens when students trace basic curves more slowly during week one?',
      options: [
        'Their hands shake more when dipping bamboo pens into ink.',
        'Their lines turn smooth and effortless faster by month two.',
        'They need twice as much ink for every page.',
      ],
      answer: 1,
      why: '\u201CThe slower students trace the basic curves during week one, the faster their lines turn smooth and effortless by month two.\u201D',
    },
    {
      question: 'What does Caleb say about good timing on a two-kilometer rowing course?',
      options: [
        'It is almost as valuable as physical stamina.',
        'It matters far less than pulling with raw force.',
        'It only helps when there is zero wind on the river.',
      ],
      answer: 0,
      why: '\u201CGood timing is almost as valuable as physical stamina on a two-kilometer course.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Double Comparatives & Equal / Modified Comparisons',
    subtitle: 'Connect two rising or falling trends with "The + comparative …, the + comparative …", keep the BASE adjective inside "(not) as … as", and intensify comparatives with "far" or "much" (never "more + -er")!',
    visual: {
      kind: 'double_comparatives',
      doubleExample: 'The more you practice, the easier it gets.',
      asAsExample: 'Patience is just as important as precision.',
      modifierExample: 'far faster  ·  much more smoothly',
      watchOut: [
        { bad: 'More you row, faster you go.', good: 'The more you row, the faster you go.' },
        { bad: 'This curve is as easier as that.', good: 'This curve is as easy as that.' },
        { bad: 'She is more faster than before.', good: 'She is far faster than before.' },
        { bad: 'It’s not as heavy than it looks.', good: 'It’s not as heavy as it looks.' },
      ],
    },
    rules: {
      A: {
        title: 'Double Comparatives — Cause-and-Effect Scaling (The + comp…, the + comp…)',
        formula: 'The + comparative (+ subject + verb), the + comparative (+ subject + verb)   — ALWAYS keep both "the"s!',
        examples: [
          'The more calmly you breathe, the steadier each brushstroke becomes.',
          'The slower students trace basic curves, the faster their lines turn effortless.',
          'The cleaner our rhythm stays, the easier long races feel.',
        ],
        wrongHint: 'Rule A: start BOTH halves with "The + comparative" ("The more…, the easier…" / "The cleaner…, the smoother…") and never drop either "the".',
        noticeWrongHint: 'Look again: cause-and-effect scaling patterns starting with "The + comparative …, the + comparative …" follow Rule A.',
      },
      B: {
        title: 'Equal & Intensified Comparisons — (not / just / almost) as + BASE + as & far / much + comparative',
        formula: '(not / just / almost) as + BASE adj/adv + as   ·   far / much + comparative (NEVER "more faster" or "as easier as"!)',
        examples: [
          'Brushwork is not as difficult as it looks once your wrist relaxes. (BASE adjective + as)',
          'Patience is just as important as precision, and timing is almost as valuable as stamina.',
          'Daily practice is far more effective, and a relaxed crew glides much more smoothly.',
        ],
        wrongHint: 'Rule B: use the BASE adjective/adverb inside "as … as" (never "as easier as" or "as…than"), and intensify comparatives with "far / much" (never "more + -er"!).',
        noticeWrongHint: 'Look again: equal comparisons ("as … as", "just as", "almost as") and "far / much + comparative" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never combine "more" with an "-er" adjective!',
        body: 'To make a short comparative stronger, use "much", "far", or "a lot": "far faster", "much easier", "a lot steadier" — NEVER "more faster" or "more easier"!',
      },
      {
        lead: 'Two "as"s in equal comparisons—never "than"!',
        body: 'Write "not as difficult AS it looks" and "just as vital AS strength"—never "as difficult than". Use "than" only after a comparative ("far more effective than", "faster than").',
      },
    ],
    highlightButton: 'Highlight double & equal comparisons in the text',
    highlightRegex:
      /\b([Tt]he more calmly|the steadier|not as difficult as|just as important as|The slower|the faster|far more effective than|The harder|the slower|the cleaner|the easier|almost as valuable as|much more smoothly|far faster than|the more they trust|the closer)\b/g,
    noticePrompt: 'Does each sentence use Rule A (Double Comparative: The + comp…, the + comp…) or Rule B (Equal / Intensified Comparison: as…as / far / much + comp)?',
    notice: [
      { sentence: 'The cleaner our rhythm stays, the easier long races feel.', rule: 'A' },
      { sentence: 'Patience is just as important as precision when building fluency.', rule: 'B' },
      { sentence: 'The slower students trace the curves, the faster their lines turn effortless.', rule: 'A' },
      { sentence: 'A relaxed crew glides much more smoothly and far faster than a tense one.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['More calmly you breathe, steadier each brushstroke becomes.', 'The more calmly you breathe, the steadier each brushstroke becomes.'], answer: 1, rule: 'A' },
      { options: ['Brushwork is not as difficult as it looks once you relax.', 'Brushwork is not as more difficult as it looks once you relax.'], answer: 0, rule: 'B' },
      { options: ['A relaxed crew glides far faster than a tense crew.', 'A relaxed crew glides more faster than a tense crew.'], answer: 0, rule: 'B' },
      { options: ['The harder rowers pull out of sync, the slower the shell moves.', 'The hardest rowers pull out of sync, the slowest the shell moves.'], answer: 0, rule: 'A' },
      { options: ['Good timing is almost as valuable than physical stamina.', 'Good timing is almost as valuable as physical stamina.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the comparison mistake in each sentence',
    rewriteHint: 'Keep both "the"s in double comparatives, use the base form inside "as … as", and use "far / much" instead of "more + -er". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'More you practice daily, easier calligraphy gets.', word: 'fix', answers: ['The more you practice daily, the easier calligraphy gets.'], rule: 'A' },
      { sentence: 'The cleaner our rhythm stays, the most easy long races feel.', word: 'fix', answers: ['The cleaner our rhythm stays, the easier long races feel.'], rule: 'A' },
      { sentence: 'The consistent you stay, the noticeable your progress becomes.', word: 'fix', answers: ['The more consistent you stay, the more noticeable your progress becomes.'], rule: 'A' },
      { sentence: 'Holding a bamboo pen is not as harder as it looks.', word: 'fix', answers: ['Holding a bamboo pen is not as hard as it looks.'], rule: 'B' },
      { sentence: 'Our rowing boat moves more faster when everyone stays relaxed.', word: 'fix', answers: ['Our rowing boat moves far faster when everyone stays relaxed.', 'Our rowing boat moves much faster when everyone stays relaxed.'], rule: 'B' },
      { sentence: 'Patience is just as important than precision in the studio.', word: 'fix', answers: ['Patience is just as important as precision in the studio.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each double or equal comparison',
    verbFormHint: 'Use "the + comparative", "(not/just/almost) as + base + as", or "far / much + comparative".',
    verbForm: [
      { before: 'The more calmly you breathe,', hint: 'steady · double comp', after: 'each brushstroke becomes.', answers: ['the steadier'], rule: 'A' },
      { before: '', hint: 'slow · double comp', after: 'beginners trace basic curves, the faster they build fluency.', answers: ['The slower'], rule: 'A' },
      { before: 'The more teammates trust the rhythm,', hint: 'smooth · double comp', after: 'the boat glides across the water.', answers: ['the smoother', 'the more smoothly'], rule: 'A' },
      { before: 'Calligraphy is not', hint: 'difficult · equal comp', after: 'it looks once your wrist relaxes.', answers: ['as difficult as'], rule: 'B' },
      { before: 'In rowing, clean technique is almost', hint: 'valuable · equal comp', after: 'pure physical stamina.', answers: ['as valuable as'], rule: 'B' },
      { before: 'Ten minutes every morning is', hint: 'far / effective', after: 'than one exhausting Sunday marathon.', answers: ['far more effective'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the coaching tips with comparisons',
    questionsHint: 'Read each question and complete the answer using a double comparative or equal/modified comparison.',
    questionsWrongHint: 'Remember: "The + comparative…, the + comparative…" (Rule A) and "as + base + as" / "far/much + comparative" (Rule B).',
    questions: [
      { before: 'Does practice really help? — Yes! The more you practice,', hint: 'easy · double comp', after: 'it gets.', answers: ['the easier'], answerLine: 'Yes! The more you practice, the easier it gets.' },
      { before: 'Is precision more important than patience? — No, patience is', hint: 'just / important', after: 'precision.', answers: ['just as important as'], answerLine: 'No, patience is just as important as precision.' },
      { before: 'What happens if rowers pull out of sync? — The harder they pull,', hint: 'slow · double comp', after: 'the boat moves.', answers: ['the slower'], answerLine: 'The harder they pull, the slower the boat moves.' },
      { before: 'Is rowing a heavy wooden oar difficult? — It is not', hint: 'hard / looks', after: 'once you find your balance.', answers: ['as hard as it looks'], answerLine: 'It is not as hard as it looks once you find your balance.' },
      { before: 'How does a relaxed crew compare to a tense crew? — They glide', hint: 'much / smoothly', after: 'across the river.', answers: ['much more smoothly'], answerLine: 'They glide much more smoothly across the river.' },
    ],
    wordBank: ['fluency', 'precision', 'stamina', 'technique', 'consistent', 'effortless'],
    vocabGaps: [
      { before: 'Short daily speaking drills build real English', after: 'faster than rare cramming.', answers: ['fluency'] },
      { before: 'Drawing fine ink lines takes steady', after: 'and a relaxed wrist.', answers: ['precision'] },
      { before: 'Two-kilometer river races test both teamwork and physical', after: '.', answers: ['stamina'] },
      { before: 'Caleb teaches young rowers that clean', after: 'beats raw muscle every time.', answers: ['technique'] },
      { before: 'Staying', after: 'for fifteen minutes a day beats working hard only once a month.', answers: ['consistent'] },
      { before: 'When eight oars move in harmony, the whole boat looks light and', after: '.', answers: ['effortless'] },
    ],
    order: [
      { words: ['the easier', 'The more', 'it gets', 'you practice,'], answer: ['The more', 'you practice,', 'the easier', 'it gets'], end: '.', rule: 'A' },
      { words: ['the steadier', 'you breathe,', 'The more calmly', 'your hand stays'], answer: ['The more calmly', 'you breathe,', 'the steadier', 'your hand stays'], end: '.', rule: 'A' },
      { words: ['as important', 'is just', 'as precision', 'Patience'], answer: ['Patience', 'is just', 'as important', 'as precision'], end: '.', rule: 'B' },
      { words: ['glides', 'A relaxed crew', 'than a tense one', 'far faster'], answer: ['A relaxed crew', 'glides', 'far faster', 'than a tense one'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: How a Skill Gets Easier Over Time',
    topicTitle: 'How a Skill Gets Easier Over Time',
    goalSummary:
      'Chat for 3–5 short turns about a skill you are building (English, music, sports, cooking, or craft)—explaining what grows easier with practice and comparing good habits with bad ones. Use at least 3 Day 39 forms — including BOTH Rule A (The + comparative…, the + comparative…) AND Rule B ((not/just/almost) as + base + as or far/much + comparative) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about how real skills improve step by step. First question: tell me about a skill you practice—how does it follow "the more…, the easier…", and what habit is just as important as talent or far more effective than rushing?',
    openingAudio: '/audio/day39/coach_open.mp3',
    prompt: 'Chat with your AI coach about mastering a skill using double comparatives (Rule A) and equal / modified comparisons (Rule B).',
    intent: 'comparison',
    placeholder: 'Type or speak a full sentence, e.g. The more consistently I practice speaking, the more effortless my fluency feels, and patience is just as vital as precision…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (The + comp…, the + comp…) AND Rule B (as…as or far/much + comp).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Double & equal comparisons',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'comparison structure',
    ideas: [
      'The more consistently I practice English aloud, the more effortless my rhythm and fluency become.',
      'Learning clean technique is not as intimidating as it looks once you slow down with patience.',
      'Short daily drills are far more effective than cramming on Sunday, and progress is noticeable within weeks.',
      'Good balance and steady stamina are just as valuable as raw speed when learning a new sport.',
    ],
    example:
      'I’ve been practicing watercolor painting and English speaking this year, and the more consistently I show up, the easier both feel. At first, brush control looked tricky, yet it is not as difficult as it seems once you relax your hand. In fact, patience is just as important as precision when you want clean technique. Twenty focused minutes every evening are far more effective than one exhausted weekend session. The calmer my rhythm stays, the more noticeable and effortless my progress becomes!',
  },
};
