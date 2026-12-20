/**
 * Day 26 — "Thrilled or Thrilling?" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 5. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Aisha Kamara, Liam O'Connor),
 * zero vocabulary or grammar overlap with Days 1–25.
 */
import type { LessonDefinition } from './types';

export const DAY26: LessonDefinition = {
  id: 'day-26',
  day: 26,
  title: 'Thrilled or Thrilling?',
  cardSubtitle: 'Expressive reviews & reactions · -ed vs. -ing Adjectives & Normal vs. Extreme Modifiers (very / absolutely)',
  grammarTopic: '-ed vs. -ing Adjectives & Gradable vs. Extreme Modifiers (very / pretty vs. absolutely / completely)',
  vocabLead: 'Vivid Upper-B1 adjectives for describing movies, wild scenery, personal reactions, and vivid opinions without mixing up "-ed" and "-ing". You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'fascinating', meaning: 'extremely interesting and able to hold your full attention', example: 'Everyone called the documentary’s glacier footage absolutely fascinating.', audio: '/audio/day26/v0.mp3' },
    { word: 'amazed', meaning: 'filled with deep wonder and surprise at something extraordinary', example: 'Hikers are completely amazed when sunrise hits the blue Alaskan ice.', audio: '/audio/day26/v1.mp3' },
    { word: 'confusing', meaning: 'unclear or hard to follow, making people feel unsure', example: 'The opening mystery scene felt a bit confusing at first.', audio: '/audio/day26/v2.mp3' },
    { word: 'frustrated', meaning: 'feeling annoyed or impatient when something will not go smoothly', example: 'Adjusting a stiff tripod in heavy wind can make anyone feel frustrated.', audio: '/audio/day26/v3.mp3' },
    { word: 'thrilling', meaning: 'causing a strong rush of excitement, suspense, or wonder', example: 'By the second half, the plot twist became absolutely thrilling.', audio: '/audio/day26/v4.mp3' },
    { word: 'inspiring', meaning: 'filling people with fresh energy, hope, or creative motivation', example: 'Aisha loves choosing films with warm, inspiring endings.', audio: '/audio/day26/v5.mp3' },
    { word: 'boring', meaning: 'dull and uninteresting, making time drag slowly', example: 'Watching dawn break over a quiet valley is never boring.', audio: '/audio/day26/v6.mp3' },
    { word: 'surprised', meaning: 'feeling sudden wonder when something unexpected happens', example: 'Liam was surprised when a calm fox trotted right past his tripod.', audio: '/audio/day26/v7.mp3' },
    { word: 'freezing', meaning: 'extremely cold—far colder than chilly or cool', example: 'Even in May, the glacier wind feels absolutely freezing before sunrise.', audio: '/audio/day26/v8.mp3' },
    { word: 'delighted', meaning: 'extremely happy and pleased about a wonderful result', example: 'Aisha felt completely delighted when ten new members joined the club.', audio: '/audio/day26/v9.mp3' },
  ],

  match: ['fascinating', 'amazed', 'confusing', 'frustrated', 'freezing', 'delighted'],
  matchMeaningOrder: ['freezing', 'confusing', 'delighted', 'fascinating', 'frustrated', 'amazed'],

  text: [
    {
      heading: null,
      text: 'One suffix can completely change your meaning in English: "-ed" adjectives describe how a person FEELS ("amazed, frustrated"), while "-ing" adjectives describe what CAUSES the feeling ("thrilling, confusing"). Pair normal adjectives with "very / pretty", and extreme adjectives with "absolutely / completely"!',
      audio: '/audio/day26/intro.mp3',
    },
    {
      heading: 'Aisha Kamara, 27, film club host, Atlanta',
      text: '\u201CEvery Friday night in Atlanta, I host an independent cinema club where we watch international films with crisp English subtitles. Last week\u2019s detective story started out pretty confusing, so a few viewers felt a bit frustrated during the first twenty minutes—and nobody wants a boring movie night! By the second act, however, the sudden twist became absolutely thrilling, and the whole room was surprised by the inspiring finale. After the credits rolled, members stayed in the lobby calling the director\u2019s camera work absolutely fascinating. I felt completely delighted when ten newcomers signed up for next month\u2019s series right away.\u201D',
      audio: '/audio/day26/aisha.mp3',
    },
    {
      heading: 'Liam O\u2019Connor, 33, nature photographer, Anchorage',
      text: '\u201CSetting up my metal tripod beside an Alaskan glacier at five in the morning is never boring, though the mountain wind feels absolutely freezing! I keep warmers inside my gloves because stiff fingers can make changing lenses pretty frustrating—yet I never feel frustrated for long once the sky turns pink. Visitors who hike out with me are always completely amazed when golden sunlight lights up ancient blue ice. Last Thursday I was surprised when a curious red fox stepped calmly past my tripod without making a sound. Capturing that fascinating wildlife scene felt truly inspiring, and the printed gallery photos left our studio clients absolutely delighted.\u201D',
      audio: '/audio/day26/liam.mp3',
    },
  ],

  helpfulWords: [
    { word: 'glacier', meaning: 'a huge, slow-moving river of dense ancient ice carved through mountains' },
    { word: 'cinema', meaning: 'a movie theater, especially one showing independent or classic films' },
    { word: 'subtitle', meaning: 'translated text shown at the bottom of a movie screen so viewers follow along' },
    { word: 'tripod', meaning: 'a sturdy three-legged stand that holds a camera steady for sharp photos' },
  ],

  trueFalse: [
    { statement: 'Aisha hosts an independent cinema club in Atlanta where films are shown with English subtitles.', answer: true, why: '\u201CEvery Friday night in Atlanta, I host an independent cinema club where we watch international films with crisp English subtitles.\u201D' },
    { statement: 'Everyone at Aisha’s film club found the detective story boring from start to finish.', answer: false, why: '\u201CBy the second act, however, the sudden twist became absolutely thrilling, and the whole room was surprised by the inspiring finale.\u201D' },
    { statement: 'Liam says the wind beside the Alaskan glacier feels warm and gentle at five in the morning.', answer: false, why: '\u201C...though the mountain wind feels absolutely freezing!\u201D' },
    { statement: 'Liam was surprised last Thursday when a curious red fox walked right past his tripod.', answer: true, why: '\u201CLast Thursday I was surprised when a curious red fox stepped calmly past my tripod without making a sound.\u201D' },
    { statement: 'The gallery clients were absolutely delighted with Liam’s printed wildlife photos.', answer: true, why: '\u201C...and the printed gallery photos left our studio clients absolutely delighted.\u201D' },
  ],

  choice: [
    {
      question: 'Why did a few viewers feel a bit frustrated during the first twenty minutes of Aisha’s film?',
      options: [
        'Because the English subtitles disappeared from the screen.',
        'Because the detective story started out pretty confusing.',
        'Because the cinema air conditioning felt absolutely freezing.',
      ],
      answer: 1,
      why: '\u201CLast week\u2019s detective story started out pretty confusing, so a few viewers felt a bit frustrated during the first twenty minutes...\u201D',
    },
    {
      question: 'Why does Liam keep hand warmers inside his gloves near the glacier?',
      options: [
        'Because stiff fingers make changing camera lenses pretty frustrating.',
        'Because he wants to warm up his metal tripod.',
        'Because he likes feeding foxes on the trail.',
      ],
      answer: 0,
      why: '\u201CI keep warmers inside my gloves because stiff fingers can make changing lenses pretty frustrating...\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: -ed vs. -ing Adjectives & Normal vs. Extreme Modifiers',
    subtitle: 'Use "-ed" for how a PERSON feels and "-ing" for what CAUSES that feeling—and pair normal adjectives with "very / pretty / quite", but extreme adjectives with "absolutely / completely"!',
    visual: {
      kind: 'ed_ing_modifiers',
      pairs: [
        ['amazed', 'amazing'],
        ['frustrated', 'frustrating'],
        ['surprised', 'surprising'],
        ['bored', 'boring'],
      ],
      gradableNote: 'very / pretty / quite + normal (cold, confusing, boring)',
      extremeNote: 'absolutely / completely + extreme (freezing, amazed, delighted)',
      watchOut: [
        { bad: 'I was very boring at the talk.', good: 'I was very bored at the talk.' },
        { bad: 'The opening scene was confused.', good: 'The opening scene was confusing.' },
        { bad: 'The glacier wind is very freezing!', good: 'The wind is absolutely freezing!' },
        { bad: 'She felt very delighted today.', good: 'She felt completely delighted.' },
      ],
    },
    rules: {
      A: {
        title: '-ed (Person’s Feeling) vs. -ing (Thing / Event Causing the Feeling)',
        formula: 'Person feels -ed (amazed / frustrated / surprised / delighted)   ·   Thing is -ing (fascinating / confusing / thrilling / boring)',
        examples: [
          'The detective story started out pretty confusing, so viewers felt a bit frustrated.',
          'Everyone was surprised by the inspiring finale.',
          'Hikers are completely amazed when sunrise lights up the blue glacier.',
        ],
        wrongHint: 'Rule A: "-ed" describes how someone FEELS inside ("I felt frustrated / bored / surprised"); "-ing" describes the movie, place, or problem ("a confusing plot / a boring wait").',
        noticeWrongHint: 'Look again: sentences contrasting how a person feels (-ed) with what causes the feeling (-ing) follow Rule A.',
      },
      B: {
        title: 'Normal Modifiers (very / pretty / quite / a bit) vs. Extreme Modifiers (absolutely / completely)',
        formula: 'very / pretty / a bit + normal (cold, boring, confusing, frustrated)   ·   absolutely / completely + extreme (freezing, fascinating, thrilling, amazed, delighted)',
        examples: [
          'The plot started out pretty confusing, and guests felt a bit frustrated. (normal!)',
          'The glacier wind feels absolutely freezing, yet the colors are absolutely fascinating! (extreme!)',
          'Aisha felt completely delighted, and visitors were completely amazed. (extreme — NEVER "very freezing" or "very delighted"!)',
        ],
        wrongHint: 'Rule B: NEVER use "very" before extreme adjectives ("freezing, fascinated, fascinating, amazed, delighted, thrilling")—use "absolutely" or "completely" (or "really") instead!',
        noticeWrongHint: 'Look again: choosing between normal modifiers ("very / pretty / a bit") and extreme modifiers ("absolutely / completely") follows Rule B.',
      },
    },
    notes: [
      {
        lead: 'Don’t accidentally call YOURSELF "boring"!',
        body: 'Saying "I was boring" means YOU put other people to sleep! When a lecture drags on, the lecture is "boring", so you feel "bored".',
      },
      {
        lead: 'The safe bridge word: "really" works with BOTH!',
        body: 'Avoid "very + extreme" ("very freezing" ✗) and "absolutely + normal" ("absolutely cold" ✗). Use "very/pretty" with normal adjectives, "absolutely/completely" with extreme ones—and remember "really" works naturally with both!',
      },
    ],
    highlightButton: 'Highlight -ed/-ing adjectives & modifiers in the text',
    highlightRegex:
      /\b(pretty confusing|a bit frustrated|boring|absolutely thrilling|surprised|inspiring|absolutely fascinating|completely delighted|absolutely freezing|pretty frustrating|completely amazed|fascinating|absolutely delighted)\b/g,
    noticePrompt: 'Which rule does each sentence mainly illustrate — Rule A (-ed feeling vs. -ing cause) or Rule B (Extreme modifier: absolutely / completely + extreme adjective)?',
    notice: [
      { sentence: 'The movie plot was confusing, so several viewers felt frustrated.', rule: 'A' },
      { sentence: 'At five in the morning, the glacier wind feels absolutely freezing!', rule: 'B' },
      { sentence: 'Liam was surprised when a calm red fox stepped past his tripod.', rule: 'A' },
      { sentence: 'Aisha felt completely delighted when ten newcomers signed up.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['The subtitles disappeared, so the guests felt very confusing.', 'The subtitles disappeared, so the guests felt very confused.'], answer: 1, rule: 'A' },
      { options: ['The dawn wind beside the glacier was absolutely freezing!', 'The dawn wind beside the glacier was very freezing!'], answer: 0, rule: 'B' },
      { options: ['That independent documentary was boring, so I felt bored.', 'That independent documentary was bored, so I felt boring.'], answer: 0, rule: 'A' },
      { options: ['Aisha felt very delighted when ten new members joined.', 'Aisha felt completely delighted when ten new members joined.'], answer: 1, rule: 'B' },
      { options: ['Everyone called the wildlife footage absolutely fascinating.', 'Everyone called the wildlife footage absolutely cold.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the -ed/-ing adjective or modifier mistake in each line',
    rewriteHint: 'Use "-ed" for human feelings, "-ing" for causes, and "absolutely / completely" with extreme adjectives like "freezing / amazed / delighted / fascinating". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I felt very boring during the slow first ten minutes.', word: 'fix', answers: ['I felt very bored during the slow first ten minutes.'], rule: 'A' },
      { sentence: 'The detective film’s opening scene was pretty confused.', word: 'fix', answers: ["The detective film's opening scene was pretty confusing."], rule: 'A' },
      { sentence: 'By sunrise, the wind near the blue glacier felt very freezing.', word: 'fix', answers: ['By sunrise, the wind near the blue glacier felt absolutely freezing.', 'By sunrise, the wind near the blue glacier felt completely freezing.', 'By sunrise, the wind near the blue glacier felt really freezing.'], rule: 'B' },
      { sentence: 'The studio clients were very delighted with the fox prints.', word: 'fix', answers: ['The studio clients were absolutely delighted with the fox prints.', 'The studio clients were completely delighted with the fox prints.', 'The studio clients were really delighted with the fox prints.'], rule: 'B' },
      { sentence: 'Liam was surprising when a curious red fox stepped past his tripod.', word: 'fix', answers: ['Liam was surprised when a curious red fox stepped past his tripod.'], rule: 'A' },
      { sentence: 'Hikers are always very amazed by the glowing Alaskan ice.', word: 'fix', answers: ['Hikers are always completely amazed by the glowing Alaskan ice.', 'Hikers are always absolutely amazed by the glowing Alaskan ice.', 'Hikers are always really amazed by the glowing Alaskan ice.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right -ed/-ing form or modifier',
    verbFormHint: 'Check whether the blank describes a feeling (-ed), a cause (-ing), or needs "very" vs. "absolutely".',
    verbForm: [
      { before: 'The second-act plot twist was so', hint: 'thrill · -ed / -ing', after: 'that nobody checked their watch.', answers: ['thrilling'], rule: 'A' },
      { before: 'Stiff fingers make adjusting a camera tripod pretty', hint: 'frustrate · -ed / -ing', after: '.', answers: ['frustrating'], rule: 'A' },
      { before: 'Even in late spring, the mountain valley feels', hint: 'very / absolutely', after: 'freezing at dawn.', answers: ['absolutely', 'completely', 'really'], rule: 'B' },
      { before: 'Ten new film-club members were', hint: 'surprise · -ed / -ing', after: 'by the twist ending.', answers: ['surprised'], rule: 'A' },
      { before: 'Members stayed in the lobby calling the camera work', hint: 'very / absolutely', after: 'fascinating.', answers: ['absolutely', 'completely', 'really'], rule: 'B' },
      { before: 'The first twenty minutes felt', hint: 'pretty / absolutely', after: 'confusing, though the ending made sense.', answers: ['pretty', 'very', 'quite', 'a bit'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the lively movie & travel reactions',
    questionsHint: 'Choose the exact -ed / -ing adjective or extreme modifier that matches the context.',
    questionsWrongHint: 'Remember: people feel "-ed" ("amazed, surprised, frustrated, delighted"); things are "-ing" ("fascinating, thrilling, confusing, boring"); extreme words take "absolutely / completely".',
    questions: [
      { before: 'Did the detective film put you to sleep? — Not at all! It wasn’t', hint: 'bore', after: 'for a single second.', answers: ['boring'], answerLine: 'Not at all! It wasn’t boring for a single second.' },
      { before: 'How did the hikers feel at sunrise? — They were completely', hint: 'amaze', after: 'by the blue ice.', answers: ['amazed'], answerLine: 'They were completely amazed by the blue ice.' },
      { before: 'How cold was the glacier trail? — It was', hint: 'extreme modifier + cold', after: '!', answers: ['absolutely freezing', 'completely freezing', 'really freezing'], answerLine: 'It was absolutely freezing!' },
      { before: 'How did the audience feel about the ending? — Everyone felt', hint: 'inspire · feeling', after: 'to create something.', answers: ['inspired'], answerLine: 'Everyone felt inspired to create something.' },
      { before: 'How did Aisha react when ten newcomers signed up? — She was completely', hint: 'delight', after: '.', answers: ['delighted'], answerLine: 'She was completely delighted.' },
    ],
    wordBank: ['fascinating', 'amazed', 'confusing', 'frustrated', 'freezing', 'delighted'],
    vocabGaps: [
      { before: 'Everyone called the director’s camera work absolutely', after: '.', answers: ['fascinating'] },
      { before: 'Visitors are completely', after: 'when sunrise lights up the blue Alaskan ice.', answers: ['amazed'] },
      { before: 'The detective movie started out pretty', after: 'before the twist clicked.', answers: ['confusing'] },
      { before: 'Viewers felt a bit', after: 'until the second scene explained the clues.', answers: ['frustrated'] },
      { before: 'At five in the morning, the wind off the glacier feels absolutely', after: '.', answers: ['freezing'] },
      { before: 'Aisha felt completely', after: 'when ten newcomers joined the cinema club.', answers: ['delighted'] },
    ],
    order: [
      { words: ['absolutely', 'The mountain wind', 'at dawn', 'feels', 'freezing'], answer: ['The mountain wind', 'feels', 'absolutely', 'freezing', 'at dawn'], end: '.', rule: 'B' },
      { words: ['pretty confusing,', 'felt frustrated', 'The plot was', 'so guests'], answer: ['The plot was', 'pretty confusing,', 'so guests', 'felt frustrated'], end: '.', rule: 'A' },
      { words: ['delighted', 'completely', 'Aisha', 'the turnout', 'was', 'with'], answer: ['Aisha', 'was', 'completely', 'delighted', 'with', 'the turnout'], end: '.', rule: 'B' },
      { words: ['surprised', 'the inspiring finale', 'Everyone', 'by', 'was'], answer: ['Everyone', 'was', 'surprised', 'by', 'the inspiring finale'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Reviewing a Film, Trip, or Memorable Moment',
    topicTitle: 'Reviewing a Film, Trip, or Memorable Moment',
    goalSummary:
      'Spend 3–5 lively turns reviewing a movie, show, outdoor trip, or live event you experienced. Use at least 3 Day 26 forms — including BOTH Rule A (-ed feeling vs. -ing cause) AND Rule B (normal vs. extreme modifiers like "pretty confusing" or "absolutely freezing / completely amazed / absolutely delighted") — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice sharing vivid reactions using -ed / -ing adjectives and extreme modifiers like "absolutely" and "completely". First question: tell me about a film, documentary, or trip you experienced recently—what part felt thrilling or fascinating, and how did you feel?',
    openingAudio: '/audio/day26/coach_open.mp3',
    prompt: 'Review a movie, event, or outdoor experience with your AI coach using -ed vs. -ing adjectives and normal (very / pretty) vs. extreme (absolutely / completely) modifiers.',
    intent: 'opinion',
    placeholder: 'Type or speak your reaction, e.g. Last weekend I watched an absolutely fascinating documentary—I was completely amazed by the glacier scenes...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (-ed vs. -ing adjectives) AND Rule B (normal vs. extreme modifiers like absolutely / completely).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: '-ed/-ing & modifiers',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: '-ed/-ing or modifier form',
    ideas: [
      'The beginning of that film was pretty confusing, so I felt a bit frustrated at first.',
      'By the final scene, the twist was absolutely thrilling and left the whole audience completely amazed!',
      'Our winter hike was absolutely freezing, yet the mountain scenery was never boring.',
      'I was surprised by how inspiring the documentary felt—I was completely delighted we went.',
    ],
    example:
      'Last Friday I watched an international film with subtitles at a small neighborhood cinema. The first twenty minutes were pretty confusing, so I felt a bit frustrated, yet it was never boring! Halfway through, the mystery became absolutely thrilling, and the Alaskan glacier scenes looked absolutely freezing and completely fascinating. I was surprised by the inspiring ending and felt completely delighted that my friend had invited me!',
  },
};
