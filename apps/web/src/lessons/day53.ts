/**
 * Day 53 — "Across the Bridge, Into the Park" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 4. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Aya Nakamura, Emil Sorensen),
 * zero vocabulary overlap with Days 1–42 or other Week 8 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_53: LessonDefinition = {
  id: 'day-53',
  day: 53,
  title: 'Across the Bridge, Into the Park',
  cardSubtitle: 'Riverside parks & botanical walks · Prepositions of Place (in / on / at) & Movement (into / through / across / along)',
  grammarTopic: 'Prepositions of Place & Movement: Static Locations (in / on / at) vs. Direction & Path (into / out of / through / across / along / toward)',
  vocabLead: 'Vivid B1 words for riverside trails, glass greenhouses, stone fountains, and crisp place-and-movement prepositions. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'footbridge', meaning: 'a narrow bridge built specifically for walkers and runners, not cars', example: 'Walkers cross the timber footbridge to reach the quiet north meadow.', audio: '/audio/day53/v0.mp3' },
    { word: 'meadow', meaning: 'an open grassy field filled with wildflowers and sunlit space', example: 'Deer often rest peacefully in the sunlit meadow at dawn.', audio: '/audio/day53/v1.mp3' },
    { word: 'greenhouse', meaning: 'a glass-walled building that keeps plants warm and thriving year-round', example: 'Visitors step out of the winter wind and into the warm greenhouse.', audio: '/audio/day53/v2.mp3' },
    { word: 'pathway', meaning: 'a paved or gravel walking track winding through a park or garden', example: 'Follow the gravel pathway along the creek toward the apple orchard.', audio: '/audio/day53/v3.mp3' },
    { word: 'tunnel', meaning: 'a covered arched passage that leads safely under a road or hillside', example: 'Our morning tour passes through a cool stone tunnel under the avenue.', audio: '/audio/day53/v4.mp3' },
    { word: 'fountain', meaning: 'a decorative water feature that sprays or flows in a plaza or park', example: 'Tour guests meet at the stone fountain ten minutes before departure.', audio: '/audio/day53/v5.mp3' },
    { word: 'riverbank', meaning: 'the sloping strip of grassy land running directly alongside a river', example: 'Tall willow trees lean gently over the shady riverbank.', audio: '/audio/day53/v6.mp3' },
    { word: 'orchard', meaning: 'a neat grove of planted fruit trees such as apples, pears, or peaches', example: 'The footpath winds straight toward the blooming pear orchard.', audio: '/audio/day53/v7.mp3' },
    { word: 'pond', meaning: 'a small, calm body of park water where ducks and water lilies gather', example: 'Children love spotting bright orange koi swimming in the lily pond.', audio: '/audio/day53/v8.mp3' },
    { word: 'shade', meaning: 'cool shelter from direct afternoon sun beneath leafy branches or a roof', example: 'On warm July afternoons, walkers rest in the shade under the willows.', audio: '/audio/day53/v9.mp3' },
  ],

  match: ['footbridge', 'meadow', 'greenhouse', 'tunnel', 'riverbank', 'orchard'],
  matchMeaningOrder: ['riverbank', 'greenhouse', 'orchard', 'footbridge', 'tunnel', 'meadow'],

  text: [
    {
      heading: null,
      text: 'Clear directions rely on two clean sets of prepositions: "in, on, at" pinpoint where something rests, while "into, out of, through, across, along, toward" trace every step of movement from one landmark to the next.',
      audio: '/audio/day53/intro.mp3',
    },
    {
      heading: 'Aya Nakamura, 36, riverside park naturalist, Eugene',
      text: '\u201CEvery Saturday morning I greet walkers at the stone fountain on Riverfront Avenue in Eugene before our loop begins. First we stroll along the shady riverbank, where silver willow branches dip gently toward the clear water. Next we pass the cedar gazebo and walk across the timber footbridge high above the rapids. From there, the gravel pathway leads through a cool brick tunnel under the bike road and opens straight into a bright wildflower meadow! On sunny mornings, ducks rest in the quiet pond while runners pause in the shade near the heritage apple orchard. By ten o\u2019clock, everyone walks out of the woods feeling completely refreshed.\u201D',
      audio: '/audio/day53/aya.mp3',
    },
    {
      heading: 'Emil Sorensen, 29, conservatory guide, St. Louis',
      text: '\u201CWhen visitors arrive at the carved archway of our historic conservatory in St. Louis, I invite them to step out of the chilly breeze and right into the warm glass greenhouse. Inside, small brass plaques rest on low brick walls beside rare purple orchids and tall banana trees. Guests wander slowly through the tropical dome, pause on the curved footbridge over our indoor koi pond, and head toward the bright citrus balcony. Even when fresh snow sits on the quiet meadow outside, humid fragrance hangs in the glass house—and stepping back out of the front doorway feels like crossing two whole seasons in ten seconds.\u201D',
      audio: '/audio/day53/emil.mp3',
    },
  ],

  helpfulWords: [
    { word: 'willow', meaning: 'a graceful riverside tree with long, drooping green branches' },
    { word: 'gazebo', meaning: 'a small roofed open-air wooden park pavilion where walkers rest' },
    { word: 'archway', meaning: 'a curved stone or vine-covered opening framing a park entrance' },
    { word: 'conservatory', meaning: 'a large public glasshouse displaying tropical and desert plant collections' },
  ],

  trueFalse: [
    { statement: 'Aya greets Saturday morning walkers at the stone fountain on Riverfront Avenue in Eugene.', answer: true, why: '\u201CEvery Saturday morning I greet walkers at the stone fountain on Riverfront Avenue in Eugene before our loop begins.\u201D' },
    { statement: 'Aya’s walking route goes over the bike road instead of passing through a brick tunnel.', answer: false, why: '\u201CFrom there, the gravel pathway leads through a cool brick tunnel under the bike road and opens straight into a bright wildflower meadow!\u201D' },
    { statement: 'Runners on Aya’s loop sometimes pause in the shade near the heritage apple orchard.', answer: true, why: '\u201COn sunny mornings, ducks rest in the quiet pond while runners pause in the shade near the heritage apple orchard.\u201D' },
    { statement: 'Emil works as a conservatory guide at a historic glass greenhouse in St. Louis.', answer: true, why: '\u201CWhen visitors arrive at the carved archway of our historic conservatory in St. Louis, I invite them to step out of the chilly breeze and right into the warm glass greenhouse.\u201D' },
    { statement: 'The conservatory closes its glass greenhouse whenever snow sits on the meadow outside.', answer: false, why: '\u201CEven when fresh snow sits on the quiet meadow outside, humid fragrance hangs in the glass house...\u201D' },
  ],

  choice: [
    {
      question: 'What appears directly after Aya’s group passes through the cool brick tunnel?',
      options: [
        'A stone fountain on Riverfront Avenue.',
        'A tropical citrus balcony.',
        'An open wildflower meadow.',
      ],
      answer: 2,
      why: '\u201CFrom there, the gravel pathway leads through a cool brick tunnel under the bike road and opens straight into a bright wildflower meadow!\u201D',
    },
    {
      question: 'Where do the small brass plant plaques sit inside Emil’s greenhouse?',
      options: [
        'On low brick walls beside rare orchids and banana trees.',
        'Under the timber footbridge above the rapids.',
        'Along the snowy meadow outside the archway.',
      ],
      answer: 0,
      why: '\u201CInside, small brass plaques rest on low brick walls beside rare purple orchids and tall banana trees.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Prepositions of Place (in / on / at) & Movement',
    subtitle: 'Pinpoint still locations with in / on / at (Rule A), and trace clear motion with into / out of / through / across / along / toward (Rule B)!',
    visual: {
      kind: 'place_movement_preps',
      staticRows: [
        { prep: 'in', rule: 'enclosed space / water / city', example: 'in the greenhouse · in the pond' },
        { prep: 'on', rule: 'flat surface / street / path', example: 'on the wall · on Riverfront Ave' },
        { prep: 'at', rule: 'exact meeting point / entrance', example: 'at the fountain · at the archway' },
      ],
      movementArrows: [
        { prep: 'into', cue: 'enter inside' },
        { prep: 'out of', cue: 'exit outside' },
        { prep: 'through', cue: 'pass inside' },
        { prep: 'across', cue: 'side to side' },
        { prep: 'along', cue: 'follow a line' },
        { prep: 'toward', cue: 'in direction of' },
      ],
      watchOut: [
        { bad: 'Meet me on the fountain.', good: 'Meet me at the fountain.' },
        { bad: 'Walk across the dark tunnel.', good: 'Walk through the dark tunnel.' },
        { bad: 'Step in the warm greenhouse.', good: 'Step into the warm greenhouse.' },
        { bad: 'Stroll through the riverbank.', good: 'Stroll along the riverbank.' },
      ],
    },
    rules: {
      A: {
        title: 'Static Place — in (inside) · on (surface / street) · at (exact spot)',
        formula: 'in + room / building / pond / shade / city   ·   on + wall / bridge / boardwalk / street   ·   at + fountain / archway / entrance',
        examples: [
          'Walkers meet at the stone fountain on Riverfront Avenue in Eugene.',
          'Small brass plaques rest on low brick walls inside the glass greenhouse.',
          'Ducks float peacefully in the pond while runners rest in the shade.',
        ],
        wrongHint: 'Rule A: use "in" for enclosed areas or cities, "on" for flat surfaces and street names, and "at" for exact meeting points like a fountain or archway!',
        noticeWrongHint: 'Look again: static position words ("in", "on", "at") naming where someone or something stays follow Rule A.',
      },
      B: {
        title: 'Movement & Direction — into / out of · through · across · along · toward',
        formula: 'into / out of (enter / exit)  ·  through (inside 3D tunnel / woods)  ·  across (flat bridge / field)  ·  along (follow riverbank / path)  ·  toward (direction)',
        examples: [
          'First we stroll along the shady riverbank and walk across the timber footbridge.',
          'The gravel pathway leads through a cool brick tunnel and opens into a wildflower meadow.',
          'Visitors step out of the chilly wind, enter the greenhouse, and head toward the citrus balcony.',
        ],
        wrongHint: 'Rule B: use "through" inside a 3D tunnel or woods, "across" from one side of a flat bridge or street to the other, "along" beside a river or path, and "into / out of" for entering and leaving!',
        noticeWrongHint: 'Look again: dynamic path and direction prepositions ("into", "out of", "through", "across", "along", "toward") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Picture 2D "across" vs. 3D "through":',
        body: 'You walk ACROSS a flat surface from side to side ("across the footbridge", "across the meadow"), whereas you move THROUGH something that surrounds you ("through the brick tunnel", "through the tropical dome").',
      },
      {
        lead: 'Use "into / out of" for motion, "in" for staying inside:',
        body: 'Say "We walked INTO the warm greenhouse" (entering movement) vs. "We stayed IN the warm greenhouse" (static location).',
      },
      {
        lead: 'Use "along" when following a line rather than crossing it:',
        body: 'Walk "ALONG the riverbank" (parallel to the river) vs. "ACROSS the footbridge" (from the south side to the north side).',
      },
    ],
    highlightButton: 'Highlight place & movement prepositions in the text',
    highlightRegex:
      /\b(at the stone fountain|on Riverfront Avenue|in Eugene|along the shady riverbank|toward the clear water|across the timber footbridge|through a cool brick tunnel|into a bright wildflower meadow|in the quiet pond|in the shade|out of the woods|at the carved archway|out of the chilly breeze|into the warm glass greenhouse|on low brick walls|through the tropical dome|toward the bright citrus balcony|on the quiet meadow)\b/g,
    noticePrompt: 'Does the featured phrase show Rule A (Static Place: in / on / at) or Rule B (Movement & Path: into / out of / through / across / along / toward)?',
    notice: [
      { sentence: 'Every Saturday morning I greet walkers at the stone fountain in Eugene.', rule: 'A' },
      { sentence: 'The gravel pathway leads through a cool brick tunnel under the road.', rule: 'B' },
      { sentence: 'Small brass plant plaques sit neatly on low brick walls.', rule: 'A' },
      { sentence: 'We stroll along the shady riverbank and walk across the timber footbridge.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Let’s meet at the stone fountain ten minutes before the walk.', 'Let’s meet in the stone fountain ten minutes before the walk.'], answer: 0, rule: 'A' },
      { options: ['The gravel pathway winds across the dark brick tunnel.', 'The gravel pathway winds through the dark brick tunnel.'], answer: 1, rule: 'B' },
      { options: ['Visitors step out of the chilly wind and into the warm greenhouse.', 'Visitors step out the chilly wind and on the warm greenhouse.'], answer: 0, rule: 'B' },
      { options: ['Two bright koi swam quietly in the conservatory pond.', 'Two bright koi swam quietly at the conservatory pond.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the place or movement preposition error in each sentence',
    rewriteHint: 'Replace the mismatched preposition with the exact place (in / on / at) or movement (into / out of / through / across / along / toward) word. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Our guide meets every weekend group on the carved archway.', word: 'fix', answers: ['Our guide meets every weekend group at the carved archway.'], rule: 'A' },
      { sentence: 'Bright orange fish float peacefully at the lily pond.', word: 'fix', answers: ['Bright orange fish float peacefully in the lily pond.'], rule: 'A' },
      { sentence: 'The park entrance sits in Riverfront Avenue near the bridge.', word: 'fix', answers: ['The park entrance sits on Riverfront Avenue near the bridge.'], rule: 'A' },
      { sentence: 'We walked across the brick tunnel to reach the open meadow.', word: 'fix', answers: ['We walked through the brick tunnel to reach the open meadow.'], rule: 'B' },
      { sentence: 'Jogging through the shady riverbank feels cool in July.', word: 'fix', answers: ['Jogging along the shady riverbank feels cool in July.'], rule: 'B' },
      { sentence: 'Visitors stepped in the warm greenhouse to escape the frost.', word: 'fix', answers: ['Visitors stepped into the warm greenhouse to escape the frost.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each park direction with the exact preposition',
    verbFormHint: 'Choose from: in, on, at, into, out of, through, across, along, toward.',
    verbForm: [
      { before: 'Aya welcomes hikers', hint: 'exact meeting point', after: 'the stone fountain before nine o’clock.', answers: ['at'], rule: 'A' },
      { before: 'Walk', hint: 'side to side · bridge', after: 'the wooden footbridge to reach the north shore.', answers: ['across'], rule: 'B' },
      { before: 'From the bridge, follow the gravel pathway', hint: 'inside 3D passage', after: 'the cool brick tunnel.', answers: ['through'], rule: 'B' },
      { before: 'On hot afternoons, families spread picnic mats', hint: 'enclosed cool area', after: 'the shade of tall willows.', answers: ['in'], rule: 'A' },
      { before: 'Step', hint: 'exit · 2 words', after: 'the chilly wind and enjoy the humid conservatory air.', answers: ['out of'], rule: 'B' },
      { before: 'Brass plant signs rest', hint: 'flat surface', after: 'low brick walls near the orchids.', answers: ['on'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the botanical park directions',
    questionsHint: 'Add the crisp preposition + landmark phrase that answers each visitor question.',
    questionsWrongHint: 'Check static places (at the fountain, in the shade, on the boardwalk) and movement (across the footbridge, through the tunnel, along the riverbank, into the greenhouse).',
    questions: [
      { before: 'Where does Saturday’s tour begin? — Everyone meets', hint: 'at / stone fountain', after: 'right at nine.', answers: ['at the stone fountain'], answerLine: 'Everyone meets at the stone fountain right at nine.' },
      { before: 'How do we reach the north wildflower meadow? — Walk', hint: 'across / footbridge', after: 'and go under the road.', answers: ['across the footbridge', 'across the timber footbridge'], answerLine: 'Walk across the footbridge and through the tunnel.' },
      { before: 'Which way does the riverside trail run? — It runs gently', hint: 'along / riverbank', after: 'under drooping willows.', answers: ['along the riverbank', 'along the shady riverbank'], answerLine: 'It runs gently along the riverbank toward the orchard.' },
      { before: 'Where do visitors go when winter wind picks up? — They step', hint: 'into / greenhouse', after: 'to warm up.', answers: ['into the greenhouse', 'into the warm greenhouse'], answerLine: 'They step into the greenhouse and browse the orchids.' },
    ],
    wordBank: ['footbridge', 'meadow', 'greenhouse', 'tunnel', 'riverbank', 'orchard'],
    vocabGaps: [
      { before: 'Runners crossed the narrow timber', after: 'high above the rushing creek.', answers: ['footbridge'] },
      { before: 'Yellow wildflowers swayed across the wide sunlit', after: '.', answers: ['meadow'] },
      { before: 'Tropical ferns stay warm all winter inside the glass', after: '.', answers: ['greenhouse'] },
      { before: 'The bike path passes safely through an arched brick', after: 'under Main Street.', answers: ['tunnel'] },
      { before: 'Long willow branches brushed the grass along the quiet', after: '.', answers: ['riverbank'] },
      { before: 'In autumn, visitors walk toward the heritage apple', after: 'near the east fence.', answers: ['orchard'] },
    ],
    order: [
      { words: ['at the stone fountain', 'Saturday walkers', 'on Riverfront Avenue', 'meet'], answer: ['Saturday walkers', 'meet', 'at the stone fountain', 'on Riverfront Avenue'], end: '.', rule: 'A' },
      { words: ['across the footbridge', 'We strolled', 'the brick tunnel', 'and through'], answer: ['We strolled', 'across the footbridge', 'and through', 'the brick tunnel'], end: '.', rule: 'B' },
      { words: ['in the pond', 'Orange koi', 'under green leaves', 'swam calmly'], answer: ['Orange koi', 'swam calmly', 'in the pond', 'under green leaves'], end: '.', rule: 'A' },
      { words: ['out of the wind', 'Visitors stepped', 'the warm greenhouse', 'and into'], answer: ['Visitors stepped', 'out of the wind', 'and into', 'the warm greenhouse'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Describing a Favorite Park Walk or Route',
    topicTitle: 'Describing a Favorite Park Walk or Route',
    goalSummary:
      'Describe a favorite park walk, garden stroll, or neighborhood route across 3–5 short turns. Use at least 3 Day 53 prepositions — including BOTH Rule A (static place: in / on / at) AND Rule B (movement: into / out of / through / across / along / toward) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice vivid place and movement prepositions. First question: picture a park, riverside path, or garden you enjoy visiting—where do you start, and what path do you follow once you begin walking?',
    openingAudio: '/audio/day53/coach_open.mp3',
    prompt: 'Guide your AI coach along a favorite walk using static prepositions (in / on / at — Rule A) and movement prepositions (into / out of / through / across / along / toward — Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. I meet my friends at the fountain, walk along the riverbank, and head across the footbridge into the meadow…',
    grammarRequirement: 'Use at least 3 prepositions — including BOTH Rule A (in / on / at) AND Rule B (into / out of / through / across / along / toward).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Place & Movement Prepositions',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'place or movement preposition',
    ideas: [
      'I usually meet my friends at the park fountain before strolling along the shady riverbank.',
      'We walk across the timber footbridge, pass through a short tunnel, and head toward the orchard.',
      'On chilly days, we step out of the wind and into the warm glass greenhouse beside the pond.',
    ],
    example:
      'On Sunday mornings I meet my sister at the stone fountain on River Street and stroll along the shady riverbank. We walk across the wooden footbridge, pass through a short brick tunnel, and step into the sunny wildflower meadow. Afterward, we rest in the shade beside the duck pond before walking toward the apple orchard.',
  },
};
