/**
 * Day 50 — "Make a Plan, Do a Favor" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 1. 100% original text (~252 running words, B1 Preliminary length),
 * American spelling, international names only (Miriam Al-Said, Victor Pena),
 * zero vocabulary overlap with Days 1–42 or other Week 8 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_50: LessonDefinition = {
  id: 'day-50',
  day: 50,
  title: 'Make a Plan, Do a Favor',
  cardSubtitle: 'Errands & volunteer work · make vs. do & Core Verb Collocations (take / have)',
  grammarTopic: 'make vs. do & Core Verb Collocations: Creating Outcomes (make) vs. Performing Tasks (do) + take / have',
  vocabLead: 'Practical B1 words for home errands, volunteer stockrooms, and natural verb partnerships with make, do, take, and have. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'chore', meaning: 'a routine household or center job such as sweeping, folding, or washing dishes', example: 'Miriam helps older residents do every heavy chore before noon.', audio: '/audio/day50/v0.mp3' },
    { word: 'favor', meaning: 'a kind, helpful action you do for someone without expecting payment', example: 'Could you do me a quick favor and carry this box to the car?', audio: '/audio/day50/v1.mp3' },
    { word: 'research', meaning: 'careful checking of facts, routes, or prices before taking action', example: 'Victor always does quick research online to compare bulk supplier prices.', audio: '/audio/day50/v2.mp3' },
    { word: 'mistake', meaning: 'an unintended error in counting, writing, or choosing something', example: 'Nobody panics if a new helper makes a small mistake on the sheet.', audio: '/audio/day50/v3.mp3' },
    { word: 'excuse', meaning: 'a reason someone gives to explain why they could not finish a duty', example: 'Reliable volunteers never make excuses when a rainy shift starts early.', audio: '/audio/day50/v4.mp3' },
    { word: 'laundry', meaning: 'clothes, towels, and sheets that need washing, drying, or folding', example: 'On Thursdays she helps her neighbor fold the weekly laundry neatly.', audio: '/audio/day50/v5.mp3' },
    { word: 'mess', meaning: 'an untidy pile or cluttered area that needs cleaning and sorting', example: 'An open bag of rice made a huge mess across the stockroom floor.', audio: '/audio/day50/v6.mp3' },
    { word: 'inventory', meaning: 'a counted record of all supplies, boxes, and goods stored on hand', example: 'Our warehouse team checks the dry-goods inventory every Friday morning.', audio: '/audio/day50/v7.mp3' },
    { word: 'pharmacy', meaning: 'a store or counter where people pick up prescribed medicine', example: 'She stopped by the corner pharmacy to collect an older neighbor’s prescription.', audio: '/audio/day50/v8.mp3' },
    { word: 'tidy', meaning: 'neat, clean, and arranged smoothly in its proper place', example: 'Sweeping up right away keeps every shelf bright and tidy.', audio: '/audio/day50/v9.mp3' },
  ],

  match: ['chore', 'favor', 'research', 'mistake', 'inventory', 'tidy'],
  matchMeaningOrder: ['inventory', 'favor', 'tidy', 'chore', 'research', 'mistake'],

  text: [
    {
      heading: null,
      text: 'Choosing smoothly between "make" and "do" makes your spoken English sound natural immediately. We generally use "make" when we create a plan, sound, or result, and "do" for everyday chores, research, and kind favors—plus helpful partners like "take a break" and "have a chat".',
      audio: '/audio/day50/intro.mp3',
    },
    {
      heading: 'Miriam Al-Said, 33, senior-errand volunteer, Des Moines',
      text: '\u201CEvery Tuesday I carry my wooden clipboard and visit three retired neighbors across Des Moines. Before driving out, I always make a simple plan and do quick research on store hours so we never waste time. Sometimes a neighbor asks me to do a small favor, like picking up a prescription at the pharmacy or helping do the laundry. While I finish each indoor chore, we always have a warm chat over tea. Nobody makes excuses when snow slows traffic down—we just take a short break, stay patient, and keep every kitchen counter tidy before I head to the next house.\u201D',
      audio: '/audio/day50/miriam.mp3',
    },
    {
      heading: 'Victor Pena, 40, food-bank stockroom lead, Tucson',
      text: '\u201CRunning a busy food-bank stockroom in Tucson takes teamwork and calm habits. Each morning our crew makes a clear decision about which shelves need fresh fruit first, and then we lift each heavy crate into place. If a brand-new helper makes a mistake while logging the canned-goods inventory or drops a sack and makes a mess, I never scold them. We simply do the sweeping together, take notes on our clipboard, and make an effort to label every crate clearly. After we finish doing our morning work, everyone loves to take a break and have a quick laugh in the courtyard.\u201D',
      audio: '/audio/day50/victor.mp3',
    },
  ],

  helpfulWords: [
    { word: 'clipboard', meaning: 'a flat board with a metal clip for holding paper lists while walking' },
    { word: 'stockroom', meaning: 'a back storage room where extra food boxes and supplies are kept' },
    { word: 'crate', meaning: 'a sturdy plastic or wooden box used for lifting heavy produce or cans' },
    { word: 'prescription', meaning: 'a doctor’s written order allowing a pharmacy to give you medicine' },
  ],

  trueFalse: [
    { statement: 'Miriam checks store hours before driving out so she and her neighbors do not waste time.', answer: true, why: '\u201CBefore driving out, I always make a simple plan and do quick research on store hours so we never waste time.\u201D' },
    { statement: 'Miriam refuses to pick up prescriptions at the pharmacy for her retired neighbors.', answer: false, why: '\u201CSometimes a neighbor asks me to do a small favor, like picking up a prescription at the pharmacy or helping do the laundry.\u201D' },
    { statement: 'Miriam leaves every kitchen counter tidy before heading to the next house.', answer: true, why: '\u201C...we just take a short break, stay patient, and keep every kitchen counter tidy before I head to the next house.\u201D' },
    { statement: 'Victor scolds brand-new helpers whenever they make a counting mistake in the stockroom.', answer: false, why: '\u201CIf a brand-new helper makes a mistake while logging the canned-goods inventory or drops a sack and makes a mess, I never scold them.\u201D' },
    { statement: 'After finishing their morning work, Victor’s crew likes to take a break and laugh together.', answer: true, why: '\u201CAfter we finish doing our morning work, everyone loves to take a break and have a quick laugh in the courtyard.\u201D' },
  ],

  choice: [
    {
      question: 'What kind of favors do Miriam’s retired neighbors sometimes ask her to do?',
      options: [
        'Picking up a prescription at the pharmacy or helping do the laundry.',
        'Delivering heavy food crates across Tucson.',
        'Updating the city stockroom inventory.',
      ],
      answer: 0,
      why: '\u201CSometimes a neighbor asks me to do a small favor, like picking up a prescription at the pharmacy or helping do the laundry.\u201D',
    },
    {
      question: 'How does Victor handle a spill or counting error in the food-bank stockroom?',
      options: [
        'He makes excuses and closes the stockroom early.',
        'He asks new helpers to work alone without a clipboard.',
        'He sweeps up together with the team, takes notes, and makes an effort to label crates clearly.',
      ],
      answer: 2,
      why: '\u201CWe simply do the sweeping together, take notes on our clipboard, and make an effort to label every crate clearly.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: make vs. do & Core Verb Collocations',
    subtitle: 'Use "make" when you create a plan, choice, effort, or result (Rule A). Use "do" for chores, work, research, and favors — plus natural "take / have" partnerships (Rule B)!',
    visual: {
      kind: 'make_vs_do_collocations',
      makeItems: ['make a plan', 'make a decision', 'make an effort', 'make a mistake', 'make an excuse', 'make a mess'],
      doItems: ['do a favor', 'do chores', 'do research', 'do the laundry', 'do morning work', 'do your best'],
      extraNote: 'Also pair naturally: take a break · take notes · have a chat · have a laugh',
      watchOut: [
        { bad: 'She did a huge mistake.', good: 'She made a huge mistake.' },
        { bad: 'Can you make me a favor?', good: 'Can you do me a favor?' },
        { bad: 'He made research online.', good: 'He did research online.' },
        { bad: 'Let’s make a short break.', good: 'Let’s take a short break.' },
      ],
    },
    rules: {
      A: {
        title: 'make — Creating a Plan, Choice, Effort, or Visible Result',
        formula: 'make + a plan / a decision / an effort / a mistake / an excuse / a mess / progress',
        examples: [
          'Before driving out, I always make a simple plan for all three stops.',
          'Each morning our crew makes a clear decision about fresh produce shelves.',
          'If a new helper makes a mistake or makes a mess, nobody gets upset.',
        ],
        wrongHint: 'Rule A: use "make" (made) with plans, decisions, efforts, mistakes, excuses, and messes—NOT "do"!',
        noticeWrongHint: 'Look again: creating a plan, decision, effort, mistake, excuse, or mess uses "make" (Rule A).',
      },
      B: {
        title: 'do (Tasks, Chores, Research & Favors) + Core take / have Partners',
        formula: 'do + a favor / chores / research / the laundry / work   ·   take a break / notes   ·   have a chat / a laugh',
        examples: [
          'Sometimes a neighbor asks me to do a small favor or help do the laundry.',
          'I do quick research on pharmacy hours before leaving home.',
          'After doing our morning work, we take a break and have a warm chat.',
        ],
        wrongHint: 'Rule B: use "do" (did) for favors, chores, laundry, work, and research, and use "take" (a break / notes) or "have" (a chat / a laugh)!',
        noticeWrongHint: 'Look again: performing a favor, chore, laundry, research, or using "take a break / have a chat" follows Rule B.',
      },
    },
    notes: [
      {
        lead: 'Think "create" = make, "perform" = do:',
        body: 'When something new appears afterward (a plan, a decision, a mistake, a mess, an excuse), English almost always chooses "make". When you carry out a general job or duty (chores, laundry, research, a favor, work), English chooses "do".',
      },
      {
        lead: 'Remember the pronoun slot in "do [someone] a favor":',
        body: 'Put the person right after "do" with no "to": "Could you do me a favor?" or "Miriam did her neighbor a huge favor." Never say "make me a favor".',
      },
      {
        lead: 'Watch everyday "take" and "have" collocations:',
        body: 'Don’t stretch "make" or "do" onto breaks or conversations! American English uses "take a break", "take notes", "have a chat", and "have a quick laugh".',
      },
    ],
    highlightButton: 'Highlight make / do / take / have collocations in the text',
    highlightRegex:
      /\b(make a simple plan|do quick research|do a small favor|do the laundry|have a warm chat|makes excuses|take a short break|makes a clear decision|makes a mistake|makes a mess|do the sweeping|take notes|make an effort|doing our morning work|take a break|have a quick laugh)\b/g,
    noticePrompt: 'Does each highlighted phrase belong to Rule A (make + outcome / choice / mistake) or Rule B (do + task / favor / research, or take / have)?',
    notice: [
      { sentence: 'Before driving out, I always make a simple plan.', rule: 'A' },
      { sentence: 'Sometimes a neighbor asks me to do a small favor at the pharmacy.', rule: 'B' },
      { sentence: 'If a brand-new helper makes a mistake on the inventory sheet, I stay calm.', rule: 'A' },
      { sentence: 'After finishing our morning chores, we take a short break and have a chat.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Miriam did a smart plan before visiting the pharmacy.', 'Miriam made a smart plan before visiting the pharmacy.'], answer: 1, rule: 'A' },
      { options: ['Could you do me a quick favor and carry this crate?', 'Could you make me a quick favor and carry this crate?'], answer: 0, rule: 'B' },
      { options: ['Our stockroom crew made an effort to keep every shelf tidy.', 'Our stockroom crew did an effort to keep every shelf tidy.'], answer: 0, rule: 'A' },
      { options: ['Let’s make a short break and do a quick chat outside.', 'Let’s take a short break and have a quick chat outside.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the make / do / take / have collocation mistake in each sentence',
    rewriteHint: 'Replace the wrong verb with the natural English partner (make, do, take, or have) in the right tense. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Yesterday I did a small mistake on the inventory clipboard.', word: 'fix', answers: ['Yesterday I made a small mistake on the inventory clipboard.'], rule: 'A' },
      { sentence: 'Victor asked his helper to make him a favor in the stockroom.', word: 'fix', answers: ['Victor asked his helper to do him a favor in the stockroom.'], rule: 'B' },
      { sentence: 'Before driving downtown, Miriam made quick research on pharmacy hours.', word: 'fix', answers: ['Before driving downtown, Miriam did quick research on pharmacy hours.'], rule: 'B' },
      { sentence: 'The spilled bag of rice did a big mess near the crates.', word: 'fix', answers: ['The spilled bag of rice made a big mess near the crates.'], rule: 'A' },
      { sentence: 'Good volunteers never do excuses when an early shift begins.', word: 'fix', answers: ['Good volunteers never make excuses when an early shift begins.'], rule: 'A' },
      { sentence: 'After sweeping the floor, let’s make a short break together.', word: 'fix', answers: ['After sweeping the floor, let’s take a short break together.', 'After sweeping the floor, let us take a short break together.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right form of make, do, take, or have',
    verbFormHint: 'Match both the collocation partner AND the tense (present, past, or base verb).',
    verbForm: [
      { before: 'Every morning Victor’s team', hint: 'make / do · present', after: 'a clear decision about fresh produce shelves.', answers: ['makes'], rule: 'A' },
      { before: 'On Tuesdays Miriam helps her neighbor', hint: 'make / do · base', after: 'the laundry before lunch.', answers: ['do'], rule: 'B' },
      { before: 'Don’t worry if you', hint: 'make / do · past', after: 'a tiny mistake on the first count.', answers: ['made'], rule: 'A' },
      { before: 'We always', hint: 'make / do · present', after: 'quick research before ordering extra crates.', answers: ['do'], rule: 'B' },
      { before: 'Everyone in the stockroom', hint: 'make / do · present', after: 'an effort to keep the aisles tidy.', answers: ['makes'], rule: 'A' },
      { before: 'During afternoon deliveries, we pause to', hint: 'take / make · base', after: 'a short break and drink water.', answers: ['take'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the volunteer check-in conversations',
    questionsHint: 'Fill in the missing natural collocation chunk with make, do, take, or have.',
    questionsWrongHint: 'Remember: make a plan / decision / effort / mistake; do a favor / chores / research / laundry; take a break / notes; have a chat.',
    questions: [
      { before: 'Can you', hint: 'do / me / favor', after: 'and drop off this prescription at the pharmacy?', answers: ['do me a favor'], answerLine: 'Of course! I can do you that favor right after lunch.' },
      { before: 'Did you get upset when the sack tore? — Not at all; even when someone', hint: 'make / mess · present', after: ', we clean up together.', answers: ['makes a mess'], answerLine: 'Staying calm keeps the stockroom tidy and friendly.' },
      { before: 'What do you finish before leaving your neighbor’s house? — After I', hint: 'do / chores', after: ', we sit down for tea.', answers: ['do the chores', 'do chores'], answerLine: 'We always have a warm chat once every chore is done.' },
      { before: 'How do you remember every shelf count? — I carry a clipboard and', hint: 'take / notes', after: 'as we unpack each crate.', answers: ['take notes'], answerLine: 'Taking notes stops mistakes before they happen.' },
    ],
    wordBank: ['chore', 'favor', 'research', 'mistake', 'inventory', 'tidy'],
    vocabGaps: [
      { before: 'Folding towels is an easy household', after: 'to finish while listening to music.', answers: ['chore'] },
      { before: 'Picking up groceries for an elderly neighbor is a truly thoughtful', after: '.', answers: ['favor'] },
      { before: 'Doing five minutes of', after: 'on store hours prevents wasted trips.', answers: ['research'] },
      { before: 'Writing each number slowly helps prevent a counting', after: '.', answers: ['mistake'] },
      { before: 'Victor updates the canned-goods', after: 'before every weekend food drive.', answers: ['inventory'] },
      { before: 'Sweeping up spilled rice immediately keeps the whole stockroom', after: '.', answers: ['tidy'] },
    ],
    order: [
      { words: ['a simple plan', 'I always', 'before leaving', 'make'], answer: ['I always', 'make', 'a simple plan', 'before leaving'], end: '.', rule: 'A' },
      { words: ['me a favor', 'Could you', 'at the pharmacy', 'do'], answer: ['Could you', 'do', 'me a favor', 'at the pharmacy'], end: '?', rule: 'B' },
      { words: ['a small mistake', 'on the inventory sheet', 'made', 'Yesterday I'], answer: ['Yesterday I', 'made', 'a small mistake', 'on the inventory sheet'], end: '.', rule: 'A' },
      { words: ['take a break', 'and have a chat', 'After the chores,', 'let’s'], answer: ['After the chores,', 'let’s', 'take a break', 'and have a chat'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Helping Out, Errands & Daily Teamwork',
    topicTitle: 'Helping Out, Errands & Daily Teamwork',
    goalSummary:
      'Have a friendly 3–5 turn conversation about chores, errands, or volunteer favors you handle each week. Use at least 3 Day 50 collocations — including BOTH Rule A (make a plan / decision / effort / mistake / excuse / mess) AND Rule B (do a favor / chores / research / laundry, or take a break / have a chat) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today we are practicing natural make, do, take, and have partnerships. First question: when you have a busy weekend of errands or chores, how do you make a plan—and what is a helpful favor you recently did for someone?',
    openingAudio: '/audio/day50/coach_open.mp3',
    prompt: 'Talk with your AI coach about your errands, chores, and helpful favors using make collocations (Rule A) and do / take / have collocations (Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. On Saturday mornings I make a quick plan, do the laundry, and sometimes do a favor for my neighbor…',
    grammarRequirement: 'Use at least 3 collocations — including BOTH Rule A (make + noun) AND Rule B (do + noun or take / have + noun).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'make vs. do (+ take / have)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'verb collocation',
    ideas: [
      'Before running errands, I always make a simple plan and do quick research on pharmacy hours.',
      'Yesterday I did my neighbor a favor by picking up her prescription and helping with a heavy chore.',
      'Even when I make a small mistake or make a mess, I stay calm, tidy up, and take a short break.',
    ],
    example:
      'Every Saturday morning I make a quick plan before I do my weekly chores and fold the laundry. Last weekend I also did my neighbor a favor by stopping at the corner pharmacy for her prescription. Afterward, we took a short break on her porch and had a warm chat while keeping the kitchen table tidy.',
  },
};
