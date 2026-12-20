/**
 * Day 36 — "Despite the Rain, We Kept Going" (American English, upper-B1, about 39 minutes).
 * Week 6, Day 1. 100% original text (~255 running words), American spelling, international names
 * only (Ingrid Solberg, Julian Cho), zero vocabulary or grammar overlap with Days 1–35.
 */
import type { LessonDefinition } from './types';

export const DAY36: LessonDefinition = {
  id: 'day-36',
  day: 36,
  title: 'Despite the Rain, We Kept Going',
  cardSubtitle: 'Weathering surprises calmly · Contrast & Condition Linkers (despite / in spite of vs. although & unless vs. in case)',
  grammarTopic: 'Advanced Contrast & Condition Linkers: despite / in spite of vs. although & unless vs. in case',
  vocabLead: 'Practical B1 words for outdoor planning, coastal weather, smart backup gear, and keeping events moving when skies turn gray. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'precaution', meaning: 'a smart safety step you take ahead of time to avoid a future problem', example: 'Ingrid packs an extra flashlight as a precaution in case coastal fog rolls in.', audio: '/audio/day36/v0.mp3' },
    { word: 'spare', meaning: 'extra and kept ready as a backup when the first one breaks or gets wet', example: 'Every hiker carried a spare pair of wool socks inside a dry pouch.', audio: '/audio/day36/v1.mp3' },
    { word: 'poncho', meaning: 'a loose, waterproof outer cape you slip over your head and backpack in the rain', example: 'Tossing a light poncho into your pack takes almost no room at all.', audio: '/audio/day36/v2.mp3' },
    { word: 'tide', meaning: 'the regular rise and fall of ocean water along the coast each day', example: 'Although the morning tide rose fast, the upper cliff trail stayed completely dry.', audio: '/audio/day36/v3.mp3' },
    { word: 'muddy', meaning: 'covered with soft, wet dirt that sticks to shoes and boots', example: 'In spite of the muddy grass near the tent, the festival crowd stayed cheerful.', audio: '/audio/day36/v4.mp3' },
    { word: 'dependable', meaning: 'trustworthy and steady even when weather or schedules get tough', example: 'A dependable ranger checks every trail marker before visitors arrive.', audio: '/audio/day36/v5.mp3' },
    { word: 'postpone', meaning: 'to delay an event or plan to a later time or date', example: 'We never postpone a morning walk unless lightning appears nearby.', audio: '/audio/day36/v6.mp3' },
    { word: 'proceed', meaning: 'to move forward and continue with a planned activity', example: 'Despite the chilly drizzle, the outdoor folk concert was able to proceed on time.', audio: '/audio/day36/v7.mp3' },
    { word: 'compact', meaning: 'small, neat, and easy to pack without taking much space', example: 'Her compact first-aid kit slides smoothly into a side pocket.', audio: '/audio/day36/v8.mp3' },
    { word: 'essentials', meaning: 'the most basic, necessary items you truly cannot leave behind', example: 'Water, a map, and a warm layer are the core essentials for any coastal hike.', audio: '/audio/day36/v9.mp3' },
  ],

  match: ['precaution', 'spare', 'postpone', 'proceed', 'dependable', 'essentials'],
  matchMeaningOrder: ['postpone', 'essentials', 'precaution', 'dependable', 'spare', 'proceed'],

  text: [
    {
      heading: null,
      text: 'Coastal hikes and outdoor festivals rarely get perfect skies. Strong English speakers explain how plans keep moving using "despite" and "in spite of" before nouns or -ing forms, set clear limits with "unless", and prepare ahead with "in case".',
      audio: '/audio/day36/intro.mp3',
    },
    {
      heading: 'Ingrid Solberg, 34, coastal ranger, Bar Harbor',
      text: '\u201CLeading morning coastal tours near the Bar Harbor lighthouse teaches you to stay dependable in every season. Despite the steady mist, our Saturday group kept walking along the cliffs. In spite of getting muddy boots near the cove, every hiker laughed and snapped photos. Although the morning tide rose faster than usual, we were able to proceed safely along the upper ridge. We never postpone a walk unless lightning appears nearby. Before leaving the trailhead, I always check my compact pack of essentials\u2014a compass, water, and a bright raincoat\u2014and I toss in a spare poncho as a smart precaution in case a sudden squall rolls in from the bay.\u201D',
      audio: '/audio/day36/ingrid.mp3',
    },
    {
      heading: 'Julian Cho, 31, outdoor festival coordinator, Eugene',
      text: '\u201CRunning an outdoor folk festival in Eugene means preparing calmly before clouds even gather. Despite the chilly forecast last October, over a thousand neighbors showed up with camp chairs and snacks in a cooler. In spite of the muddy grass around the acoustic tent, the bands played with huge energy, and although wind rattled the banners, nobody asked to leave early. My crew never cancels a set unless heavy wind makes the stage unsafe. Every sound engineer packs a spare cable, tape, and compact essentials in case a speaker drops out mid-song. Taking one extra precaution lets the whole show proceed smoothly.\u201D',
      audio: '/audio/day36/julian.mp3',
    },
  ],

  helpfulWords: [
    { word: 'lighthouse', meaning: 'a tall coastal tower with a strong beam of light that guides ships safely' },
    { word: 'raincoat', meaning: 'a waterproof jacket worn outdoors to keep dry during wet weather' },
    { word: 'cooler', meaning: 'an insulated box used to keep drinks and picnic food cold outside' },
    { word: 'compass', meaning: 'a small pocket tool with a magnetic needle that always points north' },
  ],

  trueFalse: [
    { statement: 'Ingrid’s Saturday hiking group canceled their cliff walk because of the steady mist.', answer: false, why: '\u201CDespite the steady mist, our Saturday group kept walking along the cliffs.\u201D' },
    { statement: 'Ingrid only postpones a coastal tour if lightning appears nearby.', answer: true, why: '\u201CWe never postpone a walk unless lightning appears nearby.\u201D' },
    { statement: 'Ingrid packs a spare poncho ahead of time in case a sudden squall rolls in from the bay.', answer: true, why: '\u201C...and I toss in a spare poncho as a smart precaution in case a sudden squall rolls in from the bay.\u201D' },
    { statement: 'Very few neighbors came to Julian’s Eugene folk festival because of the chilly October forecast.', answer: false, why: '\u201CDespite the chilly forecast last October, over a thousand neighbors showed up with camp chairs and snacks in a cooler.\u201D' },
    { statement: 'Julian’s sound engineers carry spare cables and essentials in case a speaker stops working mid-song.', answer: true, why: '\u201CEvery sound engineer packs a spare cable, tape, and compact essentials in case a speaker drops out mid-song.\u201D' },
  ],

  choice: [
    {
      question: 'Why did Ingrid’s group move onto the upper ridge during the Saturday hike?',
      options: [
        'Because the lighthouse was closed for painting.',
        'Because the morning tide rose faster than usual, so they proceeded safely higher up.',
        'Because everyone forgot their boots at the trailhead.',
      ],
      answer: 1,
      why: '\u201CAlthough the morning tide rose faster than usual, we were able to proceed safely along the upper ridge.\u201D',
    },
    {
      question: 'Under what condition does Julian’s festival crew cancel a live set?',
      options: [
        'Whenever wind rattles the tent banners.',
        'Whenever the grass around the tent gets muddy.',
        'Only if heavy wind makes the stage unsafe.',
      ],
      answer: 2,
      why: '\u201CMy crew never cancels a set unless heavy wind makes the stage unsafe.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Despite / In Spite Of vs. Although & Unless vs. In Case',
    subtitle: 'Pair "despite / in spite of" with a noun or -ing form (never "despite of" or a full verb clause!), use "unless" to mean "if…not" (no double negative), and use "in case + Present Simple" for precautions!',
    visual: {
      kind: 'despite_unless_incase',
      despiteExample: 'Despite the rain, we kept going.',
      althoughExample: 'Although it rained, we kept going.',
      unlessExample: 'We won’t postpone unless lightning hits.',
      inCaseExample: 'Pack a spare poncho in case it rains.',
      watchOut: [
        { bad: 'Despite of the rain, we hiked.', good: 'Despite the rain, we hiked.' },
        { bad: 'Despite it was muddy, we went.', good: 'Although it was muddy, we went.' },
        { bad: 'Unless it doesn’t rain, we go.', good: 'Unless it rains, we’ll go.' },
        { bad: 'Take gear in case it will rain.', good: 'Take gear in case it rains.' },
      ],
    },
    rules: {
      A: {
        title: 'Contrast Linkers — despite / in spite of (+ noun / -ing) vs. although (+ subject + verb)',
        formula: 'Despite / In spite of + noun or verb-ing  (NO "of" after despite!)   ·   Although + subject + verb',
        examples: [
          'Despite the steady mist, our Saturday group kept walking along the cliffs.',
          'In spite of getting muddy boots near the cove, every hiker laughed.',
          'Although the morning tide rose faster than usual, we proceeded safely.',
        ],
        wrongHint: 'Rule A: follow "despite" or "in spite of" with a noun or -ing form (NEVER "despite of" and NEVER a subject + verb directly—use "although" for a full clause!).',
        noticeWrongHint: 'Look again: contrast phrases using "despite", "in spite of", or "although" follow Rule A.',
      },
      B: {
        title: 'Conditions & Precautions — unless (= if…not) vs. in case (prepare beforehand)',
        formula: 'unless + positive Present Simple (= if … not)   ·   in case + Present Simple (NEVER "will"!)',
        examples: [
          'We never postpone a walk unless lightning appears nearby. (= if lightning does not appear)',
          'I pack a spare poncho in case a sudden squall rolls in from the bay.',
          'Every engineer keeps a spare cable handy in case a speaker drops out.',
        ],
        wrongHint: 'Rule B: "unless" already means "if…not" (never add "don’t/doesn’t" after it), and "in case" shows an advance precaution followed by Present Simple (never "will").',
        noticeWrongHint: 'Look again: condition/precaution clauses with "unless" or "in case" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never write "despite of" — keep "of" only in "in spite of":',
        body: '"Despite the chilly forecast" and "In spite of the chilly forecast" mean the exact same thing. If you want a full clause after them, switch to "although" ("Although the forecast was chilly…") or "despite the fact that".',
      },
      {
        lead: '"in case" vs. "if" — timing is the secret:',
        body: '"Pack a raincoat in case it rains" means pack it NOW before rain starts (precaution). "Open your poncho if it rains" means act ONLY when rain begins. Neither one takes "will" for future time!',
      },
    ],
    highlightButton: 'Highlight despite, in spite of, although, unless & in case',
    highlightRegex: /\b(Despite|despite|In spite of|in spite of|Although|although|unless|in case)\b/g,
    noticePrompt: 'Does each sentence demonstrate Rule A (Contrast: despite / in spite of / although) or Rule B (Condition / Precaution: unless / in case)?',
    notice: [
      { sentence: 'Despite the steady mist, our Saturday group kept walking along the cliffs.', rule: 'A' },
      { sentence: 'We never postpone a walk unless lightning appears nearby.', rule: 'B' },
      { sentence: 'In spite of getting muddy boots near the cove, every hiker laughed.', rule: 'A' },
      { sentence: 'Every sound engineer packs a spare cable in case a speaker drops out.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Despite of the chilly forecast, a thousand neighbors showed up.', 'Despite the chilly forecast, a thousand neighbors showed up.'], answer: 1, rule: 'A' },
      { options: ['We never cancel a set unless heavy wind makes the stage unsafe.', 'We never cancel a set unless heavy wind doesn’t make the stage safe.'], answer: 0, rule: 'B' },
      { options: ['In spite of the grass was muddy, the bands played with huge energy.', 'Although the grass was muddy, the bands played with huge energy.'], answer: 1, rule: 'A' },
      { options: ['Pack a spare poncho in case a sudden squall rolls in.', 'Pack a spare poncho in case a sudden squall will roll in.'], answer: 0, rule: 'B' },
      { options: ['In spite of getting muddy boots, every hiker smiled.', 'Despite got muddy boots, every hiker smiled.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the contrast or condition mistake in each sentence',
    rewriteHint: 'Drop "of" after "despite", use "although" before a full clause (or a noun/-ing after "despite/in spite of"), avoid double negatives after "unless", and use Present Simple after "in case". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Despite of the rising tide, Ingrid led the tour safely.', word: 'fix', answers: ['Despite the rising tide, Ingrid led the tour safely.', 'In spite of the rising tide, Ingrid led the tour safely.'], rule: 'A' },
      { sentence: 'Despite the wind rattled the banners, nobody left early.', word: 'fix', answers: ['Although the wind rattled the banners, nobody left early.', 'Even though the wind rattled the banners, nobody left early.'], rule: 'A' },
      { sentence: 'In spite of walk in steady mist, the hikers stayed cheerful.', word: 'fix', answers: ['In spite of walking in steady mist, the hikers stayed cheerful.'], rule: 'A' },
      { sentence: 'We will proceed with the tour unless it doesn’t thunder.', word: 'fix', answers: ['We will proceed with the tour unless it thunders.', "We'll proceed with the tour unless it thunders."], rule: 'B' },
      { sentence: 'Julian brings a spare cable in case a speaker will fail.', word: 'fix', answers: ['Julian brings a spare cable in case a speaker fails.'], rule: 'B' },
      { sentence: 'Take a compass in case fog will cover the lighthouse trail.', word: 'fix', answers: ['Take a compass in case fog covers the lighthouse trail.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right linker or verb form',
    verbFormHint: 'Use despite, in spite of, although, unless, in case, or the right verb form (-ing / Present Simple).',
    verbForm: [
      { before: '', hint: 'contrast · noun (1 word)', after: 'the muddy trail, our group reached the lighthouse before noon.', answers: ['Despite'], rule: 'A' },
      { before: 'In spite of', hint: 'get · -ing form', after: 'chilly hands by the bay, every visitor stayed until sunset.', answers: ['getting'], rule: 'A' },
      { before: '', hint: 'contrast · full clause', after: 'the forecast looked gray, over a thousand people attended.', answers: ['Although', 'Even though'], rule: 'A' },
      { before: 'My crew never postpones the concert', hint: 'if…not', after: 'heavy wind makes the acoustic tent unsafe.', answers: ['unless'], rule: 'B' },
      { before: 'Ingrid packs a spare poncho', hint: 'precaution', after: 'a sudden storm rolls off the ocean.', answers: ['in case'], rule: 'B' },
      { before: 'Keep your compact essentials dry in case the morning tide', hint: 'rise · present simple', after: 'quickly.', answers: ['rises'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the short coastal-planning exchanges',
    questionsHint: 'Fill in despite, in spite of, although, unless, or in case to make each exchange natural and accurate.',
    questionsWrongHint: 'Check Rule A (despite / in spite of + noun/-ing vs. although + clause) and Rule B (unless = if…not; in case = advance precaution).',
    questions: [
      { before: 'Did you cancel the coastal tour? — No,', hint: '1 word · noun', after: 'the steady mist, we walked the whole ridge.', answers: ['despite'], answerLine: 'No, despite the steady mist, we walked the whole ridge.' },
      { before: 'Why did you pack a second raincoat? — Just', hint: 'precaution', after: 'a visitor forgets theirs at the cabin.', answers: ['in case'], answerLine: 'Just in case a visitor forgets theirs at the cabin.' },
      { before: 'Will the folk bands still play tonight? — Yes,', hint: 'if…not', after: 'lightning appears near the park.', answers: ['unless'], answerLine: 'Yes, unless lightning appears near the park.' },
      { before: 'Did the wind ruin the concert? — Not at all!', hint: 'full clause', after: 'it rattled the banners, everyone cheered.', answers: ['Although', 'Even though'], answerLine: 'Although it rattled the banners, everyone cheered.' },
      { before: 'How did the crew finish on schedule? —', hint: '3 words · -ing', after: 'working on muddy grass, they stayed calm.', answers: ['In spite of'], answerLine: 'In spite of working on muddy grass, they stayed calm.' },
    ],
    wordBank: ['precaution', 'spare', 'postpone', 'proceed', 'dependable', 'essentials'],
    vocabGaps: [
      { before: 'Checking the coastal forecast early is a smart', after: 'before every weekend hike.', answers: ['precaution'] },
      { before: 'Julian always keeps a', after: 'microphone cable taped under the stage desk.', answers: ['spare'] },
      { before: 'Organizers rarely', after: 'an outdoor show unless lightning approaches.', answers: ['postpone'] },
      { before: 'Once the upper cliff path cleared, the ranger signaled the group to', after: '.', answers: ['proceed'] },
      { before: 'Visitors trust Ingrid because she stays calm and', after: 'in rough weather.', answers: ['dependable'] },
      { before: 'Water, a map, and a warm poncho are my core outdoor', after: '.', answers: ['essentials'] },
    ],
    order: [
      { words: ['we kept walking', 'the steady mist,', 'Despite', 'along the cliffs'], answer: ['Despite', 'the steady mist,', 'we kept walking', 'along the cliffs'], end: '.', rule: 'A' },
      { words: ['every hiker laughed', 'muddy boots,', 'getting', 'In spite of'], answer: ['In spite of', 'getting', 'muddy boots,', 'every hiker laughed'], end: '.', rule: 'A' },
      { words: ['unless', 'postpone a tour', 'We never', 'lightning appears'], answer: ['We never', 'postpone a tour', 'unless', 'lightning appears'], end: '.', rule: 'B' },
      { words: ['in case', 'a spare poncho', 'Pack', 'a squall rolls in'], answer: ['Pack', 'a spare poncho', 'in case', 'a squall rolls in'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Keeping Plans Moving in Tough Weather',
    topicTitle: 'Keeping Plans Moving in Tough Weather',
    goalSummary:
      'Chat for 3–5 short turns about an outdoor trip, commute, or event where weather or conditions got tricky—what you did anyway, what backup gear you packed, and when you would cancel. Use at least 3 Day 36 forms — including BOTH Rule A (despite / in spite of + noun/-ing or although + clause) AND Rule B (unless / in case + Present Simple) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about staying prepared when outdoor weather turns unpredictable. First question: tell me about a hike, trip, or outdoor event you still enjoyed despite bad weather—what precautions or spare essentials did you bring in case things got worse?',
    openingAudio: '/audio/day36/coach_open.mp3',
    prompt: 'Chat with your AI coach about outdoor plans and weather backup habits using despite / in spite of / although (Rule A) and unless / in case (Rule B).',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. Despite the chilly rain, we proceeded with our picnic, and I packed a spare poncho in case it poured…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (despite / in spite of / although) AND Rule B (unless / in case + Present Simple).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Despite / unless / in case',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'contrast or condition linker',
    ideas: [
      'Despite the muddy trail near the coast, we proceeded carefully and reached the lighthouse before sunset.',
      'In spite of getting soaked halfway through, we laughed because our guide stayed so dependable.',
      'I never postpone a weekend walk unless lightning or ice makes the path genuinely unsafe.',
      'I always keep compact essentials and a spare poncho in my backpack in case the forecast changes suddenly.',
    ],
    example:
      'Last autumn my friends and I planned a coastal walk, and despite the gray forecast we decided to proceed as planned. In spite of stepping across a few muddy stretches near the beach, everyone loved the salty breeze. Although the wind climbed quickly, we stayed high on the trail. We never postpone our Saturday outings unless the tide rises too high. Before leaving home, I always pack compact essentials and a spare poncho as a simple precaution in case it rains unexpectedly.',
  },
};
