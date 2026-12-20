/**
 * Day 56 — "Would You Mind Waiting?" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 7 (Week 8 Finale before Week 8 Checkpoint Quiz). 100% original text (~254 running words),
 * American spelling, international names only (Anika Weber, Jae-Ho Kang),
 * zero vocabulary overlap with Days 1–42 or other Week 8 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_56: LessonDefinition = {
  id: 'day-56',
  day: 56,
  title: 'Would You Mind Waiting?',
  cardSubtitle: 'Boutique hotels & cafe hospitality · Polite Requests, Offers & Invitations (Would you mind + -ing?, I was wondering if…)',
  grammarTopic: 'Polite Requests, Offers & Invitations: Softened Requests (Would you mind / I was wondering / Could I possibly) vs. Warm Offers & Invitations',
  vocabLead: 'Gracious B1 words for boutique inns, cozy tea lounges, thoughtful guest care, and courteous requests and offers. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'hospitality', meaning: 'warm, generous, attentive welcoming care shown to visitors and guests', example: 'Charleston’s small inns are famous for their calm, personal hospitality.', audio: '/audio/day56/v0.mp3' },
    { word: 'reservation', meaning: 'an advance booking holding a specific hotel room or cafe table for you', example: 'I was wondering if we could move our dinner reservation to seven-thirty.', audio: '/audio/day56/v1.mp3' },
    { word: 'suite', meaning: 'a spacious hotel accommodation featuring both a bedroom and sitting room', example: 'The corner garden suite overlooks quiet brick paths and shaded oaks.', audio: '/audio/day56/v2.mp3' },
    { word: 'amenity', meaning: 'a thoughtful extra comfort provided for guests, like robes or loaner bikes', example: 'Complimentary morning bicycles are our guests’ favorite hotel amenity.', audio: '/audio/day56/v3.mp3' },
    { word: 'courteous', meaning: 'genuinely polite, respectful, and considerate in words and tone', example: 'A courteous question always earns a warmer answer than a blunt command.', audio: '/audio/day56/v4.mp3' },
    { word: 'accommodate', meaning: 'to happily adjust a schedule or space so a guest’s request fits smoothly', example: 'We are always happy to accommodate a late checkout whenever rooms allow.', audio: '/audio/day56/v5.mp3' },
    { word: 'complimentary', meaning: 'given completely free of charge as a welcoming gesture for guests', example: 'Every guest receives a complimentary cup of herbal tea upon arrival.', audio: '/audio/day56/v6.mp3' },
    { word: 'beverage', meaning: 'any warm or chilled drink served at a hotel lounge, cafe, or restaurant', example: 'Would you like a chilled citrus beverage while our bellhop brings your keycard?', audio: '/audio/day56/v7.mp3' },
    { word: 'seating', meaning: 'the arrangement of chairs, booths, and tables available for guests', example: 'Quiet veranda seating fills quickly on sunny spring afternoons in Santa Fe.', audio: '/audio/day56/v8.mp3' },
    { word: 'checkout', meaning: 'the moment hotel guests return their keycards and finish their stay', example: 'Could I possibly request a noon checkout before my afternoon train?', audio: '/audio/day56/v9.mp3' },
  ],

  match: ['hospitality', 'reservation', 'amenity', 'courteous', 'complimentary', 'checkout'],
  matchMeaningOrder: ['courteous', 'checkout', 'hospitality', 'complimentary', 'reservation', 'amenity'],

  text: [
    {
      heading: null,
      text: 'Courteous phrasing turns an awkward ask into a smooth exchange. Softening requests with "Would you mind…?", "Could I possibly…?", and "I was wondering if…" shows respect, while "Would you like…?" and "Let me…" create warm hospitality.',
      audio: '/audio/day56/intro.mp3',
    },
    {
      heading: 'Anika Weber, 30, boutique hotel host, Charleston',
      text: '\u201CTrue hospitality at our twelve-room inn in Charleston lives in warm smiles and courteous small phrases. When travelers arrive early before their garden suite is ready, I greet them calmly and ask, \u2018Would you mind waiting ten minutes in the courtyard? Would you like a complimentary cold beverage while our bellhop stores your bags?\u2019 Guests almost always laugh and say, \u2018Not at all!\u2019 Yesterday a couple stopped by the front desk and asked, \u2018I was wondering if we could request a one-o\u2019clock checkout tomorrow. Could I possibly borrow two bicycles—your best hotel amenity?\u2019 I handed over their fresh keycard and happily accommodated their weekend reservation update.\u201D',
      audio: '/audio/day56/anika.mp3',
    },
    {
      heading: 'Jae-Ho Kang, 37, tea-lounge owner, Santa Fe',
      text: '\u201CAt my quiet tea lounge in Santa Fe, we invite tired travelers to slow down the moment they step onto our sunlit brick veranda. Whenever outdoor seating looks nearly full, I greet newcomers warmly: \u2018Would you care to sit beside the stone fountain, or shall I prepare a shaded booth indoors?\u2019 Polite guests often ask, \u2018Would you mind refilling our ceramic teapot with fresh hot water?\u2019 or \u2018Would you mind if I opened the window slightly?\u2019 I always answer, \u2018No, of course not—let me take care of that right away!\u2019 Warm tone costs nothing, yet it turns a brief afternoon stop into genuine hospitality.\u201D',
      audio: '/audio/day56/jaeho.mp3',
    },
  ],

  helpfulWords: [
    { word: 'bellhop', meaning: 'a hotel staff member who helps guests carry bags and shows them to their rooms' },
    { word: 'teapot', meaning: 'a ceramic or cast-iron vessel for steeping and pouring hot loose-leaf tea' },
    { word: 'keycard', meaning: 'a flat electronic plastic card tapped to unlock a hotel room door' },
    { word: 'veranda', meaning: 'a sunlit covered outdoor porch lined with chairs beside a cafe or inn' },
  ],

  trueFalse: [
    { statement: 'When guests arrive before their suite is ready, Anika offers them a complimentary cold beverage.', answer: true, why: '\u201C\u2018Would you mind waiting ten minutes in the courtyard? Would you like a complimentary cold beverage while our bellhop stores your bags?\u2019\u201D' },
    { statement: 'When guests answer "Not at all!" to "Would you mind waiting?", it means they are annoyed and refusing to wait.', answer: false, why: '\u201CGuests almost always laugh and say, \u2018Not at all!\u2019\u201D (Saying "Not at all" means "No, I do not mind—happy to wait!")' },
    { statement: 'Anika was able to accommodate the couple’s one-o’clock checkout request.', answer: true, why: '\u201CI handed over their fresh keycard and happily accommodated their weekend reservation update.\u201D' },
    { statement: 'Jae-Ho’s tea lounge in Santa Fe only offers indoor booths with no outdoor veranda seating.', answer: false, why: '\u201CWhenever outdoor seating looks nearly full, I greet newcomers warmly: \u2018Would you care to sit beside the stone fountain, or shall I prepare a shaded booth indoors?\u2019\u201D' },
    { statement: 'When a guest asks to refill the ceramic teapot or open a window, Jae-Ho responds warmly with "No, of course not—let me take care of that right away!"', answer: true, why: '\u201CI always answer, \u2018No, of course not—let me take care of that right away!\u2019\u201D' },
  ],

  choice: [
    {
      question: 'What two requests did the couple make at Anika’s front desk yesterday?',
      options: [
        'Moving to an indoor booth and refilling a ceramic teapot.',
        'Requesting a one-o’clock checkout tomorrow and borrowing two hotel bicycles.',
        'Canceling their garden suite reservation and finding a bellhop.',
      ],
      answer: 1,
      why: '\u201C\u2018I was wondering if we could request a one-o\u2019clock checkout tomorrow. Could I possibly borrow two bicycles—your best hotel amenity?\u2019\u201D',
    },
    {
      question: 'How does Jae-Ho greet newcomers when the sunlit veranda seating is nearly full?',
      options: [
        'He asks them to wait outside without a beverage.',
        'He tells them to come back after checkout.',
        'He asks whether they would care to sit beside the fountain or if he should prepare a shaded indoor booth.',
      ],
      answer: 2,
      why: '\u201C\u2018Would you care to sit beside the stone fountain, or shall I prepare a shaded booth indoors?\u2019\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Polite Requests, Offers & Invitations',
    subtitle: 'Soften requests gracefully with Would you mind / Could I possibly / I was wondering if (Rule A), and make warm offers and invitations with Would you like / Shall I / Let me / Would you care to (Rule B)!',
    visual: {
      kind: 'polite_requests_scale',
      levels: [
        { toneLabel: 'Warm Offer & Invite', frame: 'Would you like…? / Let me…', example: 'Would you like a cold beverage?', tone: 'green' },
        { toneLabel: 'Courteous Request', frame: 'Would you mind + -ing / if I…?', example: 'Would you mind waiting ten minutes?', tone: 'blue' },
        { toneLabel: 'Extra Soft & Formal', frame: 'I was wondering if… / Could I possibly…?', example: 'Could I possibly check out at one?', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Would you mind to wait here?', good: 'Would you mind waiting here?' },
        { bad: 'I wonder if could we sit?', good: 'I was wondering if we could sit.' },
        { bad: 'Would you like sitting out?', good: 'Would you like to sit outside?' },
        { bad: 'Do you mind? — Yes, sure!', good: 'Do you mind? — Not at all!' },
      ],
    },
    rules: {
      A: {
        title: 'Softened Polite Requests — Would you mind / Could I possibly / I was wondering if',
        formula: 'Would you mind + -ing?   ·   Would you mind if I + Past Simple?   ·   Could I possibly + base verb?   ·   I was wondering if + subject + could + verb',
        examples: [
          'Would you mind waiting ten minutes in the courtyard? — Not at all!',
          'Would you mind if I opened the patio window slightly? — No, of course not!',
          'I was wondering if we could request a late checkout. Could I possibly borrow two bikes?',
        ],
        wrongHint: 'Rule A: use "-ing" after "Would you mind" (never "to wait"), keep statement order in "I was wondering if we could…" (never "if could we"), and say "Not at all!" to agree!',
        noticeWrongHint: 'Look again: softened requests using "Would you mind + -ing / if I + past", "Could I possibly…?", or "I was wondering if…" follow Rule A.',
      },
      B: {
        title: 'Warm Offers & Invitations — Would you like / Shall I / Let me / Would you care to',
        formula: 'Would you like + noun / to + base verb?   ·   Would you care to + base verb?   ·   Shall I / Can I + base verb?   ·   Let me + base verb',
        examples: [
          'Would you like a complimentary cold beverage while our bellhop stores your bags?',
          'Would you care to sit beside the fountain, or shall I prepare a shaded booth indoors?',
          'Let me refill your ceramic teapot and accommodate your reservation update right away!',
        ],
        wrongHint: 'Rule B: use "Would you like + noun / TO + verb" (NEVER "-ing"), "Would you care to + base verb", and bare base verbs after "Shall I" and "Let me"!',
        noticeWrongHint: 'Look again: courteous offers and invitations ("Would you like…?", "Would you care to…?", "Shall I…?", "Let me…") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Why "Not at all!" means YES after "Would you mind…?":',
        body: '"Mind" means "be bothered". So saying "No, not at all!" or "No, of course not!" means "I am NOT bothered — go right ahead!" Answering "Yes" can accidentally sound like you ARE bothered!',
      },
      {
        lead: 'Keep calm statement order inside "I was wondering if…":',
        body: 'Just like indirect questions, put SUBJECT before VERB and end with a period: "I was wondering if we could request late checkout." (NEVER "if could we request").',
      },
      {
        lead: 'Keep "Would you like to + verb" vs. "Would you mind + -ing" straight:',
        body: 'Inviting or offering? Use "to + base verb": "Would you like TO sit on the patio?" Asking a favor? Use "-ing": "Would you mind WAITING five minutes?"',
      },
    ],
    highlightButton: 'Highlight polite requests, offers & invitations in the text',
    highlightRegex:
      /\b(Would you mind waiting|Would you like a complimentary cold beverage|Not at all|I was wondering if we could request|Could I possibly borrow|Would you care to sit|shall I prepare|Would you mind refilling|Would you mind if I opened|No, of course not|let me take care of)\b/g,
    noticePrompt: 'Does each courteous expression act as Rule A (Softened Request) or Rule B (Warm Offer / Invitation)?',
    notice: [
      { sentence: 'Would you mind waiting ten minutes in the courtyard?', rule: 'A' },
      { sentence: 'Would you like a complimentary cold beverage while we store your bags?', rule: 'B' },
      { sentence: 'I was wondering if we could request a one-o’clock checkout tomorrow.', rule: 'A' },
      { sentence: 'Shall I prepare a shaded booth indoors for your group?', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Would you mind refilling our ceramic teapot with hot water?', 'Would you mind to refill our ceramic teapot with hot water?'], answer: 0, rule: 'A' },
      { options: ['Would you like sitting beside the sunlit patio fountain?', 'Would you like to sit beside the sunlit patio fountain?'], answer: 1, rule: 'B' },
      { options: ['I was wondering if could we check out at one o’clock.', 'I was wondering if we could check out at one o’clock.'], answer: 1, rule: 'A' },
      { options: ['Let me carry your luggage to the corner suite right away.', 'Let me to carry your luggage to the corner suite right away.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the polite request, offer, or invitation error in each sentence',
    rewriteHint: 'Fix verb forms (-ing vs. to + verb vs. bare base), word order in "I was wondering if…", or polite replies. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Would you mind to wait five minutes in our garden courtyard?', word: 'fix', answers: ['Would you mind waiting five minutes in our garden courtyard?'], rule: 'A' },
      { sentence: 'I was wondering if could I borrow two hotel bicycles today.', word: 'fix', answers: ['I was wondering if I could borrow two hotel bicycles today.'], rule: 'A' },
      { sentence: 'Could I possibly to request a late checkout before my train?', word: 'fix', answers: ['Could I possibly request a late checkout before my train?'], rule: 'A' },
      { sentence: 'Would you like tasting a complimentary iced herbal beverage?', word: 'fix', answers: ['Would you like to taste a complimentary iced herbal beverage?'], rule: 'B' },
      { sentence: 'Let me to update your garden suite reservation right now.', word: 'fix', answers: ['Let me update your garden suite reservation right now.'], rule: 'B' },
      { sentence: 'Would you care sitting on our quiet sunlit patio this afternoon?', word: 'fix', answers: ['Would you care to sit on our quiet sunlit patio this afternoon?'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each courteous hospitality phrase cleanly',
    verbFormHint: 'Watch carefully for "-ing", "to + base", bare base verb, or Past Simple after "Would you mind if I…".',
    verbForm: [
      { before: 'Would you mind', hint: 'wait · -ing', after: 'five minutes while we prepare your suite?', answers: ['waiting'], rule: 'A' },
      { before: 'Would you like', hint: 'sit · to-infinitive', after: 'beside the brick fountain on our patio?', answers: ['to sit'], rule: 'B' },
      { before: 'Would you mind if I', hint: 'open · past simple', after: 'the lounge window slightly for fresh air?', answers: ['opened'], rule: 'A' },
      { before: 'Shall I', hint: 'bring · base verb', after: 'a fresh teapot and two warm cups to your table?', answers: ['bring'], rule: 'B' },
      { before: 'I was wondering if we', hint: 'can · polite past', after: 'keep our keycard until one o’clock.', answers: ['could'], rule: 'A' },
      { before: 'Let me', hint: 'accommodate · base verb', after: 'your evening reservation change immediately.', answers: ['accommodate'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the boutique hotel and tea-lounge exchanges',
    questionsHint: 'Supply the natural courteous request, offer, or "Not at all!" reply.',
    questionsWrongHint: 'Remember: Would you mind + -ing? → Not at all! / No, of course not!; Could I possibly + base verb?; Would you like + noun / to + verb?; I was wondering if + subject + could.',
    questions: [
      { before: 'Would you mind waiting five minutes for your keycard? —', hint: 'polite yes · 3 words', after: 'Take your time!', answers: ['Not at all!', 'Not at all', 'No, not at all!', 'No, not at all'], answerLine: 'Not at all! Take your time!' },
      { before: 'Excuse me,', hint: 'Could I / possibly / borrow', after: 'two hotel bicycles this afternoon?', answers: ['could I possibly borrow'], answerLine: 'Could I possibly borrow two hotel bicycles this afternoon?' },
      { before: 'Welcome to our Santa Fe tea lounge!', hint: 'Would you / like / beverage', after: 'while we ready a patio booth?', answers: ['Would you like a beverage', 'Would you like a cold beverage', 'Would you like a complimentary beverage'], answerLine: 'Would you like a beverage while we ready a patio booth?' },
      { before: 'Hello Anika,', hint: 'I / wondering / if we could', after: 'request a late checkout tomorrow.', answers: ['I was wondering if we could'], answerLine: 'I was wondering if we could request a late checkout tomorrow.' },
    ],
    wordBank: ['hospitality', 'reservation', 'amenity', 'courteous', 'complimentary', 'checkout'],
    vocabGaps: [
      { before: 'Guests remember genuine warmth and personal', after: 'long after a weekend trip ends.', answers: ['hospitality'] },
      { before: 'Please give your last name at the desk so Anika can confirm your', after: '.', answers: ['reservation'] },
      { before: 'Loaner bicycles are the most popular', after: 'at the Charleston inn.', answers: ['amenity'] },
      { before: 'A', after: 'tone turns busy travel requests into pleasant conversations.', answers: ['courteous'] },
      { before: 'Every traveler receives a', after: 'cup of chilled citrus tea on arrival.', answers: ['complimentary'] },
      { before: 'The couple asked politely for a one-o’clock', after: 'before catching their train.', answers: ['checkout'] },
    ],
    order: [
      { words: ['ten minutes', 'waiting', 'in the courtyard', 'Would you mind'], answer: ['Would you mind', 'waiting', 'ten minutes', 'in the courtyard'], end: '?', rule: 'A' },
      { words: ['a cold beverage', 'Would you like', 'store your bags', 'while we'], answer: ['Would you like', 'a cold beverage', 'while we', 'store your bags'], end: '?', rule: 'B' },
      { words: ['if we could', 'I was wondering', 'a late checkout', 'request'], answer: ['I was wondering', 'if we could', 'request', 'a late checkout'], end: '.', rule: 'A' },
      { words: ['a shaded booth', 'Shall I', 'for your party', 'prepare'], answer: ['Shall I', 'prepare', 'a shaded booth', 'for your party'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Courteous Requests & Warm Hospitality (Week 8 Finale)',
    topicTitle: 'Courteous Requests & Warm Hospitality',
    goalSummary:
      'Role-play a courteous 3–5 turn exchange as a boutique hotel guest or gracious cafe host. Use at least 3 Day 56 expressions — including BOTH Rule A (Would you mind + -ing / if I + past, Could I possibly…?, I was wondering if…) AND Rule B (Would you like…?, Would you care to…?, Shall I…?, Let me…) — plus 2 lesson words.',
    openingMessage:
      'Hi! Welcome to our Week 8 Finale! Imagine you just arrived at a charming boutique hotel—or you are hosting guests at a sunlit tea lounge. First question: how would you politely ask for a late checkout or a patio table, and what warm offer would you make to welcome a visitor?',
    openingAudio: '/audio/day56/coach_open.mp3',
    prompt: 'Practice courteous requests (Rule A) and warm offers or invitations (Rule B) with your AI coach in a hotel or cafe scenario.',
    intent: 'polite_request',
    placeholder: 'Type or speak a full sentence, e.g. I was wondering if we could move our reservation to the patio, and would you mind bringing a complimentary beverage…',
    grammarRequirement: 'Use at least 3 courteous frames — including BOTH Rule A (Would you mind / Could I possibly / I was wondering if) AND Rule B (Would you like / Shall I / Let me / Would you care to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Polite Requests & Offers',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'polite request or offer',
    ideas: [
      'I was wondering if we could request a late checkout, and could I possibly borrow two bicycles?',
      'Would you mind waiting five minutes on our sunny patio while our bellhop brings your keycard?',
      'Would you like a complimentary herbal beverage, or shall I prepare quiet seating inside?',
    ],
    example:
      'Good afternoon and welcome! Would you mind waiting five minutes on our patio while we finish preparing your garden suite? Would you like a complimentary iced beverage while you relax, or shall I hold your bags behind the desk? Also, I was wondering if you could confirm your preferred checkout time so we can accommodate your reservation smoothly.',
  },
};
