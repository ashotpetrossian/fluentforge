/**
 * Day 34 — "Stop Talking vs. Stop to Talk" (American English, B1, about 39 minutes).
 * Week 5, Day 6. 100% original text (~255 running words, upper-B1 length),
 * American spelling, international names only (Beatrice Okafor, Simon Novak).
 */
import type { LessonDefinition } from './types';

export const DAY34: LessonDefinition = {
  id: 'day-34',
  day: 34,
  title: 'Stop Talking vs. Stop to Talk',
  cardSubtitle: 'Mindful habits & trail wisdom · Meaning-Changing Verbs (remember / forget / stop / try + -ing vs. + to)',
  grammarTopic: 'Meaning-Changing Verb Patterns: remember / forget / stop / try + -ing vs. + to-infinitive',
  vocabLead: 'Clear B1 words for building mindful rituals, testing practical methods, fighting distractions, and staying focused outdoors or at work. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'experiment', meaning: 'to test out a new habit, method, or idea to see if it works well', example: 'Beatrice invites clients to experiment with a screen-free morning ritual.', audio: '/audio/day34/v0.mp3' },
    { word: 'method', meaning: 'a practical, step-by-step technique for solving a problem or reaching a goal', example: 'Trying a short breathing method before meetings calmed her nerves fast.', audio: '/audio/day34/v1.mp3' },
    { word: 'recall', meaning: 'to bring a past experience or image clearly back into your memory', example: 'Simon can still recall seeing his very first sunrise over the Montana ridge.', audio: '/audio/day34/v2.mp3' },
    { word: 'pause', meaning: 'to stop briefly for a moment so you can rest, check, or notice something', example: 'Every two miles, hikers stop to pause and drink warm tea from a thermos.', audio: '/audio/day34/v3.mp3' },
    { word: 'strive', meaning: 'to make a steady, determined effort toward a demanding goal', example: 'Good guides strive to keep every beginner confident on steep trails.', audio: '/audio/day34/v4.mp3' },
    { word: 'distraction', meaning: 'anything noisy or urgent that pulls your attention away from your focus', example: 'Turning off chat alerts removes the biggest afternoon distraction.', audio: '/audio/day34/v5.mp3' },
    { word: 'ritual', meaning: 'a meaningful personal routine repeated calmly in the same way each day', example: 'Stretching for five minutes at sunrise became Beatrice’s favorite daily ritual.', audio: '/audio/day34/v6.mp3' },
    { word: 'effective', meaning: 'producing a real, helpful result without wasted effort', example: 'Leaving your phone in another room is a surprisingly effective sleep trick.', audio: '/audio/day34/v7.mp3' },
    { word: 'quit', meaning: 'to give up or stop doing a habit or activity completely', example: 'Once he quit drinking late-night caffeine, he woke up feeling clear-headed.', audio: '/audio/day34/v8.mp3' },
    { word: 'intend', meaning: 'to plan or aim deliberately to carry out a specific action', example: 'I always intend to pack my headlamp first before zipping the backpack.', audio: '/audio/day34/v9.mp3' },
  ],

  match: ['experiment', 'recall', 'strive', 'distraction', 'ritual', 'effective'],
  matchMeaningOrder: ['ritual', 'effective', 'experiment', 'distraction', 'recall', 'strive'],

  text: [
    {
      heading: null,
      text: 'Usually "-ing" and "to" are just grammar rules—yet after four everyday verbs ("remember", "forget", "stop", and "try"), switching the ending changes the ENTIRE meaning! "Stop drinking coffee" means you quit, while "stop to drink coffee" means you pause for a cup.',
      audio: '/audio/day34/intro.mp3',
    },
    {
      heading: 'Beatrice Okafor, 31, wellness coach, Baltimore',
      text: '\u201CWhen stressed clients visit my coaching studio in Baltimore, they often strive to fix ten habits in one week and burn out fast. I ask them to experiment with one effective method instead. If you struggle to sleep, try turning off screens at nine—don’t just try to force your eyes shut! One client finally stopped drinking late-afternoon caffeine, and within days her energy soared. Yet healthy pauses matter too: every afternoon at three, I stop to stretch by the window and escape every digital distraction. I still remember feeling exhausted five years ago before I built this quiet ritual, so now I always remember to breathe before answering my phone.\u201D',
      audio: '/audio/day34/beatrice.mp3',
    },
    {
      heading: 'Simon Novak, 39, mountain guide, Bozeman',
      text: '\u201CUp in the Montana Rockies near Bozeman, small details on my laminated checklist keep hikers safe and smiling. I will never forget seeing a golden eagle glide past our first group—I still recall that crisp morning clearly! Still, memory works two ways: before we leave the trailhead, I never forget to check everyone’s water bottle and wool layers. Halfway up a steep climb, beginners often intend to rush straight to the top without a break. Instead, we pause and stop to pour hot ginger tea from a steel thermos. When altitude slows your pace, try taking slower, rhythmic steps—if you try to sprint uphill, you’ll quit before noon!\u201D',
      audio: '/audio/day34/simon.mp3',
    },
  ],

  helpfulWords: [
    { word: 'thermos', meaning: 'an insulated metal bottle that keeps tea, coffee, or soup hot for hours' },
    { word: 'checklist', meaning: 'a written list of essential steps or items you tick off before starting' },
    { word: 'trailhead', meaning: 'the marked starting point where a hiking trail begins' },
    { word: 'caffeine', meaning: 'the natural stimulant in coffee, black tea, and energy drinks that keeps you alert' },
  ],

  trueFalse: [
    { statement: 'Beatrice encourages stressed clients to change ten habits all at once in a single week.', answer: false, why: '\u201C...they often strive to fix ten habits in one week and burn out fast. I ask them to experiment with one effective method instead.\u201D' },
    { statement: 'Beatrice’s client quit late-afternoon caffeine and quickly felt her energy rise.', answer: true, why: '\u201COne client finally stopped drinking late-afternoon caffeine, and within days her energy soared.\u201D' },
    { statement: 'Every afternoon at three, Beatrice pauses her work in order to stretch by the window.', answer: true, why: '\u201C...every afternoon at three, I stop to stretch by the window and escape every digital distraction.\u201D' },
    { statement: 'Simon often forgets to check hikers’ water bottles and wool layers before leaving the trailhead.', answer: false, why: '\u201C...before we leave the trailhead, I never forget to check everyone’s water bottle and wool layers.\u201D' },
    { statement: 'Simon suggests experimenting with slower, rhythmic steps when altitude slows hikers down.', answer: true, why: '\u201CWhen altitude slows your pace, try taking slower, rhythmic steps—if you try to sprint uphill, you’ll quit before noon!\u201D' },
  ],

  choice: [
    {
      question: 'What is the difference between Beatrice’s two "try" tips about sleep?',
      options: [
        '"Try turning off screens" is a practical experiment; "try to force your eyes shut" is a difficult effort.',
        '"Try turning off screens" refers to a past memory; "try to force" means quitting a habit.',
        'Both phrases have the exact same meaning in American English.',
      ],
      answer: 0,
      why: '\u201CIf you struggle to sleep, try turning off screens at nine—don’t just try to force your eyes shut!\u201D',
    },
    {
      question: 'Why does Simon’s group stop halfway up a steep climb?',
      options: [
        'Because they quit hiking altogether.',
        'In order to pour hot ginger tea from a steel thermos and take a calm break.',
        'Because they forgot where the trailhead was located.',
      ],
      answer: 1,
      why: '\u201CInstead, we pause and stop to pour hot ginger tea from a steel thermos.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Meaning-Changing Verbs (remember / forget / stop / try + -ing vs. + to)',
    subtitle: 'After "remember", "forget", "stop", and "try", choosing "-ing" or "to + verb" completely changes what actually happened!',
    visual: {
      kind: 'verb_meaning_split',
      rows: [
        { verb: 'remember', ingMeaning: '+ -ing = past memory (remember feeling tired)', toMeaning: '+ to = task to do (remember to breathe)' },
        { verb: 'forget', ingMeaning: '+ -ing = past memory (never forget seeing it)', toMeaning: '+ to = miss a duty (forgot to pack water)' },
        { verb: 'stop', ingMeaning: '+ -ing = quit habit (stopped drinking coffee)', toMeaning: '+ to = pause for (stopped to pour hot tea)' },
        { verb: 'try', ingMeaning: '+ -ing = experiment (try taking slow steps)', toMeaning: '+ to = hard effort (try to sprint uphill)' },
      ],
      watchOut: [
        { bad: 'She stopped to drink caffeine. (quit)', good: 'She stopped drinking caffeine.' },
        { bad: 'I forgot checking my list! (duty)', good: 'I forgot to check my list!' },
        { bad: 'We stopped pouring tea. (pause)', good: 'We stopped to pour hot tea.' },
        { bad: 'Try to turn off screens. (test tip)', good: 'Try turning off screens at nine.' },
      ],
    },
    rules: {
      A: {
        title: 'remember / forget / stop — Past Memory & Quitting (-ing) vs. Task & Pausing (+ to)',
        formula: 'remember / forget + -ing (past memory) vs. + to (duty)   ·   stop + -ing (quit) vs. stop + to (pause in order to)',
        examples: [
          'I still remember feeling exhausted five years ago. (past memory)  vs.  Remember to breathe! (task)',
          'I will never forget seeing that golden eagle. (past memory)  vs.  Never forget to check water bottles! (duty)',
          'She stopped drinking caffeine. (quit!)  vs.  We stopped to pour hot tea. (paused in order to pour tea!)',
        ],
        wrongHint: 'Rule A: use "-ing" for a past memory (remember/forget) or quitting a habit (stop); use "to + verb" for a duty/task or pausing in order to do something.',
        noticeWrongHint: 'Look again: meaning shifts with "remember", "forget", or "stop" follow Rule A.',
      },
      B: {
        title: 'try + -ing (Experiment / Solution) vs. try + to (Make a Difficult Effort)',
        formula: 'try + -ing = test an idea to see if it helps   ·   try + to + verb = attempt something challenging',
        examples: [
          'If you can’t sleep, try turning off screens at nine. (helpful experiment)',
          'When altitude slows you down, try taking slower, rhythmic steps. (practical test)',
          'Don’t try to force your eyes shut or try to sprint uphill! (hard effort)',
        ],
        wrongHint: 'Rule B: use "try + -ing" when suggesting a practical experiment to test; use "try + to + verb" when talking about making an effort on something hard.',
        noticeWrongHint: 'Look again: contrasts between experimenting ("try + -ing") and making a hard effort ("try + to") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Quick test for "stop + to": replace "to" with "in order to"!',
        body: '"We stopped (in order) to pour tea" makes total sense → pause! "She stopped (in order) to drink caffeine" means she paused to drink it—NOT that she quit! To say she quit, you MUST say "stopped drinking".',
      },
      {
        lead: 'Think of a camera vs. a checklist for "remember / forget":',
        body: '"-ing" is like replaying a video already in your head ("I’ll never forget seeing that eagle"). "to + verb" is an item on your to-do checklist ("Don’t forget to pack your thermos!").',
      },
    ],
    highlightButton: 'Highlight meaning-changing verb patterns in the text',
    highlightRegex:
      /\b((?:try|trying) (?:turning off|to force|taking|to sprint)|(?:stopped|stop) (?:drinking|to drink|to stretch|to pour)|remember (?:feeling|to breathe)|forget (?:seeing|to check))\b/gi,
    noticePrompt: 'Does each sentence demonstrate Rule A (remember / forget / stop meaning shift) or Rule B (try + -ing experiment vs. try + to effort)?',
    notice: [
      { sentence: 'Every afternoon at three, Beatrice stops to stretch beside the sunny window.', rule: 'A' },
      { sentence: 'If you struggle to fall asleep, try turning off bright screens at nine.', rule: 'B' },
      { sentence: 'I will never forget seeing a golden eagle glide past our first trail group.', rule: 'A' },
      { sentence: 'Beginners often try to sprint uphill before their lungs adjust to the altitude.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['To sleep better, she finally stopped to drink late-afternoon caffeine.', 'To sleep better, she finally stopped drinking late-afternoon caffeine.'], answer: 1, rule: 'A' },
      { options: ['Halfway up the trail, we stopped to pour hot ginger tea from the thermos.', 'Halfway up the trail, we stopped pouring hot ginger tea from the thermos.'], answer: 0, rule: 'A' },
      { options: ['Before leaving the trailhead, remember to check everyone’s water bottle.', 'Before leaving the trailhead, remember checking everyone’s water bottle.'], answer: 0, rule: 'A' },
      { options: ['Can’t focus at 3 PM? Try stepping outside for five minutes of fresh air.', 'Can’t focus at 3 PM? Try to step outside for five minutes of fresh air.'], answer: 0, rule: 'B' },
      { options: ['The steep path was icy, so we tried climbing it, yet our boots slipped.', 'The steep path was icy, so we tried to climb it, yet our boots slipped.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the "-ing" or "to" verb pattern to match the intended meaning',
    rewriteHint: 'Check the clue in parentheses (quit vs. pause, memory vs. duty, experiment vs. hard effort). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'He stopped to drink soda last January. (meaning: he quit)', word: 'fix', answers: ['He stopped drinking soda last January.'], rule: 'A' },
      { sentence: 'We stopped checking our map at the fork. (meaning: we paused in order to check)', word: 'fix', answers: ['We stopped to check our map at the fork.'], rule: 'A' },
      { sentence: 'Oops, I forgot packing my steel thermos! (meaning: I failed to do the task)', word: 'fix', answers: ['Oops, I forgot to pack my steel thermos!'], rule: 'A' },
      { sentence: 'I will never forget to see that Montana sunrise! (meaning: vivid past memory)', word: 'fix', answers: ['I will never forget seeing that Montana sunrise!'], rule: 'A' },
      { sentence: 'If your eyes ache, try to lower your screen brightness. (meaning: easy experiment)', word: 'fix', answers: ['If your eyes ache, try lowering your screen brightness.'], rule: 'B' },
      { sentence: 'He tried lifting the frozen trail gate, yet it wouldn’t budge. (meaning: hard physical effort)', word: 'fix', answers: ["He tried to lift the frozen trail gate, yet it wouldn't budge.", 'He tried to lift the frozen trail gate, yet it would not budge.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with "-ing" or "to + verb"',
    verbFormHint: 'Use the meaning clue carefully: memory/quit/experiment → -ing; duty/pause/hard effort → to + verb.',
    verbForm: [
      { before: 'I still remember', hint: 'feel · past memory', after: 'completely exhausted before I built a calm morning ritual.', answers: ['feeling'], rule: 'A' },
      { before: 'Please remember', hint: 'pack · task', after: 'an extra wool layer before we meet at the trailhead.', answers: ['to pack'], rule: 'A' },
      { before: 'After switching to herbal tea, she stopped', hint: 'drink · quit', after: 'espresso after lunch.', answers: ['drinking'], rule: 'A' },
      { before: 'At three o’clock, Beatrice stops', hint: 'stretch · pause for', after: 'by the open studio window.', answers: ['to stretch'], rule: 'A' },
      { before: 'When altitude slows your legs, try', hint: 'take · experiment', after: 'shorter, rhythmic steps.', answers: ['taking'], rule: 'B' },
      { before: 'I tried', hint: 'open · hard effort', after: 'the rusted thermos lid, yet my hands were too cold.', answers: ['to open'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete each practical coaching or trail reply',
    questionsHint: 'Choose "-ing" or "to + verb" so the sentence matches the exact real-world situation.',
    questionsWrongHint: 'Ask: is it a past memory / quitting / testing an idea (-ing), OR a checklist task / pausing for a purpose / difficult attempt (to + verb)?',
    questions: [
      { before: 'I can’t fall asleep at night. — Try', hint: 'read · experiment', after: 'a paper book instead of scrolling.', answers: ['reading'], answerLine: 'Try reading a paper book instead of scrolling.' },
      { before: 'Why did you pull over near the bridge? — We stopped', hint: 'take · pause for', after: 'a photo of the mist.', answers: ['to take'], answerLine: 'We stopped to take a photo of the mist.' },
      { before: 'Did you bring the laminated checklist? — Oh no, I forgot', hint: 'grab · task', after: 'it off the counter!', answers: ['to grab'], answerLine: 'Oh no, I forgot to grab it off the counter!' },
      { before: 'Do you still drink three coffees a day? — No, I stopped', hint: 'have · quit', after: 'caffeine after noon.', answers: ['having', 'drinking'], answerLine: 'No, I stopped having caffeine after noon.' },
      { before: 'Did you reach the ridge in the wind? — We tried', hint: 'reach · hard effort', after: 'it, yet the gusts pushed us back.', answers: ['to reach'], answerLine: 'We tried to reach it, yet the gusts pushed us back.' },
    ],
    wordBank: ['experiment', 'recall', 'strive', 'distraction', 'ritual', 'effective'],
    vocabGaps: [
      { before: 'Beatrice encourages clients to', after: 'with one tiny evening habit for seven days.', answers: ['experiment'] },
      { before: 'Simon can clearly', after: 'the moment a golden eagle glided past his trail group.', answers: ['recall'] },
      { before: 'Instead of rushing, thoughtful hikers', after: 'to keep a steady, safe pace.', answers: ['strive'] },
      { before: 'Putting your phone in another room removes a major', after: 'during study hour.', answers: ['distraction'] },
      { before: 'Pouring warm ginger tea halfway up the climb is Simon’s favorite', after: '.', answers: ['ritual'] },
      { before: 'Turning off bright screens at nine proved a surprisingly', after: 'method for deeper sleep.', answers: ['effective'] },
    ],
    order: [
      { words: ['drinking', 'She finally', 'after lunch', 'stopped', 'caffeine'], answer: ['She finally', 'stopped', 'drinking', 'caffeine', 'after lunch'], end: '.', rule: 'A' },
      { words: ['to pour', 'Halfway up,', 'hot ginger tea', 'we stopped'], answer: ['Halfway up,', 'we stopped', 'to pour', 'hot ginger tea'], end: '.', rule: 'A' },
      { words: ['taking', 'Try', 'on steep trails', 'slower steps'], answer: ['Try', 'taking', 'slower steps', 'on steep trails'], end: '.', rule: 'B' },
      { words: ['to force', 'shut at midnight', 'Don’t try', 'your eyes'], answer: ['Don’t try', 'to force', 'your eyes', 'shut at midnight'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Mindful Habits & Practical Advice',
    topicTitle: 'Mindful Habits & Practical Advice',
    goalSummary:
      'Talk over 3–5 turns about focus habits you have quit, daily pauses you protect, unforgettable memories, and experiments that actually help. Use at least 3 Day 34 forms — including BOTH Rule A (remember / forget / stop + -ing vs. + to) AND Rule B (try + -ing vs. try + to) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice four verbs where "-ing" and "to" completely change the meaning: remember, forget, stop, and try! First question: what is one distraction you stopped doing—or tried changing—and what daily break do you stop to take so you stay sharp?',
    openingAudio: '/audio/day34/coach_open.mp3',
    prompt: 'Share your focus habits and tips with your AI coach using remember / forget / stop + -ing vs. + to and try + -ing vs. try + to.',
    intent: 'present_routine',
    placeholder: 'Type or speak your answer, e.g. I stopped checking email late at night, and now I try reading a short chapter instead!',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (remember / forget / stop + -ing vs. + to) AND Rule B (try + -ing vs. try + to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Verb + -ing vs. + to',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'meaning-changing verb pattern',
    ideas: [
      'I stopped drinking late caffeine last year, and every afternoon I stop to stretch for five minutes.',
      'Whenever distractions pull my focus away, I try putting my phone in another room—it is an effective method!',
      'I will never forget feeling burned out during finals, so now I always remember to pause before rushing.',
      'Instead of trying to finish ten goals in one day, try experimenting with one calm morning ritual.',
    ],
    example:
      'Last autumn I realized phone notifications were my biggest distraction, so I stopped checking messages after nine o’clock! At first I tried to force myself to focus with willpower alone, yet that method never felt effective. Then a mentor told me, "Try leaving your phone in the hallway before dinner"—and that tiny experiment changed everything! Now every afternoon at three, I stop to walk outside and clear my head. I still remember feeling drained every Monday, so I never forget to protect that simple ritual.',
  },
};
