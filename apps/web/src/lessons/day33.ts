/**
 * Day 33 — "We Had the Roof Fixed" (American English, B1, about 39 minutes).
 * Week 5, Day 5. 100% original text (~255 running words, upper-B1 length),
 * American spelling, international names only (Monica Delgado, Hector Ruiz).
 */
import type { LessonDefinition } from './types';

export const DAY33: LessonDefinition = {
  id: 'day-33',
  day: 33,
  title: 'We Had the Roof Fixed',
  cardSubtitle: 'Hiring pros vs. DIY pride · Causative (have / get + object + V3) & Reflexive Pronouns (myself / by ourselves)',
  grammarTopic: 'Causative (have / get + object + V3) vs. Reflexive Pronouns (myself / ourselves / by myself)',
  vocabLead: 'Practical B1 words for home repairs, tailoring, hiring reliable pros, and handling smaller projects on your own. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'hire', meaning: 'to pay a skilled professional or company to do a specific job for you', example: 'We decided to hire a licensed roofer after the August monsoon.', audio: '/audio/day33/v0.mp3' },
    { word: 'specialist', meaning: 'a trained expert who focuses deeply on one type of craft or repair', example: 'Electrical panels and roof shingles always call for a true specialist.', audio: '/audio/day33/v1.mp3' },
    { word: 'tailor', meaning: 'a skilled professional who adjusts, alters, or sews clothing to fit cleanly', example: 'Hector works as a neighborhood tailor who rescues favorite coats and suits.', audio: '/audio/day33/v2.mp3' },
    { word: 'alteration', meaning: 'a precise adjustment made to clothing so it fits better or lasts longer', example: 'A neat sleeve alteration costs far less than buying a brand-new jacket.', audio: '/audio/day33/v3.mp3' },
    { word: 'appliance', meaning: 'a home machine such as a washing machine, dishwasher, or refrigerator', example: 'Before you toss a noisy appliance, ask a technician to inspect the pump.', audio: '/audio/day33/v4.mp3' },
    { word: 'plumber', meaning: 'a licensed technician who installs and repairs pipes, faucets, and drains', example: 'Monica called a plumber to have the kitchen pipe replaced before winter.', audio: '/audio/day33/v5.mp3' },
    { word: 'install', meaning: 'to set up and connect equipment, hardware, or fixtures so they work properly', example: 'Last spring we got a rain-catching gutter installed along the back patio.', audio: '/audio/day33/v6.mp3' },
    { word: 'maintain', meaning: 'to take regular care of a home, car, or garment so it stays in good shape', example: 'Simple seasonal checks help homeowners maintain every pipe and shingle.', audio: '/audio/day33/v7.mp3' },
    { word: 'estimate', meaning: 'a written price and timeline calculation given before work begins', example: 'Always ask for a clear written estimate before you have major work done.', audio: '/audio/day33/v8.mp3' },
    { word: 'independently', meaning: 'on your own, without relying on outside helpers or contractors', example: 'With one good wrench and patience, Monica tightens loose hinges independently.', audio: '/audio/day33/v9.mp3' },
  ],

  match: ['specialist', 'alteration', 'appliance', 'install', 'estimate', 'independently'],
  matchMeaningOrder: ['install', 'independently', 'specialist', 'estimate', 'alteration', 'appliance'],

  text: [
    {
      heading: null,
      text: 'Did you repair the roof with your own hands, or did you hire a crew? In English, "We fixed the roof ourselves" means DIY, while "We had the roof fixed" or "We got it repaired" clearly tells the listener that a professional did the job!',
      audio: '/audio/day33/intro.mp3',
    },
    {
      heading: 'Monica Delgado, 37, middle-school teacher, Albuquerque',
      text: '\u201CWhen my husband and I bought our 1960s adobe house in Albuquerque, we quickly learned which jobs to do ourselves and when to hire a specialist. Last summer, after a sudden storm, we got a clear estimate and had the roof fixed in two days. Later that fall, we called a licensed plumber to have a new water-saving appliance and kitchen pipe installed—we never risk water leaks! On the other hand, we love small weekend projects we can maintain independently. I cleaned every dusty rain gutter myself last Saturday, and my husband tightened the loose patio brackets by himself with a simple wrench. Knowing your limits keeps both your house and your budget happy!\u201D',
      audio: '/audio/day33/monica.mp3',
    },
    {
      heading: 'Hector Ruiz, 32, neighborhood tailor, Tampa',
      text: '\u201CAs a neighborhood tailor in Tampa, I smile every time customers walk in holding a jacket they tried to fix themselves at midnight! Last week a young chef brought me his favorite canvas coat—he had glued a crooked hem by himself before realizing how thick the seam was. Honestly, sewing on a loose shirt button independently is great, yet a structured sleeve alteration or heavy metal zipper really needs industrial stitching. Every Friday, busy professionals drop by to get their trousers hemmed or have a worn lining replaced. When you get good clothes tailored properly, they fit cleanly and stay in your closet for years.\u201D',
      audio: '/audio/day33/hector.mp3',
    },
  ],

  helpfulWords: [
    { word: 'hem', meaning: 'the neatly folded and stitched bottom edge of trousers, skirts, or sleeves' },
    { word: 'wrench', meaning: 'a metal hand tool used to grip and turn nuts, bolts, or pipe fittings' },
    { word: 'gutter', meaning: 'a narrow channel along the edge of a roof that collects and directs rainwater' },
    { word: 'zipper', meaning: 'a sliding metal or plastic fastener with interlocking teeth on coats or bags' },
  ],

  trueFalse: [
    { statement: 'Monica and her husband climbed up and repaired their storm-damaged roof by themselves.', answer: false, why: '\u201CLast summer, after a sudden storm, we got a clear estimate and had the roof fixed in two days.\u201D' },
    { statement: 'Monica called a licensed plumber to have a new water-saving appliance and kitchen pipe installed.', answer: true, why: '\u201CLater that fall, we called a licensed plumber to have a new water-saving appliance and kitchen pipe installed—we never risk water leaks!\u201D' },
    { statement: 'Monica cleaned the rain gutter herself, and her husband tightened the patio brackets by himself.', answer: true, why: '\u201CI cleaned every dusty rain gutter myself last Saturday, and my husband tightened the loose patio brackets by himself with a simple wrench.\u201D' },
    { statement: 'Hector tells customers they should never sew a loose shirt button independently.', answer: false, why: '\u201CHonestly, sewing on a loose shirt button independently is great, yet a structured sleeve alteration or heavy metal zipper really needs industrial stitching.\u201D' },
    { statement: 'The young chef had tried to glue a crooked hem on his canvas coat by himself before visiting Hector.', answer: true, why: '\u201CLast week a young chef brought me his favorite canvas coat—he had glued a crooked hem by himself before realizing how thick the seam was.\u201D' },
  ],

  choice: [
    {
      question: 'Which two jobs did Monica hire licensed specialists to do at her Albuquerque house?',
      options: [
        'Fixing the storm-damaged roof and installing a new appliance and kitchen pipe.',
        'Cleaning the rain gutter and tightening the patio brackets with a wrench.',
        'Sewing a heavy metal zipper and gluing a canvas hem.',
      ],
      answer: 0,
      why: '\u201C...we got a clear estimate and had the roof fixed in two days. Later that fall, we called a licensed plumber to have a new water-saving appliance and kitchen pipe installed...\u201D',
    },
    {
      question: 'Why do busy professionals drop by Hector’s Tampa shop every Friday?',
      options: [
        'To borrow a wrench and inspect rain gutters.',
        'To get their trousers hemmed or have a worn coat lining replaced.',
        'To buy brand-new kitchen appliances at a discount.',
      ],
      answer: 1,
      why: '\u201CEvery Friday, busy professionals drop by to get their trousers hemmed or have a worn lining replaced.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Causative (have / get + object + V3) vs. Reflexive Pronouns (myself / by ourselves)',
    subtitle: 'Put the OBJECT in the middle ("had the roof fixed") when you hire a pro—and use reflexive pronouns ("myself", "by himself") when you do it yourself!',
    visual: {
      kind: 'causative_vs_reflexive',
      proFormula: 'have / get + OBJECT + V3 (hire a pro)',
      proExample: 'We had the roof fixed. · I got my coat altered.',
      diyFormula: 'verb + myself / ourselves (DIY)',
      diyExample: 'I cleaned the gutter by myself.',
      watchOut: [
        { bad: 'We had fixed the roof yesterday.', good: 'We had the roof fixed yesterday.' },
        { bad: 'I got my coat alter at Hector’s.', good: 'I got my coat altered at Hector’s.' },
        { bad: 'She fixed the gutter by her own.', good: 'She fixed the gutter by herself.' },
        { bad: 'We painted it by ourself Sunday.', good: 'We painted it by ourselves Sunday.' },
      ],
    },
    rules: {
      A: {
        title: 'Hiring or Arranging a Pro — have / get + OBJECT + V3',
        formula: 'subject + have / had / get / got + OBJECT + past participle (V3)',
        examples: [
          'We had the roof fixed in two days after the monsoon. (NOT "had fixed the roof"!)',
          'We called a plumber to have a new kitchen pipe installed.',
          'Busy professionals drop by to get their trousers hemmed or have a zipper replaced.',
        ],
        wrongHint: 'Rule A: keep the OBJECT right between "have/get" and the V3 participle ("had the roof fixed", "got my coat altered")!',
        noticeWrongHint: 'Look again: sentences using "have / get + object + V3" for a hired professional follow Rule A.',
      },
      B: {
        title: 'Doing It Yourself — Reflexive Pronouns (myself / yourself / ourselves / by himself)',
        formula: 'myself · yourself · himself · herself · itself · ourselves · yourselves · themselves   (by myself = alone / DIY)',
        examples: [
          'I cleaned every dusty rain gutter myself last Saturday.',
          'My husband tightened the patio brackets by himself with a wrench.',
          'Customers walk in holding a jacket they tried to fix themselves! (NEVER "by their own"!)',
        ],
        wrongHint: 'Rule B: match the reflexive pronoun to the subject (I → myself, we → ourselves, they → themselves), and say "by myself" OR "on my own" (never "by my own"!).',
        noticeWrongHint: 'Look again: DIY sentences using reflexive pronouns ("myself", "by himself", "themselves", "ourselves") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Word order changes the ENTIRE meaning!',
        body: '"We had fixed the roof" (Past Perfect) means WE climbed up and fixed it ourselves. "We had the roof fixed" (Causative) means we HIRED a roofer to do it!',
      },
      {
        lead: '"by myself" vs. "on my own" — NEVER mix them!',
        body: 'Both "I painted the hallway by myself" and "I painted the hallway on my own" are 100% natural American English—just never blend them into "by my own"!',
      },
    ],
    highlightButton: 'Highlight causative & reflexive forms in the text',
    highlightRegex:
      /\b((?:had|have|get|got) (?:the roof fixed|it repaired|a new water-saving appliance and kitchen pipe installed|their trousers hemmed|a worn lining replaced|good clothes tailored)|(?:do|fix) (?:ourselves|themselves)|ourselves|myself|by himself)\b/g,
    noticePrompt: 'Does each sentence describe Rule A (Hiring a pro with have/get + object + V3) or Rule B (DIY with a reflexive pronoun)?',
    notice: [
      { sentence: 'After the summer storm, we got an estimate and had the roof fixed in two days.', rule: 'A' },
      { sentence: 'I cleaned every dusty rain gutter myself last Saturday morning.', rule: 'B' },
      { sentence: 'Busy professionals drop by Hector’s shop to get their trousers hemmed.', rule: 'A' },
      { sentence: 'He tightened all the loose patio brackets by himself with a simple wrench.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['We hired a roofer and had fixed the roof in two days.', 'We hired a roofer and had the roof fixed in two days.'], answer: 1, rule: 'A' },
      { options: ['She got her winter coat altered before the cold front arrived.', 'She got her winter coat alter before the cold front arrived.'], answer: 0, rule: 'A' },
      { options: ['Monica cleaned the back gutter by herself last weekend.', 'Monica cleaned the back gutter by her own last weekend.'], answer: 0, rule: 'B' },
      { options: ['We repaired the wooden bookshelf ourselves on Sunday.', 'We repaired the wooden bookshelf ourself on Sunday.'], answer: 0, rule: 'B' },
      { options: ['He called a plumber to have a new kitchen faucet installed.', 'He called a plumber to have installed a new kitchen faucet.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the causative word order or reflexive pronoun error',
    rewriteHint: 'Use "have / get + OBJECT + V3" for hired pros, and accurate reflexive forms ("by herself", "ourselves") for DIY. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'We hired a specialist and had repaired the roof.', word: 'fix', answers: ['We hired a specialist and had the roof repaired.'], rule: 'A' },
      { sentence: 'He went to Hector’s shop to get his zipper replace.', word: 'fix', answers: ["He went to Hector's shop to get his zipper replaced."], rule: 'A' },
      { sentence: 'Monica called a plumber to have installed the appliance.', word: 'fix', answers: ['Monica called a plumber to have the appliance installed.'], rule: 'A' },
      { sentence: 'The chef tried to glue the thick hem by his own.', word: 'fix', answers: ['The chef tried to glue the thick hem by himself.', 'The chef tried to glue the thick hem on his own.'], rule: 'B' },
      { sentence: 'We painted the whole kitchen by ourself last weekend.', word: 'fix', answers: ['We painted the whole kitchen by ourselves last weekend.', 'We painted the whole kitchen ourselves last weekend.'], rule: 'B' },
      { sentence: 'They tightened the loose brackets by themself.', word: 'fix', answers: ['They tightened the loose brackets by themselves.', 'They tightened the loose brackets themselves.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each causative or reflexive form',
    verbFormHint: 'Use "object + V3" after have/get (Rule A) or the matching reflexive pronoun (Rule B).',
    verbForm: [
      { before: 'After getting a fair estimate, we had', hint: 'the roof / fix', after: 'before autumn.', answers: ['the roof fixed'], rule: 'A' },
      { before: 'Every Friday, Hector’s regulars get', hint: 'their trousers / hem', after: 'for work.', answers: ['their trousers hemmed'], rule: 'A' },
      { before: 'Next week we’re calling a plumber to have', hint: 'a new dishwasher / install', after: '.', answers: ['a new dishwasher installed'], rule: 'A' },
      { before: 'Monica grabbed a ladder and cleared the gutter', hint: 'she · DIY', after: '.', answers: ['herself', 'by herself'], rule: 'B' },
      { before: 'My husband and I love maintaining the garden', hint: 'we · DIY', after: 'on Saturdays.', answers: ['ourselves', 'by ourselves'], rule: 'B' },
      { before: 'You don’t need a tailor for one button—you can sew it', hint: 'you · DIY', after: '!', answers: ['yourself', 'by yourself'], rule: 'B' },
    ],
    questionsTitle: 'D · Choose hired pro (causative) or DIY (reflexive) to complete each reply',
    questionsHint: 'Read whether the speaker hired a specialist (have/get + object + V3) or handled it alone (myself / ourselves / himself).',
    questionsWrongHint: 'Hired pro → have / get + OBJECT + V3. DIY → reflexive pronoun matching the subject (myself / himself / herself / ourselves / themselves).',
    questions: [
      { before: 'Did you sew that metal zipper yourself? — No, I', hint: 'get / it / replace', after: 'at Hector’s shop.', answers: ['got it replaced', 'had it replaced'], answerLine: 'No, I got it replaced at Hector’s shop.' },
      { before: 'Who cleaned the patio gutter? — Monica did it', hint: 'by / she', after: 'on Saturday.', answers: ['by herself', 'herself'], answerLine: 'Monica did it by herself on Saturday.' },
      { before: 'Why is the plumber coming tomorrow? — We’re going to', hint: 'have / the sink / fix', after: '.', answers: ['have the sink fixed', 'get the sink fixed'], answerLine: 'We’re going to have the sink fixed.' },
      { before: 'Did you hire painters for the hallway? — No, we painted it', hint: 'we · DIY', after: 'in one weekend!', answers: ['ourselves', 'by ourselves'], answerLine: 'No, we painted it ourselves in one weekend!' },
      { before: 'How did your old jacket fit so well? — I', hint: 'have / the sleeves / alter', after: 'by a local tailor.', answers: ['had the sleeves altered', 'got the sleeves altered'], answerLine: 'I had the sleeves altered by a local tailor.' },
    ],
    wordBank: ['specialist', 'alteration', 'appliance', 'install', 'estimate', 'independently'],
    vocabGaps: [
      { before: 'For roof leaks or electrical panels, it is always smarter to hire a licensed', after: '.', answers: ['specialist'] },
      { before: 'A neat sleeve', after: 'helped the chef’s favorite canvas jacket fit cleanly again.', answers: ['alteration'] },
      { before: 'Before throwing away an older kitchen', after: ', have a technician check the motor.', answers: ['appliance'] },
      { before: 'We hired a plumber to', after: 'the new water-saving pipe before winter.', answers: ['install'] },
      { before: 'Monica always requests a written price', after: 'before approving major home repairs.', answers: ['estimate'] },
      { before: 'Sewing on a loose button is an easy job anyone can handle', after: '.', answers: ['independently'] },
    ],
    order: [
      { words: ['fixed', 'the roof', 'in two days', 'We had'], answer: ['We had', 'the roof', 'fixed', 'in two days'], end: '.', rule: 'A' },
      { words: ['altered', 'her winter coat', 'at Hector’s', 'She got'], answer: ['She got', 'her winter coat', 'altered', 'at Hector’s'], end: '.', rule: 'A' },
      { words: ['cleaned', 'Monica', 'the rain gutter', 'by herself'], answer: ['Monica', 'cleaned', 'the rain gutter', 'by herself'], end: '.', rule: 'B' },
      { words: ['the porch', 'We painted', 'last Saturday', 'ourselves'], answer: ['We painted', 'the porch', 'ourselves', 'last Saturday'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Hiring Specialists vs. DIY Projects',
    topicTitle: 'Hiring Specialists vs. DIY Projects',
    goalSummary:
      'Explain over 3–5 turns which home, tech, or clothing jobs you hire specialists for and which smaller tasks you handle yourself. Use at least 3 Day 33 forms — including BOTH Rule A (Causative: have / get + object + V3) AND Rule B (Reflexive: myself / ourselves / by myself) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about the line between hiring a pro and doing a project yourself! Tell me: what is something around your home, car, or wardrobe that you recently had fixed or altered—and what is one job you proudly handled by yourself?',
    openingAudio: '/audio/day33/coach_open.mp3',
    prompt: 'Chat with your AI coach about hiring professionals vs. DIY tasks using causative forms (have / get + object + V3) and reflexive pronouns (myself / by ourselves).',
    intent: 'process',
    placeholder: 'Type or speak your answer, e.g. Last month I had my dishwasher repaired by a specialist, yet I painted my desk by myself!',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (have / get + object + V3) AND Rule B (reflexive pronouns: myself / ourselves / by myself).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Causative & reflexives',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'causative or reflexive form',
    ideas: [
      'Last fall we got a fair estimate and had our leaking roof fixed by a licensed specialist.',
      'I always call a plumber to have a kitchen appliance installed safely.',
      'For a favorite coat, I visit a neighborhood tailor to get a clean sleeve alteration done.',
      'Small maintenance jobs are fun independently—I cleaned the gutter and fixed a loose shelf by myself!',
    ],
    example:
      'Around my apartment, I split repairs into two clear lists. Whenever a pipe leaks or a major appliance breaks, I ask for a written estimate and hire a licensed specialist—last spring I called a plumber to have the kitchen faucet installed, and last winter I got my wool coat altered by a neighborhood tailor so the hem sat cleanly. On the other hand, I love maintaining smaller things independently! I assembled my bookshelves by myself with a simple wrench, and my partner and I painted the living room ourselves in one weekend.',
  },
};
