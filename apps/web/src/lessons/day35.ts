/**
 * Day 35 — "By This Time Next Year" (American English, B1, about 39 minutes).
 * Week 5, Day 7 (Week 5 Finale before Week 5 Checkpoint Quiz). 100% original text
 * (~255 running words, upper-B1 length), American spelling, international names
 * only (Talia Rosen, Kenzo Takahashi).
 */
import type { LessonDefinition } from './types';

export const DAY35: LessonDefinition = {
  id: 'day-35',
  day: 35,
  title: 'By This Time Next Year',
  cardSubtitle: 'Ocean & solar milestones · Future Continuous (will be + -ing) vs. Future Perfect (will have + V3)',
  grammarTopic: 'Future Continuous (will be + -ing) vs. Future Perfect (will have + V3)',
  vocabLead: 'Forward-looking B1 words for setting multi-year targets, launching bold phases, tracking projections, and picturing real milestones ahead. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'horizon', meaning: 'the line where sky meets earth—or the near future coming into view', example: 'With new kelp-restoration funding on the horizon, Talia’s lab is growing fast.', audio: '/audio/day35/v0.mp3' },
    { word: 'target', meaning: 'a concrete, measurable goal you aim to reach by a set date', example: 'By October, the solar crew will have passed its 500-roof target.', audio: '/audio/day35/v1.mp3' },
    { word: 'expand', meaning: 'to grow larger in size, reach, or capacity over time', example: 'Next year the marine institute will be expanding its coastal monitoring zone.', audio: '/audio/day35/v2.mp3' },
    { word: 'launch', meaning: 'to begin and send out a new project, vessel, or public initiative', example: 'By Friday evening, our engineers will have launched the neighborhood grid.', audio: '/audio/day35/v3.mp3' },
    { word: 'complete', meaning: 'to finish every required step of a project or phase cleanly', example: 'By this time next summer, they will have completed all three blueprint stages.', audio: '/audio/day35/v4.mp3' },
    { word: 'achieve', meaning: 'to succeed in reaching an ambitious milestone through steady work', example: 'Steady weekly teamwork helps small labs achieve decade-long dreams.', audio: '/audio/day35/v5.mp3' },
    { word: 'decade', meaning: 'a period of ten consecutive years', example: 'By the end of the decade, desert neighborhoods will have cut peak energy bills.', audio: '/audio/day35/v6.mp3' },
    { word: 'projection', meaning: 'a data-based forecast of what future numbers or results will look like', example: 'According to our latest projection, coral recovery will speed up by autumn.', audio: '/audio/day35/v7.mp3' },
    { word: 'transform', meaning: 'to change the appearance, energy, or quality of something completely', example: 'Clean rooftop microgrids will transform how sunny cities store evening power.', audio: '/audio/day35/v8.mp3' },
    { word: 'phase', meaning: 'one clear stage within a larger multi-step project or timeline', example: 'At eight o’clock tomorrow, Kenzo’s crew will be testing Phase Two.', audio: '/audio/day35/v9.mp3' },
  ],

  match: ['horizon', 'expand', 'achieve', 'decade', 'projection', 'transform'],
  matchMeaningOrder: ['decade', 'transform', 'horizon', 'projection', 'expand', 'achieve'],

  text: [
    {
      heading: null,
      text: 'When you picture a future deadline, ask one clear question: will the action STILL BE HAPPENING at that moment ("will be + -ing"), or will it ALREADY BE FINISHED before that moment ("will have + V3")? Those two lenses make future timelines crystal clear!',
      audio: '/audio/day35/intro.mp3',
    },
    {
      heading: 'Talia Rosen, 28, marine biologist, Monterey',
      text: '\u201CStanding on Monterey Bay at sunrise, I love imagining what lies just beyond the horizon. Tomorrow at seven o’clock, my dive team will be sailing out on a weeklong coastal voyage, and by midday we will be filming young kelp beds along the rocky reef! Our spring projection looks bright, so we plan to expand our underwater sensors before summer. By this time next year, our institute will have mapped forty miles of shoreline and will have trained sixty student divers. We won’t have solved every ocean challenge yet, of course, yet by the end of this decade, we will have achieved a healthier coast for sea otters and fishermen alike.\u201D',
      audio: '/audio/day35/talia.mp3',
    },
    {
      heading: 'Kenzo Takahashi, 36, solar engineer, Phoenix',
      text: '\u201CIn sunny Phoenix, every neighborhood rooftop holds quiet power waiting to transform the city grid. This time next Monday, my crew will be checking our revised blueprint and lifting each fresh solar panel onto the community library roof. We launch Phase Two right after the holiday! Our team set a bold target last January, and we are right on pace: by next June, we will have completed installations on twelve public schools and will have cut afternoon cooling costs by thirty percent. By the time summer heat peaks in July, those batteries will be storing clean midday energy automatically—and the whole district will have shifted to brighter, quieter power.\u201D',
      audio: '/audio/day35/kenzo.mp3',
    },
  ],

  helpfulWords: [
    { word: 'reef', meaning: 'an underwater ridge of rock or coral near the surface that shelters sea life' },
    { word: 'solar panel', meaning: 'a flat glass-faced panel that converts direct sunlight into clean electricity' },
    { word: 'blueprint', meaning: 'a detailed technical drawing or master plan showing how a structure is built' },
    { word: 'voyage', meaning: 'a planned journey by ship or research boat across open water' },
  ],

  trueFalse: [
    { statement: 'Tomorrow at seven o’clock, Talia’s dive team will be sailing out on a weeklong coastal voyage.', answer: true, why: '\u201CTomorrow at seven o’clock, my dive team will be sailing out on a weeklong coastal voyage, and by midday we will be filming young kelp beds along the rocky reef!\u201D' },
    { statement: 'Talia believes her institute will have solved every single ocean challenge by this time next year.', answer: false, why: '\u201CWe won’t have solved every ocean challenge yet, of course, yet by the end of this decade, we will have achieved a healthier coast...\u201D' },
    { statement: 'This time next Monday, Kenzo’s crew will be lifting fresh solar panels onto the community library roof.', answer: true, why: '\u201CThis time next Monday, my crew will be checking our revised blueprint and lifting each fresh solar panel onto the community library roof.\u201D' },
    { statement: 'Kenzo’s team plans to complete installations on only two schools by next June.', answer: false, why: '\u201C...by next June, we will have completed installations on twelve public schools and will have cut afternoon cooling costs by thirty percent.\u201D' },
    { statement: 'By the time summer heat peaks in July, the library batteries will be storing clean midday energy automatically.', answer: true, why: '\u201CBy the time summer heat peaks in July, those batteries will be storing clean midday energy automatically...\u201D' },
  ],

  choice: [
    {
      question: 'What two milestones will Talia’s institute have completed by this time next year?',
      options: [
        'Mapping forty miles of shoreline and training sixty student divers.',
        'Installing solar panels on twelve Monterey schools and revising a blueprint.',
        'Solving every ocean challenge and launching a Phoenix library grid.',
      ],
      answer: 0,
      why: '\u201CBy this time next year, our institute will have mapped forty miles of shoreline and will have trained sixty student divers.\u201D',
    },
    {
      question: 'According to Kenzo, what result will his team have achieved by next June?',
      options: [
        'They will have sailed forty miles on a marine research voyage.',
        'They will have completed twelve school installations and cut afternoon cooling costs by thirty percent.',
        'They will have postponed Phase Two until the end of the decade.',
      ],
      answer: 1,
      why: '\u201C...by next June, we will have completed installations on twelve public schools and will have cut afternoon cooling costs by thirty percent.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Future Continuous (will be + -ing) vs. Future Perfect (will have + V3)',
    subtitle: 'Use Future Continuous ("will be + -ing") for an action IN PROGRESS at a future moment, and Future Perfect ("will have + V3") for an action ALREADY FINISHED before a future deadline!',
    visual: {
      kind: 'future_cont_vs_perf',
      contTime: 'At 7 AM',
      contExample: 'At 7 AM tomorrow, we’ll be sailing out to sea.',
      perfTime: 'By next June',
      perfExample: 'By next June, we will have finished 12 schools.',
      watchOut: [
        { bad: 'At noon tomorrow, I will diving.', good: 'At noon tomorrow, I will be diving.' },
        { bad: 'By June, we will complete it.', good: 'By June, we will have completed it.' },
        { bad: 'By 2030, they will have launch it.', good: 'By 2030, they will have launched it.' },
        { bad: 'This time Friday, I’ll have flying.', good: 'This time Friday, I’ll be flying.' },
      ],
    },
    rules: {
      A: {
        title: 'Action IN PROGRESS at a Future Moment — Future Continuous (will / won’t be + -ing)',
        formula: 'At 7 AM / This time next week + subject + will be / won’t be + verb-ing',
        examples: [
          'Tomorrow at seven o’clock, my dive team will be sailing out on a coastal voyage.',
          'This time next Monday, my crew will be checking our revised blueprint.',
          'By July, those batteries will be storing clean midday energy automatically.',
        ],
        wrongHint: 'Rule A: for an action STILL HAPPENING right at a specific future moment ("at 7 AM tomorrow", "this time next week"), use "will be + -ing" (never drop "be"!).',
        noticeWrongHint: 'Look again: actions in progress at a specific future moment using "will be + -ing" follow Rule A.',
      },
      B: {
        title: 'Action COMPLETED BEFORE a Future Deadline — Future Perfect (will / won’t have + V3)',
        formula: 'By next June / By this time next year / By 2030 + subject + will have / won’t have + V3',
        examples: [
          'By this time next year, our institute will have mapped forty miles of shoreline.',
          'By next June, we will have completed installations on twelve public schools.',
          'We won’t have solved every ocean challenge yet, yet we will have achieved real progress.',
        ],
        wrongHint: 'Rule B: with deadline markers like "by next June", "by this time next year", or "by the end of the decade", use "will / won’t have + V3" (past participle!).',
        noticeWrongHint: 'Look again: milestones completed BEFORE a deadline ("by…") using "will / won’t have + V3" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Spot the two signal words: "AT / THIS TIME" vs. "BY"!',
        body: '"At 8 PM" / "This time next Monday" zooms INTO the middle of an action → "will be + -ing". "By 8 PM" / "By next June" / "By this time next year" looks BACK at a finished milestone → "will have + V3"!',
      },
      {
        lead: 'Remember BOTH helping verbs!',
        body: 'Future Continuous ALWAYS needs TWO helpers ("will be + -ing"), and Future Perfect ALWAYS needs TWO helpers ("will have + V3"). Never drop "be" or "have"!',
      },
    ],
    highlightButton: 'Highlight Future Continuous & Future Perfect in the text',
    highlightRegex:
      /\b((?:will|won[’']t) (?:be (?:sailing|filming|checking|storing)|have (?:mapped|trained|solved|achieved|completed|cut|shifted)))\b/g,
    noticePrompt: 'Is each sentence Rule A (Future Continuous — in progress at a future moment) or Rule B (Future Perfect — finished before a future deadline)?',
    notice: [
      { sentence: 'Tomorrow at seven o’clock, my dive team will be sailing out on a coastal voyage.', rule: 'A' },
      { sentence: 'By this time next year, our institute will have mapped forty miles of shoreline.', rule: 'B' },
      { sentence: 'This time next Monday, Kenzo’s crew will be checking our revised blueprint.', rule: 'A' },
      { sentence: 'By next June, we will have completed solar installations on twelve public schools.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Tomorrow at midday, Talia’s team will filming kelp along the reef.', 'Tomorrow at midday, Talia’s team will be filming kelp along the reef.'], answer: 1, rule: 'A' },
      { options: ['By this time next year, the institute will have trained sixty student divers.', 'By this time next year, the institute will be training sixty student divers already.'], answer: 0, rule: 'B' },
      { options: ['This time next Monday, Kenzo will be lifting solar panels onto the library roof.', 'This time next Monday, Kenzo will have lifted solar panels right in that moment.'], answer: 0, rule: 'A' },
      { options: ['By next June, the engineers will have complete twelve public schools.', 'By next June, the engineers will have completed twelve public schools.'], answer: 1, rule: 'B' },
      { options: ['By the end of the decade, clean microgrids will have transformed the district.', 'By the end of the decade, clean microgrids will be transform the district.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Future Continuous or Future Perfect form in each sentence',
    rewriteHint: 'Use "will be + -ing" for actions in progress at a future time, and "will / won’t have + V3" for actions completed by a deadline. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'At seven tomorrow morning, Talia will sailing out across the bay.', word: 'fix', answers: ['At seven tomorrow morning, Talia will be sailing out across the bay.'], rule: 'A' },
      { sentence: 'This time next Monday, our crew will be check the revised blueprint.', word: 'fix', answers: ['This time next Monday, our crew will be checking the revised blueprint.'], rule: 'A' },
      { sentence: 'In July, those rooftop batteries will storing clean midday power.', word: 'fix', answers: ['In July, those rooftop batteries will be storing clean midday power.'], rule: 'A' },
      { sentence: 'By next June, Kenzo’s team will have launch Phase Two completely.', word: 'fix', answers: ["By next June, Kenzo's team will have launched Phase Two completely."], rule: 'B' },
      { sentence: 'By this time next year, they will have map forty miles of coast.', word: 'fix', answers: ['By this time next year, they will have mapped forty miles of coast.'], rule: 'B' },
      { sentence: 'By Friday evening, we won’t have finish every reef test yet.', word: 'fix', answers: ["By Friday evening, we won't have finished every reef test yet.", 'By Friday evening, we will not have finished every reef test yet.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with Future Continuous or Future Perfect',
    verbFormHint: 'Spot the time marker! "At / This time…" → will be + -ing (Rule A). "By…" → will / won’t have + V3 (Rule B).',
    verbForm: [
      { before: 'At midday tomorrow, Talia and her divers', hint: 'film · in progress', after: 'young kelp beds near the rocky reef.', answers: ['will be filming', "'ll be filming"], rule: 'A' },
      { before: 'This time next week, Kenzo’s engineers', hint: 'install · in progress', after: 'fresh solar panels on the library roof.', answers: ['will be installing', "'ll be installing"], rule: 'A' },
      { before: 'By this time next year, the Monterey lab', hint: 'train · completed', after: 'sixty new student divers.', answers: ['will have trained', "'ll have trained"], rule: 'B' },
      { before: 'By next June, the Phoenix crew', hint: 'complete · completed', after: 'installations on twelve public schools.', answers: ['will have completed', "'ll have completed"], rule: 'B' },
      { before: 'By the end of the decade, clean grids', hint: 'transform · completed', after: 'how sunny cities manage peak heat.', answers: ['will have transformed', "'ll have transformed"], rule: 'B' },
      { before: 'Don’t call at eight tonight—I', hint: 'review · in progress', after: 'tomorrow’s voyage projection with the captain.', answers: ['will be reviewing', "'ll be reviewing"], rule: 'A' },
    ],
    questionsTitle: 'D · Answer the future timeline check-ins',
    questionsHint: 'Decide whether the event is IN PROGRESS at that moment (will be + -ing) or ALREADY COMPLETED before the deadline (will / won’t have + V3).',
    questionsWrongHint: 'Check the time marker: "At 8 PM / This time Friday" → will be + -ing; "By Friday / By 2030" → will / won’t have + V3.',
    questions: [
      { before: 'What will you be doing at 9 AM tomorrow? — We', hint: 'sail · in progress', after: 'out toward the northern reef.', answers: ['will be sailing', "'ll be sailing"], answerLine: 'We will be sailing out toward the northern reef.' },
      { before: 'Will Phase Two be ready by Friday? — Yes, by Friday afternoon we', hint: 'launch · completed', after: 'it across the whole block.', answers: ['will have launched', "'ll have launched"], answerLine: 'Yes, by Friday afternoon we will have launched it across the whole block.' },
      { before: 'Can we meet at noon Monday? — Sorry, at noon I', hint: 'check · in progress', after: 'the solar blueprint on the roof.', answers: ['will be checking', "'ll be checking"], answerLine: 'Sorry, at noon I will be checking the solar blueprint on the roof.' },
      { before: 'Will every ocean challenge be solved by next spring? — No, we', hint: 'not solve · completed', after: 'every challenge yet, yet our target will be closer.', answers: ["won't have solved", 'will not have solved'], answerLine: 'No, we won’t have solved every challenge yet.' },
      { before: 'How much progress do you expect by 2030? — By 2030, our lab', hint: 'achieve · completed', after: 'its ten-year restoration target.', answers: ['will have achieved', "'ll have achieved"], answerLine: 'By 2030, our lab will have achieved its ten-year restoration target.' },
    ],
    wordBank: ['horizon', 'expand', 'achieve', 'decade', 'projection', 'transform'],
    vocabGaps: [
      { before: 'With new ocean grants on the', after: ', Talia’s Monterey team feels energized.', answers: ['horizon'] },
      { before: 'Next spring the marine institute plans to', after: 'its coastal sensor zone.', answers: ['expand'] },
      { before: 'Steady teamwork helps dedicated crews', after: 'ambitious multi-year targets.', answers: ['achieve'] },
      { before: 'By the end of this', after: ', coastal kelp forests should be thriving again.', answers: ['decade'] },
      { before: 'According to our newest', after: ', afternoon cooling costs will drop by thirty percent.', answers: ['projection'] },
      { before: 'Clean rooftop microgrids will', after: 'how sunny desert districts store evening electricity.', answers: ['transform'] },
    ],
    order: [
      { words: ['will be sailing', 'at seven,', 'Tomorrow', 'my dive team', 'out to sea'], answer: ['Tomorrow', 'at seven,', 'my dive team', 'will be sailing', 'out to sea'], end: '.', rule: 'A' },
      { words: ['our crew', 'This time Monday,', 'the blueprint', 'will be checking'], answer: ['This time Monday,', 'our crew', 'will be checking', 'the blueprint'], end: '.', rule: 'A' },
      { words: ['forty miles', 'our lab', 'By next year,', 'will have mapped'], answer: ['By next year,', 'our lab', 'will have mapped', 'forty miles'], end: '.', rule: 'B' },
      { words: ['twelve schools', 'By next June,', 'will have completed', 'Kenzo’s team'], answer: ['By next June,', 'Kenzo’s team', 'will have completed', 'twelve schools'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Future Scenes & Next-Year Milestones',
    topicTitle: 'Future Scenes & Next-Year Milestones',
    goalSummary:
      'Share your upcoming plans and long-term milestones over 3–5 turns. Use at least 3 Day 35 forms — including BOTH Rule A (Future Continuous: will be + -ing at a specific future moment) AND Rule B (Future Perfect: will / won’t have + V3 by a future deadline) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today we are looking down the road with two sharp future tenses. First question: what will you be doing at this exact time next weekend—and what big milestone will you have achieved by this time next year?',
    openingAudio: '/audio/day35/coach_open.mp3',
    prompt: 'Describe your future schedule and next-year milestones with your AI coach using Future Continuous (will be + -ing) and Future Perfect (will have + V3).',
    intent: 'future_goal',
    placeholder: 'Type or speak your answer, e.g. This time next Saturday I’ll be hiking, and by next year I will have completed my target!',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (Future Continuous: will be + -ing) AND Rule B (Future Perfect: will / won’t have + V3).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Future Cont. & Perf.',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Future Continuous or Perfect form',
    ideas: [
      'At eight o’clock tomorrow morning, I will be reviewing my English notes before work.',
      'This time next month, our team will be launching Phase Two of our main target.',
      'By this time next year, I will have completed this course and will have achieved far stronger fluency!',
      'By the end of the decade, clean energy will have transformed cities across our horizon.',
    ],
    example:
      'A lot of exciting work is right on the horizon for me! This time next Saturday morning, I will be hiking a coastal trail with friends and practicing spoken English along the way. At work, tomorrow at ten I will be launching the next phase of a project that will help our small team expand into two new neighborhoods. Best of all, by this time next year, I will have completed every checkpoint in this course and will have achieved my target of holding natural, confident interviews—by the end of the decade, that steady skill will have transformed my whole career!',
  },
};
