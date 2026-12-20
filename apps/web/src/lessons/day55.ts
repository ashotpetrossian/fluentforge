/**
 * Day 55 — "Every Single Detail Counts" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 6. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Dalia Hassan, Grant Callahan),
 * zero vocabulary overlap with Days 1–42 or other Week 8 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_55: LessonDefinition = {
  id: 'day-55',
  day: 55,
  title: 'Every Single Detail Counts',
  cardSubtitle: 'Neighborhood street fairs & baking contests · Whole-Group Determiners (all / every / whole / each, most / most of, none of)',
  grammarTopic: 'Whole-Group Determiners: all / every / each / the whole vs. most / most of & none of',
  vocabLead: 'Festive B1 words for neighborhood street fairs, pie-baking contests, market stalls, and exact group determiners. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'crust', meaning: 'the crisp, golden baked outer shell of a pie, tart, or bread loaf', example: 'Grant checks every pie crust carefully to make sure the bottom stayed flaky.', audio: '/audio/day55/v0.mp3' },
    { word: 'filling', meaning: 'the sweet fruit, custard, or savory mixture baked inside a pie or tart', example: 'Most of the peach pies had a fragrant cinnamon filling this August.', audio: '/audio/day55/v1.mp3' },
    { word: 'judge', meaning: 'an official panel member who tastes, scores, and selects contest winners', example: 'Each baking judge writes quiet comments on an individual paper scorecard.', audio: '/audio/day55/v2.mp3' },
    { word: 'entry', meaning: 'one individual pie, craft, or piece submitted into a competition', example: 'Every single pie entry receives a numbered card instead of a baker’s name.', audio: '/audio/day55/v3.mp3' },
    { word: 'ribbon', meaning: 'a colorful cloth award badge pinned beside a winning contest display', example: 'All three top bakers proudly took home a satin blue or gold ribbon.', audio: '/audio/day55/v4.mp3' },
    { word: 'stall', meaning: 'a covered outdoor market stand where makers display food or crafts', example: 'By nine o’clock, every vendor stall along Oak Street was fully stocked.', audio: '/audio/day55/v5.mp3' },
    { word: 'vendor', meaning: 'a local grower, cook, or artisan selling goods at a street fair', example: 'Each returning vendor brings sandbags to anchor their shade tent safely.', audio: '/audio/day55/v6.mp3' },
    { word: 'canopy', meaning: 'a folding overhead shade tent raised above an outdoor market stand', example: 'None of the white canopies shifted even when an afternoon breeze blew.', audio: '/audio/day55/v7.mp3' },
    { word: 'contestant', meaning: 'a person who enters a competition to share their work with judges', example: 'Most contestants wake up before dawn so their pies cool evenly.', audio: '/audio/day55/v8.mp3' },
    { word: 'sample', meaning: 'a small free taste or bite offered so fairgoers can try something new', example: 'Children loved tasting a tiny apple-cider sample at every farm table.', audio: '/audio/day55/v9.mp3' },
  ],

  match: ['crust', 'entry', 'ribbon', 'stall', 'canopy', 'sample'],
  matchMeaningOrder: ['canopy', 'sample', 'crust', 'ribbon', 'entry', 'stall'],

  text: [
    {
      heading: null,
      text: 'Talking accurately about groups takes crisp determiners: "all, every, each, and the whole" highlight groups or complete units in distinct ways, while "most, most of, and none of" let you compare general habits against one specific event.',
      audio: '/audio/day55/intro.mp3',
    },
    {
      heading: 'Dalia Hassan, 32, street-fair organizer, Madison',
      text: '\u201COrganizing our annual Maple Avenue street fair in Madison takes months, because every single detail counts for neighbors and guests. We hang bright cloth bunting across the whole block before sunrise, and all the volunteers check each white canopy for strong anchor weights. Every stall opens promptly at nine, and each local vendor sets out a neat tasting tray so visitors can try a free sample. Most people assume lively street fairs run themselves, yet most of the smooth magic comes from quiet teamwork behind the scenes. Thanks to clear checklists, we had our biggest turnout ever—and none of the booths ran short of ice or power.\u201D',
      audio: '/audio/day55/dalia.mp3',
    },
    {
      heading: 'Grant Callahan, 46, baking-contest judge, Burlington',
      text: '\u201CEvery September I serve as a pie judge at our autumn fair in Burlington, and I spend the whole afternoon tasting remarkable homemade entries. Each contestant brings one chilled pie under a numbered dome so all the judges taste fairly without knowing names. We score every crisp crust, every fruit filling, and every toasted meringue swirl on a neat scorecard. Most bakers prefer classic orchard apples, though most of the surprise winners this year paired tart berries with ginger! Best of all, none of the entries tasted dry—so choosing which three bakers earned a satin ribbon felt harder than ever.\u201D',
      audio: '/audio/day55/grant.mp3',
    },
  ],

  helpfulWords: [
    { word: 'scorecard', meaning: 'a printed rating sheet where judges record points for flavor and texture' },
    { word: 'bunting', meaning: 'a festive string of colorful triangular flags hung across a street' },
    { word: 'meringue', meaning: 'a light, fluffy pie topping baked from whipped egg whites and sugar' },
    { word: 'turnout', meaning: 'the total crowd of residents and visitors who attend a public event' },
  ],

  trueFalse: [
    { statement: 'Dalia’s team hangs colorful cloth bunting across the whole block before sunrise.', answer: true, why: '\u201CWe hang bright cloth bunting across the whole block before sunrise, and all the volunteers check each white canopy for strong anchor weights.\u201D' },
    { statement: 'Several booths at Dalia’s Maple Avenue street fair ran out of ice and electrical power.', answer: false, why: '\u201CThanks to clear checklists, we had our biggest turnout ever—and none of the booths ran short of ice or power.\u201D' },
    { statement: 'In Burlington, Grant knows each baker’s name before tasting their pie entry.', answer: false, why: '\u201CEach contestant brings one chilled pie under a numbered dome so all the judges taste fairly without knowing names.\u201D' },
    { statement: 'Most of the surprise winners in Grant’s baking contest paired tart berries with ginger.', answer: true, why: '\u201CMost bakers prefer classic orchard apples, though most of the surprise winners this year paired tart berries with ginger!\u201D' },
    { statement: 'None of the pie entries Grant tasted in Burlington felt dry.', answer: true, why: '\u201CBest of all, none of the entries tasted dry—so choosing which three bakers earned a satin ribbon felt harder than ever.\u201D' },
  ],

  choice: [
    {
      question: 'According to Dalia, where does most of the smooth magic at the Madison street fair come from?',
      options: [
        'From quiet teamwork and clear checklists behind the scenes.',
        'From letting stalls open at different hours throughout the day.',
        'From closing Maple Avenue only after noon.',
      ],
      answer: 0,
      why: '\u201CMost people assume lively street fairs run themselves, yet most of the smooth magic comes from quiet teamwork behind the scenes.\u201D',
    },
    {
      question: 'Why did choosing three ribbon winners feel harder than ever for Grant this September?',
      options: [
        'Because most contestants forgot to bring a scorecard.',
        'Because none of the entries tasted dry and every pie was remarkable.',
        'Because only three contestants entered orchard apple pies.',
      ],
      answer: 1,
      why: '\u201CBest of all, none of the entries tasted dry—so choosing which three bakers earned a satin ribbon felt harder than ever.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Whole-Group Determiners (all / every / whole / each · most / most of / none of)',
    subtitle: 'Match singular vs. plural nouns cleanly with all, every, each, and the whole (Rule A), and keep general "most" distinct from specific "most of / none of" (Rule B)!',
    visual: {
      kind: 'whole_group_determiners',
      cards: [
        { tag: 'all · every · each', pattern: 'all + plural · every/each + sing.', example: 'All judges score each entry.', tone: 'blue' },
        { tag: 'the / my whole', pattern: 'the / my whole + singular noun', example: 'We decorated the whole block.', tone: 'green' },
        { tag: 'most (of) · none of', pattern: 'most + noun · most/none of + the', example: 'Most bakers try; none of them failed.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Every stalls open at nine.', good: 'Every stall opens at nine.' },
        { bad: 'We worked whole the day.', good: 'We worked the whole day.' },
        { bad: 'Most of people love fairs.', good: 'Most people love fairs.' },
        { bad: 'None pie tasted dry today.', good: 'None of the pies tasted dry.' },
      ],
    },
    rules: {
      A: {
        title: 'all / every / each / the whole — Grouping & Complete Units',
        formula: 'all (the) + plural / uncountable   ·   every / each + SINGULAR noun + singular verb   ·   the / my / our whole + SINGULAR noun',
        examples: [
          'All the volunteers check each white canopy before sunrise.',
          'Every stall opens promptly at nine, and each contestant receives a numbered card.',
          'We hang cloth bunting across the whole block and taste pies the whole afternoon.',
        ],
        wrongHint: 'Rule A: put a SINGULAR noun and verb after "every / each" ("every stall opens"), put "the / my" BEFORE "whole" ("the whole block", NOT "whole the block"), and use plural nouns with "all"!',
        noticeWrongHint: 'Look again: "all (the)", "every", "each", and "the whole" belong to Rule A.',
      },
      B: {
        title: 'most (general) vs. most of + the/my (specific) & none of',
        formula: 'most + plural / uncountable (general)   ·   most of + the / my / these + noun (specific)   ·   none of + the / my / them (zero)',
        examples: [
          'Most people assume street fairs run themselves, and most bakers prefer apples. (general → NO "of")',
          'Most of the surprise winners paired tart berries with ginger. (specific → "most of the")',
          'None of the booths ran short of power, and none of the entries tasted dry.',
        ],
        wrongHint: 'Rule B: use plain "most + noun" for people/things in general (NEVER "most of people"), use "most of + the/my/them" for one specific group, and always include "of" in "none of + the/my/them"!',
        noticeWrongHint: 'Look again: contrasts between general "most" and specific "most of / none of" follow Rule B.',
      },
    },
    notes: [
      {
        lead: '"Every" sees the whole group together; "each" sees items one by one:',
        body: 'Both take a SINGULAR noun and singular verb: "Every stall opens at nine" (all of them as a rule) vs. "Each contestant brings one chilled pie" (focusing on every individual baker in turn).',
      },
      {
        lead: 'Put "the / my / a" BEFORE "whole" — never after:',
        body: 'Say "the whole block" or "the whole afternoon" (NOT "whole the block"). You can also say "all afternoon" with no "the", which means the same thing!',
      },
      {
        lead: 'The golden "of" test for "most" and "none":',
        body: 'Only put "of" after "most" when a specific determiner ("the, my, these, our") or pronoun ("them, us") follows: "most bakers" (general) vs. "most of the bakers" (at this fair). Before a noun, use "no" ("no booths") or "none of the" ("none of the booths") — never "none booths".',
      },
    ],
    highlightButton: 'Highlight whole-group determiners in the text',
    highlightRegex:
      /\b(every single detail|the whole block|all the volunteers|each white canopy|Every stall|each vendor|Most people|most of the smooth magic|none of the booths|Every September|the whole afternoon|Each contestant|all the judges|every crisp crust|every fruit filling|every toasted meringue swirl|Most bakers|most of the surprise winners|none of the entries)\b/g,
    noticePrompt: 'Which rule does each highlighted determiner phrase follow — Rule A (all / every / each / the whole) or Rule B (most / most of / none of)?',
    notice: [
      { sentence: 'Every stall opens promptly at nine with a neat tasting tray.', rule: 'A' },
      { sentence: 'Most people assume street fairs organize themselves effortlessly.', rule: 'B' },
      { sentence: 'Grant spends the whole afternoon scoring homemade pies fairly.', rule: 'A' },
      { sentence: 'None of the entries tasted dry at September’s Burlington fair.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Every vendor bring sandbags for their white canopy.', 'Every vendor brings sandbags for their white canopy.'], answer: 1, rule: 'A' },
      { options: ['Most contestants wake up before sunrise on fair day.', 'Most of contestants wake up before sunrise on fair day.'], answer: 0, rule: 'B' },
      { options: ['Bright bunting stretched across the whole Maple Avenue block.', 'Bright bunting stretched across whole the Maple Avenue block.'], answer: 0, rule: 'A' },
      { options: ['None of the pie entries burned in the oven.', 'None pie entries burned in the oven.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the whole-group determiner error in each sentence',
    rewriteHint: 'Check singular/plural agreement with every/each/all, word order with "the whole", and when to use "of" with most / none. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Every stalls along Oak Street opens before nine o’clock.', word: 'fix', answers: ['Every stall along Oak Street opens before nine o’clock.'], rule: 'A' },
      { sentence: 'Grant tasted fruit pies whole the sunny afternoon.', word: 'fix', answers: ['Grant tasted fruit pies the whole sunny afternoon.'], rule: 'A' },
      { sentence: 'Each judges writes quiet notes on an individual scorecard.', word: 'fix', answers: ['Each judge writes quiet notes on an individual scorecard.'], rule: 'A' },
      { sentence: 'Most of fairgoers enjoy trying a free cider sample.', word: 'fix', answers: ['Most fairgoers enjoy trying a free cider sample.'], rule: 'B' },
      { sentence: 'Most the surprise winners baked ginger berry pies this year.', word: 'fix', answers: ['Most of the surprise winners baked ginger berry pies this year.'], rule: 'B' },
      { sentence: 'None the canopies moved when the afternoon wind rose.', word: 'fix', answers: ['None of the canopies moved when the afternoon wind rose.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each fair-day sentence with the best determiner',
    verbFormHint: 'Choose carefully from: all, every, each, the whole, most, most of, none of.',
    verbForm: [
      { before: 'Before sunrise, volunteers hung colorful bunting across', hint: '100% of one block', after: 'block.', answers: ['the whole'], rule: 'A' },
      { before: '', hint: 'individual baker + sing.', after: 'contestant receives a numbered card so tasting stays fair.', answers: ['Each', 'Every'], rule: 'A' },
      { before: '', hint: 'all + plural · volunteers', after: 'the volunteers checked anchor weights before nine.', answers: ['All', 'All of'], rule: 'A' },
      { before: '', hint: 'general · no "of"', after: 'bakers still love a flaky orchard apple crust.', answers: ['Most'], rule: 'B' },
      { before: 'Thankfully,', hint: 'zero + specific group', after: 'the market stalls ran short of power or ice.', answers: ['none of'], rule: 'B' },
      { before: '', hint: 'specific group + "the"', after: 'the prize-winning pies combined tart fruit with warm spice.', answers: ['Most of'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the street-fair and contest wrap-up replies',
    questionsHint: 'Fill in the accurate determiner chunk (every / each / the whole / most / most of / none of).',
    questionsWrongHint: 'Check: every/each + singular, the whole + singular, most + general noun, most of / none of + the + noun.',
    questions: [
      { before: 'Did only a few volunteers help hang the bunting? — No,', hint: 'all / the volunteers', after: 'pitched in before dawn!', answers: ['all the volunteers', 'all of the volunteers'], answerLine: 'All the volunteers pitched in together before dawn!' },
      { before: 'How long did Grant stay at the tasting table? — He stayed', hint: 'the whole / afternoon', after: 'scoring pies.', answers: ['the whole afternoon'], answerLine: 'He stayed the whole afternoon scoring every entry.' },
      { before: 'Did any of the homemade crusts burn? — Luckily,', hint: 'none / the crusts', after: 'burned this year.', answers: ['none of the crusts'], answerLine: 'Luckily, none of the crusts burned this year!' },
      { before: 'Do people usually realize how much work goes into a fair? — Honestly,', hint: 'most / people', after: 'never see the early checklists.', answers: ['most people'], answerLine: 'Most people only see the music and free samples.' },
    ],
    wordBank: ['crust', 'entry', 'ribbon', 'stall', 'canopy', 'sample'],
    vocabGaps: [
      { before: 'A golden, flaky', after: 'keeps juicy berry pie filling neatly inside every slice.', answers: ['crust'] },
      { before: 'Each numbered pie', after: 'waited under a clear dome until tasting started.', answers: ['entry'] },
      { before: 'The winning baker pinned her satin blue', after: 'proudly beside the recipe card.', answers: ['ribbon'] },
      { before: 'Neighbors gathered around every farm', after: 'along Maple Avenue.', answers: ['stall'] },
      { before: 'Sandbags held every white shade', after: 'steady against the breeze.', answers: ['canopy'] },
      { before: 'Kids smiled after tasting a warm cider', after: 'near the orchard table.', answers: ['sample'] },
    ],
    order: [
      { words: ['opens at nine', 'along Maple Avenue', 'Every', 'market stall'], answer: ['Every', 'market stall', 'along Maple Avenue', 'opens at nine'], end: '.', rule: 'A' },
      { words: ['the whole block', 'before sunrise', 'hung bunting across', 'Volunteers'], answer: ['Volunteers', 'hung bunting across', 'the whole block', 'before sunrise'], end: '.', rule: 'A' },
      { words: ['ran short of ice', 'None of', 'at Saturday’s fair', 'the booths'], answer: ['None of', 'the booths', 'ran short of ice', 'at Saturday’s fair'], end: '.', rule: 'B' },
      { words: ['prefer classic apples,', 'Most bakers', 'tried tart berries', 'but most of the winners'], answer: ['Most bakers', 'prefer classic apples,', 'but most of the winners', 'tried tart berries'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Local Festivals, Markets & Contests',
    topicTitle: 'Local Festivals, Markets & Contests',
    goalSummary:
      'Describe a street fair, neighborhood market, or friendly contest you have attended or would love to organize across 3–5 short turns. Use at least 3 Day 55 determiners — including BOTH Rule A (all / every / each / the whole) AND Rule B (most / most of / none of) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today we are practicing crisp whole-group determiners like "every", "each", "the whole", "most", "most of", and "none of". First question: think of a lively street fair, farmers’ market, or local competition you enjoyed—what was every stall or contestant doing, and what did most visitors love?',
    openingAudio: '/audio/day55/coach_open.mp3',
    prompt: 'Describe a neighborhood fair, market, or contest with your AI coach using Rule A (all / every / each / the whole) and Rule B (most / most of / none of).',
    intent: 'past_story',
    placeholder: 'Type or speak a full sentence, e.g. Every stall along the whole street offered a free sample, and none of the booths ran out of treats…',
    grammarRequirement: 'Use at least 3 determiners — including BOTH Rule A (all / every / each / the whole) AND Rule B (most / most of / none of).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Whole-Group Determiners',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'whole-group determiner',
    ideas: [
      'Volunteers decorated the whole avenue before dawn, and every vendor stall opened right on time.',
      'Each contestant baked a crisp crust for the judges, and none of the pie entries tasted dry.',
      'Most fairgoers stopped for a free sample, and most of the canopies stayed busy until sunset.',
    ],
    example:
      'Last autumn our town hosted a harvest fair where volunteers hung bunting across the whole street and every stall offered a free sample. Each contestant submitted a homemade pie with a flaky crust for the judges to score. Most visitors stayed until dusk, and thankfully none of the canopies blew loose in the cool breeze.',
  },
};
