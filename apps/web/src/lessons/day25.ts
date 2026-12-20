/**
 * Day 25 — "Pick It Up or Put It Off?" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 4. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Rachel Morales, Devon Patel),
 * zero vocabulary or grammar overlap with Days 1–24.
 */
import type { LessonDefinition } from './types';

export const DAY25: LessonDefinition = {
  id: 'day-25',
  day: 25,
  title: 'Pick It Up or Put It Off?',
  cardSubtitle: 'Everyday errands & quick fixes · Separable vs. Inseparable & 3-Word Phrasal Verbs (pick it up / run out of)',
  grammarTopic: 'Everyday American Phrasal Verbs: Separable Pronoun Split vs. Inseparable & 3-Word Phrasal Verbs',
  vocabLead: 'Ten essential American English phrasal verbs you hear in shops, libraries, offices, and daily errands—and how to place pronouns in the exact right spot. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'figure out', meaning: 'to solve a puzzle or finally understand how something works', example: 'Devon helped the shopper figure out why the kitchen shelf wobbled.', audio: '/audio/day25/v0.mp3' },
    { word: 'put off', meaning: 'to delay a task or errand until a later time', example: 'Don’t put it off until Sunday night—handle the repair today!', audio: '/audio/day25/v1.mp3' },
    { word: 'pick up', meaning: 'to lift something, collect an item, or stop by to grab an order', example: 'She stopped by the library counter to pick up her reserved novels.', audio: '/audio/day25/v2.mp3' },
    { word: 'turn down', meaning: 'to lower volume/heat, or politely refuse an offer', example: 'Please turn down your phone ringtone in the quiet study aisle.', audio: '/audio/day25/v3.mp3' },
    { word: 'run out of', meaning: 'to use up the entire supply of something so none is left', example: 'The carpenter had run out of brass screws right in the middle of a job.', audio: '/audio/day25/v4.mp3' },
    { word: 'come up with', meaning: 'to invent or think of a clever idea, solution, or plan', example: 'Together they came up with a simple, affordable way to fix the hinge.', audio: '/audio/day25/v5.mp3' },
    { word: 'look after', meaning: 'to take care of a person, pet, or space responsibly', example: 'Rachel looks after the bright children’s reading corner every morning.', audio: '/audio/day25/v6.mp3' },
    { word: 'run into', meaning: 'to meet someone unexpectedly by chance', example: 'Yesterday Rachel ran into an old college friend near the mystery aisle.', audio: '/audio/day25/v7.mp3' },
    { word: 'carry on', meaning: 'to keep going with an activity without stopping', example: 'Once Devon found a spare box, the crew could carry on with the porch.', audio: '/audio/day25/v8.mp3' },
    { word: 'give up', meaning: 'to quit trying when a task feels frustrating or slow', example: 'Even when a catalog search gets tricky, she never gives up.', audio: '/audio/day25/v9.mp3' },
  ],

  match: ['figure out', 'put off', 'pick up', 'run out of', 'come up with', 'look after'],
  matchMeaningOrder: ['run out of', 'look after', 'figure out', 'pick up', 'come up with', 'put off'],

  text: [
    {
      heading: null,
      text: 'Natural American English runs on everyday phrasal verbs. The key secret is simple: separable verbs MUST split around pronouns ("pick it up"), while inseparable and three-word phrasal verbs always stay glued together ("run into her", "run out of it").',
      audio: '/audio/day25/intro.mp3',
    },
    {
      heading: 'Rachel Morales, 30, neighborhood librarian, Columbus',
      text: '\u201CEvery morning in Columbus, I look after our neighborhood library\u2019s quiet rooms while families stop by between errands. Before opening, I walk down each book aisle to pick up stray picture books—if a stack sits on a bench, I pick it up right away. Yesterday I ran into a former college roommate who had put off returning a mystery trilogy for two weeks. She laughed and said, \u2018I kept putting it off!\u2019 We quickly printed her paper receipt and helped her figure out which volume came next—even when an author\u2019s name is hard to find, I never give up. When our branch nearly ran out of study headphones last spring, I didn\u2019t put the order off, and we asked guests to turn down their ringtones so readers could carry on peacefully.\u201D',
      audio: '/audio/day25/rachel.mp3',
    },
    {
      heading: 'Devon Patel, 35, hardware shop owner, Asheville',
      text: '\u201CRunning an independent hardware store in Asheville means helping neighbors figure out weekend repair puzzles. People often put off fixing a dripping faucet, then walk down my paint aisle hoping to come up with a fast solution! Just this morning, a busy carpenter ran into me near the counter because his crew had run out of brass screws mid-errand. While my partner looked after the register, I told him not to give up and searched the stockroom until I found a spare box so his team could carry on. Last week a supplier offered cheap plastic locks, yet I turned them down politely—if a tool breaks quickly, I\u2019d rather turn it down and stock solid gear that lasts.\u201D',
      audio: '/audio/day25/devon.mp3',
    },
  ],

  helpfulWords: [
    { word: 'aisle', meaning: 'a narrow walkway between long shelves of books or store supplies' },
    { word: 'receipt', meaning: 'a printed slip proving you paid for an item or returned a library loan' },
    { word: 'hardware', meaning: 'practical tools, screws, locks, and sturdy parts used for home repairs' },
    { word: 'errand', meaning: 'a short practical trip out of the house to pick up or drop off something' },
  ],

  trueFalse: [
    { statement: 'Rachel looks after her neighborhood library’s rooms and walks down each aisle to pick up stray books.', answer: true, why: '\u201CEvery morning in Columbus, I look after our neighborhood library\u2019s quiet rooms... I walk down each book aisle to pick up stray picture books...\u201D' },
    { statement: 'Rachel’s former roommate had returned the mystery trilogy two weeks early.', answer: false, why: '\u201CYesterday I ran into a former college roommate who had put off returning a mystery trilogy for two weeks.\u201D' },
    { statement: 'Devon runs an independent hardware store in Asheville and helps neighbors figure out weekend repairs.', answer: true, why: '\u201CRunning an independent hardware store in Asheville means helping neighbors figure out weekend repair puzzles.\u201D' },
    { statement: 'The carpenter visited Devon’s shop because his crew had run out of wooden ladders.', answer: false, why: '\u201C...a busy carpenter ran into me near the counter because his crew had run out of brass screws mid-errand.\u201D' },
    { statement: 'Devon turned down a supplier’s offer of cheap plastic locks because he wants to stock solid gear.', answer: true, why: '\u201CLast week a supplier offered cheap plastic locks, yet I turned them down politely...\u201D' },
  ],

  choice: [
    {
      question: 'Why did Rachel ask guests to turn down their phone ringtones?',
      options: [
        'Because the library had run out of paper receipts.',
        'So students and readers could carry on peacefully.',
        'Because she wanted to close the mystery aisle early.',
      ],
      answer: 1,
      why: '\u201C...we asked guests to turn down their ringtones so readers could carry on peacefully.\u201D',
    },
    {
      question: 'How did Devon help the carpenter carry on with his job?',
      options: [
        'He searched the stockroom until he found a spare box of brass screws.',
        'He drove the carpenter to another store across town.',
        'He told the carpenter to put off the project until next month.',
      ],
      answer: 0,
      why: '\u201CI told him not to give up and searched the stockroom until I found a spare box so his team could carry on.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Separable vs. Inseparable & 3-Word Phrasal Verbs',
    subtitle: 'With separable phrasal verbs, pronouns (it / them / him / her) MUST go in the middle ("pick it up")—whereas inseparable and 3-word phrasal verbs NEVER split ("run into her", "run out of them")!',
    visual: {
      kind: 'phrasal_verbs_split',
      separableExamples: [
        'pick up the book  /  pick the book up',
        'put off the chore  /  put it off',
        'figure out the fix  /  figure it out',
        'turn down the offer  /  turn them down',
      ],
      inseparableExamples: [
        'run into a friend  /  run into her',
        'look after the shop  /  look after it',
        'run out of screws  /  run out of them',
        'come up with a plan  /  come up with it',
      ],
      pronounRule: 'Pronoun (it / them / him / her) MUST split separable verbs!',
      watchOut: [
        { bad: 'Please pick up it now.', good: 'Please pick it up now.' },
        { bad: 'Don’t put off it again.', good: 'Don’t put it off again.' },
        { bad: 'I ran my old roommate into.', good: 'I ran into my old roommate.' },
        { bad: 'We ran brass screws out of.', good: 'We ran out of brass screws.' },
      ],
    },
    rules: {
      A: {
        title: 'Separable Phrasal Verbs — Pronoun MUST Go in the Middle!',
        formula: 'Verb + noun + particle  OR  Verb + particle + noun   ·   Verb + PRONOUN + particle (pick it up / turn them down)',
        examples: [
          'If a stack sits on a bench, I pick it up right away. (NOT "pick up it"!)',
          'She laughed and said, “I kept putting it off!” (NOT "putting off it"!)',
          'A supplier offered cheap plastic locks, yet I turned them down politely.',
        ],
        wrongHint: 'Rule A: separable phrasal verbs (pick up, put off, figure out, turn down) MUST split around object pronouns: "pick it up", "put it off", "figure it out", "turn them down".',
        noticeWrongHint: 'Look again: separable phrasal verbs ("pick up", "put off", "figure out", "turn down") that can split—and MUST split around pronouns—follow Rule A.',
      },
      B: {
        title: 'Inseparable & 3-Word Phrasal Verbs — Keep Every Word Glued Together!',
        formula: 'run into + person/it   ·   look after + noun/it   ·   run out of + noun/them   ·   come up with + noun/it',
        examples: [
          'Yesterday I ran into a former college roommate near the aisle. (NEVER "ran a roommate into"!)',
          'Every morning I look after our quiet reading rooms—I love looking after them.',
          'His crew had run out of brass screws, so we came up with a quick backup plan.',
        ],
        wrongHint: 'Rule B: NEVER split inseparable verbs ("look after", "run into", "carry on") or 3-word phrasal verbs ("run out of", "come up with")—put nouns AND pronouns after the whole verb!',
        noticeWrongHint: 'Look again: inseparable and 3-word phrasal verbs ("run into", "look after", "run out of", "come up with", "carry on") stay glued together (Rule B).',
      },
    },
    notes: [
      {
        lead: 'The 1-second pronoun test:',
        body: 'Replace the noun with "it" or "them". If the phrasal verb is separable, "it/them" ALWAYS sits in the middle: "figure the puzzle out" → "figure it out" (never "figure out it").',
      },
      {
        lead: '3-word phrasal verbs are 100% inseparable!',
        body: 'Whenever a phrasal verb has THREE words ("run out of", "come up with", "look forward to"), keep all three words locked together before the object: "come up with it", "run out of them".',
      },
    ],
    highlightButton: 'Highlight phrasal verbs in the text',
    highlightRegex:
      /\b(look(?:ed)? after|pick up|pick it up|ran into|put off|putting it off|put the order off|figure out|give up|ran out of|run out of|turn down|turned them down|turn it down|carry on|come up with)\b/g,
    noticePrompt: 'Is each phrasal verb Rule A (Separable: pronouns MUST go in the middle) or Rule B (Inseparable / 3-word: never split)?',
    notice: [
      { sentence: 'If a stack sits on a bench, I pick it up right away.', rule: 'A' },
      { sentence: 'Yesterday I ran into a former college roommate near the aisle.', rule: 'B' },
      { sentence: 'A supplier offered cheap plastic locks, yet I turned them down.', rule: 'A' },
      { sentence: 'His crew had run out of brass screws right in the middle of an errand.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['That picture book fell off the shelf—please pick up it.', 'That picture book fell off the shelf—please pick it up.'], answer: 1, rule: 'A' },
      { options: ['Yesterday I ran into my old roommate near the paint aisle.', 'Yesterday I ran my old roommate into near the paint aisle.'], answer: 0, rule: 'B' },
      { options: ['The locks looked cheap, so Devon turned them down.', 'The locks looked cheap, so Devon turned down them.'], answer: 0, rule: 'A' },
      { options: ['We ran brass screws out of before noon.', 'We ran out of brass screws before noon.'], answer: 1, rule: 'B' },
      { options: ['Rachel looks the children’s reading corner after.', 'Rachel looks after the children’s reading corner.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the phrasal verb word order in each sentence',
    rewriteHint: 'Split separable verbs around pronouns ("pick it up", "put it off"), and keep inseparable / 3-word verbs glued together. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I dropped my paper receipt—could you pick up it?', word: 'fix', answers: ['I dropped my paper receipt—could you pick it up?', 'I dropped my paper receipt, could you pick it up?'], rule: 'A' },
      { sentence: 'That faucet leak is tiny, so don’t put off it again.', word: 'fix', answers: ["That faucet leak is tiny, so don't put it off again.", 'That faucet leak is tiny, so do not put it off again.'], rule: 'A' },
      { sentence: 'At the library entrance, I ran an old friend into.', word: 'fix', answers: ['At the library entrance, I ran into an old friend.'], rule: 'B' },
      { sentence: 'The repair puzzle looked tricky, yet Devon figured out it.', word: 'fix', answers: ['The repair puzzle looked tricky, yet Devon figured it out.'], rule: 'A' },
      { sentence: 'Our branch nearly ran study headphones out of last spring.', word: 'fix', answers: ['Our branch nearly ran out of study headphones last spring.'], rule: 'B' },
      { sentence: 'Devon’s partner looked the busy front counter after.', word: 'fix', answers: ["Devon's partner looked after the busy front counter."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right phrasal verb + pronoun order',
    verbFormHint: 'Decide whether the pronoun goes IN THE MIDDLE (separable) or AT THE END (inseparable / 3-word).',
    verbForm: [
      { before: 'The ringtone was too loud, so she', hint: 'turn down / it', after: 'immediately.', answers: ['turned it down'], rule: 'A' },
      { before: 'They needed a faster fix, so Devon', hint: 'come up with / one', after: 'in two minutes.', answers: ['came up with one'], rule: 'B' },
      { before: 'She hated returning overdue books, so she kept', hint: 'put off / it', after: '.', answers: ['putting it off'], rule: 'A' },
      { before: 'His crew needed brass screws because they had', hint: 'run out of / them', after: '.', answers: ['run out of them'], rule: 'B' },
      { before: 'The catalog number looked confusing until Rachel', hint: 'figure out / it', after: '.', answers: ['figured it out'], rule: 'A' },
      { before: 'Rachel loves the quiet reading rooms and enjoys', hint: 'look after / them', after: '.', answers: ['looking after them'], rule: 'B' },
    ],
    questionsTitle: 'D · Answer the everyday errand prompts using a pronoun',
    questionsHint: 'Replace the repeated noun with "it" or "them" in the correct phrasal verb position.',
    questionsWrongHint: 'Check: separable verbs split around "it / them" ("pick it up", "turn them down"), while "look after / run into / run out of / come up with" never split!',
    questions: [
      { before: 'Did you pick up your reserved novel? — Yes, I', hint: 'pick up / it', after: 'before lunch.', answers: ['picked it up'], answerLine: 'Yes, I picked it up before lunch!' },
      { before: 'Did Devon accept those plastic locks? — No, he', hint: 'turn down / them', after: '.', answers: ['turned them down'], answerLine: 'No, he turned them down politely.' },
      { before: 'Did you see your roommate downtown? — Yes, I', hint: 'run into / her', after: 'at the library.', answers: ['ran into her'], answerLine: 'Yes, I ran into her right by the front desk!' },
      { before: 'Should we delay this faucet repair? — No, let’s not', hint: 'put off / it', after: '.', answers: ['put it off'], answerLine: 'No, let’s not put it off any longer.' },
      { before: 'Do we still have spare brass screws? — No, we', hint: 'run out of / them', after: 'this morning.', answers: ['ran out of them'], answerLine: 'No, we ran out of them this morning.' },
    ],
    wordBank: ['figure out', 'put off', 'pick up', 'run out of', 'come up with', 'look after'],
    vocabGaps: [
      { before: 'Neighbors visit Devon’s hardware shop to', after: 'tricky home repairs.', answers: ['figure out'] },
      { before: 'Try not to', after: 'small weekend chores until Sunday night.', answers: ['put off'] },
      { before: 'Rachel walks down each aisle to', after: 'stray picture books.', answers: ['pick up'] },
      { before: 'Check the stockroom early so you don’t', after: 'brass screws mid-project.', answers: ['run out of'] },
      { before: 'Brainstorming together helps us', after: 'a clever, affordable plan.', answers: ['come up with'] },
      { before: 'Devon’s business partner stayed to', after: 'the front register.', answers: ['look after'] },
    ],
    order: [
      { words: ['right away', 'it', 'I pick', 'up'], answer: ['I pick', 'it', 'up', 'right away'], end: '.', rule: 'A' },
      { words: ['brass screws', 'out of', 'His crew', 'ran'], answer: ['His crew', 'ran', 'out of', 'brass screws'], end: '.', rule: 'B' },
      { words: ['politely', 'down', 'Devon', 'turned', 'them'], answer: ['Devon', 'turned', 'them', 'down', 'politely'], end: '.', rule: 'A' },
      { words: ['a clever fix', 'Did you', 'with', 'come up'], answer: ['Did you', 'come up', 'with', 'a clever fix'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Everyday Errands, Fixes & Phrasal Verbs',
    topicTitle: 'Everyday Errands, Fixes & Phrasal Verbs',
    goalSummary:
      'Have a lively 3–5 turn conversation about your daily errands, chores you sometimes put off, or small problems you recently solved. Use at least 3 Day 25 phrasal verbs — including BOTH Rule A (a separable verb split with a pronoun: pick it up / put it off / figure it out / turn it down) AND Rule B (an inseparable or 3-word verb: run into / look after / run out of / come up with / carry on) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s make your spoken English sound super natural with everyday American phrasal verbs. First question: is there an errand or chore you tend to put off—or something you recently had to pick up or figure out?',
    openingAudio: '/audio/day25/coach_open.mp3',
    prompt: 'Chat with your AI coach about daily errands and quick problem-solving using separable phrasal verbs with pronouns (pick it up, put it off, figure it out) and inseparable/3-word phrasal verbs (run into, look after, run out of, come up with).',
    intent: 'present_routine',
    placeholder: 'Type or speak your reply, e.g. I usually put off organizing receipts, but once I pick them up I figure it out quickly...',
    grammarRequirement: 'Use at least 3 phrasal verbs — including BOTH Rule A (separable with pronoun split: pick it up / put it off) AND Rule B (inseparable or 3-word: run into / run out of / come up with).',
    vocabRequirement: 'Use at least 2 phrasal verbs from today’s Vocabulary.',
    grammarGoalLabel: 'Separable & 3-word phrasals',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'phrasal verb form',
    ideas: [
      'I used to put off fixing things around the house—I kept putting it off until weekends!',
      'Yesterday I ran out of coffee beans, so I ran an errand to pick them up at the corner shop.',
      'While walking down the aisle, I ran into an old neighbor who looks after community gardens.',
      'Even when a project gets hard to figure out, I never give up and try to come up with a simple plan.',
    ],
    example:
      'I used to put off small weekend repairs—whenever a cabinet hinge felt loose, I kept putting it off! Last Saturday I finally walked to our neighborhood hardware store to pick up new screws because I had run out of them. In the paint aisle, I ran into a friend who looks after our local library. She helped me figure it out, and together we came up with an easy fix so I could carry on without giving up!',
  },
};
