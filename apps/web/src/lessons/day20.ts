/**
 * Day 20 — "Could You Tell Me Where…?" (American English, B1, about 39 minutes).
 * Week 3, Day 6. 100% original text (~245 running words, B1 Preliminary length),
 * American spelling, international names only (Ines Delgado, Kwame Boateng),
 * zero vocabulary or grammar overlap with Days 1–19.
 */
import type { LessonDefinition } from './types';

export const DAY20: LessonDefinition = {
  id: 'day-20',
  day: 20,
  title: 'Could You Tell Me Where…?',
  cardSubtitle: 'Helpful desks & warm tone · Polite Indirect Questions (Could you tell me where…? / Do you know if…?)',
  grammarTopic: 'Polite Indirect Questions & Requests: Could you tell me + wh- + subject + verb & Do you know + if / whether + subject + verb',
  vocabLead: 'Everyday B1 words for asking politely at museums, transit stations, and visitor desks without sounding abrupt. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'polite', meaning: 'respectful, gentle, and considerate in the way you speak to others', example: 'Starting with "Could you tell me…" makes a quick question sound warm and polite.', audio: '/audio/day20/v0.mp3' },
    { word: 'direct', meaning: 'straight to the point without softening phrases or extra framing', example: 'In a crowded hall, a very direct question can accidentally sound rushed.', audio: '/audio/day20/v1.mp3' },
    { word: 'direction', meaning: 'clear guidance telling someone how to reach a room, gate, or street', example: 'Ines loves giving friendly directions to travelers holding a paper map.', audio: '/audio/day20/v2.mp3' },
    { word: 'inquire', meaning: 'to ask politely for facts, schedules, or options at a help desk', example: 'Visitors often stop by the front desk to inquire about evening tours.', audio: '/audio/day20/v3.mp3' },
    { word: 'assistance', meaning: 'helpful service or guidance offered when someone needs support', example: 'Could you let me know if wheelchair assistance is available near the entrance?', audio: '/audio/day20/v4.mp3' },
    { word: 'entrance', meaning: 'the main doorway, archway, or gate where people enter a building', example: 'Do you know where the north garden entrance is?', audio: '/audio/day20/v5.mp3' },
    { word: 'exhibit', meaning: 'a curated display of art, history, or science pieces in a museum', example: 'Guests frequently ask what time the ancient glass exhibit opens.', audio: '/audio/day20/v6.mp3' },
    { word: 'platform', meaning: 'the raised walkway beside train tracks where passengers board', example: 'Could you tell me which platform the Boston express leaves from?', audio: '/audio/day20/v7.mp3' },
    { word: 'departure', meaning: 'the scheduled moment when a train, bus, or flight leaves the station', example: 'Do you know whether the noon departure is still on track?', audio: '/audio/day20/v8.mp3' },
    { word: 'available', meaning: 'open, free, or ready for someone to use or book right now', example: 'Kwame checks whether quiet window seats are available before printing passes.', audio: '/audio/day20/v9.mp3' },
  ],

  match: ['polite', 'inquire', 'assistance', 'exhibit', 'platform', 'available'],
  matchMeaningOrder: ['platform', 'available', 'polite', 'exhibit', 'inquire', 'assistance'],

  text: [
    {
      heading: null,
      text: 'When you ask a stranger for help in American English, a short framing phrase like "Could you tell me…" or "Do you know…" softens a direct question immediately. Just remember one golden rule: keep normal statement word order!',
      audio: '/audio/day20/intro.mp3',
    },
    {
      heading: 'Ines Delgado, 34, museum visitor guide, Washington, D.C.',
      text: '\u201CEvery weekend, hundreds of travelers stop at our information desk to inquire about maps and hours. Sometimes rushed guests ask very direct questions like \u2018Where is the restroom?\u2019 or \u2018When does the new exhibit close?\u2019 Of course I always help, yet a polite opening changes the whole mood! Visitors who say \u2018Excuse me, could you tell me where the north entrance is?\u2019 or \u2018Do you know what time the space exhibit closes?\u2019 sound warm and calm. Many families also ask whether free audio assistance is available, or if we keep a printed brochure in Spanish. Giving clear directions with a smile is my favorite part of the day.\u201D',
      audio: '/audio/day20/ines.mp3',
    },
    {
      heading: 'Kwame Boateng, 31, rail station concierge, New York',
      text: '\u201CAt a busy New York rail terminal, travelers carry heavy bags and worry about missing their departure. At my kiosk beside the main turnstile, I hear every kind of question. Instead of shouting \u2018Which track is Boston?\u2019, calmer commuters say, \u2018Could you tell me which platform the Boston train leaves from?\u2019 Others ask, \u2018Do you know if quiet seats are still available?\u2019 or \u2018Could you let me know whether the express stops at the airport?\u2019 Whenever someone speaks in a polite tone, staff happily go the extra mile—we double-check live departure screens and point out the fastest elevator right away.\u201D',
      audio: '/audio/day20/kwame.mp3',
    },
  ],

  helpfulWords: [
    { word: 'brochure', meaning: 'a folded printed booklet with maps, hours, and visitor tips' },
    { word: 'kiosk', meaning: 'a small booth or counter where travelers get tickets or quick help' },
    { word: 'concierge', meaning: 'a trained host who helps guests with schedules, passes, and directions' },
    { word: 'turnstile', meaning: 'a rotating station gate where riders tap their pass to walk through' },
  ],

  trueFalse: [
    { statement: 'Ines says she refuses to help visitors who ask direct questions at the museum desk.', answer: false, why: '\u201COf course I always help, yet a polite opening changes the whole mood!\u201D' },
    { statement: 'Families often ask Ines whether free audio assistance is available or if there is a brochure in Spanish.', answer: true, why: '\u201CMany families also ask whether free audio assistance is available, or if we keep a printed brochure in Spanish.\u201D' },
    { statement: 'Kwame works as a rail station concierge at a kiosk beside the main turnstile in New York.', answer: true, why: '\u201CKwame Boateng, 31, rail station concierge, New York... At my kiosk beside the main turnstile, I hear every kind of question.\u201D' },
    { statement: 'Travelers at Kwame’s station never ask about quiet seats or airport stops.', answer: false, why: '\u201COthers ask, \u2018Do you know if quiet seats are still available?\u2019 or \u2018Could you let me know whether the express stops at the airport?\u2019\u201D' },
    { statement: 'Kwame says speaking in a polite tone encourages staff to check live screens and share the fastest route.', answer: true, why: '\u201CWhenever someone speaks in a polite tone, staff happily go the extra mile—we double-check live departure screens and point out the fastest elevator right away.\u201D' },
  ],

  choice: [
    {
      question: 'Which phrasing does Ines highlight as sounding warm and calm?',
      options: [
        'Excuse me, could you tell me where the north entrance is?',
        'Where is the north entrance right now?',
        'Tell me where is the north entrance!',
      ],
      answer: 0,
      why: '\u201CVisitors who say \u2018Excuse me, could you tell me where the north entrance is?\u2019 or \u2018Do you know what time the space exhibit closes?\u2019 sound warm and calm.\u201D',
    },
    {
      question: 'What extra help does Kwame’s team happily provide for polite travelers?',
      options: [
        'They drive travelers straight to Boston by car.',
        'They double-check live departure screens and point out the fastest elevator.',
        'They close the main turnstile early.',
      ],
      answer: 1,
      why: '\u201C...we double-check live departure screens and point out the fastest elevator right away.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Polite Indirect Questions (Statement Word Order & if / whether)',
    subtitle: 'After a polite opener like "Could you tell me…" or "Do you know…", switch back to normal statement word order (subject BEFORE verb) and drop "do / does / did"!',
    visual: {
      kind: 'indirect_questions',
      directWh: 'Where is the entrance? · What time does it close?',
      indirectWh: 'Could you tell me where the entrance is? · Do you know what time it closes?',
      whFormula: 'Opener + wh-word + SUBJECT + VERB?',
      yesNoFormula: 'Opener + if / whether + SUBJECT + VERB?',
      yesNoExample: 'Do you know if free audio assistance is available?',
      watchOut: [
        { bad: 'Could you tell me where is the desk?', good: 'Could you tell me where the desk is?' },
        { bad: 'Do you know what time does it open?', good: 'Do you know what time it opens?' },
        { bad: 'Do you know is this seat available?', good: 'Do you know if this seat is available?' },
        { bad: 'Could you tell me where did it go?', good: 'Could you tell me where it went?' },
      ],
    },
    rules: {
      A: {
        title: 'Wh- Indirect Questions — Statement Word Order (Subject BEFORE Verb, NO do / does / did!)',
        formula: 'Could you tell me / Do you know + where / what / when / which + SUBJECT + VERB?',
        examples: [
          'Could you tell me where the north entrance is? (NOT "where is the north entrance")',
          'Do you know what time the space exhibit closes? (drop "does" → "closes"!)',
          'Could you tell me which platform the Boston train leaves from?',
        ],
        wrongHint: 'Rule A: put the SUBJECT before the verb after the question word, and remove "do / does / did" (adjusting the main verb: closes / left).',
        noticeWrongHint: 'Look again: Wh- indirect questions keep a question word (where / what / when / which) followed by SUBJECT + VERB (Rule A).',
      },
      B: {
        title: 'Yes / No Indirect Questions — Add "if" or "whether" + Statement Word Order',
        formula: 'Do you know / Could you let me know + if / whether + SUBJECT + VERB?',
        examples: [
          'Do you know if quiet seats are still available?',
          'Could you let me know whether the express stops at the airport?',
          'Do you know if free audio assistance is available near the entrance?',
        ],
        wrongHint: 'Rule B: when turning a Yes/No question into an indirect question, add "if" or "whether" and use SUBJECT + VERB (no "do/does/did", no inverted "is/are").',
        noticeWrongHint: 'Look again: Yes/No indirect questions use "if" or "whether" before SUBJECT + VERB (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Only ONE question inversion per sentence!',
        body: '"Could you tell me…" and "Do you know…" are ALREADY inverted questions. That is why the second half stays in calm statement order ("where the entrance IS", "what time it CLOSES")!',
      },
      {
        lead: 'Watch past & third-person verbs when dropping "does / did":',
        body: '"What time does the kiosk close?" → "Do you know what time the kiosk closes?"  ·  "When did the train leave?" → "Could you tell me when the train left?"',
      },
    ],
    highlightButton: 'Highlight polite indirect questions in the text',
    highlightRegex:
      /\b(could you tell me where the north entrance is|Do you know what time the space exhibit closes|whether free audio assistance is available|if we keep a printed brochure|Could you tell me which platform the Boston train leaves from|Do you know if quiet seats are still available|Could you let me know whether the express stops at the airport)\b/gi,
    noticePrompt: 'Is each polite indirect question Rule A (Wh- question word + subject + verb) or Rule B (Yes/No indirect question with "if" or "whether")?',
    notice: [
      { sentence: 'Could you tell me where the north entrance is?', rule: 'A' },
      { sentence: 'Do you know if quiet seats are still available?', rule: 'B' },
      { sentence: 'Do you know what time the space exhibit closes?', rule: 'A' },
      { sentence: 'Could you let me know whether the express stops at the airport?', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Could you tell me where is the north entrance?', 'Could you tell me where the north entrance is?'], answer: 1, rule: 'A' },
      { options: ['Do you know what time the space exhibit closes?', 'Do you know what time does the space exhibit close?'], answer: 0, rule: 'A' },
      { options: ['Do you know is free audio assistance available?', 'Do you know if free audio assistance is available?'], answer: 1, rule: 'B' },
      { options: ['Could you let me know whether the express stops at the airport?', 'Could you let me know whether does the express stop at the airport?'], answer: 0, rule: 'B' },
      { options: ['Could you tell me when did the Boston train leave?', 'Could you tell me when the Boston train left?'], answer: 1, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the indirect question word order in each sentence',
    rewriteHint: 'Use SUBJECT + VERB after the wh-word or if/whether, drop do/does/did, and add "if/whether" for Yes/No questions. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Could you tell me where is the main kiosk?', word: 'fix', answers: ['Could you tell me where the main kiosk is?'], rule: 'A' },
      { sentence: 'Do you know what time does the exhibit open?', word: 'fix', answers: ['Do you know what time the exhibit opens?'], rule: 'A' },
      { sentence: 'Do you know are quiet seats still available?', word: 'fix', answers: ['Do you know if quiet seats are still available?', 'Do you know whether quiet seats are still available?'], rule: 'B' },
      { sentence: 'Could you tell me which platform does the express leave from?', word: 'fix', answers: ['Could you tell me which platform the express leaves from?'], rule: 'A' },
      { sentence: 'Could you let me know does the museum offer a brochure?', word: 'fix', answers: ['Could you let me know if the museum offers a brochure?', 'Could you let me know whether the museum offers a brochure?'], rule: 'B' },
      { sentence: 'Do you know when did the noon departure leave?', word: 'fix', answers: ['Do you know when the noon departure left?'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each polite indirect question',
    verbFormHint: 'Use statement word order (subject before verb, drop do/does/did) and include "if" or "whether" for Yes/No questions.',
    verbForm: [
      { before: 'Excuse me, could you tell me where', hint: 'the entrance / be', after: '?', answers: ['the entrance is'], rule: 'A' },
      { before: 'Do you know what time', hint: 'the exhibit / close', after: '?', answers: ['the exhibit closes'], rule: 'A' },
      { before: 'Could you let me know', hint: 'if · assistance / be', after: 'available at this desk?', answers: ['if assistance is', 'whether assistance is'], rule: 'B' },
      { before: 'Do you know which platform', hint: 'the train / leave', after: 'from?', answers: ['the train leaves'], rule: 'A' },
      { before: 'Do you know', hint: 'if · lockers / be', after: 'open near the turnstile?', answers: ['if lockers are', 'whether lockers are'], rule: 'B' },
      { before: 'Could you tell me when', hint: 'the earlier bus / leave', after: '?', answers: ['the earlier bus left'], rule: 'A' },
    ],
    questionsTitle: 'D · Turn each direct question into a polite indirect question',
    questionsHint: 'Finish the polite opening using statement word order (no do/does/did, and use if/whether for Yes/No questions).',
    questionsWrongHint: 'Remember: after "Could you tell me…" / "Do you know…", put the SUBJECT before the verb and add "if/whether" for Yes/No questions.',
    questions: [
      { before: 'Direct: "Where is the elevator?" → Could you tell me', hint: 'where / elevator', after: '?', answers: ['where the elevator is'], answerLine: 'Could you tell me where the elevator is?' },
      { before: 'Direct: "Is this brochure free?" → Do you know', hint: 'if / brochure', after: '?', answers: ['if this brochure is free', 'whether this brochure is free'], answerLine: 'Do you know if this brochure is free?' },
      { before: 'Direct: "What time does the kiosk open?" → Do you know', hint: 'what time / kiosk', after: '?', answers: ['what time the kiosk opens'], answerLine: 'Do you know what time the kiosk opens?' },
      { before: 'Direct: "Does the express stop here?" → Could you let me know', hint: 'if / express', after: '?', answers: ['if the express stops here', 'whether the express stops here'], answerLine: 'Could you let me know if the express stops here?' },
      { before: 'Direct: "When did Platform 4 change?" → Could you tell me', hint: 'when / Platform 4', after: '?', answers: ['when Platform 4 changed'], answerLine: 'Could you tell me when Platform 4 changed?' },
    ],
    wordBank: ['polite', 'inquire', 'assistance', 'exhibit', 'platform', 'available'],
    vocabGaps: [
      { before: 'Starting with "Could you tell me…" makes any request sound warm and', after: '.', answers: ['polite'] },
      { before: 'Travelers stop by Ines’s desk to', after: 'about maps and tour schedules.', answers: ['inquire'] },
      { before: 'Families can ask whether free audio', after: 'is offered near the entrance.', answers: ['assistance'] },
      { before: 'Everyone wants to know what time the new space', after: 'closes tonight.', answers: ['exhibit'] },
      { before: 'Kwame checks live screens to tell commuters which', after: 'the Boston train uses.', answers: ['platform'] },
      { before: 'Could you let me know whether quiet window seats are still', after: '?', answers: ['available'] },
    ],
    order: [
      { words: ['where', 'Could you tell me', 'is', 'the north entrance'], answer: ['Could you tell me', 'where', 'the north entrance', 'is'], end: '?', rule: 'A' },
      { words: ['if', 'Do you know', 'are available', 'quiet seats'], answer: ['Do you know', 'if', 'quiet seats', 'are available'], end: '?', rule: 'B' },
      { words: ['what time', 'Do you know', 'closes', 'the exhibit'], answer: ['Do you know', 'what time', 'the exhibit', 'closes'], end: '?', rule: 'A' },
      { words: ['whether', 'Could you let me know', 'stops here', 'the express'], answer: ['Could you let me know', 'whether', 'the express', 'stops here'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Asking Politely at a Museum or Train Station',
    topicTitle: 'Asking Politely at a Museum or Train Station',
    goalSummary:
      'Role-play for 3–5 short turns as a polite visitor asking for directions, hours, and schedules at a busy museum or rail station. Use at least 3 Polite Indirect Questions — including BOTH Rule A (Wh- indirect: "Could you tell me where / what time + subject + verb?") AND Rule B (Yes/No indirect: "Do you know if / whether + subject + verb?") — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice sounding warm and polite when asking for help at a busy museum or train station. First question: imagine you just arrived at a large station—could you ask me politely where a platform is or what time the next departure leaves?',
    openingAudio: '/audio/day20/coach_open.mp3',
    prompt: 'Practice polite indirect questions with your AI coach at a museum or train station using Wh- statement word order (Could you tell me where…?) and Yes/No if/whether clauses (Do you know if…?).',
    intent: 'polite_request',
    placeholder: 'Type or speak a polite question, e.g. Excuse me, could you tell me where Platform 4 is and whether quiet seats are available?',
    grammarRequirement: 'Use at least 3 Polite Indirect Questions — including BOTH Rule A (wh- + subject + verb) AND Rule B (if / whether + subject + verb).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Indirect Qs (wh- & if/whether)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'polite indirect question',
    ideas: [
      'Excuse me, could you tell me where the north entrance is and what time the main exhibit closes?',
      'Do you know if free audio assistance is available near the front desk?',
      'Could you let me know whether quiet seats are available for the noon departure?',
      'I wanted to inquire politely—do you know which platform the express train leaves from?',
    ],
    example:
      'Excuse me, I’d like to inquire about my trip today. Could you tell me which platform the Boston departure leaves from? Also, do you know what time the station ticket kiosk closes tonight? Finally, could you let me know if wheelchair assistance is available near the east entrance and whether quiet seats are still open? Thank you so much for the friendly directions!',
  },
};
