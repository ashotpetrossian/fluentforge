/**
 * Day 8 — "When the Lights Went Out" (American English, A2 → B1, about 38 minutes).
 * Week 2 opener. 100% original text (~244 running words, A2 Key / B1 Preliminary length),
 * American spelling ("neighbor", "flashlight", "sidewalk", "porch"), international names only
 * (Amina Diallo, Mateo Vargas), zero vocabulary or grammar overlap with Days 1–7, and
 * full CEFR-J A1–A2 / taught / glossed coverage (CONTENT-01).
 */
import type { LessonDefinition } from './types';

export const DAY8: LessonDefinition = {
  id: 'day-8',
  day: 8,
  title: 'When the Lights Went Out',
  cardSubtitle: 'Unexpected moments · Past Continuous (was / were + -ing) vs. Past Simple (when / while)',
  grammarTopic: 'Past Continuous vs. Past Simple',
  vocabLead: 'Everyday words for storms, power outages, helpful neighbors, and unexpected moments. You will hear all of them in today’s two stories.',
  minutes: 38,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 11, 7],

  vocab: [
    { word: 'storm', meaning: 'very bad weather with strong wind, heavy rain, or thunder', example: 'While we were waiting for the storm to pass, a neighbor brought hot tea.', audio: '/audio/day8/v0.mp3' },
    { word: 'suddenly', meaning: 'happening quickly and without any warning', example: 'Loud thunder shook the street and the power suddenly went out.', audio: '/audio/day8/v1.mp3' },
    { word: 'power', meaning: 'electricity that keeps lights, phones, and machines working', example: 'The whole street went dark when the power went out.', audio: '/audio/day8/v2.mp3' },
    { word: 'flashlight', meaning: 'a small hand-held electric light you carry in the dark', example: 'Amina found a small flashlight under the counter.', audio: '/audio/day8/v3.mp3' },
    { word: 'candle', meaning: 'a stick of wax with a string inside that you burn for warm light', example: 'She lit a lantern and two candles on a table.', audio: '/audio/day8/v4.mp3' },
    { word: 'neighbor', meaning: 'a person who lives or works next door or very close to you', example: 'A neighbor from next door brought over a warm pot of tea.', audio: '/audio/day8/v5.mp3' },
    { word: 'stranger', meaning: 'a person you do not know at all', example: 'A kind stranger called out to Mateo from a dry porch.', audio: '/audio/day8/v6.mp3' },
    { word: 'umbrella', meaning: 'an object you hold over your head to stay dry in the rain', example: 'His small umbrella broke in the strong wind.', audio: '/audio/day8/v7.mp3' },
    { word: 'shelter', meaning: 'a covered place that protects you from rain, wind, or danger', example: 'While Mateo was running toward a bus shelter, the rain fell even harder.', audio: '/audio/day8/v8.mp3' },
    { word: 'grateful', meaning: 'feeling thankful because someone helped you or something good happened', example: 'He walked home wet, yet he felt so grateful.', audio: '/audio/day8/v9.mp3' },
  ],

  match: ['suddenly', 'flashlight', 'neighbor', 'stranger', 'shelter', 'grateful'],
  matchMeaningOrder: ['shelter', 'suddenly', 'grateful', 'flashlight', 'stranger', 'neighbor'],

  text: [
    {
      heading: null,
      text: 'A sudden surprise can turn an ordinary evening into a great story. We asked two people what they were doing when an unexpected moment stopped their night.',
      audio: '/audio/day8/intro.mp3',
    },
    {
      heading: 'Amina Diallo, 30, bookstore owner, Baltimore',
      text: '\u201CLast August, I was closing my small bookstore on a warm Thursday evening. Dark storm clouds were moving across the sky, and two customers were still looking at books near the front window. While I was turning off the computer at the desk, loud thunder shook the street and the power suddenly went out. The whole street went dark. I found a small flashlight under the counter and lit a lantern and two candles on a table. While we were waiting for the storm to pass, a neighbor from next door brought over hot tea. Nobody was looking at a phone anymore\u2014we were laughing and sharing stories together.\u201D',
      audio: '/audio/day8/amina.mp3',
    },
    {
      heading: 'Mateo Vargas, 28, museum guide, San Francisco',
      text: '\u201CTwo weeks ago, I was walking home from the museum after a long afternoon at work. I was listening to music and carrying a heavy bag of food along the sidewalk. Suddenly, cold rain started to fall hard, and my small umbrella broke in the strong wind. While I was running toward a bus shelter, a kind stranger called out to me from a dry porch. She handed me a towel and invited me to wait with her until the rain stopped. Ten minutes later, we were drinking hot chocolate and talking like old friends. I walked home wet, yet I felt so grateful.\u201D',
      audio: '/audio/day8/mateo.mp3',
    },
  ],

  helpfulWords: [
    { word: 'thunder', meaning: 'the loud rolling sound you hear in the sky during a storm' },
    { word: 'sidewalk', meaning: 'the flat paved path beside a street where people walk' },
    { word: 'porch', meaning: 'a covered area outside the front door of a house or store' },
    { word: 'lantern', meaning: 'a portable light inside a glass or plastic case that sits on a table' },
  ],

  trueFalse: [
    { statement: 'Amina was already asleep at home when the power went out.', answer: false, why: '\u201CLast August, I was closing my small bookstore… While I was turning off the computer at the desk, loud thunder shook the street and the power suddenly went out.\u201D' },
    { statement: 'Two customers were still looking at books near the window when the storm arrived.', answer: true, why: '\u201C…two customers were still looking at books near the front window.\u201D' },
    { statement: 'While Amina and her customers were waiting for the storm to pass, a neighbor brought hot tea.', answer: true, why: '\u201CWhile we were waiting for the storm to pass, a neighbor from next door brought over hot tea.\u201D' },
    { statement: 'Mateo’s umbrella kept him completely dry during the strong wind.', answer: false, why: '\u201C…cold rain started to fall hard, and my small umbrella broke in the strong wind.\u201D' },
    { statement: 'A kind stranger invited Mateo onto a dry porch and shared hot chocolate with him.', answer: true, why: '\u201CShe handed me a towel and invited me to wait with her… Ten minutes later, we were drinking hot chocolate and talking like old friends.\u201D' },
  ],

  choice: [
    {
      question: 'What did Amina do right after the power went out in her bookstore?',
      options: [
        'She asked everyone to check their phones.',
        'She found a flashlight and lit a lantern and two candles on a table.',
        'She walked across the street to a coffee shop.',
      ],
      answer: 1,
      why: '\u201CI found a small flashlight under the counter and lit a lantern and two candles on a table.\u201D',
    },
    {
      question: 'What was Mateo doing right when the stranger called out to him?',
      options: [
        'He was running toward a bus shelter in the heavy rain.',
        'He was driving his car near the museum.',
        'He was drinking hot chocolate on a bench.',
      ],
      answer: 0,
      why: '\u201CWhile I was running toward a bus shelter, a kind stranger called out to me from a dry porch.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Past Continuous vs. Past Simple',
    subtitle: 'Use Past Continuous (was / were + verb-ing) for the longer background action in progress, and Past Simple for the shorter sudden event that interrupted it.',
    visual: {
      kind: 'past_interruption',
      backgroundExample: 'While I was turning off the computer…',
      eventExample: '…the power suddenly went out!',
      whileExample: 'While we were waiting, a neighbor brought hot tea.',
      whenExample: 'I was walking home when the cold rain started.',
    },
    rules: {
      A: {
        title: 'Past Continuous — background action in progress',
        formula: 'I / he / she / it + was + verb-ing  ·  you / we / they + were + verb-ing',
        examples: [
          'Last August, I was closing my small bookstore on a Thursday evening.',
          'Dark storm clouds were moving across the sky, and customers were still looking at books.',
          'Nobody was looking at a phone anymore—we were laughing and sharing stories.',
        ],
        wrongHint: 'Rule A: use was (I / he / she / it) or were (you / we / they) + verb-ing for the longer background action.',
        noticeWrongHint: 'Look again: was / were + verb-ing shows a background action in progress (Rule A).',
      },
      B: {
        title: 'Past Simple with when — sudden interrupting event',
        formula: 'Past Continuous + when + Past Simple  ·  While + Past Continuous, + Past Simple',
        examples: [
          'While I was turning off the computer, the power suddenly went out.',
          'While I was running toward a bus shelter, a kind stranger called out to me.',
          'We were walking along the sidewalk when the cold rain started.',
        ],
        wrongHint: 'Rule B: use Past Simple (went out, broke, called out, brought) for the shorter event that interrupted the action.',
        noticeWrongHint: 'Look again: the sudden event after "when" (or after a "while" clause) uses Past Simple (Rule B).',
      },
    },
    notes: [
      {
        lead: 'While vs. When:',
        body: 'Put "while" right before the LONGER action ("While I was running…"). Put "when" before the SHORTER sudden event ("…when my umbrella broke").',
      },
      {
        lead: 'Negatives & questions with was / were:',
        body: 'Make negatives directly with wasn’t / weren’t ("Nobody was looking…", "We weren’t driving"). Never say "didn’t was" or "we was".',
      },
    ],
    highlightButton: 'Highlight Past Continuous forms in the text',
    highlightRegex:
      /\b(were doing|was closing|were moving|were still looking|was turning|were waiting|was looking|were laughing|was walking|was listening|was running|were drinking)\b/g,
    noticePrompt: 'Does the bold action show Rule A (longer background action in progress) or Rule B (sudden interrupting event)?',
    notice: [
      { sentence: 'I was closing my small bookstore on a warm Thursday evening.', rule: 'A' },
      { sentence: 'While I was turning off the computer, the power suddenly went out.', rule: 'B' },
      { sentence: 'Ten minutes later, we were drinking hot chocolate and talking like old friends.', rule: 'A' },
      { sentence: 'While I was running toward a bus shelter, a kind stranger called out to me.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['While I was turning off the computer, the power went out.', 'While I turned off the computer, the power was going out.'], answer: 0, rule: 'B' },
      { options: ['Two customers was still looking at books near the window.', 'Two customers were still looking at books near the window.'], answer: 1, rule: 'A' },
      { options: ['Mateo was walking home when cold rain suddenly started.', 'Mateo walked home when cold rain was suddenly starting.'], answer: 0, rule: 'B' },
      { options: ['While we were wait for the storm to pass, a neighbor brought tea.', 'While we were waiting for the storm to pass, a neighbor brought tea.'], answer: 1, rule: 'A' },
      { options: ['Nobody wasn’t checking a phone anymore.', 'Nobody was looking at a phone anymore.'], answer: 1, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the Past Continuous or Past Simple mistake in each sentence',
    rewriteHint: 'Fix the subject-verb agreement (was / were), missing -ing, or mixed-up when / while tense. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'We was waiting for the storm to pass.', word: 'fix', answers: ['We were waiting for the storm to pass.'], rule: 'A' },
      { sentence: 'Amina was close her bookstore when thunder shook the street.', word: 'fix', answers: ['Amina was closing her bookstore when thunder shook the street.'], rule: 'A' },
      { sentence: 'I was listening to music when my umbrella was breaking.', word: 'fix', answers: ['I was listening to music when my umbrella broke.'], rule: 'B' },
      { sentence: 'They didn’t were carrying a flashlight in the dark.', word: 'fix', answers: ["They weren't carrying a flashlight in the dark.", 'They were not carrying a flashlight in the dark.'], rule: 'A' },
      { sentence: 'While Mateo was run to the bus shelter, a stranger waved.', word: 'fix', answers: ['While Mateo was running to the bus shelter, a stranger waved.'], rule: 'A' },
      { sentence: 'We were drink hot chocolate and talking on the porch.', word: 'fix', answers: ['We were drinking hot chocolate and talking on the porch.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with Past Continuous or Past Simple',
    verbFormHint: 'Longer background action → was / were + verb-ing (Rule A). Sudden interrupting event → Past Simple (Rule B).',
    verbForm: [
      { before: 'Last August, Amina', hint: 'close', after: 'her bookstore when the storm arrived.', answers: ['was closing'], rule: 'A' },
      { before: 'While she was turning off the computer, the power suddenly', hint: 'go out', after: '.', answers: ['went out'], rule: 'B' },
      { before: 'Two customers', hint: 'look', after: 'at books near the front window.', answers: ['were looking'], rule: 'A' },
      { before: 'Mateo was walking along the sidewalk when his umbrella', hint: 'break', after: '.', answers: ['broke'], rule: 'B' },
      { before: 'While we', hint: 'wait', after: 'for the rain to slow, a neighbor brought hot tea.', answers: ['were waiting'], rule: 'A' },
      { before: 'Ten minutes later, they', hint: 'drink', after: 'hot chocolate on the dry porch.', answers: ['were drinking'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the Past Continuous questions',
    questionsHint: 'Use Was / Were + subject + verb-ing (or Past Simple after "when").',
    questionsWrongHint: 'In Past Continuous questions, put Was (I / he / she / it) or Were (you / we / they) before the subject, then verb-ing.',
    questions: [
      { before: 'What were you', hint: 'do', after: 'when the lights went out?', answers: ['doing'], answerLine: 'I was turning off the computer at my desk.' },
      { before: '', hint: 'be / Amina / work', after: 'in her bookstore that evening?', answers: ['Was Amina working'], answerLine: 'Yes, she was closing up for the night.' },
      { before: 'Where was Mateo', hint: 'walk', after: 'when the cold rain started?', answers: ['walking'], answerLine: 'He was walking home from the museum.' },
      { before: 'What', hint: 'be / the customers / do', after: 'while the storm clouds moved in?', answers: ['were the customers doing'], answerLine: 'They were still looking at books near the window.' },
      { before: 'Who called out to Mateo while he was', hint: 'run', after: 'toward the bus shelter?', answers: ['running'], answerLine: 'A kind stranger on a dry porch called out to him.' },
    ],
    wordBank: ['suddenly', 'flashlight', 'neighbor', 'stranger', 'shelter', 'grateful'],
    vocabGaps: [
      { before: 'When the room went dark, Amina grabbed a', after: 'from under the counter.', answers: ['flashlight'] },
      { before: 'Loud thunder rolled across the sky and the power', after: 'went out.', answers: ['suddenly'] },
      { before: 'A friendly', after: 'from next door brought over a warm pot of tea.', answers: ['neighbor'] },
      { before: 'Mateo ran toward a bus', after: 'to get out of the heavy rain.', answers: ['shelter'] },
      { before: 'A kind', after: 'handed him a dry towel from her covered porch.', answers: ['stranger'] },
      { before: 'Even though he walked home wet, Mateo felt so', after: 'for her help.', answers: ['grateful'] },
    ],
    order: [
      { words: ['the power', 'was closing', 'when', 'her bookstore', 'Amina', 'went out'], answer: ['Amina', 'was closing', 'her bookstore', 'when', 'the power', 'went out'], end: '.', rule: 'B' },
      { words: ['were waiting', 'a neighbor', 'While', 'brought', 'hot tea', 'we'], answer: ['While', 'we', 'were waiting', 'a neighbor', 'brought', 'hot tea'], end: '.', rule: 'A' },
      { words: ['home', 'listening', 'to music', 'Mateo', 'was walking', 'and'], answer: ['Mateo', 'was walking', 'home', 'and', 'listening', 'to music'], end: '.', rule: 'A' },
      { words: ['the lights', 'were you', 'What', 'when', 'doing', 'went out'], answer: ['What', 'were you', 'doing', 'when', 'the lights', 'went out'], end: '?', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: An Unexpected Moment',
    topicTitle: 'An Unexpected Moment & What You Were Doing',
    goalSummary:
      'Chat for 3–5 short turns about a sudden storm, blackout, or surprise moment using at least 3 Past Continuous forms (was / were + verb-ing), at least 1 sentence with "when" or "while", and 2 lesson words. Your coach will correct mistakes, suggest natural phrasing, and wrap up once your goals are met.',
    openingMessage:
      'Hi! Welcome to Week 2! Today let’s talk about an unexpected moment—like a sudden storm, a power outage, or a surprise encounter. What were you doing when something unexpected suddenly happened?',
    openingAudio: '/audio/day8/coach_open.mp3',
    prompt: 'Chat with your AI coach about what you were doing when something unexpected happened.',
    intent: 'past_story',
    placeholder: 'Type or speak a full sentence, e.g. While I was walking home from work, a big storm suddenly started…',
    grammarRequirement: 'Use at least 3 Past Continuous forms (was / were + verb-ing) and connect at least one sentence with "when" or "while".',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Past Continuous (was/were + -ing)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Past Continuous form',
    ideas: [
      'While I was cooking dinner, the power suddenly went out on our whole block.',
      'I was walking along the sidewalk when cold rain started and my umbrella broke.',
      'While we were waiting under a shelter, a kind stranger or neighbor helped us.',
      'We lit two candles and used a flashlight, and I felt really grateful for the help.',
    ],
    example:
      'Last summer, I was cooking dinner at home when loud thunder shook the windows and the power suddenly went out. I found a small flashlight in the kitchen and lit two candles on the table. While we were waiting for the storm to pass, a friendly neighbor knocked on the door to check on us. Ten minutes later, we were drinking tea and laughing together, and I felt really grateful.',
  },
};
