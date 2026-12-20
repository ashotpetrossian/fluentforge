/**
 * Day 47 — "Hard Work or Hardly Working?" (American English, CEFR B1, about 38 minutes).
 * Week 7, Day 5. 100% original text (~252 running words), American spelling,
 * international names only (Camila Reyes, Gavin Patel), zero vocabulary
 * overlap with Days 1–46.
 */
import type { LessonDefinition } from './types';

export const DAY_47: LessonDefinition = {
  id: 'day-47',
  day: 47,
  title: 'Hard Work or Hardly Working?',
  cardSubtitle: 'Kitchen & sports craft · Adverbs of Manner, Position & Tricky Pairs (good / well, hard / hardly, late / lately, fast)',
  grammarTopic: 'Adverbs of Manner, Word Order & Tricky Pairs (good/well, hard/hardly, late/lately, fast)',
  vocabLead: 'Hands-on B1 words for cooking techniques, baking dough, fast court sports, and describing how smoothly people perform a craft. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'slice', meaning: 'to cut bread, fruit, or vegetables into thin, flat, even pieces with a knife', example: 'Camila teaches beginners to slice apples evenly without rushing.', audio: '/audio/day47/v0.mp3' },
    { word: 'whisk', meaning: 'to beat eggs, cream, or batter rapidly with a wire tool to blend in air', example: 'Whisk the pancake batter smoothly so no dry lumps remain.', audio: '/audio/day47/v1.mp3' },
    { word: 'knead', meaning: 'to press, fold, and stretch bread dough steadily with your hands', example: 'If you knead the dough patiently, the baked crust turns wonderfully crisp.', audio: '/audio/day47/v2.mp3' },
    { word: 'sprinkle', meaning: 'to scatter small drops, flakes, or grains lightly across food', example: 'Sprinkle sea salt gently across the warm bread right before serving.', audio: '/audio/day47/v3.mp3' },
    { word: 'sprint', meaning: 'to run at your highest speed for a short burst on a track or court', example: 'Gavin reminds young players to sprint fast toward short drop shots.', audio: '/audio/day47/v4.mp3' },
    { word: 'dribble', meaning: 'to bounce a basketball or guide a soccer ball with quick taps while moving', example: 'She can dribble the ball cleanly while keeping her head up.', audio: '/audio/day47/v5.mp3' },
    { word: 'serve', meaning: 'to start a tennis or volleyball rally by hitting the ball over the net', example: 'He serves well because he practices his toss hard every morning.', audio: '/audio/day47/v6.mp3' },
    { word: 'nimble', meaning: 'quick, light, and accurate in movement on your feet or with your hands', example: 'Nimble footwork lets tennis players reach wide corners effortlessly.', audio: '/audio/day47/v7.mp3' },
    { word: 'crisp', meaning: 'pleasantly firm, fresh, and lightly crunchy when you bite into it', example: 'Good timing gives homemade tart shells a crisp golden edge.', audio: '/audio/day47/v8.mp3' },
    { word: 'grip', meaning: 'the firm, controlled way your hand holds a knife handle, racket, or bar', example: 'Keep a relaxed grip on your racket so your wrist moves smoothly.', audio: '/audio/day47/v9.mp3' },
  ],

  match: ['slice', 'whisk', 'knead', 'sprint', 'nimble', 'grip'],
  matchMeaningOrder: ['nimble', 'grip', 'slice', 'knead', 'whisk', 'sprint'],

  text: [
    {
      heading: null,
      text: 'Adverbs of manner tell us HOW someone does an action. Most end in -ly and go after the verb and object, yet tricky pairs like good/well, hard/hardly, late/lately, and fast follow special rules.',
      audio: '/audio/day47/intro.mp3',
    },
    {
      heading: 'Camila Reyes, 28, pastry instructor, San Antonio',
      text: '\u201CIn my San Antonio baking classes, students often work hard yet still wonder why their tarts turn out uneven. Good pastry starts with a relaxed grip and calm habits. I remind everyone to slice apples evenly, whisk the batter smoothly, and knead bread dough steadily until it feels elastic. You should never rush the oven, or you can hardly expect a crisp crust! Lately I\u2019ve been teaching evening classes, and a few busy commuters arrive late after downtown traffic. Even after a tiring shift, taking five calm minutes to weigh flour accurately changes the whole loaf. Still, once they sprinkle toasted oats lightly on top, they bake remarkably well.\u201D',
      audio: '/audio/day47/camila.mp3',
    },
    {
      heading: 'Gavin Patel, 34, youth tennis coach, Raleigh',
      text: '\u201CCoaching junior players in Raleigh means fixing small technique habits early. Kids think swinging wildly hits the ball harder, so I tell them to hold the racket grip lightly and move fast with nimble footwork. Before matches, we warm up by dribbling a soccer ball cleanly across the grass so everyone stays balanced. Good habits grow quickly when players watch the ball closely and breathe calmly between points. Lately our twelve-year-old team has trained hard every afternoon, and they hardly ever miss a first serve now. If a player sprints fast toward the net and reads the bounce well, even a late rally becomes fun.\u201D',
      audio: '/audio/day47/gavin.mp3',
    },
  ],

  helpfulWords: [
    { word: 'dough', meaning: 'a soft, thick mixture of flour and liquid shaped and baked into bread or pastry' },
    { word: 'racket', meaning: 'a lightweight oval frame with tight strings used to strike a tennis ball' },
    { word: 'batter', meaning: 'a smooth, pourable liquid mixture baked into pancakes, waffles, or cakes' },
    { word: 'footwork', meaning: 'the quick, balanced way an athlete places and shifts their feet during play' },
  ],

  trueFalse: [
    { statement: 'Camila tells her pastry students to hold their tools with a tight, stiff grip.', answer: false, why: '\u201CGood pastry starts with a relaxed grip and calm habits.\u201D' },
    { statement: 'Camila warns that if you rush the oven, you can hardly expect a crisp crust.', answer: true, why: '\u201CYou should never rush the oven, or you can hardly expect a crisp crust!\u201D' },
    { statement: 'Because Camila teaches evening classes lately, a few commuters arrive late after traffic.', answer: true, why: '\u201CLately I\u2019ve been teaching evening classes, and a few busy commuters arrive late after downtown traffic.\u201D' },
    { statement: 'Gavin tells young players that swinging wildly is the best way to serve harder.', answer: false, why: '\u201CKids think swinging wildly hits the ball harder, so I tell them to hold the racket grip lightly and move fast with nimble footwork.\u201D' },
    { statement: 'Gavin’s twelve-year-old team has trained hard lately and hardly ever misses a first serve.', answer: true, why: '\u201CLately our twelve-year-old team has trained hard every afternoon, and they hardly ever miss a first serve now.\u201D' },
  ],

  choice: [
    {
      question: 'Why does Gavin have his tennis players dribble a soccer ball before matches?',
      options: [
        'So everyone stays balanced before stepping onto the court.',
        'Because they arrived late and forgot their rackets.',
        'To practice swinging wildly near the net.',
      ],
      answer: 0,
      why: '\u201CBefore matches, we warm up by dribbling a soccer ball cleanly across the grass so everyone stays balanced.\u201D',
    },
    {
      question: 'According to Camila, how do her students bake once they sprinkle toasted oats lightly on top?',
      options: [
        'They hardly finish on time.',
        'They bake remarkably well.',
        'They slice their bread too fast.',
      ],
      answer: 1,
      why: '\u201CStill, once they sprinkle toasted oats lightly on top, they bake remarkably well.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Adverbs of Manner, Position & Tricky Pairs',
    subtitle: 'Place manner adverbs AFTER the verb + object (Rule A), and master the tricky meaning splits: good vs. well, hard vs. hardly, late vs. lately, and fast (Rule B)!',
    visual: {
      kind: 'adverbs_tricky_pairs',
      pairs: [
        { adj: 'good (adj)', adv: 'well (adv)', note: 'a good baker · bakes well' },
        { adj: 'hard (effort)', adv: 'hardly (almost not)', note: 'trains hard · hardly misses' },
        { adj: 'late (not on time)', adv: 'lately (recently)', note: 'arrives late · teaching lately' },
        { adj: 'fast (adj/adv)', adv: 'fast (no -ly!)', note: 'fast sprints · sprints fast' },
      ],
      positionExample: 'Verb + Object + Adverb: "She slices apples evenly." (NOT "slices evenly apples")',
      watchOut: [
        { bad: 'She cooks very good every day.', good: 'She cooks very well every day.' },
        { bad: 'He trained hardly all season.', good: 'He trained hard all season.' },
        { bad: 'She slices evenly the apples.', good: 'She slices the apples evenly.' },
        { bad: 'Gavin sprints fastly on court.', good: 'Gavin sprints fast on court.' },
      ],
    },
    rules: {
      A: {
        title: 'Adverbs of Manner (-ly & Irregular) + Correct Word Order',
        formula: 'Verb + (Direct Object) + Adverb of Manner   — NEVER split the verb and its object!',
        examples: [
          'Camila teaches students to slice apples evenly and whisk the batter smoothly.',
          'Hold the racket grip lightly and move fast with nimble footwork.',
          'They warm up by dribbling a soccer ball cleanly across the grass.',
        ],
        wrongHint: 'Rule A: put the manner adverb AFTER the verb AND its object ("slice apples evenly", NEVER "slice evenly apples"), and remember "fast" NEVER adds "-ly"!',
        noticeWrongHint: 'Look again: forming manner adverbs ("evenly / smoothly / fast") and placing them after verb + object is Rule A.',
      },
      B: {
        title: 'Tricky Meaning Pairs — good / well, hard / hardly, late / lately',
        formula: 'good + noun  vs.  verb + well  |  hard = big effort  vs.  hardly = almost not  |  late = tardy  vs.  lately = recently',
        examples: [
          'Good pastry takes patience, and her evening students bake remarkably well.',
          'Our team trained hard every afternoon, so they hardly ever miss a serve.',
          'Lately I’ve taught evening classes, and a few commuters arrive late.',
        ],
        wrongHint: 'Rule B: use "well" (not "good") after action verbs, "hard" for effort ("hardly" = almost not!), and "late" for time ("lately" = recently)!',
        noticeWrongHint: 'Look again: choosing between "good/well", "hard/hardly", and "late/lately" by exact meaning is Rule B.',
      },
    },
    notes: [
      {
        lead: '"Hardly" is already negative — never add "not":',
        body: '"Hardly" means "almost not at all", so it goes BEFORE the main verb: "I can hardly expect a crisp crust" · "They hardly ever miss". Saying "didn’t hardly" is a double negative.',
      },
      {
        lead: 'Linking verbs (be / taste / smell / feel / look) still take adjectives!',
        body: 'Action verbs take adverbs ("She cooks well", "He runs fast"), whereas linking verbs describe the subject with an adjective ("The tart tastes good", "The crust feels crisp").',
      },
      {
        lead: 'Spelling check for -ly adverbs:',
        body: 'Adjectives ending in consonant + y change to -ily ("steady → steadily", "easy → easily"), while "gentle → gently" and "fast / hard / late" keep the same form with NO "-ly".',
      },
    ],
    highlightButton: 'Highlight manner adverbs & tricky pairs in the text',
    highlightRegex:
      /\b(work hard|slice apples evenly|whisk the batter smoothly|knead bread dough steadily|hardly expect|Lately|arrive late|sprinkle toasted oats lightly|bake remarkably well|swinging wildly|lightly|move fast|dribbling a soccer ball cleanly|trained hard|hardly ever miss|sprints fast|reads the bounce well)\b/g,
    noticePrompt: 'Which rule does each highlighted example spotlight — Rule A (Manner Adverb Form & Verb-Object-Adverb Order) or Rule B (Tricky Pairs: good/well, hard/hardly, late/lately)?',
    notice: [
      { sentence: 'She teaches beginners to whisk the pancake batter smoothly.', rule: 'A' },
      { sentence: 'Lately our junior team has trained hard every afternoon.', rule: 'B' },
      { sentence: 'Move fast with nimble footwork and dribble the ball cleanly.', rule: 'A' },
      { sentence: 'They serve remarkably well and hardly ever miss a toss.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Camila slices evenly the tart apples before baking.', 'Camila slices the tart apples evenly before baking.'], answer: 1, rule: 'A' },
      { options: ['Gavin’s students sprint fastly toward the front net.', 'Gavin’s students sprint fast toward the front net.'], answer: 1, rule: 'A' },
      { options: ['After months of practice, Leo serves really well now.', 'After months of practice, Leo serves really good now.'], answer: 0, rule: 'B' },
      { options: ['Our team worked hard all month, so we hardly felt tired.', 'Our team worked hardly all month, so we hard felt tired.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the adverb form, position, or tricky-pair mistake',
    rewriteHint: 'Move manner adverbs after the object, remove "-ly" from "fast", and fix "good/well", "hard/hardly", or "late/lately". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Please whisk smoothly the pancake batter in a wide bowl.', word: 'fix', answers: ['Please whisk the pancake batter smoothly in a wide bowl.'], rule: 'A' },
      { sentence: 'The nimble player sprinted fastly across the baseline.', word: 'fix', answers: ['The nimble player sprinted fast across the baseline.'], rule: 'A' },
      { sentence: 'Camila kneaded steadily the warm bread dough for five minutes.', word: 'fix', answers: ['Camila kneaded the warm bread dough steadily for five minutes.'], rule: 'A' },
      { sentence: 'Everyone in the evening class bakes very good now.', word: 'fix', answers: ['Everyone in the evening class bakes very well now.'], rule: 'B' },
      { sentence: 'Gavin’s athletes practiced hardly before the weekend match.', word: 'fix', answers: ["Gavin's athletes practiced hard before the weekend match."], rule: 'B' },
      { sentence: 'Late I have been practicing my tennis serve every morning.', word: 'fix', answers: ['Lately I have been practicing my tennis serve every morning.', "Lately I've been practicing my tennis serve every morning."], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right adverb form',
    verbFormHint: 'Use a clean -ly adverb, "fast", or the exact word from "good / well", "hard / hardly", "late / lately".',
    verbForm: [
      { before: 'Knead the flour and water', hint: 'steady → adverb', after: 'until the dough turns smooth.', answers: ['steadily'], rule: 'A' },
      { before: 'She sprints', hint: 'fast → adverb', after: 'to reach every short drop shot near the net.', answers: ['fast'], rule: 'A' },
      { before: 'Hold the knife handle with a relaxed grip and slice the carrots', hint: 'even → adverb', after: '.', answers: ['evenly'], rule: 'A' },
      { before: 'Camila’s students follow every recipe very', hint: 'good / well', after: 'on their second try.', answers: ['well'], rule: 'B' },
      { before: 'Traffic was heavy, so two commuters arrived', hint: 'late / lately', after: 'for the evening class.', answers: ['late'], rule: 'B' },
      { before: 'After five weeks of footwork drills, Gavin’s players', hint: 'hard / hardly', after: 'ever lose their balance.', answers: ['hardly'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the kitchen and sports coaching tips',
    questionsHint: 'Fill in the missing adverb or tricky-pair phrase using the cue in parentheses.',
    questionsWrongHint: 'Check: Verb + Object + Adverb ("sprinkle salt lightly"), "well" for actions, "hard" for effort, "lately" for recently.',
    questions: [
      { before: 'How should I season the warm bread? — You should', hint: 'sprinkle / salt / light', after: 'across the crisp top.', answers: ['sprinkle salt lightly', 'sprinkle the salt lightly'], answerLine: 'You should sprinkle salt lightly across the crisp top.' },
      { before: 'Does your younger brother play tennis well? — Yes, he', hint: 'serve / good or well', after: 'and moves fast.', answers: ['serves well'], answerLine: 'Yes, he serves well and moves fast.' },
      { before: 'Have you been baking much recently? — Yes,', hint: 'late or lately / I have baked', after: 'fresh bread every Sunday.', answers: ['lately I have baked', "lately I've baked"], answerLine: 'Yes, lately I have baked fresh bread every Sunday.' },
      { before: 'Did the junior players skip practice? — Not at all! They', hint: 'train / hard or hardly', after: 'every single afternoon.', answers: ['train hard', 'trained hard'], answerLine: 'Not at all! They trained hard every single afternoon.' },
    ],
    wordBank: ['slice', 'whisk', 'knead', 'sprint', 'nimble', 'grip'],
    vocabGaps: [
      { before: 'Use a sharp chef’s knife to', after: 'the apples evenly into thin rounds.', answers: ['slice'] },
      { before: 'Before pouring the pancake batter,', after: 'the eggs and milk smoothly in a bowl.', answers: ['whisk'] },
      { before: 'Bakers', after: 'bread dough steadily by hand so the baked loaf rises evenly.', answers: ['knead'] },
      { before: 'Tennis players must', after: 'fast from the baseline to catch a short drop shot.', answers: ['sprint'] },
      { before: 'Quick,', after: 'footwork helps athletes change direction without slipping.', answers: ['nimble'] },
      { before: 'A relaxed', after: 'on your racket handle prevents your wrist from getting stiff.', answers: ['grip'] },
    ],
    order: [
      { words: ['evenly', 'the apples', 'Camila', 'slices'], answer: ['Camila', 'slices', 'the apples', 'evenly'], end: '.', rule: 'A' },
      { words: ['cleanly', 'dribble', 'The players', 'the soccer ball'], answer: ['The players', 'dribble', 'the soccer ball', 'cleanly'], end: '.', rule: 'A' },
      { words: ['misses a serve', 'hardly ever', 'Our team', 'now'], answer: ['Our team', 'hardly ever', 'misses a serve', 'now'], end: '.', rule: 'B' },
      { words: ['hard', 'Lately', 'has trained', 'the junior team'], answer: ['Lately', 'the junior team', 'has trained', 'hard'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: How You Practice a Practical Skill or Sport',
    topicTitle: 'How You Practice a Practical Skill or Sport',
    goalSummary:
      'Chat for 3–5 short turns describing how you cook a favorite dish, play a sport, or practice a hands-on skill. Use at least 3 Day 47 forms — including BOTH Rule A (manner adverbs placed after verb + object, plus "fast") AND Rule B (tricky pairs like good/well, hard/hardly, or late/lately) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice describing how we do hands-on skills using adverbs of manner and tricky pairs like good/well, hard/hardly, and late/lately. First question: tell me about a dish you cook or a sport you play—what steps do you have to do carefully or fast to perform well?',
    openingAudio: '/audio/day47/coach_open.mp3',
    prompt: 'Describe a hands-on kitchen or sports skill using correctly placed manner adverbs (Rule A) and tricky pairs like good/well, hard/hardly, or late/lately (Rule B).',
    intent: 'process',
    placeholder: 'Type or speak a full sentence, e.g. Lately I have been working hard on homemade bread—I knead the dough steadily so the crust bakes well…',
    grammarRequirement: 'Use at least 3 Day 47 adverb forms — combining BOTH Rule A (Verb + Object + Manner Adverb / fast) AND Rule B (good/well, hard/hardly, or late/lately).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Manner adverbs & tricky pairs',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'adverb / tricky-pair form',
    ideas: [
      'Lately I have been cooking more at home, and I slice vegetables evenly before heating the pan.',
      'When I play tennis, I keep a relaxed grip, sprint fast toward the net, and hardly ever rush my serve.',
      'If you whisk pancake batter smoothly and work hard on timing, even a beginner cooks remarkably well.',
    ],
    example:
      'Lately I have been practicing homemade weekend breakfasts, and I work hard to time every step cleanly. First I whisk the batter smoothly in a wide bowl and slice fresh pears evenly with a relaxed grip. Because I measure everything carefully, my pancakes turn out crisp and cook remarkably well, and I hardly ever burn a single batch.',
  },
};
