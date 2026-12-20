/**
 * Day 40 — "You’d Better Check First" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 5. 100% original text (~255 running words), American spelling, international names
 * only (Giselle Moreau, Samir Qureshi), zero vocabulary or grammar overlap with Days 1–39.
 */
import type { LessonDefinition } from './types';

export const DAY40: LessonDefinition = {
  id: 'day-40',
  day: 40,
  title: 'You’d Better Check First',
  cardSubtitle: 'Smart advice & travel preferences · had better (+ base verb) & would rather (+ base verb) vs. prefer (+ -ing)',
  grammarTopic: 'Urgent Advice (had better) & Preferences (would rather vs. prefer)',
  vocabLead: 'Practical B1 words for trail safety, flexible travel itineraries, scenic routes, and weighing sensible options before you set out. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'urgent', meaning: 'needing quick action right away because waiting could cause trouble', example: 'Checking the storm alert before entering the canyon is urgent advice.', audio: '/audio/day40/v0.mp3' },
    { word: 'caution', meaning: 'careful attention to avoid danger, mistakes, or sudden risk', example: 'Giselle always reminds Flagstaff hikers to step with caution after rain.', audio: '/audio/day40/v1.mp3' },
    { word: 'shortcut', meaning: 'a shorter, faster path that cuts off part of the normal route', example: 'You’d better not take that steep canyon shortcut on loose gravel.', audio: '/audio/day40/v2.mp3' },
    { word: 'scenic', meaning: 'offering wide, memorable natural views of mountains, forests, or water', example: 'Samir’s travelers would rather drive a scenic ridge road than sit in traffic.', audio: '/audio/day40/v3.mp3' },
    { word: 'itinerary', meaning: 'a planned schedule of places, stops, and times for a trip', example: 'A calm weekend itinerary leaves room for spontaneous coffee breaks.', audio: '/audio/day40/v4.mp3' },
    { word: 'flexible', meaning: 'easy to change or adjust smoothly when plans or weather shift', example: 'Keeping your Saturday schedule flexible lowers travel stress right away.', audio: '/audio/day40/v5.mp3' },
    { word: 'option', meaning: 'one choice you can pick from two or more possibilities', example: 'Taking the morning mountain train is a relaxing option for weekend visitors.', audio: '/audio/day40/v6.mp3' },
    { word: 'risk', meaning: 'the chance that something harmful, unsafe, or costly might happen', example: 'Packing a headlamp and full canteen reduces the risk of getting stuck after dusk.', audio: '/audio/day40/v7.mp3' },
    { word: 'sensible', meaning: 'showing good, practical judgment based on real facts rather than impulse', example: 'Sensible hikers prefer camping near marked trails to wandering off-route.', audio: '/audio/day40/v8.mp3' },
    { word: 'wise', meaning: 'thoughtful and smart because of real experience and foresight', example: 'Booking autumn mountain cabins early is always a wise decision.', audio: '/audio/day40/v9.mp3' },
  ],

  match: ['caution', 'shortcut', 'scenic', 'itinerary', 'flexible', 'sensible'],
  matchMeaningOrder: ['itinerary', 'sensible', 'shortcut', 'caution', 'flexible', 'scenic'],

  text: [
    {
      heading: null,
      text: 'Smart travelers know the difference between urgent safety advice and personal taste. Use "had better (not) + base verb" for practical warnings with real consequences, and express preferences cleanly with "would rather + base verb (than)" or "prefer + -ing (to -ing)".',
      audio: '/audio/day40/intro.mp3',
    },
    {
      heading: 'Giselle Moreau, 33, backcountry ranger, Flagstaff',
      text: '\u201CIn the canyons around Flagstaff, weather shifts quickly, so I always greet hikers with practical caution. Before leaving our ranger cabin, I tell groups, \u2018You\u2019d better check the trail map and fill your canteen before noon\u2014and you\u2019d better not take that loose canyon shortcut after rain.\u2019 It isn\u2019t a casual tip; it\u2019s urgent advice to avoid real risk! Most hikers agree it\u2019s wise to pack a headlamp too, even on short loops. Personally, I\u2019d rather walk a longer scenic ridge than scramble across wet rocks. When picking a campsite, sensible hikers prefer camping near marked trails to wandering off-route.\u201D',
      audio: '/audio/day40/giselle.mp3',
    },
    {
      heading: 'Samir Qureshi, 29, weekend trip planner, Charlotte',
      text: '\u201CAs a weekend trip planner in Charlotte, I love giving travelers flexible options without turning vacation into a race. When guests ask how to pack an itinerary, I say, \u2018You\u2019d better book mountain cabins early in autumn, and you\u2019d better not schedule five museums in one afternoon, or you\u2019ll feel burned out.\u2019 Every traveler has a different style: some friends would rather drive a scenic Blue Ridge highway than sit in city traffic, while others prefer riding a quiet train to driving at all. Choosing a sensible, unhurried pace is always the wise option\u2014you\u2019d better leave room for spontaneous coffee stops!\u201D',
      audio: '/audio/day40/samir.mp3',
    },
  ],

  helpfulWords: [
    { word: 'trail map', meaning: 'a printed or folded hiking map showing paths, elevations, and water points' },
    { word: 'canteen', meaning: 'a sturdy reusable bottle carried on hikes to hold drinking water' },
    { word: 'headlamp', meaning: 'a small strap-on forehead flashlight that keeps your hands free in the dark' },
    { word: 'campsite', meaning: 'a designated outdoor area where travelers pitch tents for the night' },
  ],

  trueFalse: [
    { statement: 'Giselle warns Flagstaff hikers not to take the loose canyon shortcut after rain.', answer: true, why: '\u201CYou\u2019d better check the trail map and fill your canteen before noon\u2014and you\u2019d better not take that loose canyon shortcut after rain.\u201D' },
    { statement: 'Giselle would rather scramble across wet rocks than walk a longer scenic ridge.', answer: false, why: '\u201CPersonally, I\u2019d rather walk a longer scenic ridge than scramble across wet rocks.\u201D' },
    { statement: 'Giselle says packing a headlamp is unnecessary on short canyon loops.', answer: false, why: '\u201CMost hikers agree it\u2019s wise to pack a headlamp too, even on short loops.\u201D' },
    { statement: 'Samir warns weekend guests not to schedule five museums in one afternoon.', answer: true, why: '\u201C...and you\u2019d better not schedule five museums in one afternoon, or you\u2019ll feel burned out.\u201D' },
    { statement: 'Some of Samir’s clients prefer riding a quiet train to driving through traffic.', answer: true, why: '\u201C...while others prefer riding a quiet train to driving at all.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Giselle call checking the trail map and filling a canteen "urgent advice"?',
      options: [
        'Because canyon weather shifts quickly and ignoring it creates real safety risk.',
        'Because the ranger cabin closes for lunch at eleven o’clock.',
        'Because hikers earn a free headlamp when they check in.',
      ],
      answer: 0,
      why: '\u201CIn the canyons around Flagstaff, weather shifts quickly, so I always greet hikers with practical caution... It isn\u2019t a casual tip; it\u2019s urgent advice to avoid real risk!\u201D',
    },
    {
      question: 'What advice does Samir give guests planning an autumn mountain getaway?',
      options: [
        'Skip scenic highways and book five museums in a single afternoon.',
        'Book mountain cabins early and leave room in the itinerary for unhurried coffee stops.',
        'Never keep a weekend schedule flexible.',
      ],
      answer: 1,
      why: '\u201CYou\u2019d better book mountain cabins early in autumn... you\u2019d better leave room for spontaneous coffee stops!\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Urgent Advice (had better) & Preferences (would rather vs. prefer)',
    subtitle: 'Use "had better (not) + base verb" for present/future warnings (never "to", never "hadn’t better"!), and pair "would rather + base verb + than" against "prefer + -ing + to + -ing"!',
    visual: {
      kind: 'had_better_would_rather',
      betterExample: 'You’d better check the trail map first.',
      betterNegExample: 'You’d better not take that shortcut.',
      ratherExample: 'I’d rather walk a scenic ridge than rush.',
      preferExample: 'They prefer riding a train to driving.',
      watchOut: [
        { bad: 'You’d better to check first.', good: 'You’d better check first.' },
        { bad: 'You hadn’t better skip water.', good: 'You’d better not skip water.' },
        { bad: 'I’d rather to take the train.', good: 'I’d rather take the train.' },
        { bad: 'I prefer hiking than driving.', good: 'I prefer hiking to driving.' },
      ],
    },
    rules: {
      A: {
        title: 'Urgent Practical Advice — had better (’d better) + base verb / had better not + base verb',
        formula: '+ : subject + had better (’d better) + base verb   ·   − : subject + had better not (’d better not) + base verb',
        examples: [
          'You’d better check the trail map and fill your canteen before noon. (NO "to"!)',
          'You’d better not take that loose canyon shortcut after rain. (NEVER "hadn’t better"!)',
          'You’d better book mountain cabins early in autumn, or they will sell out.',
        ],
        wrongHint: 'Rule A: "had better" always talks about NOW or the FUTURE (never past!), takes a bare base verb (no "to"), and puts "not" AFTER "better" ("had better not").',
        noticeWrongHint: 'Look again: urgent advice or warnings with "had better / ’d better (not)" follow Rule A.',
      },
      B: {
        title: 'Stating Preferences — would rather + base verb (than) vs. prefer + -ing (to -ing)',
        formula: 'would rather (’d rather) + base verb (+ than + base verb)   ·   prefer + -ing (+ to + -ing)  (NEVER "prefer … than"!)',
        examples: [
          'I’d rather walk a longer scenic ridge than scramble across wet rocks.',
          'Some friends would rather drive a Blue Ridge highway than sit in city traffic.',
          'Sensible hikers prefer camping near marked trails to wandering off-route.',
        ],
        wrongHint: 'Rule B: use "would rather + base verb (+ than + base verb)" with NO "to", and use "prefer + -ing + TO + -ing" (never "prefer … than"!).',
        noticeWrongHint: 'Look again: preference statements with "would rather … than" or "prefer … to …" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Remember what "’d" stands for in both structures!',
        body: 'In "You’d better check", "’d" means HAD ("You had better check"). In "I’d rather walk", "’d" means WOULD ("I would rather walk"). Both take a bare BASE VERB with zero "to"!',
      },
      {
        lead: 'Check the connector: "rather … THAN" vs. "prefer … TO":',
        body: 'Pair "would rather" with "than" ("would rather stay home than drive") and pair "prefer + -ing" with "to" ("prefer riding a train to driving"). Also use "would rather not + base verb" for negatives ("I’d rather not rush").',
      },
    ],
    highlightButton: 'Highlight had better, would rather & prefer in the text',
    highlightRegex:
      /\b(had better|would rather|You[’']d better check|you[’']d better not take|I[’']d rather walk|prefer camping|You[’']d better book|you[’']d better not schedule|prefer riding|you[’']d better leave)\b/g,
    noticePrompt: 'Does each sentence express Rule A (Urgent Advice: had better / ’d better not) or Rule B (Preference: would rather / prefer)?',
    notice: [
      { sentence: 'You’d better check the trail map and fill your canteen before noon.', rule: 'A' },
      { sentence: 'I’d rather walk a longer scenic ridge than scramble across wet rocks.', rule: 'B' },
      { sentence: 'You’d better not schedule five museums in one afternoon.', rule: 'A' },
      { sentence: 'Sensible hikers prefer camping near marked trails to wandering off-route.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['You’d better to check the trail map before noon.', 'You’d better check the trail map before noon.'], answer: 1, rule: 'A' },
      { options: ['You hadn’t better take that loose shortcut after rain.', 'You’d better not take that loose shortcut after rain.'], answer: 1, rule: 'A' },
      { options: ['I’d rather walk a scenic ridge than scramble across wet rocks.', 'I’d rather to walk a scenic ridge than scramble across wet rocks.'], answer: 0, rule: 'B' },
      { options: ['Many travelers prefer riding a quiet train to driving in traffic.', 'Many travelers prefer riding a quiet train than driving in traffic.'], answer: 0, rule: 'B' },
      { options: ['We’d better not forget our headlamp for the late return.', 'We don’t better forget our headlamp for the late return.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the advice or preference mistake in each sentence',
    rewriteHint: 'Drop "to" after "had better / would rather", move "not" after "better", and pair "prefer + -ing" with "to". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'You’d better to fill your canteen before entering the canyon.', word: 'fix', answers: ["You'd better fill your canteen before entering the canyon.", 'You had better fill your canteen before entering the canyon.'], rule: 'A' },
      { sentence: 'You hadn’t better schedule five museums in one afternoon.', word: 'fix', answers: ["You'd better not schedule five museums in one afternoon.", 'You had better not schedule five museums in one afternoon.'], rule: 'A' },
      { sentence: 'We better book our autumn mountain cabin tonight.', word: 'fix', answers: ["We'd better book our autumn mountain cabin tonight.", 'We had better book our autumn mountain cabin tonight.'], rule: 'A' },
      { sentence: 'I’d rather to drive a scenic highway than sit in traffic.', word: 'fix', answers: ["I'd rather drive a scenic highway than sit in traffic.", 'I would rather drive a scenic highway than sit in traffic.'], rule: 'B' },
      { sentence: 'Sensible hikers prefer camping near marked trails than wandering off-route.', word: 'fix', answers: ['Sensible hikers prefer camping near marked trails to wandering off-route.'], rule: 'B' },
      { sentence: 'Samir prefers keep every weekend itinerary flexible.', word: 'fix', answers: ['Samir prefers keeping every weekend itinerary flexible.', 'Samir prefers to keep every weekend itinerary flexible.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right advice or preference form',
    verbFormHint: 'Use "had better / ’d better (not) + base verb", "would rather / ’d rather + base verb", or "prefer + -ing + to".',
    verbForm: [
      { before: 'Storm clouds are building fast—we', hint: 'had better / pack', after: 'our headlamps before heading out.', answers: ["'d better pack", 'had better pack'], rule: 'A' },
      { before: 'The gravel is wet, so you', hint: 'had better not / take', after: 'that steep canyon shortcut today.', answers: ["'d better not take", 'had better not take'], rule: 'A' },
      { before: 'Autumn cabins fill fast, so guests', hint: 'had better / reserve', after: 'their weekend rooms early.', answers: ["'d better reserve", 'had better reserve'], rule: 'A' },
      { before: 'On holiday, I', hint: 'would rather / explore', after: 'one scenic park than rush through five museums.', answers: ["'d rather explore", 'would rather explore'], rule: 'B' },
      { before: 'Most relaxed travelers prefer', hint: 'ride · -ing', after: 'a quiet regional train to driving on crowded freeways.', answers: ['riding'], rule: 'B' },
      { before: 'I’m tired after hiking, so I', hint: 'would rather not / cook', after: 'a complicated dinner at the campsite tonight.', answers: ["'d rather not cook", 'would rather not cook'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the practical travel exchanges',
    questionsHint: 'Give urgent advice with "had better / ’d better (not)" or state a preference with "would rather" or "prefer … to".',
    questionsWrongHint: 'Check Rule A (had better + base verb; had better not + base verb) and Rule B (would rather + base verb than; prefer + -ing to -ing).',
    questions: [
      { before: 'Is the trail map really necessary? — Yes! You', hint: 'had better / bring', after: 'one before you lose phone signal.', answers: ["'d better bring", 'had better bring'], answerLine: 'Yes! You’d better bring one before you lose phone signal.' },
      { before: 'Should we hike down after sunset? — No, we', hint: 'had better not / risk', after: 'walking on wet rocks in the dark.', answers: ["'d better not risk", 'had better not risk'], answerLine: 'No, we’d better not risk walking on wet rocks in the dark.' },
      { before: 'Do you want the fast highway or the ridge road? — I', hint: 'would rather / take', after: 'the scenic ridge road than sit in traffic.', answers: ["'d rather take", 'would rather take'], answerLine: 'I’d rather take the scenic ridge road than sit in traffic.' },
      { before: 'Do you like hotels or tents on weekend trips? — I prefer', hint: 'camp / stay', after: 'in a quiet forest to staying downtown.', answers: ['camping'], answerLine: 'I prefer camping in a quiet forest to staying downtown.' },
      { before: 'Should we add a sixth stop to our itinerary? — Honestly, I', hint: 'would rather not / rush', after: 'through our only day off.', answers: ["'d rather not rush", 'would rather not rush'], answerLine: 'Honestly, I’d rather not rush through our only day off.' },
    ],
    wordBank: ['caution', 'shortcut', 'scenic', 'itinerary', 'flexible', 'sensible'],
    vocabGaps: [
      { before: 'Wet canyon stone calls for extra', after: 'on every downward step.', answers: ['caution'] },
      { before: 'Taking an unmarked', after: 'often adds more risk than time saved.', answers: ['shortcut'] },
      { before: 'The', after: 'Blue Ridge overlook gave our group unforgettable mountain views.', answers: ['scenic'] },
      { before: 'Samir built a relaxed weekend', after: 'with only two main stops per day.', answers: ['itinerary'] },
      { before: 'Keeping your afternoon', after: 'makes sudden rainstorms easy to handle.', answers: ['flexible'] },
      { before: 'Checking water levels before noon is the most', after: 'habit for desert hikers.', answers: ['sensible'] },
    ],
    order: [
      { words: ['the trail map', 'You’d better', 'before noon', 'check'], answer: ['You’d better', 'check', 'the trail map', 'before noon'], end: '.', rule: 'A' },
      { words: ['take', 'You’d better not', 'after rain', 'that canyon shortcut'], answer: ['You’d better not', 'take', 'that canyon shortcut', 'after rain'], end: '.', rule: 'A' },
      { words: ['than sit', 'a scenic ridge', 'I’d rather drive', 'in city traffic'], answer: ['I’d rather drive', 'a scenic ridge', 'than sit', 'in city traffic'], end: '.', rule: 'B' },
      { words: ['to driving', 'riding a train', 'Many travelers', 'prefer'], answer: ['Many travelers', 'prefer', 'riding a train', 'to driving'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Smart Travel Advice & Personal Style',
    topicTitle: 'Smart Travel Advice & Personal Style',
    goalSummary:
      'Chat for 3–5 short turns giving practical safety/planning advice to a friend visiting your favorite city or trail, AND sharing your own travel preferences. Use at least 3 Day 40 forms — including BOTH Rule A (had better / ’d better (not) + base verb) AND Rule B (would rather + base verb (than) or prefer + -ing + to) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today you’re my expert local travel advisor! First question: imagine I’m planning a weekend trip to your favorite outdoor spot or city—what had I better do (or better not do) to stay safe and stress-free, and how would you rather spend a day off?',
    openingAudio: '/audio/day40/coach_open.mp3',
    prompt: 'Chat with your AI coach giving practical travel advice and sharing preferences using had better (not) (Rule A) and would rather / prefer (Rule B).',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. You’d better check the forecast first and better not rush your itinerary—I’d rather take a scenic walk than sit in traffic…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (had better / ’d better not + base verb) AND Rule B (would rather + base verb or prefer + -ing + to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'had better & would rather/prefer',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'advice or preference form',
    ideas: [
      'You’d better check the trail map early and fill your canteen before noon—canyon caution is always sensible.',
      'You’d better not pack too many stops into one itinerary, or you’ll miss the best flexible options.',
      'Personally, I’d rather follow a longer scenic path than risk a slippery shortcut.',
      'On weekends, I prefer riding a quiet train to driving through downtown traffic.',
    ],
    example:
      'If you visit the mountains near my city this autumn, you’d better book a cabin early and check the weather with real caution! You’d better not take unmarked shortcuts near dusk, because packing a headlamp and staying on marked routes is far more sensible. Personally, I’d rather keep a flexible itinerary than race between five crowded stops. I also prefer walking along scenic lakeside trails to driving in city traffic. Choosing a calm pace is always the wise option.',
  },
};
