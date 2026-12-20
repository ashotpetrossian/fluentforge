/**
 * Day 66 — "Explaining a Project Clearly" (American English, CEFR B1, about 39 minutes).
 * Week 10, Day 3 — Real-World B1 Scenario: Work & Study.
 * 100% original text (~255 running words), American spelling, international names only (Nadia Haddad, Liam Novak).
 */
import type { LessonDefinition } from './types';

export const DAY_66: LessonDefinition = {
  id: 'day-66',
  day: 66,
  title: 'Explaining a Project Clearly',
  cardSubtitle: 'Museum & apprentice showcases · Present Perfect Cont., Passive Voice, Make/Do & Deadlines (by / until)',
  grammarTopic: 'Work & Study Project Toolkit: Present Perfect Cont. & Passive + Make/Do & By vs. Until',
  vocabLead: 'Clear B1 words for building prototypes, calibrating gauges, apprentice showcases, and team handoffs. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'prototype', meaning: 'an early working model built to test how a new design performs', example: 'Our apprentices have been testing the solar car prototype all week.', audio: '/audio/day66/v0.mp3' },
    { word: 'apprentice', meaning: 'a learner gaining hands-on trade or technical skills alongside an experienced mentor', example: 'Each apprentice must finish a safety check before the showcase.', audio: '/audio/day66/v1.mp3' },
    { word: 'showcase', meaning: 'a public event where teams display finished work or live demonstrations', example: 'Every display placard has to be printed by Thursday for the spring showcase.', audio: '/audio/day66/v2.mp3' },
    { word: 'draft', meaning: 'an early written or drawn version that will be revised before final delivery', example: 'Nadia reviewed the first draft of the visitor guide yesterday afternoon.', audio: '/audio/day66/v3.mp3' },
    { word: 'assemble', meaning: 'to fit separate parts together carefully to build a finished piece', example: 'The wooden frame is being assembled on the main lab bench right now.', audio: '/audio/day66/v4.mp3' },
    { word: 'flowchart', meaning: 'a simple step-by-step chart showing how parts of a process connect', example: 'A clear wiring flowchart was posted right beside the testing station.', audio: '/audio/day66/v5.mp3' },
    { word: 'calibrate', meaning: 'to adjust an instrument or gauge so its measurements stay exact', example: 'We have been calibrating the pressure gauges since nine o’clock this morning.', audio: '/audio/day66/v6.mp3' },
    { word: 'handoff', meaning: 'the moment one team passes completed work cleanly to the next team', example: 'Good notes make the afternoon handoff to the evening crew effortless.', audio: '/audio/day66/v7.mp3' },
    { word: 'benchmark', meaning: 'a clear standard used to test whether a project is ready', example: 'The robot arm has met every speed benchmark set by our mentors.', audio: '/audio/day66/v8.mp3' },
    { word: 'troubleshoot', meaning: 'to find and solve the exact cause of a technical fault step by step', example: 'Liam helped the learners troubleshoot a loose battery wire calmly.', audio: '/audio/day66/v9.mp3' },
  ],

  match: ['prototype', 'apprentice', 'showcase', 'assemble', 'calibrate', 'troubleshoot'],
  matchMeaningOrder: ['calibrate', 'showcase', 'troubleshoot', 'prototype', 'assemble', 'apprentice'],

  text: [
    {
      heading: null,
      text: 'Explaining a project clearly at work or school takes four practical tools: showing ongoing effort, describing steps in the passive voice, picking make or do naturally, and stating deadlines accurately with by and until.',
      audio: '/audio/day66/intro.mp3',
    },
    {
      heading: 'Nadia Haddad, 28, science-museum educator, Pittsburgh',
      text: '\u201CFor the past two weeks, my team in Pittsburgh has been building an interactive wind-tunnel prototype for our family science showcase. Because visitors love seeing how airflow works, a simple flowchart is being painted beside the glass tube, and every wall placard has already been checked by our curator. Yesterday we did a full safety test on the lab bench and made two small adjustments to the fan switch. We have been calibrating the wind gauge since Tuesday so the display stays accurate. The final draft of our handout must be approved by Friday afternoon, and our lab stays open until seven each night for our team handoff.\u201D',
      audio: '/audio/day66/nadia.mp3',
    },
    {
      heading: 'Liam Novak, 34, robotics apprentice mentor, Columbus',
      text: '\u201CAt our Columbus workshop, every young apprentice learns how to explain technical progress clearly. This month, six learners have been assembling a sorting robot for our autumn showcase. Every motor is tested twice before it is mounted on the frame, and detailed notes are shared during each shift handoff. Earlier this week, two trainees did careful research on a noisy gauge so they could troubleshoot the glitch without guessing. They have already reached their main speed benchmark and made a clean wiring flowchart for the judges. Every final prototype has to be submitted by Monday morning, so everyone will keep refining code until Sunday evening.\u201D',
      audio: '/audio/day66/liam.mp3',
    },
  ],

  helpfulWords: [
    { word: 'lab bench', meaning: 'a heavy flat table in a lab or shop used for building and testing parts' },
    { word: 'gauge', meaning: 'a small measuring instrument or dial that reads wind, speed, or pressure' },
    { word: 'placard', meaning: 'a printed display sign giving short facts beside a museum model' },
    { word: 'curator', meaning: 'the museum specialist who plans and cares for collections and public displays' },
  ],

  trueFalse: [
    { statement: 'Nadia’s Pittsburgh team has been building a wind-tunnel prototype for the past two weeks.', answer: true, why: '\u201CFor the past two weeks, my team in Pittsburgh has been building an interactive wind-tunnel prototype for our family science showcase.\u201D' },
    { statement: 'The museum curator has not checked the wall placards yet.', answer: false, why: '\u201C...every wall placard has already been checked by our curator.\u201D' },
    { statement: 'Nadia’s lab stays open until seven each night for the team handoff.', answer: true, why: '\u201C...our lab stays open until seven each night for our team handoff.\u201D' },
    { statement: 'Liam’s apprentices in Columbus guessed at the gauge glitch without doing research.', answer: false, why: '\u201CEarlier this week, two trainees did careful research on a noisy gauge so they could troubleshoot the glitch without guessing.\u201D' },
    { statement: 'Every final robot prototype in Columbus must be submitted by Monday morning.', answer: true, why: '\u201CEvery final prototype has to be submitted by Monday morning, so everyone will keep refining code until Sunday evening.\u201D' },
  ],

  choice: [
    {
      question: 'Why has Nadia’s team been calibrating the wind gauge since Tuesday?',
      options: [
        'So the display measurements stay accurate for museum visitors.',
        'Because the curator asked them to remove the glass tube.',
        'So the lab bench can close before noon.',
      ],
      answer: 0,
      why: '\u201CWe have been calibrating the wind gauge since Tuesday so the display stays accurate.\u201D',
    },
    {
      question: 'What happens to every motor in Liam’s Columbus workshop before it is mounted on the frame?',
      options: [
        'It is painted bright blue for the showcase.',
        'It is tested twice.',
        'It is mailed to Pittsburgh for a curator review.',
      ],
      answer: 1,
      why: '\u201CEvery motor is tested twice before it is mounted on the frame...\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Explaining a Project Clearly — Progress, Passive, Make/Do & Deadlines',
    subtitle: 'Report work like a pro: pair Present Perfect Continuous with Passive updates (Rule A), and nail make/do collocations plus by vs. until deadlines (Rule B).',
    visual: {
      kind: 'work_study_toolkit',
      cards: [
        { step: 'Ongoing Work (Pres. Perf. Cont.)', grammar: 'have / has been + V-ing', example: 'We have been calibrating gauges since Tuesday.', tone: 'blue' },
        { step: 'Process Steps (Passive Voice)', grammar: 'be + V3 (is tested / has been checked)', example: 'Every placard has been checked by our curator.', tone: 'green' },
        { step: 'Make / Do & By vs. Until', grammar: 'make changes · do research · by vs. until', example: 'Submit it by Monday; lab stays open until 7.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'We calibrate gauges since May.', good: 'We’ve been calibrating since May.' },
        { bad: 'The chart is painting now.', good: 'The chart is being painted now.' },
        { bad: 'They made careful research.', good: 'They did careful research.' },
        { bad: 'Submit the draft until Friday.', good: 'Submit the draft by Friday.' },
      ],
    },
    rules: {
      A: {
        title: 'Project Progress & Process — Present Perfect Continuous + Passive Voice',
        formula: 'have/has been + V-ing (ongoing duration)  ·  is/are (being) + V3 / has/have been + V3 / modal + be + V3',
        examples: [
          'For two weeks, our team has been building a wind-tunnel prototype.',
          'A simple flowchart is being painted beside the glass tube right now.',
          'Every final prototype has to be submitted by Monday morning.',
        ],
        wrongHint: 'Rule A: use "have/has been + -ing" for ongoing project work with "for/since", and always include "be + V3" ("is tested", "is being painted", "has been checked") for passive steps.',
        noticeWrongHint: 'Look again: sentences showing ongoing work duration ("has been building") or passive steps ("is tested", "has been checked") belong to Rule A.',
      },
      B: {
        title: 'Work Collocations (Make vs. Do) & Exact Deadlines (By vs. Until)',
        formula: 'make (create: changes, a flowchart, progress) vs. do (tasks: research, a test)  ·  by (deadline) vs. until (continuous up to)',
        examples: [
          'Yesterday we did a full safety test and made two small adjustments.',
          'The final draft must be approved by Friday afternoon. (deadline = at or before)',
          'Our workshop stays open until seven each night. (continues without stopping up to 7)',
        ],
        wrongHint: 'Rule B: use "do" for tests, work, and research, "make" for creating changes/plans/diagrams; use "by" for a deadline and "until" for an action continuing up to a time.',
        noticeWrongHint: 'Look again: sentences choosing "make vs. do" or setting schedules with "by vs. until" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Keep "by" and "until" completely separate:',
        body: '"By Monday" marks a finish-before deadline ("Submit the draft by Monday"). "Until Sunday" describes an activity continuing nonstop up to that point ("We will refine code until Sunday").',
      },
      {
        lead: 'Quick rule of thumb for "make" vs. "do" in projects:',
        body: 'We "do" work, research, a test, a check, and repairs; we "make" a draft, a flowchart, adjustments, a decision, and real progress.',
      },
      {
        lead: 'Use Passive Voice when the step matters more than the worker:',
        body: 'In technical briefings, "Every motor is tested twice" and "The placard has been approved" sound crisp and objective because the focus stays on the prototype.',
      },
    ],
    highlightButton: 'Highlight progress verbs, passives, make/do & by/until in the text',
    highlightRegex:
      /\b(has been building|is being painted|has already been checked|did a full safety test|made two small adjustments|have been calibrating|must be approved|by Friday afternoon|until seven|have been assembling|is tested twice|is mounted|are shared|did careful research|made a clean wiring flowchart|has to be submitted|by Monday morning|until Sunday evening)\b/g,
    noticePrompt: 'Which project-briefing tool does each sentence highlight — Rule A (Progress / Passive) or Rule B (Make/Do & By/Until)?',
    notice: [
      { sentence: 'We have been calibrating the wind gauge since Tuesday.', rule: 'A' },
      { sentence: 'The final draft of our handout must be approved by Friday afternoon.', rule: 'B' },
      { sentence: 'Every motor is tested twice before it is mounted on the frame.', rule: 'A' },
      { sentence: 'Two trainees did careful research and made a clean wiring flowchart.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Our apprentices are assembling this robot since last month.', 'Our apprentices have been assembling this robot since last month.'], answer: 1, rule: 'A' },
      { options: ['A clear flowchart is being painted beside the wind tunnel right now.', 'A clear flowchart is painting beside the wind tunnel right now.'], answer: 0, rule: 'A' },
      { options: ['Please finish the safety draft until Friday at five.', 'Please finish the safety draft by Friday at five.'], answer: 1, rule: 'B' },
      { options: ['Before changing the switch, the team did a careful test and made two small edits.', 'Before changing the switch, the team made a careful test and did two small edits.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the work-project grammar mistake in each line',
    rewriteHint: 'Use Present Perfect Continuous with "for/since", "be + V3" for passive steps, right "make/do" collocations, and "by" vs. "until". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Nadia calibrates the wind gauge since nine o’clock this morning.', word: 'fix', answers: ['Nadia has been calibrating the wind gauge since nine o’clock this morning.', "Nadia has been calibrating the wind gauge since nine o'clock this morning."], rule: 'A' },
      { sentence: 'Every museum placard has already checked by the curator.', word: 'fix', answers: ['Every museum placard has already been checked by the curator.'], rule: 'A' },
      { sentence: 'The robot frame must assemble before the judges arrive.', word: 'fix', answers: ['The robot frame must be assembled before the judges arrive.'], rule: 'A' },
      { sentence: 'Earlier today, the trainees made careful research on the noisy gauge.', word: 'fix', answers: ['Earlier today, the trainees did careful research on the noisy gauge.'], rule: 'B' },
      { sentence: 'All final prototypes must be handed in until Monday morning.', word: 'fix', answers: ['All final prototypes must be handed in by Monday morning.'], rule: 'B' },
      { sentence: 'The workshop stays open by seven o’clock every evening for handoffs.', word: 'fix', answers: ['The workshop stays open until seven o’clock every evening for handoffs.', "The workshop stays open until seven o'clock every evening for handoffs."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each project update with the right form',
    verbFormHint: 'Use Present Perfect Continuous, Passive Voice, make/do, or by/until.',
    verbForm: [
      { before: 'For two weeks, the Pittsburgh team', hint: 'build · ongoing', after: 'a wind-tunnel prototype.', answers: ['has been building', 'have been building'], rule: 'A' },
      { before: 'Every wiring flowchart', hint: 'check · present passive', after: 'by a senior mentor before printing.', answers: ['is checked'], rule: 'A' },
      { before: 'Right now, two new gauges', hint: 'install · passive now', after: 'on the lab bench.', answers: ['are being installed'], rule: 'A' },
      { before: 'Before the showcase, the apprentices', hint: 'make / do · past', after: 'a full safety check on the fan.', answers: ['did'], rule: 'B' },
      { before: 'Please email the final handout draft', hint: 'deadline · by/until', after: 'Thursday at four so we can print it.', answers: ['by'], rule: 'B' },
      { before: 'Liam’s students will stay in the lab', hint: 'continues up to · by/until', after: 'six o’clock to finish their handoff notes.', answers: ['until'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the project stand-up questions and answers',
    questionsHint: 'Supply the natural progress verb, passive form, make/do verb, or deadline preposition.',
    questionsWrongHint: 'Check Rule A ("have/has been + -ing" / "has been + V3") and Rule B ("do research / make changes" / "by" deadline vs. "until" continuation).',
    questions: [
      { before: 'How long have you worked on this robot? — We', hint: 'assemble · since May', after: 'it since May.', answers: ['have been assembling', "'ve been assembling"], answerLine: 'We’ve been assembling it since May.' },
      { before: 'Are the placards ready? — Yes, every placard', hint: 'approve · perfect passive', after: 'by the curator.', answers: ['has been approved'], answerLine: 'Yes, every placard has been approved by the curator.' },
      { before: 'How did you troubleshoot the glitch? — We', hint: 'do / research · past', after: 'and tested the loose wire.', answers: ['did research', 'did careful research'], answerLine: 'We did careful research and tested the loose wire.' },
      { before: 'When is the deadline? — Every prototype must be ready', hint: 'by / until + Friday', after: ', and the shop stays open until eight.', answers: ['by Friday'], answerLine: 'Every prototype must be ready by Friday, and the shop stays open until eight.' },
    ],
    wordBank: ['prototype', 'apprentice', 'showcase', 'assemble', 'calibrate', 'troubleshoot'],
    vocabGaps: [
      { before: 'Testing an early', after: 'helps engineers catch design flaws before final production.', answers: ['prototype'] },
      { before: 'Each robotics', after: 'works side by side with a mentor on the shop floor.', answers: ['apprentice'] },
      { before: 'Families and local judges are invited to Friday’s science', after: '.', answers: ['showcase'] },
      { before: 'It took three learners all morning to', after: 'the wooden frame cleanly.', answers: ['assemble'] },
      { before: 'Remember to', after: 'the wind gauge so every reading stays exact.', answers: ['calibrate'] },
      { before: 'Clear flowcharts help new technicians', after: 'a loose connection calmly.', answers: ['troubleshoot'] },
    ],
    order: [
      { words: ['since Tuesday', 'the wind gauge', 'We have been', 'calibrating'], answer: ['We have been', 'calibrating', 'the wind gauge', 'since Tuesday'], end: '.', rule: 'A' },
      { words: ['checked', 'has been', 'by the curator', 'Every placard'], answer: ['Every placard', 'has been', 'checked', 'by the curator'], end: '.', rule: 'A' },
      { words: ['did research', 'two small changes', 'and made', 'The team'], answer: ['The team', 'did research', 'and made', 'two small changes'], end: '.', rule: 'B' },
      { words: ['must be', 'by Friday', 'The final draft', 'submitted'], answer: ['The final draft', 'must be', 'submitted', 'by Friday'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Briefing: Giving a Clear Project Update',
    topicTitle: 'Giving a Clear Project Update',
    goalSummary:
      'Give a clear 3–5 turn update about a real or imagined work, study, or workshop project. Use at least 3 Day 66 forms — including BOTH Rule A (Present Perfect Continuous / Passive Voice) AND Rule B (make vs. do / by vs. until) — plus 2 lesson words.',
    openingMessage:
      'Good morning! Imagine we are at your weekly project check-in. Tell me what you have been working on lately, what steps have already been completed, and what needs to be finished by your next deadline.',
    openingAudio: '/audio/day66/coach_open.mp3',
    prompt: 'Present a clear project status update mixing ongoing duration & passive steps (Rule A) with make/do & by/until (Rule B).',
    intent: 'process',
    placeholder: 'Type or speak your update, e.g. We have been building a new prototype since last week, and the flowchart has already been checked...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (Pres. Perf. Cont. / Passive) AND Rule B (make/do & by/until).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Project update toolkit',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'project-briefing form',
    ideas: [
      'For the past two weeks, my team has been testing a new prototype and calibrating the gauges on the lab bench.',
      'The first draft of our flowchart has already been approved by our mentor after we did a thorough safety check.',
      'We made two small adjustments yesterday, and the final handoff must be completed by Friday afternoon.',
    ],
    example:
      'Since Monday, our team has been assembling a solar prototype for Friday’s apprentice showcase. Yesterday we did a careful safety test and made two small edits to the wiring flowchart, which has already been checked by our mentor. Every gauge must be calibrated by Thursday afternoon, so we will stay in the lab until six tonight for our team handoff.',
  },
};
