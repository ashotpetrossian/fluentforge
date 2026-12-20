/**
 * Day 57 — "So That Everything Runs Smoothly" (American English, CEFR B1, about 39 minutes).
 * Week 9, Day 1. 100% original text (~252 running words), American spelling,
 * international names only (Nadia Okafor, Tomasz Zielinski), zero vocabulary overlap with Days 1–42.
 */
import type { LessonDefinition } from './types';

export const DAY_57: LessonDefinition = {
  id: 'day-57',
  day: 57,
  title: 'So That Everything Runs Smoothly',
  cardSubtitle: 'Film festivals & woodshop events · Purpose, Addition & Result Linkers (so that / in order to / therefore / besides)',
  grammarTopic: 'Purpose, Addition & Result Linkers: so that / in order to vs. therefore / as a result & besides / as well as',
  vocabLead: 'Practical B1 words for planning community film screenings, woodshop classes, room setups, and team schedules. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'smoothly', meaning: 'in a steady, well-organized way without sudden delays or confusion', example: 'Nadia prints color-coded maps so that check-in runs smoothly.', audio: '/audio/day57/v0.mp3' },
    { word: 'screening', meaning: 'a public or community showing of a short film or feature movie', example: 'Over ninety neighbors attended Friday’s outdoor short-film screening.', audio: '/audio/day57/v1.mp3' },
    { word: 'venue', meaning: 'the hall, theater, park, or building where a planned event happens', example: 'We visited the community venue early in order to test every chair row.', audio: '/audio/day57/v2.mp3' },
    { word: 'coordinate', meaning: 'to organize people, times, and tasks so every piece fits together', example: 'She uses one shared board to coordinate volunteers across both rooms.', audio: '/audio/day57/v3.mp3' },
    { word: 'attendee', meaning: 'a person who comes to a festival, screening, class, or public event', example: 'An usher greeted every attendee with a printed program at the front desk.', audio: '/audio/day57/v4.mp3' },
    { word: 'supplies', meaning: 'the tools, paper goods, and everyday materials needed to run an activity', example: 'Tomasz sorts glue, clamps, and wood supplies into clear plastic bins.', audio: '/audio/day57/v5.mp3' },
    { word: 'setup', meaning: 'the planned arrangement of seats, tables, cables, and walkways before an event', example: 'We sketched a wider room setup so that guests could walk freely.', audio: '/audio/day57/v6.mp3' },
    { word: 'label', meaning: 'to mark a bin, cord, or station with a clear printed tag or name', example: 'Labeling every drawer saves ten minutes during woodshop cleanup.', audio: '/audio/day57/v7.mp3' },
    { word: 'efficient', meaning: 'working quickly and neatly without wasting time, steps, or effort', example: 'An efficient welcome table keeps lines short before the film starts.', audio: '/audio/day57/v8.mp3' },
    { word: 'assign', meaning: 'to give a specific duty or station to a helper or team member', example: 'They assign two helpers to doors as well as one person to lighting.', audio: '/audio/day57/v9.mp3' },
  ],

  match: ['smoothly', 'screening', 'venue', 'coordinate', 'supplies', 'efficient'],
  matchMeaningOrder: ['venue', 'efficient', 'smoothly', 'supplies', 'screening', 'coordinate'],

  text: [
    {
      heading: null,
      text: 'Clear linkers connect why you take a step with what happens next. Use "so that" or "in order to" for purpose, "therefore" or "as a result" for results, and "besides" or "as well as" to add extra points.',
      audio: '/audio/day57/intro.mp3',
    },
    {
      heading: 'Nadia Okafor, 31, community film festival organizer, Minneapolis',
      text: '\u201CEvery October I coordinate our neighborhood short-film festival in Minneapolis. We arrive at the venue two hours early in order to check the sound and test the seating setup. We also train each usher to greet every attendee at the door so that everyone can step out during intermission and return quickly. Last year we didn\u2019t assign enough helpers to the ticket table; as a result, the opening screening started fifteen minutes late. This autumn we built a far more efficient plan. Besides posting big hallway arrows, we label every cable clearly. As well as welcoming local filmmakers, we prepare hot cider in the lobby so that the whole evening runs smoothly.\u201D',
      audio: '/audio/day57/nadia.mp3',
    },
    {
      heading: 'Tomasz Zielinski, 36, woodshop class host, Portland',
      text: '\u201CRunning Saturday woodworking classes in Portland takes careful setup. Before guests arrive, I sweep away sawdust and arrange each sawhorse in order to leave wide walkways. I also label all wood supplies and sandpaper trays so that beginners can grab the right tool fast. Last winter one helper forgot to charge the drills; therefore, our bird-house class ran behind schedule. Now I assign a morning prep partner every week. Besides checking batteries, we test every clamp before nine o\u2019clock. As well as teaching clean cuts, an efficient setup keeps every attendee safe, relaxed, and proud of what they build.\u201D',
      audio: '/audio/day57/tomasz.mp3',
    },
  ],

  helpfulWords: [
    { word: 'intermission', meaning: 'a short break between parts of a film screening, play, or concert' },
    { word: 'sawhorse', meaning: 'a sturdy four-legged wooden stand that holds planks steady for sawing' },
    { word: 'sawdust', meaning: 'tiny powdery bits of wood left behind after cutting timber with a saw' },
    { word: 'usher', meaning: 'a volunteer at a theater or screening who greets guests and guides them to seats' },
  ],

  trueFalse: [
    { statement: 'Nadia and her team arrive at the festival venue two hours early in order to test sound and seating.', answer: true, why: '\u201CWe arrive at the venue two hours early in order to check the sound and test the seating setup.\u201D' },
    { statement: 'Last year Nadia’s opening screening started early because extra helpers worked the ticket table.', answer: false, why: '\u201CLast year we didn\u2019t assign enough helpers to the ticket table; as a result, the opening screening started fifteen minutes late.\u201D' },
    { statement: 'Nadia trains each usher to greet attendees at the door so that guests can step out during intermission and return fast.', answer: true, why: '\u201CWe also train each usher to greet every attendee at the door so that everyone can step out during intermission and return quickly.\u201D' },
    { statement: 'Tomasz’s bird-house class ran behind schedule last winter because the woodshop ran out of sandpaper.', answer: false, why: '\u201CLast winter one helper forgot to charge the drills; therefore, our bird-house class ran behind schedule.\u201D' },
    { statement: 'Tomasz assigns a weekly prep partner to check batteries and clamps before nine o’clock.', answer: true, why: '\u201CNow I assign a morning prep partner every week. Besides checking batteries, we test every clamp before nine o\u2019clock.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Nadia label every cable and post hallway arrows at the film festival?',
      options: [
        'To make the event more efficient and keep the whole evening running smoothly.',
        'To replace the intermission with a longer speech.',
        'To move the screening outdoors into a parking lot.',
      ],
      answer: 0,
      why: '\u201CThis autumn we built a far more efficient plan. Besides posting big hallway arrows, we label every cable clearly... so that the whole evening runs smoothly.\u201D',
    },
    {
      question: 'Why does Tomasz label all wood supplies and sandpaper trays before class?',
      options: [
        'So that beginners can find and grab the right tool quickly.',
        'So that guests can take the sawhorse home.',
        'So that he does not need to sweep away sawdust.',
      ],
      answer: 0,
      why: '\u201CI also label all wood supplies and sandpaper trays so that beginners can grab the right tool fast.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Purpose, Addition & Result Linkers',
    subtitle: 'State your goal with "so that + clause" or "in order to + base verb" (Rule A), and connect results ("therefore / as a result") or extra points ("besides / as well as") cleanly (Rule B)!',
    visual: {
      kind: 'purpose_result_linkers',
      rows: [
        { role: 'Purpose', linkers: 'so that + clause  ·  in order to + V', example: 'We label trays so that guests grab tools fast.', tone: 'blue' },
        { role: 'Result', linkers: 'therefore  ·  as a result', example: 'Drills weren’t charged; therefore, class ran late.', tone: 'green' },
        { role: 'Addition', linkers: 'besides  ·  as well as + noun / -ing', example: 'Besides testing audio, we check each bench.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'We came early for to get seats.', good: 'We came early in order to sit.' },
        { bad: 'Label bins so that find tools.', good: 'Label bins so that you find tools.' },
        { bad: 'As well as check the audio...', good: 'As well as checking the audio...' },
        { bad: 'It rained, therefore we moved.', good: 'It rained; therefore, we moved.' },
      ],
    },
    rules: {
      A: {
        title: 'Purpose Linkers — so that (+ subject + verb) & in order to (+ base verb)',
        formula: 'so that + subject + can / could / verb   ·   in order to / in order not to + base verb',
        examples: [
          'We arrive at the venue two hours early in order to check the sound.',
          'I label all wood supplies so that beginners can grab the right tool fast.',
          'We train each usher so that everyone can return smoothly after intermission.',
        ],
        wrongHint: 'Rule A: follow "in order to" with a base verb (never "for to"), and follow "so that" with a full subject + verb clause!',
        noticeWrongHint: 'Look again: clauses explaining WHY or the GOAL using "so that" or "in order to" follow Rule A.',
      },
      B: {
        title: 'Result & Addition Linkers — therefore / as a result & besides / as well as',
        formula: 'Sentence 1; therefore, / As a result, Sentence 2   ·   Besides / As well as + noun / verb-ing, Sentence',
        examples: [
          'One helper forgot to charge the drills; therefore, our class ran behind schedule.',
          'We didn’t assign enough helpers; as a result, the screening started fifteen minutes late.',
          'Besides posting hallway arrows, we label every cable clearly. / As well as welcoming guests, we serve cider.',
        ],
        wrongHint: 'Rule B: punctuate "therefore" and "as a result" as new clauses (semicolon or period + comma), and put a noun or "-ing" verb after "besides" and "as well as"!',
        noticeWrongHint: 'Look again: "therefore / as a result" (results) and "besides / as well as + noun / -ing" (additions) follow Rule B.',
      },
    },
    notes: [
      {
        lead: '"So that" needs a subject; "in order to" needs a bare verb:',
        body: 'Say "We arrived early in order to test the setup" (no subject after "to") OR "We arrived early so that we could test the setup" (subject "we" + verb). Never write "for to test".',
      },
      {
        lead: 'Use verb-ing after "besides" and "as well as":',
        body: 'Both act like prepositions before verbs, so add "-ing": "Besides checking batteries..." and "As well as welcoming filmmakers..." (never "As well as welcome").',
      },
      {
        lead: 'Don’t glue two full sentences with just a comma before "therefore":',
        body: 'Start a fresh sentence ("...ran late. Therefore, we...") or use a semicolon ("...ran late; therefore, we...") followed by a comma.',
      },
    ],
    highlightButton: 'Highlight purpose, result & addition linkers in the text',
    highlightRegex:
      /\b(in order to|so that|as a result|therefore|Besides|As well as)\b/g,
    noticePrompt: 'Does each sentence use Rule A (Purpose: so that / in order to) or Rule B (Result / Addition: therefore / as a result / besides / as well as)?',
    notice: [
      { sentence: 'We arrive at the venue early in order to check the sound and seating setup.', rule: 'A' },
      { sentence: 'One helper forgot to charge the drills; therefore, class ran behind schedule.', rule: 'B' },
      { sentence: 'I label all wood supplies so that beginners can grab the right tool fast.', rule: 'A' },
      { sentence: 'Besides posting big hallway arrows, we label every cable clearly.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['We arrived early for to test the venue sound.', 'We arrived early in order to test the venue sound.'], answer: 1, rule: 'A' },
      { options: ['Besides sweeping sawdust, Tomasz checks every clamp.', 'Besides sweep sawdust, Tomasz checks every clamp.'], answer: 0, rule: 'B' },
      { options: ['Nadia prints maps so that every attendee can find their seat.', 'Nadia prints maps so that find their seat easily.'], answer: 0, rule: 'A' },
      { options: ['The table was understaffed; as a result, the line moved slowly.', 'The table was understaffed, as a result the line moved slowly.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the linker grammar or punctuation mistake in each sentence',
    rewriteHint: 'Check "in order to + V", "so that + subject + verb", "; therefore, / ; as a result,", and "besides / as well as + noun / -ing". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Nadia tested the lights early for to avoid delays.', word: 'fix', answers: ['Nadia tested the lights early in order to avoid delays.', 'Nadia tested the lights early to avoid delays.'], rule: 'A' },
      { sentence: 'Label every tray so that find sandpaper fast.', word: 'fix', answers: ['Label every tray so that you can find sandpaper fast.', 'Label every tray so that beginners can find sandpaper fast.', 'Label every tray so that guests can find sandpaper fast.', 'Label every tray so that you find sandpaper fast.'], rule: 'A' },
      { sentence: 'We left early in order not miss the screening.', word: 'fix', answers: ['We left early in order not to miss the screening.'], rule: 'A' },
      { sentence: 'As well as coordinate volunteers, she greets filmmakers.', word: 'fix', answers: ['As well as coordinating volunteers, she greets filmmakers.'], rule: 'B' },
      { sentence: 'Besides check the clamps, Tomasz sweeps the floor.', word: 'fix', answers: ['Besides checking the clamps, Tomasz sweeps the floor.'], rule: 'B' },
      { sentence: 'The drills weren’t charged, therefore class started late.', word: 'fix', answers: ["The drills weren't charged; therefore, class started late.", "The drills weren't charged. Therefore, class started late."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right linker or verb form',
    verbFormHint: 'Use "so that", "in order to", "therefore", "as a result", "besides", "as well as", or the required verb-ing form.',
    verbForm: [
      { before: 'Tomasz widens each aisle', hint: 'purpose · 3 words', after: 'keep every sawhorse safe and clear.', answers: ['in order to'], rule: 'A' },
      { before: 'They train each usher early', hint: 'purpose · 2 words', after: 'everyone can re-enter quickly after intermission.', answers: ['so that'], rule: 'A' },
      { before: 'We checked all speakers twice', hint: 'in order not · miss', after: 'a single sound cue.', answers: ['in order not to miss'], rule: 'A' },
      { before: 'As well as', hint: 'label · -ing', after: 'each cable, Nadia sketches a simple stage setup.', answers: ['labeling'], rule: 'B' },
      { before: 'We assigned two extra volunteers;', hint: 'result · 3 words', after: ', check-in finished ten minutes early.', answers: ['as a result'], rule: 'B' },
      { before: 'Besides', hint: 'bring · -ing', after: 'extra supplies, our partner tests the batteries.', answers: ['bringing'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the event-planning replies with purpose, result & addition linkers',
    questionsHint: 'Add the exact linker chunk requested in parentheses.',
    questionsWrongHint: 'Remember: Rule A uses "in order to + verb" or "so that + subject + verb"; Rule B uses "therefore / as a result" or "besides / as well as + noun / -ing".',
    questions: [
      { before: 'Why did you arrive at the venue two hours early? — We came early', hint: 'in order to / test', after: 'the sound system.', answers: ['in order to test'], answerLine: 'We came early in order to test the sound system.' },
      { before: 'Why do you label every tool bin? — I label them', hint: 'so that / guests can', after: 'find supplies quickly.', answers: ['so that guests can'], answerLine: 'I label them so that guests can find supplies quickly.' },
      { before: 'What happened when the drills weren’t charged? — They lost power;', hint: 'result · 1 word', after: ', the class started late.', answers: ['therefore'], answerLine: 'They lost power; therefore, the class started late.' },
      { before: 'What else does Nadia handle at the festival? —', hint: 'Besides / welcome', after: 'attendees, she coordinates every screening.', answers: ['Besides welcoming'], answerLine: 'Besides welcoming attendees, she coordinates every screening.' },
    ],
    wordBank: ['smoothly', 'screening', 'venue', 'coordinate', 'supplies', 'efficient'],
    vocabGaps: [
      { before: 'Clear hall arrows and helpful ushers make every evening run', after: '.', answers: ['smoothly'] },
      { before: 'Over eighty neighbors came to Friday’s short-film', after: '.', answers: ['screening'] },
      { before: 'We inspected the community', after: 'early to plan the seating setup.', answers: ['venue'] },
      { before: 'Nadia uses one color-coded board to', after: 'all twelve volunteers.', answers: ['coordinate'] },
      { before: 'Tomasz sorts glue, clamps, and wood', after: 'into labeled trays.', answers: ['supplies'] },
      { before: 'An', after: 'check-in table keeps lines moving before the lights dim.', answers: ['efficient'] },
    ],
    order: [
      { words: ['in order to', 'early', 'We arrived', 'test the audio'], answer: ['We arrived', 'early', 'in order to', 'test the audio'], end: '.', rule: 'A' },
      { words: ['so that', 'Label each bin', 'find supplies fast', 'beginners can'], answer: ['Label each bin', 'so that', 'beginners can', 'find supplies fast'], end: '.', rule: 'A' },
      { words: ['therefore,', 'ran short;', 'we moved chairs', 'Seating space'], answer: ['Seating space', 'ran short;', 'therefore,', 'we moved chairs'], end: '.', rule: 'B' },
      { words: ['the setup,', 'Besides checking', 'every attendee', 'Nadia greets'], answer: ['Besides checking', 'the setup,', 'Nadia greets', 'every attendee'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Planning an Event So Everything Runs Smoothly',
    topicTitle: 'Planning an Event So Everything Runs Smoothly',
    goalSummary:
      'Chat for 3–5 short turns about organizing a workshop, film night, class, or family event. Use at least 3 Day 57 linkers — including BOTH Rule A (so that / in order to) AND Rule B (therefore / as a result / besides / as well as) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice connecting purpose, extra details, and results smoothly. First question: if you were helping coordinate a community screening, class, or gathering, what would you prepare ahead of time in order to make it run smoothly?',
    openingAudio: '/audio/day57/coach_open.mp3',
    prompt: 'Tell your AI coach how you organize a gathering or project using purpose linkers (so that / in order to) and result or addition linkers (therefore / as a result / besides / as well as).',
    intent: 'process',
    placeholder: 'Type or speak a full sentence, e.g. I label all supplies early so that guests find them easily; as a result, the event runs smoothly...',
    grammarRequirement: 'Use at least 3 Day 57 linkers — including BOTH Rule A (so that / in order to) AND Rule B (therefore / as a result / besides / as well as).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Purpose, result & addition',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Day 57 linker',
    ideas: [
      'I arrive at the venue early in order to check the setup before attendees walk in.',
      'We assign clear roles and label supplies so that every station runs smoothly.',
      'Besides preparing snacks, we test the audio twice; as a result, the screening starts right on time.',
    ],
    example:
      'Before a neighborhood screening, I arrive at the venue early in order to check the seating setup and audio cables. I also label the snack supplies so that every attendee can move through the lobby smoothly. Besides assigning two helpers to the welcome desk, we test the projector twice; as a result, the whole evening feels relaxed and efficient.',
  },
};
