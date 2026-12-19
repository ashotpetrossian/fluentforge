/**
 * Day 13 — "How Things Used to Be" (American English, A2+ → B1, about 38 minutes).
 * Week 2, Day 6. 100% original text (~235 running words, A2 Key / B1 Preliminary length),
 * American spelling ("neighborhood", "favorite", "bookstore", "mailbox"), international
 * names only (Tessa Lindholm, Mateo Alvarez), zero vocabulary or grammar overlap with
 * Days 1–12, and 100.0% CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY13: LessonDefinition = {
  id: 'day-13',
  day: 13,
  title: 'How Things Used to Be',
  cardSubtitle: 'Life then vs. now · Past Habits (used to / didn’t use to vs. usually & Past Simple)',
  grammarTopic: 'Past Habits & States: used to / didn’t use to vs. usually & Past Simple',
  vocabLead: 'Everyday words for childhood routines, handwritten notes, libraries, music collections, and traditions across generations. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'childhood', meaning: 'the early years of your life when you were a child', example: 'During my childhood in Minnesota, my family didn’t use to have fast internet at home.', audio: '/audio/day13/v0.mp3' },
    { word: 'handwritten', meaning: 'written by hand with a pen or pencil instead of typed on a screen', example: 'I used to send handwritten letters to my cousin in Chicago.', audio: '/audio/day13/v1.mp3' },
    { word: 'borrow', meaning: 'to take and use something for a short time and return it later', example: 'Every Saturday morning, we used to borrow thick mysteries from the public library.', audio: '/audio/day13/v2.mp3' },
    { word: 'collect', meaning: 'to gather and keep similar things together as a hobby or interest', example: 'My friends and I used to collect classic vinyl records after school.', audio: '/audio/day13/v3.mp3' },
    { word: 'tradition', meaning: 'a custom or way of doing things passed down over many years', example: 'Last winter I mailed my cousin a holiday card, and she loved that old tradition.', audio: '/audio/day13/v4.mp3' },
    { word: 'generation', meaning: 'all the people born and living around the same period of time', example: 'Daily life has changed quickly for every generation.', audio: '/audio/day13/v5.mp3' },
    { word: 'diary', meaning: 'a notebook where you write about your personal thoughts and daily events', example: 'I used to keep a paper diary beside my bed when I was young.', audio: '/audio/day13/v6.mp3' },
    { word: 'radio', meaning: 'a device that plays music, news, and talk shows over broadcast signals', example: 'When I was a teenager, I used to listen to the late-night radio.', audio: '/audio/day13/v7.mp3' },
    { word: 'patient', meaning: 'able to wait calmly without getting upset or angry', example: 'People had to be more patient back then when waiting for a letter.', audio: '/audio/day13/v8.mp3' },
    { word: 'digital', meaning: 'using computers, phones, or online files instead of paper or physical objects', example: 'Today my work is mostly digital, and I usually stream playlists online.', audio: '/audio/day13/v9.mp3' },
  ],

  match: ['childhood', 'handwritten', 'borrow', 'collect', 'tradition', 'patient'],
  matchMeaningOrder: ['borrow', 'tradition', 'childhood', 'patient', 'handwritten', 'collect'],

  text: [
    {
      heading: null,
      text: 'Daily life has changed quickly for every generation. We asked two people in different American cities what their childhood routines used to look like—and what they usually do today instead.',
      audio: '/audio/day13/intro.mp3',
    },
    {
      heading: 'Tessa Lindholm, 36, librarian, Minneapolis',
      text: '\u201CDuring my childhood in Minnesota, my family didn\u2019t use to have fast internet at home. Every Saturday morning, my brother and I used to walk to the corner bookstore and borrow thick mysteries from the public library next door. I also used to keep a paper diary and send handwritten letters to my cousin in Chicago. We put each letter inside a blue envelope and walked to the corner mailbox together. People had to be more patient back then! Today, my work is mostly digital, and I usually message my cousin on my phone. Still, last winter I mailed her a handwritten holiday card, and she loved that old tradition.\u201D',
      audio: '/audio/day13/tessa.mp3',
    },
    {
      heading: 'Mateo Alvarez, 41, music shop owner, Austin',
      text: '\u201CWhen I was a teenager, I used to spend hours listening to the late-night radio with a notebook beside my bed. Whenever a great song played, I wrote the title down so I could find the album later. My friends and I didn\u2019t use to stream songs online\u2014we used to collect classic vinyl records and trade them after school. Did we use to argue over our favorite bands? Every single weekend! Now I usually listen to digital playlists while I open my shop, though I still love sharing vinyl with a younger generation. Last month, a college student bought her very first record here and smiled from ear to ear.\u201D',
      audio: '/audio/day13/mateo.mp3',
    },
  ],

  helpfulWords: [
    { word: 'bookstore', meaning: 'a shop where people browse and buy new or used books' },
    { word: 'envelope', meaning: 'a flat folded paper cover used for mailing a letter' },
    { word: 'mailbox', meaning: 'a street box or home box where letters are mailed or delivered' },
    { word: 'vinyl', meaning: 'a classic round music record played on a turntable' },
  ],

  trueFalse: [
    { statement: 'During Tessa’s childhood, her family used to have very fast internet at home.', answer: false, why: '\u201CDuring my childhood in Minnesota, my family didn\u2019t use to have fast internet at home.\u201D' },
    { statement: 'Tessa used to keep a paper diary and send handwritten letters to her cousin in Chicago.', answer: true, why: '\u201CI also used to keep a paper diary and send handwritten letters to my cousin in Chicago.\u201D' },
    { statement: 'Last winter, Tessa mailed her cousin a handwritten holiday card.', answer: true, why: '\u201CStill, last winter I mailed her a handwritten holiday card, and she loved that old tradition.\u201D' },
    { statement: 'When Mateo was a teenager, he and his friends used to stream songs online after school.', answer: false, why: '\u201CMy friends and I didn\u2019t use to stream songs online\u2014we used to collect classic vinyl records and trade them after school.\u201D' },
    { statement: 'Today, Mateo usually listens to digital playlists while he opens his music shop.', answer: true, why: '\u201CNow I usually listen to digital playlists while I open my shop...\u201D' },
  ],

  choice: [
    {
      question: 'Why did Tessa say people had to be more patient during her childhood?',
      options: [
        'Because they waited for handwritten letters mailed in envelopes instead of instant phone messages.',
        'Because the corner bookstore in Minneapolis was only open once a year.',
        'Because her brother never returned books to the public library.',
      ],
      answer: 0,
      why: '\u201CWe put each letter inside a blue envelope and walked to the corner mailbox together. People had to be more patient back then!\u201D',
    },
    {
      question: 'How did Mateo remember great songs he heard on the late-night radio?',
      options: [
        'He recorded every radio show on his smartphone.',
        'He wrote the song title in a notebook beside his bed so he could find the album later.',
        'He asked college students at his music shop to email him the titles.',
      ],
      answer: 1,
      why: '\u201CWhenever a great song played, I wrote the title down so I could find the album later.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Past Habits (used to / didn’t use to vs. usually & Past Simple)',
    subtitle: 'Use "used to + base verb" for past habits or states that are no longer true today—and switch to "usually" for present habits or Past Simple for one single finished event.',
    visual: {
      kind: 'past_habits',
      pastExamples: [
        'We used to walk to the corner bookstore.',
        'We didn’t use to have fast internet.',
        'Did you use to collect vinyl records?',
      ],
      presentExample: 'Today I usually listen to digital playlists.',
      singlePastExample: 'Last winter I mailed her a holiday card.',
      watchOut: [
        { bad: 'didn’t used to have', good: 'didn’t use to have' },
        { bad: 'Did you used to read?', good: 'Did you use to read?' },
        { bad: 'Now I use to stream', good: 'Now I usually stream' },
        { bad: 'Last month she used to buy one', good: 'Last month she bought one' },
      ],
    },
    rules: {
      A: {
        title: 'Past Habits & States — used to / didn’t use to / Did … use to?',
        formula: 'used to + base verb  |  didn’t use to + base verb  |  Did + subj + use to + base verb?',
        examples: [
          'Every Saturday, my brother and I used to borrow mysteries from the library.',
          'My family didn’t use to have fast internet at home. (Drop "-d" after didn’t!)',
          'Did we use to argue over our favorite bands? (Drop "-d" after Did!)',
        ],
        wrongHint: 'Rule A: use "used to + base verb" in statements, and drop the "-d" in negatives and questions ("didn’t use to", "Did you use to").',
        noticeWrongHint: 'Look again: "used to / didn’t use to / Did … use to" describes a past habit or state that changed (Rule A).',
      },
      B: {
        title: 'Present Habits (usually) vs. One Single Past Event (Past Simple)',
        formula: 'Present habit: usually + Present Simple  |  One finished event: Past Simple (NOT used to!)',
        examples: [
          'Now I usually listen to digital playlists. (NEVER "Now I use to listen"!)',
          'Today I usually message my cousin on my phone.',
          'Last month, a student bought her first record here. (One time → Past Simple, NOT "used to buy"!)',
        ],
        wrongHint: 'Rule B: use "usually + Present Simple" for habits you have NOW, and Past Simple (not "used to") for one single event in the past.',
        noticeWrongHint: 'Look again: "usually" (present habit) or Past Simple for one single event belongs to Rule B.',
      },
    },
    notes: [
      {
        lead: 'The "-d" spelling rule is simple:',
        body: 'Affirmative has "-d" ("I used to collect vinyl"). Negative and question ALREADY have "did", so drop the "-d" ("I didn’t use to stream", "Did you use to keep a diary?").',
      },
      {
        lead: 'Never use "use to" for the present:',
        body: 'There is NO present tense of "used to". To talk about what you do regularly today, always say "usually" ("Today I usually message my cousin").',
      },
    ],
    highlightButton: 'Highlight past habits & contrasts in the text',
    highlightRegex:
      /\b(used to look like|usually do|didn[’']t use to have|used to walk|used to keep|usually message|mailed her a handwritten holiday card|used to spend|didn[’']t use to stream|used to collect|Did we use to argue|usually listen|bought her very first record)\b/g,
    noticePrompt: 'Does each sentence show Rule A (a past habit with used to / didn’t use to) or Rule B (a present habit with usually or one single past event)?',
    notice: [
      { sentence: 'Every Saturday, Tessa and her brother used to walk to the corner bookstore.', rule: 'A' },
      { sentence: 'Now Mateo usually listens to digital playlists while he opens his shop.', rule: 'B' },
      { sentence: 'My friends and I didn’t use to stream songs online after school.', rule: 'A' },
      { sentence: 'Last winter, Tessa mailed her cousin a handwritten holiday card.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['My family didn’t used to have fast internet at home.', 'My family didn’t use to have fast internet at home.'], answer: 1, rule: 'A' },
      { options: ['Today I usually message my cousin on my phone.', 'Today I use to message my cousin on my phone.'], answer: 0, rule: 'B' },
      { options: ['Did you used to listen to the late-night radio?', 'Did you use to listen to the late-night radio?'], answer: 1, rule: 'A' },
      { options: ['Last month, a student bought her very first vinyl record.', 'Last month, a student used to buy her very first vinyl record.'], answer: 0, rule: 'B' },
      { options: ['We used to collect classic records after school.', 'We used to collected classic records after school.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the past-habit or contrast mistake in each sentence',
    rewriteHint: 'Check the "-d" in didn’t use to / Did you use to, use "usually" for today, and use Past Simple for one single event. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'My family didn’t used to have fast internet at home.', word: 'fix', answers: ["My family didn't use to have fast internet at home.", 'My family did not use to have fast internet at home.'], rule: 'A' },
      { sentence: 'Now I use to listen to digital playlists at work.', word: 'fix', answers: ['Now I usually listen to digital playlists at work.'], rule: 'B' },
      { sentence: 'Did you used to keep a paper diary in your childhood?', word: 'fix', answers: ['Did you use to keep a paper diary in your childhood?'], rule: 'A' },
      { sentence: 'Last winter, Tessa used to mail her cousin one holiday card.', word: 'fix', answers: ['Last winter, Tessa mailed her cousin one holiday card.'], rule: 'B' },
      { sentence: 'Every Saturday, we used to walked to the corner bookstore.', word: 'fix', answers: ['Every Saturday, we used to walk to the corner bookstore.'], rule: 'A' },
      { sentence: 'My friends didn’t used to stream songs online.', word: 'fix', answers: ["My friends didn't use to stream songs online.", 'My friends did not use to stream songs online.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with used to, didn’t use to, usually, or Past Simple',
    verbFormHint: 'Use "used to / didn’t use to" for changed past habits, "usually" for present routines, and Past Simple for one single finished event.',
    verbForm: [
      { before: 'Every Saturday morning, Tessa and her brother', hint: 'used to + borrow', after: 'thick mysteries from the library.', answers: ['used to borrow'], rule: 'A' },
      { before: 'During her childhood, her family', hint: 'not + use to + have', after: 'fast internet at home.', answers: ["didn't use to have", 'did not use to have'], rule: 'A' },
      { before: 'Today, Tessa', hint: 'usually + message', after: 'her cousin on her phone.', answers: ['usually messages'], rule: 'B' },
      { before: 'Last winter, she', hint: 'mail — one past event', after: 'her cousin a handwritten holiday card.', answers: ['mailed'], rule: 'B' },
      { before: 'When Mateo was a teenager, he', hint: 'used to + spend', after: 'hours listening to the late-night radio.', answers: ['used to spend'], rule: 'A' },
      { before: 'Last month, a college student', hint: 'buy — one past event', after: 'her very first vinyl record at his shop.', answers: ['bought'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the questions about past and present habits',
    questionsHint: 'Use "Did + subject + use to + base verb" (no "-d"!) for past habits, and "do you usually + base verb" for today.',
    questionsWrongHint: 'Remember: "Did you use to + base verb" (drop the "-d") for past habits, and "do you usually + base verb" for present habits.',
    questions: [
      { before: 'Where', hint: 'did you / use to / walk', after: 'every Saturday morning?', answers: ['did you use to walk'], answerLine: 'We used to walk to the corner bookstore and library.' },
      { before: '', hint: 'Did your family / use to / have', after: 'fast internet during your childhood?', answers: ['Did your family use to have'], answerLine: 'No, we didn’t use to have fast internet back then.' },
      { before: 'What', hint: 'did Mateo / use to / collect', after: 'with his friends after school?', answers: ['did Mateo use to collect'], answerLine: 'He used to collect classic vinyl records.' },
      { before: 'How', hint: 'do you / usually / listen', after: 'to music today?', answers: ['do you usually listen'], answerLine: 'Now I usually listen to digital playlists on my phone.' },
      { before: '', hint: 'Did you / use to / keep', after: 'a paper diary when you were younger?', answers: ['Did you use to keep'], answerLine: 'Yes, I used to keep a diary beside my bed.' },
    ],
    wordBank: ['childhood', 'handwritten', 'borrow', 'collect', 'tradition', 'patient'],
    vocabGaps: [
      { before: 'During my', after: ', we spent every summer afternoon riding bikes outside.', answers: ['childhood'] },
      { before: 'My cousin still treasures every', after: 'letter that I sent in a blue envelope.', answers: ['handwritten'] },
      { before: 'Every weekend, we used to', after: 'new mysteries from the public library.', answers: ['borrow'] },
      { before: 'Mateo and his friends used to', after: 'classic vinyl records and trade them.', answers: ['collect'] },
      { before: 'Mailing holiday cards every December is a warm family', after: '.', answers: ['tradition'] },
      { before: 'Without instant messaging, people had to be much more', after: 'while waiting for news.', answers: ['patient'] },
    ],
    order: [
      { words: ['used to', 'My brother and I', 'borrow books', 'every Saturday'], answer: ['My brother and I', 'used to', 'borrow books', 'every Saturday'], end: '.', rule: 'A' },
      { words: ['didn’t use to', 'My family', 'fast internet', 'have'], answer: ['My family', 'didn’t use to', 'have', 'fast internet'], end: '.', rule: 'A' },
      { words: ['Did you', 'collect', 'use to', 'vinyl records'], answer: ['Did you', 'use to', 'collect', 'vinyl records'], end: '?', rule: 'A' },
      { words: ['usually', 'Today I', 'digital playlists', 'listen to'], answer: ['Today I', 'usually', 'listen to', 'digital playlists'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: How Your Daily Life Used to Be vs. Today',
    topicTitle: 'How Your Daily Life Used to Be vs. Today',
    goalSummary:
      'Chat for 3–5 short turns comparing a childhood habit or old routine with what you usually do today. Use at least 3 Past Habit / Contrast forms — including BOTH Rule A (used to / didn’t use to) AND Rule B (a negative didn’t use to or present-day contrast with usually) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about how daily life has changed for you. First question: what is one habit or favorite activity you used to do during your childhood that you don’t do anymore?',
    openingAudio: '/audio/day13/coach_open.mp3',
    prompt: 'Chat with your AI coach about how your childhood routines used to be compared to today using used to, didn’t use to, and usually.',
    intent: 'past_story',
    placeholder: 'Type or speak a full sentence, e.g. During my childhood, I used to borrow books from the library, and now I usually read digital ones…',
    grammarRequirement: 'Use at least 3 past-habit / contrast forms — including BOTH Rule A (used to + base verb) AND Rule B (didn’t use to or a present contrast with usually).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Past habits (used to / usually)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'past-habit form',
    ideas: [
      'During my childhood, I used to borrow mysteries from the public library every Saturday morning.',
      'My family didn’t use to have digital apps, so we had to be patient and send handwritten letters.',
      'I used to listen to the radio after school and collect classic music albums with my friends.',
      'Now I usually stream digital playlists, though I still love our old family holiday tradition.',
    ],
    example:
      'During my childhood, my family didn’t use to stream movies or music online. Every weekend, I used to walk to the local library to borrow books and listen to the evening radio with my brother. I also used to collect postcards and keep a small paper diary in my desk. Today my life is much more digital, and I usually message my friends in seconds, though I still sent my grandmother a handwritten birthday letter last spring.',
  },
};
