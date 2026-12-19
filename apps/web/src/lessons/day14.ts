/**
 * Day 14 — "What Might Happen Next" (American English, A2+ → B1, about 38 minutes).
 * Week 2, Day 7. 100% original text (~235 running words, A2 Key / B1 Preliminary length),
 * American spelling ("gray", "traveling", "check-in"), international names only (Nora Sato,
 * Daniel Okafor), zero vocabulary or grammar overlap with Days 1–13, and 100.0% CEFR-J
 * A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY14: LessonDefinition = {
  id: 'day-14',
  day: 14,
  title: 'What Might Happen Next',
  cardSubtitle: 'Everyday clues & guesses · Modals of Possibility & Deduction (might / may / could vs. must be / can’t be)',
  grammarTopic: 'Modals of Possibility & Deduction: might / may / could vs. must be / can’t be',
  vocabLead: 'Everyday words for noticing clues, reading delays, making logical guesses, and confirming what is really happening. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'clue', meaning: 'a sign, detail, or fact that helps you figure out what is true', example: 'Daniel looked closely beside the bench for a clue about the visitor.', audio: '/audio/day14/v0.mp3' },
    { word: 'uncertain', meaning: 'not completely sure about what is true or what will happen next', example: 'Small clues help us make sense of things even when the answer is uncertain.', audio: '/audio/day14/v1.mp3' },
    { word: 'delay', meaning: 'a wait or pause when something happens later than planned', example: 'Because the fog is so heavy across the water, there must be a weather delay.', audio: '/audio/day14/v2.mp3' },
    { word: 'notice', meaning: 'to see, hear, or pay attention to a detail around you', example: 'Nora arrived at the ferry dock and noticed a long line of cars waiting.', audio: '/audio/day14/v3.mp3' },
    { word: 'empty', meaning: 'having no people or objects inside', example: 'The boarding gate is still locked and the upper deck looks completely empty.', audio: '/audio/day14/v4.mp3' },
    { word: 'locked', meaning: 'closed with a key or latch so it cannot be opened', example: 'The boat can’t be boarding yet because the main gate is still locked.', audio: '/audio/day14/v5.mp3' },
    { word: 'probably', meaning: 'very likely to be true or likely to happen', example: 'My team will probably move our first check-in online this morning.', audio: '/audio/day14/v6.mp3' },
    { word: 'guess', meaning: 'to give an idea or answer when you do not know for sure', example: 'There was no announcement yet, so Nora had to guess what was happening.', audio: '/audio/day14/v7.mp3' },
    { word: 'explain', meaning: 'to make something clear by giving helpful reasons or details', example: 'A calm note at the front desk can explain where visitors should look.', audio: '/audio/day14/v8.mp3' },
    { word: 'confirm', meaning: 'to check and make sure that a fact, time, or plan is definitely true', example: 'Ten minutes later, a smiling student came back to confirm the scarf was hers.', audio: '/audio/day14/v9.mp3' },
  ],

  match: ['clue', 'uncertain', 'delay', 'empty', 'locked', 'confirm'],
  matchMeaningOrder: ['empty', 'clue', 'confirm', 'locked', 'delay', 'uncertain'],

  text: [
    {
      heading: null,
      text: 'Every day, small clues help us figure out what is happening—even when the answer is still uncertain. We asked two people how they read everyday signs when plans suddenly pause.',
      audio: '/audio/day14/intro.mp3',
    },
    {
      heading: 'Nora Sato, 29, ferry commuter, Seattle',
      text: '\u201CThis morning I arrived at the Seattle ferry dock and noticed a long line of cars waiting silently in thick gray fog. There wasn\u2019t an announcement yet, so I had to guess what was happening. Because the fog is so heavy across the water, there must be a weather delay. The early boat can\u2019t be at the dock yet, because the boarding gate is still locked and the upper deck looks completely empty. My train connection might leave without me, or the crew could open a second boat in ten minutes. I may not reach my desk before nine, so I texted my team early. They\u2019ll probably move our first check-in online once the captain confirms the new schedule.\u201D',
      audio: '/audio/day14/nora.mp3',
    },
    {
      heading: 'Daniel Okafor, 35, museum coordinator, Boston',
      text: '\u201CLast Friday afternoon, I walked into our main gallery and saw an umbrella and a red scarf beside a seat\u2014even though the room was empty. I looked closely for a clue. The scarf was still slightly warm, so the visitor must be somewhere nearby in the building. They can\u2019t be far away yet! I thought they might be downstairs in the gift shop, or they could return before closing time. When someone loses something and feels uncertain, a calm note at the front desk can explain where to look. Ten minutes later, a smiling student came back to confirm it was hers\u2014she had just stepped outside to take a quick phone call.\u201D',
      audio: '/audio/day14/daniel.mp3',
    },
  ],

  helpfulWords: [
    { word: 'ferry', meaning: 'a boat that carries passengers and cars across water on a regular route' },
    { word: 'dock', meaning: 'the platform by the water where boats stop for passengers to get on or off' },
    { word: 'gallery', meaning: 'a large room or hall where art or exhibits are shown to visitors' },
    { word: 'fog', meaning: 'a thick low cloud near the water or ground that makes it hard to see far' },
  ],

  trueFalse: [
    { statement: 'When Nora arrived at the Seattle ferry dock, thick gray fog covered the water.', answer: true, why: '\u201CThis morning I arrived at the Seattle ferry dock and noticed a long line of cars waiting silently in thick gray fog.\u201D' },
    { statement: 'Nora was sure the early boat was already boarding because the gate was wide open.', answer: false, why: '\u201CThe early boat can\u2019t be at the dock yet, because the boarding gate is still locked and the upper deck looks completely empty.\u201D' },
    { statement: 'Nora texted her team early because she may not reach her desk before nine.', answer: true, why: '\u201CI may not reach my desk before nine, so I texted my team early.\u201D' },
    { statement: 'Daniel thought the visitor was already miles away because the scarf felt freezing cold.', answer: false, why: '\u201CThe scarf was still slightly warm, so the visitor must be somewhere nearby in the building. They can\u2019t be far away yet!\u201D' },
    { statement: 'Ten minutes later, a student came back to confirm that the umbrella and scarf were hers.', answer: true, why: '\u201CTen minutes later, a smiling student came back to confirm it was hers\u2014she had just stepped outside to take a quick phone call.\u201D' },
  ],

  choice: [
    {
      question: 'Why did Nora conclude that there must be a weather delay?',
      options: [
        'Because the captain had already sent an email canceling every ferry for the week.',
        'Because the fog was heavy across the water, cars were waiting silently, and the boarding gate was still locked.',
        'Because her train connection had broken down near her office.',
      ],
      answer: 1,
      why: '\u201CBecause the fog is so heavy across the water, there must be a weather delay. The early boat can\u2019t be at the dock yet, because the boarding gate is still locked...\u201D',
    },
    {
      question: 'Where did Daniel think the museum visitor might be?',
      options: [
        'Downstairs in the gift shop, or returning to the gallery before closing time.',
        'Waiting on a ferry in Seattle.',
        'Already on a flight home to another city.',
      ],
      answer: 0,
      why: '\u201CI thought they might be downstairs in the gift shop, or they could return before closing time.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Modals of Possibility & Deduction (might / may / could vs. must be / can’t be)',
    subtitle: 'Show how sure you feel from the clues around you: use might / may / could for uncertain possibilities (~50% sure), and must / can’t for strong logical conclusions (95% sure).',
    visual: {
      kind: 'possibility_deduction',
      levels: [
        {
          pct: '0% Impossible',
          tag: 'Rule B · Strong No',
          forms: 'can’t + base verb',
          example: 'They can’t be far away yet!',
          note: 'NEVER "mustn’t be" for logic',
          tone: 'red',
        },
        {
          pct: '~50% Possible',
          tag: 'Rule A · Uncertain',
          forms: 'might / may / could + base',
          example: 'My train might leave early.',
          note: 'Negative: might not / may not',
          tone: 'blue',
        },
        {
          pct: '95% Almost Sure',
          tag: 'Rule B · Strong Yes',
          forms: 'must + base verb',
          example: 'There must be a fog delay.',
          note: 'Backed by a clear clue',
          tone: 'green',
        },
      ],
      watchOut: [
        { bad: 'The boat mustn’t be here yet', good: 'The boat can’t be here yet' },
        { bad: 'My train might to leave early', good: 'My train might leave early' },
        { bad: 'The crew could opens a boat', good: 'The crew could open a boat' },
        { bad: 'She must being downstairs', good: 'She must be downstairs' },
      ],
    },
    rules: {
      A: {
        title: 'Uncertain Possibility (~50% sure) — might / may / could + base verb',
        formula: 'subject + might / may / could + base verb  |  Negative: might not / may not + base verb (NO "to"!)',
        examples: [
          'My train connection might leave without me, or the crew could open a second boat.',
          'I may not reach my desk before nine because of the fog.',
          'They might be downstairs in the gift shop, or they could return soon.',
        ],
        wrongHint: 'Rule A: use "might / may / could" (or "might not / may not") + bare base verb—never add "to" or "-s".',
        noticeWrongHint: 'Look again: "might / may / could / may not" expresses an uncertain possibility (~50% sure, Rule A).',
      },
      B: {
        title: 'Strong Logical Deduction (95% sure) — must + base vs. can’t + base',
        formula: 'Almost sure YES: must + base verb  |  Almost sure NO: can’t + base verb (NOT "mustn’t be"!)',
        examples: [
          'The fog is so heavy across the water, so there must be a weather delay.',
          'The scarf is still warm, so the visitor must be somewhere nearby.',
          'The boarding gate is still locked, so the boat can’t be boarding yet. (NEVER "mustn’t be"!)',
        ],
        wrongHint: 'Rule B: use "must + base verb" when clues prove something is almost certainly true, and "can’t + base verb" (never "mustn’t") when clues prove it is impossible.',
        noticeWrongHint: 'Look again: "must be" (almost sure yes) and "can’t be" (almost sure impossible) are strong logical deductions (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Opposite of "must be" is "can’t be" (NOT "mustn’t be"):',
        body: 'Remember Day 6: "mustn’t" is for strict rules ("You mustn’t touch the painting"). For logic and clues, the opposite of "It must be open" is always "It can’t be open".',
      },
      {
        lead: 'Bare verb after every modal:',
        body: 'Never add "to", "-s", or "-ing" directly after might, may, could, must, or can’t ("could return", NOT "could to return" or "could returns").',
      },
    ],
    highlightButton: 'Highlight possibility & deduction modals in the text',
    highlightRegex:
      /\b(must be a weather delay|can[’']t be at the dock yet|might leave without me|could open a second boat|may not reach my desk|must be somewhere nearby|can[’']t be far away yet|might be downstairs|could return before closing time)\b/g,
    noticePrompt: 'Does each sentence show Rule A (uncertain possibility: might / may / could) or Rule B (strong logical deduction: must be / can’t be)?',
    notice: [
      { sentence: 'My train connection might leave without me if the fog stays thick.', rule: 'A' },
      { sentence: 'The boarding gate is locked, so the early boat can’t be at the dock yet.', rule: 'B' },
      { sentence: 'The red scarf is still warm, so the visitor must be somewhere nearby.', rule: 'B' },
      { sentence: 'The crew could open a second ferry in ten minutes.', rule: 'A' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['The gate is locked, so the boat mustn’t be boarding yet.', 'The gate is locked, so the boat can’t be boarding yet.'], answer: 1, rule: 'B' },
      { options: ['My train connection might leave without me this morning.', 'My train connection might to leave without me this morning.'], answer: 0, rule: 'A' },
      { options: ['The scarf is still warm, so the visitor must be nearby.', 'The scarf is still warm, so the visitor must being nearby.'], answer: 0, rule: 'B' },
      { options: ['I may not to reach my desk before nine o’clock.', 'I may not reach my desk before nine o’clock.'], answer: 1, rule: 'A' },
      { options: ['The museum visitor could return before closing time.', 'The museum visitor could returns before closing time.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the possibility or deduction modal mistake in each sentence',
    rewriteHint: 'Use "can’t be" (not "mustn’t be") for logical impossibility, and always follow might / may / could / must / can’t with a bare base verb. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'The boarding gate is locked, so the early ferry mustn’t be here yet.', word: 'fix', answers: ["The boarding gate is locked, so the early ferry can't be here yet.", 'The boarding gate is locked, so the early ferry cannot be here yet.'], rule: 'B' },
      { sentence: 'My train connection might to leave without me in this fog.', word: 'fix', answers: ['My train connection might leave without me in this fog.'], rule: 'A' },
      { sentence: 'The crew could opens a second boat in ten minutes.', word: 'fix', answers: ['The crew could open a second boat in ten minutes.'], rule: 'A' },
      { sentence: 'I may not to reach my desk before nine today.', word: 'fix', answers: ['I may not reach my desk before nine today.'], rule: 'A' },
      { sentence: 'The scarf is still warm, so the student must being nearby.', word: 'fix', answers: ['The scarf is still warm, so the student must be nearby.'], rule: 'B' },
      { sentence: 'They can’t to be far away from the main gallery yet.', word: 'fix', answers: ["They can't be far away from the main gallery yet.", 'They cannot be far away from the main gallery yet.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with must be, can’t be, might, may not, or could',
    verbFormHint: 'Use "must be" (95% sure yes), "can’t be" (0% impossible), or "might / may not / could + base verb" (~50% possible).',
    verbForm: [
      { before: 'The fog is thick and cars are stopped, so there', hint: '95% sure · be', after: 'a weather delay.', answers: ['must be'], rule: 'B' },
      { before: 'The boarding gate is still locked, so the boat', hint: '0% impossible · be', after: 'at the dock yet.', answers: ["can't be", 'cannot be'], rule: 'B' },
      { before: 'If the delay lasts twenty minutes, Nora’s train', hint: '~50% · might + leave', after: 'without her.', answers: ['might leave'], rule: 'A' },
      { before: 'She texted her team because she', hint: '~50% negative · may + reach', after: 'her desk before nine.', answers: ['may not reach'], rule: 'A' },
      { before: 'The red scarf is still warm, so the visitor', hint: '95% sure · be', after: 'somewhere nearby in the museum.', answers: ['must be'], rule: 'B' },
      { before: 'Daniel left a note at the front desk because the student', hint: '~50% · could + return', after: 'before closing time.', answers: ['could return'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the questions and guesses about everyday clues',
    questionsHint: 'Use "might" / "could" for open possibilities, and "must be" / "can’t be" when a clear clue makes you almost certain.',
    questionsWrongHint: 'Remember: "might / could + base verb" for ~50% possibilities, "must be" for strong yes, and "can’t be" for strong impossible.',
    questions: [
      { before: 'Where', hint: 'might / could', after: 'the museum visitor be right now?', answers: ['might', 'could'], answerLine: 'They might be downstairs in the gift shop.' },
      { before: 'Why', hint: 'might / could', after: 'there be a long line of cars at the dock?', answers: ['might', 'could'], answerLine: 'There must be a fog delay on the water.' },
      { before: 'The upper deck is completely empty, so the ferry', hint: '0% impossible · be', after: 'ready to leave yet, right?', answers: ["can't be", 'cannot be'], answerLine: 'Right—the gate is still locked too.' },
      { before: 'The scarf is still warm—the owner', hint: '95% sure · be', after: 'very close by, don’t you think?', answers: ['must be'], answerLine: 'Yes, they came back just ten minutes later.' },
      { before: 'What', hint: 'might / could', after: 'Nora’s team do if she arrives after nine?', answers: ['might', 'could'], answerLine: 'They’ll probably move the first check-in online.' },
    ],
    wordBank: ['clue', 'uncertain', 'delay', 'empty', 'locked', 'confirm'],
    vocabGaps: [
      { before: 'The warm red scarf was an important', after: 'that the visitor was still nearby.', answers: ['clue'] },
      { before: 'When plans pause and the schedule feels', after: ', checking real signs helps.', answers: ['uncertain'] },
      { before: 'Thick gray fog across the water caused a thirty-minute ferry', after: '.', answers: ['delay'] },
      { before: 'Daniel walked into the main gallery and saw that the room was completely', after: '.', answers: ['empty'] },
      { before: 'Passengers could not board yet because the front gate was still', after: '.', answers: ['locked'] },
      { before: 'The smiling student came back to', after: 'that the umbrella and scarf were hers.', answers: ['confirm'] },
    ],
    order: [
      { words: ['must be', 'There', 'a weather delay', 'in this fog'], answer: ['There', 'must be', 'a weather delay', 'in this fog'], end: '.', rule: 'B' },
      { words: ['can’t be', 'The early boat', 'at the dock', 'yet'], answer: ['The early boat', 'can’t be', 'at the dock', 'yet'], end: '.', rule: 'B' },
      { words: ['might', 'My train', 'without me', 'leave'], answer: ['My train', 'might', 'leave', 'without me'], end: '.', rule: 'A' },
      { words: ['could', 'The visitor', 'before closing time', 'return'], answer: ['The visitor', 'could', 'return', 'before closing time'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Reading Everyday Clues & Guessing What Might Happen',
    topicTitle: 'Reading Everyday Clues & Guessing What Might Happen',
    goalSummary:
      'Chat for 3–5 short turns about a time a schedule paused, a shop was unexpectedly closed, or you noticed an everyday clue and had to guess what was happening. Use at least 3 Modals of Possibility & Deduction — including BOTH Rule A (might / may / could) AND Rule B (must be / can’t be) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about reading everyday clues when plans are uncertain. First question: imagine you arrive at your favorite café at noon, the lights are off, and the door is locked—what might be happening, and what must or can’t be true?',
    openingAudio: '/audio/day14/coach_open.mp3',
    prompt: 'Chat with your AI coach about everyday clues and uncertain situations using might, may, could, must be, and can’t be.',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. The café can’t be open yet, so there must be a delay or the owner might be on a short break…',
    grammarRequirement: 'Use at least 3 possibility/deduction modals — including BOTH Rule A (might / may / could) AND Rule B (must be / can’t be).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Modals (might/could & must/can’t)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'possibility/deduction modal',
    ideas: [
      'The room is completely empty and locked, so they can’t be open right now—there must be a power issue.',
      'The owner might be repairing something inside, or they could open an hour later than usual.',
      'When I notice a sudden train delay, I guess we may not arrive on time and text my team to confirm.',
      'If a friend leaves a warm jacket behind, they must be nearby and could probably return in five minutes.',
    ],
    example:
      'If my favorite café is dark and the front door is locked at noon, it can’t be open for lunch yet. There must be an unexpected delay or a quick repair inside! The owner might be picking up fresh supplies, or they could open after one o’clock. I would check the window for a note to explain the clue, and if the schedule is still uncertain, I’ll probably grab coffee down the block and confirm their hours later.',
  },
};
