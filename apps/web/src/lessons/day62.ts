/**
 * Day 62 — "How We Ended Up Here" (American English, CEFR B1, about 39 minutes).
 * Week 9, Day 6. 100% original text (~252 running words), American spelling,
 * international names only (Mei-Ling Zhou, Lucas Ferreira), zero overlap with Days 1–42 (including Day 25!) or Days 57–61.
 */
import type { LessonDefinition } from './types';

export const DAY_62: LessonDefinition = {
  id: 'day-62',
  day: 62,
  title: 'How We Ended Up Here',
  cardSubtitle: 'Alumni reunions & backyard potlucks · Everyday Conversational Phrasal Verbs — Round 2 (get along with / catch up with / end up + -ing / turn out)',
  grammarTopic: 'Everyday Conversational Phrasal Verbs — Round 2: Social Verbs (get along with / catch up with / show up / check out) vs. Outcome Verbs (end up + -ing / turn out)',
  vocabLead: 'Ten high-frequency conversational phrasal verbs Americans use when reuniting with friends, hosting backyard potlucks, and telling how plans turned out. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'get along with', meaning: 'to have a warm, easy, friendly relationship with someone', example: 'Mei-Ling still gets along with her freshman lab partners ten years later.', audio: '/audio/day62/v0.mp3' },
    { word: 'catch up with', meaning: 'to talk with someone you haven’t seen lately and trade recent news', example: 'Reunions are the best chance to catch up with old classmates.', audio: '/audio/day62/v1.mp3' },
    { word: 'end up', meaning: 'to finally finish in an unexpected place or situation (often + verb-ing)', example: 'We planned to leave at eight, yet we ended up laughing until midnight.', audio: '/audio/day62/v2.mp3' },
    { word: 'turn out', meaning: 'to happen, finish, or prove to be a certain way in the end', example: 'Despite morning clouds, the backyard potluck turned out wonderful.', audio: '/audio/day62/v3.mp3' },
    { word: 'check out', meaning: 'to visit, look at, or try an interesting new place, dish, or spot', example: 'Everyone walked outside to check out the newly lit garden backyard.', audio: '/audio/day62/v4.mp3' },
    { word: 'show up', meaning: 'to arrive at a gathering, class, or event, especially as expected', example: 'Nearly forty graduates showed up with homemade pies and old yearbooks.', audio: '/audio/day62/v5.mp3' },
    { word: 'drop by', meaning: 'to stop in for a short, casual visit without formal planning', example: 'Feel free to drop by our backyard potluck whenever your shift ends.', audio: '/audio/day62/v6.mp3' },
    { word: 'hang out', meaning: 'to spend relaxed, unhurried social time together with friends', example: 'Neighbors love to hang out on the lawn swapping summer recipes.', audio: '/audio/day62/v7.mp3' },
    { word: 'bring up', meaning: 'to mention a memory, question, or topic during a conversation', example: 'Someone brought up our rainy freshman camping trip and everyone roared.', audio: '/audio/day62/v8.mp3' },
    { word: 'reach out', meaning: 'to contact someone by call, text, or message to reconnect or invite', example: 'Lucas reached out to six new families on his street before Sunday.', audio: '/audio/day62/v9.mp3' },
  ],

  match: ['get along with', 'catch up with', 'end up', 'turn out', 'check out', 'show up'],
  matchMeaningOrder: ['turn out', 'show up', 'get along with', 'check out', 'end up', 'catch up with'],

  text: [
    {
      heading: null,
      text: 'Natural American conversation flows on social phrasal verbs. Pair people-focused verbs like "get along with", "catch up with", "show up", and "check out" with outcome verbs like "end up + -ing" and "turn out".',
      audio: '/audio/day62/intro.mp3',
    },
    {
      heading: 'Mei-Ling Zhou, 32, alumni reunion planner, Ann Arbor',
      text: '\u201CLast month I reached out to forty former classmates in Ann Arbor to organize our big ten-year reunion. Honestly, I wondered how many busy graduates would actually show up on a rainy Friday! Luckily, thirty-five friends walked in wearing handwritten nametags and carrying old yearbooks, eager to catch up with dorm neighbors. Half the group immediately wandered over to check out the newly renovated student cafe. Even classmates who barely talked in college seemed to get along with everyone right away. Someone brought up our snowy finals week, and we ended up trading funny stories until almost midnight. The whole weekend turned out far warmer than any of us had imagined.\u201D',
      audio: '/audio/day62/meiling.mp3',
    },
    {
      heading: 'Lucas Ferreira, 35, neighborhood potluck organizer, Sacramento',
      text: '\u201CEvery warm Sunday in Sacramento, I invite our street to hang out in my shaded backyard for a casual neighborhood potluck. I always tell busy parents they can just drop by for twenty minutes—nobody needs to stress! Last weekend a new couple showed up with grilled corn, curious to check out our block\u2019s summer cookbook swap. They got along with our retired neighbors immediately and stayed to catch up with friendly folks from three streets over. When someone brought up gardening tips, the whole table ended up sketching spring tomato beds on paper napkins. Every simple afternoon somehow turns out unforgettable.\u201D',
      audio: '/audio/day62/lucas.mp3',
    },
  ],

  helpfulWords: [
    { word: 'potluck', meaning: 'a friendly group meal where each guest brings a homemade dish to share' },
    { word: 'yearbook', meaning: 'a printed school memory book filled with class photos and notes' },
    { word: 'nametag', meaning: 'a small sticker or pin showing your name at a reunion or party' },
    { word: 'backyard', meaning: 'the grassy or shaded outdoor space right behind a house' },
  ],

  trueFalse: [
    { statement: 'Only five former classmates showed up to Mei-Ling’s ten-year reunion in Ann Arbor.', answer: false, why: '\u201CLuckily, thirty-five friends walked in wearing handwritten nametags and carrying old yearbooks, eager to catch up with dorm neighbors.\u201D' },
    { statement: 'Mei-Ling and her former classmates ended up trading stories until almost midnight.', answer: true, why: '\u201CSomeone brought up our snowy finals week, and we ended up trading funny stories until almost midnight.\u201D' },
    { statement: 'Lucas requires every neighbor to stay for at least three hours at his Sunday backyard potluck.', answer: false, why: '\u201CI always tell busy parents they can just drop by for twenty minutes—nobody needs to stress!\u201D' },
    { statement: 'The new couple at Lucas’s potluck brought grilled corn and got along with the retired neighbors immediately.', answer: true, why: '\u201CLast weekend a new couple showed up with grilled corn... They got along with our retired neighbors immediately...\u201D' },
    { statement: 'After someone brought up gardening tips, the potluck guests ended up sketching tomato beds on paper napkins.', answer: true, why: '\u201CWhen someone brought up gardening tips, the whole table ended up sketching spring tomato beds on paper napkins.\u201D' },
  ],

  choice: [
    {
      question: 'What did half of the alumni group walk over to check out at Mei-Ling’s reunion?',
      options: [
        'A backyard tomato garden in Sacramento.',
        'The renovated student cafe.',
        'A new bowling alley downtown.',
      ],
      answer: 1,
      why: '\u201CHalf the group immediately wandered over to check out the newly renovated student cafe.\u201D',
    },
    {
      question: 'Why did the new couple drop by Lucas’s shaded backyard last weekend?',
      options: [
        'To borrow a lawnmower before dark.',
        'To bring grilled corn, hang out, and check out the block’s summer cookbook swap.',
        'To hand out college nametags to retired neighbors.',
      ],
      answer: 1,
      why: '\u201CLast weekend a new couple showed up with grilled corn, curious to check out our block\u2019s summer cookbook swap.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Everyday Conversational Phrasal Verbs — Round 2',
    subtitle: 'Keep 3-word social verbs intact ("get along with", "catch up with") and split "check out" around pronouns (Rule A), then follow "end up" with verb-ing and "turn out" with an adjective or result (Rule B)!',
    visual: {
      kind: 'social_phrasal_verbs',
      pairs: [
        { verb: 'get along with', meaning: 'connect warmly with', example: 'They get along with all their neighbors.' },
        { verb: 'catch up with', meaning: 'trade recent news', example: 'I caught up with old dorm friends.' },
        { verb: 'end up + -ing', meaning: 'finish unexpectedly', example: 'We ended up talking until midnight.' },
        { verb: 'turn out', meaning: 'prove to be / result', example: 'The potluck turned out wonderful!' },
        { verb: 'check out', meaning: 'visit or look at', example: 'Check out the cafe / Check it out!' },
        { verb: 'show up', meaning: 'arrive at an event', example: 'Thirty-five alumni showed up early.' },
      ],
      ingNote: 'Always follow "end up" directly with verb-ing ("ended up staying"), NEVER "to + verb"!',
      watchOut: [
        { bad: 'We ended up to stay till ten.', good: 'We ended up staying till ten.' },
        { bad: 'She gets along her new group.', good: 'She gets along with her group.' },
        { bad: 'Let’s catch up Mei-Ling soon.', good: 'Let’s catch up with Mei-Ling.' },
        { bad: 'Check out it on the patio!', good: 'Check it out on the patio!' },
      ],
    },
    rules: {
      A: {
        title: 'Social Connection Verbs — get along with · catch up with · show up · check (it) out',
        formula: 'get along WITH + person   ·   catch up WITH + person   ·   show up (no object)   ·   check + PRONOUN + out',
        examples: [
          'They got along with our retired neighbors immediately. (Keep "with" before the person!)',
          'Thirty-five alumni showed up wearing nametags, eager to catch up with old friends.',
          'Everyone walked over to check out the cafe—you should definitely check it out! (pronoun splits "check out")',
        ],
        wrongHint: 'Rule A: keep "with" in "get along with + person" and "catch up with + person", and split "check out" around pronouns ("check it out", never "check out it")!',
        noticeWrongHint: 'Look again: socializing phrasal verbs ("get along with", "catch up with", "show up", "check out", "drop by", "hang out") follow Rule A.',
      },
      B: {
        title: 'Outcome Phrasal Verbs — end up + verb-ing (or place) & turn out (+ adj / to be)',
        formula: 'end up + verb-ing / in + place (NEVER "end up to + V")   ·   turn out + adjective / to be + noun',
        examples: [
          'We ended up trading stories until almost midnight. (verb-ing right after "end up"!)',
          'The whole table ended up sketching spring tomato beds on napkins.',
          'The reunion weekend turned out far warmer than any of us imagined.',
        ],
        wrongHint: 'Rule B: put verb-ing directly after "end up" ("ended up staying", never "ended up to stay"), and use "turn out + adjective / to be" for how something finishes!',
        noticeWrongHint: 'Look again: unexpected-outcome phrasal verbs ("end up + -ing", "turn out") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Always follow "end up" with verb-ing (never "to + verb"):',
        body: 'Say "We ended up talking for hours" or "We ended up ordering pizza"—NEVER "ended up to talk".',
      },
      {
        lead: 'Don’t drop "with" before a person in "get along with" and "catch up with":',
        body: 'You can say "They get along great!" with NO object, OR "They get along WITH their neighbors" when naming the person.',
      },
      {
        lead: '"Check out" and "bring up" are separable—pronouns go in the middle!',
        body: 'Say "Check the patio out / Check it out!" and "Someone brought that trip up / brought it up." By contrast, "show up", "drop by", and "hang out" take no direct object.',
      },
    ],
    highlightButton: 'Highlight social & outcome phrasal verbs in the text',
    highlightRegex:
      /\b(reached out|show up|catch up with|check out|get along with|brought up|ended up trading|turned out|hang out|drop by|showed up|got along with|ended up sketching|turns out)\b/g,
    noticePrompt: 'Does each phrasal verb express Rule A (Social Connection: get along with / catch up with / show up / check out) or Rule B (Unexpected Outcome: end up + -ing / turn out)?',
    notice: [
      { sentence: 'Thirty-five alumni showed up eager to catch up with old dorm neighbors.', rule: 'A' },
      { sentence: 'We ended up trading stories until almost midnight.', rule: 'B' },
      { sentence: 'The new couple got along with our retired neighbors immediately.', rule: 'A' },
      { sentence: 'The whole weekend turned out far warmer than any of us imagined.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['We planned a short coffee, yet we ended up talking for three hours.', 'We planned a short coffee, yet we ended up to talk for three hours.'], answer: 0, rule: 'B' },
      { options: ['Mei-Ling gets along her former dorm neighbors really well.', 'Mei-Ling gets along with her former dorm neighbors really well.'], answer: 1, rule: 'A' },
      { options: ['Our renovated campus cafe looks cozy—you should check it out!', 'Our renovated campus cafe looks cozy—you should check out it!'], answer: 0, rule: 'A' },
      { options: ['Despite grey clouds, the Sunday patio potluck turned out awesome.', 'Despite grey clouds, the Sunday patio potluck ended out awesome.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the conversational phrasal verb mistake in each sentence',
    rewriteHint: 'Keep "with" in "get along with / catch up with", split "check it out / bring it up", and use "end up + -ing" or "turn out". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I can’t wait to catch up my college roommate this Friday.', word: 'fix', answers: ["I can't wait to catch up with my college roommate this Friday.", 'I cannot wait to catch up with my college roommate this Friday.'], rule: 'A' },
      { sentence: 'Lucas gets along everyone on his Sacramento block.', word: 'fix', answers: ['Lucas gets along with everyone on his Sacramento block.'], rule: 'A' },
      { sentence: 'That cookbook table looks great—let’s check out it!', word: 'fix', answers: ["That cookbook table looks great—let's check it out!", "That cookbook table looks great, let's check it out!"], rule: 'A' },
      { sentence: 'We ended up to sketch garden plans on paper napkins.', word: 'fix', answers: ['We ended up sketching garden plans on paper napkins.'], rule: 'B' },
      { sentence: 'The reunion dinner ended up be far warmer than expected.', word: 'use turn out', answers: ['The reunion dinner turned out to be far warmer than expected.', 'The reunion dinner turned out far warmer than expected.'], rule: 'B' },
      { sentence: 'Even shy guests ended up to laugh around the patio table.', word: 'fix', answers: ['Even shy guests ended up laughing around the patio table.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right social or outcome phrasal verb',
    verbFormHint: 'Use the exact tense, "with", pronoun split, or "-ing" form needed.',
    verbForm: [
      { before: 'Nearly forty graduates', hint: 'show up · past', after: 'at the Ann Arbor reunion hall.', answers: ['showed up'], rule: 'A' },
      { before: 'The new neighbors immediately', hint: 'get along with · past', after: 'everyone on the block.', answers: ['got along with'], rule: 'A' },
      { before: 'There is a great photo wall inside—go', hint: 'check out / it', after: '!', answers: ['check it out'], rule: 'A' },
      { before: 'They only meant to drop by, yet they', hint: 'end up / stay', after: 'until sunset.', answers: ['ended up staying'], rule: 'B' },
      { before: 'The grilled corn and peach cobbler', hint: 'turn out · past', after: 'delicious.', answers: ['turned out'], rule: 'B' },
      { before: 'Once someone brought up old exams, we', hint: 'end up / laugh', after: 'for twenty minutes straight.', answers: ['ended up laughing'], rule: 'B' },
    ],
    questionsTitle: 'D · Answer the reunion and potluck questions naturally',
    questionsHint: 'Use the prompted phrasal verb in the exact right tense and pattern.',
    questionsWrongHint: 'Check: "catch up with + person", "check it out", "end up + -ing", and "turn out".',
    questions: [
      { before: 'Who are you excited to see at the reunion? — I really want to', hint: 'catch up / my lab partner', after: '.', answers: ['catch up with my lab partner'], answerLine: 'I really want to catch up with my lab partner.' },
      { before: 'Did you visit the renovated student cafe? — Yes, we went to', hint: 'check out / it', after: 'before lunch.', answers: ['check it out'], answerLine: 'Yes, we went to check it out before lunch.' },
      { before: 'Did the new couple leave after twenty minutes? — No, they', hint: 'end up / hang out', after: 'all afternoon!', answers: ['ended up hanging out'], answerLine: 'No, they ended up hanging out all afternoon!' },
      { before: 'How was the Sunday patio potluck? — It', hint: 'turn out · past', after: 'unforgettable!', answers: ['turned out'], answerLine: 'It turned out unforgettable!' },
    ],
    wordBank: ['get along with', 'catch up with', 'end up', 'turn out', 'check out', 'show up'],
    vocabGaps: [
      { before: 'Friendly potlucks make it easy to', after: 'new neighbors on your street.', answers: ['get along with'] },
      { before: 'Mei-Ling reached out early so everyone could', after: 'old dorm friends.', answers: ['catch up with'] },
      { before: 'Whenever we swap camp stories, we always', after: 'staying past midnight.', answers: ['end up'] },
      { before: 'Simple backyard gatherings often', after: 'better than formal dinners.', answers: ['turn out'] },
      { before: 'Let’s walk over to the shaded patio and', after: 'the cookbook swap.', answers: ['check out'] },
      { before: 'We hoped twenty alumni would come, yet thirty-five decided to', after: '!', answers: ['show up'] },
    ],
    order: [
      { words: ['with old friends', 'came to', 'Thirty-five alumni', 'catch up'], answer: ['Thirty-five alumni', 'came to', 'catch up', 'with old friends'], end: '.', rule: 'A' },
      { words: ['until midnight', 'ended up', 'trading stories', 'The classmates'], answer: ['The classmates', 'ended up', 'trading stories', 'until midnight'], end: '.', rule: 'B' },
      { words: ['right away', 'got along with', 'The new couple', 'the whole block'], answer: ['The new couple', 'got along with', 'the whole block', 'right away'], end: '.', rule: 'A' },
      { words: ['far warmer', 'turned out', 'The reunion', 'than we imagined'], answer: ['The reunion', 'turned out', 'far warmer', 'than we imagined'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Reunions, Potlucks & How Plans Turned Out',
    topicTitle: 'Reunions, Potlucks & How Plans Turned Out',
    goalSummary:
      'Chat for 3–5 short turns about a gathering, reunion, dinner, or casual hangout that surprised you. Use at least 3 Day 62 phrasal verbs — including BOTH Rule A (get along with / catch up with / show up / check out) AND Rule B (end up + -ing / turn out) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice natural American conversational phrasal verbs. First question: tell me about a get-together, reunion, or casual meetup where you went to catch up with someone—how did the evening turn out?',
    openingAudio: '/audio/day62/coach_open.mp3',
    prompt: 'Tell your AI coach about a reunion, potluck, or casual hangout using social phrasal verbs (Rule A) and outcome phrasal verbs (Rule B).',
    intent: 'past_story',
    placeholder: 'Type or speak a full sentence, e.g. I dropped by a friend’s patio potluck, got along with everyone, and ended up staying until eleven...',
    grammarRequirement: 'Use at least 3 Day 62 phrasal verbs — including BOTH Rule A (get along with / catch up with / show up / check out) AND Rule B (end up + -ing / turn out).',
    vocabRequirement: 'Use at least 2 phrasal verbs from today’s Vocabulary.',
    grammarGoalLabel: 'Conversational phrasal verbs',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'social / outcome phrasal verb',
    ideas: [
      'I reached out to an old classmate and we showed up early to check out a new bakery.',
      'I get along with my neighbors so well that we ended up hanging out on the patio for hours.',
      'Even though it rained at noon, our potluck turned out warm and lively.',
    ],
    example:
      'Last Sunday I reached out to an old college friend and invited her to drop by our neighborhood potluck. Nearly twenty people showed up on the patio, and she got along with everyone immediately while we caught up with each other’s news. After someone brought up travel stories, we ended up laughing under the string lights until ten, and the whole night turned out unforgettable.',
  },
};
