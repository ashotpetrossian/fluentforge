/**
 * Day 65 — "When Travel Plans Change" (American English, CEFR B1, about 38 minutes).
 * Week 10, Day 2 — Real-World B1 Scenario: Travel & Unexpected Changes.
 * 100% original text (~255 running words), American spelling, international names only (Sofia Delgado, Benji Sato).
 */
import type { LessonDefinition } from './types';

export const DAY_65: LessonDefinition = {
  id: 'day-65',
  day: 65,
  title: 'When Travel Plans Change',
  cardSubtitle: 'Ferry & rail detours · Polite Requests, Indirect Questions, Conditionals & Transit Modals',
  grammarTopic: 'Travel Problem-Solving Toolkit: Polite Requests & Indirect Questions + Conditionals & Modals',
  vocabLead: 'Practical B1 words for island ferries, rail transfers, service disruptions, vouchers, and helpful crews. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'reroute', meaning: 'to send a train, bus, or ferry along a different path because of a delay', example: 'If harbor fog thickens, the ferry crew will reroute us to the north pier.', audio: '/audio/day65/v0.mp3' },
    { word: 'voucher', meaning: 'an official printed or digital credit you can trade for a meal, room, or ticket', example: 'The rail desk handed stranded riders a meal voucher right away.', audio: '/audio/day65/v1.mp3' },
    { word: 'pier', meaning: 'a sturdy wooden or concrete walkway extending over water where boats dock', example: 'Could you tell me whether the island minibus leaves from the west pier?', audio: '/audio/day65/v2.mp3' },
    { word: 'minibus', meaning: 'a small bus carrying around twelve to twenty passengers between transit stops', example: 'A free express minibus connects the harbor terminal to the downtown station.', audio: '/audio/day65/v3.mp3' },
    { word: 'standby', meaning: 'a waiting list for travelers hoping to claim an open seat on the next trip', example: 'Would you mind putting my name on standby for the four o’clock train?', audio: '/audio/day65/v4.mp3' },
    { word: 'transfer', meaning: 'a switch from one train, boat, or bus to another to complete a journey', example: 'Unless the bridge reopens soon, we’ll miss our coastal rail transfer.', audio: '/audio/day65/v5.mp3' },
    { word: 'fare', meaning: 'the price paid for a train, bus, or ferry ride', example: 'You don’t have to pay an extra fare when the line cancels your train.', audio: '/audio/day65/v6.mp3' },
    { word: 'crew', meaning: 'the trained staff working together to operate a ferry, train, or plane safely', example: 'The ferry crew lowered the gangway and guided everyone calmly indoors.', audio: '/audio/day65/v7.mp3' },
    { word: 'stranded', meaning: 'stuck in a place without an immediate way to continue your trip', example: 'No rider should feel stranded when clear updates are posted on the board.', audio: '/audio/day65/v8.mp3' },
    { word: 'disruption', meaning: 'an unplanned event such as bad weather that interrupts normal service', example: 'Keep your phone charged in case a storm causes a schedule disruption.', audio: '/audio/day65/v9.mp3' },
  ],

  match: ['reroute', 'voucher', 'minibus', 'standby', 'stranded', 'disruption'],
  matchMeaningOrder: ['stranded', 'disruption', 'reroute', 'voucher', 'standby', 'minibus'],

  text: [
    {
      heading: null,
      text: 'Unexpected weather or track work can turn any trip upside down. Combining polite indirect requests with clear conditionals and transit modals helps you solve travel snags calmly at any ticket counter.',
      audio: '/audio/day65/intro.mp3',
    },
    {
      heading: 'Sofia Delgado, 29, marine biologist, Seattle',
      text: '\u201CLast Thursday I was taking the morning ferry back from an island research station near Seattle when a sudden wind disruption hit the harbor. Because rough waves closed our usual dock, the crew had to reroute the boat to an older south pier. As soon as I walked down the gangway, I hurried to the ticket counter so I wouldn\u2019t miss my rail transfer. I asked politely, \u2018Could you tell me where the station minibus stops, and would you mind checking if I can join standby for the next train?\u2019 The agent smiled and explained that if the express arrived full, I would receive a free ride on the six o\u2019clock local without paying another fare.\u201D',
      audio: '/audio/day65/sofia.mp3',
    },
    {
      heading: 'Benji Sato, 41, coastal rail attendant, Providence',
      text: '\u201COn our busy Providence dockside, winter signal problems occasionally cause a sudden disruption, and nobody wants to feel stranded far from home. Whenever riders stay polite, our crew can solve problems twice as fast. Most guests ask, \u2018Do you know when the replacement minibus leaves?\u2019 or \u2018Could you let me know whether my original fare still works?\u2019 I always explain the rules clearly: passengers don\u2019t have to buy a new ticket during a weather reroute, and everyone should keep their digital voucher handy in case they need coffee or dinner. Unless heavy snow blocks the highway, the minibus reaches the next transfer station in twenty minutes.\u201D',
      audio: '/audio/day65/benji.mp3',
    },
  ],

  helpfulWords: [
    { word: 'harbor', meaning: 'a sheltered stretch of water along the coast where boats anchor safely' },
    { word: 'gangway', meaning: 'the movable ramp passengers walk across to board or leave a ferry' },
    { word: 'dockside', meaning: 'the busy boarding area directly along a harbor pier where boats load and unload' },
    { word: 'ticket counter', meaning: 'the staffed service desk where riders buy or exchange travel passes' },
  ],

  trueFalse: [
    { statement: 'Rough waves forced Sofia’s ferry crew to reroute the boat to an older south pier.', answer: true, why: '\u201CBecause rough waves closed our usual dock, the crew had to reroute the boat to an older south pier.\u201D' },
    { statement: 'Sofia had to pay a second fare if she took the six o’clock local train.', answer: false, why: '\u201CThe agent smiled and explained that if the express arrived full, I would receive a free ride on the six o\u2019clock local without paying another fare.\u201D' },
    { statement: 'Benji says staying polite helps his Providence rail crew solve travel snags much faster.', answer: true, why: '\u201CWhenever riders stay polite, our crew can solve problems twice as fast.\u201D' },
    { statement: 'Passengers in Providence must buy a brand-new ticket whenever weather forces a reroute.', answer: false, why: '\u201CI always explain the rules clearly: passengers don\u2019t have to buy a new ticket during a weather reroute...\u201D' },
    { statement: 'Unless heavy snow blocks the highway, the Providence minibus reaches the next transfer station in twenty minutes.', answer: true, why: '\u201CUnless heavy snow blocks the highway, the minibus reaches the next transfer station in twenty minutes.\u201D' },
  ],

  choice: [
    {
      question: 'What two things did Sofia politely ask the agent at the ticket counter?',
      options: [
        'Where the station minibus stopped and whether she could join standby for the next train.',
        'Whether the harbor would reopen before noon and how much a meal voucher cost.',
        'Why the gangway was closed and where the Providence dockside was.',
      ],
      answer: 0,
      why: '\u201CI asked politely, \u2018Could you tell me where the station minibus stops, and would you mind checking if I can join standby for the next train?\u2019\u201D',
    },
    {
      question: 'Why does Benji advise stranded passengers to keep their digital voucher handy?',
      options: [
        'Because they must show it before crossing the ferry gangway.',
        'In case they need coffee or dinner during the delay.',
        'Because the minibus driver charges a double fare without one.',
      ],
      answer: 1,
      why: '\u201C...everyone should keep their digital voucher handy in case they need coffee or dinner.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Travel Problem-Solving Toolkit — Polite Requests, Conditionals & Modals',
    subtitle: 'Sound calm and clear when plans change: use statement order inside polite questions (Rule A), and pair real conditionals with exact transit modals (Rule B).',
    visual: {
      kind: 'travel_scenario_toolkit',
      cards: [
        { situation: 'Polite Desk Questions', grammar: 'Could you tell me + subject + verb?', example: 'Could you tell me where the minibus stops?', tone: 'blue' },
        { situation: 'Backup Plans (If / Unless / In case)', grammar: 'If / Unless / In case + Present Simple', example: 'Keep your voucher in case a delay hits.', tone: 'green' },
        { situation: 'Transit Rules & Advice', grammar: 'have to / don’t have to / should / might', example: 'You don’t have to pay an extra fare.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Could you tell me where stops bus?', good: 'Could you tell me where it stops?' },
        { bad: 'Would you mind to check standby?', good: 'Would you mind checking standby?' },
        { bad: 'If ferry will delay, we bus.', good: 'If it delays, we’ll take a bus.' },
        { bad: 'You mustn’t pay a new fare.', good: 'You don’t have to pay a new fare.' },
      ],
    },
    rules: {
      A: {
        title: 'Polite Requests & Indirect Questions at the Ticket Counter',
        formula: 'Could you tell me / Do you know + wh- / if / whether + SUBJECT + VERB?  ·  Would you mind + V-ing?',
        examples: [
          'Could you tell me where the station minibus stops? (subject before verb!)',
          'Do you know whether my original fare still works on the local train?',
          'Would you mind checking if there is an open seat on standby?',
        ],
        wrongHint: 'Rule A: keep statement word order (subject before verb, no "do/does") after "Could you tell me / Do you know", and always use "-ing" after "Would you mind".',
        noticeWrongHint: 'Look again: polite desk openers like "Could you tell me…", "Do you know…", and "Would you mind + -ing" follow Rule A.',
      },
      B: {
        title: 'Conditionals (If / Unless / In Case) & Transit Modals (Have to / Should / Might)',
        formula: 'If / Unless / In case + Present Simple (no "will"!)  ·  don’t have to (not needed) vs. mustn’t (forbidden)',
        examples: [
          'If the express fills up, you will ride the six o’clock local for free.',
          'Keep your digital voucher handy in case you need dinner during the delay.',
          'Passengers don’t have to pay an extra fare during a weather reroute.',
        ],
        wrongHint: 'Rule B: use Present Simple (never "will") right after "if / unless / in case", and use "don’t have to" when something is unnecessary (not "mustn’t").',
        noticeWrongHint: 'Look again: backup-plan clauses ("if / unless / in case") and travel obligation/advice modals ("don’t have to / should / might") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Drop "do / does / did" in indirect questions:',
        body: 'Direct: "When does the minibus leave?" → Polite indirect: "Do you know when the minibus leaves?" (Keep statement order and add "-s" to "leaves"!).',
      },
      {
        lead: 'Know the crucial gap between "don’t have to" and "mustn’t":',
        body: '"You don’t have to buy a new ticket" means it is free/optional; "You mustn’t cross the yellow line" means it is strictly forbidden for safety.',
      },
      {
        lead: '"Unless" already carries "not" inside it:',
        body: 'Say "Unless heavy snow blocks the highway" (= if snow does NOT block it). Never double the negative with "unless snow doesn’t block".',
      },
    ],
    highlightButton: 'Highlight polite requests, conditionals & transit modals in the text',
    highlightRegex:
      /\b(had to reroute|Could you tell me where the station minibus stops|would you mind checking if|if the express arrived full|would receive|Do you know when the replacement minibus leaves|Could you let me know whether|don[’']t have to buy|should keep|in case they need|Unless heavy snow blocks)\b/g,
    noticePrompt: 'Which travel tool does each line use — Rule A (Polite Request / Indirect Question) or Rule B (Conditional / Transit Modal)?',
    notice: [
      { sentence: 'Could you tell me where the station minibus stops?', rule: 'A' },
      { sentence: 'Passengers don’t have to buy a new ticket during a weather reroute.', rule: 'B' },
      { sentence: 'Would you mind checking if I can join standby for the next train?', rule: 'A' },
      { sentence: 'Unless heavy snow blocks the highway, the minibus arrives in twenty minutes.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Do you know when does the replacement minibus leave?', 'Do you know when the replacement minibus leaves?'], answer: 1, rule: 'A' },
      { options: ['Would you mind checking if my transfer is still valid?', 'Would you mind to check if my transfer is still valid?'], answer: 0, rule: 'A' },
      { options: ['During a weather disruption, riders don’t have to pay a second fare.', 'During a weather disruption, riders mustn’t pay a second fare because it is free.'], answer: 0, rule: 'B' },
      { options: ['Keep a snack in your backpack in case the ferry will reroute.', 'Keep a snack in your backpack in case the ferry reroutes.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the travel-grammar slip in each line',
    rewriteHint: 'Fix word order in polite questions, use "-ing" after "Would you mind", and keep Present Simple after "if / unless / in case". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Could you tell me where is the south pier?', word: 'fix', answers: ['Could you tell me where the south pier is?'], rule: 'A' },
      { sentence: 'Would you mind to print a meal voucher for me?', word: 'fix', answers: ['Would you mind printing a meal voucher for me?'], rule: 'A' },
      { sentence: 'Do you know does my original fare still work?', word: 'fix', answers: ['Do you know if my original fare still works?', 'Do you know whether my original fare still works?'], rule: 'A' },
      { sentence: 'If the harbor ferry will cancel, we will take the coastal bus.', word: 'fix', answers: ['If the harbor ferry cancels, we will take the coastal bus.'], rule: 'B' },
      { sentence: 'Unless the storm doesn’t clear, the gangway will stay closed.', word: 'fix', answers: ['Unless the storm clears, the gangway will stay closed.'], rule: 'B' },
      { sentence: 'Save the helpline number in case you will get stranded.', word: 'fix', answers: ['Save the helpline number in case you get stranded.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each polite request, conditional, or modal sentence',
    verbFormHint: 'Use the exact word order, "-ing" form, Present Simple condition, or modal.',
    verbForm: [
      { before: 'Could you tell me what time the next minibus', hint: 'leave · indirect Q', after: 'from the dockside?', answers: ['leaves'], rule: 'A' },
      { before: 'Would you mind', hint: 'put · polite request', after: 'my name on the standby list?', answers: ['putting'], rule: 'A' },
      { before: 'Do you know whether the ferry crew', hint: 'be · present', after: 'boarding near the south pier?', answers: ['is', 'are'], rule: 'A' },
      { before: 'Passengers', hint: 'not / have to / pay', after: 'a new fare when the rail line reroutes a train.', answers: ["don't have to pay", 'do not have to pay'], rule: 'B' },
      { before: 'Take a warm jacket onto the pier', hint: 'precaution · 2 words', after: 'the harbor wind picks up.', answers: ['in case'], rule: 'B' },
      { before: 'If the express train', hint: 'arrive · 1st cond', after: 'late, the desk will hand out food vouchers.', answers: ['arrives'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the calm ticket-counter dialogues',
    questionsHint: 'Fill in the missing polite question, conditional, or modal chunk.',
    questionsWrongHint: 'Remember: statement order after "Could you tell me" ("where it is"), "-ing" after "Would you mind", and Present Simple after "if / unless".',
    questions: [
      { before: 'Excuse me,', hint: 'tell me / where / minibus stops', after: 'for the downtown station?', answers: ['could you tell me where the minibus stops', 'can you tell me where the minibus stops'], answerLine: 'Excuse me, could you tell me where the minibus stops for the downtown station?' },
      { before: 'My ferry arrived late—', hint: 'mind / check · polite', after: 'if there is a standby seat on the 5:15 train?', answers: ['would you mind checking'], answerLine: 'Would you mind checking if there is a standby seat on the 5:15 train?' },
      { before: 'Do I have to pay another fare? — No, you', hint: 'not / have to', after: 'pay anything extra during a disruption.', answers: ["don't have to", 'do not have to'], answerLine: 'No, you don’t have to pay anything extra during a disruption.' },
      { before: 'Will we make our transfer? — Yes,', hint: 'unless / snow / block', after: 'the coastal road.', answers: ['unless snow blocks', 'unless heavy snow blocks'], answerLine: 'Yes, unless heavy snow blocks the coastal road.' },
    ],
    wordBank: ['reroute', 'voucher', 'minibus', 'standby', 'stranded', 'disruption'],
    vocabGaps: [
      { before: 'When the bridge closed for repairs, drivers had to', after: 'buses along the bay.', answers: ['reroute'] },
      { before: 'The station manager gave every delayed traveler a dinner', after: 'for the cafe.', answers: ['voucher'] },
      { before: 'A free blue', after: 'runs between the ferry pier and the rail station every ten minutes.', answers: ['minibus'] },
      { before: 'Because the four o’clock train was full, Sofia added her name to', after: '.', answers: ['standby'] },
      { before: 'Clear announcements kept riders from feeling', after: 'during the windstorm.', answers: ['stranded'] },
      { before: 'Heavy winter fog caused a brief', after: 'on two harbor ferry lines.', answers: ['disruption'] },
    ],
    order: [
      { words: ['where', 'Could you', 'stops', 'tell me', 'the minibus'], answer: ['Could you', 'tell me', 'where', 'the minibus', 'stops'], end: '?', rule: 'A' },
      { words: ['my transfer', 'checking', 'Would you', 'mind', 'ticket'], answer: ['Would you', 'mind', 'checking', 'my transfer', 'ticket'], end: '?', rule: 'A' },
      { words: ['a new fare', 'don’t have to', 'Riders', 'pay', 'during delays'], answer: ['Riders', 'don’t have to', 'pay', 'a new fare', 'during delays'], end: '.', rule: 'B' },
      { words: ['in case', 'Keep your', 'the ferry', 'voucher handy', 'reroutes'], answer: ['Keep your', 'voucher handy', 'in case', 'the ferry', 'reroutes'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Role-Play: Solving a Travel Disruption at the Ticket Counter',
    topicTitle: 'Solving a Travel Disruption at the Ticket Counter',
    goalSummary:
      'Role-play a calm 3–5 turn conversation at a ferry or train ticket counter after a sudden weather disruption. Use at least 3 Day 65 forms — including BOTH Rule A (polite indirect questions / Would you mind + -ing) AND Rule B (if / unless / in case / transit modals) — plus 2 lesson words.',
    openingMessage:
      'Welcome to the Harbor Rail ticket counter! I’m sorry about today’s fog disruption—your ferry was rerouted to the south pier and the express train is nearly full. How can I help you get to your next transfer smoothly?',
    openingAudio: '/audio/day65/coach_open.mp3',
    prompt: 'Ask politely about options (Rule A) and check backup plans or rules with conditionals and modals (Rule B).',
    intent: 'polite_request',
    placeholder: 'Type or speak politely, e.g. Could you tell me when the next minibus leaves, and would you mind checking standby...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (polite requests/indirect questions) AND Rule B (conditionals/modals).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Polite requests & travel modals',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'travel toolkit form',
    ideas: [
      'Could you tell me where the replacement minibus stops, and would you mind putting me on standby for the next train?',
      'Do you know whether I have to pay a new fare if the crew reroutes our connection?',
      'I’ll keep my meal voucher handy in case this fog disruption delays the transfer further.',
    ],
    example:
      'Excuse me, could you tell me where the station minibus stops, and would you mind checking if there is a standby seat on the next train? I don’t want to feel stranded if this weather disruption delays my transfer. Also, do you know whether I have to pay another fare, or should I just show my digital voucher at the gate?',
  },
};
