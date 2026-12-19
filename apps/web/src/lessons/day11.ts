/**
 * Day 11 — "Just Enough on the Table" (American English, A2+ → B1, about 38 minutes).
 * Week 2, Day 4. 100% original text (~265 running words, A2 Key / B1 Preliminary length),
 * American spelling ("flavor", "grocery"), international names only (Yuki Takahashi,
 * Rafael Gomes), zero vocabulary or grammar overlap with Days 1–10, and 100.0%
 * CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY11: LessonDefinition = {
  id: 'day-11',
  day: 11,
  title: 'Just Enough on the Table',
  cardSubtitle: 'Markets, meals & portions · Countable/Uncountable nouns & quantifiers (a few / a little / some / any / too / enough)',
  grammarTopic: 'Countable & Uncountable Nouns + Quantifiers',
  vocabLead: 'Everyday words for grocery shopping, cooking ingredients, balanced portions, containers, and kitchen budgets. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'ingredient', meaning: 'one of the foods or items you mix together to cook a meal', example: 'Do we need any fancy ingredients for a balanced meal?', audio: '/audio/day11/v0.mp3' },
    { word: 'grocery', meaning: 'food and everyday items you buy at a supermarket or food store', example: 'Shopping for groceries and cooking at home sound easy.', audio: '/audio/day11/v1.mp3' },
    { word: 'portion', meaning: 'the amount of food served to one person at a meal', example: 'Students often ask how many portions they should cook.', audio: '/audio/day11/v2.mp3' },
    { word: 'flavor', meaning: 'the particular taste of a food or drink', example: 'A little salt and a few lemons bring out rich flavor.', audio: '/audio/day11/v3.mp3' },
    { word: 'snack', meaning: 'a small amount of food that you eat between main meals', example: 'I never buy too many snacks because they cost a lot.', audio: '/audio/day11/v4.mp3' },
    { word: 'prepare', meaning: 'to get food or things ready before cooking or eating', example: 'When I prepare dinner, I keep the recipe simple.', audio: '/audio/day11/v5.mp3' },
    { word: 'balanced', meaning: 'having the right mix of different healthy parts or foods', example: 'A balanced meal gives you vegetables, protein, and energy.', audio: '/audio/day11/v6.mp3' },
    { word: 'waste', meaning: 'to throw away or use more food, money, or time than you need', example: 'A little planning saves money and stops food waste.', audio: '/audio/day11/v7.mp3' },
    { word: 'container', meaning: 'a box, jar, or bowl used to hold or store food', example: 'Rafael keeps a few clean glass containers ready on the table.', audio: '/audio/day11/v8.mp3' },
    { word: 'budget', meaning: 'a plan for how much money you want to spend', example: 'Checking the pantry first helps Yuki stay on budget.', audio: '/audio/day11/v9.mp3' },
  ],

  match: ['ingredient', 'portion', 'flavor', 'snack', 'container', 'budget'],
  matchMeaningOrder: ['container', 'ingredient', 'budget', 'portion', 'snack', 'flavor'],

  text: [
    {
      heading: null,
      text: 'Shopping for groceries and cooking at home sound easy, but choosing how much food to buy takes practice. We asked two home cooks how they keep meals delicious, stay on budget, and avoid wasting food.',
      audio: '/audio/day11/intro.mp3',
    },
    {
      heading: 'Yuki Takahashi, 29, food writer, Pittsburgh',
      text: '\u201CBefore I go to the Saturday market, I always check my pantry and fridge so I do not buy too much food. I usually pick up a few fresh vegetables, some eggs, and a little cooking oil for the week. I never buy too many snacks because they use up my grocery budget quickly. When I prepare dinner, I add just a little salt and a few lemons to bring out rich flavor without using too much butter. Do we need any fancy ingredients for a balanced meal? Not at all! Even a simple bowl of hot broth with some rice and beans feels warm enough on a cold evening, and there is always enough food left for lunch.\u201D',
      audio: '/audio/day11/yuki.mp3',
    },
    {
      heading: 'Rafael Gomes, 35, cooking teacher, Nashville',
      text: '\u201CIn my weekend classes, students often ask two questions: how many portions should I cook, and how much time does it take? Many people make too much pasta or buy too many bags of produce, and then they throw away half of it. My simple habit is keeping a few clean glass containers ready on the kitchen table. If we do not have any extra space in the fridge, we cook smaller portions instead. A little planning saves a lot of money and stops waste. As long as the bowl is big enough and the meal has enough fresh vegetables and beans, everyone leaves the table happy\u2014with delicious leftovers for tomorrow.\u201D',
      audio: '/audio/day11/rafael.mp3',
    },
  ],

  helpfulWords: [
    { word: 'pantry', meaning: 'a small cupboard or room in a kitchen where dry food is stored' },
    { word: 'broth', meaning: 'thin soup made by boiling vegetables, herbs, or meat in water' },
    { word: 'produce', meaning: 'fresh fruits and vegetables sold at a market or grocery store' },
    { word: 'leftovers', meaning: 'extra cooked food saved after a meal to eat later' },
  ],

  trueFalse: [
    { statement: 'Yuki checks her pantry and fridge before shopping so she does not buy too much food.', answer: true, why: '\u201CBefore I go to the Saturday market, I always check my pantry and fridge so I do not buy too much food.\u201D' },
    { statement: 'Yuki thinks you need expensive, fancy ingredients to make a balanced dinner.', answer: false, why: '\u201CDo we need any fancy ingredients for a balanced meal? Not at all!\u201D' },
    { statement: 'Rafael says many people throw away food because they cook too much pasta or buy too many bags of produce.', answer: true, why: '\u201CMany people make too much pasta or buy too many bags of produce, and then they throw away half of it.\u201D' },
    { statement: 'When Rafael does not have any extra space in the fridge, he cooks bigger portions.', answer: false, why: '\u201CIf we do not have any extra space in the fridge, we cook smaller portions instead.\u201D' },
    { statement: 'Rafael keeps a few clean glass containers on the table to store leftovers for the next day.', answer: true, why: '\u201CMy simple habit is keeping a few clean glass containers ready on the kitchen table… with delicious leftovers for tomorrow.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Yuki avoid buying too many snacks at the market?',
      options: [
        'Because they take too much space in her pantry.',
        'Because they use up her grocery budget quickly.',
        'Because she never eats between meals.',
      ],
      answer: 1,
      why: '\u201CI never buy too many snacks because they use up my grocery budget quickly.\u201D',
    },
    {
      question: 'What does Yuki add to bring out rich flavor without using too much butter?',
      options: [
        'A little salt and a few lemons.',
        'Too many bags of produce.',
        'A lot of extra pasta and broth.',
      ],
      answer: 0,
      why: '\u201CWhen I prepare dinner, I add just a little salt and a few lemons to bring out rich flavor without using too much butter.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Countable & Uncountable Nouns + Quantifiers',
    subtitle: 'Match each quantifier to countable plurals (many, a few, too many) or uncountable nouns (much, a little, too much), and place "enough" before nouns but after adjectives.',
    visual: {
      kind: 'quantifiers_scale',
      countableExamples: ['a few lemons', 'too many snacks', 'how many portions?'],
      uncountableExamples: ['a little salt', 'too much butter', 'how much time?'],
      watchOut: [
        { bad: 'too much snacks', good: 'too many snacks' },
        { bad: 'a few salt', good: 'a little salt' },
        { bad: 'enough warm', good: 'warm enough' },
      ],
    },
    rules: {
      A: {
        title: 'Countable vs. Uncountable — many / a few vs. much / a little (+ some / any)',
        formula: 'Countable plural: many / a few  |  Uncountable: much / a little  |  Both: some (+) / any (−, ?)',
        examples: [
          'I pick up a few fresh vegetables, some eggs, and a little cooking oil.',
          'How many portions should I cook, and how much time does it take?',
          'We do not have any extra space. / Do we need any fancy ingredients?',
        ],
        wrongHint: 'Rule A: use many / a few with countable plural nouns (eggs, portions), much / a little with uncountable nouns (salt, time, money), and any in negatives & questions.',
        noticeWrongHint: 'Look again: many / much / a few / a little / some / any match countable vs. uncountable nouns (Rule A).',
      },
      B: {
        title: 'Excess & Right Amount — too many / too much & enough',
        formula: 'too many + plural  |  too much + uncountable  |  enough + NOUN  |  ADJECTIVE + enough',
        examples: [
          'I never buy too many snacks, and I do not buy too much food.',
          'There is always enough food left for lunch. (enough BEFORE a noun)',
          'A bowl of hot broth feels warm enough, and the bowl is big enough. (enough AFTER an adjective)',
        ],
        wrongHint: 'Rule B: use too many + plural, too much + uncountable, enough + noun ("enough food"), and adjective + enough ("warm enough").',
        noticeWrongHint: 'Look again: too much / too many / enough show excess or the right amount (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Common uncountable nouns NEVER take "-s" or "a / an":',
        body: 'Words like food, salt, sugar, butter, rice, pasta, bread, oil, water, broth, money, time, space, information, and advice are uncountable (say "a little rice", NOT "a few rices").',
      },
      {
        lead: 'Remember the two opposite spots for "enough":',
        body: 'Put "enough" BEFORE a noun ("enough containers", "enough time"), but AFTER an adjective ("big enough", "warm enough" — never "enough big").',
      },
    ],
    highlightButton: 'Highlight quantifiers in the text',
    highlightRegex:
      /\b(how much food|too much food|a few fresh vegetables|some eggs|a little cooking oil|too many snacks|a little salt|a few lemons|too much butter|any fancy ingredients|some rice|warm enough|enough food|how many portions|how much time|Many people|too much pasta|too many bags|a few clean glass containers|any extra space|A little planning|a lot of money|big enough|enough fresh vegetables)\b/g,
    noticePrompt: 'Does each sentence focus on Rule A (a few / a little / much / many / some / any) or Rule B (too much / too many / enough)?',
    notice: [
      { sentence: 'I usually pick up a few fresh vegetables and a little cooking oil.', rule: 'A' },
      { sentence: 'I never buy too many snacks because they use up my budget quickly.', rule: 'B' },
      { sentence: 'Do we need any fancy ingredients for a balanced meal?', rule: 'A' },
      { sentence: 'Even a simple bowl of hot broth feels warm enough on a cold evening.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['I never buy too much snacks at the market.', 'I never buy too many snacks at the market.'], answer: 1, rule: 'B' },
      { options: ['Add just a little salt and a few lemons to the broth.', 'Add just a few salt and a little lemons to the broth.'], answer: 0, rule: 'A' },
      { options: ['This bowl is enough big for two portions.', 'This bowl is big enough for two portions.'], answer: 1, rule: 'B' },
      { options: ['How much time does this recipe take?', 'How many time does this recipe take?'], answer: 0, rule: 'A' },
      { options: ['We do not have any extra space in the fridge.', 'We do not have some extra space in the fridge.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the quantifier mistake in each sentence',
    rewriteHint: 'Swap much/many or a few/a little, fix uncountable plurals, or move "enough" to the right place. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Yuki never buys too much snacks at the store.', word: 'fix', answers: ['Yuki never buys too many snacks at the store.'], rule: 'B' },
      { sentence: 'Please add a few salt to the vegetable broth.', word: 'fix', answers: ['Please add a little salt to the vegetable broth.'], rule: 'A' },
      { sentence: 'This simple soup feels enough warm on a cold evening.', word: 'fix', answers: ['This simple soup feels warm enough on a cold evening.'], rule: 'B' },
      { sentence: 'Many people cook too many pasta for dinner.', word: 'fix', answers: ['Many people cook too much pasta for dinner.'], rule: 'B' },
      { sentence: 'Rafael keeps a little glass containers on the table.', word: 'fix', answers: ['Rafael keeps a few glass containers on the table.'], rule: 'A' },
      { sentence: 'How many money does a little planning save?', word: 'fix', answers: ['How much money does a little planning save?'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right quantifier',
    verbFormHint: 'Check whether the noun is countable plural or uncountable, and whether "enough" goes before a noun or after an adjective.',
    verbForm: [
      { before: 'Yuki usually picks up', hint: 'a few / a little', after: 'fresh vegetables at the Saturday market.', answers: ['a few'], rule: 'A' },
      { before: 'She adds just', hint: 'a few / a little', after: 'cooking oil to the pan.', answers: ['a little'], rule: 'A' },
      { before: 'I check my fridge so I do not buy', hint: 'too much / too many', after: 'food.', answers: ['too much'], rule: 'B' },
      { before: 'We do not have', hint: 'some / any', after: 'extra space left on the top shelf.', answers: ['any'], rule: 'A' },
      { before: 'Many shoppers buy', hint: 'too much / too many', after: 'bags of produce and waste half.', answers: ['too many'], rule: 'B' },
      { before: 'Is the glass bowl', hint: 'big / enough', after: 'for tomorrow’s leftovers?', answers: ['big enough'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the market and kitchen questions',
    questionsHint: 'Use "How many" with countable plurals, "How much" with uncountables, "any" in questions, and "enough" cleanly.',
    questionsWrongHint: 'Use "How many" + countable plural, "How much" + uncountable, "any" in standard questions, and "enough" before nouns or after adjectives.',
    questions: [
      { before: '', hint: 'How much / How many', after: 'portions should we cook for four guests?', answers: ['How many'], answerLine: 'Four regular portions are plenty, plus one for leftovers.' },
      { before: '', hint: 'How much / How many', after: 'time does it take to prepare the broth?', answers: ['How much'], answerLine: 'It takes about twenty minutes from start to finish.' },
      { before: 'Do we need', hint: 'some / any', after: 'fancy ingredients for a balanced dinner?', answers: ['any'], answerLine: 'No, simple rice, beans, and vegetables are enough.' },
      { before: 'Do you have', hint: 'containers / enough', after: 'for all the extra food?', answers: ['enough containers'], answerLine: 'Yes, I keep a few clean glass containers ready.' },
      { before: 'Is the soup', hint: 'warm / enough', after: 'to serve right now?', answers: ['warm enough'], answerLine: 'Yes, it is hot and full of rich flavor.' },
    ],
    wordBank: ['ingredient', 'portion', 'flavor', 'waste', 'container', 'budget'],
    vocabGaps: [
      { before: 'Fresh lemon is Yuki’s favorite simple', after: 'for brightening up soup.', answers: ['ingredient'] },
      { before: 'Cooking a smaller', after: 'helps when the fridge is already full.', answers: ['portion'] },
      { before: 'Just a little salt brings out rich', after: 'without needing extra butter.', answers: ['flavor'] },
      { before: 'Checking your pantry before shopping stops food', after: 'every week.', answers: ['waste'] },
      { before: 'Store tonight’s extra rice in a clean glass', after: 'for tomorrow’s lunch.', answers: ['container'] },
      { before: 'Buying fewer snacks makes it much easier to stay on', after: '.', answers: ['budget'] },
    ],
    order: [
      { words: ['a few', 'picks up', 'Yuki', 'fresh vegetables', 'and a little oil'], answer: ['Yuki', 'picks up', 'a few', 'fresh vegetables', 'and a little oil'], end: '.', rule: 'A' },
      { words: ['too many', 'never buy', 'I', 'snacks', 'at the market'], answer: ['I', 'never buy', 'too many', 'snacks', 'at the market'], end: '.', rule: 'B' },
      { words: ['for lunch', 'is always', 'There', 'enough food', 'left'], answer: ['There', 'is always', 'enough food', 'left', 'for lunch'], end: '.', rule: 'B' },
      { words: ['portions', 'How many', 'cook', 'should', 'we'], answer: ['How many', 'portions', 'should', 'we', 'cook'], end: '?', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Grocery Shopping, Meals & Smart Portions',
    topicTitle: 'Grocery Shopping, Meals & Smart Portions',
    goalSummary:
      'Chat for 3–5 short turns about your grocery shopping, favorite meals, and how you avoid food waste. Use at least 3 quantifiers — including BOTH a countable/uncountable quantifier (a few, a little, some, any, many, much) AND "too much / too many" or "enough" — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about grocery shopping, cooking, and smart portions. First question: when you shop for groceries for the week, what do you usually buy—and do you ever end up with too much food or too many snacks?',
    openingAudio: '/audio/day11/coach_open.mp3',
    prompt: 'Chat with your AI coach about grocery shopping, cooking portions, and quantifiers (a few, a little, some, any, too much/many, enough).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. I buy a few fresh vegetables and a little oil, and I avoid too many snacks…',
    grammarRequirement: 'Use at least 3 valid quantifiers — including BOTH Rule A (a few, a little, some, any, many, much) AND Rule B (too much, too many, or enough).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Quantifiers (few/little & too/enough)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'quantifier phrase',
    ideas: [
      'I usually buy a few fresh vegetables, some eggs, and a little cooking oil so I stay on budget.',
      'I try not to buy too many snacks or cook too much pasta, because I hate food waste.',
      'We keep a few glass containers in the kitchen so we always have enough space for leftovers.',
      'When I prepare dinner, a little salt and a few lemons give the meal rich flavor without too much butter.',
    ],
    example:
      'Before I shop for groceries, I check my pantry so I do not buy too much food. I usually pick up a few fresh vegetables, some rice, and a little cooking oil for a balanced week. I avoid buying too many snacks because they hurt my budget. When I prepare dinner, I cook smaller portions and keep a few glass containers ready—as long as the bowl is big enough and the meal has enough flavor, there is zero waste.',
  },
};
