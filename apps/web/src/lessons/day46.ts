/**
 * Day 46 — "By Friday or Until Friday?" (American English, CEFR B1, about 39 minutes).
 * Week 7, Day 4. 100% original text (~252 running words), American spelling,
 * international names only (Tessa Lindholm, Kenji Sato), zero vocabulary
 * overlap with Days 1–45 or Weeks 8–10.
 */
import type { LessonDefinition } from './types';

export const DAY_46: LessonDefinition = {
  id: 'day-46',
  day: 46,
  title: 'By Friday or Until Friday?',
  cardSubtitle: 'Deadlines & calendar planning · Prepositions of Time (at / on / in vs. by / until vs. during / while / for)',
  grammarTopic: 'Prepositions of Time: at / on / in, by vs. until, and during / while / for',
  vocabLead: 'Essential B1 words for managing calendars, meeting agendas, open time slots, due dates, and timely work routines. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'submit', meaning: 'to officially send or hand in a completed form, report, or assignment', example: 'Please submit your signed renewal form by Friday at midday.', audio: '/audio/day46/v0.mp3' },
    { word: 'finalize', meaning: 'to finish the last small details of a plan or document so it is ready', example: 'Kenji hopes to finalize the quarter budget during Monday’s review.', audio: '/audio/day46/v1.mp3' },
    { word: 'renew', meaning: 'to extend a pass, contract, or registration for another period of time', example: 'Patients can renew their clinic cards online until the end of May.', audio: '/audio/day46/v2.mp3' },
    { word: 'agenda', meaning: 'an organized list of topics and time blocks planned for a meeting', example: 'Our coordinator sends the meeting agenda on Wednesday morning.', audio: '/audio/day46/v3.mp3' },
    { word: 'slot', meaning: 'a reserved block of time set aside on a calendar for a visit or meeting', example: 'Tessa booked a morning clinic slot at nine thirty on Thursday.', audio: '/audio/day46/v4.mp3' },
    { word: 'quarter', meaning: 'a three-month period used to organize business or school calendars', example: 'We review every team goal in the final week of each quarter.', audio: '/audio/day46/v5.mp3' },
    { word: 'rearrange', meaning: 'to move a booked visit, call, or meeting to a different date or time', example: 'Call the desk by noon if you need to rearrange your visit.', audio: '/audio/day46/v6.mp3' },
    { word: 'overdue', meaning: 'past the agreed date or time when something should have been finished', example: 'Sending timely reminders prevents library books from becoming overdue.', audio: '/audio/day46/v7.mp3' },
    { word: 'extension', meaning: 'extra time officially granted past an original due date', example: 'The vendor requested a two-day extension while their team checked invoices.', audio: '/audio/day46/v8.mp3' },
    { word: 'allocate', meaning: 'to set aside a specific block of time or money for one clear purpose', example: 'Kenji allocates forty minutes for quiet planning every weekday morning.', audio: '/audio/day46/v9.mp3' },
  ],

  match: ['submit', 'finalize', 'agenda', 'rearrange', 'overdue', 'allocate'],
  matchMeaningOrder: ['overdue', 'allocate', 'submit', 'rearrange', 'finalize', 'agenda'],

  text: [
    {
      heading: null,
      text: 'Small time words carry big meaning in American English. Mixing up "by Friday" and "until Friday", or "during" and "while", can change a real deadline or meeting plan.',
      audio: '/audio/day46/intro.mp3',
    },
    {
      heading: 'Tessa Lindholm, 30, clinic scheduler, Omaha',
      text: '\u201CAt our Omaha family clinic, our phones start ringing at eight o\u2019clock on Monday mornings and stay busy until midday. People often confuse \u2018by Friday\u2019 and \u2018until Friday\u2019 when they renew prescriptions or reserve a morning slot. I explain it clearly: if you need to rearrange a visit, call us by Thursday at noon—that means on or before noon! Our lab stays open until six every weekday, so patients can drop off timely forms anytime in the afternoon. During the winter flu rush, I check messages while our nurses prepare exam rooms. We also send friendly reminder texts on Sundays so families remember Monday visits. Good calendar notes keep nothing overdue.\u201D',
      audio: '/audio/day46/tessa.mp3',
    },
    {
      heading: 'Kenji Sato, 35, project coordinator, Pittsburgh',
      text: '\u201CIn October, every department in my Pittsburgh office plans the fourth quarter carefully. On Tuesdays, we hold a biweekly check-in for thirty minutes, and I email the agenda at nine sharp. Earlier this month, a partner asked for a short extension because their designer was traveling during the first week of the month. While we waited for their draft, I allocated two quiet hours to finalize our budget slides. We agreed they must submit the updated file by Friday at five, and our shared portal remains open until midnight. At the end of each week, nobody has to guess which task comes next. Clear time rules save everyone hours of guesswork.\u201D',
      audio: '/audio/day46/kenji.mp3',
    },
  ],

  helpfulWords: [
    { word: 'midday', meaning: 'twelve o’clock noon, the exact middle of the day' },
    { word: 'weekday', meaning: 'any working day from Monday through Friday, outside the weekend' },
    { word: 'biweekly', meaning: 'happening once every two weeks on a regular calendar cycle' },
    { word: 'timely', meaning: 'done, sent, or completed right on time before a deadline passes' },
  ],

  trueFalse: [
    { statement: 'Tessa’s clinic phones stay busy from eight o’clock until midday on Monday mornings.', answer: true, why: '\u201CAt our Omaha family clinic, our phones start ringing at eight o\u2019clock on Monday mornings and stay busy until midday.\u201D' },
    { statement: 'Patients who need to rearrange a visit must call Tessa’s clinic after Thursday at noon.', answer: false, why: '\u201CI explain it clearly: if you need to rearrange a visit, call us by Thursday at noon—that means on or before noon!\u201D' },
    { statement: 'The clinic lab stays open until six every weekday.', answer: true, why: '\u201COur lab stays open until six every weekday, so patients can drop off timely forms anytime in the afternoon.\u201D' },
    { statement: 'Kenji’s Pittsburgh team holds a biweekly check-in for two hours every Monday.', answer: false, why: '\u201COn Tuesdays, we hold a biweekly check-in for thirty minutes, and I email the agenda at nine sharp.\u201D' },
    { statement: 'Kenji’s partner had to submit the updated file by Friday at five.', answer: true, why: '\u201CWe agreed they must submit the updated file by Friday at five, and our shared portal remains open until midnight.\u201D' },
  ],

  choice: [
    {
      question: 'When does Tessa check clinic messages during the winter flu rush?',
      options: [
        'While the nurses prepare exam rooms.',
        'Only after the lab closes at six.',
        'During her biweekly Tuesday check-in.',
      ],
      answer: 0,
      why: '\u201CDuring the winter flu rush, I check messages while our nurses prepare exam rooms.\u201D',
    },
    {
      question: 'What did Kenji do while waiting for the partner’s draft?',
      options: [
        'He closed the shared portal early.',
        'He allocated two quiet hours to finalize the budget slides.',
        'He rearranged the fourth quarter until January.',
      ],
      answer: 1,
      why: '\u201CWhile we waited for their draft, I allocated two quiet hours to finalize our budget slides.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Prepositions of Time (at / on / in · by / until · during / while / for)',
    subtitle: 'Match clock points, days, and longer periods with "at / on / in", separate deadlines ("by") from ongoing spans ("until") (Rule A), and separate "during + noun", "while + clause", and "for + length" (Rule B)!',
    visual: {
      kind: 'time_prepositions_map',
      groups: [
        { label: 'at / on / in', forms: 'clock · day · month/year', example: 'at 9:00 · on Tuesday · in October', tone: 'blue' },
        { label: 'by vs. until', forms: 'deadline vs. continues up to', example: 'Submit by Friday · Open until 6:00', tone: 'green' },
        { label: 'during / while / for', forms: 'noun · subject+verb · length', example: 'during class · while we wait · for 30 min', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Submit it until Friday noon.', good: 'Submit it by Friday noon.' },
        { bad: 'Wait here by five o’clock.', good: 'Wait here until five o’clock.' },
        { bad: 'We met during I visited.', good: 'We met while I visited.' },
        { bad: 'She spoke for the meeting.', good: 'She spoke during the meeting.' },
      ],
    },
    rules: {
      A: {
        title: 'at / on / in  &  by (Deadline) vs. until (Continues Up To)',
        formula: 'at + clock/noon  ·  on + day/date  ·  in + month/season/year/afternoon   |   by = on or before  ·  until = up to a stop point',
        examples: [
          'Our check-in starts at nine sharp on Tuesdays in October.',
          'Please submit the updated file by Friday at five. (deadline = 5:00 or earlier)',
          'Our clinic lab stays open until six every weekday. (continues up to 6:00, then closes)',
        ],
        wrongHint: 'Rule A: use "at" (clock/noon/midnight), "on" (days/dates), "in" (months/seasons/parts of day), "by" for a deadline ("submit by Friday"), and "until" for a state that continues ("open until six")!',
        noticeWrongHint: 'Look again: clock/day/month ("at/on/in") and deadline vs. duration ("by/until") belong to Rule A.',
      },
      B: {
        title: 'during (+ Noun) vs. while (+ Subject + Verb) vs. for (+ Length)',
        formula: 'during + noun event   ·   while + subject + verb   ·   for + number / length of time',
        examples: [
          'Their designer was traveling during the first week of the month. (noun)',
          'I check messages while our nurses prepare exam rooms. (subject + verb)',
          'We hold a biweekly check-in for thirty minutes. (length of time)',
        ],
        wrongHint: 'Rule B: put a NOUN after "during" ("during the flu rush"), a SUBJECT + VERB after "while" ("while we waited"), and a LENGTH OF TIME after "for" ("for thirty minutes")!',
        noticeWrongHint: 'Look again: contrasting "during + noun", "while + clause", and "for + length" belongs to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Quick test for "by" vs. "until":',
        body: 'Ask yourself: is it ONE action that must finish on or before a cutoff? Use "by" ("submit by noon", "arrive by 5:00"). Does an action or state CONTINUE right up to that point? Use "until" ("stay open until 6:00", "wait until Friday").',
      },
      {
        lead: 'Remember "at night / at noon / at midnight" vs. "in the morning / afternoon":',
        body: 'Say "in the morning", "in the afternoon", and "in the evening", BUT "at noon", "at midday", "at midnight", and "at night". Add a day name and it flips to "on": "on Monday morning"!',
      },
      {
        lead: 'Never put a full verb clause right after "during":',
        body: '"During I waited" is always wrong because "I waited" has a subject and verb. Switch to "while I waited" (clause) OR "during the wait" (noun).',
      },
    ],
    highlightButton: 'Highlight time prepositions in the text',
    highlightRegex:
      /\b(at eight o[’']clock|on Monday mornings|until midday|by Thursday at noon|until six|in the afternoon|During the winter flu rush|while our nurses prepare|In October|On Tuesdays|for thirty minutes|at nine sharp|during the first week|While we waited|by Friday at five|until midnight)\b/g,
    noticePrompt: 'Which rule explains each highlighted time phrase — Rule A (at / on / in / by / until) or Rule B (during / while / for)?',
    notice: [
      { sentence: 'Please submit the updated file by Friday at five.', rule: 'A' },
      { sentence: 'I check clinic messages while our nurses prepare exam rooms.', rule: 'B' },
      { sentence: 'Our lab stays open until six every weekday in winter.', rule: 'A' },
      { sentence: 'We hold a biweekly check-in for thirty minutes during the quarter.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Please submit your renewal form until Thursday at noon.', 'Please submit your renewal form by Thursday at noon.'], answer: 1, rule: 'A' },
      { options: ['Our Omaha clinic stays open until six on weekdays.', 'Our Omaha clinic stays open by six on weekdays.'], answer: 0, rule: 'A' },
      { options: ['Kenji finalized the budget slides while his team checked the numbers.', 'Kenji finalized the budget slides during his team checked the numbers.'], answer: 0, rule: 'B' },
      { options: ['The phones stayed busy during thirty minutes on Monday.', 'The phones stayed busy for thirty minutes on Monday.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the time preposition mistake in each sentence',
    rewriteHint: 'Check "at / on / in", replace wrong "by / until", and fix "during / while / for". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'You must submit the signed contract until Friday at five.', word: 'fix', answers: ['You must submit the signed contract by Friday at five.'], rule: 'A' },
      { sentence: 'The shared upload portal stays open by midnight.', word: 'fix', answers: ['The shared upload portal stays open until midnight.'], rule: 'A' },
      { sentence: 'My morning clinic slot is in Thursday at nine thirty.', word: 'fix', answers: ['My morning clinic slot is on Thursday at nine thirty.'], rule: 'A' },
      { sentence: 'I took neat notes during the coordinator spoke.', word: 'fix', answers: ['I took neat notes while the coordinator spoke.'], rule: 'B' },
      { sentence: 'Their designer traveled while the first week of October.', word: 'fix', answers: ['Their designer traveled during the first week of October.'], rule: 'B' },
      { sentence: 'We allocated time to review the agenda during forty minutes.', word: 'fix', answers: ['We allocated time to review the agenda for forty minutes.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Fill in at, on, in, by, until, during, while, or for',
    verbFormHint: 'Look at what follows the blank: clock time, day, month, deadline, ongoing end point, noun event, clause, or length.',
    verbForm: [
      { before: 'Our biweekly check-in begins at nine sharp', hint: 'day', after: 'Tuesdays.', answers: ['on'], rule: 'A' },
      { before: 'Call the scheduler', hint: 'deadline · no later than', after: 'noon if you need to rearrange your visit.', answers: ['by'], rule: 'A' },
      { before: 'The clinic phones stay busy', hint: 'continues up to', after: 'midday every Monday.', answers: ['until'], rule: 'A' },
      { before: 'Tessa answers patient emails', hint: 'clause · subject + verb', after: 'the nurses prepare the exam rooms.', answers: ['while'], rule: 'B' },
      { before: 'Nothing became overdue', hint: 'noun event', after: 'the busy winter flu rush.', answers: ['during'], rule: 'B' },
      { before: 'Kenji allocates quiet planning time', hint: 'length of time', after: 'two hours every week.', answers: ['for'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the scheduling and deadline questions',
    questionsHint: 'Add the exact time preposition + phrase requested in parentheses.',
    questionsWrongHint: 'Check: "by" for deadlines, "until" for open hours/waiting, "during + noun", "while + subject + verb", "for + duration".',
    questions: [
      { before: 'When is the report due? — Please submit it', hint: 'deadline / Friday at five', after: '.', answers: ['by Friday at five', 'by Friday at 5', 'by 5 on Friday'], answerLine: 'Please submit it by Friday at five.' },
      { before: 'How late is the clinic lab open? — It stays open', hint: 'continues / six', after: 'every weekday.', answers: ['until six', 'until 6'], answerLine: 'It stays open until six every weekday.' },
      { before: 'How long is Tuesday’s check-in? — We meet', hint: 'length / thirty minutes', after: 'at nine sharp.', answers: ['for thirty minutes', 'for 30 minutes'], answerLine: 'We meet for thirty minutes at nine sharp.' },
      { before: 'When did you finalize the slides? — I finished them', hint: 'clause / we waited', after: 'for the partner’s draft.', answers: ['while we waited'], answerLine: 'I finished them while we waited for the partner’s draft.' },
    ],
    wordBank: ['submit', 'finalize', 'agenda', 'rearrange', 'overdue', 'allocate'],
    vocabGaps: [
      { before: 'Students must', after: 'their lab reports online by Friday at midnight.', answers: ['submit'] },
      { before: 'Let’s meet at two o’clock to', after: 'the last details of our quarter plan.', answers: ['finalize'] },
      { before: 'Kenji emails the meeting', after: 'early so everyone knows the discussion topics.', answers: ['agenda'] },
      { before: 'If snow blocks the road, call the clinic to', after: 'your morning time slot.', answers: ['rearrange'] },
      { before: 'Two library books were', after: 'because Marcus forgot to renew them on time.', answers: ['overdue'] },
      { before: 'Smart teams', after: 'thirty quiet minutes each weekday for checking deadlines.', answers: ['allocate'] },
    ],
    order: [
      { words: ['by Friday', 'Please submit', 'at five', 'the updated file'], answer: ['Please submit', 'the updated file', 'by Friday', 'at five'], end: '.', rule: 'A' },
      { words: ['stays open', 'Our lab', 'every weekday', 'until six'], answer: ['Our lab', 'stays open', 'until six', 'every weekday'], end: '.', rule: 'A' },
      { words: ['while our nurses', 'I check messages', 'the exam rooms', 'prepare'], answer: ['I check messages', 'while our nurses', 'prepare', 'the exam rooms'], end: '.', rule: 'B' },
      { words: ['for thirty minutes', 'we meet', 'On Tuesdays', 'during the quarter'], answer: ['On Tuesdays', 'we meet', 'for thirty minutes', 'during the quarter'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Your Weekly Deadlines & Time Routine',
    topicTitle: 'Your Weekly Deadlines & Time Routine',
    goalSummary:
      'Chat for 3–5 short turns about your weekly schedule, upcoming deadlines, and how you organize tasks on busy weekdays. Use at least 3 Day 46 time expressions — including BOTH Rule A (at / on / in + by vs. until) AND Rule B (during + noun / while + clause / for + length) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice sharp time words—at, on, in, by, until, during, while, and for. First question: looking at your week, what is one task you need to submit or finalize by a specific deadline, and how long do you usually allocate for it?',
    openingAudio: '/audio/day46/coach_open.mp3',
    prompt: 'Describe your weekly schedule and deadlines using at / on / in, by vs. until (Rule A), and during / while / for (Rule B).',
    intent: 'present_routine',
    placeholder: 'Type or speak a full sentence, e.g. On Mondays I allocate quiet time for forty minutes so I can submit my report by Friday at noon…',
    grammarRequirement: 'Use at least 3 time expressions — including BOTH Rule A (at / on / in / by / until) AND Rule B (during / while / for).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Time prepositions',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'time preposition phrase',
    ideas: [
      'On Monday mornings, I allocate quiet time for forty-five minutes so I can finalize my weekly agenda.',
      'I always try to submit reports by Thursday at five so nothing becomes overdue.',
      'During busy quarters, I check my calendar while my morning coffee brews, and our office stays open until six.',
    ],
    example:
      'On Monday mornings, I allocate quiet time for forty minutes so I can review my weekly agenda before meetings begin. I always try to submit timely drafts by Thursday at five because our team portal stays open until six every weekday. During a busy quarter, I even listen to quick voice reminders while I walk to my afternoon slot so nothing becomes overdue.',
  },
};
