/**
 * Day 15 — "Always vs. Right Now" (American English, B1, about 39 minutes).
 * Week 3, Day 1. 100% original text (~240 running words, B1 Preliminary length),
 * American spelling ("travelers", "oversee"), international names only (Sora Takahashi,
 * Gabriel Costa), zero vocabulary or grammar overlap with Days 1–14.
 */
import type { LessonDefinition } from './types';

export const DAY15: LessonDefinition = {
  id: 'day-15',
  day: 15,
  title: 'Always vs. Right Now',
  cardSubtitle: 'Normal habits & temporary changes · Present Simple vs. Present Continuous & State Verbs',
  grammarTopic: 'Present Simple vs. Present Continuous: Action Verbs & Temporary Situations vs. State Verbs',
  vocabLead: 'Everyday B1 words for work projects, temporary shifts, preferences, and adapting when a normal week changes. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'temporary', meaning: 'lasting only for a short period of time, not forever', example: 'Because of the office renovation, Sora is working from a temporary shared space.', audio: '/audio/day15/v0.mp3' },
    { word: 'permanent', meaning: 'continuing for a long time or meant to stay the same', example: 'Gabriel holds a permanent role overseeing guest services at a historic hotel.', audio: '/audio/day15/v1.mp3' },
    { word: 'project', meaning: 'a planned piece of work with a clear goal and timeline', example: 'A film crew is staying on the third floor for a short documentary project.', audio: '/audio/day15/v2.mp3' },
    { word: 'prefer', meaning: 'to like one option or routine better than another', example: 'Sora prefers quiet mornings with her laptop before any meetings begin.', audio: '/audio/day15/v3.mp3' },
    { word: 'understand', meaning: 'to know the meaning, reason, or feelings behind something', example: 'I understand why some teammates feel tired during a loud renovation.', audio: '/audio/day15/v4.mp3' },
    { word: 'believe', meaning: 'to feel sure that an idea, value, or statement is true', example: 'Even during busy weeks, I believe clear communication keeps everyone calm.', audio: '/audio/day15/v5.mp3' },
    { word: 'deadline', meaning: 'the final date or time by which a task must be finished', example: 'This week our testing group is racing toward a big software deadline.', audio: '/audio/day15/v6.mp3' },
    { word: 'adapt', meaning: 'to adjust smoothly to a new place, role, or change', example: 'Gabriel is learning a few Portuguese phrases so he can adapt even better.', audio: '/audio/day15/v7.mp3' },
    { word: 'manage', meaning: 'to guide, organize, or be in charge of a team or task', example: 'Normally, Sora manages a small testing team from her San Diego office.', audio: '/audio/day15/v8.mp3' },
    { word: 'currently', meaning: 'right now, during this present period of time', example: 'Currently, our main office floor is going through a full renovation.', audio: '/audio/day15/v9.mp3' },
  ],

  match: ['temporary', 'permanent', 'prefer', 'deadline', 'adapt', 'currently'],
  matchMeaningOrder: ['deadline', 'temporary', 'currently', 'permanent', 'adapt', 'prefer'],

  text: [
    {
      heading: null,
      text: 'Most of us follow steady daily habits, yet temporary changes at work or home often shake up a normal week. We asked two people what they normally do—and what is happening for them right now.',
      audio: '/audio/day15/intro.mp3',
    },
    {
      heading: 'Sora Takahashi, 31, software engineer, San Diego',
      text: '\u201CNormally, I manage a small testing team from our sunny San Diego office, and I prefer quiet mornings with my laptop before any meetings begin. Currently, though, our main floor is going through a full renovation, so I\u2019m working from a temporary shared space two blocks away. This week we\u2019re racing toward a big software deadline, and my whole group is testing a new map feature around the clock. Even when work feels busy, I believe clear communication keeps everyone calm. I understand why some teammates feel tired right now, because adapting to a noisy new room takes real patience. Right now I\u2019m having a quick cup of tea before our afternoon briefing.\u201D',
      audio: '/audio/day15/sora.mp3',
    },
    {
      heading: 'Gabriel Costa, 28, hotel manager, Savannah',
      text: '\u201CI hold a permanent role at a historic hotel in Savannah, where I normally oversee guest services and morning briefings. However, our head clerk is visiting family in Brazil this month, so I\u2019m covering the front reception desk myself while she is away. Guests often ask me if I know the quietest walking streets\u2014and I know every single historic square by heart! This week a film crew is staying on our third floor for a short documentary project, so the whole building feels unusually busy. I prefer working directly with travelers anyway, and I want every guest to leave with warm memories. I\u2019m currently learning a few Portuguese phrases so I can adapt even better when our clerk returns.\u201D',
      audio: '/audio/day15/gabriel.mp3',
    },
  ],

  helpfulWords: [
    { word: 'laptop', meaning: 'a portable computer you can easily carry between places' },
    { word: 'renovation', meaning: 'building work done to update, paint, or refresh a space' },
    { word: 'briefing', meaning: 'a short team meeting to share key plans before work begins' },
    { word: 'reception', meaning: 'the front welcome desk where guests check in at a hotel or office' },
  ],

  trueFalse: [
    { statement: 'Normally, Sora manages a small testing team from her San Diego office.', answer: true, why: '\u201CNormally, I manage a small testing team from our sunny San Diego office...\u201D' },
    { statement: 'Sora has permanently moved her team to a shared space two blocks away.', answer: false, why: '\u201CCurrently, though, our main floor is going through a full renovation, so I\u2019m working from a temporary shared space two blocks away.\u201D' },
    { statement: 'Sora is having a quick cup of tea right before her afternoon briefing.', answer: true, why: '\u201CRight now I\u2019m having a quick cup of tea before our afternoon briefing.\u201D' },
    { statement: 'Gabriel is covering the reception desk permanently because the head clerk quit.', answer: false, why: '\u201CHowever, our head clerk is visiting family in Brazil this month, so I\u2019m covering the front reception desk myself while she is away.\u201D' },
    { statement: 'A film crew is staying on the hotel’s third floor this week for a short documentary project.', answer: true, why: '\u201CThis week a film crew is staying on our third floor for a short documentary project...\u201D' },
  ],

  choice: [
    {
      question: 'Why does Sora say some teammates feel tired this week?',
      options: [
        'Because they have to fly to Brazil every Monday morning.',
        'Because they are racing toward a deadline while adapting to a noisy temporary shared space.',
        'Because the hotel reception desk is closed during the renovation.',
      ],
      answer: 1,
      why: '\u201CThis week we\u2019re racing toward a big software deadline... I understand why some teammates feel tired right now, because adapting to a noisy new room takes real patience.\u201D',
    },
    {
      question: 'Why is Gabriel currently learning a few Portuguese phrases?',
      options: [
        'So he can move permanently to San Diego next summer.',
        'Because the film crew refused to speak English in Savannah.',
        'So he can adapt even better when his colleague returns from Brazil.',
      ],
      answer: 2,
      why: '\u201CI\u2019m currently learning a few Portuguese phrases so I can adapt even better when our clerk returns.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Present Simple vs. Present Continuous & State Verbs',
    subtitle: 'Use Present Continuous (am / is / are + -ing) for actions happening right now or temporary situations—but keep State Verbs (know, believe, prefer, understand, want) in Present Simple!',
    visual: {
      kind: 'state_action',
      routineExample: 'Normally, I manage a small testing team.',
      tempExample: 'This month, I’m covering the reception desk.',
      stateVerbs: ['know', 'believe', 'understand', 'prefer', 'want', 'need', 'own', 'seem'],
      stateExample: 'I understand why everyone feels tired right now.',
      dualPairs: [
        { state: 'We have a small office. (own)', action: 'I’m having a quick cup of tea. (drinking)' },
        { state: 'I think she is right. (opinion)', action: 'I’m thinking about a new role. (considering)' },
      ],
      watchOut: [
        { bad: 'I’m understanding the rule now', good: 'I understand the rule now' },
        { bad: 'She is preferring quiet rooms', good: 'She prefers quiet rooms' },
        { bad: 'He is knowing every street', good: 'He knows every street' },
        { bad: 'This week I cover reception', good: 'This week I’m covering reception' },
      ],
    },
    rules: {
      A: {
        title: 'Action Verbs — Permanent Routines (Simple) vs. Temporary / Right Now (Continuous)',
        formula: 'Routine/fact: base verb (+ -s)  |  Right now / this week / temporary: am / is / are + verb-ing',
        examples: [
          'Normally, I manage a small testing team. (permanent routine → Present Simple)',
          'This week, my group is testing a new map feature. (temporary right now → Present Continuous)',
          'Our head clerk is visiting family in Brazil this month, so I’m covering reception.',
        ],
        wrongHint: 'Rule A: use Present Simple for permanent habits ("normally / always") and Present Continuous (am/is/are + -ing) for right now or temporary changes ("currently / this week").',
        noticeWrongHint: 'Look again: action verbs switch between Present Simple (routine) and Present Continuous (temporary/now) (Rule A).',
      },
      B: {
        title: 'State Verbs — Keep in Present Simple (NO -ing even right now!)',
        formula: 'know · believe · understand · prefer · want · need · own · remember → ALWAYS Present Simple',
        examples: [
          'I understand why some teammates feel tired right now. (NEVER "I’m understanding"!)',
          'I believe clear communication keeps everyone calm. (NEVER "I’m believing"!)',
          'Dual verbs: "I have a laptop" (possession = Simple) vs. "I’m having tea right now" (activity = -ing).',
        ],
        wrongHint: 'Rule B: state verbs (know, believe, understand, prefer, want, need, own) stay in Present Simple—never add "-ing" to them.',
        noticeWrongHint: 'Look again: state verbs like know, prefer, believe, and understand stay in Present Simple even for right now (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Temporary ≠ permanent:',
        body: 'Even if you are NOT doing the task at this exact second, use Present Continuous for temporary stretches ("This month I’m working from a shared space", "She’s staying with her aunt for two weeks").',
      },
      {
        lead: 'Watch the two "double-duty" verbs (have & think):',
        body: 'Possession & opinions are states ("I have a permanent role", "I think Savannah is lovely"). Activities are actions ("I’m having tea", "We’re thinking about hiring another clerk").',
      },
    ],
    highlightButton: 'Highlight Present Simple, Continuous & State Verbs in the text',
    highlightRegex:
      /\b(Normally, I manage|prefer|is going through|I[’']m working|we[’']re racing|is testing|believe|understand|I[’']m having|hold a permanent role|normally oversee|is visiting|I[’']m covering|know every single|is staying|want every guest|I[’']m currently learning)\b/g,
    noticePrompt: 'Does each sentence illustrate Rule A (Action verb: temporary / happening right now with -ing) or Rule B (State verb kept in Present Simple)?',
    notice: [
      { sentence: 'Currently, our main office floor is going through a full renovation.', rule: 'A' },
      { sentence: 'I understand why some teammates feel tired right now.', rule: 'B' },
      { sentence: 'I know every single historic square in Savannah by heart.', rule: 'B' },
      { sentence: 'This week a film crew is staying on our third floor for a project.', rule: 'A' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['I’m understanding why the team feels tired right now.', 'I understand why the team feels tired right now.'], answer: 1, rule: 'B' },
      { options: ['This month, Gabriel is covering the front reception desk.', 'This month, Gabriel covers the front reception desk permanently right now.'], answer: 0, rule: 'A' },
      { options: ['Sora is preferring quiet mornings before meetings begin.', 'Sora prefers quiet mornings before meetings begin.'], answer: 1, rule: 'B' },
      { options: ['Right now I’m having a quick cup of tea before the briefing.', 'Right now I have a quick cup of tea before the briefing.'], answer: 0, rule: 'A' },
      { options: ['He is knowing every historic street in downtown Savannah.', 'He knows every historic street in downtown Savannah.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Present Simple, Present Continuous, or State Verb mistake',
    rewriteHint: 'Remove "-ing" from state verbs (understand, prefer, believe, know, want) and use am/is/are + -ing for temporary actions happening now. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I am understanding the new map project much better now.', word: 'fix', answers: ['I understand the new map project much better now.'], rule: 'B' },
      { sentence: 'Sora is preferring quiet mornings with her laptop.', word: 'fix', answers: ['Sora prefers quiet mornings with her laptop.'], rule: 'B' },
      { sentence: 'Right now, our team tests a new feature for Friday’s deadline.', word: 'fix', answers: ["Right now, our team is testing a new feature for Friday's deadline.", "Right now, our team's testing a new feature for Friday's deadline."], rule: 'A' },
      { sentence: 'Gabriel is knowing every quiet square in Savannah by heart.', word: 'fix', answers: ['Gabriel knows every quiet square in Savannah by heart.'], rule: 'B' },
      { sentence: 'We are believing clear communication keeps everyone calm.', word: 'fix', answers: ['We believe clear communication keeps everyone calm.'], rule: 'B' },
      { sentence: 'This month, our head clerk visits her family in Brazil.', word: 'fix', answers: ['This month, our head clerk is visiting her family in Brazil.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each sentence with Present Simple or Present Continuous',
    verbFormHint: 'Use Present Continuous (am/is/are + -ing) for temporary/right-now actions, and Present Simple for permanent habits or state verbs.',
    verbForm: [
      { before: 'Normally, Sora', hint: 'manage', after: 'a small testing team in San Diego.', answers: ['manages'], rule: 'A' },
      { before: 'Currently, our main office floor', hint: 'go through', after: 'a full renovation.', answers: ['is going through', "'s going through"], rule: 'A' },
      { before: 'Even when work gets busy, I', hint: 'believe', after: 'clear communication keeps people calm.', answers: ['believe'], rule: 'B' },
      { before: 'This week, a film crew', hint: 'stay', after: 'on the hotel’s third floor.', answers: ['is staying', "'s staying"], rule: 'A' },
      { before: 'Gabriel', hint: 'want', after: 'every traveler to leave Savannah with warm memories.', answers: ['wants'], rule: 'B' },
      { before: 'Right now, I', hint: 'have — drinking', after: 'a quick cup of tea before our briefing.', answers: ['am having', "'m having"], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the questions comparing normal habits and current situations',
    questionsHint: 'Use "Do / Does" for permanent habits and state verbs, and "Am / Is / Are … -ing" for temporary actions happening right now.',
    questionsWrongHint: 'Remember: Do/Does + base verb for habits & state verbs (prefer, understand, know); Is/Are + subject + -ing for temporary actions.',
    questions: [
      { before: 'Where', hint: 'is Sora / work', after: 'during the office renovation this month?', answers: ['is Sora working'], answerLine: 'She is working from a temporary shared space two blocks away.' },
      { before: '', hint: 'Do you / prefer', after: 'quiet mornings or busy team afternoons?', answers: ['Do you prefer'], answerLine: 'I prefer quiet mornings with my laptop.' },
      { before: 'What', hint: 'is Gabriel / learn', after: 'currently to welcome more guests?', answers: ['is Gabriel learning'], answerLine: 'He is currently learning a few Portuguese phrases.' },
      { before: '', hint: 'Does he / know', after: 'the quietest walking streets in Savannah?', answers: ['Does he know'], answerLine: 'Yes, he knows every single historic square by heart.' },
      { before: 'Why', hint: 'are they / race', after: 'toward a deadline this week?', answers: ['are they racing'], answerLine: 'They are finishing a new map feature before Friday.' },
    ],
    wordBank: ['temporary', 'permanent', 'prefer', 'deadline', 'adapt', 'currently'],
    vocabGaps: [
      { before: 'Sora’s shared desk two blocks away is only', after: 'until the renovation ends.', answers: ['temporary'] },
      { before: 'Gabriel enjoys his', after: 'role managing guest services at the Savannah hotel.', answers: ['permanent'] },
      { before: 'Before team briefings start, I', after: 'a quiet hour to review my notes.', answers: ['prefer'] },
      { before: 'The software engineers are working together closely to beat Friday’s', after: '.', answers: ['deadline'] },
      { before: 'Learning a few useful phrases helps new staff', after: 'to a different role.', answers: ['adapt'] },
      { before: 'The hotel’s third floor is', after: 'full because a documentary crew is filming nearby.', answers: ['currently'] },
    ],
    order: [
      { words: ['is going through', 'Our main floor', 'currently', 'a full renovation'], answer: ['Our main floor', 'is going through', 'a full renovation', 'currently'], end: '.', rule: 'A' },
      { words: ['understand', 'I', 'why everyone', 'feels tired', 'right now'], answer: ['I', 'understand', 'why everyone', 'feels tired', 'right now'], end: '.', rule: 'B' },
      { words: ['covering', 'This month', 'I am', 'the reception desk'], answer: ['This month', 'I am', 'covering', 'the reception desk'], end: '.', rule: 'A' },
      { words: ['prefer', 'Do you', 'working', 'in quiet rooms'], answer: ['Do you', 'prefer', 'working', 'in quiet rooms'], end: '?', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your Normal Routine vs. What Is Happening This Week',
    topicTitle: 'Your Normal Routine vs. What Is Happening This Week',
    goalSummary:
      'Chat for 3–5 short turns comparing what you normally do with a temporary project, goal, or change happening right now. Use at least 3 contrasting forms — including BOTH Rule A (Present Continuous action/temporary: am/is/are + -ing) AND Rule B (a State Verb in Present Simple: know, believe, prefer, understand, want, need) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s compare your normal week with what is happening for you right now. First question: what do you normally do on weekdays, and is there any temporary project or goal you are working on this week?',
    openingAudio: '/audio/day15/coach_open.mp3',
    prompt: 'Chat with your AI coach comparing your normal habits with temporary projects happening right now using Present Simple, Present Continuous, and State Verbs.',
    intent: 'present_now',
    placeholder: 'Type or speak a full sentence, e.g. Normally I manage regular reports, but currently I’m working on a temporary project and I prefer quiet mornings…',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (Present Continuous: am/is/are + -ing) AND Rule B (a State Verb in Present Simple like know, prefer, believe, understand, want).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Simple / Continuous & State verbs',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'present-tense / state form',
    ideas: [
      'Normally I manage steady daily tasks, but currently I’m working toward a tight project deadline.',
      'This month I’m taking a temporary English challenge, and I believe steady practice really helps.',
      'I prefer studying in the morning because I understand grammar rules faster when the room is quiet.',
      'Right now I’m adapting to a busier schedule, and I want to keep my energy balanced.',
    ],
    example:
      'Normally I follow a permanent work routine from nine to five, and I prefer quiet mornings with my laptop before briefings start. Currently, though, my team is preparing for a big project deadline, so I’m staying at my desk a little later this week. I understand why everyone feels busy right now, and I believe teamwork helps us adapt quickly. Right now I’m also learning new English phrases every evening because I want to speak more naturally.',
  },
};
