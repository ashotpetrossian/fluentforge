/**
 * Day 49 — "The Other One Works Better" (American English, CEFR B1, about 39 minutes).
 * Week 7, Day 7 (Week 7 Finale before Week 7 Checkpoint Quiz). 100% original text
 * (~254 running words), American spelling, international names only (Zoe Mensah,
 * Martin Novak), zero vocabulary overlap with Days 1–48.
 */
import type { LessonDefinition } from './types';

export const DAY_49: LessonDefinition = {
  id: 'day-49',
  day: 49,
  title: 'The Other One Works Better',
  cardSubtitle: 'Shopping & gear replacement · Avoiding Repetition (one / ones, another / other / the other / others)',
  grammarTopic: 'Avoiding Repetition: one / ones and another / other / the other / others',
  vocabLead: 'Practical B1 words for shopping, replacing worn parts, comparing durable hardware, checking warranties, and exchanging everyday gear. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'strap', meaning: 'a strong narrow band of nylon or leather used to carry a bag or secure gear', example: 'This padded shoulder strap feels much sturdier than the thin one.', audio: '/audio/day49/v0.mp3' },
    { word: 'buckle', meaning: 'a metal or plastic clasp that locks two ends of a strap or belt securely together', example: 'One plastic buckle cracked, so Zoe swapped it for a brass one.', audio: '/audio/day49/v1.mp3' },
    { word: 'latch', meaning: 'a small hinged fastener that holds a lid, toolbox, or case tightly shut', example: 'Check both side latches—one snaps cleanly, and the other needs oil.', audio: '/audio/day49/v2.mp3' },
    { word: 'cord', meaning: 'a flexible insulated wire or rope used to power devices or tie gear', example: 'Don’t throw away the lamp; Martin can install another power cord.', audio: '/audio/day49/v3.mp3' },
    { word: 'charger', meaning: 'a small plug-in unit that refills the battery of a phone, camera, or drill', example: 'Two chargers sit on the desk: one fits my phone, and the other fits my tablet.', audio: '/audio/day49/v4.mp3' },
    { word: 'hinge', meaning: 'a jointed metal piece that lets a lid, cabinet door, or frame swing smoothly', example: 'These steel hinges are far more durable than the lightweight ones.', audio: '/audio/day49/v5.mp3' },
    { word: 'durable', meaning: 'built tough enough to withstand heavy daily wear without breaking', example: 'Smart campers pick durable metal clasps instead of fragile plastic ones.', audio: '/audio/day49/v6.mp3' },
    { word: 'sturdy', meaning: 'firm, solid, and well-constructed so it does not wobble or snap under weight', example: 'Ask the cashier if they carry a sturdy travel adapter in another size.', audio: '/audio/day49/v7.mp3' },
    { word: 'warranty', meaning: 'a written guarantee from a maker promising free repair or replacement if an item fails', example: 'Keep the warranty card so you can exchange a broken charger without paying.', audio: '/audio/day49/v8.mp3' },
    { word: 'exchange', meaning: 'to bring a purchased item back to a store and trade it for a different one', example: 'Some hikers exchange worn poles quickly, while others repair them at home.', audio: '/audio/day49/v9.mp3' },
  ],

  match: ['strap', 'buckle', 'latch', 'durable', 'warranty', 'exchange'],
  matchMeaningOrder: ['durable', 'exchange', 'strap', 'warranty', 'buckle', 'latch'],

  text: [
    {
      heading: null,
      text: 'Repeating the exact same noun over and over makes English sound stiff. Native speakers keep comparisons smooth using "one / ones" for countable nouns and "another / other / the other / others" to point to extra or remaining items.',
      audio: '/audio/day49/intro.mp3',
    },
    {
      heading: 'Zoe Mensah, 27, outdoor gear clerk, Salt Lake City',
      text: '\u201CAt our Salt Lake City gear shop, hikers often bring back broken packs to exchange under warranty. Yesterday a trail runner showed me two water bottles: one had a cracked plastic nozzle, while the other had a bent lid clasp. Instead of buying another cheap bottle, he asked for a durable steel one. I also showed him our replacement buckles—the aluminum ones weigh almost nothing yet stay sturdy on steep hikes. Some shoppers prefer lightweight straps, while others choose wide padded ones for long mountain trips. At checkout, our cashier stamped his warranty card and tucked another spare buckle into his bag.\u201D',
      audio: '/audio/day49/zoe.mp3',
    },
    {
      heading: 'Martin Novak, 41, appliance repair technician, Kansas City',
      text: '\u201CPeople in Kansas City often assume a broken tool belongs in the trash, yet swapping one small part usually saves it. This morning a neighbor brought in two cordless drills. One had a frayed charger cord, and the other had a loose battery latch. I replaced the worn cord with a sturdy braided one, then tested three other chargers on my bench—two worked fine, and the other one needed a fresh adapter. Next I oiled a sticky toolbox hinge so it wouldn\u2019t snap like the old ones. Before lunch, another customer stopped by asking for durable brass clips. Fixing one solid tool beats buying another fragile one every year!\u201D',
      audio: '/audio/day49/martin.mp3',
    },
  ],

  helpfulWords: [
    { word: 'nozzle', meaning: 'a shaped spout or tip on a bottle or hose that controls water flow' },
    { word: 'clasp', meaning: 'a small interlocking metal or plastic catch on a lid, bag, or strap' },
    { word: 'adapter', meaning: 'a small connector plug that lets a cord or charger fit a different outlet' },
    { word: 'cashier', meaning: 'the store employee at the checkout desk who rings up items and handles exchanges' },
  ],

  trueFalse: [
    { statement: 'The trail runner in Zoe’s shop decided to buy another cheap plastic bottle.', answer: false, why: '\u201CInstead of buying another cheap bottle, he asked for a durable steel one.\u201D' },
    { statement: 'Zoe’s aluminum replacement buckles weigh very little yet stay sturdy on steep hikes.', answer: true, why: '\u201CI also showed him our replacement buckles—the aluminum ones weigh almost nothing yet stay sturdy on steep hikes.\u201D' },
    { statement: 'The cashier at Zoe’s shop stamped the runner’s warranty card and added a spare buckle.', answer: true, why: '\u201CAt checkout, our cashier stamped his warranty card and tucked another spare buckle into his bag.\u201D' },
    { statement: 'Both of the neighbor’s cordless drills had the exact same frayed cord problem.', answer: false, why: '\u201COne had a frayed charger cord, and the other had a loose battery latch.\u201D' },
    { statement: 'Martin believes repairing one solid tool is better than buying another fragile one every year.', answer: true, why: '\u201CFixing one solid tool beats buying another fragile one every year!\u201D' },
  ],

  choice: [
    {
      question: 'What was wrong with the two water bottles the trail runner brought to Zoe’s shop?',
      options: [
        'Both bottles had lost their warranty cards.',
        'One had a cracked plastic nozzle, and the other had a bent lid clasp.',
        'One had a frayed cord, and the other had a sticky metal hinge.',
      ],
      answer: 1,
      why: '\u201CYesterday a trail runner showed me two water bottles: one had a cracked plastic nozzle, while the other had a bent lid clasp.\u201D',
    },
    {
      question: 'What did Martin find when he tested three other chargers on his bench?',
      options: [
        'All three chargers needed brand-new straps.',
        'Two worked fine, and the other one needed a fresh adapter.',
        'None of them could be fixed under warranty.',
      ],
      answer: 1,
      why: '\u201C...then tested three other chargers on my bench—two worked fine, and the other one needed a fresh adapter.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Avoiding Repetition (one / ones · another / other / the other / others)',
    subtitle: 'Replace repeated countable nouns with "one / ones" (Rule A), and choose the exact partner word—another, other, the other, or others—to point to extra or remaining items (Rule B)!',
    visual: {
      kind: 'reference_words_map',
      oneExample: 'Replace singular noun: "a durable steel one" (bottle)',
      onesExample: 'Replace plural noun: "the aluminum ones" (buckles)',
      anotherExample: 'One more / different singular: "another spare buckle"',
      otherExample: 'the other (2nd) · other chargers · others',
      watchOut: [
        { bad: 'I want fresh water, a cold one.', good: 'I want fresh, cold water.' },
        { bad: 'Show me another straps, please.', good: 'Show me other straps, please.' },
        { bad: 'Give me the others charger.', good: 'Give me the other charger.' },
        { bad: 'These metal one are sturdy.', good: 'These metal ones are sturdy.' },
      ],
    },
    rules: {
      A: {
        title: 'one (Singular Countable) vs. ones (Plural Countable) — NEVER Uncountable!',
        formula: 'a / the / this / that + (adjective) + one (singular)   ·   the / these / those + (adjective) + ones (plural)',
        examples: [
          'Instead of buying another cheap bottle, he asked for a durable steel one.',
          'The aluminum ones weigh almost nothing yet stay sturdy on steep hikes.',
          'I replaced the worn cord with a sturdy braided one. (NEVER use "one" for uncountable water/milk/advice!)',
        ],
        wrongHint: 'Rule A: use "one" for ONE countable item, "ones" for PLURAL countable items ("the sturdy ones"), and NEVER use "one" to replace an uncountable noun like water or advice!',
        noticeWrongHint: 'Look again: using "one / ones" to avoid repeating a countable noun is Rule A.',
      },
      B: {
        title: 'another / other / the other / others — Exact Count & Noun Rule',
        formula: 'another + singular  ·  other + plural/uncountable  ·  the other (+ noun / one) = remaining of 2  ·  others = pronoun (NO noun!)',
        examples: [
          'Our cashier tucked another spare buckle into his bag. (one more singular item)',
          'One drill had a frayed cord, and the other had a loose latch. (the 2nd of 2)',
          'Some shoppers prefer lightweight straps, while others choose wide padded ones. ("others" = pronoun, never "others shoppers")',
        ],
        wrongHint: 'Rule B: "another" takes a SINGULAR noun, "other" takes a PLURAL/uncountable noun, "the other" points to the second of two, and "others" stands ALONE with NO noun after it!',
        noticeWrongHint: 'Look again: distinguishing "another / other / the other / others" belongs to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never put a noun right after "others":',
        body: '"Other" is a determiner before a noun ("other chargers", "the other latch"), whereas "others" is a standalone pronoun ("Some shoppers repair gear, while others exchange it"). Never say "others chargers"!',
      },
      {
        lead: 'Use "another" ONLY with singular countable nouns (or a single unit):',
        body: 'Say "another bottle" or "another spare buckle" (singular!), NOT "another bottles". For plural nouns, switch to "other bottles" or "more bottles".',
      },
      {
        lead: 'Keep "a / an" before "adjective + one", and skip "one" for uncountable nouns:',
        body: 'Say "a durable one" (not "durable one"). For uncountable nouns like water, oil, or leather, simply repeat the noun or stop at the adjective: "I prefer cold water to warm water" (NOT "a warm one").',
      },
    ],
    highlightButton: 'Highlight one / ones & another / other / others in the text',
    highlightRegex:
      /\b(the other had|another cheap bottle|a durable steel one|the aluminum ones|others choose|wide padded ones|another spare buckle|a sturdy braided one|other chargers|the other one|the old ones|another fragile one)\b/g,
    noticePrompt: 'Which rule is highlighted — Rule A (one / ones replacing a countable noun) or Rule B (another / other / the other / others)?',
    notice: [
      { sentence: 'He skipped the thin plastic bottle and chose a durable steel one.', rule: 'A' },
      { sentence: 'One cordless drill had a frayed cord, and the other had a loose latch.', rule: 'B' },
      { sentence: 'These aluminum replacement buckles are sturdier than the plastic ones.', rule: 'A' },
      { sentence: 'Some hikers exchange worn straps, while others repair them at home.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['These braided power cords last longer than the thin plastic one.', 'These braided power cords last longer than the thin plastic ones.'], answer: 1, rule: 'A' },
      { options: ['This latch feels weak—do you carry a sturdy steel one?', 'This latch feels weak—do you carry sturdy steel one?'], answer: 0, rule: 'A' },
      { options: ['Could I inspect another replacement straps under warranty?', 'Could I inspect other replacement straps under warranty?'], answer: 1, rule: 'B' },
      { options: ['Some campers buy lightweight tents, while others pick durable models.', 'Some campers buy lightweight tents, while others campers pick durable models.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the one / ones or another / other / others mistake',
    rewriteHint: 'Match singular "one" vs. plural "ones", drop "one" for uncountable nouns, and use "another / other / the other / others" accurately. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'These aluminum buckles are much sturdier than the plastic one.', word: 'fix', answers: ['These aluminum buckles are much sturdier than the plastic ones.'], rule: 'A' },
      { sentence: 'That strap is frayed, so let’s buy durable nylon one.', word: 'fix', answers: ["That strap is frayed, so let's buy a durable nylon one.", 'That strap is frayed, so let us buy a durable nylon one.'], rule: 'A' },
      { sentence: 'Don’t pour warm water—I prefer cold one after hiking.', word: 'fix', answers: ["Don't pour warm water—I prefer cold water after hiking.", 'Do not pour warm water—I prefer cold water after hiking.'], rule: 'A' },
      { sentence: 'Martin tested three another chargers on his repair bench.', word: 'fix', answers: ['Martin tested three other chargers on his repair bench.'], rule: 'B' },
      { sentence: 'We bought two latches: one snapped cleanly, and another was bent.', word: 'fix', answers: ['We bought two latches: one snapped cleanly, and the other was bent.', 'We bought two latches: one snapped cleanly, and the other one was bent.'], rule: 'B' },
      { sentence: 'Some customers exchange broken tools, while others customers repair them.', word: 'fix', answers: ['Some customers exchange broken tools, while others repair them.', 'Some customers exchange broken tools, while other customers repair them.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Fill in one, ones, another, other, the other, or others',
    verbFormHint: 'Check whether the missing word replaces a singular or plural noun, or stands before a noun vs. alone.',
    verbForm: [
      { before: 'Instead of buying a thin plastic bottle, he picked a durable steel', hint: 'singular bottle', after: '.', answers: ['one'], rule: 'A' },
      { before: 'Those wide padded straps feel far more comfortable than the narrow', hint: 'plural straps', after: '.', answers: ['ones'], rule: 'A' },
      { before: 'Martin replaced the frayed power cord with a sturdy braided', hint: 'singular cord', after: '.', answers: ['one'], rule: 'A' },
      { before: 'Before checkout, the cashier slipped', hint: 'one more · singular', after: 'spare buckle into the pouch.', answers: ['another'], rule: 'B' },
      { before: 'Two chargers sit on my desk: one is for my phone, and', hint: 'second of two', after: 'is for my camera.', answers: ['the other', 'the other one'], rule: 'B' },
      { before: 'Some hikers fix worn latches themselves, while', hint: 'pronoun · no noun', after: 'exchange them at the shop.', answers: ['others'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the shop and repair-bench exchanges smoothly',
    questionsHint: 'Avoid repeating the noun by using the exact reference phrase requested in parentheses.',
    questionsWrongHint: 'Use "one" (singular), "ones" (plural), "another + singular", "the other" (2nd of 2), and "others" (pronoun alone).',
    questions: [
      { before: 'Which metal hinge works better—the light one or the heavy one? —', hint: 'the heavy + ref', after: 'holds up much longer.', answers: ['The heavy one'], answerLine: 'The heavy one holds up much longer.' },
      { before: 'Which straps are on sale today? — Only', hint: 'the blue + plural ref', after: 'near the front desk.', answers: ['the blue ones'], answerLine: 'Only the blue ones near the front desk.' },
      { before: 'Did both travel adapters work in Kansas City? — One worked, but', hint: 'second of two', after: 'was loose.', answers: ['the other', 'the other one'], answerLine: 'One worked, but the other one was loose.' },
      { before: 'Do you need a second warranty card? — Yes, please print', hint: 'one more · singular', after: 'copy for my pack.', answers: ['another'], answerLine: 'Yes, please print another copy for my pack.' },
    ],
    wordBank: ['strap', 'buckle', 'latch', 'durable', 'warranty', 'exchange'],
    vocabGaps: [
      { before: 'A wide padded shoulder', after: 'keeps a heavy pack comfortable on long hikes.', answers: ['strap'] },
      { before: 'Snap the metal', after: 'shut so the belt stays tight while you climb.', answers: ['buckle'] },
      { before: 'Martin oiled the rusty toolbox', after: 'until the lid clicked smoothly into place.', answers: ['latch'] },
      { before: 'Spending a little more on a', after: 'steel water bottle saves money over five years.', answers: ['durable'] },
      { before: 'Because the charger failed within six months, the', after: 'covered a free replacement.', answers: ['warranty'] },
      { before: 'Bring your receipt to the cashier if you want to', after: 'the wrong adapter size.', answers: ['exchange'] },
    ],
    order: [
      { words: ['a durable', 'He asked for', 'steel one', 'instead'], answer: ['He asked for', 'a durable', 'steel one', 'instead'], end: '.', rule: 'A' },
      { words: ['the aluminum ones', 'stay sturdy', 'on steep hikes', 'Yet'], answer: ['Yet', 'the aluminum ones', 'stay sturdy', 'on steep hikes'], end: '.', rule: 'A' },
      { words: ['had a loose latch', 'and the other', 'One drill', 'had a frayed cord,'], answer: ['One drill', 'had a frayed cord,', 'and the other', 'had a loose latch'], end: '.', rule: 'B' },
      { words: ['repair them', 'exchange broken gear,', 'while others', 'Some hikers'], answer: ['Some hikers', 'exchange broken gear,', 'while others', 'repair them'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Comparing Two Items & Replacing Worn Gear (Week 7 Finale)',
    topicTitle: 'Comparing Two Items & Replacing Worn Gear',
    goalSummary:
      'Chat for 3–5 short turns comparing two everyday items, gadgets, or pieces of gear you bought, repaired, or exchanged recently. Use at least 3 Day 49 reference forms — including BOTH Rule A (one / ones replacing repeated countable nouns) AND Rule B (another / other / the other / others) — plus 2 lesson words.',
    openingMessage:
      'Hi! Welcome to our Week 7 Finale! Today let’s keep comparisons smooth using one, ones, another, other, the other, and others. First question: tell me about two versions of an everyday item you own—like bags, chargers, or kitchen tools—which one works better, and why did you replace or keep the other one?',
    openingAudio: '/audio/day49/coach_open.mp3',
    prompt: 'Compare everyday items or replacement parts without repeating nouns, using one / ones (Rule A) and another / other / the other / others (Rule B).',
    intent: 'comparison',
    placeholder: 'Type or speak a full sentence, e.g. I owned two phone chargers: one had a frayed cord, so I exchanged it under warranty for a sturdy braided one…',
    grammarRequirement: 'Use at least 3 reference forms — including BOTH Rule A (one / ones) AND Rule B (another / other / the other / others).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'one / ones & another / other',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'reference form',
    ideas: [
      'I tested two travel backpacks: one had a thin strap, and the other had durable steel buckles.',
      'Instead of buying another cheap charger every winter, I chose a sturdy braided one with a long warranty.',
      'Some shoppers exchange broken tools right away, while others fix loose latches and hinges at home.',
    ],
    example:
      'Last month I checked two everyday travel chargers on my desk: one had a frayed power cord, and the other had a loose adapter latch. Instead of buying another fragile plastic charger, I took the receipt to the cashier to exchange it under warranty for a durable braided one. Some people toss worn cords immediately, while others choose sturdy metal ones that last for years.',
  },
};
