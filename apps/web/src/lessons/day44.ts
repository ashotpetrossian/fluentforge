/**
 * Day 44 — "Something Warm, Nowhere to Rush" (American English, CEFR B1, about 38 minutes).
 * Week 7, Day 2. 100% original text (~252 running words), American spelling,
 * international names only (Sora Takahashi, Caleb Osei), zero vocabulary
 * overlap with Days 1–43.
 */
import type { LessonDefinition } from './types';

export const DAY_44: LessonDefinition = {
  id: 'day-44',
  day: 44,
  title: 'Something Warm, Nowhere to Rush',
  cardSubtitle: 'Cozy winter cafés & bookshops · Indefinite Pronouns (someone / anyone / no one / everyone / something / somewhere + singular verb & post-adjective)',
  grammarTopic: 'Indefinite Pronouns (some- / any- / no- / every-): Singular Verbs & Adjectives After Pronouns',
  vocabLead: 'Inviting B1 words for winter cafés, quiet reading corners, fresh baked treats, and slowing down on snowy afternoons. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'cocoa', meaning: 'a warm, sweet hot chocolate drink popular on cold days', example: 'Nobody leaves the cafe without sipping something warm like spiced cocoa.', audio: '/audio/day44/v0.mp3' },
    { word: 'browse', meaning: 'to look casually through books, shelves, or displays without rushing', example: 'Everyone likes to browse the mystery table before choosing a seat.', audio: '/audio/day44/v1.mp3' },
    { word: 'nook', meaning: 'a small, sheltered corner or quiet spot ideal for reading or resting', example: 'She found somewhere quiet in a sunny window nook by the shelves.', audio: '/audio/day44/v2.mp3' },
    { word: 'muffin', meaning: 'a soft, cup-shaped baked treat often filled with berries, nuts, or oats', example: 'Did anyone save a warm blueberry muffin for the afternoon shift?', audio: '/audio/day44/v3.mp3' },
    { word: 'scone', meaning: 'a lightly sweet, tender baked bread often served warm with butter or jam', example: 'Caleb bakes a fresh oat scone whenever someone asks for something crisp.', audio: '/audio/day44/v4.mp3' },
    { word: 'fireplace', meaning: 'a brick or stone hearth inside a room where a cozy wood fire burns', example: 'Everyone gathers near the fireplace when snow taps against the glass.', audio: '/audio/day44/v5.mp3' },
    { word: 'scarf', meaning: 'a long strip of warm knitted cloth worn around the neck in winter', example: 'Someone left a bright wool scarf draped over the green armchair.', audio: '/audio/day44/v6.mp3' },
    { word: 'bookmark', meaning: 'a narrow slip of paper or leather placed inside a book to save your page', example: 'I tucked a cedar bookmark inside the hardcover so nothing gets lost.', audio: '/audio/day44/v7.mp3' },
    { word: 'simmer', meaning: 'to heat liquid gently just below a boil so rich scents fill the room', example: 'Spiced cocoa simmers behind the counter while everyone unwinds.', audio: '/audio/day44/v8.mp3' },
    { word: 'unwind', meaning: 'to slowly release tension and relax comfortably after a busy stretch', example: 'A quiet bookshop gives anyone an easy place to unwind for an hour.', audio: '/audio/day44/v9.mp3' },
  ],

  match: ['cocoa', 'browse', 'nook', 'fireplace', 'bookmark', 'unwind'],
  matchMeaningOrder: ['bookmark', 'unwind', 'cocoa', 'fireplace', 'browse', 'nook'],

  text: [
    {
      heading: null,
      text: 'When you speak about people, things, or places in general, indefinite pronouns like someone, anything, nothing, and everywhere keep sentences natural. Remember two essentials: they always take a singular verb, and adjectives come right after them.',
      audio: '/audio/day44/intro.mp3',
    },
    {
      heading: 'Sora Takahashi, 29, bookshop manager, Burlington',
      text: '\u201COn snowy Vermont Saturdays, everyone needs somewhere warm to unwind. At our corner bookshop, nobody rushes and there is nothing loud playing overhead. When someone steps inside shaking snow off a wool scarf, we point them toward a reading nook beside the brick fireplace. Yesterday a tired student asked if we had anything light to read before exams. I handed her a funny hardcover with a cedar bookmark tucked inside. People browse quietly for an hour, and almost no one checks a watch. Every chair stays occupied until dusk, yet nobody minds sharing a quiet table. Everything feels calmer when you have nowhere urgent to go.\u201D',
      audio: '/audio/day44/sora.mp3',
    },
    {
      heading: 'Caleb Osei, 34, cafe baker, Madison',
      text: '\u201CRight next to the library in Madison, our winter cafe smells like cinnamon before sunrise. A pot of dark cocoa always simmers behind the bar because everyone craves something sweet when the lake wind bites. Before opening, I bake trays of blueberry muffins and warm oat scones—nothing fancy, just honest comfort food. Does anyone ever complain about waiting five minutes by the hearth? Hardly ever! Neighbors trade book tips while snow piles up outside the tall front windows. Last night someone forgot a knit scarf on an armchair, so I set it safely behind the register. If anybody stops in feeling cold, we always have something hot ready.\u201D',
      audio: '/audio/day44/caleb.mp3',
    },
  ],

  helpfulWords: [
    { word: 'hardcover', meaning: 'a sturdy book bound with stiff protective boards rather than a soft cover' },
    { word: 'hearth', meaning: 'the stone or brick floor directly in front of a fireplace' },
    { word: 'cinnamon', meaning: 'a sweet, fragrant brown spice popular in winter baking and warm drinks' },
    { word: 'armchair', meaning: 'a wide, cushioned single chair with padded side rests for your arms' },
  ],

  trueFalse: [
    { statement: 'Sora plays upbeat loud music in her Burlington bookshop on snowy Saturdays.', answer: false, why: '\u201CAt our corner bookshop, nobody rushes and there is nothing loud playing overhead.\u201D' },
    { statement: 'Sora gave a tired student a funny hardcover with a cedar bookmark inside.', answer: true, why: '\u201CI handed her a funny hardcover with a cedar bookmark tucked inside.\u201D' },
    { statement: 'Caleb’s cafe in Madison opens right next to the library and smells like cinnamon early in the morning.', answer: true, why: '\u201CRight next to the library in Madison, our winter cafe smells like cinnamon before sunrise.\u201D' },
    { statement: 'Caleb serves complex luxury desserts rather than simple muffins and scones.', answer: false, why: '\u201CBefore opening, I bake trays of blueberry muffins and warm oat scones—nothing fancy, just honest comfort food.\u201D' },
    { statement: 'Caleb put a customer’s forgotten knit scarf safely behind the register.', answer: true, why: '\u201CLast night someone forgot a knit scarf on an armchair, so I set it safely behind the register.\u201D' },
  ],

  choice: [
    {
      question: 'What did the tired student ask Sora for before exams?',
      options: [
        'A quiet desk with a fast printer.',
        'Anything light to read before exams.',
        'A mug of spiced cocoa and a blueberry muffin.',
      ],
      answer: 1,
      why: '\u201CYesterday a tired student asked if we had anything light to read before exams.\u201D',
    },
    {
      question: 'Why does a pot of dark cocoa always simmer behind Caleb’s bar?',
      options: [
        'Because everyone craves something sweet when the lake wind bites.',
        'Because nobody orders oat scones in January.',
        'Because the fireplace keeps the register cold.',
      ],
      answer: 0,
      why: '\u201CA pot of dark cocoa always simmers behind the bar because everyone craves something sweet when the lake wind bites.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Indefinite Pronouns (some- / any- / no- / every-)',
    subtitle: 'Pick the right prefix for positive, negative, or question sentences (Rule A), and remember: indefinite pronouns take SINGULAR verbs and put adjectives AFTER them (Rule B)!',
    visual: {
      kind: 'indefinite_pronouns_grid',
      rows: [
        { prefix: 'some- (+)', person: 'someone', thing: 'something', place: 'somewhere', tone: 'blue' },
        { prefix: 'any- (? / -)', person: 'anyone', thing: 'anything', place: 'anywhere', tone: 'green' },
        { prefix: 'no- (0)', person: 'no one', thing: 'nothing', place: 'nowhere', tone: 'amber' },
        { prefix: 'every- (all)', person: 'everyone', thing: 'everything', place: 'everywhere', tone: 'blue' },
      ],
      singularNote: 'Always SINGULAR verb ("Everyone IS warm") + Adjective AFTER ("something warm")',
      watchOut: [
        { bad: 'I didn’t buy nothing warm.', good: 'I didn’t buy anything warm.' },
        { bad: 'Everyone are sitting inside.', good: 'Everyone is sitting inside.' },
        { bad: 'I want warm something now.', good: 'I want something warm now.' },
        { bad: 'Nobody don’t know that nook.', good: 'Nobody knows that nook.' },
      ],
    },
    rules: {
      A: {
        title: 'Choosing some- / any- / no- / every- (Never Double Negatives!)',
        formula: 'some- (positive & polite offers)  ·  any- (questions & not + verb)  ·  no- (positive verb = zero!)  ·  every- (all)',
        examples: [
          'Someone forgot a knit scarf on an armchair last night.',
          'Did anyone order a warm scone? — No, I didn’t order anything yet.',
          'Nobody rushes here, and there is nothing loud playing overhead.',
        ],
        wrongHint: 'Rule A: use "any-" after a negative verb ("didn’t buy anything") OR "no-" with a positive verb ("bought nothing")—NEVER mix "not" + "nothing / nobody / nowhere"!',
        noticeWrongHint: 'Look again: selecting "some- / any- / no- / every-" (and avoiding double negatives) is Rule A.',
      },
      B: {
        title: 'Singular Verb Agreement & Adjectives AFTER the Pronoun',
        formula: 'Everyone / Nobody / Everything + singular verb (is / has / feels)   ·   something / somewhere / nothing + adjective',
        examples: [
          'Everyone needs somewhere warm to unwind on snowy Saturdays.',
          'Everything feels calmer when you have nowhere urgent to go.',
          'She asked if we had anything light to read before exams.',
        ],
        wrongHint: 'Rule B: always pair indefinite pronouns with a SINGULAR verb ("Everyone IS", "Nobody KNOWS") and place the adjective AFTER the pronoun ("something warm", not "warm something")!',
        noticeWrongHint: 'Look again: singular verb agreement ("Everyone craves…") and post-pronoun adjectives ("something sweet", "somewhere warm") are Rule B.',
      },
    },
    notes: [
      {
        lead: 'One negative per clause — choose EITHER "not + any-" OR "no-":',
        body: '"There isn’t anything loud" and "There is nothing loud" mean the exact same thing. Never combine them into "There isn’t nothing loud".',
      },
      {
        lead: 'Polite offers and requests often use "some-":',
        body: 'Even though it is a question, hosts naturally say "Would you like something warm?" or "Can I get you something sweet?" when expecting a friendly yes.',
      },
      {
        lead: 'Keep "no one" as two words, and use singular verbs for all 16 pronouns:',
        body: 'Write "no one" with a space ("nobody" is one word). Even "everyone" and "everybody" take a singular verb: "Everyone loves spiced cocoa", never "Everyone love".',
      },
    ],
    highlightButton: 'Highlight indefinite pronouns in the text',
    highlightRegex:
      /\b(everyone needs|somewhere warm|nobody rushes|nothing loud|someone steps|anything light|no one checks|Everything feels|nowhere urgent|everyone craves|something sweet|nothing fancy|anyone ever|someone forgot|anybody stops|something hot)\b/g,
    noticePrompt: 'Which focus does each highlighted sentence best illustrate — Rule A (some-/any-/no- choice & single negative) or Rule B (singular verb + post-adjective)?',
    notice: [
      { sentence: 'Nobody rushes here, and we don’t play anything loud overhead.', rule: 'A' },
      { sentence: 'Everyone craves something sweet when the winter wind bites.', rule: 'B' },
      { sentence: 'Did anyone save a blueberry muffin for the afternoon shift?', rule: 'A' },
      { sentence: 'Everything feels calmer when you find somewhere warm to unwind.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['We didn’t see nobody near the brick fireplace.', 'We didn’t see anybody near the brick fireplace.'], answer: 1, rule: 'A' },
      { options: ['Everyone in the reading nook is sipping warm cocoa.', 'Everyone in the reading nook are sipping warm cocoa.'], answer: 0, rule: 'B' },
      { options: ['Caleb baked something fresh for the afternoon crowd.', 'Caleb baked fresh something for the afternoon crowd.'], answer: 0, rule: 'B' },
      { options: ['There is nothing better than a quiet bookshop in January.', 'There isn’t nothing better than a quiet bookshop in January.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the indefinite pronoun mistake in each sentence',
    rewriteHint: 'Fix double negatives, switch plural verbs to singular, or move adjectives directly AFTER the indefinite pronoun. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I didn’t buy nothing at the corner bakery.', word: 'fix', answers: ["I didn't buy anything at the corner bakery.", 'I did not buy anything at the corner bakery.', 'I bought nothing at the corner bakery.'], rule: 'A' },
      { sentence: 'Nobody don’t rush inside Sora’s quiet bookshop.', word: 'fix', answers: ["Nobody rushes inside Sora's quiet bookshop."], rule: 'A' },
      { sentence: 'We didn’t go nowhere during the snowstorm.', word: 'fix', answers: ["We didn't go anywhere during the snowstorm.", 'We did not go anywhere during the snowstorm.', 'We went nowhere during the snowstorm.'], rule: 'A' },
      { sentence: 'Everyone in Madison love Caleb’s warm oat scones.', word: 'fix', answers: ["Everyone in Madison loves Caleb's warm oat scones."], rule: 'B' },
      { sentence: 'Let’s find quiet somewhere beside the brick fireplace.', word: 'fix', answers: ["Let's find somewhere quiet beside the brick fireplace.", 'Let us find somewhere quiet beside the brick fireplace.'], rule: 'B' },
      { sentence: 'Everything on the winter menu smell like cinnamon.', word: 'fix', answers: ['Everything on the winter menu smells like cinnamon.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right indefinite pronoun or verb',
    verbFormHint: 'Check whether the sentence needs some- / any- / no- / every-, a singular verb, or pronoun + adjective order.',
    verbForm: [
      { before: 'Someone', hint: 'leave · past', after: 'a warm knit scarf on the green armchair.', answers: ['left'], rule: 'A' },
      { before: 'I checked every shelf, but I didn’t find', hint: 'thing · negative', after: 'about Vermont history.', answers: ['anything'], rule: 'A' },
      { before: 'There is', hint: 'place · zero', after: 'cozier than a quiet nook by the hearth.', answers: ['nowhere'], rule: 'A' },
      { before: 'Everyone in the winter cafe', hint: 'be · present', after: 'happy to unwind for twenty minutes.', answers: ['is'], rule: 'B' },
      { before: 'On freezing mornings, Caleb always serves', hint: 'warm / something', after: 'right behind the bar.', answers: ['something warm'], rule: 'B' },
      { before: 'No one', hint: 'check · present', after: 'a watch while browsing Sora’s hardcover table.', answers: ['checks'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the cozy cafe and bookshop exchanges',
    questionsHint: 'Fill in the missing indefinite pronoun phrase using the cue in parentheses.',
    questionsWrongHint: 'Remember: use "any-" in neutral questions/negatives, "some-" in polite offers, singular verbs, and put adjectives AFTER the pronoun.',
    questions: [
      { before: 'Do you have', hint: 'light / anything', after: 'to read on the train? — Yes, try this funny hardcover!', answers: ['anything light'], answerLine: 'Do you have anything light to read on the train?' },
      { before: 'Would you like', hint: 'sweet / something · offer', after: 'with your cocoa? — A warm blueberry muffin sounds great!', answers: ['something sweet'], answerLine: 'Would you like something sweet with your cocoa?' },
      { before: 'Did anyone claim the lost scarf yet? — No,', hint: 'no one / call · present perfect', after: 'about it so far.', answers: ['no one has called', 'nobody has called'], answerLine: 'No, no one has called about it so far.' },
      { before: 'Where should we sit to unwind? — Let’s pick', hint: 'quiet / somewhere', after: 'near the fireplace.', answers: ['somewhere quiet'], answerLine: 'Let’s pick somewhere quiet near the fireplace.' },
    ],
    wordBank: ['cocoa', 'browse', 'nook', 'fireplace', 'bookmark', 'unwind'],
    vocabGaps: [
      { before: 'A steaming mug of dark', after: 'warms your hands after walking through snow.', answers: ['cocoa'] },
      { before: 'Visitors love to', after: 'slowly along the wooden shelves on Saturday mornings.', answers: ['browse'] },
      { before: 'Sora set up a sunlit reading', after: 'with two soft cushions in the back corner.', answers: ['nook'] },
      { before: 'Logs crackled gently inside the brick', after: 'while snow fell outside.', answers: ['fireplace'] },
      { before: 'She slipped a cedar', after: 'between the pages before closing her hardcover.', answers: ['bookmark'] },
      { before: 'Reading for half an hour helps me', after: 'after a hectic workday.', answers: ['unwind'] },
    ],
    order: [
      { words: ['something sweet', 'Everyone', 'on snowy days', 'craves'], answer: ['Everyone', 'craves', 'something sweet', 'on snowy days'], end: '.', rule: 'B' },
      { words: ['didn’t buy', 'anything fancy', 'We', 'at the bakery'], answer: ['We', 'didn’t buy', 'anything fancy', 'at the bakery'], end: '.', rule: 'A' },
      { words: ['somewhere warm', 'needs', 'Nobody', 'to rush here—everyone', 'finds'], answer: ['Nobody', 'needs', 'to rush here—everyone', 'finds', 'somewhere warm'], end: '.', rule: 'B' },
      { words: ['save', 'a warm muffin', 'Did', 'anyone'], answer: ['Did', 'anyone', 'save', 'a warm muffin'], end: '?', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your Favorite Cozy Spot to Unwind',
    topicTitle: 'Your Favorite Cozy Spot to Unwind',
    goalSummary:
      'Chat for 3–5 short turns describing your favorite quiet cafe, bookshop, or cozy corner to relax in cold or rainy weather. Use at least 3 Day 44 forms — including BOTH Rule A (accurate some- / any- / no- / every- choice with no double negatives) AND Rule B (singular verb agreement + pronoun + adjective like "something warm" or "somewhere quiet") — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about cozy places to relax using someone, anyone, nothing, everyone, and phrases like "something warm" or "somewhere quiet". First question: when the weather turns cold or rainy, where do you like to unwind—and is there anything special you always order or bring along?',
    openingAudio: '/audio/day44/coach_open.mp3',
    prompt: 'Describe your favorite place to unwind using indefinite pronouns with singular verbs and post-pronoun adjectives.',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. On rainy evenings, everyone needs somewhere quiet to unwind with something warm like cocoa…',
    grammarRequirement: 'Use at least 3 indefinite pronoun forms — including BOTH Rule A (some- / any- / no- / every- without double negatives) AND Rule B (singular verb + adjective after pronoun).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Indefinite pronouns',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'indefinite pronoun form',
    ideas: [
      'On snowy weekends, everyone loves finding somewhere quiet to browse books and unwind.',
      'Nobody rushes in my favorite cafe, and I never need anything fancy—just hot cocoa and a warm scone.',
      'Everything feels calmer when someone lights the fireplace and I have nowhere urgent to go.',
    ],
    example:
      'On freezing winter Sundays, everyone needs somewhere quiet to unwind after a busy week. I love visiting a small bookshop where nobody rushes and I can browse shelves beside a brick fireplace without checking anything on my phone. After choosing a hardcover and tucking in a bookmark, I always order something warm like spiced cocoa and a fresh muffin.',
  },
};
