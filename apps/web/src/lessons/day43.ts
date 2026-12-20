/**
 * Day 43 — "As Soon As I Land" (American English, CEFR B1, about 39 minutes).
 * Week 7, Day 1. 100% original text (~255 running words), American spelling,
 * international names only (Hannah Morales, Devon Brooks), zero vocabulary
 * overlap with Days 1–42 or Weeks 8–10.
 */
import type { LessonDefinition } from './types';

export const DAY_43: LessonDefinition = {
  id: 'day-43',
  day: 43,
  title: 'As Soon As I Land',
  cardSubtitle: 'Airport arrivals & transit · Future Time Clauses (when / as soon as / until / before / after + Present Simple)',
  grammarTopic: 'Future Time Clauses: Present Simple After when / as soon as / until / before / after',
  vocabLead: 'Practical B1 words for airport arrivals, terminals, jetways, baggage carousels, rideshares, and staying in touch while in transit. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'land', meaning: 'to touch down safely on the ground in an airplane at the end of a flight', example: 'As soon as our plane lands in Austin, I will turn off airplane mode.', audio: '/audio/day43/v0.mp3' },
    { word: 'terminal', meaning: 'a main airport building where travelers arrive, depart, or switch flights', example: 'Meet me outside Terminal B after you claim your checked bag.', audio: '/audio/day43/v1.mp3' },
    { word: 'rideshare', meaning: 'an app-booked car ride that picks up passengers at a marked airport zone', example: 'Wait indoors until your rideshare driver pulls into Lane 3.', audio: '/audio/day43/v2.mp3' },
    { word: 'checkpoint', meaning: 'an airport station where officers verify documents or screen passengers and bags', example: 'Keep your passport handy before you reach the arrival checkpoint.', audio: '/audio/day43/v3.mp3' },
    { word: 'carousel', meaning: 'the moving belt in the arrivals hall that delivers checked bags to passengers', example: 'I will wait beside Carousel 4 until my green bag rolls out.', audio: '/audio/day43/v4.mp3' },
    { word: 'layover', meaning: 'a planned wait at an airport between two connecting flights', example: 'During a short layover, grab a quick coffee before your next plane boards.', audio: '/audio/day43/v5.mp3' },
    { word: 'curbside', meaning: 'the sidewalk area right outside a terminal where drivers pick up passengers', example: 'Wait inside the warm hall until our driver pulls up curbside.', audio: '/audio/day43/v6.mp3' },
    { word: 'jetway', meaning: 'the enclosed movable walkway connecting an airplane door directly to the terminal', example: 'As soon as we step off the jetway, we will follow the baggage signs.', audio: '/audio/day43/v7.mp3' },
    { word: 'alert', meaning: 'to send a quick message or signal so someone knows an update right away', example: 'Please alert the pickup crew as soon as your flight lands.', audio: '/audio/day43/v8.mp3' },
    { word: 'claim', meaning: 'to collect your own checked bag or item from the baggage area', example: 'After I claim my bag at the carousel, I am going to head outside.', audio: '/audio/day43/v9.mp3' },
  ],

  match: ['land', 'terminal', 'rideshare', 'carousel', 'curbside', 'alert'],
  matchMeaningOrder: ['curbside', 'alert', 'land', 'carousel', 'terminal', 'rideshare'],

  text: [
    {
      heading: null,
      text: 'When you talk about two future steps in American English, use Present Simple right after time words like when, as soon as, until, before, and after. Save "will" or "going to" for the main result clause.',
      audio: '/audio/day43/intro.mp3',
    },
    {
      heading: 'Hannah Morales, 31, software consultant, Austin',
      text: '\u201CI fly home to Austin tonight after a quick ninety-minute layover in Chicago. As soon as my plane lands on the tarmac, I will alert my brother so he doesn\u2019t leave home too early. Before I walk off the jetway toward the exit, I\u2019ll check which carousel handles baggage from Terminal A. Once I pass the arrival checkpoint with my passport, I\u2019m going to claim my checked bag right away. If I feel hungry after the flight, I will grab a warm pretzel near the glass doors. My brother always tells me, \u2018Stay inside until I pull up curbside!\u2019 When he texts me his lane number, I\u2019ll step outside with a smile.\u201D',
      audio: '/audio/day43/hannah.mp3',
    },
    {
      heading: 'Devon Brooks, 36, airport pickup coordinator, Minneapolis',
      text: '\u201CEvery evening at Minneapolis airport, our curbside team helps tired riders find their rideshare smoothly. When an international arrival reaches Terminal 2, passengers still need twenty minutes to walk down the jetway, clear the passport checkpoint, and claim baggage at the carousel. Because winter nights are bitter here, we alert drivers not to idle outside until riders actually step through the glass doors. As soon as a group waves curbside, their rideshare will pull right into Lane 3. Before each car leaves the pickup zone, our staff confirms every passenger\u2019s door is shut. After the last plane lands at midnight, I\u2019ll lock the booth and head home.\u201D',
      audio: '/audio/day43/devon.mp3',
    },
  ],

  helpfulWords: [
    { word: 'baggage', meaning: 'another everyday American English word for travel bags, seen on airport signs like "Baggage Claim"' },
    { word: 'passport', meaning: 'the official government booklet you present when crossing international borders' },
    { word: 'tarmac', meaning: 'the paved outdoor surface beside an airport terminal where airplanes park and roll' },
    { word: 'arrival', meaning: 'the moment a plane, train, or traveler reaches the destination' },
  ],

  trueFalse: [
    { statement: 'Hannah has a ninety-minute layover in Chicago before flying home to Austin.', answer: true, why: '\u201CI fly home to Austin tonight after a quick ninety-minute layover in Chicago.\u201D' },
    { statement: 'Hannah plans to alert her brother before her plane even takes off.', answer: false, why: '\u201CAs soon as my plane lands on the tarmac, I will alert my brother so he doesn\u2019t leave home too early.\u201D' },
    { statement: 'Hannah’s brother asks her to wait inside until he pulls up curbside.', answer: true, why: '\u201CMy brother always tells me, \u2018Stay inside until I pull up curbside!\u2019\u201D' },
    { statement: 'At Minneapolis airport, rideshare drivers idle curbside before riders leave the carousel.', answer: false, why: '\u201CBecause winter nights are bitter here, we alert drivers not to idle outside until riders actually step through the glass doors.\u201D' },
    { statement: 'Devon locks the booth and heads home after the last plane lands at midnight.', answer: true, why: '\u201CAfter the last plane lands at midnight, I\u2019ll lock the booth and head home.\u201D' },
  ],

  choice: [
    {
      question: 'What will Hannah check before she walks off the jetway toward the exit?',
      options: [
        'Which carousel handles baggage from Terminal A.',
        'Whether her Chicago layover has been extended.',
        'Which rideshare zone serves downtown Minneapolis.',
      ],
      answer: 0,
      why: '\u201CBefore I walk off the jetway toward the exit, I\u2019ll check which carousel handles baggage from Terminal A.\u201D',
    },
    {
      question: 'When does a rideshare pull into Lane 3 at Minneapolis airport?',
      options: [
        'As soon as the plane touches the tarmac.',
        'As soon as a group of riders waves curbside.',
        'Before passengers reach the passport checkpoint.',
      ],
      answer: 1,
      why: '\u201CAs soon as a group waves curbside, their rideshare will pull right into Lane 3.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Future Time Clauses (when / as soon as / until / before / after)',
    subtitle: 'Even when you are talking about tonight or next week, NEVER put "will" inside the time clause—use Present Simple after the time word (Rule A) and future forms in the main clause (Rule B)!',
    visual: {
      kind: 'future_time_clauses',
      markers: ['when', 'as soon as', 'until', 'before', 'after', 'once'],
      timeClauseExample: 'As soon as my plane lands (Present Simple)',
      mainClauseExample: 'I will alert my brother (Future result)',
      fullExample: 'As soon as my plane lands, I will alert my brother.',
      watchOut: [
        { bad: 'When I will land, I call you.', good: 'When I land, I will call you.' },
        { bad: 'Wait until the car will come.', good: 'Wait until the car comes.' },
        { bad: 'As soon as he will arrive, go.', good: 'As soon as he arrives, go.' },
        { bad: 'Text me before you will board.', good: 'Text me before you board.' },
      ],
    },
    rules: {
      A: {
        title: 'Time Clause — Time Linker + Present Simple (NEVER "will"!)',
        formula: 'when / as soon as / until / before / after / once + Subject + Present Simple (add -s for he/she/it)',
        examples: [
          'As soon as my plane lands on the tarmac, I will alert my brother.',
          'Wait inside the warm terminal until your rideshare arrives.',
          'After the last plane lands at midnight, I’ll lock the booth.',
        ],
        wrongHint: 'Rule A: use Present Simple right after "when / as soon as / until / before / after"—never write "will" inside the time clause, and remember -s for he/she/it!',
        noticeWrongHint: 'Look again: the part starting with "when / as soon as / until / before / after" uses Present Simple for future time (Rule A).',
      },
      B: {
        title: 'Main Clause — Future Result (will / going to / Imperative) & Comma Rule',
        formula: 'Time clause, + Main clause (will / going to / command)   OR   Main clause + time clause (no comma)',
        examples: [
          'I’ll check the carousel screen before I walk off the jetway.',
          'Once I pass the checkpoint, I’m going to claim my checked bag.',
          'Stay inside the terminal until I pull up curbside!',
        ],
        wrongHint: 'Rule B: put "will", "be going to", or a command ("Stay inside!") in the MAIN clause—and use a comma only when the time clause comes first.',
        noticeWrongHint: 'Look again: the main result clause carries the future verb ("will / going to") or imperative command (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Why does Present Simple talk about the future here?',
        body: 'In English, time words like "when", "as soon as", "before", "after", and "until" already point to the future, so adding "will" right after them sounds repetitive. Say "when the plane lands", never "when the plane will land".',
      },
      {
        lead: 'Don’t forget the third-person "-s" in the time clause:',
        body: 'Because the time clause is true Present Simple, singular subjects still need "-s / -es": "until the rideshare arrives", "after the plane lands", "as soon as the jetway opens".',
      },
      {
        lead: 'Choose the right linker for the exact timing:',
        body: '"As soon as" means immediately at that instant; "until" means up to that moment and then stopping; "once" works just like "as soon as" for a completed step.',
      },
    ],
    highlightButton: 'Highlight future time clauses in the text',
    highlightRegex:
      /\b(As soon as my plane lands|I will alert|Before I walk|I[’']ll check|Once I pass|I[’']m going to claim|until I pull up|When he texts|I[’']ll step|When an international arrival reaches|until riders actually step|As soon as a group waves|will pull|After the last plane lands|I[’']ll lock)\b/g,
    noticePrompt: 'Which part is highlighted — Rule A (Time Clause with Present Simple) or Rule B (Main Clause with Future / Imperative)?',
    notice: [
      { sentence: 'As soon as my plane lands on the tarmac, I will alert my brother.', rule: 'A' },
      { sentence: 'I’ll step outside with a smile when he texts me his lane number.', rule: 'B' },
      { sentence: 'Wait inside the terminal until your rideshare arrives.', rule: 'A' },
      { sentence: 'I’m going to claim my checked bag right away once I pass the checkpoint.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['As soon as the flight will land, Hannah will alert her brother.', 'As soon as the flight lands, Hannah will alert her brother.'], answer: 1, rule: 'A' },
      { options: ['Wait by Terminal 2 until the rideshare pulls up curbside.', 'Wait by Terminal 2 until the rideshare will pull up curbside.'], answer: 0, rule: 'A' },
      { options: ['After I claim my bag, I order a ride right away.', 'After I claim my bag, I will order a ride right away.'], answer: 1, rule: 'B' },
      { options: ['I’m going to grab tea before I step onto the jetway.', 'I going to grab tea before I will step onto the jetway.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the future time clause mistake in each sentence',
    rewriteHint: 'Remove "will" from the time clause (use Present Simple + -s for he/she/it) and keep a future form or imperative in the main clause. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'As soon as my flight will land, I will alert the hotel.', word: 'fix', answers: ['As soon as my flight lands, I will alert the hotel.', "As soon as my flight lands, I'll alert the hotel."], rule: 'A' },
      { sentence: 'Please stay inside until the rideshare will arrive curbside.', word: 'fix', answers: ['Please stay inside until the rideshare arrives curbside.'], rule: 'A' },
      { sentence: 'Before you will reach the checkpoint, take out your passport.', word: 'fix', answers: ['Before you reach the checkpoint, take out your passport.'], rule: 'A' },
      { sentence: 'When Devon finishes his shift, he locks the booth tonight.', word: 'fix', answers: ['When Devon finishes his shift, he will lock the booth tonight.', "When Devon finishes his shift, he'll lock the booth tonight."], rule: 'B' },
      { sentence: 'After Hannah claims her bag, she steps outside to Lane 3.', word: 'fix', answers: ['After Hannah claims her bag, she will step outside to Lane 3.', "After Hannah claims her bag, she'll step outside to Lane 3."], rule: 'B' },
      { sentence: 'When the carousel starts moving, I claim my bag right away.', word: 'fix', answers: ['When the carousel starts moving, I will claim my bag right away.', "When the carousel starts moving, I'll claim my bag right away."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with Present Simple or Future (will)',
    verbFormHint: 'Use Present Simple inside the time clause (when / as soon as / until / before / after) and "will + base verb" in the main clause.',
    verbForm: [
      { before: 'As soon as Hannah’s plane', hint: 'land', after: 'in Austin, she will text her brother.', answers: ['lands'], rule: 'A' },
      { before: 'Don’t go curbside until the driver', hint: 'alert', after: 'you of the lane number.', answers: ['alerts'], rule: 'A' },
      { before: 'After we', hint: 'claim', after: 'our baggage at Carousel 4, we’ll request a rideshare.', answers: ['claim'], rule: 'A' },
      { before: 'When the passengers wave outside Terminal 2, the car', hint: 'pull up', after: 'immediately.', answers: ['will pull up', "'ll pull up"], rule: 'B' },
      { before: 'Before I walk down the jetway, I', hint: 'check', after: 'my bag tag one last time.', answers: ['will check', "'ll check"], rule: 'B' },
      { before: 'Once our layover ends, we', hint: 'head', after: 'straight to Terminal A.', answers: ['will head', "'ll head"], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the airport arrival questions and replies',
    questionsHint: 'Fill in the missing future time clause or main future result using the prompt in parentheses.',
    questionsWrongHint: 'Check both halves: Present Simple after "when / as soon as / until / before / after", and "will + verb" for the future result.',
    questions: [
      { before: 'When will you call me tonight? — I’ll call you as soon as', hint: 'my plane / land', after: '.', answers: ['my plane lands'], answerLine: 'I’ll call you as soon as my plane lands.' },
      { before: 'Where should we wait? — Stay inside Terminal B until', hint: 'the rideshare / arrive', after: '.', answers: ['the rideshare arrives'], answerLine: 'Stay inside Terminal B until the rideshare arrives.' },
      { before: 'What will you do after you pass the checkpoint? — After I pass it,', hint: 'I / claim', after: 'my bag at Carousel 2.', answers: ['I will claim', "I'll claim"], answerLine: 'After I pass it, I’ll claim my bag at Carousel 2.' },
      { before: 'Will we have time for tea during the layover? — Yes, we’ll grab tea before', hint: 'the jetway / open', after: '.', answers: ['the jetway opens'], answerLine: 'Yes, we’ll grab tea before the jetway opens.' },
    ],
    wordBank: ['land', 'terminal', 'rideshare', 'carousel', 'curbside', 'alert'],
    vocabGaps: [
      { before: 'Passengers must stay buckled until the plane finishes its turn to', after: 'safely on the tarmac.', answers: ['land'] },
      { before: 'Walk across the skybridge to reach', after: 'B for international arrivals.', answers: ['terminal'] },
      { before: 'Hannah booked an app-based', after: 'that stops outside Lane 3.', answers: ['rideshare'] },
      { before: 'Check the arrival screen to find which baggage', after: 'carries bags from Chicago.', answers: ['carousel'] },
      { before: 'Because winter air is freezing, wait indoors until your ride pulls up', after: '.', answers: ['curbside'] },
      { before: 'Please', after: 'the pickup crew as soon as your flight touches down.', answers: ['alert'] },
    ],
    order: [
      { words: ['my plane lands,', 'I will alert', 'As soon as', 'my brother'], answer: ['As soon as', 'my plane lands,', 'I will alert', 'my brother'], end: '.', rule: 'A' },
      { words: ['until the rideshare', 'Wait inside', 'curbside', 'pulls up'], answer: ['Wait inside', 'until the rideshare', 'pulls up', 'curbside'], end: '.', rule: 'A' },
      { words: ['I will claim', 'the checkpoint,', 'After I pass', 'my baggage'], answer: ['After I pass', 'the checkpoint,', 'I will claim', 'my baggage'], end: '.', rule: 'B' },
      { words: ['will you', 'at the terminal', 'What', 'when you arrive', 'do'], answer: ['What', 'will you', 'do', 'when you arrive', 'at the terminal'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your Next Arrival & Step-by-Step Travel Plan',
    topicTitle: 'Your Next Arrival & Step-by-Step Travel Plan',
    goalSummary:
      'Chat for 3–5 short turns about what you will do step by step during your next trip, airport arrival, or busy evening commute. Use at least 3 Day 43 sentences — combining BOTH Rule A (Present Simple after when / as soon as / until / before / after) AND Rule B (will / going to / imperative in the main clause) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice planning clear future steps with when, as soon as, until, before, and after. First question: imagine your flight is landing in a new city tonight—what will you do as soon as you land, and where will you wait until your ride arrives?',
    openingAudio: '/audio/day43/coach_open.mp3',
    prompt: 'Describe your step-by-step future arrival or transit plan using Present Simple in time clauses (Rule A) and future forms in main clauses (Rule B).',
    intent: 'future_goal',
    placeholder: 'Type or speak a full sentence, e.g. As soon as my plane lands, I will alert my host and wait inside the terminal until my rideshare arrives…',
    grammarRequirement: 'Use at least 3 future time clause sentences — combining BOTH Rule A (time linker + Present Simple, never "will") AND Rule B (future result in the main clause).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Future time clauses',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'future time clause',
    ideas: [
      'As soon as my flight lands, I will alert my friend and check the carousel screen.',
      'Before I leave the terminal, I am going to claim my checked baggage after walking off the jetway.',
      'I will wait inside the warm doors until my rideshare pulls up curbside.',
    ],
    example:
      'As soon as my plane lands at the terminal tonight, I will alert my sister so she knows I arrived safely. Before I head curbside, I am going to walk off the jetway and claim my checked bag at the carousel. I will stay inside the warm doors until our rideshare pulls up.',
  },
};
