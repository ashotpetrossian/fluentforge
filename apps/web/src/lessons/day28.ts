/**
 * Day 28 — "Putting the Whole Story Together" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 7 (Week 4 Finale before Week 4 Checkpoint Quiz). 100% original text
 * (~265 running words, B1 Preliminary length), American spelling, international names
 * only (Valeria Cruz, Noah Park), zero vocabulary or grammar overlap with Days 1–27.
 */
import type { LessonDefinition } from './types';

export const DAY28: LessonDefinition = {
  id: 'day-28',
  day: 28,
  title: 'Putting the Whole Story Together',
  cardSubtitle: 'Week 4 Finale · Multi-Layer Storytelling (had + V3 → was -ing → Past Simple / managed to) + Reported Voices, Reactions & Phrasal Verbs',
  grammarTopic: 'Upper-B1 Narrative & Conversation Integration: Sequencing Past Layers + Reported Speech, -ed/-ing & Phrasal Verbs',
  vocabLead: 'Polished Upper-B1 storytelling words for summarizing memorable journeys, naming turning points, sharing fresh perspectives, and tying every narrative detail together. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'episode', meaning: 'one complete installment in a podcast, radio series, or television show', example: 'Valeria’s latest podcast episode blends city sounds with real traveler voices.', audio: '/audio/day28/v0.mp3' },
    { word: 'highlight', meaning: 'the brightest, best, or most exciting moment of a trip or event', example: 'Hearing strangers laugh over hot stew became the highlight of Noah’s autumn.', audio: '/audio/day28/v1.mp3' },
    { word: 'memorable', meaning: 'vivid and special enough to stay in your mind for years', example: 'A sudden storm turned an ordinary interview into a memorable afternoon.', audio: '/audio/day28/v2.mp3' },
    { word: 'reflect', meaning: 'to pause and think calmly about what an experience taught you', example: 'Good endings give listeners a quiet moment to reflect on the whole journey.', audio: '/audio/day28/v3.mp3' },
    { word: 'summary', meaning: 'a clear, brief overview capturing only the key points of a story', example: 'Before printing the final transcript, she records a thirty-second summary.', audio: '/audio/day28/v4.mp3' },
    { word: 'turning point', meaning: 'the key moment when a story shifts into a completely new direction', example: 'Losing his paper map became the unexpected turning point of his trip.', audio: '/audio/day28/v5.mp3' },
    { word: 'appreciate', meaning: 'to feel genuine gratitude for something valuable or meaningful', example: 'Working late nights taught Noah to appreciate calm, steady teamwork.', audio: '/audio/day28/v6.mp3' },
    { word: 'perspective', meaning: 'a personal point of view or fresh way of looking at a situation', example: 'Travel podcasts help audiences see everyday streets from a new perspective.', audio: '/audio/day28/v7.mp3' },
    { word: 'combine', meaning: 'to blend two or more elements smoothly into one strong whole', example: 'Great storytellers combine earlier background with vivid turning points.', audio: '/audio/day28/v8.mp3' },
    { word: 'journey', meaning: 'a trip from place to place, or a longer personal path of growth', example: 'Every memorable journey has a small surprise that changes your plans.', audio: '/audio/day28/v9.mp3' },
  ],

  match: ['episode', 'highlight', 'memorable', 'reflect', 'perspective', 'journey'],
  matchMeaningOrder: ['perspective', 'memorable', 'journey', 'episode', 'reflect', 'highlight'],

  text: [
    {
      heading: null,
      text: 'At Upper-B1 level, great speakers don’t keep grammar rules in separate boxes—they combine past layers ("had + V3" → "was -ing" → "Past Simple / managed to") with reported voices, expressive "-ed/-ing" reactions, and natural phrasal verbs.',
      audio: '/audio/day28/intro.mp3',
    },
    {
      heading: 'Valeria Cruz, 35, travel podcast producer, Santa Fe',
      text: '\u201CWhen I edit a travel podcast episode in Santa Fe, I always check the transcript to see how each story layers time. Last October, light desert rain was falling while I was testing my portable microphone on an adobe plaza. My guest had already arrived early, yet my recorder suddenly froze! For five tense minutes I felt pretty frustrated, until I figured it out and managed to pick it up before thunder rolled in. During our chat, he told me that losing his map in New Mexico had become the turning point of his journey and promised he would reflect on that fresh perspective forever. Combining real rain sounds with his warm voice turned a messy afternoon into the most memorable highlight of our season—listeners wrote that they were completely amazed!\u201D',
      audio: '/audio/day28/valeria.mp3',
    },
    {
      heading: 'Noah Park, 30, night-market chef, Philadelphia',
      text: '\u201CEvery Friday in Philadelphia, I tie on my canvas apron and simmer ginger stew for a lively night-market crowd. I\u2019ve been running this stall for three years, and it still makes me appreciate teamwork from a fresh perspective. One memorable November night, guests were lining up while steam was rising from the kettle—just as I realized our crew had run out of green onions! I refused to put the fix off. My cousin sprinted to a corner market, picked them up in four minutes, and told me not to worry because the crowd was absolutely thrilled by the aroma. That busy evening became a real turning point in my cooking journey; when a radio host aired a short summary of our stall, I said that combining calm humor with hustle was the highlight I\u2019d always reflect on.\u201D',
      audio: '/audio/day28/noah.mp3',
    },
  ],

  helpfulWords: [
    { word: 'microphone', meaning: 'a handheld or clip-on device that captures clear voice audio for recordings' },
    { word: 'transcript', meaning: 'the full written text version of a recorded podcast or interview' },
    { word: 'stew', meaning: 'a rich, slow-simmered pot of tender vegetables, broth, and warm spices' },
    { word: 'apron', meaning: 'a sturdy cloth cover tied over your clothes to stay clean while cooking' },
  ],

  trueFalse: [
    { statement: 'When Valeria’s recorder froze in Santa Fe, her podcast guest had already arrived early.', answer: true, why: '\u201CMy guest had already arrived early, yet my recorder suddenly froze!\u201D' },
    { statement: 'Valeria canceled the Santa Fe interview because she could not fix her portable microphone.', answer: false, why: '\u201CFor five tense minutes I felt pretty frustrated, until I figured it out and managed to pick it up before thunder rolled in.\u201D' },
    { statement: 'Noah has been running his Philadelphia night-market stew stall for three years.', answer: true, why: '\u201CI\u2019ve been running this stall for three years, and it still makes me appreciate teamwork from a fresh perspective.\u201D' },
    { statement: 'On that busy November night, Noah’s crew ran out of canvas aprons while guests were lining up.', answer: false, why: '\u201COne memorable November night, guests were lining up while steam was rising from the kettle—just as I realized our crew had run out of green onions!\u201D' },
    { statement: 'Noah’s cousin sprinted to a corner market, picked up green onions in four minutes, and told Noah not to worry.', answer: true, why: '\u201CMy cousin sprinted to a corner market, picked them up in four minutes, and told me not to worry because the crowd was absolutely thrilled by the aroma.\u201D' },
  ],

  choice: [
    {
      question: 'What did Valeria’s podcast guest say had become the turning point of his journey?',
      options: [
        'Fixing a portable microphone on an adobe plaza.',
        'Losing his map in New Mexico.',
        'Listening to a summary of his own transcript.',
      ],
      answer: 1,
      why: '\u201CDuring our chat, he told me that losing his map in New Mexico had become the turning point of his journey...\u201D',
    },
    {
      question: 'When a radio host aired a summary of Noah’s stall, what did Noah say was the highlight he would always reflect on?',
      options: [
        'Combining calm humor with hustle alongside his team.',
        'Closing his stall early every rainy Friday.',
        'Shopping at three markets before sunrise.',
      ],
      answer: 0,
      why: '\u201C...I said that combining calm humor with hustle was the highlight I\u2019d always reflect on.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Upper-B1 Narrative & Conversation Integration (Week 4 Finale)',
    subtitle: 'Weave all of Week 4 into one fluent story: layer earlier setup (had + V3) → live backdrop (was/were + -ing) → turning point (Past Simple / managed to), then enrich it with reported speech, -ed/-ing reactions, and phrasal verbs!',
    visual: {
      kind: 'b1_narrative_layers',
      layers: [
        { step: '1 · Earlier Setup', tense: 'Past Perfect (had + V3)', example: 'Her guest had already arrived early.', tone: 'blue' },
        { step: '2 · Live Backdrop', tense: 'Past Cont. (was / were -ing)', example: 'Rain was falling while she tested mics.', tone: 'green' },
        { step: '3 · Turning Point', tense: 'Past Simple / managed to', example: 'She figured it out & managed to record!', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'He said me he had ran out.', good: 'He told me he had run out.' },
        { bad: 'She figured out it quickly.', good: 'She figured it out quickly.' },
        { bad: 'Guests felt very thrilled.', good: 'Guests felt absolutely thrilled.' },
        { bad: 'He could save stew that night!', good: 'He managed to save the stew!' },
      ],
    },
    rules: {
      A: {
        title: 'Sequencing Past Layers — Earlier Setup (had + V3) → Backdrop (was -ing) → Turning Point (Past Simple / managed to)',
        formula: 'Earlier (had + V3)  +  Scene in progress (was/were + -ing)  +  Turning point (Past Simple / managed to)',
        examples: [
          'Rain was falling while I was testing my mic, and my guest had already arrived.',
          'Guests were lining up just as I realized our crew had run out of green onions!',
          'Even though the recorder froze, Valeria finally managed to save the episode.',
        ],
        wrongHint: 'Rule A: stack tenses by time order—use "had + V3" for what happened BEFORE the scene, "was/were + -ing" for the background action, and Past Simple or "managed to" for the specific turning point.',
        noticeWrongHint: 'Look again: layering Past Perfect ("had + V3"), Past Continuous ("was/were -ing"), and a Past Simple / "managed to" turning point follows Rule A.',
      },
      B: {
        title: 'Reported Voices, Expressive Reactions & Phrasal Verbs in One Story',
        formula: 'told + person (not) to / said (that) + backshift   ·   absolutely + extreme adj   ·   split pronoun (picked them up / figured it out)',
        examples: [
          'He told me that losing his map had become the turning point of his journey.',
          'My cousin picked them up in four minutes and told me not to worry.',
          'The crowd was absolutely thrilled by the aroma, and listeners were completely amazed!',
        ],
        wrongHint: 'Rule B: keep all Week 4 conversation polish sharp—use "told + person" (never "said me"), split pronouns in separable phrasal verbs ("figured it out", "picked them up"), and pair "absolutely/completely" with extreme adjectives.',
        noticeWrongHint: 'Look again: reported speech ("told me not to worry"), separable phrasal verbs ("figured it out", "picked them up"), and extreme modifiers ("absolutely thrilled") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'The 3-layer storytelling rhythm:',
        body: 'Start by painting the scene ("Guests were lining up…"), jump one step back to explain the surprise ("…we had run out of onions!"), and land the turning point with action ("My cousin managed to pick them up in four minutes!").',
      },
      {
        lead: 'Check the 4 classic Week 4 traps when speaking fast:',
        body: '1) Use "had + V3" ("had run", NOT "had ran"). 2) Use "told + person" (NOT "said me"). 3) Split pronouns ("figured it out", NOT "figured out it"). 4) Pair extreme words with "absolutely / completely" ("completely amazed", NOT "very amazed").',
      },
    ],
    highlightButton: 'Highlight Week 4 narrative layers & expressions in the text',
    highlightRegex:
      /\b(was falling|was testing|had already arrived|pretty frustrated|figured it out|managed to pick it up|told me that losing|had become|promised he would reflect|completely amazed|I[’']ve been running|were lining up|was rising|had run out of|put the fix off|picked them up|told me not to worry|absolutely thrilled)\b/g,
    noticePrompt: 'Which Week 4 integration layer is highlighted — Rule A (Sequencing Past Layers: had + V3 / was -ing / managed to) or Rule B (Reported Voices, Reactions & Phrasal Verbs)?',
    notice: [
      { sentence: 'Guests were lining up just as Noah realized his crew had run out of herbs.', rule: 'A' },
      { sentence: 'My cousin picked them up in four minutes and told me not to worry.', rule: 'B' },
      { sentence: 'Rain was falling while she tested her mic, yet she managed to record the episode.', rule: 'A' },
      { sentence: 'Listeners wrote that they were completely amazed by the memorable finale.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Rain was falling while Valeria tested her mic, and her guest had already arrived.', 'Rain fell while Valeria had tested her mic, and her guest was already arriving.'], answer: 0, rule: 'A' },
      { options: ['The recorder froze, yet Valeria figured out it before thunder started.', 'The recorder froze, yet Valeria figured it out before thunder started.'], answer: 1, rule: 'B' },
      { options: ['Noah’s cousin told him not to worry because guests were absolutely thrilled.', 'Noah’s cousin said him don’t worry because guests were very thrilled.'], answer: 0, rule: 'B' },
      { options: ['Noah has been running his night-market stall for three years and has served thousands.', 'Noah runs his night-market stall for three years and has been serving thousands.'], answer: 0, rule: 'A' },
      { options: ['Despite the recorder glitch, she finally managed to capture a memorable episode.', 'Despite the recorder glitch, she could finally capture a memorable episode.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the mixed Week 4 mistake in each storytelling sentence',
    rewriteHint: 'Check all Week 4 rules: Past Perfect V3, reported speech, phrasal verb pronoun split, extreme modifiers, and "managed to". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Noah realized his crew had ran out of green onions right before dinner.', word: 'fix', answers: ['Noah realized his crew had run out of green onions right before dinner.'], rule: 'A' },
      { sentence: 'Valeria’s guest said her that losing his map had changed his perspective.', word: 'fix', answers: ["Valeria's guest told her that losing his map had changed his perspective.", "Valeria's guest told her losing his map had changed his perspective."], rule: 'B' },
      { sentence: 'His cousin found fresh onions and picked up them in four minutes.', word: 'fix', answers: ['His cousin found fresh onions and picked them up in four minutes.'], rule: 'B' },
      { sentence: 'The Friday night crowd felt very thrilled by the ginger stew aroma.', word: 'fix', answers: ['The Friday night crowd felt absolutely thrilled by the ginger stew aroma.', 'The Friday night crowd felt completely thrilled by the ginger stew aroma.', 'The Friday night crowd felt really thrilled by the ginger stew aroma.'], rule: 'B' },
      { sentence: 'Even though the microphone froze, Valeria could save the whole episode!', word: 'fix', answers: ['Even though the microphone froze, Valeria managed to save the whole episode!', 'Even though the microphone froze, Valeria was able to save the whole episode!'], rule: 'A' },
      { sentence: 'His cousin told him don’t worry while guests were lining up.', word: 'fix', answers: ['His cousin told him not to worry while guests were lining up.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete the two-story Week 4 narrative',
    verbFormHint: 'Choose the exact tense, reported form, extreme modifier, or pronoun split that fits each moment.',
    verbForm: [
      { before: 'Light desert rain', hint: 'fall · backdrop', after: 'while Valeria tested her portable microphone.', answers: ['was falling'], rule: 'A' },
      { before: 'By the time she checked the bench, her guest', hint: 'already / arrive', after: 'with his notebook.', answers: ['had already arrived'], rule: 'A' },
      { before: 'Noah has been running the stall for three years, and he', hint: 'serve · count', after: 'thousands of bowls of stew.', answers: ['has served', "'s served"], rule: 'A' },
      { before: 'The recorder looked confusing at first, yet Valeria', hint: 'figure out / it', after: 'in five minutes.', answers: ['figured it out'], rule: 'B' },
      { before: 'The podcast listeners wrote that they were', hint: 'very / completely', after: 'amazed by the story.', answers: ['completely', 'absolutely', 'really'], rule: 'B' },
      { before: 'His cousin sprinted back and told Noah', hint: 'not / worry', after: 'about the line.', answers: ['not to worry'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the podcast interview wrap-up',
    questionsHint: 'Combine Week 4 grammar cleanly to finish each interview line.',
    questionsWrongHint: 'Check: Past Perfect ("had + V3"), reported speech ("told + person / would"), phrasal verbs ("picked them up"), and "managed to" for one hard win.',
    questions: [
      { before: 'Why did Noah pause? Because his crew', hint: 'run out of · earlier', after: 'green onions.', answers: ['had run out of'], answerLine: 'Because his crew had run out of green onions!' },
      { before: 'How did his cousin help? He', hint: 'pick up / them', after: 'at a corner market.', answers: ['picked them up'], answerLine: 'He picked them up in just four minutes.' },
      { before: 'What did the guest promise? He promised he', hint: 'will / reflect', after: 'on that trip forever.', answers: ['would reflect'], answerLine: 'He promised he would reflect on that trip forever.' },
      { before: 'Did Valeria save the recording? Yes, she finally', hint: 'manage / save', after: 'the whole episode!', answers: ['managed to save'], answerLine: 'Yes, she finally managed to save the whole episode!' },
      { before: 'How long has Noah cooked at the night market? He', hint: 'run · duration', after: 'the stall for three years.', answers: ['has been running', "'s been running"], answerLine: 'He has been running the stall for three years.' },
    ],
    wordBank: ['episode', 'highlight', 'memorable', 'reflect', 'perspective', 'journey'],
    vocabGaps: [
      { before: 'Valeria checked every quote in the transcript before releasing the new', after: '.', answers: ['episode'] },
      { before: 'Combining live rain sounds with a warm story became the', after: 'of her season.', answers: ['highlight'] },
      { before: 'That busy November night turned into a truly', after: 'evening for Noah’s crew.', answers: ['memorable'] },
      { before: 'Quiet endings give listeners space to', after: 'on what a trip meant.', answers: ['reflect'] },
      { before: 'Hearing travelers’ voices helps audiences see familiar cities from a new', after: '.', answers: ['perspective'] },
      { before: 'Losing his map became the unexpected turning point of his', after: '.', answers: ['journey'] },
    ],
    order: [
      { words: ['while she', 'Rain was falling', 'her microphone', 'was testing'], answer: ['Rain was falling', 'while she', 'was testing', 'her microphone'], end: '.', rule: 'A' },
      { words: ['not to worry', 'Noah’s cousin', 'told him', 'about the line'], answer: ['Noah’s cousin', 'told him', 'not to worry', 'about the line'], end: '.', rule: 'B' },
      { words: ['in four minutes', 'up', 'picked', 'He', 'them'], answer: ['He', 'picked', 'them', 'up', 'in four minutes'], end: '.', rule: 'B' },
      { words: ['to record', 'finally', 'Valeria', 'managed', 'the episode'], answer: ['Valeria', 'finally', 'managed', 'to record', 'the episode'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Week 4 Finale — Telling a Multi-Layer Personal Story',
    topicTitle: 'Week 4 Finale — Telling a Multi-Layer Personal Story',
    goalSummary:
      'Put everything from Week 4 together over 3–5 engaging turns! Share a memorable turning point or highlight from your life or travels. Use at least 3 Week 4 structures — combining BOTH Rule A (Past Layers: had + V3, was/were -ing, or managed to) AND Rule B (Reported Speech, an -ed/-ing + extreme modifier, or a separable phrasal verb) — plus 2 lesson words.',
    openingMessage:
      'Welcome to the Week 4 Finale! Today you are the guest on our storytelling podcast. First question: tell me about a memorable turning point or highlight from a trip, project, or busy day—what had already happened, what was going on around you, and how did you manage to handle it?',
    openingAudio: '/audio/day28/coach_open.mp3',
    prompt: 'Tell a vivid Upper-B1 story to your AI coach combining Past Perfect, Past Continuous, managed to, reported speech, -ed/-ing reactions, and phrasal verbs.',
    intent: 'past_story',
    placeholder: 'Type or speak your story, e.g. Last autumn rain was falling while we were setting up, and we realized we had run out of cups—yet we managed to figure it out...',
    grammarRequirement: 'Combine at least 3 Week 4 forms — including BOTH Rule A (had + V3 / was -ing / managed to) AND Rule B (reported speech, -ed/-ing modifier, or phrasal verb).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Week 4 narrative mix',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Week 4 narrative form',
    ideas: [
      'Rain was falling while we were arriving, and I realized I had forgotten my notes—yet I managed to figure it out!',
      'My teammate told me not to panic and promised that everything would turn into a memorable highlight.',
      'We had been preparing all week, so seeing the audience completely amazed gave me a fresh perspective.',
      'Looking back to reflect on that journey, that stressful moment became the turning point I appreciate most.',
    ],
    example:
      'Last fall I helped host a neighborhood storytelling night, and it became the most memorable highlight of my year! Rain was falling while we were testing the microphone, and I suddenly realized our crew had run out of printed programs. For a minute I felt pretty frustrated, yet I refused to put the fix off—my sister sprinted to a copy shop, picked them up in five minutes, and told me not to worry because the crowd was absolutely thrilled! Looking back to reflect on that journey, managing to stay calm gave me a fresh perspective I still appreciate today.',
  },
};
