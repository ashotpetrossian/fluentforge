/**
 * Day 58 — "I See Your Point, Though…" (American English, CEFR B1, about 38 minutes).
 * Week 9, Day 2. 100% original text (~254 running words), American spelling,
 * international names only (Carmen Delgado, Kenji Watanabe), zero vocabulary overlap with Days 1–42 or Day 57.
 */
import type { LessonDefinition } from './types';

export const DAY_58: LessonDefinition = {
  id: 'day-58',
  day: 58,
  title: 'I See Your Point, Though…',
  cardSubtitle: 'Book-club debates & discussions · Giving Opinions, Agreeing & Politely Disagreeing (In my view / I see your point, though… / tend to)',
  grammarTopic: 'Giving Opinions, Softening Language & Polite Disagreement: In my view / tend to vs. I see your point, though… / up to a point',
  vocabLead: 'Thoughtful B1 words for book-club discussions, clear viewpoints, gentle softening, and respectful disagreement. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'viewpoint', meaning: 'a person’s way of looking at a book, topic, or everyday question', example: 'Hearing a different viewpoint made Carmen rethink the final chapter.', audio: '/audio/day58/v0.mp3' },
    { word: 'debate', meaning: 'a lively, respectful discussion where people explore different opinions', example: 'Our Tuesday book club ended in a friendly debate about the ending.', audio: '/audio/day58/v1.mp3' },
    { word: 'convincing', meaning: 'clear and believable enough to make listeners rethink or agree', example: 'Kenji gave a fairly convincing reason for preferring the first novel.', audio: '/audio/day58/v2.mp3' },
    { word: 'respectful', meaning: 'polite, calm, and considerate toward someone even when you disagree', example: 'Softening phrases keep neighborhood debates warm and respectful.', audio: '/audio/day58/v3.mp3' },
    { word: 'criticize', meaning: 'to point out flaws or weak parts in a book, film, or proposal', example: 'You can criticize a slow middle section without sounding harsh.', audio: '/audio/day58/v4.mp3' },
    { word: 'disagree', meaning: 'to hold a different opinion from another speaker', example: 'I see your point, though I slightly disagree about the main narrator.', audio: '/audio/day58/v5.mp3' },
    { word: 'fairly', meaning: 'moderately or quite, often used to soften a comment or judgment', example: 'In my view, the mystery stayed fairly suspenseful until the very end.', audio: '/audio/day58/v6.mp3' },
    { word: 'overrated', meaning: 'praised more highly than its real quality seems to deserve', example: 'To some extent, he felt the hyped bestseller was a bit overrated.', audio: '/audio/day58/v7.mp3' },
    { word: 'subtle', meaning: 'quiet, delicate, and easy to miss unless you look closely', example: 'She loved the subtle humor hidden inside the quiet dialogue.', audio: '/audio/day58/v8.mp3' },
    { word: 'compromise', meaning: 'an agreement where both sides adjust slightly so everyone is happy', example: 'As a compromise, the club picks one mystery and one biography each month.', audio: '/audio/day58/v9.mp3' },
  ],

  match: ['viewpoint', 'convincing', 'respectful', 'disagree', 'overrated', 'compromise'],
  matchMeaningOrder: ['disagree', 'compromise', 'viewpoint', 'overrated', 'convincing', 'respectful'],

  text: [
    {
      heading: null,
      text: 'Strong B1 speakers share opinions clearly without sounding blunt. Pair opinion starters like "In my view" and softeners like "tend to" or "a bit" with polite bridges such as "I see your point, though…" when you disagree.',
      audio: '/audio/day58/intro.mp3',
    },
    {
      heading: 'Carmen Delgado, 29, neighborhood book-club host, Austin',
      text: '\u201CEvery second Thursday, twelve neighbors meet in my Austin living room to discuss one mystery novel together. People naturally bring every kind of viewpoint, so a lively debate always begins right over tea. Last week half the group called our latest bestseller brilliant, while two readers found it a bit overrated. Nobody shouted, though! One member smiled warmly and said, \u2018I see your point, though the plot felt fairly slow in the middle.\u2019 In my view, gentle phrasing makes it easy to criticize a book while staying respectful. When we choose next month\u2019s title, we tend to reach a friendly compromise so every reading taste gets a fair turn.\u201D',
      audio: '/audio/day58/carmen.mp3',
    },
    {
      heading: 'Kenji Watanabe, 34, commuter & book reviewer, Seattle',
      text: '\u201CI read novels on the Seattle ferry and post short reviews for our commuter club. Personally, I tend to enjoy subtle character stories more than loud action plots. Yesterday a friend praised a famous bestseller sequel, and I had to disagree politely. I told him, \u2018I agree with you up to a point—the narrator is charming—but in my view the twist wasn\u2019t completely convincing.\u2019 Fair enough, he still loved the sequel, yet he liked hearing a fresh viewpoint. To some extent, softening words like \u2018fairly\u2019 or \u2018a bit\u2019 turn a sharp argument into an enjoyable, respectful debate.\u201D',
      audio: '/audio/day58/kenji.mp3',
    },
  ],

  helpfulWords: [
    { word: 'plot', meaning: 'the main sequence of events that moves a novel or movie forward' },
    { word: 'narrator', meaning: 'the voice or character who tells the events of a story' },
    { word: 'bestseller', meaning: 'a widely popular book that sells a huge number of copies' },
    { word: 'sequel', meaning: 'a second book or movie that continues an earlier story' },
  ],

  trueFalse: [
    { statement: 'Every member of Carmen’s Austin book club agreed that last week’s bestseller was brilliant.', answer: false, why: '\u201CLast week half the group called our latest bestseller brilliant, while two readers found it a bit overrated.\u201D' },
    { statement: 'Carmen’s club tends to reach a friendly compromise when picking each month’s title.', answer: true, why: '\u201CWhen we choose next month\u2019s title, we tend to reach a friendly compromise so every reading taste gets a fair turn.\u201D' },
    { statement: 'Kenji reads novels on the Seattle ferry and prefers subtle character stories over loud action plots.', answer: true, why: '\u201CI read novels on the Seattle ferry... Personally, I tend to enjoy subtle character stories more than loud action plots.\u201D' },
    { statement: 'Kenji thought the famous sequel’s narrator was terrible and refused to listen to his friend.', answer: false, why: '\u201CI told him, \u2018I agree with you up to a point—the narrator is charming—but in my view the twist wasn\u2019t completely convincing.\u2019\u201D' },
    { statement: 'Kenji believes softening words like "fairly" and "a bit" help keep a debate respectful.', answer: true, why: '\u201CTo some extent, softening words like \u2018fairly\u2019 or \u2018a bit\u2019 turn a sharp argument into an enjoyable, respectful debate.\u201D' },
  ],

  choice: [
    {
      question: 'How did a member of Carmen’s book club criticize the mystery plot politely?',
      options: [
        'By saying, "I see your point, though the plot felt fairly slow in the middle."',
        'By leaving the living room before tea was served.',
        'By telling everyone that reading mysteries is a waste of time.',
      ],
      answer: 0,
      why: '\u201COne member smiled and said, \u2018I see your point, though the plot felt fairly slow in the middle.\u2019\u201D',
    },
    {
      question: 'What did Kenji praise and what did he question about the famous sequel?',
      options: [
        'He praised the loud action scenes, but disliked the paperback cover.',
        'He liked the charming narrator, yet felt the plot twist was not completely convincing.',
        'He loved the ending, but refused to read the opening chapter.',
      ],
      answer: 1,
      why: '\u201C\u2018I agree with you up to a point—the narrator is charming—but in my view the twist wasn\u2019t completely convincing.\u2019\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Giving Opinions, Softening Language & Polite Disagreement',
    subtitle: 'State views smoothly with "In my view", "tend to + base verb", and softeners (Rule A), and disagree respectfully by acknowledging the other person first (Rule B)!',
    visual: {
      kind: 'opinions_softening_map',
      shareFrames: [
        'In my view, the ending feels rushed.',
        'Personally, I tend to prefer subtle plots.',
        'To some extent, the sequel is a bit overrated.',
      ],
      disagreeFrames: [
        'I see your point, though I felt differently.',
        'I agree up to a point, but the pace dragged.',
        'Fair enough, yet I prefer shorter novels.',
      ],
      softenerNote: 'Softeners (a bit, fairly, tend to, to some extent) keep every debate warm and respectful.',
      watchOut: [
        { bad: 'In my view, I think it’s great.', good: 'In my view, it’s a great novel.' },
        { bad: 'I’m completely disagree with you.', good: 'I completely disagree with you.' },
        { bad: 'Readers tend preferring novels.', good: 'Readers tend to prefer novels.' },
        { bad: 'You’re wrong! That plot is bad.', good: 'I see your point, though I differ.' },
      ],
    },
    rules: {
      A: {
        title: 'Sharing Opinions & Softening Language — In my view / tend to / a bit / fairly',
        formula: 'In my view, [clause]   ·   Subject + tend(s) to + base verb   ·   a bit / fairly / not completely + adj',
        examples: [
          'In my view, gentle phrasing makes it easy to criticize a book respectfully. (Do NOT double up: "In my view, I think...")',
          'Personally, I tend to enjoy subtle character stories more than loud action plots.',
          'Two readers found the hyped bestseller a bit overrated, and the middle felt fairly slow.',
        ],
        wrongHint: 'Rule A: use "In my view, ..." without repeating "I think", follow "tend to" with a bare base verb, and soften sharp criticism with "a bit / fairly / not completely"!',
        noticeWrongHint: 'Look again: opinion frames ("In my view"), habit softeners ("tend to + verb"), and mild modifiers ("fairly / a bit / to some extent") follow Rule A.',
      },
      B: {
        title: 'Agreeing & Politely Disagreeing — Acknowledge First, Then Bridge!',
        formula: 'I see your point, though…   ·   I agree (with you) up to a point, but…   ·   Fair enough, yet…',
        examples: [
          'I see your point, though the plot felt fairly slow in the middle.',
          'I agree with you up to a point—the narrator is charming—but the twist wasn’t convincing.',
          'Fair enough, yet I still prefer reading the first paperback over the sequel.',
        ],
        wrongHint: 'Rule B: use "I disagree" (a verb—never "I am disagree"!) and bridge politely with "I see your point, though…" or "I agree up to a point, but…".',
        noticeWrongHint: 'Look again: polite agreement/disagreement bridges ("I see your point, though…", "up to a point", "Fair enough") follow Rule B.',
      },
    },
    notes: [
      {
        lead: '"Agree" and "disagree" are normal verbs—never add "am / is / are"!',
        body: 'Say "I agree with you" and "I slightly disagree" — NEVER "I am agree" or "I’m disagree".',
      },
      {
        lead: 'Avoid doubling up "In my view, I think…":',
        body: '"In my view" ALREADY means "I think", so go straight into your claim: "In my view, the narrator feels warm and subtle."',
      },
      {
        lead: 'Soften negative adjectives with "not very / not completely / a bit":',
        body: 'Instead of "The ending was terrible!", Americans usually say "The ending wasn’t completely convincing" or "The middle was a bit slow."',
      },
    ],
    highlightButton: 'Highlight opinion frames, softeners & polite bridges in the text',
    highlightRegex:
      /\b(a bit overrated|I see your point, though|fairly slow|In my view|tend to|I agree with you up to a point|in my view|wasn[’']t completely convincing|Fair enough|To some extent)\b/g,
    noticePrompt: 'Does each example show Rule A (Opinion Starter / Softening Language) or Rule B (Agreeing / Politely Disagreeing Bridge)?',
    notice: [
      { sentence: 'Personally, I tend to enjoy subtle character stories more than action plots.', rule: 'A' },
      { sentence: 'I see your point, though the plot felt fairly slow in the middle.', rule: 'B' },
      { sentence: 'In my view, gentle phrasing keeps every book debate respectful.', rule: 'A' },
      { sentence: 'I agree with you up to a point, but the ending wasn’t convincing.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['In my view, I think the sequel is fairly slow.', 'In my view, the sequel is fairly slow.'], answer: 1, rule: 'A' },
      { options: ['I’m slightly disagree with Kenji about the narrator.', 'I slightly disagree with Kenji about the narrator.'], answer: 1, rule: 'B' },
      { options: ['Our club tends to pick a balanced compromise each month.', 'Our club tends picking a balanced compromise each month.'], answer: 0, rule: 'A' },
      { options: ['I see your point, though I felt the ending was a bit rushed.', 'I see your point, though I’m agree the ending was rushed.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the opinion or polite-disagreement mistake in each sentence',
    rewriteHint: 'Drop "I think" after "In my view", drop "am/is" before "agree/disagree", use "tend to + base verb", and soften blunt replies. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'In my view, I think the first paperback is stronger.', word: 'fix', answers: ['In my view, the first paperback is stronger.'], rule: 'A' },
      { sentence: 'Kenji tends preferring subtle character novels.', word: 'fix', answers: ['Kenji tends to prefer subtle character novels.'], rule: 'A' },
      { sentence: 'To some point, that bestseller feels a bit overrated.', word: 'fix', answers: ['To some extent, that bestseller feels a bit overrated.'], rule: 'A' },
      { sentence: 'I’m disagree with you about the mystery’s plot.', word: 'fix', answers: ['I disagree with you about the mystery’s plot.', "I disagree with you about the mystery's plot."], rule: 'B' },
      { sentence: 'I’m agree with Carmen up to a point.', word: 'fix', answers: ['I agree with Carmen up to a point.'], rule: 'B' },
      { sentence: 'I see your point, although I felt differently about the sequel.', word: 'use though', answers: ['I see your point, though I felt differently about the sequel.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each book-club opinion or polite bridge',
    verbFormHint: 'Fill in the missing opinion frame, "tend to + verb", softener, or polite disagreement phrase.',
    verbForm: [
      { before: '', hint: 'In my + 1 word', after: ', a respectful debate makes book club much livelier.', answers: ['In my view', 'In my opinion'], rule: 'A' },
      { before: 'Evening commuters', hint: 'tend / enjoy', after: 'short, thoughtful paperbacks on the ferry.', answers: ['tend to enjoy'], rule: 'A' },
      { before: 'The final plot twist wasn’t', hint: 'softener · 1 word', after: 'convincing, though the narrator sounded warm.', answers: ['completely', 'really', 'entirely', 'very'], rule: 'A' },
      { before: 'I', hint: 'see / point · 3 words', after: ', though I still prefer the original novel over the sequel.', answers: ['see your point'], rule: 'B' },
      { before: 'I agree with your review', hint: 'partial · 4 words', after: ', but the opening chapters moved fairly slowly.', answers: ['up to a point'], rule: 'B' },
      { before: '', hint: 'polite yield · 2 words', after: ', yet I still think we should compromise on next month’s genre.', answers: ['Fair enough'], rule: 'B' },
    ],
    questionsTitle: 'D · Reply warmly and politely during a neighborhood book-club debate',
    questionsHint: 'Complete each reply with a respectful opinion or polite disagreement chunk.',
    questionsWrongHint: 'Check Rule A ("In my view…", "tend to + base verb") and Rule B ("I see your point, though…", "I agree up to a point").',
    questions: [
      { before: 'Did you love the loud action sequel? —', hint: 'In my view / a bit', after: 'overrated, honestly.', answers: ['In my view, it was a bit', 'In my view it was a bit', 'In my view, it is a bit', "In my view, it's a bit"], answerLine: 'In my view, it was a bit overrated, honestly.' },
      { before: 'What kind of novels do you usually pick? — Personally, I', hint: 'tend / prefer', after: 'subtle character stories.', answers: ['tend to prefer'], answerLine: 'Personally, I tend to prefer subtle character stories.' },
      { before: 'Don’t you think the mystery dragged too much? — I', hint: 'see / point / though', after: 'the ending paid off nicely.', answers: ['see your point, though', 'see your point though'], answerLine: 'I see your point, though the ending paid off nicely.' },
      { before: 'Should we only read biographies this year? — I', hint: 'agree / up to a point', after: ', but mixing genres feels fairer.', answers: ['agree up to a point', 'agree with you up to a point'], answerLine: 'I agree up to a point, but mixing genres feels fairer.' },
    ],
    wordBank: ['viewpoint', 'convincing', 'respectful', 'disagree', 'overrated', 'compromise'],
    vocabGaps: [
      { before: 'Listening to a fresh', after: 'can change how you remember a story.', answers: ['viewpoint'] },
      { before: 'Kenji shared a calm, clear, and', after: 'review of the sequel.', answers: ['convincing'] },
      { before: 'Softening phrases keep every disagreement warm and', after: '.', answers: ['respectful'] },
      { before: 'Friends can still laugh together even when they', after: 'about a film.', answers: ['disagree'] },
      { before: 'Despite all the online buzz, two readers found the bestseller slightly', after: '.', answers: ['overrated'] },
      { before: 'Alternating fiction and nonfiction every month was a fair', after: '.', answers: ['compromise'] },
    ],
    order: [
      { words: ['the narrator', 'In my view,', 'subtle and warm', 'feels'], answer: ['In my view,', 'the narrator', 'feels', 'subtle and warm'], end: '.', rule: 'A' },
      { words: ['short paperbacks', 'tend to', 'Busy commuters', 'enjoy'], answer: ['Busy commuters', 'tend to', 'enjoy', 'short paperbacks'], end: '.', rule: 'A' },
      { words: ['though I', 'I see', 'felt differently', 'your point,'], answer: ['I see', 'your point,', 'though I', 'felt differently'], end: '.', rule: 'B' },
      { words: ['up to a point,', 'I agree', 'seemed rushed', 'but the ending'], answer: ['I agree', 'up to a point,', 'but the ending', 'seemed rushed'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Friendly Book & Movie Debates',
    topicTitle: 'Friendly Book & Movie Debates',
    goalSummary:
      'Have a lively 3–5 turn discussion sharing opinions on a book, movie, or popular trend—and politely disagreeing on at least one point. Use at least 3 Day 58 forms — including BOTH Rule A (In my view / tend to / fairly / a bit) AND Rule B (I see your point, though… / agree up to a point / Fair enough) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice sharing clear opinions and disagreeing politely like a natural American speaker. First question: is there a popular book, movie, or sequel that people rave about, where your viewpoint is a bit different?',
    openingAudio: '/audio/day58/coach_open.mp3',
    prompt: 'Discuss a book, movie, or everyday debate with your AI coach using opinion starters, softeners (Rule A), and polite disagreement bridges (Rule B).',
    intent: 'opinion',
    placeholder: 'Type or speak your opinion, e.g. I see your point, though in my view that famous sequel felt a bit overrated...',
    grammarRequirement: 'Use at least 3 Day 58 forms — including BOTH Rule A (In my view / tend to / softening) AND Rule B (I see your point, though… / up to a point / Fair enough).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Opinions & polite disagreement',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'opinion / softening form',
    ideas: [
      'In my view, quiet, subtle stories stay with you longer than loud action sequels.',
      'I see your point, though I tend to find very long blockbusters a bit overrated.',
      'I agree with you up to a point, but reaching a compromise helps everyone enjoy movie night.',
    ],
    example:
      'Personally, I tend to enjoy subtle mysteries more than giant action sequels. When my friends praised last summer’s biggest movie, I told them, “I see your point, though in my view the plot felt fairly predictable and a bit overrated.” Staying respectful helped us share every viewpoint and reach a fun compromise for our next club pick.',
  },
};
