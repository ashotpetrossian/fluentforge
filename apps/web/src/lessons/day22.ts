/**
 * Day 22 — "Before We Even Arrived" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 1. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Priya Nair, Owen Carter),
 * zero vocabulary or grammar overlap with Days 1–21.
 */
import type { LessonDefinition } from './types';

export const DAY22: LessonDefinition = {
  id: 'day-22',
  day: 22,
  title: 'Before We Even Arrived',
  cardSubtitle: 'Travel mix-ups & past timelines · Past Perfect (had + V3) + Past Simple (before / by the time / already)',
  grammarTopic: 'Past Perfect (had + V3) + Past Simple: Earlier Past Events vs. Later Past Anchor',
  vocabLead: 'Useful Upper-B1 words for busy terminals, missing bags, quick saves, and the sequence of events in a travel story. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'realize', meaning: 'to suddenly notice or understand a fact you had not seen before', example: 'Priya opened the car trunk and realized her extra bag was missing.', audio: '/audio/day22/v0.mp3' },
    { word: 'luggage', meaning: 'the bags, packs, and cases a traveler brings on a trip (uncountable)', example: 'Owen locked the family’s tagged luggage inside the station office.', audio: '/audio/day22/v1.mp3' },
    { word: 'suitcase', meaning: 'a structured travel case with a handle for packing clothes and gear', example: 'She had already zipped her silver suitcase before the taxi arrived.', audio: '/audio/day22/v2.mp3' },
    { word: 'panic', meaning: 'to suddenly feel overwhelmed by fear and lose your calm', example: 'Don’t panic—the conductor had already found your bag on Platform 3.', audio: '/audio/day22/v3.mp3' },
    { word: 'vanish', meaning: 'to disappear suddenly without leaving an obvious clue behind', example: 'For ten anxious seconds, she thought her banner bag had vanished.', audio: '/audio/day22/v4.mp3' },
    { word: 'boarding', meaning: 'the process of passengers getting onto a plane, train, or ship', example: 'By the time they reached the gate, boarding had already started.', audio: '/audio/day22/v5.mp3' },
    { word: 'hurry', meaning: 'to move or act quickly because time is running short', example: 'We had to hurry down the stairs after the previous meeting ran late.', audio: '/audio/day22/v6.mp3' },
    { word: 'previous', meaning: 'happening or coming directly before the current one in time', example: 'Her colleague had stored the extra display box the previous evening.', audio: '/audio/day22/v7.mp3' },
    { word: 'check in', meaning: 'to register your arrival and luggage at a hotel, airport, or station desk', example: 'Thankfully, Priya had already checked in online before leaving home.', audio: '/audio/day22/v8.mp3' },
    { word: 'relief', meaning: 'a warm, calm feeling when a worry or tense problem ends safely', example: 'Seeing the relief on the travelers’ faces made Owen’s whole shift brighter.', audio: '/audio/day22/v9.mp3' },
  ],

  match: ['realize', 'luggage', 'panic', 'vanish', 'hurry', 'relief'],
  matchMeaningOrder: ['vanish', 'relief', 'realize', 'hurry', 'luggage', 'panic'],

  text: [
    {
      heading: null,
      text: 'When you tell a past story and need to look one step further back in time, American English uses the Past Perfect (had + past participle). Pairing it with Past Simple makes the exact order of events crystal clear.',
      audio: '/audio/day22/intro.mp3',
    },
    {
      heading: 'Priya Nair, 32, event organizer, Chicago',
      text: '\u201CLast October I flew to Boston for an arts festival, and my morning nearly turned chaotic. A previous client call had run twenty minutes late, so I had to hurry out the door. Luckily, I had already checked in on my phone and had packed my silver suitcase and laptop carry-on the night before. However, when I reached the airport drop-off lane, I opened the trunk and realized our box of stage banners had vanished! For ten seconds I started to panic because boarding was only forty minutes away. Then I spotted a text from my teammate—he had stored the extra luggage in a downtown station locker the previous evening so I wouldn\u2019t have to carry it. What a huge relief!\u201D',
      audio: '/audio/day22/priya.mp3',
    },
    {
      heading: 'Owen Carter, 37, train conductor, Denver',
      text: '\u201CAs a train conductor in Denver, I check the printed timetable before every single boarding call. Last snowy Tuesday, a family hurried onto Platform 2 out of breath. By the time they arrived, the earlier mountain express had already departed, and they hadn\u2019t checked the winter timetable change. Worse, they started to panic because their red suitcase wasn\u2019t on the cart and they thought it had vanished down the track. I smiled and told them to take a breath. Ten minutes earlier, I had noticed their tagged suitcase on the previous crew\u2019s cart and had locked it inside our secure luggage room. Seeing the instant relief on their faces when I rolled it out made my whole week.\u201D',
      audio: '/audio/day22/owen.mp3',
    },
  ],

  helpfulWords: [
    { word: 'timetable', meaning: 'a printed or digital schedule showing exact train or bus departure times' },
    { word: 'locker', meaning: 'a small lockable storage compartment in a station for keeping bags safe' },
    { word: 'conductor', meaning: 'the train staff member who checks tickets, manages boarding, and helps riders' },
    { word: 'carry-on', meaning: 'a small travel bag you bring into the airplane cabin instead of checking' },
  ],

  trueFalse: [
    { statement: 'Priya had already checked in on her phone before she reached the airport.', answer: true, why: '\u201CLuckily, I had already checked in on my phone and had packed my silver suitcase and laptop carry-on the night before.\u201D' },
    { statement: 'Priya’s box of stage banners had actually been lost at the airport security line.', answer: false, why: '\u201CThen I spotted a text from my teammate—he had stored the extra luggage in a downtown station locker the previous evening...\u201D' },
    { statement: 'Owen works as a train conductor in Denver and checks the timetable before every boarding call.', answer: true, why: '\u201CAs a train conductor in Denver, I check the printed timetable before every single boarding call.\u201D' },
    { statement: 'By the time the family reached Platform 2, the earlier mountain express was still waiting for them.', answer: false, why: '\u201CBy the time they arrived, the earlier mountain express had already departed, and they hadn\u2019t checked the winter timetable change.\u201D' },
    { statement: 'Owen had already locked the family’s red suitcase inside the secure luggage room before they arrived.', answer: true, why: '\u201CTen minutes earlier, I had noticed their tagged suitcase on the previous crew\u2019s cart and had locked it inside our secure luggage room.\u201D' },
  ],

  choice: [
    {
      question: 'Why did Priya feel huge relief after checking her phone?',
      options: [
        'Because her teammate had already stored the extra banners safely in a downtown locker.',
        'Because the festival had been moved to Chicago.',
        'Because boarding had been delayed until midnight.',
      ],
      answer: 0,
      why: '\u201CThen I spotted a text from my teammate—he had stored the extra luggage in a downtown station locker the previous evening so I wouldn\u2019t have to carry it. What a huge relief!\u201D',
    },
    {
      question: 'What had the family in Denver forgotten to do before hurrying to Platform 2?',
      options: [
        'They had forgotten to pack a carry-on bag.',
        'They hadn’t checked the winter timetable change.',
        'They hadn’t bought train tickets for their trip.',
      ],
      answer: 1,
      why: '\u201CBy the time they arrived, the earlier mountain express had already departed, and they hadn\u2019t checked the winter timetable change.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Past Perfect (had + V3) + Past Simple',
    subtitle: 'Use Past Perfect (had + V3) for the EARLIER past action (Action 1), and Past Simple for the LATER past moment (Action 2) that anchors your story!',
    visual: {
      kind: 'past_perfect_timeline',
      earlierLabel: 'Action 1 · Earlier Past (had + V3)',
      earlierExample: 'The train had already departed.',
      laterLabel: 'Action 2 · Later Past (Past Simple)',
      laterExample: 'By the time the family arrived.',
      markers: ['before', 'by the time', 'already', 'never … before', 'when'],
      watchOut: [
        { bad: 'She had went to the gate.', good: 'She had gone to the gate.' },
        { bad: 'Before we had arrived, it left.', good: 'Before we arrived, it had left.' },
        { bad: 'They didn’t had checked it.', good: 'They hadn’t checked it.' },
        { bad: 'He had panic at Platform 2.', good: 'He had panicked at Platform 2.' },
      ],
    },
    rules: {
      A: {
        title: 'Earlier Past Action — had / hadn’t + Past Participle (V3)',
        formula: 'Subject + had / hadn’t (+ already / never) + V3   ·   Had + subject + V3?',
        examples: [
          'I had already checked in on my phone before leaving for the airport.',
          'They hadn’t checked the winter timetable change.',
          'Ten minutes earlier, Owen had noticed their tagged suitcase and had locked it away.',
        ],
        wrongHint: 'Rule A: use "had / hadn’t + V3" (past participle: gone, left, checked, packed, vanished) for the action that happened FIRST.',
        noticeWrongHint: 'Look again: "had / hadn’t + V3" marks the earlier event that happened before another past point (Rule A).',
      },
      B: {
        title: 'Later Past Anchor — Past Simple with before / by the time / when',
        formula: 'By the time / Before / When + Past Simple (Action 2), + Past Perfect (Action 1)',
        examples: [
          'By the time they arrived at Platform 2, the earlier train had already departed.',
          'When I opened the trunk, I realized our box of banners had vanished.',
          'She felt huge relief after her teammate had sent the locker code.',
        ],
        wrongHint: 'Rule B: keep the "by the time / before / when" later anchor clause in Past Simple (NOT Past Perfect!).',
        noticeWrongHint: 'Look again: clauses naming the later past anchor ("By the time they arrived", "When I opened the trunk") use Past Simple (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Never put "had + V3" in BOTH halves of a "by the time" sentence!',
        body: 'The "by the time" clause is the LATER anchor (Past Simple): "By the time we arrived (2nd), boarding had already started (1st)." Putting "had" in both halves blurs which action came first.',
      },
      {
        lead: 'Watch irregular V3 forms and spelling after "had":',
        body: 'Use the 3rd form (V3), not V2: "had gone" (not "had went"), "had seen" (not "had saw"), "had left", "had forgotten", and add "-ked" to panic → "had panicked"!',
      },
    ],
    highlightButton: 'Highlight Past Perfect & timeline links in the text',
    highlightRegex:
      /\b(had run|had already checked in|had packed|had vanished|had stored|By the time they arrived|had already departed|hadn[’']t checked|had noticed|had locked)\b/g,
    noticePrompt: 'Which role does the underlined/featured clause play — Rule A (Earlier Past: had + V3) or Rule B (Later Past Anchor: Past Simple)?',
    notice: [
      { sentence: 'I had already checked in on my phone before the taxi came.', rule: 'A' },
      { sentence: 'By the time they arrived at Platform 2, the platform was quiet.', rule: 'B' },
      { sentence: 'They hadn’t checked the winter timetable change.', rule: 'A' },
      { sentence: 'When I opened the trunk, I saw only my silver suitcase.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['By the time we arrived, the express had already departed.', 'By the time we had arrived, the express already departed.'], answer: 0, rule: 'B' },
      { options: ['Priya had went to the wrong gate earlier.', 'Priya had gone to the wrong gate earlier.'], answer: 1, rule: 'A' },
      { options: ['They didn’t had checked the winter timetable.', 'They hadn’t checked the winter timetable.'], answer: 1, rule: 'A' },
      { options: ['When Owen opened the luggage room, the family felt instant relief.', 'When Owen had opened the luggage room, the family had felt relief.'], answer: 0, rule: 'B' },
      { options: ['Before the flight began boarding, she had already packed her carry-on.', 'Before the flight had begun boarding, she already packed her carry-on.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the Past Perfect or timeline mistake in each sentence',
    rewriteHint: 'Use "had / hadn’t + V3" for Action 1 (earlier) and Past Simple for the later "by the time / before / when" clause. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'By the time we had reached Platform 2, the train already left.', word: 'fix', answers: ['By the time we reached Platform 2, the train had already left.'], rule: 'B' },
      { sentence: 'Her teammate had went to the station locker the previous night.', word: 'fix', answers: ['Her teammate had gone to the station locker the previous night.'], rule: 'A' },
      { sentence: 'The family didn’t had checked the updated timetable.', word: 'fix', answers: ["The family hadn't checked the updated timetable.", 'The family had not checked the updated timetable.'], rule: 'A' },
      { sentence: 'Before boarding had started, Priya already checked in online.', word: 'fix', answers: ['Before boarding started, Priya had already checked in online.'], rule: 'B' },
      { sentence: 'I realized my red suitcase had vanish from the cart.', word: 'fix', answers: ['I realized my red suitcase had vanished from the cart.'], rule: 'A' },
      { sentence: 'When the conductor had arrived, the passengers already panicked.', word: 'fix', answers: ['When the conductor arrived, the passengers had already panicked.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with Past Perfect (had + V3) or Past Simple',
    verbFormHint: 'Decide which action happened FIRST (had + V3) and which was the LATER anchor (Past Simple).',
    verbForm: [
      { before: 'Luckily, Priya', hint: 'already / check in', after: 'on her phone before reaching the terminal.', answers: ['had already checked in'], rule: 'A' },
      { before: 'By the time the family', hint: 'arrive · later', after: 'on Platform 2, the earlier train was gone.', answers: ['arrived'], rule: 'B' },
      { before: 'Owen smiled because he', hint: 'lock · earlier', after: 'their red suitcase safely in the office.', answers: ['had locked'], rule: 'A' },
      { before: 'They felt worried because they', hint: 'not / check · earlier', after: 'the winter timetable.', answers: ["hadn't checked", 'had not checked'], rule: 'A' },
      { before: 'Before she', hint: 'open · later', after: 'the car trunk, she had felt completely calm.', answers: ['opened'], rule: 'B' },
      { before: 'When he rolled out the bag, everyone', hint: 'feel · later', after: 'instant relief.', answers: ['felt'], rule: 'B' },
    ],
    questionsTitle: 'D · Answer the travel-timeline prompts with Past Perfect',
    questionsHint: 'Complete each Past Perfect question or reply using "had / hadn’t + V3".',
    questionsWrongHint: 'Remember: Past Perfect questions put "Had" before the subject + V3 ("Had you checked in?"), and negatives use "hadn’t + V3".',
    questions: [
      { before: '', hint: 'you / pack · question', after: 'your carry-on before the taxi arrived?', answers: ['Had you packed'], answerLine: 'Yes, I had packed it the night before!' },
      { before: 'Why did Priya relax? Because her teammate', hint: 'store', after: 'the banners in a locker.', answers: ['had stored'], answerLine: 'He had stored them safely the previous evening.' },
      { before: '', hint: 'the train / leave · question', after: 'by the time they reached Platform 2?', answers: ['Had the train left', 'Had the train already left'], answerLine: 'Yes, it had left ten minutes earlier.' },
      { before: 'Why were they confused? They', hint: 'not / see', after: 'the updated timetable.', answers: ["hadn't seen", 'had not seen'], answerLine: 'They hadn’t seen the winter schedule sign.' },
      { before: 'Owen asked, “', hint: 'you / lose · question', after: 'a red suitcase on the earlier cart?”', answers: ['Had you lost'], answerLine: 'Yes! Seeing it safe was such a relief.' },
    ],
    wordBank: ['realize', 'luggage', 'panic', 'vanish', 'hurry', 'relief'],
    vocabGaps: [
      { before: 'Priya didn’t', after: 'the banner box was missing until she opened the trunk.', answers: ['realize'] },
      { before: 'Owen kept the family’s tagged', after: 'safe inside the locked station room.', answers: ['luggage'] },
      { before: 'Take a deep breath and try not to', after: 'when a train schedule changes.', answers: ['panic'] },
      { before: 'A heavy suitcase cannot simply', after: 'from a guarded platform.', answers: ['vanish'] },
      { before: 'Because the previous call ran late, she had to', after: 'to the airport.', answers: ['hurry'] },
      { before: 'Finding the lost bag brought everyone a wave of', after: '.', answers: ['relief'] },
    ],
    order: [
      { words: ['had already departed', 'By the time', 'the express', 'they arrived,'], answer: ['By the time', 'they arrived,', 'the express', 'had already departed'], end: '.', rule: 'B' },
      { words: ['checked in', 'Priya', 'before leaving', 'had already'], answer: ['Priya', 'had already', 'checked in', 'before leaving'], end: '.', rule: 'A' },
      { words: ['the timetable', 'hadn’t', 'They', 'checked'], answer: ['They', 'hadn’t', 'checked', 'the timetable'], end: '.', rule: 'A' },
      { words: ['the train', 'reached the gate', 'Had', 'before you', 'left'], answer: ['Had', 'the train', 'left', 'before you', 'reached the gate'], end: '?', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: A Travel Mix-Up & What Had Already Happened',
    topicTitle: 'A Travel Mix-Up & What Had Already Happened',
    goalSummary:
      'Tell a lively 3–5 turn story about a real or imagined travel rush, missed connection, or lost bag. Use at least 3 Day 22 forms — including BOTH Rule A (Past Perfect: had / hadn’t + V3) AND Rule B (Past Simple anchor with before / by the time / when) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice telling clear travel stories using Past Perfect (had + V3) and Past Simple. First question: tell me about a time you hurried to a station, airport, or event—what had already happened by the time you arrived?',
    openingAudio: '/audio/day22/coach_open.mp3',
    prompt: 'Tell your AI coach a travel story showing earlier events with Past Perfect (had / hadn’t + V3) and later moments with Past Simple (before / by the time / when).',
    intent: 'past_story',
    placeholder: 'Type or speak your story, e.g. By the time we arrived at the gate, boarding had already started because we hadn’t checked the timetable...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (Past Perfect: had / hadn’t + V3) AND Rule B (Past Simple anchor with before / by the time / when).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Past Perfect + Past Simple',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Past Perfect / timeline form',
    ideas: [
      'By the time I arrived at the station, the previous train had already left, so I started to panic.',
      'Thankfully, I had already checked in on my phone before I hurried out the door.',
      'When I opened the car trunk, I realized my suitcase had vanished—then my friend texted that he had locked it inside.',
      'What a relief when the conductor told us he had noticed our luggage ten minutes earlier!',
    ],
    example:
      'Last winter I had to hurry to the Denver rail station after a previous meeting ran late. By the time I arrived on the platform, boarding had already started! Suddenly I realized my suitcase wasn’t beside my carry-on, and I started to panic because I thought my luggage had vanished. Luckily, before I had even checked in at the desk, a kind conductor had noticed my bag near the locker room and had kept it safe. Seeing it again was such a huge relief!',
  },
};
