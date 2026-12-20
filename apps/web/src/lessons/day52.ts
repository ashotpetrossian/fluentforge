/**
 * Day 52 — "It All Depends on Timing" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 3. 100% original text (~246 running words, B1 Preliminary length),
 * American spelling, international names only (Malik Osei, Bridget Gallagher),
 * zero vocabulary overlap with Days 1–42 or any other Week 7–10 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_52: LessonDefinition = {
  id: 'day-52',
  day: 52,
  title: 'It All Depends on Timing',
  cardSubtitle: 'Commuter reliability & bookings · Verb + Preposition Pairs (depend on, wait for, apologize for)',
  grammarTopic: 'Verb + Preposition Pairs: Fixed Partners (depend on, belong to, agree with) vs. Prep + -ing & Zero-Prep Traps',
  vocabLead: 'Reliable B1 words for dental checkups, commuter vanpools, city traffic, and the exact prepositions paired with everyday verbs. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'depend', meaning: 'to need someone or a condition in order to work smoothly or succeed', example: 'Morning arrival times always depend on highway traffic and weather.', audio: '/audio/day52/v0.mp3' },
    { word: 'headset', meaning: 'a wearable earpiece and microphone set used to talk hands-free by radio', example: 'Every radio headset belongs to one assigned morning vanpool driver.', audio: '/audio/day52/v1.mp3' },
    { word: 'booking', meaning: 'a reserved calendar time slot held for a clinic checkup or service visit', example: 'Please call before noon if you need to move your dental booking.', audio: '/audio/day52/v2.mp3' },
    { word: 'prompt', meaning: 'arriving, departing, or responding right on time without any delay', example: 'Hospital commuters love prompt vanpools that depart on the exact minute.', audio: '/audio/day52/v3.mp3' },
    { word: 'rely', meaning: 'to trust and count on a person or service to come through steadily', example: 'Hundreds of hospital nurses rely on our early express route.', audio: '/audio/day52/v4.mp3' },
    { word: 'insist', meaning: 'to state firmly that something must happen or be done a certain way', example: 'Malik insists on sending text updates twenty-four hours in advance.', audio: '/audio/day52/v5.mp3' },
    { word: 'reconfirm', meaning: 'to check and verify an upcoming booking or travel time a second time', example: 'Every afternoon the front desk calls patients to reconfirm Friday visits.', audio: '/audio/day52/v6.mp3' },
    { word: 'vanpool', meaning: 'a shared commuter passenger van running along a regular local route', example: 'Riders wait for the blue campus vanpool outside the east station doors.', audio: '/audio/day52/v7.mp3' },
    { word: 'traffic', meaning: 'the flow of cars, buses, and trucks moving along streets and highways', example: 'Heavy bridge traffic slowed every downtown van by fifteen minutes.', audio: '/audio/day52/v8.mp3' },
    { word: 'update', meaning: 'a fresh message giving riders or patients the latest time or route news', example: 'The clinic app sends an instant update whenever an earlier opening appears.', audio: '/audio/day52/v9.mp3' },
  ],

  match: ['depend', 'booking', 'prompt', 'reconfirm', 'vanpool', 'update'],
  matchMeaningOrder: ['prompt', 'update', 'depend', 'reconfirm', 'vanpool', 'booking'],

  text: [
    {
      heading: null,
      text: 'Many English verbs bond tightly to one specific preposition—"depend on", "wait for", "belong to", "agree with"—while other common verbs like "discuss", "call", and "enter" take NO preposition at all. Mastering both halves keeps your everyday English crisp.',
      audio: '/audio/day52/intro.mp3',
    },
    {
      heading: 'Malik Osei, 34, dental clinic coordinator, Raleigh',
      text: '\u201CA calm dental office really depends on smart timing and prompt communication every single day. Each afternoon I call patients to reconfirm their next checkup and send a quick update if an earlier booking opens up. I always listen to each caller carefully, because busy parents often rely on exact start times before school pickup. When highway traffic delays someone, they usually apologize for arriving late—and I quickly agree with their request to move the booking rather than rush. Our head dentist insists on greeting every visitor politely the moment they enter the bright waiting room, and then we discuss their chart calmly.\u201D',
      audio: '/audio/day52/malik.mp3',
    },
    {
      heading: 'Bridget Gallagher, 31, commuter transit dispatcher, Milwaukee',
      text: '\u201CAs a transit dispatcher in Milwaukee, I guide twelve prompt drivers through downtown rush hour five days a week. Hospital nurses and college students rely on our blue vanpool line every morning, so they never like to wait for a late ride in cold lake wind. Whenever unexpected gridlock blocks the river bridge, I immediately post a live update on our route app and apologize for holding up their commute. I also remind new drivers to listen to live weather bulletins before every shift. Every radio headset belongs to one assigned vanpool, and we discuss route adjustments right after lunch so pickups stay reliable.\u201D',
      audio: '/audio/day52/bridget.mp3',
    },
  ],

  helpfulWords: [
    { word: 'dispatcher', meaning: 'a coordinator who tracks vehicles and guides drivers along busy routes' },
    { word: 'rush hour', meaning: 'the busiest morning and evening commute period when roads are full' },
    { word: 'checkup', meaning: 'a routine medical or dental visit to verify that everything stays healthy' },
    { word: 'gridlock', meaning: 'heavy street traffic where vehicles barely move forward at all' },
  ],

  trueFalse: [
    { statement: 'Malik calls patients each afternoon to reconfirm checkups and send an update if an earlier booking opens up.', answer: true, why: '\u201CEach afternoon I call patients to reconfirm their next checkup and send a quick update if an earlier booking opens up.\u201D' },
    { statement: 'When highway traffic delays a patient, Malik refuses to move their dental booking.', answer: false, why: '\u201CWhen highway traffic delays someone, they usually apologize for arriving late—and I quickly agree with their request to move the booking rather than rush.\u201D' },
    { statement: 'Malik’s head dentist insists on greeting every visitor politely as they enter the waiting room.', answer: true, why: '\u201COur head dentist insists on greeting every visitor politely the moment they enter the bright waiting room, and then we discuss their chart calmly.\u201D' },
    { statement: 'Bridget guides twelve prompt vanpool drivers through downtown Milwaukee during rush hour.', answer: true, why: '\u201CAs a transit dispatcher in Milwaukee, I guide twelve prompt drivers through downtown rush hour five days a week.\u201D' },
    { statement: 'Bridget’s drivers share headsets randomly instead of keeping one assigned to each vanpool.', answer: false, why: '\u201CEvery radio headset belongs to one assigned vanpool, and we discuss route adjustments right after lunch so pickups stay reliable.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Malik listen carefully to every caller when confirming bookings?',
      options: [
        'Because busy parents often rely on exact start times before school pickup.',
        'Because the clinic closes during afternoon rush hour.',
        'Because patients prefer to wait in the hallway without a booking.',
      ],
      answer: 0,
      why: '\u201CI always listen to each caller carefully, because busy parents often rely on exact start times before school pickup.\u201D',
    },
    {
      question: 'What does Bridget do right away when unexpected gridlock blocks the river bridge?',
      options: [
        'She turns off the radio headsets until evening.',
        'She posts a live update on the route app and apologizes for holding up riders’ commute.',
        'She asks hospital nurses to move their morning shift.',
      ],
      answer: 1,
      why: '\u201CWhenever unexpected gridlock blocks the river bridge, I immediately post a live update on our route app and apologize for holding up their commute.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Verb + Preposition Pairs',
    subtitle: 'Memorize core verb + preposition partners (Rule A), and watch two high-value accuracy traps: preposition + -ing and zero-preposition verbs like discuss / call / enter (Rule B)!',
    visual: {
      kind: 'verb_preposition_map',
      pairs: [
        { verbPrep: 'depend on', example: 'Timing depends on traffic.' },
        { verbPrep: 'rely on', example: 'Nurses rely on the vanpool.' },
        { verbPrep: 'wait for', example: 'Riders wait for Van 4.' },
        { verbPrep: 'apologize for', example: 'Apologize for being late.' },
        { verbPrep: 'belong to / listen to', example: 'It belongs to Malik.' },
        { verbPrep: 'agree with', example: 'I agree with your plan.' },
      ],
      ingNote: 'Verb after a preposition → -ing (insist on checking). NO prep after: discuss, call, enter, answer!',
      watchOut: [
        { bad: 'It depends of the traffic.', good: 'It depends on the traffic.' },
        { bad: 'We discussed about timing.', good: 'We discussed timing.' },
        { bad: 'She called to the clinic.', good: 'She called the clinic.' },
        { bad: 'Listen the weather update.', good: 'Listen to the weather update.' },
      ],
    },
    rules: {
      A: {
        title: 'Fixed Verb + Preposition Partners',
        formula: 'depend / rely ON  ·  wait / apologize / apply FOR  ·  belong / listen TO  ·  agree WITH (a person / plan)',
        examples: [
          'A calm dental office really depends on smart timing, and parents rely on prompt checkups.',
          'Commuters never enjoy waiting for a delayed vanpool in cold wind.',
          'Every radio headset belongs to one vanpool, and I agree with your earlier booking.',
        ],
        wrongHint: 'Rule A: lock the exact partner — depend ON (never "of"), wait FOR, belong TO, listen TO (never omit "to"), and agree WITH!',
        noticeWrongHint: 'Look again: fixed verb + preposition pairs ("depend on", "wait for", "belong to", "agree with", "listen to") follow Rule A.',
      },
      B: {
        title: 'Preposition + -ing & Zero-Preposition Verbs (discuss, call, enter, answer)',
        formula: 'apologize for + -ing  ·  insist on + -ing   |   NO preposition: discuss [topic], call [person], enter [room], answer [question]',
        examples: [
          'Delayed patients apologize for arriving late, and the dentist insists on greeting everyone warmly.',
          'We discuss route adjustments right after lunch. (NOT "discuss about")',
          'Every afternoon I call patients before they enter the waiting room. (NOT "call to" or "enter into")',
        ],
        wrongHint: 'Rule B: use "-ing" after a preposition ("apologize for arriving", "insist on greeting"), and drop extra prepositions after "discuss", "call", "enter", and "answer"!',
        noticeWrongHint: 'Look again: preposition + "-ing" ("apologize for arriving", "insist on greeting") and zero-preposition verbs ("call patients", "discuss adjustments", "enter the room") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never translate "depend of" from other languages:',
        body: 'In English, BOTH "depend" and "rely" ALWAYS take "on": "It depends on traffic" · "Riders rely on prompt vanpools."',
      },
      {
        lead: 'Never drop "to" after "listen" or "for" after "wait":',
        body: 'Always include the preposition whenever an object follows: "listen to live bulletins" (NOT "listen live bulletins") and "wait for the vanpool" (NOT "wait the vanpool").',
      },
      {
        lead: 'Watch the four classic zero-preposition verbs:',
        body: 'Say "discuss the schedule" (NOT "discuss about"), "call the clinic" (NOT "call to"), "enter the waiting room" (NOT "enter into"), and "answer the phone" (NOT "answer to").',
      },
    ],
    highlightButton: 'Highlight verb + preposition & zero-prep phrases in the text',
    highlightRegex:
      /\b(depends on|call patients|listen to|rely on|apologize for arriving|agree with|insists on greeting|enter the bright waiting room|discuss their chart|wait for|apologize for holding|belongs to|discuss route adjustments)\b/g,
    noticePrompt: 'Does each example highlight Rule A (fixed verb + preposition pair) or Rule B (preposition + -ing OR zero-preposition verb)?',
    notice: [
      { sentence: 'Every morning hospital nurses rely on our prompt blue vanpool line.', rule: 'A' },
      { sentence: 'Bridget always apologizes for holding up their morning commute.', rule: 'B' },
      { sentence: 'Each radio headset belongs to one assigned vanpool driver.', rule: 'A' },
      { sentence: 'We discuss route adjustments right after lunch so pickups stay smooth.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Our arrival time depends on bridge traffic during rush hour.', 'Our arrival time depends of bridge traffic during rush hour.'], answer: 0, rule: 'A' },
      { options: ['Let’s discuss about the afternoon checkup schedule together.', 'Let’s discuss the afternoon checkup schedule together.'], answer: 1, rule: 'B' },
      { options: ['Drivers must listen to every live weather bulletin.', 'Drivers must listen every live weather bulletin.'], answer: 0, rule: 'A' },
      { options: ['The dentist insists on greeting every visitor politely.', 'The dentist insists to greet every visitor politely.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the verb + preposition or zero-preposition mistake in each line',
    rewriteHint: 'Fix wrong or missing prepositions, change verb forms to -ing after prepositions, or remove extra prepositions after discuss / call / enter. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'A prompt vanpool schedule depends of clear morning roads.', word: 'fix', answers: ['A prompt vanpool schedule depends on clear morning roads.'], rule: 'A' },
      { sentence: 'Commuters never enjoy waiting the blue vanpool in freezing wind.', word: 'fix', answers: ['Commuters never enjoy waiting for the blue vanpool in freezing wind.'], rule: 'A' },
      { sentence: 'That headset belongs with Malik at the front clinic desk.', word: 'fix', answers: ['That headset belongs to Malik at the front clinic desk.'], rule: 'A' },
      { sentence: 'At noon we will discuss about the new bridge route.', word: 'fix', answers: ['At noon we will discuss the new bridge route.'], rule: 'B' },
      { sentence: 'Please call to the clinic before reconfirming your checkup.', word: 'fix', answers: ['Please call the clinic before reconfirming your checkup.'], rule: 'B' },
      { sentence: 'He apologized for arrive ten minutes after his booking.', word: 'fix', answers: ['He apologized for arriving ten minutes after his booking.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the exact preposition (or zero-preposition verb)',
    verbFormHint: 'Use on, for, to, or with—add "-ing" when a verb cue is given, and keep zero-preposition verbs clean.',
    verbForm: [
      { before: 'Hundreds of hospital nurses rely', hint: 'prep · count on', after: 'Bridget’s early express vanpool.', answers: ['on'], rule: 'A' },
      { before: 'I completely agree', hint: 'prep · person/plan', after: 'your plan to move the checkup earlier.', answers: ['with'], rule: 'A' },
      { before: 'Drivers always listen', hint: 'prep · audio', after: 'the dispatcher’s live traffic updates.', answers: ['to'], rule: 'A' },
      { before: 'Malik insists', hint: 'prep + send', after: 'polite reminder updates twenty-four hours early.', answers: ['on sending'], rule: 'B' },
      { before: 'The driver apologized', hint: 'prep + miss', after: 'the earlier light during downtown gridlock.', answers: ['for missing'], rule: 'B' },
      { before: 'Right after lunch, our team will', hint: 'discuss · no prep', after: 'new rush-hour shortcuts.', answers: ['discuss'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the clinic and commuter conversations',
    questionsHint: 'Fill in the missing verb + preposition chunk (or clean zero-prep verb) to complete each reply.',
    questionsWrongHint: 'Check Rule A (depend on, wait for, belong to, agree with) and Rule B (apologize for + -ing, insist on + -ing, discuss / call with no preposition).',
    questions: [
      { before: 'Will the 8:10 vanpool arrive right on time? — That really', hint: 'depend / bridge traffic', after: 'this morning.', answers: ['depends on bridge traffic'], answerLine: 'Yes, it really depends on bridge traffic this morning.' },
      { before: 'Whose radio headset is on the counter? — That headset', hint: 'belong / Bridget', after: '.', answers: ['belongs to Bridget'], answerLine: 'It belongs to Bridget, our morning dispatcher.' },
      { before: 'Why did the caller sound so polite? — She wanted to', hint: 'apologize / be late', after: 'for her checkup.', answers: ['apologize for being late'], answerLine: 'She wanted to apologize for being late in rush hour.' },
      { before: 'What will you talk over at noon? — We will', hint: 'discuss / the new route', after: 'before afternoon gridlock starts.', answers: ['discuss the new route'], answerLine: 'We will discuss the new route cleanly without adding "about".' },
    ],
    wordBank: ['depend', 'booking', 'prompt', 'reconfirm', 'vanpool', 'update'],
    vocabGaps: [
      { before: 'Smooth clinic mornings', after: 'on accurate check-in notes and clear radio timing.', answers: ['depend'] },
      { before: 'Remember to check your Tuesday dental', after: 'before five o’clock.', answers: ['booking'] },
      { before: 'Commuters deeply appreciate a', after: 'driver who leaves right on the minute.', answers: ['prompt'] },
      { before: 'Every afternoon Malik calls patients to', after: 'their checkup time for the next day.', answers: ['reconfirm'] },
      { before: 'Nurses board the blue express', after: 'outside the east hospital doors.', answers: ['vanpool'] },
      { before: 'Our route app posts an instant', after: 'the second a bridge detour begins.', answers: ['update'] },
    ],
    order: [
      { words: ['smart timing', 'A calm clinic', 'really', 'depends on'], answer: ['A calm clinic', 'really', 'depends on', 'smart timing'], end: '.', rule: 'A' },
      { words: ['for arriving', 'late in traffic', 'She apologized', 'to Malik'], answer: ['She apologized', 'for arriving', 'late in traffic', 'to Malik'], end: '.', rule: 'B' },
      { words: ['belongs to', 'Every radio headset', 'vanpool driver', 'one assigned'], answer: ['Every radio headset', 'belongs to', 'one assigned', 'vanpool driver'], end: '.', rule: 'A' },
      { words: ['route adjustments', 'We discuss', 'right after lunch', 'every Tuesday'], answer: ['We discuss', 'route adjustments', 'right after lunch', 'every Tuesday'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Staying Prompt & Managing Bookings',
    topicTitle: 'Staying Prompt & Managing Bookings',
    goalSummary:
      'Chat for 3–5 short turns about commuting, clinic bookings, and staying on schedule. Use at least 3 Day 52 patterns — including BOTH Rule A (depend on / rely on / wait for / listen to / belong to / agree with) AND Rule B (apologize for + -ing / insist on + -ing, OR clean zero-prep discuss / call / enter) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice exact verb + preposition pairs while talking about schedules and commuting. First question: when you travel to an important booking or checkup, what does your timing depend on—and what do you do if traffic makes you wait or run late?',
    openingAudio: '/audio/day52/coach_open.mp3',
    prompt: 'Discuss your commute and scheduling habits with your AI coach using fixed verb + preposition pairs (Rule A) and prep + -ing or zero-prep verbs (Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. My morning commute depends on bridge traffic, so I always call the clinic and apologize for running late…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (depend on / rely on / wait for / listen to / agree with) AND Rule B (prep + -ing OR clean discuss / call / enter).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Verb + Preposition pairs',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'verb + preposition form',
    ideas: [
      'My morning commute depends on rush-hour traffic, so I rely on a prompt neighborhood vanpool.',
      'Whenever gridlock delays me, I call the office right away and apologize for arriving late.',
      'I insist on checking my route updates early so we can reconfirm my booking calmly.',
    ],
    example:
      'Staying prompt for my morning bookings really depends on downtown traffic, so I rely on the early blue vanpool. Whenever heavy gridlock slows us down, I call the office right away and apologize for arriving late. My coordinator always listens to me calmly and insists on sending a quick update so we can reconfirm the exact time smoothly.',
  },
};
