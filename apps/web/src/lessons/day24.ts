/**
 * Day 24 — "I've Been Working on It All Week" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 3. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Linnea Holm, Carlos Mendez),
 * zero vocabulary or grammar overlap with Days 1–23.
 */
import type { LessonDefinition } from './types';

export const DAY24: LessonDefinition = {
  id: 'day-24',
  day: 24,
  title: 'I’ve Been Working on It All Week',
  cardSubtitle: 'Creative effort vs. finished results · Present Perfect Continuous (have/has been + -ing) vs. Present Perfect Simple (have/has + V3)',
  grammarTopic: 'Present Perfect Continuous (Duration & Ongoing Effort) vs. Present Perfect Simple (Completed Results & Quantity)',
  vocabLead: 'Expressive Upper-B1 words for talking about steady creative work, visible progress, messy studios, and proud achievements. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'progress', meaning: 'forward movement or improvement toward finishing a goal or project', example: 'After three days on the ladder, real progress is finally visible on the wall.', audio: '/audio/day24/v0.mp3' },
    { word: 'effort', meaning: 'focused physical or mental energy you put into doing something well', example: 'Restoring an old leather book takes patience and steady effort.', audio: '/audio/day24/v1.mp3' },
    { word: 'messy', meaning: 'untidy or covered with paint, scraps, or tools during active work', example: 'Linnea’s jacket looks messy because she has been painting all morning.', audio: '/audio/day24/v2.mp3' },
    { word: 'accomplish', meaning: 'to successfully finish something challenging through hard work', example: 'Carlos is amazed at what calm daily practice can accomplish.', audio: '/audio/day24/v3.mp3' },
    { word: 'dedicate', meaning: 'to give your time, energy, or care fully to a meaningful project', example: 'She has dedicated forty hours to the neighborhood library mural.', audio: '/audio/day24/v4.mp3' },
    { word: 'steady', meaning: 'calm, even, and continuing smoothly without stopping or rushing', example: 'They have been making steady improvements on the studio all month.', audio: '/audio/day24/v5.mp3' },
    { word: 'sketch', meaning: 'a quick, light rough drawing used to plan a larger artwork', example: 'Linnea has already drawn six pencil sketches on test canvas.', audio: '/audio/day24/v6.mp3' },
    { word: 'visible', meaning: 'clear and easy to see with your own eyes right now', example: 'Bright turquoise waves are now visible from across the street.', audio: '/audio/day24/v7.mp3' },
    { word: 'nonstop', meaning: 'continuing straight through without taking a break', example: 'We have been mixing colors almost nonstop since nine o’clock.', audio: '/audio/day24/v8.mp3' },
    { word: 'achievement', meaning: 'something difficult and worthwhile that you have succeeded in completing', example: 'Finishing twelve family albums this month feels like a huge achievement.', audio: '/audio/day24/v9.mp3' },
  ],

  match: ['progress', 'effort', 'messy', 'accomplish', 'steady', 'achievement'],
  matchMeaningOrder: ['steady', 'messy', 'achievement', 'progress', 'accomplish', 'effort'],

  text: [
    {
      heading: null,
      text: 'When you want to highlight ongoing effort, duration, or messy proof right in front of you, use Present Perfect Continuous ("have/has been + -ing"). When you count completed results or use state verbs, switch to Present Perfect Simple ("have/has + V3").',
      audio: '/audio/day24/intro.mp3',
    },
    {
      heading: 'Linnea Holm, 31, mural painter, Minneapolis',
      text: '\u201CExcuse my messy sleeves—I\u2019ve been painting a river mural on our library\u2019s brick wall all week! Since Monday morning, my assistant and I have been working almost nonstop with wide paintbrushes, and real progress is finally visible from the sidewalk. Before climbing the ladder, I tested every shade in a quick sketch on linen canvas. So far, we have finished two full panels and have dedicated forty hours to the community design. People always ask how long we have been planning the colors, and they grin when I tell them we\u2019ve been sketching ideas since April. Seeing neighbors cheer at every steady brushstroke feels like a proud achievement.\u201D',
      audio: '/audio/day24/linnea.mp3',
    },
    {
      heading: 'Carlos Mendez, 29, bookbinder, San Diego',
      text: '\u201CMy hands are dusty with linen thread today because I\u2019ve been repairing a century-old cookbook spine since eight o\u2019clock. Traditional bookbinding takes quiet, steady effort—I\u2019ve been practicing this craft for six years, and I still love what patient work can accomplish. While I\u2019ve been stitching fresh pages all afternoon, I\u2019ve already restored twelve family photo albums this month! One rule I tell workshop students is simple: count what you\u2019ve finished, not just how long you\u2019ve been sitting at the bench. I\u2019ve known several regular collectors since my very first studio opened, and every returned heirloom makes all that effort worthwhile.\u201D',
      audio: '/audio/day24/carlos.mp3',
    },
  ],

  helpfulWords: [
    { word: 'mural', meaning: 'a large artwork painted directly onto an indoor or outdoor building wall' },
    { word: 'paintbrush', meaning: 'a handled brush used for applying paint smoothly to canvas or walls' },
    { word: 'spine', meaning: 'the narrow back edge of a book that holds the pages and cover together' },
    { word: 'canvas', meaning: 'a sturdy woven cloth stretched on a frame for sketching or painting' },
  ],

  trueFalse: [
    { statement: 'Linnea’s sleeves are messy because she has been painting a river mural on a library wall all week.', answer: true, why: '\u201CExcuse my messy sleeves—I\u2019ve been painting a river mural on our library\u2019s brick wall all week!\u201D' },
    { statement: 'Linnea and her assistant have already finished all ten panels of the mural.', answer: false, why: '\u201CSo far, we have finished two full panels and have dedicated forty hours to the community design.\u201D' },
    { statement: 'Carlos has been repairing a century-old cookbook spine since eight o’clock.', answer: true, why: '\u201CMy hands are dusty with linen thread today because I\u2019ve been repairing a century-old cookbook spine since eight o\u2019clock.\u201D' },
    { statement: 'Carlos just started learning bookbinding last week.', answer: false, why: '\u201CI\u2019ve been practicing this craft for six years, and I still love what patient work can accomplish.\u201D' },
    { statement: 'Carlos has already restored twelve family photo albums this month.', answer: true, why: '\u201C...I\u2019ve already restored twelve family photo albums this month!\u201D' },
  ],

  choice: [
    {
      question: 'How long have Linnea and her assistant been sketching color ideas for the mural?',
      options: [
        'Since April.',
        'For six years.',
        'Only since eight o’clock this morning.',
      ],
      answer: 0,
      why: '\u201C...they grin when I tell them we\u2019ve been sketching ideas since April.\u201D',
    },
    {
      question: 'What simple advice does Carlos share with his bookbinding workshop students?',
      options: [
        'Always paint on wide linen canvas instead of paper.',
        'Count what you have finished, not just how long you have been sitting at the bench.',
        'Work nonstop without resting your hands.',
      ],
      answer: 1,
      why: '\u201COne rule I tell workshop students is simple: count what you\u2019ve finished, not just how long you\u2019ve been sitting at the bench.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Present Perfect Continuous vs. Present Perfect Simple',
    subtitle: 'Use "have/has been + -ing" for ongoing activity, duration ("how long / all week"), and visible evidence—and "have/has + V3" for completed results, quantities ("how many"), and state verbs!',
    visual: {
      kind: 'perf_cont_vs_simple',
      contLabel: 'Ongoing Effort & Duration (How long?)',
      contFormula: 'have / has been + verb-ing',
      contExample: 'I’ve been painting all week.',
      simpleLabel: 'Finished Result & Count (How many?)',
      simpleFormula: 'have / has + V3  (also state verbs)',
      simpleExample: 'I’ve finished two panels so far.',
      watchOut: [
        { bad: 'I’ve been knowing him 6 years.', good: 'I’ve known him for 6 years.' },
        { bad: 'She’s been writing 3 books.', good: 'She’s written 3 books.' },
        { bad: 'I paint here since 8 a.m.', good: 'I’ve been painting since 8 a.m.' },
        { bad: 'He has been finish the spine.', good: 'He has finished the spine.' },
      ],
    },
    rules: {
      A: {
        title: 'Ongoing Activity, Duration & Visible Evidence — have / has been + -ing',
        formula: 'Subject + have / has been + verb-ing   (all week / since Monday / for 6 years / nonstop)',
        examples: [
          'Excuse my messy sleeves—I’ve been painting a river mural all week!',
          'We have been working almost nonstop since Monday morning.',
          'How long have you been practicing traditional bookbinding?',
        ],
        wrongHint: 'Rule A: use "have / has been + -ing" for an active process continuing up to now (duration or messy visible evidence). Never use Present Simple with "since / for"!',
        noticeWrongHint: 'Look again: "have / has been + verb-ing" highlights ongoing activity, duration, or visible effort right now (Rule A).',
      },
      B: {
        title: 'Completed Result, Quantity & State Verbs — have / has + V3',
        formula: 'Subject + have / has + V3   (how many / 2 panels / 12 albums / already / state verbs: know, own, love)',
        examples: [
          'So far, we have finished two full panels and have dedicated forty hours.',
          'I’ve already restored twelve family photo albums this month!',
          'I’ve known several regular collectors since my first studio opened. (state verb!)',
        ],
        wrongHint: 'Rule B: use Present Perfect Simple ("have / has + V3") whenever you state a finished count ("two panels", "twelve albums") or a state verb ("known", "owned", "had").',
        noticeWrongHint: 'Look again: "have / has + V3" focuses on completed achievements, exact counts, or state verbs like "known" (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Count = Simple · Duration = Continuous!',
        body: 'Ask yourself: am I answering "HOW LONG?" ("I’ve been stitching for three hours") or "HOW MANY?" ("I’ve stitched twelve albums"). Exact numbers almost always take Present Perfect Simple!',
      },
      {
        lead: 'State verbs NEVER take "-ing" — even with "for / since"!',
        body: 'Verbs like "know, own, believe, love, understand" stay in Present Perfect Simple: "I’ve known him for six years" (NEVER "I’ve been knowing him").',
      },
    ],
    highlightButton: 'Highlight Present Perfect Continuous & Simple in the text',
    highlightRegex:
      /\b(I[’']ve been painting|have been working|have finished|have dedicated|have been planning|we[’']ve been sketching|I[’']ve been repairing|I[’']ve been practicing|I[’']ve been stitching|I[’']ve already restored|you[’']ve finished|you[’']ve been sitting|I[’']ve known)\b/g,
    noticePrompt: 'Is each sentence Rule A (Present Perfect Continuous: ongoing effort / duration) or Rule B (Present Perfect Simple: finished result / count / state verb)?',
    notice: [
      { sentence: 'I’ve been painting a river mural on our library wall all week!', rule: 'A' },
      { sentence: 'So far, we have finished two full panels.', rule: 'B' },
      { sentence: 'I’ve been practicing this craft for six years.', rule: 'A' },
      { sentence: 'I’ve known several regular collectors since my first studio opened.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['I’ve been knowing those collectors for six years.', 'I’ve known those collectors for six years.'], answer: 1, rule: 'B' },
      { options: ['Her sleeves are messy because she has been painting all morning.', 'Her sleeves are messy because she paints all morning.'], answer: 0, rule: 'A' },
      { options: ['Carlos has been restoring twelve photo albums this month.', 'Carlos has restored twelve photo albums this month.'], answer: 1, rule: 'B' },
      { options: ['How long have you been planning the mural colors?', 'How long are you planning the mural colors?'], answer: 0, rule: 'A' },
      { options: ['We have been working nonstop since Monday, and progress is visible.', 'We have been work nonstop since Monday, and progress is visible.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the Present Perfect Continuous or Simple mistake in each line',
    rewriteHint: 'Use "have/has been + -ing" for duration/ongoing effort, and "have/has + V3" for quantities or state verbs like "know". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I’ve been knowing Carlos since his first workshop opened.', word: 'fix', answers: ["I've known Carlos since his first workshop opened.", 'I have known Carlos since his first workshop opened.'], rule: 'B' },
      { sentence: 'Linnea has been finishing two entire mural panels so far.', word: 'fix', answers: ['Linnea has finished two entire mural panels so far.', "Linnea's finished two entire mural panels so far."], rule: 'B' },
      { sentence: 'We work almost nonstop on this brick wall since Monday.', word: 'fix', answers: ['We have been working almost nonstop on this brick wall since Monday.', "We've been working almost nonstop on this brick wall since Monday."], rule: 'A' },
      { sentence: 'His hands are dusty because he has been repair a book spine.', word: 'fix', answers: ['His hands are dusty because he has been repairing a book spine.', "His hands are dusty because he's been repairing a book spine."], rule: 'A' },
      { sentence: 'She has been sketching six rough designs on canvas already.', word: 'fix', answers: ['She has sketched six rough designs on canvas already.', 'She has already sketched six rough designs on canvas.'], rule: 'B' },
      { sentence: 'How long are you practicing traditional bookbinding?', word: 'fix', answers: ['How long have you been practicing traditional bookbinding?'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with have/has been + -ing or have/has + V3',
    verbFormHint: 'Look for clues: "all morning / since 8:00 / for 6 years" (ongoing action) vs. numbers / "already" / "know".',
    verbForm: [
      { before: 'Linnea’s jacket is covered in paint because she', hint: 'paint · all week', after: 'the library mural all week.', answers: ['has been painting', "'s been painting"], rule: 'A' },
      { before: 'So far this month, Carlos', hint: 'restore · 12', after: 'twelve vintage family albums.', answers: ['has restored', "'s restored"], rule: 'B' },
      { before: 'My assistant and I', hint: 'work · nonstop', after: 'almost nonstop since Monday morning.', answers: ['have been working', "'ve been working"], rule: 'A' },
      { before: 'I', hint: 'know · state verb', after: 'that collector since my very first studio opened.', answers: ['have known', "'ve known"], rule: 'B' },
      { before: 'They', hint: 'dedicate · 40 hours', after: 'forty hours to the community design already.', answers: ['have dedicated', "'ve dedicated"], rule: 'B' },
      { before: 'Carlos', hint: 'stitch · since 8:00', after: 'linen thread along that spine since eight o’clock.', answers: ['has been stitching', "'s been stitching"], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the studio check-in questions (How long vs. How many)',
    questionsHint: 'Use "How long have/has … been + -ing" for duration, and "How many … have/has … + V3" for finished results.',
    questionsWrongHint: 'Check: duration questions take "have/has + subject + been + -ing"; quantity questions ("how many") take "have/has + subject + V3".',
    questions: [
      { before: 'How long', hint: 'you / work', after: 'on this river mural?', answers: ['have you been working'], answerLine: 'I’ve been working on it nonstop since Monday!' },
      { before: 'How many panels', hint: 'your team / finish', after: 'so far?', answers: ['has your team finished', 'have your team finished'], answerLine: 'We have finished two full panels already.' },
      { before: 'How long', hint: 'Carlos / practice', after: 'traditional bookbinding?', answers: ['has Carlos been practicing'], answerLine: 'He has been practicing it for six years.' },
      { before: 'How many albums', hint: 'he / restore', after: 'this month?', answers: ['has he restored'], answerLine: 'He has already restored twelve family albums.' },
      { before: 'How long', hint: 'you / know · state', after: 'those local collectors?', answers: ['have you known'], answerLine: 'I’ve known them since my first studio opened.' },
    ],
    wordBank: ['progress', 'effort', 'messy', 'accomplish', 'steady', 'achievement'],
    vocabGaps: [
      { before: 'Neighbors walk by daily to admire the visible', after: 'on the brick wall.', answers: ['progress'] },
      { before: 'Stitching a worn cookbook spine by hand requires calm, focused', after: '.', answers: ['effort'] },
      { before: 'My apron looks', after: 'because I have been mixing turquoise paint all morning.', answers: ['messy'] },
      { before: 'You would be amazed at what twenty minutes of daily practice can', after: '.', answers: ['accomplish'] },
      { before: 'Linnea kept a calm,', after: 'pace instead of rushing the brushwork.', answers: ['steady'] },
      { before: 'Seeing the finished community mural felt like a truly proud', after: '.', answers: ['achievement'] },
    ],
    order: [
      { words: ['all week', 'a river mural', 'I’ve been', 'painting'], answer: ['I’ve been', 'painting', 'a river mural', 'all week'], end: '.', rule: 'A' },
      { words: ['two full panels', 'finished', 'We have', 'so far'], answer: ['We have', 'finished', 'two full panels', 'so far'], end: '.', rule: 'B' },
      { words: ['been', 'How long', 'this craft', 'have you', 'practicing'], answer: ['How long', 'have you', 'been', 'practicing', 'this craft'], end: '?', rule: 'A' },
      { words: ['for six years', 'those collectors', 'known', 'I have'], answer: ['I have', 'known', 'those collectors', 'for six years'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Ongoing Projects & What You’ve Accomplished',
    topicTitle: 'Ongoing Projects & What You’ve Accomplished',
    goalSummary:
      'Chat for 3–5 turns about a skill, hobby, or project you have been working on lately—and what concrete results you have completed so far. Use at least 3 Day 24 forms — including BOTH Rule A (Present Perfect Continuous: have/has been + -ing) AND Rule B (Present Perfect Simple: have/has + V3 for counts or state verbs) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about projects that take real effort, contrasting Present Perfect Continuous ("I’ve been working on…") with Present Perfect Simple ("I’ve finished…"). First question: what skill, course, or project have you been working on recently, and how much progress have you accomplished so far?',
    openingAudio: '/audio/day24/coach_open.mp3',
    prompt: 'Describe an ongoing project and your completed milestones to your AI coach using Present Perfect Continuous (duration & effort) and Present Perfect Simple (finished results & state verbs).',
    intent: 'experience',
    placeholder: 'Type or speak your update, e.g. I’ve been practicing English every morning for a month, and I’ve already finished three weeks of lessons...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (have/has been + -ing for duration) AND Rule B (have/has + V3 for results or state verbs).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Perf. Cont. vs. Simple',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Present Perfect form',
    ideas: [
      'I’ve been working on a home project all week, and real progress is finally visible!',
      'So far I have finished three sections and have dedicated ten hours of steady effort.',
      'My desk looks messy because I’ve been sketching plans nonstop since morning.',
      'I’ve known my study partner for two years, and finishing this milestone feels like a huge achievement.',
    ],
    example:
      'My kitchen table looks messy right now because I’ve been sketching designs for a community cookbook all week! I’ve been working almost nonstop since Monday with steady effort, and real progress is finally visible. So far I have finished six chapters and have dedicated twenty hours to editing recipes. I’ve known two local chefs for three years, and seeing what we have accomplished together feels like a wonderful achievement!',
  },
};
