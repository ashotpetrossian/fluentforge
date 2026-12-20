/**
 * Day 37 — "Getting Used to a New Rhythm" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 2. 100% original text (~255 running words), American spelling, international names
 * only (Leila Farouk, Henrik Lindqvist), zero vocabulary or grammar overlap with Days 1–36.
 */
import type { LessonDefinition } from './types';

export const DAY37: LessonDefinition = {
  id: 'day-37',
  day: 37,
  title: 'Getting Used to a New Rhythm',
  cardSubtitle: 'Adapting to new cities & schedules · be used to / get used to (+ noun / -ing) vs. Past Habit used to (+ base verb)',
  grammarTopic: 'be used to & get used to (+ noun / -ing) vs. Past Habit used to (+ base verb)',
  vocabLead: 'Useful B1 words for adjusting to a new city, climate, work shift, or local pace until an unfamiliar routine starts to feel like home. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'adjust', meaning: 'to slowly change your habits or mindset to fit a new situation', example: 'It took Leila a few weeks to adjust to twelve-hour winter hospital shifts.', audio: '/audio/day37/v0.mp3' },
    { word: 'unfamiliar', meaning: 'new and not yet known or comfortable to you', example: 'At first, the snowy streets and local slang felt completely unfamiliar.', audio: '/audio/day37/v1.mp3' },
    { word: 'custom', meaning: 'a traditional or usual social way of doing things in a place or group', example: 'She is quickly getting used to the friendly break-room customs at the clinic.', audio: '/audio/day37/v2.mp3' },
    { word: 'pace', meaning: 'the speed at which daily life, work, or movement happens', example: 'After a month, Henrik got used to keeping a steady pace on steep hills.', audio: '/audio/day37/v3.mp3' },
    { word: 'climate', meaning: 'the typical weather conditions of a city or region across the year', example: 'Moving from a coastal town to a dry mountain climate takes patience.', audio: '/audio/day37/v4.mp3' },
    { word: 'accent', meaning: 'the distinctive way people from a particular region pronounce words', example: 'Now she is used to hearing the warm Midwest accent all day long.', audio: '/audio/day37/v5.mp3' },
    { word: 'shift', meaning: 'a scheduled period of work hours, such as an overnight or morning block', example: 'Leila is finally used to working midnight hospital shifts in Rochester.', audio: '/audio/day37/v6.mp3' },
    { word: 'comfort', meaning: 'a calm feeling of ease, warmth, and relaxation in your surroundings', example: 'Sharing hot tea with coworkers brought real comfort during winter nights.', audio: '/audio/day37/v7.mp3' },
    { word: 'gradual', meaning: 'happening slowly step by step rather than all at once', example: 'Getting used to a new city is always a gradual process, never instant.', audio: '/audio/day37/v8.mp3' },
    { word: 'norm', meaning: 'something accepted as ordinary and expected in daily life', example: 'Biking in crisp mountain air soon became Henrik’s everyday norm.', audio: '/audio/day37/v9.mp3' },
  ],

  match: ['adjust', 'unfamiliar', 'custom', 'pace', 'gradual', 'norm'],
  matchMeaningOrder: ['gradual', 'custom', 'norm', 'adjust', 'unfamiliar', 'pace'],

  text: [
    {
      heading: null,
      text: 'Moving to a new city or changing your schedule takes time. To describe what already feels normal or is becoming easier, use "be used to" and "get used to" with a noun or -ing form—not the past habit "used to + base verb".',
      audio: '/audio/day37/intro.mp3',
    },
    {
      heading: 'Leila Farouk, 29, exchange nurse, Rochester',
      text: '\u201CWhen I moved from Cairo to Rochester for a hospital exchange, almost everything felt unfamiliar at first\u2014the snowy climate, the local Midwest accent, and even the six-hour timezone difference from home. Back in Egypt, I used to work mostly daytime clinics and walk home in mild evenings. Here I had to adjust to rotating twelve-hour nursing shifts and a thick winter coat. The change was gradual, though. Now I\u2019m used to checking patient charts at midnight, and I\u2019m getting used to the brisk pace and friendly break-room customs. Sharing warm tea with teammates brought real comfort and soon became the norm.\u201D',
      audio: '/audio/day37/leila.mp3',
    },
    {
      heading: 'Henrik Lindqvist, 35, urban cyclist, Salt Lake City',
      text: '\u201CIn Gothenburg, I used to ride flat coastal bike lanes to work every morning, so Salt Lake City\u2019s crisp mountain altitude surprised my lungs during my first month as a daily commuter. At first, I wasn\u2019t used to climbing long avenue hills in dry air, and I used to complain about carrying extra water bottles. Week by week, I got used to pacing my breathing on steep blocks. Today I\u2019m completely used to cycling through crisp mornings, and my friends say I\u2019m even getting used to the dry winter climate. Finding your comfort zone in a new place is always a gradual process.\u201D',
      audio: '/audio/day37/henrik.mp3',
    },
  ],

  helpfulWords: [
    { word: 'altitude', meaning: 'the height of a city or mountain above sea level, where air feels thinner' },
    { word: 'winter coat', meaning: 'a heavy, insulated jacket built for freezing snow and icy wind' },
    { word: 'commuter', meaning: 'someone who regularly travels between home and work each day' },
    { word: 'timezone', meaning: 'a geographic region of the world that shares the same standard clock time' },
  ],

  trueFalse: [
    { statement: 'When Leila first arrived in Rochester, the snowy climate and local accent already felt familiar to her.', answer: false, why: '\u201CWhen I moved from Cairo to Rochester for a hospital exchange, almost everything felt unfamiliar at first\u2014the snowy climate, the local Midwest accent, and even the six-hour timezone difference from home.\u201D' },
    { statement: 'Back in Egypt, Leila used to work mostly daytime clinics.', answer: true, why: '\u201CBack in Egypt, I used to work mostly daytime clinics and walk home in mild evenings.\u201D' },
    { statement: 'Leila is now used to checking patient charts at midnight.', answer: true, why: '\u201CNow I\u2019m used to checking patient charts at midnight, and I\u2019m getting used to the brisk pace and friendly break-room customs.\u201D' },
    { statement: 'In Gothenburg, Henrik used to climb steep mountain hills on his commute every morning.', answer: false, why: '\u201CIn Gothenburg, I used to ride flat coastal bike lanes to work every morning, so Salt Lake City\u2019s crisp mountain altitude surprised my lungs during my first month as a daily commuter.\u201D' },
    { statement: 'Henrik is now completely used to cycling through crisp Salt Lake City mornings.', answer: true, why: '\u201CToday I\u2019m completely used to cycling through crisp mornings, and my friends say I\u2019m even getting used to the dry winter climate.\u201D' },
  ],

  choice: [
    {
      question: 'What helped Leila feel comfort during her rotating hospital shifts in Rochester?',
      options: [
        'Switching back to daytime clinics immediately.',
        'Sharing warm tea with teammates in the break room.',
        'Calling friends in Egypt during midnight rounds.',
      ],
      answer: 1,
      why: '\u201CSharing warm tea with teammates brought real comfort and soon became the norm.\u201D',
    },
    {
      question: 'How did Henrik adjust to cycling at Salt Lake City’s higher altitude?',
      options: [
        'He gave up biking and bought a commuter pass.',
        'He moved back to flat coastal bike lanes in Gothenburg.',
        'Week by week, he got used to pacing his breathing on steep blocks.',
      ],
      answer: 2,
      why: '\u201CWeek by week, I got used to pacing my breathing on steep blocks.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: be used to / get used to (+ noun / -ing) vs. used to (+ base verb)',
    subtitle: 'Here "to" in "be used to" and "get used to" is a preposition—so ALWAYS follow it with a noun or verb-ing! Save "used to + base verb" strictly for finished past habits.',
    visual: {
      kind: 'used_to_trio',
      cards: [
        { tag: 'be used to · Normal Now', formula: 'am / is / are used to + noun / -ing', example: 'I’m used to checking charts at midnight.', tone: 'blue' },
        { tag: 'get used to · Adapting', formula: 'get / got / getting used to + noun / -ing', example: 'I’m getting used to the dry winter climate.', tone: 'green' },
        { tag: 'used to · Past Habit', formula: 'used to + base verb (no "be"!)', example: 'I used to ride flat coastal bike lanes.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'I’m used to wake up early.', good: 'I’m used to waking up early.' },
        { bad: 'She’s getting used to drive.', good: 'She’s getting used to driving.' },
        { bad: 'I used to biking in snow.', good: 'I used to bike in snow.' },
        { bad: 'I’m use to the fast pace.', good: 'I’m used to the fast pace.' },
      ],
    },
    rules: {
      A: {
        title: 'Familiarity & Adapting — be used to / get used to + noun or verb-ing',
        formula: 'be used to + noun / -ing (already normal)   ·   get used to + noun / -ing (becoming normal)',
        examples: [
          'Now I’m used to checking patient charts at midnight. (already normal → be used to + -ing)',
          'I’m getting used to the brisk pace and friendly break-room customs. (adapting → get used to + noun)',
          'Week by week, Henrik got used to pacing his breathing on steep hills. (past adaptation → got used to + -ing)',
        ],
        wrongHint: 'Rule A: after "be used to" or "get used to", "to" is a preposition—always use a NOUN or VERB-ING ("used to working", never "used to work"), and never drop the "-d" in "used"!',
        noticeWrongHint: 'Look again: "be used to" and "get used to" (+ noun or -ing) describe familiarity or adapting (Rule A).',
      },
      B: {
        title: 'Contrast with Past Habits — used to + base verb (NO "be" or "get"!)',
        formula: 'subject + used to + base verb  (finished past routine that is no longer true today)',
        examples: [
          'Back in Egypt, I used to work mostly daytime clinics. (finished past habit → base verb)',
          'In Gothenburg, Henrik used to ride flat coastal bike lanes every morning.',
          'At first he used to complain about carrying extra water bottles.',
        ],
        wrongHint: 'Rule B: for a finished past habit, use "used to + base verb" with NO "am/is/are/get" before it and NO "-ing" after it.',
        noticeWrongHint: 'Look again: "used to + base verb" (without be/get) talks about a finished past habit (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Why "-ing" after "be/get used to"?',
        body: 'In "I’m used to cold weather", "to" is a preposition before a noun. So when an action goes in that noun slot, it must be a gerund (-ing): "I’m used to working nights" (just like "look forward to seeing you").',
      },
      {
        lead: 'Keep the "-d" in "be/get used to" even in negatives and questions!',
        body: 'Unlike "didn’t use to" (past habit), "used" in "be/get used to" is an adjective—so keep the "-d" everywhere: "I wasn’t used to climbing hills" · "Are you getting used to the accent?"',
      },
    ],
    highlightButton: 'Highlight be used to, get used to & used to in the text',
    highlightRegex:
      /\b(be used to|get used to|I[’']m used to checking|I[’']m getting used to|I[’']m completely used to cycling|I[’']m even getting used to|wasn[’']t used to climbing|got used to pacing|used to work|used to ride|used to complain)\b/g,
    noticePrompt: 'Does each sentence show Rule A (be / get used to + noun / -ing for familiarity/adapting) or Rule B (used to + base verb for a finished past habit)?',
    notice: [
      { sentence: 'Now I’m used to checking patient charts at midnight.', rule: 'A' },
      { sentence: 'Back in Egypt, Leila used to work mostly daytime clinics.', rule: 'B' },
      { sentence: 'Week by week, Henrik got used to pacing his breathing on steep blocks.', rule: 'A' },
      { sentence: 'In Gothenburg, Henrik used to ride flat coastal bike lanes every morning.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Now I’m used to check patient charts at midnight.', 'Now I’m used to checking patient charts at midnight.'], answer: 1, rule: 'A' },
      { options: ['In Gothenburg, Henrik used to ride flat coastal bike lanes.', 'In Gothenburg, Henrik used to riding flat coastal bike lanes.'], answer: 0, rule: 'B' },
      { options: ['Week by week, he got used to pacing his breathing on hills.', 'Week by week, he got used to pace his breathing on hills.'], answer: 0, rule: 'A' },
      { options: ['Leila isn’t use to the six-hour timezone gap yet.', 'Leila isn’t used to the six-hour timezone gap yet.'], answer: 1, rule: 'A' },
      { options: ['Back in Egypt, she was used to work daytime clinics only.', 'Back in Egypt, she used to work daytime clinics only.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the "used to" mistake in each sentence',
    rewriteHint: 'Use "be/get used to + noun / -ing" (always with "-d"!) for familiarity/adapting, and "used to + base verb" (no be/get) for finished past habits. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Leila is used to work twelve-hour shifts in Rochester.', word: 'fix', answers: ['Leila is used to working twelve-hour shifts in Rochester.', "Leila's used to working twelve-hour shifts in Rochester."], rule: 'A' },
      { sentence: 'Henrik is getting used to climb steep mountain streets.', word: 'fix', answers: ['Henrik is getting used to climbing steep mountain streets.', "Henrik's getting used to climbing steep mountain streets."], rule: 'A' },
      { sentence: 'I’m not use to wearing a heavy winter coat every day.', word: 'fix', answers: ["I'm not used to wearing a heavy winter coat every day.", 'I am not used to wearing a heavy winter coat every day.'], rule: 'A' },
      { sentence: 'Back in Egypt, Leila used to walking home in mild weather.', word: 'fix', answers: ['Back in Egypt, Leila used to walk home in mild weather.'], rule: 'B' },
      { sentence: 'In Gothenburg, Henrik was used to ride flat bike lanes before moving.', word: 'fix', answers: ['In Gothenburg, Henrik used to ride flat bike lanes before moving.'], rule: 'B' },
      { sentence: 'At first, he used to complaining about carrying extra water.', word: 'fix', answers: ['At first, he used to complain about carrying extra water.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right form of the verb or expression',
    verbFormHint: 'Decide if the sentence needs "-ing" after be/get used to (Rule A) or a base verb after past-habit used to (Rule B).',
    verbForm: [
      { before: 'Now Leila is completely used to', hint: 'check · familiarity', after: 'patient charts during midnight rounds.', answers: ['checking'], rule: 'A' },
      { before: 'Back in Cairo, she used to', hint: 'work · past habit', after: 'mostly daytime hospital clinics.', answers: ['work'], rule: 'B' },
      { before: 'During his first month, Henrik wasn’t used to', hint: 'climb · familiarity', after: 'long hills at high altitude.', answers: ['climbing'], rule: 'A' },
      { before: 'Before moving to Utah, Henrik used to', hint: 'ride · past habit', after: 'flat coastal lanes in Sweden.', answers: ['ride'], rule: 'B' },
      { before: 'Gradually, new commuters get used to', hint: 'pack · adapting', after: 'extra layers for crisp mornings.', answers: ['packing'], rule: 'A' },
      { before: 'Years ago, I never used to', hint: 'drink · past habit', after: 'warm tea on night shifts, but now I love it.', answers: ['drink'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the short conversations about adapting to change',
    questionsHint: 'Fill in the missing "used to" verb form or phrase so each question and answer fits the meaning.',
    questionsWrongHint: 'Remember: "be/get used to + noun/-ing" = normal / becoming normal; "used to + base verb" = finished past habit.',
    questions: [
      { before: 'How are you handling night shifts? — Slowly, I’m getting used to', hint: 'sleep · -ing', after: 'during the daytime.', answers: ['sleeping'], answerLine: 'Slowly, I’m getting used to sleeping during the daytime.' },
      { before: 'Are you already', hint: 'familiar with · 2 words', after: 'the local Midwest accent?', answers: ['used to'], answerLine: 'Yes, I understand everyone easily now!' },
      { before: 'What did you', hint: 'past habit · do', after: 'before you started biking to work?', answers: ['use to do'], answerLine: 'I used to take the crowded subway every morning.' },
      { before: 'Was the high altitude tough at first? — Yes, I wasn’t used to', hint: 'breathe · -ing', after: 'such dry mountain air.', answers: ['breathing'], answerLine: 'Yes, I wasn’t used to breathing such dry mountain air.' },
      { before: 'Did Henrik live near mountains before? — No, he', hint: 'past habit · live', after: 'along the flat Swedish coast.', answers: ['used to live'], answerLine: 'No, he used to live along the flat Swedish coast.' },
    ],
    wordBank: ['adjust', 'unfamiliar', 'custom', 'pace', 'gradual', 'norm'],
    vocabGaps: [
      { before: 'It takes patience to', after: 'to a six-hour timezone gap and colder winters.', answers: ['adjust'] },
      { before: 'Every street corner looked', after: 'during Leila’s very first week in Rochester.', answers: ['unfamiliar'] },
      { before: 'Sharing tea on night breaks is a welcoming break-room', after: 'at her hospital.', answers: ['custom'] },
      { before: 'Henrik learned to keep a steady', after: 'so steep avenue hills wouldn’t tire him out.', answers: ['pace'] },
      { before: 'Feeling completely at home in a new city is usually a', after: 'journey.', answers: ['gradual'] },
      { before: 'Cycling in crisp winter air quickly became Henrik’s everyday', after: '.', answers: ['norm'] },
    ],
    order: [
      { words: ['to checking', 'at midnight', 'I’m used', 'patient charts'], answer: ['I’m used', 'to checking', 'patient charts', 'at midnight'], end: '.', rule: 'A' },
      { words: ['the dry climate', 'getting used', 'Henrik is', 'to'], answer: ['Henrik is', 'getting used', 'to', 'the dry climate'], end: '.', rule: 'A' },
      { words: ['flat coastal lanes', 'used to ride', 'In Gothenburg,', 'he'], answer: ['In Gothenburg,', 'he', 'used to ride', 'flat coastal lanes'], end: '.', rule: 'B' },
      { words: ['to the brisk pace', 'getting used', 'Are you', 'of work'], answer: ['Are you', 'getting used', 'to the brisk pace', 'of work'], end: '?', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Adjusting to a New Routine or Place',
    topicTitle: 'Adjusting to a New Routine or Place',
    goalSummary:
      'Chat for 3–5 short turns about a new schedule, city, job, or habit you had to adjust to—comparing what you used to do before with what you are used to (or still getting used to) now. Use at least 3 Day 37 forms — including BOTH Rule A (be used to / get used to + noun / -ing) AND Rule B (past habit used to + base verb) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about adjusting to a brand-new rhythm in life. First question: tell me about a new schedule, place, or daily habit you had to adjust to—what did you use to do before, and what are you used to (or still getting used to) doing now?',
    openingAudio: '/audio/day37/coach_open.mp3',
    prompt: 'Chat with your AI coach about adjusting to a new routine using be used to / get used to + noun/-ing (Rule A) and past habit used to + base verb (Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. I used to work late nights, and now I’m getting used to waking up early…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (be/get used to + noun/-ing) AND Rule B (past habit used to + base verb).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'be/get used to vs. used to',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'used-to structure',
    ideas: [
      'I used to commute by car every morning, so at first I wasn’t used to walking in a cold climate.',
      'Adjusting to an unfamiliar pace was gradual, yet now I’m used to planning my shifts ahead.',
      'I’m still getting used to hearing the local accent and learning new workplace customs.',
      'Drinking morning tea at my desk brought quiet comfort and soon became my daily norm.',
    ],
    example:
      'Two years ago I moved to a colder city for a new job, and everything felt unfamiliar at first. Back home I used to drive everywhere and work a slower schedule. During my first winter, adjusting to snowy streets and a heavy winter coat felt challenging. The change was gradual, though. Now I’m used to catching the early commuter train, and I’m getting used to the brisk pace of downtown life. Warm coffee with coworkers brought real comfort and quickly became the norm.',
  },
};
