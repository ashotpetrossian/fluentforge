/**
 * Day 67 — "Habits That Keep You Going" (American English, CEFR B1, about 38 minutes).
 * Week 10, Day 4 — Real-World B1 Scenario: Health & Everyday Advice.
 * 100% original text (~255 running words), American spelling, international names only (Claire Laurent, Mateo Alvarez).
 */
import type { LessonDefinition } from './types';

export const DAY_67: LessonDefinition = {
  id: 'day-67',
  day: 67,
  title: 'Habits That Keep You Going',
  cardSubtitle: 'Nutrition, mobility & rest · Advice Modals, Had Better, Be/Get Used To & Verb Patterns',
  grammarTopic: 'Health & Everyday Advice Toolkit: Modals & Had Better + Be/Get Used To & Verb Patterns',
  vocabLead: 'Everyday B1 words for hydration, nutrition, joint mobility, evening wind-down, and preventing burnout. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'hydrate', meaning: 'to drink enough water so your body stays refreshed and alert', example: 'You should hydrate early in the morning instead of waiting until noon.', audio: '/audio/day67/v0.mp3' },
    { word: 'nutrition', meaning: 'getting the vitamins, protein, and healthy foods your body needs each day', example: 'Good everyday nutrition doesn’t have to feel complicated or expensive.', audio: '/audio/day67/v1.mp3' },
    { word: 'mobility', meaning: 'the ability to move your joints and muscles smoothly without stiffness', example: 'Five minutes of gentle morning stretches can improve hip mobility fast.', audio: '/audio/day67/v2.mp3' },
    { word: 'stiffness', meaning: 'a tight, sore feeling in muscles or joints after sitting or heavy exercise', example: 'Avoid sitting for three straight hours if you want to prevent back stiffness.', audio: '/audio/day67/v3.mp3' },
    { word: 'recover', meaning: 'to regain strength and calm energy after hard work, strain, or poor sleep', example: 'Muscles need deep sleep and wholesome meals to recover properly.', audio: '/audio/day67/v4.mp3' },
    { word: 'burnout', meaning: 'deep physical and mental tiredness caused by pushing too hard without rest', example: 'You’d better not skip breaks all week, or burnout will sneak up on you.', audio: '/audio/day67/v5.mp3' },
    { word: 'wholesome', meaning: 'fresh, nourishing, and naturally good for your body and mood', example: 'Claire helps busy parents plan quick, wholesome weekday breakfasts.', audio: '/audio/day67/v6.mp3' },
    { word: 'unplug', meaning: 'to step away from phones and screens so your mind can truly rest', example: 'After two weeks, Mateo got used to unplugging his tablet at nine thirty.', audio: '/audio/day67/v7.mp3' },
    { word: 'wind down', meaning: 'to slow your pace gently in the evening before going to sleep', example: 'Reading ten pages of a novel helps me wind down calmly before bed.', audio: '/audio/day67/v8.mp3' },
    { word: 'well-being', meaning: 'your overall state of physical health, steady mood, and daily comfort', example: 'Small daily habits protect your long-term well-being far better than strict diets.', audio: '/audio/day67/v9.mp3' },
  ],

  match: ['hydrate', 'mobility', 'stiffness', 'burnout', 'unplug', 'wind down'],
  matchMeaningOrder: ['burnout', 'wind down', 'hydrate', 'stiffness', 'unplug', 'mobility'],

  text: [
    {
      heading: null,
      text: 'Talking naturally about health and daily routines takes friendly advice modals, clear warnings with had better, and accurate verb patterns when describing how we adapt to healthier habits.',
      audio: '/audio/day67/intro.mp3',
    },
    {
      heading: 'Claire Laurent, 35, registered dietitian, Madison',
      text: '\u201CMany clients in Madison think better nutrition requires strict rules, yet I remind them they don\u2019t have to overhaul everything overnight. You should start by eating one wholesome meal, like warm oatmeal with berries, and remember to hydrate before your second cup of coffee. When people feel drained after work, I warn them gently: \u2018You\u2019d better not skip lunch at your desk, or afternoon burnout will hit hard.\u2019 Years ago, I used to grab sugary pastries on busy mornings, so I understand how tough change feels. At first it took effort, yet now I am completely used to prepping vegetables on Sunday. I avoid skipping dinner, and I encourage clients to keep choosing simple steps for steady well-being.\u201D',
      audio: '/audio/day67/claire.mp3',
    },
    {
      heading: 'Mateo Alvarez, 30, physical-therapy assistant, Tucson',
      text: '\u201CIn our Tucson clinic, runners and office workers often arrive with tight shoulders or hamstring stiffness. In desert heat, everyone had better drink water with an electrolyte packet after exercising so their muscles can recover safely. Still, you shouldn\u2019t push through sharp pain—instead, try stretching gently for five minutes to build smooth mobility. My patients quickly get used to setting a quiet smartwatch buzz every hour so they remember to stand up. Personally, I decided to unplug at nine o\u2019clock each night to wind down before sleep. Once you get used to protecting your evening rest, your daytime energy and overall well-being improve dramatically.\u201D',
      audio: '/audio/day67/mateo.mp3',
    },
  ],

  helpfulWords: [
    { word: 'oatmeal', meaning: 'a warm breakfast cereal made from rolled oats cooked in water or milk' },
    { word: 'hamstring', meaning: 'the large muscle running down the back of your upper leg' },
    { word: 'electrolyte', meaning: 'a helpful mineral such as sodium or potassium that supports hydration' },
    { word: 'smartwatch', meaning: 'a wearable watch that tracks steps, water goals, and hourly stretch reminders' },
  ],

  trueFalse: [
    { statement: 'Claire tells her clients that they must overhaul all their eating habits overnight.', answer: false, why: '\u201C...I remind them they don\u2019t have to overhaul everything overnight.\u201D' },
    { statement: 'Claire used to grab sugary pastries on busy mornings, but now she is used to prepping vegetables on Sunday.', answer: true, why: '\u201CYears ago, I used to grab sugary pastries on busy mornings... now I am completely used to prepping vegetables on Sunday.\u201D' },
    { statement: 'Mateo advises people exercising in Tucson’s desert heat to drink water with an electrolyte packet so muscles can recover.', answer: true, why: '\u201CIn desert heat, everyone had better drink water with an electrolyte packet after exercising so their muscles can recover safely.\u201D' },
    { statement: 'Mateo recommends pushing through sharp pain during stretches.', answer: false, why: '\u201CStill, you shouldn\u2019t push through sharp pain—instead, try stretching gently for five minutes to build smooth mobility.\u201D' },
    { statement: 'Mateo decided to unplug at nine o’clock every night so he can wind down before sleep.', answer: true, why: '\u201CPersonally, I decided to unplug at nine o\u2019clock each night to wind down before sleep.\u201D' },
  ],

  choice: [
    {
      question: 'What warning does Claire give clients who skip lunch at their desk?',
      options: [
        'That afternoon burnout will hit hard.',
        'That they will lose their smartwatch buzz.',
        'That they must drink three cups of coffee.',
      ],
      answer: 0,
      why: '\u201C\u2018You\u2019d better not skip lunch at your desk, or afternoon burnout will hit hard.\u2019\u201D',
    },
    {
      question: 'How do Mateo’s patients remember to stand up and move during long workdays?',
      options: [
        'By eating oatmeal at nine o’clock each night.',
        'By getting used to a quiet smartwatch buzz every hour.',
        'By running outside during desert midday heat.',
      ],
      answer: 1,
      why: '\u201CMy patients quickly get used to setting a quiet smartwatch buzz every hour so they remember to stand up.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Health & Advice Toolkit — Modals, Had Better, Used To & Verb Patterns',
    subtitle: 'Give practical wellness advice cleanly: pick exact advice and warning forms (Rule A), and match be/get used to + -ing with everyday verb patterns (Rule B).',
    visual: {
      kind: 'health_habits_toolkit',
      cards: [
        { goal: 'Advice & Urgent Warnings', grammar: 'should · don’t have to · had better (not)', example: 'You’d better not skip lunch today.', tone: 'blue' },
        { goal: 'Adapting to New Habits', grammar: 'be / get used to + V-ing / noun', example: 'I’m used to prepping meals on Sunday.', tone: 'green' },
        { goal: 'Verb Patterns (-ing vs. to)', grammar: 'avoid / keep + -ing · decide / remember + to', example: 'Avoid skipping sleep; remember to hydrate.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'You’d better to hydrate early.', good: 'You’d better hydrate early.' },
        { bad: 'You hadn’t better skip lunch.', good: 'You’d better not skip lunch.' },
        { bad: 'I’m used to unplug at nine.', good: 'I’m used to unplugging at nine.' },
        { bad: 'I avoid to sit all afternoon.', good: 'I avoid sitting all afternoon.' },
      ],
    },
    rules: {
      A: {
        title: 'Wellness Advice & Practical Warnings — Should, Don’t Have To & Had Better (Not)',
        formula: 'should / shouldn’t + base  ·  don’t have to + base (optional)  ·  had better (not) + base (NO "to"!)',
        examples: [
          'You should start with one wholesome meal and shouldn’t push through sharp pain.',
          'You don’t have to overhaul your whole routine overnight.',
          'You’d better not skip lunch, or afternoon burnout will hit hard.',
        ],
        wrongHint: 'Rule A: use bare base verbs after "should", "don’t have to", and "had better (not)"—never add "to" after "had better" and never say "hadn’t better".',
        noticeWrongHint: 'Look again: sentences giving recommendations or strong warnings with "should", "don’t have to", or "had better (not)" follow Rule A.',
      },
      B: {
        title: 'Adapting to Routines (Be/Get Used To + -ing) & Verb Patterns (-ing vs. to)',
        formula: 'be / get used to + V-ing (familiar / adapting)  ·  avoid / keep + V-ing  ·  decide / remember / encourage + to + base',
        examples: [
          'I used to grab pastries (past habit), but now I am used to prepping vegetables (familiar now).',
          'Patients quickly get used to setting a quiet smartwatch reminder every hour.',
          'Avoid sitting all afternoon, and remember to hydrate before coffee.',
        ],
        wrongHint: 'Rule B: put "-ing" after "be/get used to" and after "avoid / keep / enjoy", while "decide / plan / remember (a duty)" take "to + base verb".',
        noticeWrongHint: 'Look again: sentences about getting used to a habit ("be/get used to + -ing") or pairing verbs with "-ing" vs. "to + verb" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Keep "used to + base" and "be/get used to + -ing" clearly apart:',
        body: '"I used to stay up late" = a finished past habit. "I’m getting used to winding down at nine" = becoming comfortable with a current routine.',
      },
      {
        lead: 'Put "not" right after "better" in negative warnings:',
        body: 'Say "You’d better not stretch a torn muscle" (NEVER "You hadn’t better" and NEVER "had better to").',
      },
      {
        lead: 'Remember "-ing" verbs vs. "to"-infinitive verbs in health tips:',
        body: 'Use "-ing" after "avoid, keep, enjoy, recommend, finish" ("avoid skipping meals"), and "to + verb" after "decide, plan, promise, manage, remember (to do a task)".',
      },
    ],
    highlightButton: 'Highlight advice modals, had better, used to & verb patterns in the text',
    highlightRegex:
      /\b(don[’']t have to overhaul|should start|remember to hydrate|You[’']d better not skip|used to grab|am completely used to prepping|avoid skipping|keep choosing|had better drink|shouldn[’']t push|get used to setting|remember to stand up|decided to unplug|get used to protecting)\b/g,
    noticePrompt: 'Does each health sentence demonstrate Rule A (Advice Modals / Had Better) or Rule B (Be/Get Used To & Verb Patterns)?',
    notice: [
      { sentence: 'You’d better not skip lunch at your desk, or burnout will hit hard.', rule: 'A' },
      { sentence: 'Now I am completely used to prepping wholesome vegetables on Sunday.', rule: 'B' },
      { sentence: 'You don’t have to overhaul every habit overnight.', rule: 'A' },
      { sentence: 'I decided to unplug at nine o’clock and avoid checking work messages.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['You’d better not skip water breaks in Tucson’s summer heat.', 'You hadn’t better to skip water breaks in Tucson’s summer heat.'], answer: 0, rule: 'A' },
      { options: ['After two weeks, Mateo got used to unplugging his phone at nine.', 'After two weeks, Mateo got used to unplug his phone at nine.'], answer: 0, rule: 'B' },
      { options: ['To protect your back, avoid to sit without a stretch break.', 'To protect your back, avoid sitting without a stretch break.'], answer: 1, rule: 'B' },
      { options: ['You shouldn’t push through sharp hamstring pain during warm-ups.', 'You shouldn’t to push through sharp hamstring pain during warm-ups.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the health-advice or verb-pattern mistake in each line',
    rewriteHint: 'Fix "had better (not) + base", "be/get used to + -ing", and "-ing / to" verb patterns. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'You’d better to drink water with electrolytes after a hot run.', word: 'fix', answers: ["You'd better drink water with electrolytes after a hot run.", 'You had better drink water with electrolytes after a hot run.', 'You’d better drink water with electrolytes after a hot run.'], rule: 'A' },
      { sentence: 'We hadn’t better ignore shoulder stiffness for another week.', word: 'fix', answers: ["We'd better not ignore shoulder stiffness for another week.", 'We had better not ignore shoulder stiffness for another week.', 'We’d better not ignore shoulder stiffness for another week.'], rule: 'A' },
      { sentence: 'You mustn’t overhaul every meal tonight—just pick one easy change.', word: 'fix', answers: ["You don't have to overhaul every meal tonight—just pick one easy change.", 'You do not have to overhaul every meal tonight—just pick one easy change.', 'You don’t have to overhaul every meal tonight—just pick one easy change.'], rule: 'A' },
      { sentence: 'Claire is completely used to prep wholesome oatmeal every morning.', word: 'fix', answers: ['Claire is completely used to prepping wholesome oatmeal every morning.'], rule: 'B' },
      { sentence: 'Mateo avoids to check emails after nine o’clock at night.', word: 'fix', answers: ['Mateo avoids checking emails after nine o’clock at night.', "Mateo avoids checking emails after nine o'clock at night."], rule: 'B' },
      { sentence: 'I decided winding down with a quiet book instead of scrolling.', word: 'fix', answers: ['I decided to wind down with a quiet book instead of scrolling.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each wellness tip with the exact form',
    verbFormHint: 'Use a bare base verb, "-ing", or "to + verb" depending on the structure.',
    verbForm: [
      { before: 'You’d better not', hint: 'skip · warning', after: 'your afternoon stretch break when your neck feels tight.', answers: ['skip'], rule: 'A' },
      { before: 'Busy learners', hint: 'not / have to / cook', after: 'fancy recipes to eat wholesome food.', answers: ["don't have to cook", 'do not have to cook'], rule: 'A' },
      { before: 'After a long hike, everyone should', hint: 'hydrate · base', after: 'steadily before resting.', answers: ['hydrate'], rule: 'A' },
      { before: 'Within a month, my patients get used to', hint: 'stretch · -ing', after: 'their hamstrings for five minutes.', answers: ['stretching'], rule: 'B' },
      { before: 'To prevent burnout, Claire recommends', hint: 'unplug · -ing', after: 'from screens an hour before bed.', answers: ['unplugging'], rule: 'B' },
      { before: 'Always remember', hint: 'pack · to + verb', after: 'a refillable water bottle before leaving home.', answers: ['to pack'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the everyday wellness advice replies',
    questionsHint: 'Add the natural modal, warning, or routine adaptation phrase.',
    questionsWrongHint: 'Check Rule A ("should / had better not + base") and Rule B ("get used to + -ing" / "avoid + -ing").',
    questions: [
      { before: 'My lower back feels tight after desk work—any warning? — You', hint: 'had better not / sit', after: 'for three hours straight without standing up.', answers: ['had better not sit', "'d better not sit"], answerLine: 'You’d better not sit for three hours straight without standing up.' },
      { before: 'Was it hard to stop scrolling at night? — At first, yes, but I', hint: 'get used to / unplug · past', after: 'by nine thirty.', answers: ['got used to unplugging'], answerLine: 'At first, yes, but I got used to unplugging by nine thirty.' },
      { before: 'Do I have to train for an hour every morning? — No, you', hint: 'not / have to / train', after: 'that long—ten minutes helps.', answers: ["don't have to train", 'do not have to train'], answerLine: 'No, you don’t have to train that long—ten minutes helps.' },
      { before: 'What do you avoid before sleep? — I', hint: 'avoid / drink', after: 'strong coffee after three o’clock.', answers: ['avoid drinking'], answerLine: 'I avoid drinking strong coffee after three o’clock.' },
    ],
    wordBank: ['hydrate', 'mobility', 'stiffness', 'burnout', 'unplug', 'wind down'],
    vocabGaps: [
      { before: 'Remember to', after: 'regularly when exercising in warm dry weather.', answers: ['hydrate'] },
      { before: 'Gentle morning yoga improves shoulder and hip', after: 'gradually.', answers: ['mobility'] },
      { before: 'Standing up every hour prevents neck and back', after: 'at work.', answers: ['stiffness'] },
      { before: 'Skipping meals and rest breaks for weeks often leads to', after: '.', answers: ['burnout'] },
      { before: 'Many adults feel calmer once they', after: 'from work phones at nine o’clock.', answers: ['unplug'] },
      { before: 'Warm herbal tea and a novel help me', after: 'peacefully before bed.', answers: ['wind down'] },
    ],
    order: [
      { words: ['skip lunch', 'You’d better', 'at your desk', 'not'], answer: ['You’d better', 'not', 'skip lunch', 'at your desk'], end: '.', rule: 'A' },
      { words: ['overhaul', 'everything overnight', 'don’t have to', 'You'], answer: ['You', 'don’t have to', 'overhaul', 'everything overnight'], end: '.', rule: 'A' },
      { words: ['prepping meals', 'is used to', 'on Sunday', 'Claire'], answer: ['Claire', 'is used to', 'prepping meals', 'on Sunday'], end: '.', rule: 'B' },
      { words: ['to unplug', 'before bedtime', 'decided', 'Mateo'], answer: ['Mateo', 'decided', 'to unplug', 'before bedtime'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Chat: Everyday Habits That Keep Your Energy Steady',
    topicTitle: 'Everyday Habits That Keep Your Energy Steady',
    goalSummary:
      'Have a helpful 3–5 turn conversation about healthy habits, avoiding burnout, and giving practical advice to a busy friend. Use at least 3 Day 67 forms — including BOTH Rule A (should / don’t have to / had better not) AND Rule B (be/get used to + -ing / verb patterns) — plus 2 lesson words.',
    openingMessage:
      'Hi! Suppose a busy friend tells you they feel stiff and exhausted every evening from staring at screens all day. What practical health habits have you gotten used to—and what friendly advice or warning would you give them?',
    openingAudio: '/audio/day67/coach_open.mp3',
    prompt: 'Share practical wellness advice (Rule A) and describe healthy habits you are used to keeping (Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak your advice, e.g. You’d better not skip breaks, and I got used to unplugging at nine...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (advice modals / had better) AND Rule B (be/get used to + -ing / verb patterns).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Health advice & habit patterns',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'health-advice form',
    ideas: [
      'You’d better not skip lunch or stay glued to your desk all afternoon, or stiffness and burnout will catch up fast.',
      'You don’t have to do an intense workout—just remember to hydrate and try stretching for five minutes.',
      'After two weeks, I got used to unplugging my phone at nine so I can wind down and recover before bed.',
    ],
    example:
      'First, you don’t have to change your whole schedule overnight, but you’d better not skip afternoon water breaks or burnout will sneak up fast. Personally, I avoid checking work messages after dinner, and now I am completely used to unplugging at nine thirty to wind down. If you remember to hydrate and add five minutes of morning mobility stretches, your well-being will improve quickly.',
  },
};
