/**
 * Day 61 — "That’s Not What I Meant" (American English, CEFR B1, about 38 minutes).
 * Week 9, Day 5. 100% original text (~254 running words), American spelling,
 * international names only (Claire Dubois, Samir Haddad), zero vocabulary overlap with Days 1–42 or Days 57–60.
 */
import type { LessonDefinition } from './types';

export const DAY_61: LessonDefinition = {
  id: 'day-61',
  day: 61,
  title: 'That’s Not What I Meant',
  cardSubtitle: 'Shipping & order mix-ups · Handling Problems & Clarifying (supposed to / turned out to be / What I meant was… / I didn’t mean to…)',
  grammarTopic: 'Handling Problems & Clarifying: be supposed to / turned out to be vs. What I meant was… / I didn’t mean to…',
  vocabLead: 'Calm, practical B1 words for handling parcel mix-ups, checking invoices, reassuring worried buyers, and resolving misunderstandings smoothly. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'mix-up', meaning: 'a confusing mistake where packages, orders, or labels get swapped', example: 'One swapped label caused a frustrating mix-up between two cafe orders.', audio: '/audio/day61/v0.mp3' },
    { word: 'shipment', meaning: 'a packed order of goods mailed or sent out by carrier', example: 'The mug shipment was supposed to reach Boston before Friday afternoon.', audio: '/audio/day61/v1.mp3' },
    { word: 'damaged', meaning: 'cracked, bent, or harmed during packing or delivery transit', example: 'Luckily, none of the ceramic plates arrived damaged inside the box.', audio: '/audio/day61/v2.mp3' },
    { word: 'misunderstanding', meaning: 'a gap in communication where two people expect different things', example: 'One calm five-minute call cleared up the whole misunderstanding.', audio: '/audio/day61/v3.mp3' },
    { word: 'resolve', meaning: 'to solve a problem or complaint fairly so both sides feel satisfied', example: 'Samir works fast to resolve print errors before a customer’s event.', audio: '/audio/day61/v4.mp3' },
    { word: 'replacement', meaning: 'a fresh new item sent out to take the place of a wrong or broken one', example: 'Claire shipped a free replacement parcel overnight with extra padding.', audio: '/audio/day61/v5.mp3' },
    { word: 'invoice', meaning: 'an itemized bill showing ordered goods, quantities, and total cost', example: 'Please verify the item count on the invoice before we print.', audio: '/audio/day61/v6.mp3' },
    { word: 'mismatched', meaning: 'paired wrongly so colors, sizes, or printed pieces do not go together', example: 'The customer opened the box and found mismatched cup lids.', audio: '/audio/day61/v7.mp3' },
    { word: 'reassure', meaning: 'to calm a worried person by explaining clearly how a problem will be fixed', example: 'Claire called immediately to reassure the chef that new bowls were on the way.', audio: '/audio/day61/v8.mp3' },
    { word: 'verify', meaning: 'to check carefully that an order number, address, or detail is right', example: 'Always verify the tracking number when a parcel looks delayed.', audio: '/audio/day61/v9.mp3' },
  ],

  match: ['mix-up', 'shipment', 'misunderstanding', 'resolve', 'replacement', 'verify'],
  matchMeaningOrder: ['resolve', 'verify', 'mix-up', 'replacement', 'shipment', 'misunderstanding'],

  text: [
    {
      heading: null,
      text: 'Orders sometimes go sideways, and calm English turns stress into trust. Pair "was supposed to" and "turned out to be" to explain what happened with "What I meant was…" and "I didn’t mean to…" to clarify politely.',
      audio: '/audio/day61/intro.mp3',
    },
    {
      heading: 'Claire Dubois, 28, online ceramics shop coordinator, Providence',
      text: '\u201CLast Tuesday a restaurant shipment was supposed to leave Providence with twelve blue bowls. Instead, a label mix-up happened at our packing bench, and the parcel turned out to be filled with mismatched green teacups! When the chef emailed, she worried her order had been damaged by the courier. I called right away to reassure her and verify her tracking number. She sounded tense until I said gently, \u2018I didn\u2019t mean to rush your box—nothing broke in the bubble wrap. What I meant was that our shelf tags got swapped.\u2019 We sent a free replacement that afternoon, and resolving the misunderstanding honestly won us a loyal regular.\u201D',
      audio: '/audio/day61/claire.mp3',
    },
    {
      heading: 'Samir Haddad, 37, print-shop customer lead, Omaha',
      text: '\u201CAt my Omaha print shop, a quick phone call prevents big headaches. Yesterday a bakery owner emailed about a paper invoice that was supposed to cover fifty menu cards, yet the total turned out to be double her quote. She thought I was charging an extra rush fee. I smiled and told her, \u2018Oh, that\u2019s not what I meant at all! What I meant was fifty glossy menus plus fifty matching flyers—I didn\u2019t mean to confuse you.\u2019 After we checked the order sheet to verify the count, I updated the invoice in two minutes. When you reassure customers quickly and clarify calmly, almost any mix-up is easy to resolve.\u201D',
      audio: '/audio/day61/samir.mp3',
    },
  ],

  helpfulWords: [
    { word: 'parcel', meaning: 'a wrapped box or padded package sent through the mail or carrier' },
    { word: 'courier', meaning: 'a delivery driver or carrier service that carries packages door to door' },
    { word: 'bubble wrap', meaning: 'clear plastic sheet with tiny air pockets that cushions fragile goods' },
    { word: 'tracking number', meaning: 'a unique code used online to follow a package from shop to doorstep' },
  ],

  trueFalse: [
    { statement: 'Claire’s restaurant shipment was supposed to contain twelve blue bowls, not green teacups.', answer: true, why: '\u201CLast Tuesday a restaurant shipment was supposed to leave Providence with twelve blue bowls. Instead, a label mix-up happened... and the parcel turned out to be filled with mismatched green teacups!\u201D' },
    { statement: 'The ceramic bowls inside Claire’s parcel broke because she forgot to use bubble wrap.', answer: false, why: '\u201C\u2018I didn\u2019t mean to rush your box—nothing broke in the bubble wrap. What I meant was that our shelf tags got swapped.\u2019\u201D' },
    { statement: 'Claire sent a free replacement the same afternoon and kept a loyal customer.', answer: true, why: '\u201CWe sent a free replacement that afternoon, and resolving the misunderstanding honestly won us a loyal regular.\u201D' },
    { statement: 'Samir charged the Omaha bakery owner an extra rush fee on her menu invoice.', answer: false, why: '\u201C\u2018Oh, that\u2019s not what I meant at all! What I meant was fifty glossy menus plus fifty matching flyers—I didn\u2019t mean to confuse you.\u2019\u201D' },
    { statement: 'Samir updated the bakery’s invoice in two minutes after verifying the order sheet.', answer: true, why: '\u201CAfter we checked the order sheet to verify the count, I updated the invoice in two minutes.\u201D' },
  ],

  choice: [
    {
      question: 'What caused the mix-up in Claire’s Providence ceramics shop?',
      options: [
        'The courier dropped the parcel on the sidewalk.',
        'The shelf labels got swapped at the packing bench, so mismatched green teacups were shipped instead of blue bowls.',
        'The chef forgot to pay her invoice before Tuesday.',
      ],
      answer: 1,
      why: '\u201CInstead, a label mix-up happened at our packing bench, and the parcel turned out to be filled with mismatched green teacups!... What I meant was that our shelf tags got swapped.\u201D',
    },
    {
      question: 'Why did the bakery owner’s paper invoice turn out to be double her quote?',
      options: [
        'Because the draft invoice listed fifty matching flyers in addition to the fifty glossy menus.',
        'Because Samir had delivered damaged menu cards twice.',
        'Because shipping tracking numbers doubled in price overnight.',
      ],
      answer: 0,
      why: '\u201C\u2018What I meant was fifty glossy menus plus fifty matching flyers—I didn\u2019t mean to confuse you.\u2019\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Handling Problems & Clarifying Calmly',
    subtitle: 'Contrast what was planned with what really happened using "be supposed to" and "turned out to be" (Rule A), then disarm tension with "What I meant was…" and "I didn’t mean to…" (Rule B)!',
    visual: {
      kind: 'clarifying_problems_flow',
      steps: [
        { label: 'Expected vs. Actual', frame: 'was supposed to + V  →  turned out to be', example: 'The box was supposed to hold bowls, but turned out mismatched.', tone: 'blue' },
        { label: 'Clarify Clearly', frame: 'That’s not what I meant · What I meant was…', example: 'What I meant was fifty menus, not an extra rush fee.', tone: 'green' },
        { label: 'Disarm & Repair', frame: 'I didn’t mean to + base verb', example: 'I didn’t mean to confuse you—I’ll update the invoice now.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'It suppose to arrive Tuesday.', good: 'It was supposed to arrive Tuesday.' },
        { bad: 'The box turned out be cracked.', good: 'The box turned out to be cracked.' },
        { bad: 'I didn’t meant to confuse you.', good: 'I didn’t mean to confuse you.' },
        { bad: 'What I mean was ten blue mugs.', good: 'What I meant was ten blue mugs.' },
      ],
    },
    rules: {
      A: {
        title: 'Expected Plans vs. Actual Results — be supposed to + base verb · turn out (to be)',
        formula: 'Subject + am/is/are/was/were + supposed to + base verb   ·   turned out + (to be) + adj / noun',
        examples: [
          'The restaurant shipment was supposed to leave Providence with twelve blue bowls. (Always keep "be" + "-d" in "supposed"!)',
          'The parcel turned out to be filled with mismatched green teacups.',
          'Her invoice was supposed to cover fifty menus, yet the total turned out to be double.',
        ],
        wrongHint: 'Rule A: always include BE + "supposed to" (with "-d": "was supposed to leave"), and include "to be" before a noun or phrase in "turned out to be"!',
        noticeWrongHint: 'Look again: sentences contrasting expected plans ("was supposed to") with actual results ("turned out to be") follow Rule A.',
      },
      B: {
        title: 'Calm Clarification & Intent — What I meant was… · That’s not what I meant · I didn’t mean to…',
        formula: 'What I meant was (that)…   ·   That’s not what I meant.   ·   I didn’t mean to + BASE VERB',
        examples: [
          'Oh, that’s not what I meant at all!',
          'What I meant was that our shelf tags got swapped. (past "meant" + "was"!)',
          'I didn’t mean to rush your box—I apologize for the mix-up. (base verb "mean" after "didn’t"!)',
        ],
        wrongHint: 'Rule B: after "didn’t", use base verb "mean" ("I didn’t mean to confuse you", NEVER "didn’t meant"), and match past tense in "What I meant was…"!',
        noticeWrongHint: 'Look again: clarifying phrases explaining your true intent ("What I meant was…", "That’s not what I meant", "I didn’t mean to…") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never drop "be" or the "-d" in "supposed to":',
        body: 'In fast speech the "-d" sounds quiet before "to", so learners often write "It suppose to arrive". Always write "It was supposed to arrive" or "It’s supposed to arrive".',
      },
      {
        lead: 'After "didn’t", keep "mean" in base form:',
        body: 'Say "I didn’t mean to send the wrong invoice" (NOT "I didn’t meant to"). Use past "meant" only in affirmative/statement frames: "What I meant was…"',
      },
      {
        lead: '"Turned out to be" vs. "turned out + adjective":',
        body: 'Before a noun or past participle phrase, keep "to be" ("turned out to be a mix-up", "turned out to be double"). Before a short adjective, "to be" is optional ("turned out great / fine").',
      },
    ],
    highlightButton: 'Highlight problem-clarifying structures in the text',
    highlightRegex:
      /\b(was supposed to leave|turned out to be filled|I didn[’']t mean to rush|What I meant was|was supposed to cover|turned out to be double|that[’']s not what I meant|I didn[’']t mean to confuse)\b/g,
    noticePrompt: 'Does each line use Rule A (Expected vs. Actual: supposed to / turned out to be) or Rule B (Clarifying Intent: What I meant was / That’s not what I meant / didn’t mean to)?',
    notice: [
      { sentence: 'The restaurant shipment was supposed to leave Providence with twelve blue bowls.', rule: 'A' },
      { sentence: 'I didn’t mean to rush your box—nothing broke in the bubble wrap.', rule: 'B' },
      { sentence: 'The total on the invoice turned out to be double her quote.', rule: 'A' },
      { sentence: 'Oh, that’s not what I meant at all! What I meant was fifty glossy menus.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['The ceramic parcel suppose to reach Boston by noon.', 'The ceramic parcel was supposed to reach Boston by noon.'], answer: 1, rule: 'A' },
      { options: ['I didn’t mean to charge you twice for those menus.', 'I didn’t meant to charge you twice for those menus.'], answer: 0, rule: 'B' },
      { options: ['The missing tracking number turned out to be a tiny typo.', 'The missing tracking number turned out be a tiny typo.'], answer: 0, rule: 'A' },
      { options: ['What I meant was that the shelf labels got swapped.', 'What I mean was that the shelf labels got swapped.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the problem-clarifying mistake in each sentence',
    rewriteHint: 'Check "be supposed to + verb", "turned out to be", "What I meant was…", and "didn’t mean to + verb". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'The courier suppose to deliver the replacement before Friday.', word: 'fix', answers: ['The courier was supposed to deliver the replacement before Friday.', 'The courier is supposed to deliver the replacement before Friday.'], rule: 'A' },
      { sentence: 'The invoice error turned out be a simple misunderstanding.', word: 'fix', answers: ['The invoice error turned out to be a simple misunderstanding.'], rule: 'A' },
      { sentence: 'Those cups was supposed to match the blue bowls.', word: 'fix', answers: ['Those cups were supposed to match the blue bowls.'], rule: 'A' },
      { sentence: 'I apologize—I didn’t meant to swap the parcel tags.', word: 'fix', answers: ["I apologize—I didn't mean to swap the parcel tags.", "I apologize, I didn't mean to swap the parcel tags.", 'I apologize—I did not mean to swap the parcel tags.'], rule: 'B' },
      { sentence: 'What I mean was fifty menu cards, not fifty posters.', word: 'fix', answers: ['What I meant was fifty menu cards, not fifty posters.'], rule: 'B' },
      { sentence: 'That’s not what I mean at all!', word: 'past clarify', answers: ["That's not what I meant at all!", 'That is not what I meant at all!'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each customer-care sentence accurately',
    verbFormHint: 'Use the exact form of "be supposed to", "turn out to be", "What I meant was", or "didn’t mean to".',
    verbForm: [
      { before: 'This ceramic shipment', hint: 'be supposed to / leave · past', after: 'our studio on Tuesday morning.', answers: ['was supposed to leave'], rule: 'A' },
      { before: 'The green cups', hint: 'turn out / be · past', after: 'from a completely different order.', answers: ['turned out to be'], rule: 'A' },
      { before: 'The courier', hint: 'be supposed to / scan · present', after: 'the tracking number at the front door.', answers: ['is supposed to scan', "'s supposed to scan"], rule: 'A' },
      { before: 'I apologize—I', hint: 'not / mean / confuse', after: 'you with the extra flyer quote.', answers: ["didn't mean to confuse", 'did not mean to confuse'], rule: 'B' },
      { before: '', hint: 'What / mean / be · past', after: 'that your replacement parcel ships free today.', answers: ['What I meant was'], rule: 'B' },
      { before: 'Wait a second—', hint: 'that / not / what / mean', after: 'when I wrote "double pack"!', answers: ["that's not what I meant", 'that is not what I meant'], rule: 'B' },
    ],
    questionsTitle: 'D · Resolve the shipping and print-shop misunderstandings calmly',
    questionsHint: 'Add the requested clarifying phrase in each short dialogue.',
    questionsWrongHint: 'Check Rule A ("was supposed to + V", "turned out to be") and Rule B ("What I meant was…", "I didn’t mean to + V").',
    questions: [
      { before: 'Why are there green teacups in my box? — Sorry! That parcel', hint: 'be supposed to / hold', after: 'twelve blue bowls.', answers: ['was supposed to hold'], answerLine: 'Sorry! That parcel was supposed to hold twelve blue bowls.' },
      { before: 'Were the plates cracked inside? — No, they', hint: 'turn out / be', after: 'completely safe in the bubble wrap.', answers: ['turned out to be'], answerLine: 'No, they turned out to be completely safe in the bubble wrap.' },
      { before: 'Are you adding a hidden rush fee? — No!', hint: 'What I meant / be', after: 'fifty menus plus fifty flyers.', answers: ['What I meant was'], answerLine: 'No! What I meant was fifty menus plus fifty flyers.' },
      { before: 'Why did the bill double? — I apologize; I', hint: 'not / mean / alarm', after: 'you before verifying the count.', answers: ["didn't mean to alarm", 'did not mean to alarm'], answerLine: 'I apologize; I didn’t mean to alarm you before verifying the count.' },
    ],
    wordBank: ['mix-up', 'shipment', 'misunderstanding', 'resolve', 'replacement', 'verify'],
    vocabGaps: [
      { before: 'Swapped shelf stickers caused an embarrassing order', after: '.', answers: ['mix-up'] },
      { before: 'Claire packed the fragile bowl', after: 'in thick bubble wrap.', answers: ['shipment'] },
      { before: 'One calm five-minute call cleared up the billing', after: '.', answers: ['misunderstanding'] },
      { before: 'Good customer support teams work fast to', after: 'errors politely.', answers: ['resolve'] },
      { before: 'They mailed a free overnight', after: 'as soon as they spotted the error.', answers: ['replacement'] },
      { before: 'Please', after: 'the tracking number and item count on your invoice.', answers: ['verify'] },
    ],
    order: [
      { words: ['to leave', 'The shipment', 'on Tuesday', 'was supposed'], answer: ['The shipment', 'was supposed', 'to leave', 'on Tuesday'], end: '.', rule: 'A' },
      { words: ['turned out', 'mismatched cups', 'The box', 'to be'], answer: ['The box', 'turned out', 'to be', 'mismatched cups'], end: '.', rule: 'A' },
      { words: ['to confuse', 'you', 'I didn’t', 'mean'], answer: ['I didn’t', 'mean', 'to confuse', 'you'], end: '.', rule: 'B' },
      { words: ['was fifty', 'What I', 'glossy menus', 'meant'], answer: ['What I', 'meant', 'was fifty', 'glossy menus'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Clearing Up a Mix-Up Calmly',
    topicTitle: 'Clearing Up a Mix-Up Calmly',
    goalSummary:
      'Role-play or describe a real shipping, scheduling, or work misunderstanding for 3–5 turns. Use at least 3 Day 61 forms — including BOTH Rule A (be supposed to / turned out to be) AND Rule B (What I meant was… / That’s not what I meant / I didn’t mean to…) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice staying calm and crystal-clear when a mix-up happens. First question: tell me about a time an order, delivery, or plan wasn’t what was supposed to happen—what did it turn out to be, and how did you resolve it?',
    openingAudio: '/audio/day61/coach_open.mp3',
    prompt: 'Describe or role-play solving a mix-up with your AI coach using "be supposed to / turned out to be" (Rule A) and "What I meant was… / I didn’t mean to…" (Rule B).',
    intent: 'past_story',
    placeholder: 'Type or speak a full sentence, e.g. My parcel was supposed to arrive Tuesday, and when I called to verify it, there was a mix-up...',
    grammarRequirement: 'Use at least 3 Day 61 forms — including BOTH Rule A (be supposed to / turned out to be) AND Rule B (What I meant was… / That’s not what I meant / I didn’t mean to…).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Clarifying & problem repair',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'clarifying form',
    ideas: [
      'My shipment was supposed to include blue mugs, yet it turned out to be a mismatched set.',
      'I called to reassure them and said, “I didn’t mean to delay your invoice—let’s verify the count.”',
      'What I meant was that we will send a free replacement right away to resolve the misunderstanding.',
    ],
    example:
      'Last month a birthday shipment was supposed to arrive on Thursday, yet the parcel turned out to be mismatched plates instead of bowls. When I called the studio to verify my tracking number, the clerk quickly reassured me and said, “I didn’t mean to hold up your dinner—what I meant was that our shelf labels got swapped.” Sending a free replacement overnight resolved the mix-up right away.',
  },
};
