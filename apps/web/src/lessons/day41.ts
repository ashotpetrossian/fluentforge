/**
 * Day 41 — "It’s Being Built Right Now" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 6. 100% original text (~255 running words), American spelling, international names
 * only (Patricia Gomez, Soren Bakker), zero vocabulary or grammar overlap with Days 1–40.
 */
import type { LessonDefinition } from './types';

export const DAY41: LessonDefinition = {
  id: 'day-41',
  day: 41,
  title: 'It’s Being Built Right Now',
  cardSubtitle: 'Civic projects & public spaces · Extended Passive (is/are being + V3, has/have been + V3 & modal + be + V3)',
  grammarTopic: 'Extended Passive Voice: Continuous Passive (is/are being + V3), Perfect Passive (has/have been + V3) & Modal Passive',
  vocabLead: 'Clear B1 words for civic upgrades, public transit, funding approvals, accessible design, and modernizing community spaces. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'upgrade', meaning: 'to improve an existing system, sign, or building to a higher standard', example: 'Old light-rail platforms in Sacramento are being upgraded with live displays.', audio: '/audio/day41/v0.mp3' },
    { word: 'modernize', meaning: 'to update an older place or service with cleaner, up-to-date features', example: 'The entire transit network is being modernized to serve commuters faster.', audio: '/audio/day41/v1.mp3' },
    { word: 'construct', meaning: 'to build a major structure such as a bridge, overpass, or station', example: 'A new electric tram overpass is being constructed above the river road.', audio: '/audio/day41/v2.mp3' },
    { word: 'announce', meaning: 'to share an official decision, date, or public plan formally', example: 'Next month, the final station opening schedule will be announced publicly.', audio: '/audio/day41/v3.mp3' },
    { word: 'fund', meaning: 'to provide the money needed to pay for a project or public program', example: 'The east corridor has already been funded through green transit grants.', audio: '/audio/day41/v4.mp3' },
    { word: 'approve', meaning: 'to formally review and give official permission for a plan to proceed', example: 'Three neighborhood stations have been approved by the city council.', audio: '/audio/day41/v5.mp3' },
    { word: 'accessible', meaning: 'easy to enter, reach, and use comfortably by people of all abilities', example: 'Every new boarding ramp must be built to be fully accessible.', audio: '/audio/day41/v6.mp3' },
    { word: 'sustain', meaning: 'to support and keep a community or clean system healthy over the long term', example: 'Reliable electric transit helps sustain cleaner, quieter city neighborhoods.', audio: '/audio/day41/v7.mp3' },
    { word: 'impact', meaning: 'a noticeable, lasting effect that a change has on people or places', example: 'Well-planned civic spaces have a positive impact on every generation.', audio: '/audio/day41/v8.mp3' },
    { word: 'facility', meaning: 'a building or space built for a specific public use, such as arts or transit', example: 'An old brick warehouse in St. Paul is being turned into a music facility.', audio: '/audio/day41/v9.mp3' },
  ],

  match: ['upgrade', 'modernize', 'approve', 'accessible', 'impact', 'facility'],
  matchMeaningOrder: ['accessible', 'facility', 'upgrade', 'impact', 'modernize', 'approve'],

  text: [
    {
      heading: null,
      text: 'When a city upgrades transit lines or civic buildings, news reports focus on the project itself. Use Continuous Passive ("is/are being + V3") for live construction, Perfect Passive ("has/have been + V3") for completed milestones, and Modal Passive ("must/can/will be + V3") for rules and future goals.',
      audio: '/audio/day41/intro.mp3',
    },
    {
      heading: 'Patricia Gomez, 40, public transit planner, Sacramento',
      text: '\u201CAcross Sacramento this year, our light-rail network is being modernized from end to end. Right now, a new electric tram overpass is being constructed above the river road, and old platform signs are being upgraded with clear live displays. So far, three neighborhood stations have been approved by the city council, and the east corridor has already been funded through green transit grants. Next month, the opening schedule will be announced publicly. Every new boarding ramp must be built to be fully accessible, because smart transit can be designed to sustain clean neighborhoods with a lasting positive impact.\u201D',
      audio: '/audio/day41/patricia.mp3',
    },
    {
      heading: 'Soren Bakker, 34, acoustic engineer, St. Paul',
      text: '\u201CIn St. Paul, an old brick warehouse is being transformed into a bright community music facility right now. While the original timber arches are being preserved, a wide glass skylight is being installed to let natural daylight reach the main stage. Earlier this spring, twelve acoustic panels were tested, and the full sound plan has finally been approved. Extra insulation has also been funded by local arts groups so nearby homes aren\u2019t disturbed. Before opening night in October, every speaker should be calibrated carefully, and the hall will be inspected twice so quiet strings can be heard clearly from every seat.\u201D',
      audio: '/audio/day41/soren.mp3',
    },
  ],

  helpfulWords: [
    { word: 'overpass', meaning: 'a raised bridge that carries a road, tram, or rail line over another road' },
    { word: 'tram', meaning: 'an electric city streetcar or light-rail train running smoothly along rails' },
    { word: 'skylight', meaning: 'a window built directly into a roof to bring natural sunlight inside' },
    { word: 'ramp', meaning: 'a gently sloped walkway allowing wheelchairs, bikes, and strollers smooth access' },
  ],

  trueFalse: [
    { statement: 'Sacramento’s light-rail modernization project was already finished five years ago.', answer: false, why: '\u201CAcross Sacramento this year, our light-rail network is being modernized from end to end. Right now, a new electric tram overpass is being constructed above the river road...\u201D' },
    { statement: 'Three Sacramento neighborhood stations have already been approved by the city council.', answer: true, why: '\u201CSo far, three neighborhood stations have been approved by the city council, and the east corridor has already been funded through green transit grants.\u201D' },
    { statement: 'Every new Sacramento boarding ramp must be built to be fully accessible.', answer: true, why: '\u201CEvery new boarding ramp must be built to be fully accessible, because smart transit can be designed to sustain clean neighborhoods with a lasting positive impact.\u201D' },
    { statement: 'Workers in St. Paul are tearing down the original timber arches of the old warehouse.', answer: false, why: '\u201CWhile the original timber arches are being preserved, a wide glass skylight is being installed to let natural daylight reach the main stage.\u201D' },
    { statement: 'Before October’s opening night, Soren’s music hall will be inspected twice so quiet strings can be heard clearly.', answer: true, why: '\u201CBefore opening night in October, every speaker should be calibrated carefully, and the hall will be inspected twice so quiet strings can be heard clearly from every seat.\u201D' },
  ],

  choice: [
    {
      question: 'How has Sacramento’s east transit corridor been funded?',
      options: [
        'Through green transit grants.',
        'By selling tickets at the St. Paul music facility.',
        'It has not been funded yet.',
      ],
      answer: 0,
      why: '\u201C...and the east corridor has already been funded through green transit grants.\u201D',
    },
    {
      question: 'Why did local arts groups fund extra insulation for the St. Paul music facility?',
      options: [
        'To block sunlight coming through the wide glass skylight.',
        'So nearby homes are not disturbed during evening concerts.',
        'To replace the original brick walls with concrete.',
      ],
      answer: 1,
      why: '\u201CExtra insulation has also been funded by local arts groups so nearby homes aren\u2019t disturbed.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Extended Passive Voice (Continuous, Perfect & Modal Passive)',
    subtitle: 'Build higher-level passive forms by matching the exact auxiliary: "is/are being + V3" (happening now), "has/have been + V3" (completed up to now), and "modal + be + V3" (rules, plans & possibilities)!',
    visual: {
      kind: 'extended_passive_map',
      rows: [
        { label: 'Continuous Passive (Now)', formula: 'is / are being + V3', example: 'A new tram overpass is being constructed right now.', tone: 'blue' },
        { label: 'Perfect Passive (Up to Now)', formula: 'has / have been + V3', example: 'Three neighborhood stations have been approved.', tone: 'green' },
        { label: 'Modal Passive (Rules/Future)', formula: 'must / should / can / will be + V3', example: 'Every boarding ramp must be built cleanly.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'The tram is building right now.', good: 'The tram is being built right now.' },
        { bad: 'New funds have approved today.', good: 'New funds have been approved.' },
        { bad: 'The ramp must build by June.', good: 'The ramp must be built by June.' },
        { bad: 'The hall has being upgraded.', good: 'The hall has been upgraded.' },
      ],
    },
    rules: {
      A: {
        title: 'Continuous Passive (Now) & Perfect Passive (Completed Up to Now)',
        formula: 'Now: is / are being + V3   ·   Up to now: has / have been + V3   (Keep "being" with is/are, and "been" with has/have!)',
        examples: [
          'A new electric tram overpass is being constructed above the river road right now.',
          'Old platform signs are being upgraded with clear live displays.',
          'Three neighborhood stations have been approved, and the east corridor has been funded.',
        ],
        wrongHint: 'Rule A: use "is/are BEING + V3" for actions happening right now, and "has/have BEEN + V3" for completed milestones up to now—never drop "being/been" or mix them up!',
        noticeWrongHint: 'Look again: Continuous Passive ("is/are being + V3") and Perfect Passive ("has/have been + V3") follow Rule A.',
      },
      B: {
        title: 'Modal Passive — Rules, Recommendations, Possibilities & Future Announcements',
        formula: 'must / should / can / could / may / will + be + V3  (ALWAYS keep "be" before V3!)',
        examples: [
          'Next month, the opening schedule will be announced publicly.',
          'Every new boarding ramp must be built to be fully accessible.',
          'Every speaker should be calibrated carefully so quiet strings can be heard clearly.',
        ],
        wrongHint: 'Rule B: Modal Passive always follows "modal + BE + V3" ("must be built", "will be announced", "can be heard")—never omit "be" or use a base verb instead of V3!',
        noticeWrongHint: 'Look again: passive sentences with a modal ("will / must / should / can + be + V3") follow Rule B.',
      },
    },
    notes: [
      {
        lead: '"being" vs. "been" — never swap the two!',
        body: 'Pair "am / is / are" with BEING ("The skylight is being installed now"). Pair "has / have" with BEEN ("The sound plan has been approved"). A classic error is writing "has being" — always use "has been"!',
      },
      {
        lead: 'Passive vs. active when a building is the subject:',
        body: 'Buildings and roads cannot build themselves! Say "The overpass IS BEING BUILT" (not "is building") and "Three stations HAVE BEEN APPROVED" (not "have approved").',
      },
    ],
    highlightButton: 'Highlight extended passive forms in the text',
    highlightRegex:
      /\b(is being modernized|is being constructed|are being upgraded|have been approved|has already been funded|will be announced|must be built|can be designed|is being transformed|are being preserved|is being installed|has finally been approved|has also been funded|should be calibrated|will be inspected|can be heard)\b/g,
    noticePrompt: 'Does each sentence use Rule A (Continuous / Perfect Passive: is/are being + V3 or has/have been + V3) or Rule B (Modal Passive: must / should / can / will be + V3)?',
    notice: [
      { sentence: 'A new electric tram overpass is being constructed above the river road right now.', rule: 'A' },
      { sentence: 'Every new boarding ramp must be built to be fully accessible.', rule: 'B' },
      { sentence: 'Three neighborhood stations have been approved by the city council.', rule: 'A' },
      { sentence: 'Next month, the opening schedule will be announced publicly.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['A new tram overpass is constructing above the river road right now.', 'A new tram overpass is being constructed above the river road right now.'], answer: 1, rule: 'A' },
      { options: ['Three neighborhood stations have been approved by the city council.', 'Three neighborhood stations have approved by the city council.'], answer: 0, rule: 'A' },
      { options: ['Every new boarding ramp must be built to be fully accessible.', 'Every new boarding ramp must build to be fully accessible.'], answer: 0, rule: 'B' },
      { options: ['The music hall sound plan has being funded by local arts groups.', 'The music hall sound plan has been funded by local arts groups.'], answer: 1, rule: 'A' },
      { options: ['Quiet strings can be heard clearly from every balcony seat.', 'Quiet strings can heard clearly from every balcony seat.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Extended Passive mistake in each sentence',
    rewriteHint: 'Check "is/are being + V3", "has/have been + V3", and "modal + be + V3". Never omit "being", "been", or "be", and always use V3! Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Right now, old platform signs are upgrading with live displays.', word: 'fix', answers: ['Right now, old platform signs are being upgraded with live displays.'], rule: 'A' },
      { sentence: 'The east transit corridor has being funded through green grants.', word: 'fix', answers: ['The east transit corridor has been funded through green grants.'], rule: 'A' },
      { sentence: 'A wide glass skylight is being install above the main stage.', word: 'fix', answers: ['A wide glass skylight is being installed above the main stage.'], rule: 'A' },
      { sentence: 'Next month, the opening date will announce publicly.', word: 'fix', answers: ['Next month, the opening date will be announced publicly.'], rule: 'B' },
      { sentence: 'Every acoustic speaker should calibrated before October.', word: 'fix', answers: ['Every acoustic speaker should be calibrated before October.'], rule: 'B' },
      { sentence: 'Public transit must be design to sustain clean neighborhoods.', word: 'fix', answers: ['Public transit must be designed to sustain clean neighborhoods.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence in Continuous, Perfect, or Modal Passive',
    verbFormHint: 'Match the time clue or modal: "is/are being + V3", "has/have been + V3", or "modal + be + V3".',
    verbForm: [
      { before: 'Right now, Sacramento’s light-rail network', hint: 'now · modernize', after: 'from end to end.', answers: ['is being modernized'], rule: 'A' },
      { before: 'At this moment, the original timber arches', hint: 'now · preserve', after: 'carefully by local carpenters.', answers: ['are being preserved'], rule: 'A' },
      { before: 'So far, three neighborhood stations', hint: 'so far · approve', after: 'by the Sacramento city council.', answers: ['have been approved'], rule: 'A' },
      { before: 'Extra wall insulation', hint: 'already · fund', after: 'by St. Paul arts supporters.', answers: ['has already been funded', 'has been funded'], rule: 'A' },
      { before: 'Before opening night, the new music facility', hint: 'will · inspect', after: 'twice for sound and safety.', answers: ['will be inspected'], rule: 'B' },
      { before: 'Every station ramp', hint: 'must · build', after: 'with a gentle, accessible slope.', answers: ['must be built'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the civic progress Q&A with Extended Passive forms',
    questionsHint: 'Fill in the missing passive verb phrase (Continuous, Perfect, or Modal Passive) for each question or update.',
    questionsWrongHint: 'Check whether the sentence asks about live work now (is/are being + V3), completed work (has/have been + V3), or future/rules (will/must/can be + V3).',
    questions: [
      { before: 'What work is happening on the river road today? — A new tram overpass', hint: 'now · construct', after: 'right now.', answers: ['is being constructed'], answerLine: 'A new tram overpass is being constructed right now.' },
      { before: 'Has the full sound plan been reviewed yet? — Yes, it', hint: 'finally · approve', after: 'this week!', answers: ['has finally been approved', 'has been approved'], answerLine: 'Yes, it has finally been approved this week!' },
      { before: 'When will riders hear the final train schedule? — It', hint: 'will · announce', after: 'next month.', answers: ['will be announced'], answerLine: 'It will be announced next month.' },
      { before: 'Are the wooden roof arches being removed? — No, they', hint: 'now · preserve', after: 'while the skylight goes in.', answers: ['are being preserved'], answerLine: 'No, they are being preserved while the skylight goes in.' },
      { before: 'Will soft violins carry to the back row? — Yes, quiet strings', hint: 'can · hear', after: 'clearly from every seat.', answers: ['can be heard'], answerLine: 'Yes, quiet strings can be heard clearly from every seat.' },
    ],
    wordBank: ['upgrade', 'modernize', 'approve', 'accessible', 'impact', 'facility'],
    vocabGaps: [
      { before: 'Transit engineers plan to', after: 'every old sign with bright live arrival boards.', answers: ['upgrade'] },
      { before: 'Cities invest in electric trams to', after: 'aging commuter corridors.', answers: ['modernize'] },
      { before: 'The neighborhood council met Tuesday to', after: 'three new light-rail stations.', answers: ['approve'] },
      { before: 'Wide elevators and gentle ramps make every civic hall truly', after: '.', answers: ['accessible'] },
      { before: 'Cleaner transit lines create a lasting positive', after: 'on neighborhood air quality.', answers: ['impact'] },
      { before: 'The renovated brick warehouse will open in October as a community music', after: '.', answers: ['facility'] },
    ],
    order: [
      { words: ['is being constructed', 'A new tram overpass', 'right now', 'above the river'], answer: ['A new tram overpass', 'is being constructed', 'above the river', 'right now'], end: '.', rule: 'A' },
      { words: ['have been approved', 'Three stations', 'by the council', 'so far'], answer: ['Three stations', 'have been approved', 'by the council', 'so far'], end: '.', rule: 'A' },
      { words: ['must be built', 'Every boarding ramp', 'for all riders', 'to be accessible'], answer: ['Every boarding ramp', 'must be built', 'to be accessible', 'for all riders'], end: '.', rule: 'B' },
      { words: ['next month', 'will be announced', 'The opening schedule', 'publicly'], answer: ['The opening schedule', 'will be announced', 'publicly', 'next month'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Reporting a City or Neighborhood Upgrade',
    topicTitle: 'Reporting a City or Neighborhood Upgrade',
    goalSummary:
      'Chat for 3–5 short turns reporting on a real or imagined public upgrade in your city (a park, library, bike lane, transit line, or concert hall)—what is being built now, what has already been completed, and what should/will be done next. Use at least 3 Day 41 forms — including BOTH Rule A (is/are being + V3 or has/have been + V3) AND Rule B (must / should / can / will be + V3) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today you’re a city reporter covering neighborhood upgrades and modern public spaces! First question: tell me about a park, transit line, or local facility in your area—what is being built or upgraded right now, and what has already been approved or finished?',
    openingAudio: '/audio/day41/coach_open.mp3',
    prompt: 'Chat with your AI coach about a city or neighborhood upgrade using Continuous/Perfect Passive (Rule A) and Modal Passive (Rule B).',
    intent: 'process',
    placeholder: 'Type or speak a full sentence, e.g. A new accessible tram stop is being constructed downtown, three bike lanes have been approved, and benches will be installed soon…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (is/are being + V3 or has/have been + V3) AND Rule B (must / should / can / will be + V3).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Extended passive forms',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'extended passive form',
    ideas: [
      'Right now, our main neighborhood library is being modernized with a wide glass skylight and new study rooms.',
      'Two accessible boarding ramps have already been funded and approved by the city council.',
      'Every downtown crosswalk should be upgraded so cyclists and walkers can be protected safely.',
      'Next spring, the new riverside music facility will be opened and its lasting impact will be celebrated by families.',
    ],
    example:
      'In my city, our old riverfront station is being modernized into a bright public transit and arts facility right now. A new tram overpass is being constructed over the main avenue, and wide ramps are being added so every platform stays accessible. So far, green lighting and solar panels have already been funded and approved by the council. Next autumn, the new train schedule will be announced publicly. Every shared space should be designed carefully so it can sustain a positive impact for decades.',
  },
};
