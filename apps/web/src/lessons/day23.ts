/**
 * Day 23 — "She Told Me to Wait" (American English, Upper-B1, about 39 minutes).
 * Week 4, Day 2. 100% original text (~255 running words, B1 Preliminary length),
 * American spelling, international names only (Elena Rossi, Samira Haddad),
 * zero vocabulary or grammar overlap with Days 1–22.
 */
import type { LessonDefinition } from './types';

export const DAY23: LessonDefinition = {
  id: 'day-23',
  day: 23,
  title: 'She Told Me to Wait',
  cardSubtitle: 'Passing along messages & updates · Reported Speech (said / told / asked, tense backshift & reported requests)',
  grammarTopic: 'Reported Speech: Statements (said / told + tense backshift), Reported Questions & Reported Requests',
  vocabLead: 'Clear Upper-B1 reporting verbs and communication nouns for sharing news, clarifying rumors, and passing along messages accurately. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'mention', meaning: 'to briefly speak about a detail or fact during a conversation', example: 'Samira mentioned that extra folding chairs were already in the gym.', audio: '/audio/day23/v0.mp3' },
    { word: 'promise', meaning: 'to assure someone firmly that you will definitely do something', example: 'The engineer promised that crews would reopen the bridge by Friday.', audio: '/audio/day23/v1.mp3' },
    { word: 'warn', meaning: 'to alert someone early about a possible problem, change, or risk', example: 'She warned us that the east parking lot was closing for repairs.', audio: '/audio/day23/v2.mp3' },
    { word: 'reply', meaning: 'to answer a question, message, or rumor clearly', example: 'The city director replied that the neighborhood trail was staying open.', audio: '/audio/day23/v3.mp3' },
    { word: 'whisper', meaning: 'to speak very quietly so only someone close by can hear', example: 'A neighbor whispered that the park might close for a whole month.', audio: '/audio/day23/v4.mp3' },
    { word: 'announcement', meaning: 'an official spoken or posted notice giving news to a group', example: 'Everyone grew quiet right before the evening schedule announcement.', audio: '/audio/day23/v5.mp3' },
    { word: 'rumor', meaning: 'an unconfirmed story passed from person to person that may not be true', example: 'Good journalists always double-check a rumor before printing a headline.', audio: '/audio/day23/v6.mp3' },
    { word: 'message', meaning: 'written or spoken information passed from one person to another', example: 'The manager asked Samira to share the parking message with new guests.', audio: '/audio/day23/v7.mp3' },
    { word: 'clarify', meaning: 'to explain a confusing detail so everyone understands the exact truth', example: 'Elena called the transit office to clarify when repairs would finish.', audio: '/audio/day23/v8.mp3' },
    { word: 'repeat', meaning: 'to say or pass along the same words or details again', example: 'He told her not to repeat guesses until the official bulletin arrived.', audio: '/audio/day23/v9.mp3' },
  ],

  match: ['mention', 'promise', 'announcement', 'rumor', 'clarify', 'repeat'],
  matchMeaningOrder: ['rumor', 'clarify', 'mention', 'repeat', 'promise', 'announcement'],

  text: [
    {
      heading: null,
      text: 'When you pass along what someone said earlier, American English shifts verbs one step into the past, drops quotation marks, and turns reported requests into "told / asked + person + to + verb."',
      audio: '/audio/day23/intro.mp3',
    },
    {
      heading: 'Elena Rossi, 34, local journalist, Portland',
      text: '\u201CWriting local news in Portland means filling a pocket notebook every day and checking every rumor before drafting a headline. Yesterday morning, a neighbor whispered that the river footbridge was closing forever. I immediately called my interviewee at the parks office to clarify the facts. The engineer replied that the message was false! He said that crews were replacing wooden planks and promised that the bridge would reopen on Friday. He also warned me that heavy trucks could block the bike lane on Thursday. Before hanging up, he told me not to repeat unconfirmed rumors and asked if I could include the official safety bulletin in my evening story.\u201D',
      audio: '/audio/day23/elena.mp3',
    },
    {
      heading: 'Samira Haddad, 28, community coordinator, Austin',
      text: '\u201CAt our neighborhood center in Austin, my job is keeping volunteers informed before every big announcement. Last Saturday, a delivery van ran late, so the hall manager told me to wait ten minutes before opening the main doors. She asked me to repeat the parking message to families arriving outside. Right away, several guests asked where the check-in desk was and whether they could bring homemade snacks inside. I smiled and mentioned that extra tables were ready in the courtyard. I also told everyone to keep the front doorway clear and promised that our director would clarify the summer workshop dates on the lobby bulletin board.\u201D',
      audio: '/audio/day23/samira.mp3',
    },
  ],

  helpfulWords: [
    { word: 'headline', meaning: 'the short bold title printed at the top of a news article' },
    { word: 'interviewee', meaning: 'the person who answers a journalist’s questions during an interview' },
    { word: 'notebook', meaning: 'a small pad of bound paper used for jotting down quotes and facts' },
    { word: 'bulletin', meaning: 'a short official public update posted on a board or news feed' },
  ],

  trueFalse: [
    { statement: 'Elena immediately published the neighbor’s rumor about the river footbridge without checking.', answer: false, why: '\u201CI immediately called my interviewee at the parks office to clarify the facts.\u201D' },
    { statement: 'The parks engineer promised Elena that the footbridge would reopen on Friday.', answer: true, why: '\u201CHe said that crews were replacing wooden planks and promised that the bridge would reopen on Friday.\u201D' },
    { statement: 'The hall manager in Austin told Samira to open the main doors ten minutes early.', answer: false, why: '\u201C...so the hall manager told me to wait ten minutes before opening the main doors.\u201D' },
    { statement: 'Several guests asked Samira where the check-in desk was and whether they could bring homemade snacks.', answer: true, why: '\u201CRight away, several guests asked where the check-in desk was and whether they could bring homemade snacks inside.\u201D' },
    { statement: 'Samira promised that the director would clarify the summer workshop dates on the bulletin board.', answer: true, why: '\u201C...and promised that our director would clarify the summer workshop dates on the lobby bulletin board.\u201D' },
  ],

  choice: [
    {
      question: 'What did the engineer warn Elena about for Thursday?',
      options: [
        'He warned her that the footbridge was closing permanently.',
        'He warned her that heavy trucks could block the bike lane on Thursday.',
        'He warned her that her pocket notebook was missing.',
      ],
      answer: 1,
      why: '\u201CHe also warned me that heavy trucks could block the bike lane on Thursday.\u201D',
    },
    {
      question: 'What did the hall manager ask Samira to do for arriving families?',
      options: [
        'She asked Samira to repeat the parking message to families outside.',
        'She asked Samira to cancel the Saturday announcement.',
        'She asked Samira to drive the delivery van.',
      ],
      answer: 0,
      why: '\u201CShe asked me to repeat the parking message to families arriving outside.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Reported Speech (Statements, Questions & Requests)',
    subtitle: 'Shift present tenses one step back in reported statements ("said (that) / told + person"), use statement order for reported questions, and use "told / asked + person + (not) to + verb" for requests!',
    visual: {
      kind: 'reported_speech_shift',
      shifts: [
        { direct: 'is / am →', reported: 'was' },
        { direct: 'work →', reported: 'worked' },
        { direct: 'will →', reported: 'would' },
        { direct: 'can →', reported: 'could' },
      ],
      questionExample: 'They asked where the desk was.',
      requestExample: 'She told me to wait ten minutes.',
      watchOut: [
        { bad: 'She said me she was late.', good: 'She told me she was late.' },
        { bad: 'He told that it would rain.', good: 'He said that it would rain.' },
        { bad: 'They asked where was the desk.', good: 'They asked where the desk was.' },
        { bad: 'She told me wait outside.', good: 'She told me to wait outside.' },
      ],
    },
    rules: {
      A: {
        title: 'Reported Statements — said (that) / told + person + Tense Backshift',
        formula: 'Subject + said (that) / told + person (that) + shifted verb (am/is → was · will → would · can → could)',
        examples: [
          '“The message is false.” → He replied that the message was false.',
          '“The bridge will reopen Friday.” → He promised that the bridge would reopen Friday.',
          '“Extra tables are ready.” → I mentioned that extra tables were ready.',
        ],
        wrongHint: 'Rule A: use "told + person" (never "said me" or "told that") and shift verbs one step back (is → was, are → were, will → would, can → could).',
        noticeWrongHint: 'Look again: reporting a statement with "said / replied / promised / mentioned + shifted verb" follows Rule A.',
      },
      B: {
        title: 'Reported Questions & Requests — Statement Order & (not) to + verb',
        formula: 'asked + if / whether / wh- + SUBJECT + VERB   ·   told / asked + person + (not) to + verb',
        examples: [
          '“Where is the desk?” → Guests asked where the check-in desk was. (statement order!)',
          '“Can we bring snacks?” → They asked whether they could bring snacks.',
          '“Wait ten minutes!” → She told me to wait ten minutes.  ·  He told me not to repeat rumors.',
        ],
        wrongHint: 'Rule B: reported questions keep SUBJECT before VERB (no "did / was" inversion!) and reported requests ALWAYS use "told / asked + person + (not) to + verb".',
        noticeWrongHint: 'Look again: reported questions ("asked where / if / whether") and requests ("told me to wait", "told me not to repeat") follow Rule B.',
      },
    },
    notes: [
      {
        lead: '"say" vs. "tell" — the golden rule!',
        body: '"Tell" ALWAYS needs a person right after it ("She told ME that…", "He told US to wait"). "Say" does NOT take a direct person ("She said that…", NOT "She said me…").',
      },
      {
        lead: 'Drop question marks & flip word order in reported questions:',
        body: 'A reported question is a statement about a question, so it ends with a period and puts subject before verb: "She asked if I could help." (NOT "She asked could I help?").',
      },
    ],
    highlightButton: 'Highlight reported speech in the text',
    highlightRegex:
      /\b(whispered that [^.!?]+was closing|replied that the message was|said that crews were|promised that the bridge would reopen|warned me that heavy trucks could|told me not to repeat|asked if I could include|told me to wait|asked me to repeat|asked where the check-in desk was|whether they could bring|mentioned that extra tables were|told everyone to keep|promised that our director would clarify)\b/g,
    noticePrompt: 'Is each line Rule A (Reported Statement with backshift) or Rule B (Reported Question or Request)?',
    notice: [
      { sentence: 'He promised that the bridge would reopen on Friday.', rule: 'A' },
      { sentence: 'The hall manager told me to wait ten minutes.', rule: 'B' },
      { sentence: 'I mentioned that extra tables were ready in the courtyard.', rule: 'A' },
      { sentence: 'Guests asked where the check-in desk was.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['The engineer said me the bridge was safe.', 'The engineer told me the bridge was safe.'], answer: 1, rule: 'A' },
      { options: ['Several guests asked where the check-in desk was.', 'Several guests asked where was the check-in desk.'], answer: 0, rule: 'B' },
      { options: ['The hall manager told me to wait ten minutes.', 'The hall manager told me wait ten minutes.'], answer: 0, rule: 'B' },
      { options: ['Samira promised that the director would clarify the dates.', 'Samira promised that the director will clarifies the dates.'], answer: 0, rule: 'A' },
      { options: ['He told her to not repeat unconfirmed rumors.', 'He told her not to repeat unconfirmed rumors.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the reported speech mistake in each sentence',
    rewriteHint: 'Fix "say vs. tell", shift verbs one step back, use statement word order in reported questions, and add "(not) to" for requests. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Elena said me that the rumor was false.', word: 'fix', answers: ['Elena told me that the rumor was false.', 'Elena told me the rumor was false.', 'Elena said that the rumor was false.'], rule: 'A' },
      { sentence: 'The engineer told that the bridge would reopen Friday.', word: 'fix', answers: ['The engineer said that the bridge would reopen Friday.', 'The engineer said the bridge would reopen Friday.'], rule: 'A' },
      { sentence: 'Guests asked where was the courtyard table.', word: 'fix', answers: ['Guests asked where the courtyard table was.'], rule: 'B' },
      { sentence: 'The manager told me wait outside the doorway.', word: 'fix', answers: ['The manager told me to wait outside the doorway.'], rule: 'B' },
      { sentence: 'She asked could she include the official bulletin.', word: 'fix', answers: ['She asked if she could include the official bulletin.', 'She asked whether she could include the official bulletin.'], rule: 'B' },
      { sentence: 'He told us don’t repeat guesses before checking.', word: 'fix', answers: ['He told us not to repeat guesses before checking.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each reported statement, question, or request',
    verbFormHint: 'Backshift the verb (is → was, will → would, can → could) or use "(not) to + verb".',
    verbForm: [
      { before: '“The message is false.” → He replied that the message', hint: 'be · backshift', after: 'false.', answers: ['was'], rule: 'A' },
      { before: '“Crews will reopen the bridge.” → He promised that crews', hint: 'will / reopen', after: 'the bridge.', answers: ['would reopen'], rule: 'A' },
      { before: '“Wait ten minutes!” → The manager told me', hint: 'wait · request', after: 'ten minutes.', answers: ['to wait'], rule: 'B' },
      { before: '“Don’t repeat rumors.” → He told Elena', hint: 'not / repeat', after: 'unconfirmed rumors.', answers: ['not to repeat'], rule: 'B' },
      { before: '“Can we bring snacks?” → They asked whether they', hint: 'can / bring', after: 'homemade snacks.', answers: ['could bring'], rule: 'B' },
      { before: '“Extra chairs are in the gym.” → Samira mentioned that extra chairs', hint: 'be · backshift', after: 'in the gym.', answers: ['were'], rule: 'A' },
    ],
    questionsTitle: 'D · Turn each direct quote into natural reported speech',
    questionsHint: 'Remember statement word order for questions and "told / asked + person + to" for requests.',
    questionsWrongHint: 'Check: drop "do/does", put SUBJECT before VERB in reported questions, and backshift tenses (is → was, will → would, can → could).',
    questions: [
      { before: '“Where is the bulletin board?” → A guest asked', hint: 'where / board', after: '.', answers: ['where the bulletin board was'], answerLine: 'A guest asked where the bulletin board was.' },
      { before: '“Please repeat the parking message.” → She asked Samira', hint: 'repeat · request', after: '.', answers: ['to repeat the parking message'], answerLine: 'She asked Samira to repeat the parking message.' },
      { before: '“Will you clarify the dates?” → Volunteers asked if she', hint: 'will / clarify', after: 'the dates.', answers: ['would clarify'], answerLine: 'Volunteers asked if she would clarify the dates.' },
      { before: '“Keep the doorway clear.” → Samira told everyone', hint: 'keep · request', after: 'clear.', answers: ['to keep the doorway'], answerLine: 'Samira told everyone to keep the doorway clear.' },
      { before: '“I can share the safety bulletin.” → Elena said that she', hint: 'can / share', after: 'the safety bulletin.', answers: ['could share'], answerLine: 'Elena said that she could share the safety bulletin.' },
    ],
    wordBank: ['mention', 'promise', 'announcement', 'rumor', 'clarify', 'repeat'],
    vocabGaps: [
      { before: 'Did Samira', after: 'that extra tables were already set up outside?', answers: ['mention'] },
      { before: 'The engineer made a clear', after: 'to reopen the bridge by Friday.', answers: ['promise'] },
      { before: 'Everyone paused to listen to the coordinator’s morning', after: '.', answers: ['announcement'] },
      { before: 'Elena always verifies a neighborhood', after: 'before writing a headline.', answers: ['rumor'] },
      { before: 'She called the parks office to', after: 'how long repairs would take.', answers: ['clarify'] },
      { before: 'The manager asked her to', after: 'the parking directions for late guests.', answers: ['repeat'] },
    ],
    order: [
      { words: ['would reopen', 'the bridge', 'He promised', 'on Friday'], answer: ['He promised', 'the bridge', 'would reopen', 'on Friday'], end: '.', rule: 'A' },
      { words: ['ten minutes', 'told me', 'She', 'to wait'], answer: ['She', 'told me', 'to wait', 'ten minutes'], end: '.', rule: 'B' },
      { words: ['the desk', 'where', 'asked', 'They', 'was'], answer: ['They', 'asked', 'where', 'the desk', 'was'], end: '.', rule: 'B' },
      { words: ['not to', 'He told', 'the rumor', 'me', 'repeat'], answer: ['He told', 'me', 'not to', 'repeat', 'the rumor'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Passing Along News, Questions & Requests',
    topicTitle: 'Passing Along News, Questions & Requests',
    goalSummary:
      'Spend 3–5 turns reporting what a manager, friend, or neighbor told you recently—such as a schedule update, rumor, or event change. Use at least 3 Day 23 forms — including BOTH Rule A (Reported Statements with said / told / promised + backshift) AND Rule B (Reported Questions or Requests with asked if/where or told + person + to) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice passing along messages clearly with Reported Speech. First question: think about a recent update from work, school, or your neighborhood—what did someone tell you, and what did they ask you to do?',
    openingAudio: '/audio/day23/coach_open.mp3',
    prompt: 'Report recent updates, questions, and requests to your AI coach using said/told + tense backshift, reported questions (asked if/where + subject + verb), and reported requests (told/asked + person + to).',
    intent: 'past_story',
    placeholder: 'Type or speak your update, e.g. Yesterday my manager told me that the meeting was moving, and she asked me to clarify the message...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (Reported Statements with backshift) AND Rule B (Reported Questions / Requests).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Reported statements & requests',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'reported speech form',
    ideas: [
      'A neighbor whispered that the local park was closing, so I called the office to clarify.',
      'The coordinator replied that the rumor was false and promised that repairs would finish on Friday.',
      'My coworker told me to wait ten minutes and asked me to repeat the announcement to our team.',
      'Several people asked where the entrance was and whether they could park near the hall.',
    ],
    example:
      'Yesterday morning I heard a rumor about our weekend street fair, so I called the event coordinator to clarify. She replied that the fair was still happening and promised that music would start at noon. She also mentioned that volunteers were setting up near the park entrance. Then she told me to arrive early, told us not to repeat unconfirmed messages, and asked whether I could bring an extra folding table!',
  },
};
