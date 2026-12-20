/**
 * Day 48 — "Whenever It Freezes" (American English, CEFR B1, about 39 minutes).
 * Week 7, Day 6. 100% original text (~252 running words), American spelling,
 * international names only (Mina Cho, Lucas Ferreira), zero vocabulary
 * overlap with Days 1–47.
 */
import type { LessonDefinition } from './types';

export const DAY_48: LessonDefinition = {
  id: 'day-48',
  day: 48,
  title: 'Whenever It Freezes',
  cardSubtitle: 'Everyday physics & weather facts · Zero Conditional (If + Present Simple, Present Simple) vs. First Conditional & when vs. if',
  grammarTopic: 'Zero Conditional (Always-True Facts) vs. First Conditional (Specific Future) & when vs. if',
  vocabLead: 'Clear B1 words for everyday weather, temperature shifts, freezing, melting, steam, and how nature reacts to heat and cold. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'melt', meaning: 'to turn from solid ice or snow into liquid water as warmth increases', example: 'When morning sunlight hits the glass roof, overnight frost melts quickly.', audio: '/audio/day48/v0.mp3' },
    { word: 'evaporate', meaning: 'to change slowly from liquid water into invisible vapor in the air', example: 'Puddles evaporate fast when a dry afternoon breeze blows across the yard.', audio: '/audio/day48/v1.mp3' },
    { word: 'condense', meaning: 'to cool from warm vapor or steam back into tiny drops of liquid water', example: 'When warm indoor vapor touches a cold windowpane, droplets condense immediately.', audio: '/audio/day48/v2.mp3' },
    { word: 'shrink', meaning: 'to become noticeably smaller in size when cooled, dried, or washed hot', example: 'Wool sweaters shrink if you wash them in hot water.', audio: '/audio/day48/v3.mp3' },
    { word: 'frost', meaning: 'a thin white coating of tiny ice crystals that forms outdoors below 32°F', example: 'Whenever outdoor temperatures drop below freezing, white frost coats the grass.', audio: '/audio/day48/v4.mp3' },
    { word: 'humid', meaning: 'holding a heavy, damp amount of water vapor in the air', example: 'If the greenhouse gets too humid, Lucas opens the top roof vents.', audio: '/audio/day48/v5.mp3' },
    { word: 'breeze', meaning: 'a gentle, refreshing movement of outdoor air across a space', example: 'Even a mild lake breeze cools warm pavement after sunset.', audio: '/audio/day48/v6.mp3' },
    { word: 'boil', meaning: 'to heat liquid until rapid bubbles rise and steam escapes into the air', example: 'At sea level, pure water boils when it reaches 212 degrees Fahrenheit.', audio: '/audio/day48/v7.mp3' },
    { word: 'float', meaning: 'to stay gently on top of water or air instead of sinking downward', example: 'Solid ice cubes float if you drop them into a pitcher of water.', audio: '/audio/day48/v8.mp3' },
    { word: 'absorb', meaning: 'to soak up heat, sunlight, or water slowly into a surface or material', example: 'Dark stone walls absorb warmth all afternoon and release it after dark.', audio: '/audio/day48/v9.mp3' },
  ],

  match: ['melt', 'evaporate', 'condense', 'frost', 'humid', 'absorb'],
  matchMeaningOrder: ['humid', 'absorb', 'melt', 'condense', 'frost', 'evaporate'],

  text: [
    {
      heading: null,
      text: 'Use the Zero Conditional (If / When + Present Simple, Present Simple) for laws of nature and habits that are always true. Switch to First Conditional (If + Present Simple, will + verb) for one specific future possibility.',
      audio: '/audio/day48/intro.mp3',
    },
    {
      heading: 'Mina Cho, 31, science museum educator, Milwaukee',
      text: '\u201CAt our Milwaukee science museum, kids love watching simple weather experiments happen right in front of them. Whenever you heat pure water to 212 degrees Fahrenheit at sea level, it boils and turns into invisible vapor. If that warm vapor hits a chilled metal tray, tiny drops condense instantly like morning dew. Ice also surprises students: when water freezes, it takes up more space, so ice cubes float instead of sinking! That same rule explains why puddles disappear fast whenever dry autumn wind blows across warm pavement. Of course, real weather is less predictable than lab rules. If a cold lake breeze arrives tonight, our outdoor terrace will feel ten degrees cooler by dinner.\u201D',
      audio: '/audio/day48/mina.mp3',
    },
    {
      heading: 'Lucas Ferreira, 39, greenhouse caretaker, Boise',
      text: '\u201CRunning a glass greenhouse in Boise means respecting simple physics every single day. When bright sunlight hits our dark stone floor, the tiles absorb heat slowly and warm the young herbs. If the room grows too humid, moisture collects on the leaves, so I crack the roof vents until a light breeze helps the extra water evaporate. Every autumn I also watch the outdoor thermometer closely. Whenever night frost forms on the glass, tender pepper seedlings shrink back unless the heater runs. If tonight\u2019s thermometer dips below thirty-two degrees, I\u2019ll cover the outdoor beds before sunset—and when sunrise arrives, the frost melts away.\u201D',
      audio: '/audio/day48/lucas.mp3',
    },
  ],

  helpfulWords: [
    { word: 'thermometer', meaning: 'a glass or digital instrument that measures exact air or liquid temperature' },
    { word: 'vapor', meaning: 'tiny invisible particles of water floating in warm air' },
    { word: 'moisture', meaning: 'small amounts of dampness or tiny water droplets in the air, soil, or glass' },
    { word: 'dew', meaning: 'cool tiny drops of water that form on outdoor grass overnight before sunrise' },
  ],

  trueFalse: [
    { statement: 'At sea level, pure water boils and turns into invisible vapor whenever you heat it to 212°F.', answer: true, why: '\u201CWhenever you heat pure water to 212 degrees Fahrenheit at sea level, it boils and turns into invisible vapor.\u201D' },
    { statement: 'Ice cubes sink to the bottom of a glass because frozen water takes up less space.', answer: false, why: '\u201CIce also surprises students: when water freezes, it takes up more space, so ice cubes float instead of sinking!\u201D' },
    { statement: 'Mina predicts the museum terrace will feel cooler by dinner if a cold lake breeze arrives tonight.', answer: true, why: '\u201CIf a cold lake breeze arrives tonight, our outdoor terrace will feel ten degrees cooler by dinner.\u201D' },
    { statement: 'In Lucas’s Boise greenhouse, dark stone floor tiles absorb heat when bright sunlight hits them.', answer: true, why: '\u201CWhen bright sunlight hits our dark stone floor, the tiles absorb heat slowly and warm the young herbs.\u201D' },
    { statement: 'Lucas plans to leave the outdoor beds uncovered even if tonight’s thermometer drops below 32°F.', answer: false, why: '\u201CIf tonight\u2019s thermometer dips below thirty-two degrees, I\u2019ll cover the outdoor beds before sunset...\u201D' },
  ],

  choice: [
    {
      question: 'What happens in Mina’s museum demo when warm vapor hits a chilled metal tray?',
      options: [
        'The metal tray melts immediately.',
        'Tiny water drops condense instantly like morning dew.',
        'The vapor evaporates into a dry breeze.',
      ],
      answer: 1,
      why: '\u201CIf that warm vapor hits a chilled metal tray, tiny drops condense instantly like morning dew.\u201D',
    },
    {
      question: 'What does Lucas do whenever his Boise greenhouse grows too humid?',
      options: [
        'He cracks the roof vents so a light breeze helps the extra moisture evaporate.',
        'He pours cold ice cubes across the stone floor.',
        'He turns off the outdoor thermometer until sunrise.',
      ],
      answer: 0,
      why: '\u201CIf the room grows too humid, moisture collects on the leaves, so I crack the roof vents until a light breeze helps the extra water evaporate.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Zero Conditional vs. First Conditional & when vs. if',
    subtitle: 'Use Zero Conditional (Present Simple + Present Simple) for laws of nature and always-true routines (Rule A); contrast it with First Conditional (will) for one specific future event, and match "when" (certain/repeated) vs. "if" (possible) (Rule B)!',
    visual: {
      kind: 'zero_vs_first_cond',
      zeroFormula: 'If / When / Whenever + Present Simple, + Present Simple',
      zeroExample: 'Whenever water reaches 212°F, it boils.',
      firstFormula: 'If + Present Simple, + will + base verb',
      firstExample: 'If it freezes tonight, I’ll cover the herbs.',
      whenVsIfNote: 'Use WHEN for things that definitely happen; use IF for things that might happen.',
      watchOut: [
        { bad: 'If water will freeze, it expands.', good: 'If water freezes, it expands.' },
        { bad: 'When you boil it, steam rose.', good: 'When you boil it, steam rises.' },
        { bad: 'When you win tomorrow, call me.', good: 'If you win tomorrow, call me.' },
        { bad: 'If it will rain tonight, we stay.', good: 'If it rains tonight, we’ll stay.' },
      ],
    },
    rules: {
      A: {
        title: 'Zero Conditional — Always-True Facts, Physics & Repeated Habits',
        formula: 'If / When / Whenever + Present Simple, + Present Simple   (100% general truth — NO "will"!)',
        examples: [
          'Whenever you heat pure water to 212°F at sea level, it boils.',
          'If warm vapor hits a cold tray, tiny water drops condense instantly.',
          'When bright sunlight hits dark stone, the tiles absorb heat slowly.',
        ],
        wrongHint: 'Rule A: for scientific facts and always-true routines, use Present Simple in BOTH halves ("If water freezes, ice floats")—never put "will" or Past Simple!',
        noticeWrongHint: 'Look again: general facts and every-time routines using Present Simple + Present Simple belong to Rule A (Zero Conditional).',
      },
      B: {
        title: 'Zero vs. First Conditional  &  when (Certain) vs. if (Possible)',
        formula: 'First Conditional: If + Present Simple, + will + V1 (one specific future event)  |  when = sure  vs.  if = maybe',
        examples: [
          'If a cold lake breeze arrives tonight, our terrace will feel much cooler. (specific future possibility → First)',
          'If tonight’s thermometer dips below 32°F, I’ll cover the outdoor beds. (might happen tonight → if + will)',
          'When sunrise arrives tomorrow, the thin frost melts away. (sunrise is 100% certain → when)',
        ],
        wrongHint: 'Rule B: use First Conditional ("If + Present Simple, will + verb") for ONE specific future possibility (never "if … will"), and use "if" (not "when") when an event is uncertain!',
        noticeWrongHint: 'Look again: specific future predictions ("will") and contrasting "when" (sure) vs. "if" (uncertain) belong to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Zero Conditional = "every time"; First Conditional = "this specific future time":',
        body: 'Compare: "If the room gets humid, I open the vents" (my general routine every day = Zero) vs. "If the room gets humid this afternoon, I’ll open the vents" (one specific plan today = First).',
      },
      {
        lead: '"When" vs. "If" shows how sure you are:',
        body: 'Say "When sunrise arrives" (sunrise is guaranteed!) or "Whenever night frost forms" (every time it happens), BUT say "If it freezes tonight" (maybe it will, maybe it won’t!).',
      },
      {
        lead: 'Neither Zero nor First Conditional puts "will" inside the if/when clause:',
        body: 'Keep Present Simple right after "if / when / whenever" in BOTH conditionals: "If frost forms tonight, I will cover the beds" (NEVER "If frost will form").',
      },
    ],
    highlightButton: 'Highlight Zero & First Conditionals in the text',
    highlightRegex:
      /\b(Whenever you heat|it boils|If that warm vapor hits|tiny drops condense|when water freezes, it takes|If a cold lake breeze arrives tonight|will feel|When bright sunlight hits|the tiles absorb|If the room grows too humid, moisture collects|Whenever night frost forms|If tonight[’']s thermometer dips|I[’']ll cover|when sunrise arrives, the frost melts)\b/g,
    noticePrompt: 'Is each sentence Rule A (Zero Conditional: general fact/routine) or Rule B (First Conditional / specific future if-prediction)?',
    notice: [
      { sentence: 'Whenever warm vapor touches a chilled tray, tiny water drops condense instantly.', rule: 'A' },
      { sentence: 'If a cold lake breeze arrives tonight, our terrace will feel ten degrees cooler.', rule: 'B' },
      { sentence: 'When bright sunlight hits dark stone tiles, they absorb heat slowly.', rule: 'A' },
      { sentence: 'If tonight’s thermometer dips below thirty-two degrees, I’ll cover the outdoor beds.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['When pure water reaches 212°F at sea level, it boils.', 'When pure water will reach 212°F at sea level, it boils.'], answer: 0, rule: 'A' },
      { options: ['Whenever you drop ice into warm tea, it melted fast.', 'Whenever you drop ice into warm tea, it melts fast.'], answer: 1, rule: 'A' },
      { options: ['If tonight’s breeze turns freezing, Lucas will cover the herbs.', 'If tonight’s breeze will turn freezing, Lucas covers the herbs.'], answer: 0, rule: 'B' },
      { options: ['When it snows tomorrow afternoon, we will cancel the outdoor tour.', 'If it snows tomorrow afternoon, we will cancel the outdoor tour.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Zero or First Conditional mistake in each sentence',
    rewriteHint: 'Use Present Simple + Present Simple for always-true facts, "If + Present Simple, will + verb" for one specific future possibility, and "if" for uncertain events. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'If warm vapor will touch cold glass, tiny drops condense.', word: 'fix', answers: ['If warm vapor touches cold glass, tiny drops condense.'], rule: 'A' },
      { sentence: 'Whenever morning sunlight hits thin frost, it melted quickly.', word: 'fix', answers: ['Whenever morning sunlight hits thin frost, it melts quickly.'], rule: 'A' },
      { sentence: 'If you will wash wool in hot water, it shrinks.', word: 'fix', answers: ['If you wash wool in hot water, it shrinks.'], rule: 'A' },
      { sentence: 'If a cold breeze will arrive tonight, the patio will feel chilly.', word: 'fix', answers: ['If a cold breeze arrives tonight, the patio will feel chilly.'], rule: 'B' },
      { sentence: 'When it rains tomorrow morning, I will carry my umbrella.', word: 'fix', answers: ['If it rains tomorrow morning, I will carry my umbrella.', "If it rains tomorrow morning, I'll carry my umbrella."], rule: 'B' },
      { sentence: 'If tonight’s thermometer drops below thirty-two, Lucas covers the beds.', word: 'fix', answers: ["If tonight's thermometer drops below thirty-two, Lucas will cover the beds.", "If tonight's thermometer drops below thirty-two, Lucas'll cover the beds."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence as a Zero Fact or First Conditional Plan',
    verbFormHint: 'Use Present Simple for always-true facts (Zero) and "will + base verb" for a specific future prediction (First).',
    verbForm: [
      { before: 'When water freezes inside an ice tray, the cubes', hint: 'float · general fact', after: 'in a glass of water.', answers: ['float'], rule: 'A' },
      { before: 'Puddles', hint: 'evaporate · general fact', after: 'much faster whenever a dry afternoon breeze blows.', answers: ['evaporate'], rule: 'A' },
      { before: 'If dark brick walls sit in bright sun, they', hint: 'absorb · general fact', after: 'warmth all afternoon.', answers: ['absorb'], rule: 'A' },
      { before: 'If the greenhouse gets too humid this afternoon, Lucas', hint: 'open · specific today', after: 'the roof vents.', answers: ['will open', "'ll open"], rule: 'B' },
      { before: 'If overnight frost', hint: 'form · tonight', after: 'tonight, the garden beds will need covers.', answers: ['forms'], rule: 'B' },
      { before: 'Mina’s class', hint: 'move · specific tomorrow', after: 'inside if heavy rain starts tomorrow.', answers: ['will move', "'ll move"], rule: 'B' },
    ],
    questionsTitle: 'D · Answer the everyday weather and science prompts',
    questionsHint: 'Complete each Zero Conditional fact or First Conditional prediction using the prompt.',
    questionsWrongHint: 'Check: general fact = Present Simple + Present Simple; specific future maybe = If + Present Simple, will + verb.',
    questions: [
      { before: 'What happens when warm steam hits a cold mirror? — Tiny droplets', hint: 'condense · always', after: 'on the glass.', answers: ['condense'], answerLine: 'Tiny droplets condense on the glass.' },
      { before: 'What happens whenever you heat pure ice above 32°F? — It', hint: 'melt · always', after: 'into liquid water.', answers: ['melts'], answerLine: 'It melts into liquid water.' },
      { before: 'What will Lucas do if tonight turns freezing? — If it freezes tonight,', hint: 'he / cover', after: 'the tender pepper beds.', answers: ['he will cover', "he'll cover"], answerLine: 'If it freezes tonight, he will cover the tender pepper beds.' },
      { before: 'Should I say "when" or "if" for uncertain rain tomorrow? — Say "', hint: 'when or if / it rains tomorrow', after: ', we’ll stay indoors."', answers: ['if it rains tomorrow', 'If it rains tomorrow'], answerLine: 'Say "If it rains tomorrow, we’ll stay indoors."' },
    ],
    wordBank: ['melt', 'evaporate', 'condense', 'frost', 'humid', 'absorb'],
    vocabGaps: [
      { before: 'Leave ice cubes on a sunny counter and they', after: 'within minutes.', answers: ['melt'] },
      { before: 'Warm summer breezes help rainwater', after: 'quickly from the sidewalk.', answers: ['evaporate'] },
      { before: 'Steam droplets', after: 'on a chilly bathroom mirror right after a hot shower.', answers: ['condense'] },
      { before: 'White winter', after: 'sparkled across the greenhouse roof after a freezing night.', answers: ['frost'] },
      { before: 'When the air feels damp and', after: ', wet towels take much longer to dry.', answers: ['humid'] },
      { before: 'Dark stone tiles', after: 'sunlight during the day and keep the herbs warm at night.', answers: ['absorb'] },
    ],
    order: [
      { words: ['it boils', 'pure water', 'Whenever', 'reaches 212 degrees,'], answer: ['Whenever', 'pure water', 'reaches 212 degrees,', 'it boils'], end: '.', rule: 'A' },
      { words: ['absorb warmth', 'dark tiles', 'When sunlight', 'hits them,'], answer: ['When sunlight', 'hits them,', 'dark tiles', 'absorb warmth'], end: '.', rule: 'A' },
      { words: ['I will cover', 'tonight,', 'the outdoor beds', 'If frost forms'], answer: ['If frost forms', 'tonight,', 'I will cover', 'the outdoor beds'], end: '.', rule: 'B' },
      { words: ['if a lake breeze', 'will feel cooler', 'The terrace', 'arrives tonight'], answer: ['The terrace', 'will feel cooler', 'if a lake breeze', 'arrives tonight'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Everyday Weather Rules & Tomorrow’s Forecast',
    topicTitle: 'Everyday Weather Rules & Tomorrow’s Forecast',
    goalSummary:
      'Chat for 3–5 short turns sharing two always-true weather, kitchen, or nature facts alongside one specific plan based on tomorrow’s forecast. Use at least 3 Day 48 sentences — including BOTH Rule A (Zero Conditional: If / When / Whenever + Present Simple, Present Simple) AND Rule B (First Conditional: If + Present Simple, will + verb, with accurate when vs. if) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s contrast always-true Zero Conditionals with specific First Conditional plans. First question: tell me one everyday weather or kitchen fact that always happens where you live—and what you will do if the weather shifts suddenly tomorrow!',
    openingAudio: '/audio/day48/coach_open.mp3',
    prompt: 'Contrast general weather/physics facts using Zero Conditional (Rule A) with specific future plans using First Conditional and accurate when vs. if (Rule B).',
    intent: 'process',
    placeholder: 'Type or speak a full sentence, e.g. Whenever the air gets humid in July, moisture condenses on windows; if it rains tomorrow, I will walk indoors…',
    grammarRequirement: 'Use at least 3 conditional sentences — combining BOTH Rule A (Zero Conditional: Present Simple + Present Simple) AND Rule B (First Conditional: If + Present Simple, will + verb).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Zero vs. First Conditional',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'conditional sentence',
    ideas: [
      'Whenever morning sunlight hits the window, overnight frost melts quickly and puddles evaporate.',
      'If warm vapor touches a cold glass, tiny water drops condense right away.',
      'If a chilly breeze arrives tomorrow afternoon, I will bring a sweater and close the vents.',
    ],
    example:
      'Whenever winter temperatures drop below freezing where I live, white frost coats the porch and ice melts slowly until noon. In my kitchen, if water boils in an open pot, warm vapor condenses on the chilly glass right away. Looking ahead to tomorrow, if a cold breeze arrives before sunset, I will cover our balcony herbs and move the small pots inside.',
  },
};
