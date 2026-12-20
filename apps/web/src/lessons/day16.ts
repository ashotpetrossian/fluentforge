/**
 * Day 16 — "A Coffee or The Coffee?" (American English, B1, about 39 minutes).
 * Week 3, Day 2. 100% original text (~240 running words, B1 Preliminary length),
 * American spelling ("travelers", "color"), international names only (Hana Kowalski,
 * Tariq Haddad), zero vocabulary or grammar overlap with Days 1–15.
 */
import type { LessonDefinition } from './types';

export const DAY16: LessonDefinition = {
  id: 'day-16',
  day: 16,
  title: 'A Coffee or The Coffee?',
  cardSubtitle: 'Spaces, coffee & culture · Articles (a / an vs. the vs. zero article Ø)',
  grammarTopic: 'Articles: a / an vs. the vs. Zero Article (Ø)',
  vocabLead: 'Everyday B1 words for architecture, natural materials, coffee roasting, culture, and quality. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'architect', meaning: 'a trained professional who designs buildings and public spaces', example: 'Hana is an architect in Chicago who designs bright community libraries.', audio: '/audio/day16/v0.mp3' },
    { word: 'design', meaning: 'the plan, shape, and thoughtful look of a building, object, or space', example: 'Good design quietly improves everyday life for everyone in a city.', audio: '/audio/day16/v1.mp3' },
    { word: 'material', meaning: 'a substance like brick, wood, stone, or glass used to build or make things', example: 'Warm natural materials matter far more to Hana than flashy style.', audio: '/audio/day16/v2.mp3' },
    { word: 'culture', meaning: 'the shared customs, arts, food, and everyday habits of a place or group', example: 'Coffee culture is huge in Denver, and travelers love independent cafés.', audio: '/audio/day16/v3.mp3' },
    { word: 'knowledge', meaning: 'facts, skills, and understanding gained through study or experience', example: 'Good materials and shared knowledge help teams build lasting spaces.', audio: '/audio/day16/v4.mp3' },
    { word: 'sunlight', meaning: 'natural bright light shining directly from the sun', example: 'Natural sunlight fills the library’s reading hall all afternoon.', audio: '/audio/day16/v5.mp3' },
    { word: 'roast', meaning: 'to heat coffee beans, nuts, or vegetables until rich flavor develops', example: 'Every Monday morning, Tariq roasts small batches of beans from Colombia.', audio: '/audio/day16/v6.mp3' },
    { word: 'journal', meaning: 'a notebook where you write ideas, observations, or sketches', example: 'Whenever Hana travels for work, she carries a paper journal for sketches.', audio: '/audio/day16/v7.mp3' },
    { word: 'quality', meaning: 'how well something is made or how high its standard is', example: 'Local regulars care deeply about quality and fresh beans.', audio: '/audio/day16/v8.mp3' },
    { word: 'purpose', meaning: 'the clear reason why something is created or done', example: 'In Hana’s view, architecture should always serve a clear human purpose.', audio: '/audio/day16/v9.mp3' },
  ],

  match: ['architect', 'material', 'culture', 'knowledge', 'roast', 'purpose'],
  matchMeaningOrder: ['knowledge', 'architect', 'purpose', 'roast', 'material', 'culture'],

  text: [
    {
      heading: null,
      text: 'Small words like "a," "an," and "the" change the whole meaning of a sentence—and sometimes leaving them out completely is the most natural choice. We asked two professionals in Chicago and Denver about the spaces and habits that inspire their work.',
      audio: '/audio/day16/intro.mp3',
    },
    {
      heading: 'Hana Kowalski, 33, architect, Chicago',
      text: '\u201CI am an architect in Chicago, and I love how good design quietly improves everyday life. Last week I visited a small public library near Lake Michigan. The library is made of warm red brick and clear glass, and it has a peaceful stone terrace overlooking the water. Natural sunlight fills the reading hall all afternoon! In my view, architecture should always serve a clear human purpose. When I travel for work\u2014whether I am in Canada or the United States\u2014I carry a paper journal to sketch interesting buildings. Good materials and shared knowledge matter far more to me than flashy style. Every evening after dinner, I review my sketches over tea.\u201D',
      audio: '/audio/day16/hana.mp3',
    },
    {
      heading: 'Tariq Haddad, 29, coffee roaster, Denver',
      text: '\u201CCoffee culture is huge in Denver, and people care deeply about quality. Two years ago, I opened an independent caf\u00e9 on a busy avenue near the Rocky Mountains. We roast small batches of beans from Colombia and Ethiopia every Monday morning. A customer walked up to the wooden counter yesterday and asked for an espresso with no sugar. The espresso smelled like toasted nuts, and she smiled right away! Many visitors think good coffee requires an expensive machine, yet fresh beans and clean water are the real secret. At the caf\u00e9, we play soft jazz during breakfast and welcome travelers from around the world. Sharing warmth and conversation is the best part of the job.\u201D',
      audio: '/audio/day16/tariq.mp3',
    },
  ],

  helpfulWords: [
    { word: 'brick', meaning: 'a hard rectangular clay block used to build strong walls' },
    { word: 'terrace', meaning: 'a flat outdoor stone or wooden platform beside a building' },
    { word: 'counter', meaning: 'a long flat table in a café or shop where customers are served' },
    { word: 'espresso', meaning: 'a small, strong cup of dark coffee brewed quickly under pressure' },
  ],

  trueFalse: [
    { statement: 'Hana is an architect in Chicago who recently visited a public library near Lake Michigan.', answer: true, why: '\u201CI am an architect in Chicago... Last week I visited a small public library near Lake Michigan.\u201D' },
    { statement: 'Hana says flashy style matters much more to her than good materials and shared knowledge.', answer: false, why: '\u201CGood materials and shared knowledge matter far more to me than flashy style.\u201D' },
    { statement: 'Tariq opened an independent café in Denver near the Rocky Mountains two years ago.', answer: true, why: '\u201CTwo years ago, I opened an independent caf\u00e9 on a busy avenue near the Rocky Mountains.\u201D' },
    { statement: 'Tariq believes you must own an expensive machine to make good coffee.', answer: false, why: '\u201CMany visitors think good coffee requires an expensive machine, yet fresh beans and clean water are the real secret.\u201D' },
    { statement: 'At Tariq’s café, they play soft jazz during breakfast and roast beans from Colombia and Ethiopia.', answer: true, why: '\u201CWe roast small batches of beans from Colombia and Ethiopia... At the caf\u00e9, we play soft jazz during breakfast...\u201D' },
  ],

  choice: [
    {
      question: 'What does Hana carry when she travels to Canada or the United States?',
      options: [
        'An espresso machine to make coffee in her hotel.',
        'A paper journal so she can sketch interesting buildings and review them after dinner.',
        'Samples of red brick from every library she visits.',
      ],
      answer: 1,
      why: '\u201CWhen I travel for work\u2014whether I am in Canada or the United States\u2014I carry a paper journal to sketch interesting buildings... Every evening after dinner, I review my sketches over tea.\u201D',
    },
    {
      question: 'According to Tariq, what is the real secret to great coffee?',
      options: [
        'Fresh beans and clean water, rather than an expensive machine.',
        'Adding plenty of sugar at the wooden counter.',
        'Keeping the café completely silent during breakfast.',
      ],
      answer: 0,
      why: '\u201CMany visitors think good coffee requires an expensive machine, yet fresh beans and clean water are the real secret.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Articles (a / an vs. the vs. Zero Article Ø)',
    subtitle: 'Use "a / an" for first mentions and jobs, "the" when both people know the exact one (or for unique places & superlatives), and NO article (Ø) for general plurals, general uncountables, meals, and most countries.',
    visual: {
      kind: 'articles_map',
      cards: [
        {
          tag: 'Rule A · a / an',
          forms: 'First mention · Jobs',
          example: 'an architect · a university',
          note: 'Sound rule: an hour / a journal',
          tone: 'blue',
        },
        {
          tag: 'Rule A · the',
          forms: 'Specific · 2nd mention',
          example: 'The espresso · the world',
          note: 'Also: superlatives & the US',
          tone: 'green',
        },
        {
          tag: 'Rule B · Ø (No Article)',
          forms: 'General · Meals · Countries',
          example: 'Ø Coffee · after Ø dinner',
          note: 'Ø Knowledge · in Ø Canada',
          tone: 'amber',
        },
      ],
      watchOut: [
        { bad: 'I am architect in Chicago', good: 'I am an architect in Chicago' },
        { bad: 'an university / a hour', good: 'a university / an hour' },
        { bad: 'The coffee is popular (general)', good: 'Coffee is popular' },
        { bad: 'We traveled to United States', good: 'We traveled to the United States' },
      ],
    },
    rules: {
      A: {
        title: 'a / an (First Mention & Jobs) vs. the (Specific, 2nd Mention & Unique)',
        formula: 'a / an + singular noun (sound rule!)  |  the + specific / known / superlative / plural country',
        examples: [
          'I am an architect. Last week I visited a small library. The library is made of warm brick.',
          'A customer asked for an espresso. The espresso smelled like toasted nuts!',
          'Choose by SOUND: "an hour" (silent h → vowel sound) vs. "a university" (y-sound → consonant sound).',
        ],
        wrongHint: 'Rule A: use "a / an" for jobs and first mentions (matching vowel/consonant SOUND), and "the" for specific items, second mentions, superlatives, mountain ranges, and "the United States".',
        noticeWrongHint: 'Look again: "a / an" (first mention/job) and "the" (specific/known/unique) belong to Rule A.',
      },
      B: {
        title: 'Zero Article (Ø) — General Ideas, Plurals, Uncountables, Meals & Most Countries',
        formula: 'NO "the" before general plurals/uncountables (Ø coffee, Ø knowledge), meals (Ø breakfast), or single countries (Ø Canada)',
        examples: [
          'Good design quietly improves everyday life, and natural sunlight fills the hall.',
          'Good materials and shared knowledge matter more than flashy style. (General → NO "the"!)',
          'After dinner, I review sketches over tea. We roast beans from Colombia and Ethiopia.',
        ],
        wrongHint: 'Rule B: leave out "the" (zero article) before general uncountable/plural nouns ("Coffee", "Knowledge", "Good materials"), meals ("after dinner"), and most countries/lakes ("Canada", "Lake Michigan").',
        noticeWrongHint: 'Look again: talking about something in general, meals, or single countries uses Zero Article Ø (Rule B).',
      },
    },
    notes: [
      {
        lead: 'First mention → Second mention:',
        body: 'Introduce a singular thing with "a / an" ("I opened an independent café..."), then switch to "the" once the listener knows which one ("At the café, we play soft jazz").',
      },
      {
        lead: 'Geography shortcut:',
        body: 'Most single countries, cities, and single lakes take NO article ("Canada", "Colombia", "Lake Michigan"). Plural names, republics, oceans, and mountain ranges take "the" ("the United States", "the Rocky Mountains", "the Pacific Ocean").',
      },
    ],
    highlightButton: 'Highlight key articles in the text',
    highlightRegex:
      /\b(an architect|a small public library|The library|a peaceful stone terrace|the water|the reading hall|a clear human purpose|the United States|a paper journal|an independent caf[eé]|a busy avenue|the Rocky Mountains|A customer|the wooden counter|an espresso|The espresso|an expensive machine|the real secret|the caf[eé]|the world|the best part|the job)\b/g,
    noticePrompt: 'Does the bold idea use Rule A (a / an / the for a job, specific thing, or plural geography) or Rule B (Zero Article Ø for general ideas, meals, or single countries)?',
    notice: [
      { sentence: 'A customer asked for an espresso, and the espresso smelled wonderful.', rule: 'A' },
      { sentence: 'Good materials and shared knowledge matter far more than flashy style.', rule: 'B' },
      { sentence: 'Every evening after dinner, Hana reviews her sketches over tea.', rule: 'B' },
      { sentence: 'Tariq opened an independent café near the Rocky Mountains.', rule: 'A' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Hana is architect in Chicago who designs public spaces.', 'Hana is an architect in Chicago who designs public spaces.'], answer: 1, rule: 'A' },
      { options: ['The coffee culture is popular around the world.', 'Coffee culture is popular around the world.'], answer: 1, rule: 'B' },
      { options: ['Every evening after dinner, she reviews her sketches.', 'Every evening after the dinner, she reviews her sketches.'], answer: 0, rule: 'B' },
      { options: ['He studied design at a university in Canada for an hour each morning.', 'He studied design at an university in Canada for a hour each morning.'], answer: 0, rule: 'A' },
      { options: ['We visited the library near Lake Michigan and loved the reading hall.', 'We visited a library near the Lake Michigan and loved reading hall.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the article mistake (a / an / the / zero article) in each sentence',
    rewriteHint: 'Add "a / an" before jobs, match sound ("an hour", "a university"), use "the" for specific places / the United States, and drop "the" before general ideas and meals. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Hana is architect who designs bright community libraries.', word: 'fix', answers: ['Hana is an architect who designs bright community libraries.'], rule: 'A' },
      { sentence: 'We waited for a hour outside an university bookstore.', word: 'fix', answers: ['We waited for an hour outside a university bookstore.'], rule: 'A' },
      { sentence: 'Every evening after the dinner, I write in my journal.', word: 'fix', answers: ['Every evening after dinner, I write in my journal.'], rule: 'B' },
      { sentence: 'The natural sunlight makes a library feel warm and welcoming.', word: 'fix', answers: ['Natural sunlight makes a library feel warm and welcoming.'], rule: 'B' },
      { sentence: 'She travels for work between Canada and United States.', word: 'fix', answers: ['She travels for work between Canada and the United States.'], rule: 'A' },
      { sentence: 'The good knowledge and the fresh materials improve every design.', word: 'fix', answers: ['Good knowledge and fresh materials improve every design.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Type a, an, the, or - (if no article is needed)',
    verbFormHint: 'Use "a" or "an" by sound, "the" for specific/2nd mention/superlatives/plural ranges, and "-" for zero article.',
    verbForm: [
      { before: 'Hana is', hint: 'a / an / the / -', after: 'architect who loves warm brick and glass.', answers: ['an'], rule: 'A' },
      { before: 'A customer ordered an espresso, and', hint: 'a / an / the / -', after: 'espresso smelled like toasted nuts.', answers: ['the'], rule: 'A' },
      { before: 'We play soft jazz during', hint: 'a / an / the / -', after: 'breakfast at our Denver café.', answers: ['-'], rule: 'B' },
      { before: 'Tariq opened a cozy café near', hint: 'a / an / the / -', after: 'Rocky Mountains.', answers: ['the'], rule: 'A' },
      { before: 'He studied architecture at', hint: 'a / an / the / -', after: 'university in Chicago.', answers: ['a'], rule: 'A' },
      { before: 'We roast fresh coffee beans from', hint: 'a / an / the / -', after: 'Colombia every Monday morning.', answers: ['-'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the questions with a, an, or the',
    questionsHint: 'Choose "a / an" for any one item or job, and "the" for a specific place, superlative, or unique thing.',
    questionsWrongHint: 'Remember: "a / an" by sound for general singular items or jobs; "the" for specific places, superlatives, or unique items.',
    questions: [
      { before: 'Did you visit', hint: 'first mention · café', after: 'independent café near the mountains?', answers: ['an'], answerLine: 'Yes, it was a bright café on a busy avenue.' },
      { before: 'What is', hint: 'superlative', after: 'best part of running a coffee shop?', answers: ['the'], answerLine: 'Sharing warmth and conversation is the best part.' },
      { before: 'Do you carry', hint: 'first mention · journal', after: 'paper journal when you travel for work?', answers: ['a'], answerLine: 'Yes, I always carry a small journal for sketches.' },
      { before: 'Have you ever traveled across', hint: 'plural country', after: 'United States by train?', answers: ['the'], answerLine: 'Yes, I took a train from Chicago to Denver.' },
      { before: 'Was', hint: 'specific · library', after: 'library near Lake Michigan filled with sunlight?', answers: ['the'], answerLine: 'Yes, the reading hall was bright all afternoon.' },
    ],
    wordBank: ['architect', 'material', 'culture', 'knowledge', 'roast', 'purpose'],
    vocabGaps: [
      { before: 'An experienced', after: 'planned the stone terrace and tall glass windows.', answers: ['architect'] },
      { before: 'Red brick is a warm, durable', after: 'that lasts for generations.', answers: ['material'] },
      { before: 'Every city has its own café', after: 'and favorite morning traditions.', answers: ['culture'] },
      { before: 'Sharing practical', after: 'with younger designers makes the whole team stronger.', answers: ['knowledge'] },
      { before: 'Every Monday morning, we', after: 'fresh Colombian beans for our regulars.', answers: ['roast'] },
      { before: 'Great public buildings always serve a clear community', after: '.', answers: ['purpose'] },
    ],
    order: [
      { words: ['an architect', 'Hana is', 'in Chicago', 'who loves design'], answer: ['Hana is', 'an architect', 'in Chicago', 'who loves design'], end: '.', rule: 'A' },
      { words: ['the espresso', 'A customer', 'ordered an espresso', 'and loved'], answer: ['A customer', 'ordered an espresso', 'and loved', 'the espresso'], end: '.', rule: 'A' },
      { words: ['after dinner', 'Every evening', 'reviews her sketches', 'she'], answer: ['Every evening', 'after dinner', 'she', 'reviews her sketches'], end: '.', rule: 'B' },
      { words: ['the best part', 'Sharing conversation', 'of the job', 'is'], answer: ['Sharing conversation', 'is', 'the best part', 'of the job'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: A Memorable Place & Everyday Things You Love',
    topicTitle: 'A Memorable Place & Everyday Things You Love',
    goalSummary:
      'Chat for 3–5 short turns about a memorable building, café, or city spot you visited and the general things (like coffee, music, design, or sunlight) that you love. Use at least 3 accurate article structures — including BOTH Rule A (a / an + specific the) AND Rule B (general zero article / meals / countries) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about memorable spaces and everyday culture. First question: tell me about a café, library, or building you visited recently—what did it look like, and what was the best part of the space?',
    openingAudio: '/audio/day16/coach_open.mp3',
    prompt: 'Chat with your AI coach about a memorable building or café and general things you enjoy using a, an, the, and zero article accurately.',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. Last weekend I visited a bright library near a park—the library had warm natural sunlight and great design…',
    grammarRequirement: 'Use at least 3 accurate article forms — including BOTH Rule A (a / an + specific the) AND Rule B (a general zero-article noun like design, coffee, knowledge, or after dinner).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Articles (a/an, the & zero Ø)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'article structure',
    ideas: [
      'Last week I visited an independent café downtown, and the café had a warm wooden counter and great quality.',
      'Good design and natural sunlight give a public building a clear, welcoming purpose.',
      'After dinner, I often write in a small journal and enjoy quiet music or tea.',
      'Coffee culture is huge in my city, and fresh beans are the best part of a calm morning.',
    ],
    example:
      'Last weekend I visited an independent café near a quiet park in my city. The café has a long wooden counter and wide glass windows that let in natural sunlight all morning. I ordered an espresso, and the espresso had a rich roasted flavor with wonderful quality! In my opinion, good design and warm materials give public places a real purpose. After dinner, I often sit with a paper journal and share knowledge or ideas with friends from around the world.',
  },
};
