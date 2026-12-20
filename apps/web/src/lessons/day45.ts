/**
 * Day 45 — "Neither Option Worked" (American English, CEFR B1, about 39 minutes).
 * Week 7, Day 3. 100% original text (~252 running words), American spelling,
 * international names only (Nadia Kowalski, Rafael Delgado), zero vocabulary
 * overlap with Days 1–44.
 */
import type { LessonDefinition } from './types';

export const DAY_45: LessonDefinition = {
  id: 'day-45',
  day: 45,
  title: 'Neither Option Worked',
  cardSubtitle: 'Home decor & furnishing choices · both … and, either … or, neither … nor (neither of us is…)',
  grammarTopic: 'Paired Choices: both … and, either … or, neither … nor & neither of us',
  vocabLead: 'Everyday B1 words for decorating rooms, picking colors and materials, comparing furniture pieces, and organizing a home floorplan. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'wallpaper', meaning: 'patterned decorative paper applied to indoor walls instead of paint', example: 'Neither the striped wallpaper nor the dark paint looked right in our hallway.', audio: '/audio/day45/v0.mp3' },
    { word: 'rug', meaning: 'a woven floor covering smaller than full room-to-room carpeting', example: 'Both the wool rug and the pale oak bench warmed up the living room.', audio: '/audio/day45/v1.mp3' },
    { word: 'lampshade', meaning: 'a fabric or paper cover placed around a lamp bulb to soften its glow', example: 'We can choose either the linen lampshade or the warm glass globe.', audio: '/audio/day45/v2.mp3' },
    { word: 'cushion', meaning: 'a soft stuffed pillow placed on a sofa or chair for comfort and color', example: 'Nadia paired both a green cushion and a beige throw on the sofa.', audio: '/audio/day45/v3.mp3' },
    { word: 'oak', meaning: 'a strong, pale golden hardwood often used for tables, cabinets, and floors', example: 'Rafael prefers solid oak because it holds up better than thin veneer.', audio: '/audio/day45/v4.mp3' },
    { word: 'beige', meaning: 'a soft, light sandy-brown neutral color common on walls and sofas', example: 'Neither beige nor pale gray clashed with the sunny wooden floor.', audio: '/audio/day45/v5.mp3' },
    { word: 'drawer', meaning: 'a sliding box-shaped storage compartment built into a desk, dresser, or cabinet', example: 'Check whether both the top drawer and the bottom shelf glide smoothly.', audio: '/audio/day45/v6.mp3' },
    { word: 'cabinet', meaning: 'a cupboard with doors and shelves used to store dishes, linens, or supplies', example: 'We can place the oak cabinet either beside the window or along the back wall.', audio: '/audio/day45/v7.mp3' },
    { word: 'fabric', meaning: 'woven cloth used to make cushions, lampshades, curtains, or sofa covers', example: 'Neither fabric swatch looked bright enough under evening lighting.', audio: '/audio/day45/v8.mp3' },
    { word: 'floorplan', meaning: 'the room-by-room arrangement showing where walls, doors, and furniture sit', example: 'A clean room floorplan makes a small apartment feel much less cluttered.', audio: '/audio/day45/v9.mp3' },
  ],

  match: ['wallpaper', 'rug', 'lampshade', 'cushion', 'cabinet', 'floorplan'],
  matchMeaningOrder: ['cabinet', 'floorplan', 'wallpaper', 'cushion', 'rug', 'lampshade'],

  text: [
    {
      heading: null,
      text: 'When you compare two options, paired linkers keep your meaning sharp. Use "both … and" for two items together, "either … or" for one choice of two, and "neither … nor" when zero options work.',
      audio: '/audio/day45/intro.mp3',
    },
    {
      heading: 'Nadia Kowalski, 33, interior organizer, Columbus',
      text: '\u201CLast month my partner and I refreshed our narrow Columbus hallway and living room, and choosing finishes tested our patience! First we tested striped wallpaper and dark gray paint, yet neither option worked in the low winter light. We also tried two sofa samples, but neither the shiny fabric nor the heavy beige upholstery felt inviting. Finally, we changed our room floorplan so nothing looked cluttered. We picked both a woven wool rug and a soft linen lampshade, and we added two green cushions. Now we can read either on the sofa or by the sunny window—and neither of us is changing a single detail!\u201D',
      audio: '/audio/day45/nadia.mp3',
    },
    {
      heading: 'Rafael Delgado, 38, furniture restorer, Albuquerque',
      text: '\u201CClients often bring two wooden pieces to my Albuquerque workshop and ask which one is worth saving. Last week a couple showed me both a scratched oak cabinet and a wobbly side table. Neither the top drawer nor the front door closed cleanly, so neither of them was sure it could be fixed. I checked the joints and smiled: solid oak repairs beautifully! We agreed we could finish it with either clear oil or matte wax. After I tightened every drawer and polished the frame, both the cabinet and the table looked brand-new. Sometimes you don\u2019t need a paint swatch—just honest craft.\u201D',
      audio: '/audio/day45/rafael.mp3',
    },
  ],

  helpfulWords: [
    { word: 'swatch', meaning: 'a small sample square of paint or fabric used to test colors at home' },
    { word: 'upholstery', meaning: 'the padded cloth or leather covering fitted onto sofas and armchairs' },
    { word: 'hallway', meaning: 'a narrow indoor passage connecting rooms inside an apartment or house' },
    { word: 'cluttered', meaning: 'crowded with too many unorganized objects so a room feels tight or messy' },
  ],

  trueFalse: [
    { statement: 'Both the striped wallpaper and the dark gray paint looked bright in Nadia’s winter hallway.', answer: false, why: '\u201CFirst we tested striped wallpaper and dark gray paint, yet neither option worked in the low winter light.\u201D' },
    { statement: 'Nadia and her partner finally picked both a woven wool rug and a linen lampshade.', answer: true, why: '\u201CWe picked both a woven wool rug and a soft linen lampshade, and we added two green cushions.\u201D' },
    { statement: 'Nadia and her partner still want to change several details in their new floorplan.', answer: false, why: '\u201C...and neither of us is changing a single detail!\u201D' },
    { statement: 'At first, neither the couple’s top drawer nor the front cabinet door closed cleanly.', answer: true, why: '\u201CNeither the top drawer nor the front door closed cleanly, so neither of them was sure it could be fixed.\u201D' },
    { statement: 'Rafael explained that solid oak could be finished with either clear oil or matte wax.', answer: true, why: '\u201CWe agreed we could finish it with either clear oil or matte wax.\u201D' },
  ],

  choice: [
    {
      question: 'Why did Nadia and her partner reject the two sofa samples?',
      options: [
        'Neither the shiny fabric nor the heavy beige upholstery felt inviting.',
        'Both samples were sold out in Columbus.',
        'Neither sample matched their striped wallpaper.',
      ],
      answer: 0,
      why: '\u201CWe also tried two sofa samples, but neither the shiny fabric nor the heavy beige upholstery felt inviting.\u201D',
    },
    {
      question: 'What did Rafael discover when he inspected the scratched oak cabinet?',
      options: [
        'Both the oak frame and the drawer were broken beyond repair.',
        'The solid oak joints could be tightened and repaired beautifully.',
        'It needed bright beige wallpaper inside the doors.',
      ],
      answer: 1,
      why: '\u201CI checked the joints and smiled: solid oak repairs beautifully! ... After I tightened every drawer and polished the frame, both the cabinet and the table looked brand-new.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: both … and, either … or, neither … nor',
    subtitle: 'Pair "both … and" for two together (plural verb) and "either … or" for one of two (Rule A); use "neither … nor" and "neither of us/them" with a POSITIVE verb—never a double negative (Rule B)!',
    visual: {
      kind: 'both_either_neither',
      cards: [
        { pair: 'both … and', meaning: '2 of 2 (always plural verb)', example: 'Both the rug and lamp fit well.', tone: 'blue' },
        { pair: 'either … or', meaning: '1 choice out of 2', example: 'Use either clear oil or matte wax.', tone: 'green' },
        { pair: 'neither … nor', meaning: '0 of 2 (positive verb!)', example: 'Neither oak nor beige worked.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Neither oak or beige worked.', good: 'Neither oak nor beige worked.' },
        { bad: 'Both rugs is on sale today.', good: 'Both rugs are on sale today.' },
        { bad: 'We didn’t pick neither lamp.', good: 'We picked neither lamp.' },
        { bad: 'Either draw nor paint it.', good: 'Either draw or paint it.' },
      ],
    },
    rules: {
      A: {
        title: 'both … and (Two Together → Plural) vs. either … or (One of Two)',
        formula: 'both A and B + plural verb   ·   either A or B (parallel nouns, phrases, or verbs)',
        examples: [
          'Both the oak cabinet and the side table looked brand-new.',
          'We can finish the wood with either clear oil or matte wax.',
          'Now we can read either on the sofa or by the sunny window.',
        ],
        wrongHint: 'Rule A: always pair "both" with "and" (plural verb: "are / were / look") and pair "either" with "or" (never "nor").',
        noticeWrongHint: 'Look again: "both … and" (2 of 2) and "either … or" (1 of 2) belong to Rule A.',
      },
      B: {
        title: 'neither … nor & neither of us / them (Zero of Two — Positive Verb!)',
        formula: 'neither A nor B + positive verb   ·   neither of + us / them / the + plural noun + singular verb (is / was / works)',
        examples: [
          'Neither the shiny fabric nor the heavy beige upholstery felt inviting.',
          'Neither of us is changing a single detail in the new floorplan.',
          'Neither of them was sure the scratched oak cabinet could be fixed.',
        ],
        wrongHint: 'Rule B: always pair "neither" with "nor" (never "or"), keep the verb POSITIVE (never "didn’t like neither"), and use a singular verb after "neither of us / them" ("is / was")!',
        noticeWrongHint: 'Look again: "neither … nor" and "neither of us / them" (with positive verb, zero of two) belong to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Keep the two halves balanced (parallel structure):',
        body: 'Whatever grammar form follows "both / either / neither" should also follow "and / or / nor": "either on the sofa or by the window" (two phrases), "both a rug and a lampshade" (two nouns).',
      },
      {
        lead: 'Match the verb carefully in "either … or" / "neither … nor":',
        body: 'In standard English, the verb agrees with the closer subject: "Neither the drawer nor the door closes", "Neither the door nor the drawers close". With "neither of us / them", careful B1 exams expect a singular verb ("Neither of us is ready").',
      },
      {
        lead: '"Not … either" is the partner of "neither":',
        body: 'Never write "I didn’t like neither swatch." Say either "I liked neither swatch" (positive verb) OR "I didn’t like either swatch" (negative verb + either).',
      },
    ],
    highlightButton: 'Highlight both / either / neither patterns in the text',
    highlightRegex:
      /\b(neither option worked|neither the shiny fabric nor the heavy beige upholstery|both a woven wool rug and a soft linen lampshade|either on the sofa or by the sunny window|neither of us is|both a scratched oak cabinet and a wobbly side table|Neither the top drawer nor the front door|neither of them was|either clear oil or matte wax|both the cabinet and the table)\b/g,
    noticePrompt: 'Which pattern is used — Rule A (both … and / either … or) or Rule B (neither … nor / neither of us)?',
    notice: [
      { sentence: 'We picked both a woven wool rug and a soft linen lampshade.', rule: 'A' },
      { sentence: 'Neither the shiny fabric nor the heavy beige upholstery felt inviting.', rule: 'B' },
      { sentence: 'We agreed we could finish the oak with either clear oil or matte wax.', rule: 'A' },
      { sentence: 'Neither of us is changing a single detail in our living room.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Both the wool rug and the oak cabinet are in stock.', 'Both the wool rug and the oak cabinet is in stock.'], answer: 0, rule: 'A' },
      { options: ['We can hang the mirror either in the hallway nor over the sofa.', 'We can hang the mirror either in the hallway or over the sofa.'], answer: 1, rule: 'A' },
      { options: ['Neither the striped wallpaper or the gray paint worked well.', 'Neither the striped wallpaper nor the gray paint worked well.'], answer: 1, rule: 'B' },
      { options: ['Neither of us is keeping the old cluttered floorplan.', 'Neither of us aren’t keeping the old cluttered floorplan.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the both / either / neither mistake in each sentence',
    rewriteHint: 'Pair "both … and" (plural verb), "either … or", and "neither … nor" (positive verb, no double negative, singular verb after "neither of"). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Both the green cushion and the lampshade looks warm tonight.', word: 'fix', answers: ['Both the green cushion and the lampshade look warm tonight.'], rule: 'A' },
      { sentence: 'You can pick either clear oil nor matte wax for the oak.', word: 'fix', answers: ['You can pick either clear oil or matte wax for the oak.'], rule: 'A' },
      { sentence: 'Both Rafael or Nadia tested a beige fabric swatch.', word: 'fix', answers: ['Both Rafael and Nadia tested a beige fabric swatch.'], rule: 'A' },
      { sentence: 'Neither the top drawer or the cabinet door closed cleanly.', word: 'fix', answers: ['Neither the top drawer nor the cabinet door closed cleanly.'], rule: 'B' },
      { sentence: 'We didn’t choose neither patterned wallpaper for the hallway.', word: 'fix', answers: ['We chose neither patterned wallpaper for the hallway.', "We didn't choose either patterned wallpaper for the hallway.", 'We did not choose either patterned wallpaper for the hallway.'], rule: 'B' },
      { sentence: 'Neither of us are worried about the small scratches now.', word: 'fix', answers: ['Neither of us is worried about the small scratches now.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right linker or verb',
    verbFormHint: 'Use "and / or / nor", "both / either / neither", or the right singular/plural verb.',
    verbForm: [
      { before: 'Both the woven wool rug', hint: 'pair with both', after: 'the linen lampshade brighten the room.', answers: ['and'], rule: 'A' },
      { before: 'We can move the oak cabinet', hint: 'one of two', after: 'beside the window or along the back wall.', answers: ['either'], rule: 'A' },
      { before: 'Both fabric swatches', hint: 'be · present', after: 'washable and sturdy enough for daily use.', answers: ['are'], rule: 'A' },
      { before: 'Neither the striped wallpaper', hint: 'pair with neither', after: 'the dark paint suited our dim hallway.', answers: ['nor'], rule: 'B' },
      { before: 'Neither of them', hint: 'be · past', after: 'sure the wobbly table could be repaired.', answers: ['was'], rule: 'B' },
      { before: 'I tested two beige lampshades, and', hint: 'zero of two', after: 'of them fits our brass lamp.', answers: ['neither'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the home-decor decisions cleanly',
    questionsHint: 'Fill in the missing paired choice chunk using the cue in parentheses.',
    questionsWrongHint: 'Check your pairs: "both … and", "either … or", "neither … nor", and singular verb after "neither of us/them".',
    questions: [
      { before: 'Which lamp cover did you buy? — We bought', hint: 'both / rug / lampshade', after: 'at the neighborhood shop.', answers: ['both a rug and a lampshade', 'both the rug and the lampshade'], answerLine: 'We bought both the rug and the lampshade at the neighborhood shop.' },
      { before: 'Should we oil or wax the oak cabinet? — We can use', hint: 'either / clear oil / matte wax', after: '.', answers: ['either clear oil or matte wax'], answerLine: 'We can use either clear oil or matte wax.' },
      { before: 'Did you keep the gray paint or the wallpaper? — No,', hint: 'neither / gray paint / wallpaper', after: 'looked bright enough.', answers: ['neither the gray paint nor the wallpaper', 'neither gray paint nor wallpaper'], answerLine: 'No, neither the gray paint nor the wallpaper looked bright enough.' },
      { before: 'Do you or your partner miss the old sofa? — Honestly,', hint: 'neither of us / be', after: 'missing it at all!', answers: ['neither of us is'], answerLine: 'Honestly, neither of us is missing it at all!' },
    ],
    wordBank: ['wallpaper', 'rug', 'lampshade', 'cushion', 'cabinet', 'floorplan'],
    vocabGaps: [
      { before: 'The floral', after: 'made the narrow hallway feel much darker than expected.', answers: ['wallpaper'] },
      { before: 'A soft woven wool', after: 'keeps bare oak floorboards warm under your feet.', answers: ['rug'] },
      { before: 'Swapping the dark plastic', after: 'for pale linen instantly softened the corner glow.', answers: ['lampshade'] },
      { before: 'Adding a bright green', after: 'brought fresh color to the plain beige sofa.', answers: ['cushion'] },
      { before: 'Rafael tightened every drawer inside the vintage oak', after: '.', answers: ['cabinet'] },
      { before: 'Changing the furniture', after: 'cleared the doorway so the room stopped feeling cluttered.', answers: ['floorplan'] },
    ],
    order: [
      { words: ['the wool rug', 'fit our hallway', 'and the oak bench', 'Both'], answer: ['Both', 'the wool rug', 'and the oak bench', 'fit our hallway'], end: '.', rule: 'A' },
      { words: ['clear oil', 'can use', 'We', 'or matte wax', 'either'], answer: ['We', 'can use', 'either', 'clear oil', 'or matte wax'], end: '.', rule: 'A' },
      { words: ['worked well', 'nor the gray paint', 'Neither', 'the striped wallpaper'], answer: ['Neither', 'the striped wallpaper', 'nor the gray paint', 'worked well'], end: '.', rule: 'B' },
      { words: ['changing', 'is', 'Neither of us', 'the new floorplan'], answer: ['Neither of us', 'is', 'changing', 'the new floorplan'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Comparing Two Choices for Your Space',
    topicTitle: 'Comparing Two Choices for Your Space',
    goalSummary:
      'Chat for 3–5 short turns comparing two decor, furniture, color, or floorplan choices you recently made (or want to make). Use at least 3 Day 45 paired structures — including BOTH Rule A (both … and / either … or) AND Rule B (neither … nor / neither of us is…) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice comparing two options cleanly with both … and, either … or, and neither … nor. First question: if you could refresh one room at home this weekend, which two items or colors would you combine—and which two styles would neither you nor your family pick?',
    openingAudio: '/audio/day45/coach_open.mp3',
    prompt: 'Compare home-decor or layout choices using both … and, either … or (Rule A), and neither … nor / neither of us (Rule B).',
    intent: 'comparison',
    placeholder: 'Type or speak a full sentence, e.g. I would pick both a warm wool rug and a pale oak cabinet, because neither beige wallpaper nor dark fabric feels right…',
    grammarRequirement: 'Use at least 3 paired structures — including BOTH Rule A (both … and / either … or) AND Rule B (neither … nor / neither of us + singular verb).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'both / either / neither',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'paired choice form',
    ideas: [
      'I want both a solid oak cabinet and a soft wool rug to warm up my living room floorplan.',
      'We can place the reading chair either beside the window or near the hallway lamp.',
      'Neither striped wallpaper nor shiny fabric feels cozy, and neither of us is interested in a cluttered look.',
    ],
    example:
      'If I refreshed my living room this month, I would pick both a warm wool rug and a pale linen lampshade to brighten the floorplan. We could place an oak cabinet either beside the bookshelf or along the hallway wall so every drawer stays tidy. Neither dark wallpaper nor shiny beige fabric feels inviting to me, and neither of us is keeping a cluttered corner anymore.',
  },
};
