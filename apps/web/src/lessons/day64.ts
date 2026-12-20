/**
 * Day 64 — "Past, Present & Future in One Story" (American English, CEFR B1, about 39 minutes).
 * Week 10, Day 1 — Tense Mixing Lab. 100% original text (~255 running words),
 * American spelling, international names only (Hannah Okafor, Daniel Cho).
 */
import type { LessonDefinition } from './types';

export const DAY_64: LessonDefinition = {
  id: 'day-64',
  day: 64,
  title: 'Past, Present & Future in One Story',
  cardSubtitle: 'Family archives & milestones · Tense Mixing Lab (Past Simple/Cont./Perfect + Present/Perfect + Future)',
  grammarTopic: 'Tense Mixing Lab: Weaving Past Sequence, Present Connection & Future Plans in One Story',
  vocabLead: 'Useful B1 words for family photo-archives, treasured keepsakes, handwritten captions, and reunions. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'album', meaning: 'a bound book or digital folder where photographs are kept in order', example: 'Hannah opened a leather photo album that her grandmother had kept for fifty years.', audio: '/audio/day64/v0.mp3' },
    { word: 'heirloom', meaning: 'a valued family object passed down across generations', example: 'That brass pocket watch is our oldest family heirloom.', audio: '/audio/day64/v1.mp3' },
    { word: 'reunion', meaning: 'a joyful gathering of relatives or old friends who haven’t met in a while', example: 'We are going to display the restored portraits when our summer reunion starts.', audio: '/audio/day64/v2.mp3' },
    { word: 'caption', meaning: 'a short written note beneath a photo naming the people, date, or place', example: 'Her grandfather had written a neat caption on the back of every print.', audio: '/audio/day64/v3.mp3' },
    { word: 'relative', meaning: 'a member of your extended family, such as an aunt, uncle, or cousin', example: 'Every relative has sent at least two favorite snapshots for the shared folder.', audio: '/audio/day64/v4.mp3' },
    { word: 'chronicle', meaning: 'to record events carefully in the order they happened', example: 'Daniel is helping his students chronicle their neighborhood’s history.', audio: '/audio/day64/v5.mp3' },
    { word: 'archive', meaning: 'a carefully organized collection of old records, letters, or photos', example: 'They have already uploaded four hundred slides to the family archive.', audio: '/audio/day64/v6.mp3' },
    { word: 'faded', meaning: 'having lost its original bright color or sharpness over time', example: 'Even the faded black-and-white prints looked crisp after scanning.', audio: '/audio/day64/v7.mp3' },
    { word: 'keepsake', meaning: 'a small personal item saved to remember a special day or person', example: 'He still keeps a train ticket from 1984 as a favorite keepsake.', audio: '/audio/day64/v8.mp3' },
    { word: 'pass down', meaning: 'to hand a story, skill, or treasured object on to younger family members', example: 'Our cousins will pass down these recorded interviews to the next generation.', audio: '/audio/day64/v9.mp3' },
  ],

  match: ['album', 'heirloom', 'reunion', 'caption', 'faded', 'pass down'],
  matchMeaningOrder: ['caption', 'pass down', 'album', 'faded', 'heirloom', 'reunion'],

  text: [
    {
      heading: null,
      text: 'Real conversations rarely stay inside one tense. Strong B1 speakers move smoothly from past background and earlier events to present progress and future plans without losing track of time.',
      audio: '/audio/day64/intro.mp3',
    },
    {
      heading: 'Hannah Okafor, 31, family archivist, Minneapolis',
      text: '\u201CLast winter I was cleaning my grandparents\u2019 attic in Minneapolis when I found a cedar trunk full of family treasures. Before she retired, my grandmother had packed every faded photo album, postcard, and silver heirloom inside neatly. Because she had written a careful caption behind each picture, I immediately recognized every relative from the 1960s. Since January, I have scanned three hundred prints on a flatbed scanner to build a digital archive. Right now I am organizing a quiet keepsake box for each cousin. When our big reunion begins in July, we are going to watch a slideshow together, and I will pass down copies to the youngest kids.\u201D',
      audio: '/audio/day64/hannah.mp3',
    },
    {
      heading: 'Daniel Cho, 36, high-school history teacher, Sacramento',
      text: '\u201CFive years ago, I was sorting old classroom boxes when a student brought in her great-uncle\u2019s travel scrapbook. He had saved a faded bakery receipt and a short caption for every stop across California. That afternoon sparked a project that I still run every spring. So far, my classes have interviewed forty neighbors to chronicle local milestones in a public library archive. Currently, my tenth-graders are recording audio notes with each relative so no memory gets lost. Next month, as soon as final exams finish, we are hosting an evening showcase where families will share a favorite heirloom or keepsake and pass down their stories.\u201D',
      audio: '/audio/day64/daniel.mp3',
    },
  ],

  helpfulWords: [
    { word: 'attic', meaning: 'the storage space directly under the roof of a house' },
    { word: 'scanner', meaning: 'a device that turns printed photos or documents into digital files' },
    { word: 'postcard', meaning: 'a stamped travel card mailed with a picture on one side and a note on the other' },
    { word: 'scrapbook', meaning: 'a blank album where people glue photos, tickets, and handwritten memories' },
  ],

  trueFalse: [
    { statement: 'Hannah discovered the cedar trunk while she was cleaning her grandparents’ attic last winter.', answer: true, why: '\u201CLast winter I was cleaning my grandparents\u2019 attic in Minneapolis when I found a cedar trunk full of family treasures.\u201D' },
    { statement: 'Hannah could not recognize her relatives from the 1960s because there were no notes on the photos.', answer: false, why: '\u201CBecause she had written a careful caption behind each picture, I immediately recognized every relative from the 1960s.\u201D' },
    { statement: 'Hannah has already scanned three hundred prints since January.', answer: true, why: '\u201CSince January, I have scanned three hundred prints on a flatbed scanner to build a digital archive.\u201D' },
    { statement: 'Daniel’s classes have interviewed forty neighbors to chronicle local milestones.', answer: true, why: '\u201CSo far, my classes have interviewed forty neighbors to chronicle local milestones in a public library archive.\u201D' },
    { statement: 'Daniel’s class is hosting its evening showcase before final exams begin.', answer: false, why: '\u201CNext month, as soon as final exams finish, we are hosting an evening showcase...\u201D' },
  ],

  choice: [
    {
      question: 'What is Hannah planning to do when the July family reunion begins?',
      options: [
        'Watch a slideshow together and pass down copies of the archive to the youngest kids.',
        'Store the cedar trunk back inside the attic.',
        'Mail paper postcards to a public library in Sacramento.',
      ],
      answer: 0,
      why: '\u201CWhen our big reunion begins in July, we are going to watch a slideshow together, and I will pass down copies to the youngest kids.\u201D',
    },
    {
      question: 'What originally sparked Daniel’s annual spring history project?',
      options: [
        'Finding a brass heirloom inside his school desk.',
        'A student bringing in her great-uncle’s California travel scrapbook.',
        'Attending a neighborhood reunion in Minneapolis.',
      ],
      answer: 1,
      why: '\u201CFive years ago, I was sorting old classroom boxes when a student brought in her great-uncle\u2019s travel scrapbook... That afternoon sparked a project that I still run every spring.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Tense Mixing Lab — Past, Present & Future in One Story',
    subtitle: 'Anchor every sentence to its exact time lane: layer Past forms for background and sequence (Rule A), then bridge cleanly into Present Perfect, Present, and Future plans (Rule B).',
    visual: {
      kind: 'tense_mixing_lab',
      lanes: [
        { time: 'PAST LAYERS', tense: 'Past Cont. + Past Simple + Past Perf.', example: 'I was cleaning when I found photos she had saved.', tone: 'blue' },
        { time: 'PRESENT BRIDGE', tense: 'Present Perf. + Present Cont./Simple', example: 'Since January, I have scanned 300 prints and am sorting boxes.', tone: 'green' },
        { time: 'FUTURE CHAPTER', tense: 'going to / will + when (Present!)', example: 'When our reunion begins, we are going to share copies.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'When it will begin, we share.', good: 'When it begins, we’ll share.' },
        { bad: 'Since January, I scanned 300.', good: 'Since January, I’ve scanned 300.' },
        { bad: 'I cleaned when I was finding it.', good: 'I was cleaning when I found it.' },
        { bad: 'She packed before she had retired.', good: 'She had packed before she retired.' },
      ],
    },
    rules: {
      A: {
        title: 'Past Layers — Setting the Scene, Main Action & Earlier Past',
        formula: 'Past Cont. (was/were + -ing: scene) + Past Simple (main event) + Past Perf. (had + V3: earlier)',
        examples: [
          'I was cleaning the attic when I found a cedar trunk full of albums.',
          'Before she retired, my grandmother had written a neat caption on every photo.',
          'He had saved a faded receipt before the student brought the scrapbook to class.',
        ],
        wrongHint: 'Rule A: use Past Continuous for the ongoing background action, Past Simple for the interrupting/main past event, and Past Perfect (had + V3) for the earlier past event.',
        noticeWrongHint: 'Look again: sentences layering past scene, finished past events, and earlier "had + V3" actions belong to Rule A.',
      },
      B: {
        title: 'Present-to-Future Bridge — Present Perfect, Present & Future Time Clauses',
        formula: 'Present Perf. (have/has + V3: since/so far) · Present Cont. (now) · Future (going to / will) + when/as soon as + Present Simple',
        examples: [
          'Since January, I have scanned three hundred prints for our family archive.',
          'Currently, my students are recording audio notes with each relative.',
          'As soon as final exams finish, we will share every keepsake at our showcase.',
        ],
        wrongHint: 'Rule B: use Present Perfect with "since / so far", Present Continuous for actions in progress now, and NEVER put "will" inside a "when / as soon as" future time clause!',
        noticeWrongHint: 'Look again: sentences linking past to now ("since / so far"), describing current progress, or setting future plans belong to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Let time markers choose your tense automatically:',
        body: '"Last winter / five years ago" locks you into Past Simple; "since January / so far" calls for Present Perfect; "right now / currently" calls for Present Continuous; "next month" moves to a future form.',
      },
      {
        lead: 'Never put "will" inside a future time clause:',
        body: 'After "when", "as soon as", "before", and "until", use Present Simple for future meaning: "When our reunion begins (NOT will begin), we will watch the slideshow."',
      },
      {
        lead: 'Check your earlier-past anchor:',
        body: 'In a two-part past sentence, only the EARLIER action takes "had + V3": "Before she retired (later), she had packed every heirloom (earlier)."',
      },
    ],
    highlightButton: 'Highlight tense shifts across Past, Present & Future in the text',
    highlightRegex:
      /\b(was cleaning|had packed|had written|have scanned|am organizing|When our big reunion begins|are going to watch|will pass down|was sorting|had saved|have interviewed|are recording|as soon as final exams finish|are hosting|will share)\b/g,
    noticePrompt: 'Which time lane does each sentence operate in — Rule A (Past Layers) or Rule B (Present-to-Future Bridge)?',
    notice: [
      { sentence: 'I was cleaning the attic when I found a cedar trunk full of albums.', rule: 'A' },
      { sentence: 'Since January, I have scanned three hundred prints for our archive.', rule: 'B' },
      { sentence: 'Before she retired, my grandmother had written a caption behind each picture.', rule: 'A' },
      { sentence: 'As soon as final exams finish, we are going to host an evening showcase.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['I was sorting classroom boxes when a student brought in an old scrapbook.', 'I sorted classroom boxes when a student was bringing in an old scrapbook.'], answer: 0, rule: 'A' },
      { options: ['Since January, Hannah scanned three hundred faded family prints.', 'Since January, Hannah has scanned three hundred faded family prints.'], answer: 1, rule: 'B' },
      { options: ['Before she retired, she had packed every heirloom inside the trunk.', 'Before she had retired, she packed every heirloom inside the trunk.'], answer: 0, rule: 'A' },
      { options: ['When our reunion will begin in July, we are going to watch the slideshow.', 'When our reunion begins in July, we are going to watch the slideshow.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the tense-mixing slip in each sentence',
    rewriteHint: 'Match each clause to its true time marker (Past Cont./Simple/Perf., Present Perf., or Present Simple inside future time clauses). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I cleaned the attic when I was finding my grandmother’s photo album.', word: 'fix', answers: ['I was cleaning the attic when I found my grandmother’s photo album.', "I was cleaning the attic when I found my grandmother's photo album."], rule: 'A' },
      { sentence: 'Before Hannah had opened the trunk, her grandmother wrote every caption.', word: 'fix', answers: ['Before Hannah opened the trunk, her grandmother had written every caption.'], rule: 'A' },
      { sentence: 'He had went through the old scrapbook before class started.', word: 'fix', answers: ['He had gone through the old scrapbook before class started.'], rule: 'A' },
      { sentence: 'So far, Daniel’s students interviewed forty neighbors for the archive.', word: 'fix', answers: ['So far, Daniel’s students have interviewed forty neighbors for the archive.', "So far, Daniel's students have interviewed forty neighbors for the archive."], rule: 'B' },
      { sentence: 'When the reunion will start next Saturday, we will pass down the keepsakes.', word: 'fix', answers: ['When the reunion starts next Saturday, we will pass down the keepsakes.'], rule: 'B' },
      { sentence: 'Right now, Hannah organizes a keepsake box for every relative.', word: 'fix', answers: ['Right now, Hannah is organizing a keepsake box for every relative.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Choose the exact verb tense for each time lane',
    verbFormHint: 'Look closely at the time clue in every sentence before typing the verb form.',
    verbForm: [
      { before: 'Last winter Hannah', hint: 'clean · background', after: 'the attic when she spotted the cedar trunk.', answers: ['was cleaning'], rule: 'A' },
      { before: 'Her grandmother', hint: 'write · earlier past', after: 'neat captions years before Hannah found the album.', answers: ['had written'], rule: 'A' },
      { before: 'When the student opened the scrapbook, Daniel immediately', hint: 'recognize · main past', after: 'the old downtown bakery.', answers: ['recognized'], rule: 'A' },
      { before: 'Since January, Hannah', hint: 'scan · up to now', after: 'three hundred faded family photographs.', answers: ['has scanned'], rule: 'B' },
      { before: 'Currently, the tenth-graders', hint: 'record · right now', after: 'short audio notes with their relatives.', answers: ['are recording'], rule: 'B' },
      { before: 'As soon as final exams', hint: 'finish · future clause', after: ', the class will host a community evening.', answers: ['finish'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the timeline mini-dialogues across tenses',
    questionsHint: 'Supply the natural verb phrase that matches the speaker’s time frame.',
    questionsWrongHint: 'Check whether the reply refers to an earlier past ("had + V3"), progress up to now ("have/has + V3"), or a future plan ("going to / will" + Present Simple after "when").',
    questions: [
      { before: 'How did you know the names in those 1960s photos? — Because my grandmother', hint: 'write · earlier', after: 'a caption on every back.', answers: ['had written'], answerLine: 'Because my grandmother had written a caption on every back.' },
      { before: 'How many prints have you digitized since January? — I', hint: 'scan · so far', after: 'three hundred prints so far.', answers: ['have scanned', "'ve scanned"], answerLine: 'I’ve scanned three hundred prints so far.' },
      { before: 'What are the students working on this week? — They', hint: 'record · now', after: 'interviews with local relatives.', answers: ['are recording', "'re recording"], answerLine: 'They’re recording interviews with local relatives.' },
      { before: 'When will you share the slideshow? — We’ll play it as soon as everyone', hint: 'arrive · future clause', after: 'at the reunion.', answers: ['arrives'], answerLine: 'We’ll play it as soon as everyone arrives at the reunion.' },
    ],
    wordBank: ['album', 'heirloom', 'reunion', 'caption', 'faded', 'pass down'],
    vocabGaps: [
      { before: 'Every page of the leather photo', after: 'held snapshots from family road trips.', answers: ['album'] },
      { before: 'My aunt still wears a silver ring that is a treasured family', after: '.', answers: ['heirloom'] },
      { before: 'Forty cousins are flying in for our summer', after: 'in July.', answers: ['reunion'] },
      { before: 'Adding a short', after: 'under each picture helps future readers remember names and dates.', answers: ['caption'] },
      { before: 'The scanner restored the warm tones on the', after: '1970s postcards.', answers: ['faded'] },
      { before: 'Recording audio stories is a wonderful way to', after: 'family history to younger kids.', answers: ['pass down'] },
    ],
    order: [
      { words: ['when I found', 'the attic', 'I was cleaning', 'the old album'], answer: ['I was cleaning', 'the attic', 'when I found', 'the old album'], end: '.', rule: 'A' },
      { words: ['a caption', 'before retiring', 'She had written', 'on every photo'], answer: ['She had written', 'a caption', 'on every photo', 'before retiring'], end: '.', rule: 'A' },
      { words: ['three hundred prints', 'Hannah has scanned', 'Since January,', 'for the archive'], answer: ['Since January,', 'Hannah has scanned', 'three hundred prints', 'for the archive'], end: '.', rule: 'B' },
      { words: ['the slideshow', 'When the reunion', 'we will share', 'begins,'], answer: ['When the reunion', 'begins,', 'we will share', 'the slideshow'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: A Memory Across Past, Present & Future',
    topicTitle: 'A Memory Across Past, Present & Future',
    goalSummary:
      'Tell a natural 3–5 turn story about a family photo, keepsake, or personal milestone moving cleanly across past, present, and future. Use at least 3 Day 64 tense shifts — including BOTH Rule A (Past Cont./Simple/Perfect) AND Rule B (Present Perfect / Present Cont. / Future + time clause) — plus 2 lesson words.',
    openingMessage:
      'Hi! Welcome to Week 10! Today we are practicing moving smoothly across past, present, and future in one story. Tell me about a family heirloom, photo album, or personal milestone: how did it start in the past, how has it grown up to today, and what will you do with it next?',
    openingAudio: '/audio/day64/coach_open.mp3',
    prompt: 'Weave past layers (Rule A) and present-to-future bridges (Rule B) naturally in one personal story.',
    intent: 'past_story',
    placeholder: 'Type or speak a full answer, e.g. Last year I was visiting my aunt when she showed me a faded album she had kept...',
    grammarRequirement: 'Use at least 3 clean tense shifts — including BOTH Rule A (Past Cont./Simple/Perf.) AND Rule B (Present Perf. / Present / Future + time clause).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Past, Present & Future mixing',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'clean tense shift',
    ideas: [
      'Last summer I was helping my uncle clean his shelf when we found a faded photo album he had stored for decades.',
      'Since then, we have scanned dozens of pictures and right now I am adding a clear caption to each file.',
      'When our next family reunion begins, I am going to share the digital archive and pass down a keepsake book.',
    ],
    example:
      'Last autumn I was sorting boxes at my parents’ house when I discovered a faded photo album my grandfather had kept since 1972. Since October, I have scanned sixty prints and right now I am typing a clear caption for every relative. When our family reunion starts next summer, I am going to share the digital archive so we can pass down those memories.',
  },
};
