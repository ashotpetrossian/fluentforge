/**
 * Day 18 — "If I Had One Extra Day" (American English, B1, about 39 minutes).
 * Week 3, Day 4. 100% original text (~240 running words, B1 Preliminary length),
 * American spelling, international names only (Amina Diallo, Lukas Novak),
 * zero vocabulary or grammar overlap with Days 1–17.
 */
import type { LessonDefinition } from './types';

export const DAY18: LessonDefinition = {
  id: 'day-18',
  day: 18,
  title: 'If I Had One Extra Day',
  cardSubtitle: 'Imaginary scenarios & advice · Second Conditional (If + Past Simple, would + base & If I were you)',
  grammarTopic: 'Second Conditional: If + Past Simple, would / wouldn’t + base verb & If I were you',
  vocabLead: 'Everyday B1 words for imagining new opportunities, exploring remote places, investing wisely, and giving thoughtful advice. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'imagine', meaning: 'to picture a scene or creative possibility in your mind', example: 'During quiet clinic breaks, Amina and her coworkers imagine having one extra day.', audio: '/audio/day18/v0.mp3' },
    { word: 'opportunity', meaning: 'a lucky chance to try something meaningful or helpful', example: 'If Lukas had a slow autumn, he would take the opportunity to teach free guitar lessons.', audio: '/audio/day18/v1.mp3' },
    { word: 'freedom', meaning: 'the open space or right to choose what you do without limits', example: 'If I had an eighth day with total freedom, I wouldn’t spend it doing chores.', audio: '/audio/day18/v2.mp3' },
    { word: 'explore', meaning: 'to travel around or look closely at an unfamiliar place', example: 'Amina would rent a cozy mountain cabin and explore quiet forest paths.', audio: '/audio/day18/v3.mp3' },
    { word: 'hesitate', meaning: 'to pause briefly before acting because you feel unsure', example: 'If I were you, I wouldn’t hesitate to protect one restful afternoon each week.', audio: '/audio/day18/v4.mp3' },
    { word: 'invest', meaning: 'to put money, time, or care into something that grows in value', example: 'If she won a big prize, she would invest half of it in a local scholarship.', audio: '/audio/day18/v5.mp3' },
    { word: 'donate', meaning: 'to give money, goods, or time freely to help others', example: 'She would also donate plenty to a children’s health charity in Atlanta.', audio: '/audio/day18/v6.mp3' },
    { word: 'charity', meaning: 'an organization that raises support to help people or causes in need', example: 'Supporting a neighborhood charity makes a community feel kinder.', audio: '/audio/day18/v7.mp3' },
    { word: 'remote', meaning: 'far away from busy cities, or located in a quiet isolated place', example: 'If Lukas owned a wooden house on a remote island, he would write songs every morning.', audio: '/audio/day18/v8.mp3' },
    { word: 'realistic', meaning: 'practical and close to what could genuinely happen in real life', example: 'Winning a giant prize isn’t very realistic, yet dreaming reveals what matters most.', audio: '/audio/day18/v9.mp3' },
  ],

  match: ['imagine', 'opportunity', 'explore', 'hesitate', 'donate', 'remote'],
  matchMeaningOrder: ['hesitate', 'remote', 'imagine', 'donate', 'opportunity', 'explore'],

  text: [
    {
      heading: null,
      text: 'Imagining "what if" situations helps us discover what we truly value. Unlike real weekend plans, Second Conditional sentences let us explore dream ideas—and offer warm advice with "If I were you."',
      audio: '/audio/day18/intro.mp3',
    },
    {
      heading: 'Amina Diallo, 32, pediatric nurse, Atlanta',
      text: '\u201CSometimes during quiet breaks at the clinic, my coworkers and I imagine what we would do if we had one extra day every week. If I had an eighth day with total freedom, I wouldn\u2019t spend it catching up on chores. Instead, I would rent a quiet cabin near a mountain lake and explore winding forest paths with no phone signal. If I suddenly won a huge prize, I would invest half of it in a local music scholarship and donate plenty to a children\u2019s health charity in Atlanta. Of course, winning a giant prize isn\u2019t very realistic! Still, if a friend asked me how to protect their energy right now, I\u2019d say: if I were you, I wouldn\u2019t hesitate to guard one restful afternoon every single week.\u201D',
      audio: '/audio/day18/amina.mp3',
    },
    {
      heading: 'Lukas Novak, 27, acoustic guitarist, Nashville',
      text: '\u201CAs a touring guitarist in Nashville, I often dream about slow seasons. If I owned a tiny wooden house on a remote northern island, I would wake up to ocean wind and write two new songs every morning. If I didn\u2019t have to drive between shows all autumn, I\u2019d also take the opportunity to teach free guitar lessons for teenagers at our community center. Would I stop performing on stage completely? No way\u2014if music were only a private hobby, I\u2019d miss the energy of live listeners! If I were you and had a creative dream waiting on the shelf, I would carve out twenty quiet minutes tonight rather than waiting for the perfect year.\u201D',
      audio: '/audio/day18/lukas.mp3',
    },
  ],

  helpfulWords: [
    { word: 'cabin', meaning: 'a small, cozy wooden house in the woods or mountains' },
    { word: 'scholarship', meaning: 'money awarded to help a student pay for classes, music, or college' },
    { word: 'island', meaning: 'an area of land completely surrounded by water' },
    { word: 'guitar', meaning: 'a wooden stringed instrument played with fingers or a pick' },
  ],

  trueFalse: [
    { statement: 'If Amina had an eighth day every week, she would spend it catching up on household chores.', answer: false, why: '\u201CIf I had an eighth day with total freedom, I wouldn\u2019t spend it catching up on chores. Instead, I would rent a quiet cabin near a mountain lake...\u201D' },
    { statement: 'If Amina won a huge prize, she would invest half in a scholarship and donate to a children’s charity.', answer: true, why: '\u201CIf I suddenly won a huge prize, I would invest half of it in a local music scholarship and donate plenty to a children\u2019s health charity in Atlanta.\u201D' },
    { statement: 'Lukas dreams about owning a small wooden house on a remote northern island.', answer: true, why: '\u201CIf I owned a tiny wooden house on a remote northern island, I would wake up to ocean wind and write two new songs every morning.\u201D' },
    { statement: 'Lukas says he would happily stop performing live on stage forever.', answer: false, why: '\u201CWould I stop performing on stage completely? No way\u2014if music were only a private hobby, I\u2019d miss the energy of live listeners!\u201D' },
    { statement: 'Lukas advises carving out twenty quiet minutes tonight instead of waiting for a perfect year.', answer: true, why: '\u201CIf I were you and had a creative dream waiting on the shelf, I would carve out twenty quiet minutes tonight rather than waiting for the perfect year.\u201D' },
  ],

  choice: [
    {
      question: 'What advice does Amina give a friend who wants to protect their energy?',
      options: [
        'Quit nursing immediately and buy a mountain lake.',
        'If I were you, I wouldn’t hesitate to guard one restful afternoon every week.',
        'Only relax if you win a giant prize first.',
      ],
      answer: 1,
      why: '\u201C...if I were you, I wouldn\u2019t hesitate to guard one restful afternoon every single week.\u201D',
    },
    {
      question: 'What would Lukas do if he didn’t have to drive between shows all autumn?',
      options: [
        'He would take the opportunity to teach free guitar lessons for teenagers.',
        'He would sell his acoustic guitar and move to Atlanta.',
        'He would stop writing new songs in the morning.',
      ],
      answer: 0,
      why: '\u201CIf I didn\u2019t have to drive between shows all autumn, I\u2019d also take the opportunity to teach free guitar lessons for teenagers at our community center.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Second Conditional (If + Past Simple, would + base & If I were you)',
    subtitle: 'Use the Second Conditional to talk about imaginary or unlikely situations now or in the future—and use "If I were you, I would…" to share warm, natural advice.',
    visual: {
      kind: 'second_conditional',
      firstExample: 'If I have time tonight, I’ll practice. (Real plan · Day 9)',
      secondExample: 'If I had one extra day, I’d explore the woods. (Imaginary · Day 18)',
      wereExample: 'If I were you, I wouldn’t hesitate to rest each week.',
      watchOut: [
        { bad: 'If I would have more freedom', good: 'If I had more freedom' },
        { bad: 'If I won, I will donate half', good: 'If I won, I would donate half' },
        { bad: 'I would to explore an island', good: 'I would explore an island' },
        { bad: 'If I am you, I’d start tonight', good: 'If I were you, I’d start tonight' },
      ],
    },
    rules: {
      A: {
        title: 'Imaginary / Unlikely Situations — If + Past Simple, would / wouldn’t + base',
        formula: 'If + Past Simple, subject + would / wouldn’t (’d) + base verb  (NEVER "would" after "If"!)',
        examples: [
          'If I had an eighth day with total freedom, I wouldn’t spend it on chores.',
          'If I suddenly won a huge prize, I would donate plenty to a children’s charity.',
          'If I didn’t have to drive all autumn, I’d teach free guitar lessons for teenagers.',
        ],
        wrongHint: 'Rule A: put Past Simple in the if-clause (never "would"!) and "would / wouldn’t + base verb" in the result clause.',
        noticeWrongHint: 'Look again: "If + Past Simple, would / wouldn’t + base verb" describes an imaginary or unlikely dream scenario (Rule A).',
      },
      B: {
        title: 'Using "were" in Unreal Clauses & Warm Advice ("If I were you…")',
        formula: 'If I / he / she / it + were …, subject + would / wouldn’t + base verb',
        examples: [
          'If I were you, I wouldn’t hesitate to guard one restful afternoon every week.',
          'If music were only a private hobby, I’d miss the energy of live listeners!',
          'If the mountain cabin were closer, we’d explore the trails every Sunday.',
        ],
        wrongHint: 'Rule B: use "If I were you, I’d / I wouldn’t…" for advice, and "were" for unreal be-clauses ("if music were…").',
        noticeWrongHint: 'Look again: "If I were you" or "if [noun] were" uses unreal "were" for advice or hypothetical states (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Past tense form ≠ past time!',
        body: 'In "If I owned a house on an island, I would write songs", "owned" talks about an IMAGINARY present or future—NOT last year!',
      },
      {
        lead: 'First Conditional (Day 9) vs. Second Conditional (Day 18):',
        body: 'Real possibility: "If I get Friday off, I’ll drive to the lake." Unlikely dream: "If I had an eighth day every week, I’d rent a cabin." Keep "will" with Present and "would" with Past!',
      },
    ],
    highlightButton: 'Highlight Second Conditional clauses in the text',
    highlightRegex:
      /\b(what we would do if we had one extra day|If I had an eighth day|I wouldn[’']t spend|I would rent|If I suddenly won|I would invest|if a friend asked|I[’']d say|if I were you, I wouldn[’']t hesitate|If I owned|I would wake up|If I didn[’']t have to drive|I[’']d also take|Would I stop|if music were only a private hobby, I[’']d miss|If I were you and had a creative dream|I would carve out)\b/g,
    noticePrompt: 'Does each sentence highlight Rule A (general Second Conditional: If + Past Simple, would + verb) or Rule B (unreal "were" / advice with "If I were you")?',
    notice: [
      { sentence: 'If Amina won a huge prize, she would invest half in a scholarship.', rule: 'A' },
      { sentence: 'If I were you, I wouldn’t hesitate to guard one restful afternoon.', rule: 'B' },
      { sentence: 'If Lukas owned a house on a remote island, he would write songs every morning.', rule: 'A' },
      { sentence: 'If music were only a private hobby, Lukas would miss live audiences.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['If I would have an extra day, I would explore the woods.', 'If I had an extra day, I would explore the woods.'], answer: 1, rule: 'A' },
      { options: ['If I were you, I wouldn’t hesitate to start tonight.', 'If I am you, I wouldn’t hesitate to start tonight.'], answer: 0, rule: 'B' },
      { options: ['If Amina won a big prize, she will donate to a charity.', 'If Amina won a big prize, she would donate to a charity.'], answer: 1, rule: 'A' },
      { options: ['If Lukas owned a cabin on an island, he would write two songs daily.', 'If Lukas owned a cabin on an island, he would to write two songs daily.'], answer: 0, rule: 'A' },
      { options: ['If music were only a private hobby, he would miss live listeners.', 'If music would be only a private hobby, he would miss live listeners.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the Second Conditional mistake in each sentence',
    rewriteHint: 'Never put "would" inside the if-clause, match Past Simple with "would + bare verb", and use "If I were you" for advice. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'If I would have total freedom, I would explore a remote island.', word: 'fix', answers: ['If I had total freedom, I would explore a remote island.'], rule: 'A' },
      { sentence: 'If Amina won a huge prize, she will invest in a scholarship.', word: 'fix', answers: ['If Amina won a huge prize, she would invest in a scholarship.'], rule: 'A' },
      { sentence: 'If I am you, I wouldn’t hesitate to take that opportunity.', word: 'fix', answers: ["If I were you, I wouldn't hesitate to take that opportunity.", 'If I were you, I would not hesitate to take that opportunity.'], rule: 'B' },
      { sentence: 'Lukas would to teach free guitar lessons if he had a slow autumn.', word: 'fix', answers: ['Lukas would teach free guitar lessons if he had a slow autumn.'], rule: 'A' },
      { sentence: 'If the mountain cabin would be closer, we would visit every Sunday.', word: 'fix', answers: ['If the mountain cabin were closer, we would visit every Sunday.', 'If the mountain cabin was closer, we would visit every Sunday.'], rule: 'B' },
      { sentence: 'If I didn’t have chores, I will rent a quiet wooden cabin.', word: 'fix', answers: ["If I didn't have chores, I would rent a quiet wooden cabin.", 'If I did not have chores, I would rent a quiet wooden cabin.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Complete each Second Conditional sentence',
    verbFormHint: 'Use Past Simple (or "were") in the if-clause, and "would / wouldn’t + base verb" in the result clause.',
    verbForm: [
      { before: 'If I', hint: 'have', after: 'an eighth day each week, I would explore quiet forest paths.', answers: ['had'], rule: 'A' },
      { before: 'If Amina won a giant prize, she', hint: 'donate', after: 'plenty to a children’s health charity.', answers: ['would donate', "'d donate"], rule: 'A' },
      { before: 'If I', hint: 'be · advice', after: 'you, I wouldn’t hesitate to guard one restful afternoon.', answers: ['were'], rule: 'B' },
      { before: 'If Lukas', hint: 'own', after: 'a tiny house on a remote island, he would write songs daily.', answers: ['owned'], rule: 'A' },
      { before: 'If we had total freedom tomorrow, we', hint: 'not / spend', after: 'the whole day catching up on chores.', answers: ["wouldn't spend", 'would not spend'], rule: 'A' },
      { before: 'If music', hint: 'be · unreal', after: 'only a private hobby, Lukas would miss performing live.', answers: ['were'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the imaginary "what if" questions',
    questionsHint: 'Use "would + subject + base verb" in the main question and Past Simple (or "were") after "if".',
    questionsWrongHint: 'Remember: "What would you + base verb" for the question, and Past Simple (or "were") inside the if-clause.',
    questions: [
      { before: 'What', hint: 'would you / do', after: 'if you had one extra day every week?', answers: ['would you do'], answerLine: 'I would rent a quiet cabin and explore the woods.' },
      { before: 'Where', hint: 'would you / travel', after: 'if you won two free flights anywhere?', answers: ['would you travel'], answerLine: 'I would visit a remote northern island.' },
      { before: 'Which charity', hint: 'would Amina / support', after: 'if she suddenly won a huge prize?', answers: ['would Amina support'], answerLine: 'She would donate to a children’s health charity in Atlanta.' },
      { before: 'If you', hint: 'be · advice', after: 'me, would you take that creative opportunity?', answers: ['were'], answerLine: 'If I were you, I wouldn’t hesitate for a second!' },
      { before: '', hint: 'Would Lukas / stop', after: 'performing on stage if he owned an island house?', answers: ['Would Lukas stop'], answerLine: 'No, he would still miss live listeners!' },
    ],
    wordBank: ['imagine', 'opportunity', 'explore', 'hesitate', 'donate', 'remote'],
    vocabGaps: [
      { before: 'During clinic breaks, Amina likes to', after: 'having one extra day every week.', answers: ['imagine'] },
      { before: 'Teaching teenagers guitar for free is a rewarding', after: 'to give back.', answers: ['opportunity'] },
      { before: 'On a free weekend, she loves to', after: 'winding mountain trails with no phone signal.', answers: ['explore'] },
      { before: 'If I were you, I wouldn’t', after: 'to protect one peaceful afternoon each week.', answers: ['hesitate'] },
      { before: 'If I won a prize, I would', after: 'part of it to a neighborhood charity.', answers: ['donate'] },
      { before: 'Lukas dreams of writing songs inside a wooden house on a', after: 'island.', answers: ['remote'] },
    ],
    order: [
      { words: ['would explore', 'If I had', 'an extra day,', 'I', 'the mountains'], answer: ['If I had', 'an extra day,', 'I', 'would explore', 'the mountains'], end: '.', rule: 'A' },
      { words: ['wouldn’t hesitate', 'If I were you,', 'I', 'to rest'], answer: ['If I were you,', 'I', 'wouldn’t hesitate', 'to rest'], end: '.', rule: 'B' },
      { words: ['would donate', 'If she won', 'a prize,', 'she', 'to charity'], answer: ['If she won', 'a prize,', 'she', 'would donate', 'to charity'], end: '.', rule: 'A' },
      { words: ['would you do', 'What', 'if you had', 'total freedom'], answer: ['What', 'would you do', 'if you had', 'total freedom'], end: '?', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: If You Had One Extra Day Every Week',
    topicTitle: 'If You Had One Extra Day Every Week',
    goalSummary:
      'Chat for 3–5 short turns about what you would do if you had an extra day of freedom each week, what dream opportunity you would explore, and what advice you would give a busy friend ("If I were you…"). Use at least 3 Second Conditional forms — including BOTH Rule A (If + Past Simple, would/wouldn’t + verb) AND Rule B (If I were you / unreal were) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s imagine a fun "what if" scenario. First question: if you had one extra day every week with total freedom, what would you do—and what wouldn’t you spend it on?',
    openingAudio: '/audio/day18/coach_open.mp3',
    prompt: 'Chat with your AI coach about imaginary scenarios and advice using Second Conditional (If + Past Simple, would + base) and If I were you.',
    intent: 'hypothetical',
    placeholder: 'Type or speak a full sentence, e.g. If I had one extra day of freedom, I would explore a remote cabin and wouldn’t touch my phone…',
    grammarRequirement: 'Use at least 3 Second Conditional forms — including BOTH Rule A (If + Past Simple, would/wouldn’t + base) AND Rule B (If I were you / unreal were).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: '2nd Cond. (would & If I were)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'Second Conditional form',
    ideas: [
      'If I had one extra day with total freedom, I wouldn’t do chores—I would explore a remote mountain trail.',
      'If I won a big prize, I would invest in a student scholarship and donate part of it to a local charity.',
      'If I were you, I wouldn’t hesitate to protect twenty calm minutes every evening for a creative opportunity.',
      'I imagine I would learn acoustic guitar if I owned a quiet cabin on an island, even if it isn’t realistic yet.',
    ],
    example:
      'If I had an extra day every week with total freedom, I wouldn’t spend it answering work emails. Instead, I would explore a remote coastal town or rent a quiet wooden cabin with friends. If I suddenly won a large prize, I would invest in education opportunities and donate to a neighborhood charity. Even though that dream isn’t very realistic, if I were you, I wouldn’t hesitate to protect one peaceful afternoon every week right now.',
  },
};
