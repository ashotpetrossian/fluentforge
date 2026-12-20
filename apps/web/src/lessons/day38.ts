/**
 * Day 38 — "Such a Great Show" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 3. 100% original text (~255 running words), American spelling, international names
 * only (Carmen Ortiz, Marcus Bell), zero vocabulary or grammar overlap with Days 1–37.
 */
import type { LessonDefinition } from './types';

export const DAY38: LessonDefinition = {
  id: 'day-38',
  day: 38,
  title: 'Such a Great Show',
  cardSubtitle: 'Reviews, concerts & dining · Emphasis & Result Clauses (so / such … that & too / enough … to)',
  grammarTopic: 'Emphasis & Result Clauses: so / such … that & too / enough … to',
  vocabLead: 'Expressive B1 words for describing unforgettable live performances, vivid staging, hearty meals, and packed neighborhood venues. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'remarkable', meaning: 'unusually impressive and easy to remember long afterward', example: 'Opening night in Omaha was such a remarkable show that nobody wanted to leave.', audio: '/audio/day38/v0.mp3' },
    { word: 'vivid', meaning: 'bright, clear, and full of lifelike color or detail', example: 'The hand-painted backdrops were vivid enough for the back row to admire.', audio: '/audio/day38/v1.mp3' },
    { word: 'crowd', meaning: 'a large group of people gathered together at an event or venue', example: 'Her violin solo was so moving that the entire crowd fell completely silent.', audio: '/audio/day38/v2.mp3' },
    { word: 'applause', meaning: 'the loud sound of an audience clapping to show admiration', example: 'Warm applause filled the theater and brought the cast out for an encore.', audio: '/audio/day38/v3.mp3' },
    { word: 'captivating', meaning: 'holding your attention completely because it is fascinating or beautiful', example: 'The young violinist gave such a captivating performance under the spotlight.', audio: '/audio/day38/v4.mp3' },
    { word: 'intense', meaning: 'very strong, deep, or powerful in flavor, emotion, or energy', example: 'Some hot sauces in Nashville are too intense for new visitors to finish.', audio: '/audio/day38/v5.mp3' },
    { word: 'aroma', meaning: 'a rich, pleasant smell coming from freshly cooked food or coffee', example: 'The smoky aroma of garlic and herbs was too tempting to walk past.', audio: '/audio/day38/v6.mp3' },
    { word: 'hearty', meaning: 'warm, generous, and deeply filling, especially describing a comforting meal', example: 'The chef brought out such a hearty skillet of roasted greens and chicken.', audio: '/audio/day38/v7.mp3' },
    { word: 'packed', meaning: 'completely full of people with almost no empty seats left', example: 'The corner diner was so packed that guests waited happily on the porch.', audio: '/audio/day38/v8.mp3' },
    { word: 'talent', meaning: 'natural creative skill or gifted performers in music, art, or cooking', example: 'Omaha’s community theater has such remarkable talent on stage this season.', audio: '/audio/day38/v9.mp3' },
  ],

  match: ['remarkable', 'vivid', 'captivating', 'aroma', 'hearty', 'packed'],
  matchMeaningOrder: ['hearty', 'packed', 'vivid', 'remarkable', 'aroma', 'captivating'],

  text: [
    {
      heading: null,
      text: 'When a performance or meal truly impresses you, plain adjectives feel too small. Use "so + adjective + that" or "such + (a/an) + adjective + noun + that" to show strong results, and pair "too" or "enough" with "to + verb" to explain limits.',
      audio: '/audio/day38/intro.mp3',
    },
    {
      heading: 'Carmen Ortiz, 32, theater director, Omaha',
      text: '\u201CLast night\u2019s opening in Omaha was such a remarkable show that the packed theater stayed standing for five full minutes! Before the velvet curtain rose, our lead violinist looked too nervous to speak backstage. Once the warm spotlight hit the stage, however, her solo was so captivating that the entire crowd stopped breathing. Every painted backdrop looked vivid enough for the back row to see every tiny detail. The final act felt so intense that nobody reached for a coat, and the thunderous applause brought our young talent back out for a joyful encore. Honestly, we have such dedicated performers that directing them feels like magic.\u201D',
      audio: '/audio/day38/carmen.mp3',
    },
    {
      heading: 'Marcus Bell, 28, food writer, Nashville',
      text: '\u201CReviewing neighborhood diners in Nashville means chasing unforgettable flavors. Last Friday I visited a corner kitchen that was so packed that we waited twenty minutes on the porch\u2014still quick enough for us to grab a corner booth before the dinner rush. From the sidewalk, the smoky aroma of garlic and herbs was too tempting to ignore. The chef served such a hearty skillet of roasted greens and spiced chicken that my friend and I shared every bite. Some chili sauces in town are too intense for most visitors to finish, yet her balance was gentle enough to let every fresh spice shine. It was such remarkable cooking that I wrote my column that very night.\u201D',
      audio: '/audio/day38/marcus.mp3',
    },
  ],

  helpfulWords: [
    { word: 'curtain', meaning: 'the large hanging cloth across the front of a stage that opens when a show starts' },
    { word: 'encore', meaning: 'a short extra song or piece performed because the audience keeps clapping' },
    { word: 'skillet', meaning: 'a heavy flat frying pan, often cast iron, used to cook and serve hot dishes' },
    { word: 'spotlight', meaning: 'a bright focused theater lamp that lights up one performer on stage' },
  ],

  trueFalse: [
    { statement: 'Carmen’s lead violinist felt completely calm backstage before the velvet curtain rose.', answer: false, why: '\u201CBefore the velvet curtain rose, our lead violinist looked too nervous to speak backstage.\u201D' },
    { statement: 'The painted backdrops in Omaha were vivid enough for people in the back row to see fine details.', answer: true, why: '\u201CEvery painted backdrop looked vivid enough for the back row to see every tiny detail.\u201D' },
    { statement: 'Loud applause brought Carmen’s performers back on stage for an encore.', answer: true, why: '\u201C...and the thunderous applause brought our young talent back out for a joyful encore.\u201D' },
    { statement: 'Marcus waited over an hour on the porch and missed getting a booth before the dinner rush.', answer: false, why: '\u201CLast Friday I visited a corner kitchen that was so packed that we waited twenty minutes on the porch\u2014still quick enough for us to grab a corner booth before the dinner rush.\u201D' },
    { statement: 'Marcus found the chef’s seasoning gentle enough to let every fresh spice shine.', answer: true, why: '\u201CSome chili sauces in town are too intense for most visitors to finish, yet her balance was gentle enough to let every fresh spice shine.\u201D' },
  ],

  choice: [
    {
      question: 'How did the Omaha audience react when Carmen’s opening night ended?',
      options: [
        'They reached for their coats early during the final act.',
        'The packed theater stood for five minutes and cheered for a joyful encore.',
        'They complained that the spotlight was too bright.',
      ],
      answer: 1,
      why: '\u201CLast night\u2019s opening in Omaha was such a remarkable show that the packed theater stayed standing for five full minutes! ...and the thunderous applause brought our young talent back out for a joyful encore.\u201D',
    },
    {
      question: 'What made Marcus write his Nashville food column that very same night?',
      options: [
        'The cooking was so remarkable, with a tempting aroma and a hearty, well-balanced skillet.',
        'The restaurant gave him a free cast-iron skillet.',
        'The sauce was too intense for anyone at the table to eat.',
      ],
      answer: 0,
      why: '\u201CIt was such remarkable cooking that I wrote my column that very night.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Emphasis & Result (so / such … that & too / enough … to)',
    subtitle: 'Use "so + adjective/adverb" with no noun after it, "such + (a/an) + adjective + noun" when a noun is present, and place "too" BEFORE an adjective but "enough" AFTER an adjective!',
    visual: {
      kind: 'so_such_result',
      soFormula: 'so + adj / adv (+ that)',
      soExample: 'Her solo was so vivid that everyone stood.',
      suchFormula: 'such + (a/an) + adj + noun (+ that)',
      suchExample: 'It was such a great show that nobody left.',
      tooEnoughExample: 'too intense to finish  ·  vivid enough to see',
      watchOut: [
        { bad: 'It was so a great show!', good: 'It was such a great show!' },
        { bad: 'She is such talented!', good: 'She is so talented!' },
        { bad: 'We heard such a loud applause.', good: 'We heard such loud applause.' },
        { bad: 'The hall is enough big to fit.', good: 'The hall is big enough to fit.' },
      ],
    },
    rules: {
      A: {
        title: 'Strong Emphasis & Result — so + adj/adv (+ that) vs. such + (a/an) + adj + noun (+ that)',
        formula: 'so + adj / adv + that …   |   such + a/an + adj + singular noun + that …   |   such + adj + plural/uncountable noun + that …',
        examples: [
          'Her solo was so captivating that the entire crowd stopped breathing. (adjective alone → so)',
          'It was such a remarkable show that the packed theater stayed standing. (singular countable noun → such a)',
          'It was such remarkable cooking that I wrote my column that night. (uncountable noun → such, NO "a"!)',
        ],
        wrongHint: 'Rule A: use "so" before an adjective/adverb alone ("so packed"), and "such (+ a/an)" before a noun phrase ("such a hearty skillet", "such dedicated performers", "such loud applause").',
        noticeWrongHint: 'Look again: emphasis-and-result sentences using "so … that" or "such … that" follow Rule A.',
      },
      B: {
        title: 'Limits & Readiness — too + adj + (for sb) + to-verb vs. adj + enough + (for sb) + to-verb',
        formula: 'too + adj (+ for someone) + to + base verb (excessive)   ·   adj + enough (+ for someone) + to + base verb (sufficient)',
        examples: [
          'Our lead violinist looked too nervous to speak backstage. (too BEFORE adjective + to-verb)',
          'Some chili sauces are too intense for most visitors to finish. (too + adj + for someone + to-verb)',
          'Every backdrop looked vivid enough for the back row to see every detail. (adj BEFORE enough!)',
        ],
        wrongHint: 'Rule B: put "too" BEFORE the adjective ("too tempting to ignore") and "enough" AFTER the adjective ("vivid enough to see"), followed by "to + base verb".',
        noticeWrongHint: 'Look again: limit or readiness sentences with "too … to" or "… enough to" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Drop "a / an" in "such" with plural and uncountable nouns!',
        body: 'Singular countable: "such a remarkable show", "such a hearty skillet". Plural or uncountable: "such dedicated performers", "such remarkable cooking", "such warm applause" (never "such a cooking" or "such an applause"!).',
      },
      {
        lead: 'Position of "enough" flips for nouns vs. adjectives:',
        body: 'Remember: adjective + ENOUGH ("vivid enough", "gentle enough"), but ENOUGH + noun ("enough seats", "enough time"). And after "too + adj + to + verb", never add an extra object pronoun ("too intense to finish", NOT "too intense to finish it").',
      },
    ],
    highlightButton: 'Highlight so/such … that & too/enough … to in the text',
    highlightRegex:
      /\b(too small|such a remarkable show that|too nervous to speak|so captivating that|vivid enough for the back row to see|so intense that|such dedicated performers that|so packed that|quick enough for us to grab|too tempting to ignore|such a hearty skillet|too intense for most visitors to finish|gentle enough to let|such remarkable cooking that)\b/g,
    noticePrompt: 'Does each sentence demonstrate Rule A (so / such … that) or Rule B (too / enough … to)?',
    notice: [
      { sentence: 'Her violin solo was so captivating that the entire crowd stopped breathing.', rule: 'A' },
      { sentence: 'The smoky aroma of garlic and herbs was too tempting to ignore.', rule: 'B' },
      { sentence: 'Last night’s opening was such a remarkable show that everyone stood up.', rule: 'A' },
      { sentence: 'Every painted backdrop looked vivid enough for the back row to see clearly.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Opening night in Omaha was so a remarkable show that nobody sat down.', 'Opening night in Omaha was such a remarkable show that nobody sat down.'], answer: 1, rule: 'A' },
      { options: ['The backdrop was vivid enough for the back row to see every detail.', 'The backdrop was enough vivid for the back row to see every detail.'], answer: 0, rule: 'B' },
      { options: ['The chef served such a hearty skillet that we shared every bite.', 'The chef served so hearty skillet that we shared every bite.'], answer: 0, rule: 'A' },
      { options: ['Before the curtain rose, the violinist looked too nervous for speaking.', 'Before the curtain rose, the violinist looked too nervous to speak.'], answer: 1, rule: 'B' },
      { options: ['It was such remarkable cooking that Marcus wrote his review immediately.', 'It was such a remarkable cooking that Marcus wrote his review immediately.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the emphasis or limit mistake in each sentence',
    rewriteHint: 'Check "so" vs. "such (a/an)", drop "a/an" before plural/uncountable nouns, place "enough" AFTER adjectives, and use "to + base verb". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'It was so a captivating performance that the crowd cheered.', word: 'fix', answers: ['It was such a captivating performance that the crowd cheered.'], rule: 'A' },
      { sentence: 'The Nashville diner was such packed that we waited outside.', word: 'fix', answers: ['The Nashville diner was so packed that we waited outside.'], rule: 'A' },
      { sentence: 'Carmen directs such a dedicated performers in Omaha.', word: 'fix', answers: ['Carmen directs such dedicated performers in Omaha.'], rule: 'A' },
      { sentence: 'Her seasoning was enough gentle to let every spice shine.', word: 'fix', answers: ['Her seasoning was gentle enough to let every spice shine.'], rule: 'B' },
      { sentence: 'That chili sauce is too intense for most visitors finishing.', word: 'fix', answers: ['That chili sauce is too intense for most visitors to finish.'], rule: 'B' },
      { sentence: 'The garlic aroma was so tempting for ignoring.', word: 'fix', answers: ['The garlic aroma was too tempting to ignore.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with so, such, such a/an, too, or enough',
    verbFormHint: 'Look carefully at whether a noun follows the adjective, and whether the adjective comes before or after the gap.',
    verbForm: [
      { before: 'The final act felt', hint: 'emphasis · adj only', after: 'intense that nobody reached for a coat.', answers: ['so'], rule: 'A' },
      { before: 'The chef served', hint: 'emphasis · singular noun', after: 'hearty skillet that we shared every bite.', answers: ['such a'], rule: 'A' },
      { before: 'Omaha’s community theater has', hint: 'emphasis · uncountable', after: 'remarkable talent that every seat sells out.', answers: ['such'], rule: 'A' },
      { before: 'Backstage, the young soloist felt', hint: 'limit · excessive', after: 'nervous to speak before the curtain rose.', answers: ['too'], rule: 'B' },
      { before: 'The porch wait was quick', hint: 'readiness · after adj', after: 'for us to grab a booth before the rush.', answers: ['enough'], rule: 'B' },
      { before: 'The cast earned', hint: 'emphasis · uncountable', after: 'warm applause that they returned for an encore.', answers: ['such'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the short theater and dining reviews',
    questionsHint: 'Fill in the missing emphasis phrase (so / such / such a) or limit pattern (too … to / … enough to).',
    questionsWrongHint: 'Check Rule A (so + adj vs. such + (a/an) + adj + noun) and Rule B (too + adj + to vs. adj + enough + to).',
    questions: [
      { before: 'How was the Omaha show? — It was', hint: 'remarkable show', after: 'that everyone stood for five minutes!', answers: ['such a remarkable show'], answerLine: 'It was such a remarkable show that everyone stood for five minutes!' },
      { before: 'Could people in the back see the art? — Yes, it was', hint: 'vivid / enough', after: 'to see from every row.', answers: ['vivid enough'], answerLine: 'Yes, it was vivid enough to see from every row.' },
      { before: 'Why didn’t you walk past that diner? — The smoky aroma was', hint: 'too / tempting', after: 'to ignore!', answers: ['too tempting'], answerLine: 'The smoky aroma was too tempting to ignore!' },
      { before: 'How busy was the restaurant? — It was', hint: 'so / packed', after: 'that guests waited on the porch.', answers: ['so packed'], answerLine: 'It was so packed that guests waited on the porch.' },
      { before: 'Was the spiced chicken overly hot? — No, it was', hint: 'gentle / enough', after: 'for everyone to enjoy.', answers: ['gentle enough'], answerLine: 'No, it was gentle enough for everyone to enjoy.' },
    ],
    wordBank: ['remarkable', 'vivid', 'captivating', 'aroma', 'hearty', 'packed'],
    vocabGaps: [
      { before: 'Opening night was a', after: 'evening that Omaha audiences will remember all year.', answers: ['remarkable'] },
      { before: 'The stage painters used', after: 'blues and golds so every detail popped under the spotlight.', answers: ['vivid'] },
      { before: 'Her violin melody was so', after: 'that not a single person checked a phone.', answers: ['captivating'] },
      { before: 'A rich', after: 'of roasted garlic and fresh rosemary drifted onto the sidewalk.', answers: ['aroma'] },
      { before: 'On a chilly Friday night, nothing beats a', after: 'skillet of spiced chicken and greens.', answers: ['hearty'] },
      { before: 'The corner booth filled up fast because the little diner was completely', after: '.', answers: ['packed'] },
    ],
    order: [
      { words: ['a remarkable show', 'that nobody left', 'It was', 'such'], answer: ['It was', 'such', 'a remarkable show', 'that nobody left'], end: '.', rule: 'A' },
      { words: ['stopped breathing', 'Her solo was', 'that the crowd', 'so captivating'], answer: ['Her solo was', 'so captivating', 'that the crowd', 'stopped breathing'], end: '.', rule: 'A' },
      { words: ['to ignore', 'The smoky aroma', 'too tempting', 'was'], answer: ['The smoky aroma', 'was', 'too tempting', 'to ignore'], end: '.', rule: 'B' },
      { words: ['to see clearly', 'vivid enough', 'Every backdrop', 'looked'], answer: ['Every backdrop', 'looked', 'vivid enough', 'to see clearly'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Reviewing a Memorable Show or Meal',
    topicTitle: 'Reviewing a Memorable Show or Meal',
    goalSummary:
      'Chat for 3–5 short turns reviewing a memorable concert, play, movie, or restaurant meal you experienced—why it amazed you and whether anything was too loud/spicy/crowded or good enough to recommend. Use at least 3 Day 38 forms — including BOTH Rule A (so + adj + that / such + (a/an) + adj + noun + that) AND Rule B (too + adj + to / adj + enough + to) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today you’re a culture and food critic sharing a vivid review! First question: tell me about a remarkable concert, show, or restaurant meal you tried—what made it so captivating or such a great experience that you still remember it?',
    openingAudio: '/audio/day38/coach_open.mp3',
    prompt: 'Chat with your AI coach reviewing a memorable show or meal using so / such … that (Rule A) and too / enough … to (Rule B).',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. It was such a captivating show that the packed crowd stood up, and the hall was clear enough to hear every note…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (so / such … that) AND Rule B (too / enough … to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'so/such & too/enough',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'emphasis or result form',
    ideas: [
      'It was such a remarkable concert that the packed crowd gave five minutes of warm applause.',
      'The stage lighting looked so vivid that even balcony seats felt close enough to touch the spotlight.',
      'The smoky aroma from the kitchen was too tempting to walk past on a cold night.',
      'They served such a hearty dinner that we felt too full to order dessert, yet the spices were gentle enough to enjoy.',
    ],
    example:
      'Last month I went to a local acoustic concert and neighborhood diner afterward, and it was such a remarkable night that I still talk about it. The singer had such genuine talent that the packed crowd cheered for two encores. Her voice was so captivating that the whole hall went silent under the spotlight. Afterward, the aroma from a corner kitchen was too tempting to ignore. Our skillet was hearty enough for two hungry friends to share, and the pepper sauce was never too intense to finish!',
  },
};
