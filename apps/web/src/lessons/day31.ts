/**
 * Day 31 — "I Wish I Had More Time" (American English, B1, about 39 minutes).
 * Week 5, Day 3. 100% original text (~255 running words, upper-B1 length),
 * American spelling, international names only (Camille Laurent, Rohan Mehta).
 */
import type { LessonDefinition } from './types';

export const DAY31: LessonDefinition = {
  id: 'day-31',
  day: 31,
  title: 'I Wish I Had More Time',
  cardSubtitle: 'Creative longing & honest reflection · wish / if only + Past Simple (now) & wish / if only + Past Perfect (past)',
  grammarTopic: 'Wishes & Regrets: wish / if only + Past Simple / were / could (now) & wish / if only + had / hadn’t + V3 (past)',
  vocabLead: 'Thoughtful B1 words for talking about creative ambitions, daily schedules, quiet focus, and the habits you wish you had built earlier. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'desire', meaning: 'a strong personal wish or hope to achieve or experience something', example: 'Camille has a deep desire to finish her first full-length graphic novel this winter.', audio: '/audio/day31/v0.mp3' },
    { word: 'schedule', meaning: 'a structured timetable of meetings, classes, and daily tasks', example: 'I wish my weekly schedule had one completely open afternoon for sketching.', audio: '/audio/day31/v1.mp3' },
    { word: 'prioritize', meaning: 'to decide which tasks matter most and give them your time first', example: 'If only I had learned to prioritize creative work before checking email!', audio: '/audio/day31/v2.mp3' },
    { word: 'spontaneous', meaning: 'happening naturally in the moment without strict advance planning', example: 'Rohan wishes he were a little more spontaneous on sunny Saturday mornings.', audio: '/audio/day31/v3.mp3' },
    { word: 'quietly', meaning: 'in a calm, peaceful way without noise or distraction', example: 'She loves sitting quietly beside her wooden easel before the street wakes up.', audio: '/audio/day31/v4.mp3' },
    { word: 'longing', meaning: 'a quiet, steady feeling of wanting something you do not currently have', example: 'Many busy adults share a longing for unhurried weekend afternoons.', audio: '/audio/day31/v5.mp3' },
    { word: 'commit', meaning: 'to make a firm promise to dedicate time or effort to a goal', example: 'I wish I had committed to twenty minutes of daily piano practice in college.', audio: '/audio/day31/v6.mp3' },
    { word: 'discipline', meaning: 'steady self-control that helps you follow a habit even when it feels hard', example: 'Creative freedom grows faster when you pair it with gentle daily discipline.', audio: '/audio/day31/v7.mp3' },
    { word: 'flexibility', meaning: 'the freedom to adjust your hours, plans, or methods easily', example: 'Rohan wishes his autumn teaching calendar offered a little more flexibility.', audio: '/audio/day31/v8.mp3' },
    { word: 'ambition', meaning: 'a bold determination to grow, create, or reach a meaningful milestone', example: 'If only I could match my creative ambition with a few extra hours each day!', audio: '/audio/day31/v9.mp3' },
  ],

  match: ['prioritize', 'spontaneous', 'longing', 'discipline', 'flexibility', 'ambition'],
  matchMeaningOrder: ['flexibility', 'longing', 'ambition', 'prioritize', 'discipline', 'spontaneous'],

  text: [
    {
      heading: null,
      text: 'When you want today’s reality to look different, English steps one tense back: "I wish I had more time." When you look back at a past regret, it steps back again to Past Perfect: "If only I had started sooner!"',
      audio: '/audio/day31/intro.mp3',
    },
    {
      heading: 'Camille Laurent, 29, graphic novelist, Charleston',
      text: '\u201CBy day I design book covers in Charleston, yet every evening I feel a quiet longing to stand at my wooden easel and ink my own graphic novel. I have huge ambition for this story, and honestly, I wish I had more free hours in my weekly schedule! Sometimes I sit quietly by the window and think, \u2018If only my studio were ten minutes closer to the harbor, and I wish I could draw in morning sunlight instead of midnight lamplight!\u2019 Still, I know my own habits. I wish I had learned to prioritize one chapter at a time last year, and I wish I hadn’t said yes to four rushed freelance jobs. Real discipline starts with protecting one small hour.\u201D',
      audio: '/audio/day31/camille.mp3',
    },
    {
      heading: 'Rohan Mehta, 35, music teacher, Pittsburgh',
      text: '\u201CTeaching guitar and piano in Pittsburgh keeps my wall calendar packed from Tuesday through Saturday. I love my students’ desire to nail a tricky jazz chord, yet I wish my autumn routine offered a little more flexibility. Half the time I wish I were more spontaneous about taking weekend hikes! When I hear my metronome clicking at eight o’clock at night, I also think about my twenties. If only I had kept my songwriting notebook from college—and I wish I hadn’t stopped recording melodies when life got busy! Now I commit thirty calm minutes every Sunday morning to my own music, because wishes only turn into songs when you pick up the instrument.\u201D',
      audio: '/audio/day31/rohan.mp3',
    },
  ],

  helpfulWords: [
    { word: 'easel', meaning: 'a wooden standing frame that holds a canvas or drawing board upright' },
    { word: 'metronome', meaning: 'a musical device that clicks at a steady beat to help players keep time' },
    { word: 'chord', meaning: 'three or more musical notes played together at the same moment' },
    { word: 'calendar', meaning: 'a chart or digital planner showing days, weeks, and scheduled appointments' },
  ],

  trueFalse: [
    { statement: 'Camille already works full-time on her own graphic novel in morning sunlight.', answer: false, why: '\u201CBy day I design book covers in Charleston... I wish I could draw in morning sunlight instead of midnight lamplight!\u201D' },
    { statement: 'Camille regrets saying yes to four rushed freelance jobs last year.', answer: true, why: '\u201CI wish I had learned to prioritize one chapter at a time last year, and I wish I hadn’t said yes to four rushed freelance jobs.\u201D' },
    { statement: 'Rohan teaches music in Pittsburgh from Tuesday through Saturday.', answer: true, why: '\u201CTeaching guitar and piano in Pittsburgh keeps my wall calendar packed from Tuesday through Saturday.\u201D' },
    { statement: 'Rohan still uses his songwriting notebook from college every week.', answer: false, why: '\u201CIf only I had kept my songwriting notebook from college—and I wish I hadn’t stopped recording melodies when life got busy!\u201D' },
    { statement: 'Rohan now sets aside thirty calm minutes every Sunday morning for his own music.', answer: true, why: '\u201CNow I commit thirty calm minutes every Sunday morning to my own music...\u201D' },
  ],

  choice: [
    {
      question: 'What does Camille wish about her studio and schedule right now?',
      options: [
        'She wishes she had more free hours, a studio closer to the harbor, and morning sunlight to draw in.',
        'She wishes she had moved to Pittsburgh to teach guitar lessons.',
        'She wishes she could take four more rushed freelance jobs this month.',
      ],
      answer: 0,
      why: '\u201C...I wish I had more free hours in my weekly schedule! ... If only my studio were ten minutes closer to the harbor, and I wish I could draw in morning sunlight instead of midnight lamplight!\u201D',
    },
    {
      question: 'What past regret does Rohan mention when he hears his metronome at night?',
      options: [
        'He wishes he hadn’t bought a wall calendar.',
        'He wishes he had kept his college songwriting notebook and hadn’t stopped recording melodies.',
        'He wishes he had never taught jazz chords in Pittsburgh.',
      ],
      answer: 1,
      why: '\u201CIf only I had kept my songwriting notebook from college—and I wish I hadn’t stopped recording melodies when life got busy!\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Wishes & Regrets with "wish" and "if only"',
    subtitle: 'Step ONE tense back for wishes about NOW (Past Simple / were / could), and step TWO tenses back to Past Perfect (had / hadn’t + V3) for regrets about the PAST.',
    visual: {
      kind: 'wish_timeline_map',
      presentWish: 'I wish I had more free hours right now.',
      couldWish: 'I wish I could draw in morning sunlight.',
      pastWish: 'If only I had kept my college notebook!',
      pastNegWish: 'I wish I hadn’t said yes to rushed jobs.',
      watchOut: [
        { bad: 'I wish I have more free time.', good: 'I wish I had more free time.' },
        { bad: 'I wish I would have a studio.', good: 'I wish I had a studio.' },
        { bad: 'I wish I started ten years ago.', good: 'I wish I had started ten years ago.' },
        { bad: 'If only I can play that chord!', good: 'If only I could play that chord!' },
      ],
    },
    rules: {
      A: {
        title: 'Wishes About NOW — wish / if only + Past Simple / were / could',
        formula: 'I wish / If only + Past Simple (had / offered)   ·   be → were   ·   can → could',
        examples: [
          'I wish I had more free hours in my weekly schedule. (NOT "wish I have" or "wish I would have"!)',
          'If only my studio were ten minutes closer to the harbor!',
          'I wish I could draw in morning sunlight instead of midnight lamplight.',
        ],
        wrongHint: 'Rule A: for a wish about NOW, use Past Simple ("had", "knew", "offered"), "were" (for be), or "could" (for ability)—NEVER Present Simple and NEVER "wish I would have".',
        noticeWrongHint: 'Look again: wishes about the present situation ("had", "were", "could", "offered") follow Rule A.',
      },
      B: {
        title: 'Regrets About the PAST — wish / if only + Past Perfect (had / hadn’t + V3)',
        formula: 'I wish / If only + subject + had / hadn’t + V3',
        examples: [
          'I wish I had learned to prioritize one chapter at a time last year.',
          'If only I had kept my songwriting notebook from college!',
          'I wish I hadn’t stopped recording melodies when life got busy.',
        ],
        wrongHint: 'Rule B: for a regret about a finished PAST event, always use Past Perfect ("had / hadn’t + V3")—not plain Past Simple!',
        noticeWrongHint: 'Look again: regrets about past decisions using "had / hadn’t + V3" follow Rule B.',
      },
    },
    notes: [
      {
        lead: '"If only…" uses the EXACT same grammar as "I wish…"',
        body: '"If only" simply adds stronger emotion or longing! Compare: "I wish I had kept that notebook." → "If only I had kept that notebook!"',
      },
      {
        lead: 'Watch out for "I wish I would have…"!',
        body: 'Even though you sometimes hear it in casual speech, standard Cambridge and clear American English use "I wish I had…" for now and "I wish I had + V3" for the past: "I wish I had known" (not "wish I would have known").',
      },
    ],
    highlightButton: 'Highlight wish & if only sentences in the text',
    highlightRegex:
      /\b((?:[Ii] wish I|[Ii]f only (?:my studio|I)) (?:had(?:n[’']t)? (?:started|learned|said|kept|stopped)|had|were|could draw)|I wish my autumn routine offered)\b/g,
    noticePrompt: 'Is each sentence a Rule A wish about NOW (Past Simple / were / could) or a Rule B regret about the PAST (Past Perfect)?',
    notice: [
      { sentence: 'I wish I had more free hours in my weekly schedule!', rule: 'A' },
      { sentence: 'I wish I hadn’t said yes to four rushed freelance jobs last year.', rule: 'B' },
      { sentence: 'I wish I could draw in morning sunlight instead of midnight lamplight.', rule: 'A' },
      { sentence: 'If only I had kept my songwriting notebook from college!', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['I wish I have more flexibility in my weekly schedule.', 'I wish I had more flexibility in my weekly schedule.'], answer: 1, rule: 'A' },
      { options: ['I wish I could play that jazz chord smoothly.', 'I wish I can play that jazz chord smoothly.'], answer: 0, rule: 'A' },
      { options: ['If only I had kept my songwriting notebook from college!', 'If only I kept my songwriting notebook from college!'], answer: 0, rule: 'B' },
      { options: ['Camille wishes she hadn’t accepted four rushed jobs last autumn.', 'Camille wishes she didn’t accept four rushed jobs last autumn.'], answer: 0, rule: 'B' },
      { options: ['I wish I would have a brighter studio near the water.', 'I wish I had a brighter studio near the water.'], answer: 1, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the "wish" or "if only" verb form in each sentence',
    rewriteHint: 'Use Past Simple / were / could for wishes about NOW, and had / hadn’t + V3 for regrets about the PAST. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'I wish I have a quieter calendar this semester.', word: 'fix', answers: ['I wish I had a quieter calendar this semester.'], rule: 'A' },
      { sentence: 'If only I can sketch outdoors before work!', word: 'fix', answers: ['If only I could sketch outdoors before work!'], rule: 'A' },
      { sentence: 'Rohan wishes he would have more free Saturdays.', word: 'fix', answers: ['Rohan wishes he had more free Saturdays.'], rule: 'A' },
      { sentence: 'I wish I practiced with a metronome in high school.', word: 'fix', answers: ['I wish I had practiced with a metronome in high school.'], rule: 'B' },
      { sentence: 'If only I didn’t quit piano lessons ten years ago!', word: 'fix', answers: ["If only I hadn't quit piano lessons ten years ago!", 'If only I had not quit piano lessons ten years ago!'], rule: 'B' },
      { sentence: 'Camille wishes she prioritized her novel last winter.', word: 'fix', answers: ['Camille wishes she had prioritized her novel last winter.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each wish (NOW) or regret (PAST)',
    verbFormHint: 'Read the time clue! NOW → Past Simple / were / could (Rule A). PAST → had / hadn’t + V3 (Rule B).',
    verbForm: [
      { before: 'Right now, Camille wishes she', hint: 'have · now', after: 'one extra afternoon for her wooden easel.', answers: ['had'], rule: 'A' },
      { before: 'If only my neighborhood studio', hint: 'be · now', after: 'closer to the harbor!', answers: ['were'], rule: 'A' },
      { before: 'Rohan wishes he', hint: 'can · play · now', after: 'that difficult chord without looking down.', answers: ['could play'], rule: 'A' },
      { before: 'Last year, Camille wishes she', hint: 'not say · past', after: 'yes to four rushed freelance jobs.', answers: ["hadn't said", 'had not said'], rule: 'B' },
      { before: 'If only Rohan', hint: 'keep · past', after: 'his songwriting notebook from college!', answers: ['had kept'], rule: 'B' },
      { before: 'I wish I', hint: 'commit · past', after: 'to a daily writing ritual five years ago.', answers: ['had committed'], rule: 'B' },
    ],
    questionsTitle: 'D · Turn each real situation into a "wish" or "if only" sentence',
    questionsHint: 'Check whether the situation is about NOW (Past Simple / were / could) or the PAST (had / hadn’t + V3).',
    questionsWrongHint: 'Present wish → Past Simple / were / could. Past regret → had / hadn’t + V3 (never Present Simple or "would have").',
    questions: [
      { before: 'Now: My week has no flexibility. → I wish my week', hint: 'have · now', after: 'more flexibility.', answers: ['had'], answerLine: 'I wish my week had more flexibility.' },
      { before: 'Now: I can’t sketch in morning light. → If only I', hint: 'can / sketch · now', after: 'in morning light!', answers: ['could sketch'], answerLine: 'If only I could sketch in morning light!' },
      { before: 'Past: I didn’t save my early drawings. → I wish I', hint: 'save · past', after: 'my early drawings.', answers: ['had saved'], answerLine: 'I wish I had saved my early drawings.' },
      { before: 'Past: He packed his fall calendar too tightly. → He wishes he', hint: 'not pack · past', after: 'his fall calendar so tightly.', answers: ["hadn't packed", 'had not packed'], answerLine: 'He wishes he hadn’t packed his fall calendar so tightly.' },
      { before: 'Now: I’m not very spontaneous on weekends. → I wish I', hint: 'be · now', after: 'more spontaneous on weekends.', answers: ['were'], answerLine: 'I wish I were more spontaneous on weekends.' },
    ],
    wordBank: ['prioritize', 'spontaneous', 'longing', 'discipline', 'flexibility', 'ambition'],
    vocabGaps: [
      { before: 'Learning to', after: 'one meaningful chapter each morning keeps big projects moving.', answers: ['prioritize'] },
      { before: 'Rohan wishes he were a little more', after: 'about taking unplanned Saturday hikes.', answers: ['spontaneous'] },
      { before: 'Every evening Camille feels a quiet', after: 'to stand at her easel and draw.', answers: ['longing'] },
      { before: 'Gentle daily', after: 'helps thirty-minute habits add up to a finished book.', answers: ['discipline'] },
      { before: 'A packed teaching calendar leaves very little', after: 'for surprise afternoon trips.', answers: ['flexibility'] },
      { before: 'Her creative', after: 'is to publish a full-length graphic novel by next winter.', answers: ['ambition'] },
    ],
    order: [
      { words: ['more free hours', 'I wish', 'in my schedule', 'I had'], answer: ['I wish', 'I had', 'more free hours', 'in my schedule'], end: '.', rule: 'A' },
      { words: ['were closer', 'my studio', 'If only', 'to the harbor'], answer: ['If only', 'my studio', 'were closer', 'to the harbor'], end: '.', rule: 'A' },
      { words: ['kept', 'my college', 'If only', 'I had', 'notebook'], answer: ['If only', 'I had', 'kept', 'my college', 'notebook'], end: '.', rule: 'B' },
      { words: ['hadn’t stopped', 'Rohan wishes', 'melodies', 'he', 'recording'], answer: ['Rohan wishes', 'he', 'hadn’t stopped', 'recording', 'melodies'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Present Wishes & Past Regrets',
    topicTitle: 'Present Wishes & Past Regrets',
    goalSummary:
      'Talk honestly for 3–5 turns about your daily schedule, creative goals, and skills you wish you had started earlier. Use at least 3 Day 31 forms — including BOTH Rule A (wish / if only + Past Simple / were / could for NOW) AND Rule B (wish / if only + had / hadn’t + V3 for the PAST) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today we are talking about wishes for right now and honest regrets from the past. First up: looking at your current schedule or hobbies, what is one thing you wish were different today—and one habit you wish you had started years ago?',
    openingAudio: '/audio/day31/coach_open.mp3',
    prompt: 'Share your present wishes and past regrets with your AI coach using wish / if only + Past Simple / were / could (now) and wish / if only + had / hadn’t + V3 (past).',
    intent: 'hypothetical',
    placeholder: 'Type or speak your answer, e.g. I wish I had more flexibility in my schedule, and if only I had prioritized reading earlier!',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (wish / if only + Past Simple / were / could for NOW) AND Rule B (wish / if only + had / hadn’t + V3 for the PAST).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'wish / if only (Now & Past)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'wish or if only form',
    ideas: [
      'I wish I had more flexibility in my weekly schedule so I could study quietly every morning.',
      'If only my commute were shorter—I wish I could be more spontaneous on weeknights!',
      'I wish I had committed to daily English discipline three years ago.',
      'If only I hadn’t let busy months delay my biggest ambition!',
    ],
    example:
      'Right now, I wish I had a little more flexibility in my weekly schedule! I have real ambition to build new creative projects, and if only my workday were an hour shorter, I could sit quietly and write before dinner. Looking back at college, I also wish I had prioritized steady daily discipline instead of cramming at the last minute. If only I hadn’t stopped playing piano when work got hectic! Still, that quiet longing reminds me to commit twenty minutes to what matters today.',
  },
};
