/**
 * Day 30 — "If I Had Known Earlier" (American English, B1, about 39 minutes).
 * Week 5, Day 2. 100% original text (~255 running words, upper-B1 length),
 * American spelling, international names only (Freya Lind, Darius Cole).
 */
import type { LessonDefinition } from './types';

export const DAY30: LessonDefinition = {
  id: 'day-30',
  day: 30,
  title: 'If I Had Known Earlier',
  cardSubtitle: 'Turning points & what-ifs · Third Conditional (If + Past Perfect, would / wouldn’t / could have + V3)',
  grammarTopic: 'Third Conditional: If + had / hadn’t + V3, would / wouldn’t / could have + V3',
  vocabLead: 'Expressive B1 words for reflecting on past turning points, unexpected consequences, smart backups, and gratitude. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'alter', meaning: 'to change the shape, timing, or outcome of a situation', example: 'One small phone call can alter the direction of an entire afternoon.', audio: '/audio/day30/v0.mp3' },
    { word: 'consequence', meaning: 'a result or effect that follows directly from a past choice or event', example: 'Ignoring an oven timer has an immediate consequence in a busy bakery.', audio: '/audio/day30/v1.mp3' },
    { word: 'chance', meaning: 'an unexpected stroke of luck or a valuable opportunity', example: 'If Darius hadn’t paused at that corner, he wouldn’t have met his mentor by chance.', audio: '/audio/day30/v2.mp3' },
    { word: 'fortunate', meaning: 'lucky to receive help or avoid a worse problem', example: 'Freya felt fortunate that her regulars waited patiently for a fresh tray.', audio: '/audio/day30/v3.mp3' },
    { word: 'otherwise', meaning: 'if things had been different; under the opposite circumstance', example: 'She packed extra dough early; otherwise, she would have run short before noon.', audio: '/audio/day30/v4.mp3' },
    { word: 'refund', meaning: 'money paid back to a customer when an order or booking cannot be fulfilled', example: 'Freya offered a full refund, yet the bride asked her to bake a second batch instead.', audio: '/audio/day30/v5.mp3' },
    { word: 'rebook', meaning: 'to arrange a new time or reservation after a delay or cancellation', example: 'If the courier hadn’t called ahead, the clinic would have had to rebook two visits.', audio: '/audio/day30/v6.mp3' },
    { word: 'upset', meaning: 'worried, disappointed, or frustrated when plans go wrong', example: 'Darius was upset when a sharp nail gave him a flat tire mid-route.', audio: '/audio/day30/v7.mp3' },
    { word: 'thankful', meaning: 'warmly glad and appreciative about a positive turn of events', example: 'Looking back, both speakers are thankful for the lessons those rough mornings taught.', audio: '/audio/day30/v8.mp3' },
    { word: 'wisely', meaning: 'with good judgment and careful planning', example: 'If I had invested my morning hours more wisely, I could have finished before rush hour.', audio: '/audio/day30/v9.mp3' },
  ],

  match: ['alter', 'consequence', 'fortunate', 'otherwise', 'rebook', 'wisely'],
  matchMeaningOrder: ['rebook', 'fortunate', 'wisely', 'alter', 'otherwise', 'consequence'],

  text: [
    {
      heading: null,
      text: 'We cannot rewind time, yet we love asking how one different decision could have changed everything. In American English, the Third Conditional pairs an unreal past condition ("If + had + V3") with an imagined past result ("would / wouldn’t / could have + V3").',
      audio: '/audio/day30/intro.mp3',
    },
    {
      heading: 'Freya Lind, 30, pastry chef, Burlington',
      text: '\u201CThree winters ago, a single broken thermostat nearly ruined my biggest holiday catering order in Burlington. I had loaded sixty almond pastry trays into our deck oven before sunrise, assuming the heat was steady. If I had known earlier that the dial was sticking, I would have shifted the trays to our backup unit right away! Instead, the first consequence was a row of dark crusts. I was upset and offered the client an immediate refund, because otherwise they wouldn’t have trusted my bakery again. Luckily, I had prepped extra chilled dough the evening before—if I hadn’t planned wisely, I couldn’t have saved the reception! I felt so fortunate when the fresh batch came out golden, and honestly, I’m thankful that scare forced us to upgrade every oven.\u201D',
      audio: '/audio/day30/freya.mp3',
    },
    {
      heading: 'Darius Cole, 34, bike courier, Raleigh',
      text: '\u201CA flat tire sounds like pure bad luck, yet one lucky delay helped alter my whole career in Raleigh. One rainy April morning, I hit broken glass at a downtown crossroad while delivering lab samples. If I had ridden two blocks farther before noticing the leak, I would have missed the clinic window, and the nurses would have had to rebook three appointments! Instead, I walked my bike into a tiny repair shop right beside the intersection. By pure chance, the owner was searching for a dispatch partner. If I hadn’t stopped at that crossroad, I would never have met her—and I wouldn’t have launched my own green courier fleet two years later!\u201D',
      audio: '/audio/day30/darius.mp3',
    },
  ],

  helpfulWords: [
    { word: 'pastry', meaning: 'a delicate baked treat such as a croissant, tart, or flaky almond roll' },
    { word: 'oven', meaning: 'an enclosed heated appliance used for baking bread, cakes, and tarts' },
    { word: 'crossroad', meaning: 'an intersection where two streets meet—or a key turning point in life' },
    { word: 'flat tire', meaning: 'a deflated bicycle or car tire that has lost its air after a puncture' },
  ],

  trueFalse: [
    { statement: 'Freya knew before sunrise that her deck oven thermostat was sticking.', answer: false, why: '\u201CIf I had known earlier that the dial was sticking, I would have shifted the trays to our backup unit right away!\u201D' },
    { statement: 'Freya saved the holiday catering order because she had prepped extra chilled dough the evening before.', answer: true, why: '\u201CLuckily, I had prepped extra chilled dough the evening before—if I hadn’t planned wisely, I couldn’t have saved the reception!\u201D' },
    { statement: 'Freya is thankful that the oven scare pushed her bakery to upgrade its equipment.', answer: true, why: '\u201C...and honestly, I’m thankful that scare forced us to upgrade every oven.\u201D' },
    { statement: 'Darius got a flat tire on a sunny afternoon while riding outside Raleigh.', answer: false, why: '\u201COne rainy April morning, I hit broken glass at a downtown crossroad while delivering lab samples.\u201D' },
    { statement: 'Stopping at the repair shop beside the crossroad led Darius to meet a dispatch partner and later launch his own courier fleet.', answer: true, why: '\u201CIf I hadn’t stopped at that crossroad, I would never have met her—and I wouldn’t have launched my own green courier fleet two years later!\u201D' },
  ],

  choice: [
    {
      question: 'What would have happened if Freya had NOT planned wisely the night before?',
      options: [
        'She couldn’t have saved the reception with a fresh golden batch.',
        'She would have bought sixty pastries from Darius in Raleigh.',
        'The deck oven thermostat would have fixed itself automatically.',
      ],
      answer: 0,
      why: '\u201C...if I hadn’t planned wisely, I couldn’t have saved the reception!\u201D',
    },
    {
      question: 'What consequence did Darius avoid by noticing his flat tire early?',
      options: [
        'He avoided getting caught in a snowstorm in Burlington.',
        'He avoided missing the clinic window and making nurses rebook three appointments.',
        'He avoided paying for an expensive new bicycle frame.',
      ],
      answer: 1,
      why: '\u201CIf I had ridden two blocks farther before noticing the leak, I would have missed the clinic window, and the nurses would have had to rebook three appointments!\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Third Conditional (If + Past Perfect, would / wouldn’t / could have + V3)',
    subtitle: 'Talk about unreal past situations and their imagined past results—and NEVER put "would have" inside the if-clause!',
    visual: {
      kind: 'third_conditional_bridge',
      ifPart: 'If I had known earlier,',
      resultPart: 'I would have shifted the trays.',
      fullExample: 'If I had known earlier, I would have shifted the trays right away.',
      contrastSecond: 'If I knew about the dial now, I would move the trays. (present/future unreal)',
      watchOut: [
        { bad: 'If I would have known earlier…', good: 'If I had known earlier…' },
        { bad: 'If she checked, she’d have won.', good: 'If she had checked, she’d have won.' },
        { bad: 'We would have rebook the visit.', good: 'We would have rebooked the visit.' },
        { bad: 'If he hadn’t went, he’d be ok.', good: 'If he hadn’t gone, he’d have been ok.' },
      ],
    },
    rules: {
      A: {
        title: 'The Unreal Past Condition — If + Past Perfect (had / hadn’t + V3)',
        formula: 'If + subject + had / hadn’t + V3   (NEVER "If + would have"!)',
        examples: [
          'If I had known earlier that the dial was sticking, I would have moved the trays.',
          'If I hadn’t planned wisely, I couldn’t have saved the reception.',
          'If Darius had ridden two blocks farther, he would have missed the window.',
        ],
        wrongHint: 'Rule A: inside the if-clause, ALWAYS use Past Perfect ("had / hadn’t + V3")—never "would have" and never plain Past Simple for an unreal past.',
        noticeWrongHint: 'Look again: the if-clause setting up the imaginary past condition ("If + had / hadn’t + V3") demonstrates Rule A.',
      },
      B: {
        title: 'The Imagined Past Result — would / wouldn’t / could have + V3',
        formula: 'subject + would have / wouldn’t have / could have / couldn’t have + V3',
        examples: [
          'I would have shifted the trays to our backup unit right away.',
          'I wouldn’t have launched my own green courier fleet two years later!',
          'We could have avoided the delay if we had checked the route first.',
        ],
        wrongHint: 'Rule B: the result clause uses "would / wouldn’t / could / couldn’t + have + V3" (past participle, not the base verb!).',
        noticeWrongHint: 'Look again: the main result clause showing the imagined past consequence ("would / wouldn’t / could have + V3") demonstrates Rule B.',
      },
    },
    notes: [
      {
        lead: 'Both halves can use "’d" — know which one it means!',
        body: 'In spoken American English, "If I’d known, I’d have called" hides TWO different words: inside the if-clause, "I’d" = "I had"; in the result clause, "I’d have" = "I would have"!',
      },
      {
        lead: 'Comma rule when you flip the two clauses:',
        body: 'If-clause first → use a comma: "If I had packed extra dough, I wouldn’t have panicked." Result clause first → NO comma: "I wouldn’t have panicked if I had packed extra dough."',
      },
    ],
    highlightButton: 'Highlight Third Conditional clauses in the text',
    highlightRegex:
      /\b((?:[Ii]f I had(?:n[’']t)? (?:known|planned|ridden|stopped))|(?:would(?:n[’']t| never)? have (?:shifted|trusted|missed|had|met|launched))|(?:couldn[’']t have saved))\b/g,
    noticePrompt: 'Does the underlined/highlighted focus show Rule A (If-clause: unreal past condition) or Rule B (Result clause: imagined past consequence)?',
    notice: [
      { sentence: 'If I had known earlier that the oven dial was sticking…', rule: 'A' },
      { sentence: '…I would have shifted every almond pastry tray to the backup unit.', rule: 'B' },
      { sentence: 'If Darius hadn’t stopped at that downtown crossroad…', rule: 'A' },
      { sentence: '…he wouldn’t have launched his own green courier fleet two years later.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['If I would have known earlier, I would have moved the trays.', 'If I had known earlier, I would have moved the trays.'], answer: 1, rule: 'A' },
      { options: ['If she hadn’t prepared extra dough, she couldn’t have saved the order.', 'If she didn’t prepare extra dough, she couldn’t have saved the order.'], answer: 0, rule: 'A' },
      { options: ['The nurses would have rebooked the visits if Darius had arrived late.', 'The nurses would have rebook the visits if Darius had arrived late.'], answer: 0, rule: 'B' },
      { options: ['If he hadn’t stopped at the corner, he wouldn’t have met his partner.', 'If he wouldn’t stop at the corner, he wouldn’t have met his partner.'], answer: 0, rule: 'A' },
      { options: ['We could have finish earlier if the traffic hadn’t stalled.', 'We could have finished earlier if the traffic hadn’t stalled.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Third Conditional mistake in each sentence',
    rewriteHint: 'Use "If + had / hadn’t + V3" in the condition and "would / wouldn’t / could have + V3" in the result. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'If I would have checked the oven, I wouldn’t have burned the batch.', word: 'fix', answers: ["If I had checked the oven, I wouldn't have burned the batch.", 'If I had checked the oven, I would not have burned the batch.'], rule: 'A' },
      { sentence: 'If Darius didn’t notice the flat tire, he would have missed the clinic.', word: 'fix', answers: ["If Darius hadn't noticed the flat tire, he would have missed the clinic.", 'If Darius had not noticed the flat tire, he would have missed the clinic.'], rule: 'A' },
      { sentence: 'If we had went left at the crossroad, we would have avoided glass.', word: 'fix', answers: ['If we had gone left at the crossroad, we would have avoided glass.'], rule: 'A' },
      { sentence: 'Freya would have offer a refund if the fresh trays had failed.', word: 'fix', answers: ['Freya would have offered a refund if the fresh trays had failed.'], rule: 'B' },
      { sentence: 'If I had packed wisely, I could have save an hour.', word: 'fix', answers: ['If I had packed wisely, I could have saved an hour.'], rule: 'B' },
      { sentence: 'He wouldn’t met his mentor if he had skipped that tiny shop.', word: 'fix', answers: ["He wouldn't have met his mentor if he had skipped that tiny shop.", 'He would not have met his mentor if he had skipped that tiny shop.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each Third Conditional clause',
    verbFormHint: 'Use Past Perfect (had / hadn’t + V3) inside the if-clause, and would / wouldn’t / could have + V3 in the result.',
    verbForm: [
      { before: 'If Freya', hint: 'know · if-clause', after: 'about the thermostat, she would have switched ovens.', answers: ['had known'], rule: 'A' },
      { before: 'If she', hint: 'not prep · if-clause', after: 'extra dough the night before, the catering order would have failed.', answers: ["hadn't prepped", 'had not prepped'], rule: 'A' },
      { before: 'Darius', hint: 'not meet · result', after: 'his future dispatch partner if he had kept riding.', answers: ["wouldn't have met", 'would not have met'], rule: 'B' },
      { before: 'If the courier', hint: 'ride · if-clause', after: 'two blocks farther, the tire would have gone completely flat.', answers: ['had ridden'], rule: 'A' },
      { before: 'Without her quick call, the clinic', hint: 'would / rebook', after: 'three morning appointments.', answers: ['would have rebooked'], rule: 'B' },
      { before: 'If we had left fifteen minutes earlier, we', hint: 'could / catch', after: 'the express ferry.', answers: ['could have caught'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the "what if?" reflections about past turning points',
    questionsHint: 'Finish each Third Conditional sentence accurately with Past Perfect or would / could have + V3.',
    questionsWrongHint: 'Remember: never use "would have" inside an if-clause, and always pair "would / could have" with a V3 participle.',
    questions: [
      { before: 'If I had checked the weather radar, I', hint: 'would / bring', after: 'my waterproof cycling jacket.', answers: ['would have brought'], answerLine: 'If I had checked the weather radar, I would have brought my waterproof cycling jacket.' },
      { before: 'We wouldn’t have felt so upset if the airline', hint: 'rebook · if-clause', after: 'us on the noon flight.', answers: ['had rebooked'], answerLine: 'We wouldn’t have felt so upset if the airline had rebooked us on the noon flight.' },
      { before: 'If Freya hadn’t offered a refund right away, the guests', hint: 'would / not trust', after: 'her bakery again.', answers: ["wouldn't have trusted", 'would not have trusted'], answerLine: 'If Freya hadn’t offered a refund right away, the guests wouldn’t have trusted her bakery again.' },
      { before: 'What would you have done if you', hint: 'see · if-clause', after: 'smoke coming from the oven?', answers: ['had seen'], answerLine: 'What would you have done if you had seen smoke coming from the oven?' },
      { before: 'If Darius had avoided that crossroad, his whole career', hint: 'could / be', after: 'completely different today.', answers: ['could have been', 'would have been'], answerLine: 'If Darius had avoided that crossroad, his whole career could have been completely different.' },
    ],
    wordBank: ['alter', 'consequence', 'fortunate', 'otherwise', 'rebook', 'wisely'],
    vocabGaps: [
      { before: 'One small detour on a rainy morning can', after: 'your entire career path.', answers: ['alter'] },
      { before: 'Ignoring a broken thermostat had a burned', after: 'for the first batch of tarts.', answers: ['consequence'] },
      { before: 'Freya felt truly', after: 'that her clients waited calmly for the fresh trays.', answers: ['fortunate'] },
      { before: 'Darius noticed the leak right away;', after: ', he would have missed the clinic window.', answers: ['otherwise'] },
      { before: 'If the lab samples had arrived late, the nurses would have had to', after: 'three visits.', answers: ['rebook'] },
      { before: 'Because Freya had planned', after: 'the night before, she had chilled dough ready.', answers: ['wisely'] },
    ],
    order: [
      { words: ['had known', 'earlier,', 'If I', 'I would have', 'called ahead'], answer: ['If I', 'had known', 'earlier,', 'I would have', 'called ahead'], end: '.', rule: 'A' },
      { words: ['saved the order', 'she couldn’t', 'have', 'If she hadn’t', 'planned wisely,'], answer: ['If she hadn’t', 'planned wisely,', 'she couldn’t', 'have', 'saved the order'], end: '.', rule: 'B' },
      { words: ['stopped there,', 'have met', 'his partner', 'If he hadn’t', 'he wouldn’t'], answer: ['If he hadn’t', 'stopped there,', 'he wouldn’t', 'have met', 'his partner'], end: '.', rule: 'A' },
      { words: ['the early flight', 'have caught', 'We could', 'if we had', 'left sooner'], answer: ['We could', 'have caught', 'the early flight', 'if we had', 'left sooner'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Past Turning Points & "What If?" Moments',
    topicTitle: 'Past Turning Points & "What If?" Moments',
    goalSummary:
      'Reflect over 3–5 turns on a turning point, lucky chance, or rough morning from your past and how things could have gone differently. Use at least 3 Third Conditional clauses — including BOTH Rule A (If + had / hadn’t + V3) AND Rule B (would / wouldn’t / could have + V3) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s explore past turning points using the Third Conditional. Think of a lucky detour, a past mistake, or a decision that altered your path: if one detail had gone differently that day, what would or wouldn’t have happened?',
    openingAudio: '/audio/day30/coach_open.mp3',
    prompt: 'Share a past turning point or lucky detour with your AI coach using Third Conditional sentences (If + had / hadn’t + V3, would / wouldn’t / could have + V3).',
    intent: 'hypothetical',
    placeholder: 'Type or speak a Third Conditional thought, e.g. If I had known earlier about the delay, I would have rebooked wisely!',
    grammarRequirement: 'Use at least 3 Third Conditional forms — including BOTH Rule A (If + had / hadn’t + V3) AND Rule B (would / wouldn’t / could have + V3).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Third Conditional',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Third Conditional clause',
    ideas: [
      'If I had known earlier about the storm, I would have rebooked my train wisely.',
      'If I hadn’t stopped at that crossroad by chance, I wouldn’t have met my closest mentor.',
      'I felt upset at first, yet if that setback hadn’t happened, I couldn’t have learned how to prepare backups.',
      'I’m thankful now—otherwise, a tiny mistake would have had a much bigger consequence.',
    ],
    example:
      'Two years ago, a missed bus ended up altering my whole summer! At first I felt upset because I assumed I would miss an interview and face a rough consequence. If I had left my apartment five minutes earlier, I would have caught the express without a problem. Yet while waiting to rebook a ride, I started talking by chance with a designer at the bench. If I hadn’t missed that bus, I would never have heard about her studio opening! Looking back, I feel truly fortunate and thankful—otherwise, I couldn’t have landed my favorite project.',
  },
};
