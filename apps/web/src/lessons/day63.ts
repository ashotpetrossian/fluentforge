/**
 * Day 63 — "Actually, Here’s What Happened" (American English, CEFR B1, about 39 minutes).
 * Week 9, Day 7 (Week 9 Finale before Week 9 Checkpoint Quiz). 100% original text (~254 running words),
 * American spelling, international names only (Amara Diallo, Ben Kowalski), zero vocabulary overlap with Days 1–42 or Days 57–62.
 */
import type { LessonDefinition } from './types';

export const DAY_63: LessonDefinition = {
  id: 'day-63',
  day: 63,
  title: 'Actually, Here’s What Happened',
  cardSubtitle: 'Campfire & dinner storytelling · Storytelling Flow & Natural Reactions (actually / anyway / by the way / to be honest / No way!)',
  grammarTopic: 'Storytelling Discourse Markers & Listener Reactions: actually / anyway / by the way / to be honest vs. No way! / Seriously? / You’re kidding!',
  vocabLead: 'Lively B1 storytelling markers and listener reactions that make campfire tales and dinner-table anecdotes sound genuinely natural in American English. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'actually', meaning: 'used to gently correct an expectation or share a surprising true fact', example: 'Everyone thought a bear stole our snacks—actually, it was a tiny raccoon!', audio: '/audio/day63/v0.mp3' },
    { word: 'anyway', meaning: 'used to steer your story back to the main thread after a side detour', example: 'Anyway, once we relit the campfire, the whole group started laughing.', audio: '/audio/day63/v1.mp3' },
    { word: 'by the way', meaning: 'used to add an extra related detail, tip, or casual reminder', example: 'By the way, did anyone pack extra sticks for the marshmallows?', audio: '/audio/day63/v2.mp3' },
    { word: 'to be honest', meaning: 'used to share a frank personal feeling warmly and politely', example: 'To be honest, I was nervous before hosting my first big dinner.', audio: '/audio/day63/v3.mp3' },
    { word: 'no way', meaning: 'a lively, informal reaction showing amazed disbelief at a good twist', example: '“No way! Did the raccoon really unzip your cooler pocket?” she gasped.', audio: '/audio/day63/v4.mp3' },
    { word: 'seriously', meaning: 'spoken as a quick question to show surprise and ask if a story is true', example: '“Seriously? You cooked pasta for twelve guests on one tiny burner?”', audio: '/audio/day63/v5.mp3' },
    { word: 'anecdote', meaning: 'a short, entertaining true story told during a meal or hangout', example: 'Ben always saves his funniest kitchen anecdote for dessert.', audio: '/audio/day63/v6.mp3' },
    { word: 'punchline', meaning: 'the funny or surprising closing line that makes a story land', example: 'Pause for one beat right before your punchline so friends can react.', audio: '/audio/day63/v7.mp3' },
    { word: 'sidetracked', meaning: 'distracted away from your main story onto a side topic', example: 'Sorry, I got sidetracked—anyway, here is how we saved the pie!', audio: '/audio/day63/v8.mp3' },
    { word: 'react', meaning: 'to respond immediately with words, warmth, or laughter while listening', example: 'Good listeners react naturally so the speaker feels encouraged.', audio: '/audio/day63/v9.mp3' },
  ],

  match: ['actually', 'anyway', 'by the way', 'to be honest', 'anecdote', 'sidetracked'],
  matchMeaningOrder: ['anecdote', 'to be honest', 'actually', 'sidetracked', 'by the way', 'anyway'],

  text: [
    {
      heading: null,
      text: 'Great conversational English is a two-way street. Speakers steer their stories smoothly with markers like "actually", "anyway", "by the way", and "to be honest", while listeners react warmly with phrases like "No way!", "Seriously?", and "You’re kidding!"',
      audio: '/audio/day63/intro.mp3',
    },
    {
      heading: 'Amara Diallo, 30, summer camp counselor, Duluth',
      text: '\u201CEvery August in Duluth, our campers roast sweet marshmallows around the lakeside campfire and share a favorite true anecdote. Last Friday evening I started telling them about a mysterious midnight noise right outside my wooden cabin. I got sidetracked explaining our spare flashlight batteries, so I laughed and said, \u2018Anyway, back to the noise! To be honest, my heart was racing fast.\u2019 When I finally reached the punchline—\u2018Actually, the scary giant shadow was just a curious raccoon sniffing a graham cracker!\u2019—the campers reacted immediately. \u2018No way!\u2019 shouted Leo. \u2018Seriously? You\u2019re kidding!\u2019 grinned Maya. \u2018By the way,\u2019 I added, \u2018always latch your snack bin!\u2019\u201D',
      audio: '/audio/day63/amara.mp3',
    },
    {
      heading: 'Ben Kowalski, 34, dinner-table host & chef, Pittsburgh',
      text: '\u201CHosting Sunday suppers in Pittsburgh taught me that warm listening matters just as much as great cooking. Last night a new guest asked how I became a dinner host, and I shared a quick kitchen anecdote. \u2018To be honest,\u2019 I admitted with a laugh, \u2018I burned my very first lemon cake before ten hungry guests arrived!\u2019 Everyone reacted with big smiles—\u2018You\u2019re kidding! No way!\u2019 I chuckled and said, \u2018Actually, that disaster helped me invent my favorite berry trifle. Anyway, by the time we raised our glasses for a warm toast, nobody missed the cake—and by the way, I still keep berries in the freezer just in case!\u2019\u201D',
      audio: '/audio/day63/ben.mp3',
    },
  ],

  helpfulWords: [
    { word: 'campfire', meaning: 'an open outdoor fire that friends sit around at night to cook and talk' },
    { word: 'marshmallow', meaning: 'a soft, sweet white treat toasted on a stick over glowing coals' },
    { word: 'host', meaning: 'the person welcoming and caring for guests at a dinner or gathering' },
    { word: 'supper', meaning: 'a relaxed, friendly evening meal shared around the kitchen or dining table' },
  ],

  trueFalse: [
    { statement: 'Amara got sidetracked talking about flashlight batteries and used "Anyway" to return to her campfire story.', answer: true, why: '\u201CI got sidetracked explaining our flashlight batteries, so I laughed and said, \u2018Anyway, back to the noise!\u2019\u201D' },
    { statement: 'The mysterious shadow outside Amara’s cabin turned out to be a huge grizzly bear.', answer: false, why: '\u201C\u2018Actually, the scary giant shadow was just a curious raccoon sniffing a graham cracker!\u2019\u201D' },
    { statement: 'Amara’s campers reacted warmly to her punchline with phrases like "No way!" and "Seriously?"', answer: true, why: '\u201C...the campers reacted immediately. \u2018No way!\u2019 shouted Leo. \u2018Seriously? You\u2019re kidding!\u2019 grinned Maya.\u201D' },
    { statement: 'Ben’s very first dinner-party lemon cake turned out flawless on the first try.', answer: false, why: '\u201C\u2018To be honest,\u2019 I admitted with a laugh, \u2018I burned my very first lemon cake before ten hungry guests arrived!\u2019\u201D' },
    { statement: 'Ben still keeps berries in his freezer because his burnt-cake rescue inspired his favorite trifle.', answer: true, why: '\u201C\u2018Actually, that disaster helped me invent my favorite berry trifle... and by the way, I still keep berries in the freezer just in case!\u2019\u201D' },
  ],

  choice: [
    {
      question: 'Why did Amara say "By the way, always latch your snack bin!" at the end of her anecdote?',
      options: [
        'To add a playful extra reminder related to her raccoon punchline.',
        'To show that she disagreed with Leo’s opinion.',
        'To stop the campers from roasting marshmallows.',
      ],
      answer: 0,
      why: '\u201C\u2018By the way,\u2019 I added, \u2018always latch your snack bin!\u2019\u201D',
    },
    {
      question: 'What did Ben learn from hosting Sunday suppers in Pittsburgh?',
      options: [
        'That guests only care about fancy lemon cakes.',
        'That warm, natural listening matters just as much as cooking.',
        'That hosts should never admit kitchen mistakes at the table.',
      ],
      answer: 1,
      why: '\u201CHosting Sunday suppers in Pittsburgh taught me that warm listening matters just as much as great cooking.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Storytelling Flow Markers & Natural Listener Reactions',
    subtitle: 'Guide your listener through twists, detours, and candid feelings with discourse markers (Rule A), and keep conversations alive with natural American reactions (Rule B)!',
    visual: {
      kind: 'storytelling_discourse_markers',
      markers: [
        { phrase: 'Actually,', job: 'correct / share real twist', example: 'Actually, it was just a raccoon!' },
        { phrase: 'Anyway,', job: 'return after getting sidetracked', example: 'Anyway, back to the main story!' },
        { phrase: 'By the way,', job: 'add a casual side note', example: 'By the way, latch your snack bin.' },
        { phrase: 'To be honest,', job: 'share a frank feeling', example: 'To be honest, my heart was racing.' },
        { phrase: 'No way! / Seriously?', job: 'react with surprise', example: 'You’re kidding! What a relief!' },
      ],
      watchOut: [
        { bad: 'Actually means "right now".', good: 'Actually means "in fact".' },
        { bad: 'To be honest with, I panicked.', good: 'To be honest, I panicked.' },
        { bad: 'Anyway, let’s start new topic.', good: 'By the way, did you see that?' },
        { bad: 'You kidding me right now?', good: 'You’re kidding! Seriously?' },
      ],
    },
    rules: {
      A: {
        title: 'Storytelling Discourse Markers — Actually / Anyway / By the way / To be honest',
        formula: 'Actually, … (real fact / twist)   ·   Anyway, … (return to point)   ·   By the way, … (side note)   ·   To be honest, … (frank feeling)',
        examples: [
          'Actually, the scary giant shadow was just a curious raccoon! ("Actually" = in fact, NOT "currently"!)',
          'Sorry, I got sidetracked—anyway, back to the noise outside my cabin!',
          'To be honest, I burned my first lemon cake—and by the way, I still keep berries in the freezer!',
        ],
        wrongHint: 'Rule A: match each marker to its exact job — "actually" (true fact/twist), "anyway" (back to main story), "by the way" (extra side note), "to be honest" (frank opinion; no extra "with" at the end)!',
        noticeWrongHint: 'Look again: speaker signposts that steer the story ("actually", "anyway", "by the way", "to be honest") follow Rule A.',
      },
      B: {
        title: 'Natural Listener Reactions — No way! / Seriously? / You’re kidding! / That makes sense / What a relief!',
        formula: 'Surprise: No way! · Seriously? · You’re kidding!   ·   Empathy / Understanding: That makes sense. · What a relief!',
        examples: [
          '“No way! Did a raccoon really unzip your snack pocket?” (amazed surprise)',
          '“Seriously? You’re kidding! How did you save dessert for ten guests?” (keep "are" in "You’re kidding!")',
          '“Oh, that makes sense—and what a relief everyone loved the berry trifle!” (warm empathy)',
        ],
        wrongHint: 'Rule B: match your reaction to the story’s mood — surprise ("No way! / Seriously? / You’re kidding!") vs. calm understanding ("That makes sense") or happy rescue ("What a relief!")!',
        noticeWrongHint: 'Look again: short warm responses from the listener ("No way!", "Seriously?", "You’re kidding!", "That makes sense", "What a relief!") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'False-friend alert: "actually" does NOT mean "currently / right now"!',
        body: 'Use "currently / right now" for present time, and use "actually" when giving a surprising true detail or gently correcting someone ("Actually, it was just a raccoon!").',
      },
      {
        lead: '"Anyway" vs. "By the way":',
        body: 'Use "anyway" to come BACK after getting sidetracked ("Anyway, back to my cake..."). Use "by the way" to introduce a FRESH side note or reminder ("By the way, try this jam!").',
      },
      {
        lead: 'Keep "To be honest" crisp (or add a person after "with"):',
        body: 'Say "To be honest, I was nervous" OR "To be honest with you, I was nervous"—never stop awkwardly at "To be honest with, ...".',
      },
    ],
    highlightButton: 'Highlight storytelling markers & listener reactions in the text',
    highlightRegex:
      /\b(Anyway|To be honest|Actually|No way|Seriously|You[’']re kidding|By the way|by the way)\b/g,
    noticePrompt: 'Does each line showcase Rule A (Storytelling Flow Marker: actually / anyway / by the way / to be honest) or Rule B (Natural Listener Reaction: No way! / Seriously? / You’re kidding!)?',
    notice: [
      { sentence: 'Anyway, back to the mysterious noise outside my cabin!', rule: 'A' },
      { sentence: 'No way! Seriously? You’re kidding!', rule: 'B' },
      { sentence: 'To be honest, I burned my very first lemon cake before ten guests arrived.', rule: 'A' },
      { sentence: 'Oh, that makes sense—and what a relief nobody missed the cake!', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Actually, I’m living in Pittsburgh right now since May.', 'Currently, I’m living in Pittsburgh—actually, I moved right by the park!'], answer: 1, rule: 'A' },
      { options: ['Sorry I got sidetracked—anyway, here is the punchline!', 'Sorry I got sidetracked—by the way, here is the punchline!'], answer: 0, rule: 'A' },
      { options: ['You kidding! A raccoon took the crackers?', 'You’re kidding! A raccoon took the crackers?'], answer: 1, rule: 'B' },
      { options: ['To be honest with, I was nervous before the toast.', 'To be honest, I was nervous before the toast.'], answer: 1, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the storytelling marker or listener reaction in each sentence',
    rewriteHint: 'Match "actually", "anyway", "by the way", "to be honest", and complete reactions ("You’re kidding!", "What a relief!"). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'To be honest with, I forgot to buy marshmallows.', word: 'fix', answers: ['To be honest, I forgot to buy marshmallows.', 'To be honest with you, I forgot to buy marshmallows.'], rule: 'A' },
      { sentence: 'Sorry for the detour—by the way, back to my campfire anecdote!', word: 'use anyway', answers: ['Sorry for the detour—anyway, back to my campfire anecdote!', 'Sorry for the detour, anyway, back to my campfire anecdote!'], rule: 'A' },
      { sentence: 'Anyway, did you remember to latch the snack bin before bed?', word: 'use by the way', answers: ['By the way, did you remember to latch the snack bin before bed?'], rule: 'A' },
      { sentence: 'You kidding! You cooked for ten guests on one stove?', word: 'fix', answers: ["You're kidding! You cooked for ten guests on one stove?", 'You are kidding! You cooked for ten guests on one stove?'], rule: 'B' },
      { sentence: 'What relief that everyone loved your berry trifle!', word: 'fix', answers: ['What a relief that everyone loved your berry trifle!'], rule: 'B' },
      { sentence: 'That make sense why you always keep frozen berries ready.', word: 'fix', answers: ['That makes sense why you always keep frozen berries ready.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each storytelling moment with the best marker or reaction',
    verbFormHint: 'Use "actually", "anyway", "by the way", "to be honest", "No way", or "Seriously".',
    verbForm: [
      { before: 'Everyone thought a bear visited camp—', hint: 'true twist · 1 word', after: ', it was just a tiny raccoon!', answers: ['actually'], rule: 'A' },
      { before: 'I got sidetracked explaining the lantern—', hint: 'return to story · 1 word', after: ', here is what happened next.', answers: ['anyway'], rule: 'A' },
      { before: '', hint: 'frank feeling · 3 words', after: ', my hands were shaking right before the toast.', answers: ['To be honest'], rule: 'A' },
      { before: 'Oh, and', hint: 'side note · 3 words', after: ', don’t forget to bring extra marshmallow sticks!', answers: ['by the way'], rule: 'A' },
      { before: '“', hint: 'amazed disbelief · 2 words', after: '! Did the raccoon really steal a graham cracker?”', answers: ['No way'], rule: 'B' },
      { before: '“', hint: 'surprised question · 1 word', after: '? You invented that trifle ten minutes before dinner?”', answers: ['Seriously'], rule: 'B' },
    ],
    questionsTitle: 'D · Keep the campfire and dinner conversation flowing naturally',
    questionsHint: 'Add the exact storytelling marker or warm listener reaction requested.',
    questionsWrongHint: 'Check Rule A ("Actually", "Anyway", "By the way", "To be honest") and Rule B ("No way!", "You’re kidding!", "That makes sense", "What a relief!").',
    questions: [
      { before: 'Wait, was your first lemon cake really a hit? —', hint: 'To be honest', after: ', I completely burned it!', answers: ['To be honest'], answerLine: 'To be honest, I completely burned it!' },
      { before: 'You got sidetracked on your flashlight! What happened? — Oh right,', hint: 'return · 1 word', after: ', we heard scratching by the cooler.', answers: ['anyway'], answerLine: 'Oh right, anyway, we heard scratching by the cooler.' },
      { before: 'Guess what—I fixed dessert in five minutes with frozen berries! —', hint: 'You / kid', after: '! That’s brilliant!', answers: ["You're kidding", 'You are kidding'], answerLine: 'You’re kidding! That’s brilliant!' },
      { before: 'Luckily nobody even noticed the burnt cake! — Oh,', hint: 'what / relief', after: '!', answers: ['what a relief'], answerLine: 'Oh, what a relief!' },
    ],
    wordBank: ['actually', 'anyway', 'by the way', 'to be honest', 'anecdote', 'sidetracked'],
    vocabGaps: [
      { before: 'The spooky shadow looked huge, yet', after: 'it was just a playful raccoon.', answers: ['actually'] },
      { before: 'Let’s skip the boring details—', after: ', we still made it to the toast on time!', answers: ['anyway'] },
      { before: 'Oh,', after: ', Ben shared his berry trifle recipe before we left.', answers: ['by the way'] },
      { before: '', after: ', roasting marshmallows by the lake is my favorite part of camp.', answers: ['To be honest', 'to be honest'] },
      { before: 'Every guest at Sunday dinner laughed at Ben’s funny kitchen', after: '.', answers: ['anecdote'] },
      { before: 'Amara smiled when she realized she had gotten', after: 'mid-story.', answers: ['sidetracked'] },
    ],
    order: [
      { words: ['my heart', 'To be honest,', 'outside the cabin', 'was racing'], answer: ['To be honest,', 'my heart', 'was racing', 'outside the cabin'], end: '.', rule: 'A' },
      { words: ['just a curious', 'Actually,', 'raccoon', 'it was'], answer: ['Actually,', 'it was', 'just a curious', 'raccoon'], end: '.', rule: 'A' },
      { words: ['Did the host', 'No way!', 'invent that', 'in ten minutes'], answer: ['No way!', 'Did the host', 'invent that', 'in ten minutes'], end: '?', rule: 'B' },
      { words: ['you’re kidding!', 'Seriously,', 'burned the cake', 'You really'], answer: ['Seriously,', 'you’re kidding!', 'You really', 'burned the cake'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Telling a Funny Anecdote & Reacting Naturally (Week 9 Finale)',
    topicTitle: 'Telling a Funny Anecdote & Reacting Naturally',
    goalSummary:
      'Swap a lively campfire or dinner-table anecdote with your coach for 3–5 turns, steering your story smoothly and reacting warmly when your coach shares a twist. Use at least 3 Day 63 forms — including BOTH Rule A (actually / anyway / by the way / to be honest) AND Rule B (No way! / Seriously? / You’re kidding! / That makes sense / What a relief!) — plus 2 lesson words.',
    openingMessage:
      'Hi! Welcome to our Week 9 Finale! Today let’s practice telling entertaining real-life anecdotes and reacting like a natural American listener. First question: tell me a short funny story about a surprise during dinner, travel, or camping—what actually happened?',
    openingAudio: '/audio/day63/coach_open.mp3',
    prompt: 'Swap a lively personal anecdote with your AI coach using storytelling markers (Rule A) and natural listener reactions (Rule B).',
    intent: 'past_story',
    placeholder: 'Type or speak your anecdote, e.g. To be honest, I got sidetracked cooking, and actually the sauce turned out great—anyway, everyone laughed...',
    grammarRequirement: 'Use at least 3 Day 63 forms — including BOTH Rule A (actually / anyway / by the way / to be honest) AND Rule B (No way! / Seriously? / You’re kidding! / What a relief!).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Storytelling markers & reactions',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'discourse marker / reaction',
    ideas: [
      'To be honest, I got sidetracked mid-recipe—anyway, here is the funny punchline!',
      'Actually, the spooky noise outside the tent wasn’t a bear at all!',
      'No way! Seriously? What a relief—and by the way, I’d love to hear how your guests reacted!',
    ],
    example:
      'To be honest, my favorite dinner anecdote started with a total kitchen scare! I got sidetracked welcoming friends at the door, and when I ran back to the oven my pie crust was dark—actually, only the edge had toasted, so I dusted it with cinnamon. Anyway, when I told everyone during our toast, they reacted with “No way! You’re kidding!”—and by the way, they still ask for that pie every autumn.',
  },
};
