/**
 * Day 51 — "Proud of It, Ready for More" (American English, CEFR B1, about 39 minutes).
 * Week 8, Day 2. 100% original text (~254 running words, B1 Preliminary length),
 * American spelling, international names only (Kendra Shaw, Rishi Kapoor),
 * zero vocabulary overlap with Days 1–42 or other Week 8 lessons.
 */
import type { LessonDefinition } from './types';

export const DAY_51: LessonDefinition = {
  id: 'day-51',
  day: 51,
  title: 'Proud of It, Ready for More',
  cardSubtitle: 'Youth sports & robotics teams · Adjective + Preposition Pairs (good at, proud of, responsible for)',
  grammarTopic: 'Adjective + Preposition Pairs: Feelings & Skills (at / in / about / of) vs. Comparisons & Duties (from / to / for / with)',
  vocabLead: 'Energizing B1 words for youth soccer squads, robotics labs, team roles, and fixed adjective + preposition partnerships. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'responsible', meaning: 'in charge of completing a specific duty reliably and owning the outcome', example: 'Each robotics student is responsible for checking one battery pack before trials.', audio: '/audio/day51/v0.mp3' },
    { word: 'interested', meaning: 'curious and eager to learn more about a subject, sport, or hobby', example: 'More middle-schoolers are interested in building small solar cars this spring.', audio: '/audio/day51/v1.mp3' },
    { word: 'similar', meaning: 'nearly alike in shape, design, or style, though not identical', example: 'Our new passing warm-up is similar to the routine used by varsity teams.', audio: '/audio/day51/v2.mp3' },
    { word: 'different', meaning: 'not the same; having distinct rules, habits, or qualities', example: 'Coaching twelve-year-olds feels quite different from coaching college athletes.', audio: '/audio/day51/v3.mp3' },
    { word: 'eager', meaning: 'very excited and enthusiastic to start doing something right away', example: 'Every rookie showed up eager for Saturday’s first outdoor scrimmage.', audio: '/audio/day51/v4.mp3' },
    { word: 'capable', meaning: 'having the skill, focus, and training needed to do a task well', example: 'With calm practice, even quiet beginners are capable of leading a team.', audio: '/audio/day51/v5.mp3' },
    { word: 'fond', meaning: 'feeling warm affection or genuine liking for a person, routine, or group', example: 'Kendra is especially fond of watching shy kids cheer for their friends.', audio: '/audio/day51/v6.mp3' },
    { word: 'strict', meaning: 'expecting safety rules and standards to be followed closely every time', example: 'Rishi stays strict with eye protection whenever tools are running.', audio: '/audio/day51/v7.mp3' },
    { word: 'rookie', meaning: 'a brand-new player or team member joining in their very first season', example: 'Two nervous rookies scored our winning goals during the practice match.', audio: '/audio/day51/v8.mp3' },
    { word: 'teammate', meaning: 'another person playing or building alongside you on the same squad', example: 'Being kind to every teammate builds trust faster than shouting from the sideline.', audio: '/audio/day51/v9.mp3' },
  ],

  match: ['responsible', 'similar', 'eager', 'capable', 'strict', 'teammate'],
  matchMeaningOrder: ['eager', 'strict', 'teammate', 'responsible', 'capable', 'similar'],

  text: [
    {
      heading: null,
      text: 'In natural English, many describing words travel with one exact preposition—you are "good at" a skill, "proud of" your team, and "responsible for" your gear. Learning each pair as a single chunk keeps your speaking clear and accurate.',
      audio: '/audio/day51/intro.mp3',
    },
    {
      heading: 'Kendra Shaw, 28, youth soccer coach, Kansas City',
      text: '\u201CCoaching an under-fourteen soccer squad in Kansas City is very different from playing competitive college ball. Some players arrive already good at dribbling, while a quiet rookie might feel afraid of making a bad pass. On day one, I stand along the sideline and tell them I am proud of every effort, not just final scores. After a long winter indoors, the kids are tired of gym floors and eager for green grass! Our Saturday scrimmage looks similar to a real league match, yet every player is responsible for cheering on each teammate. I stay kind to beginners, and I am genuinely fond of seeing them grow ready for bigger tournaments.\u201D',
      audio: '/audio/day51/kendra.mp3',
    },
    {
      heading: 'Rishi Kapoor, 35, robotics team mentor, San Jose',
      text: '\u201COur weekend robotics lab in San Jose brings together students who are deeply interested in coding, wheels, and clean wiring. Each three-person crew is responsible for testing one control circuit before our regional match. I am strict with lab safety, yet I never let students feel bad about a broken gear during weekend practice. In fact, teens who are excited about troubleshooting soon realize they are fully capable of solving tough mechanical puzzles. When our compact bot climbs the wooden ramp smoothly, every student feels proud of what their teammate built—and immediately ready for the next challenge.\u201D',
      audio: '/audio/day51/rishi.mp3',
    },
  ],

  helpfulWords: [
    { word: 'sideline', meaning: 'the marked boundary along the edge of a playing field where coaches watch and cheer' },
    { word: 'circuit', meaning: 'a complete electrical path of wires and small parts that powers a robot' },
    { word: 'scrimmage', meaning: 'an informal practice game played between squad members to build match skills' },
    { word: 'wiring', meaning: 'the tidy network of thin colored cables connecting parts of a machine' },
  ],

  trueFalse: [
    { statement: 'Kendra believes coaching under-fourteen soccer is identical to playing competitive college ball.', answer: false, why: '\u201CCoaching an under-fourteen soccer squad in Kansas City is very different from playing competitive college ball.\u201D' },
    { statement: 'After a long winter indoors, Kendra’s soccer players are eager for green grass.', answer: true, why: '\u201CAfter a long winter indoors, the kids are tired of gym floors and eager for green grass!\u201D' },
    { statement: 'Every player on Kendra’s squad is responsible for cheering on each teammate during Saturday’s scrimmage.', answer: true, why: '\u201COur Saturday scrimmage looks similar to a real league match, yet every player is responsible for cheering on each teammate.\u201D' },
    { statement: 'Rishi gets angry whenever students break a gear during weekend robotics practice.', answer: false, why: '\u201CI am strict with lab safety, yet I never let students feel bad about a broken gear during weekend practice.\u201D' },
    { statement: 'Each three-person crew in Rishi’s lab is responsible for testing one control circuit before the regional match.', answer: true, why: '\u201CEach three-person crew is responsible for testing one control circuit before our regional match.\u201D' },
  ],

  choice: [
    {
      question: 'What does Kendra tell her players from the sideline on day one of the soccer season?',
      options: [
        'That only experienced players may join the Saturday scrimmage.',
        'That she is proud of every effort, not just final scores.',
        'That rookies should stay inside the gym all spring.',
      ],
      answer: 1,
      why: '\u201COn day one, I stand along the sideline and tell them I am proud of every effort, not just final scores.\u201D',
    },
    {
      question: 'What do students in Rishi’s robotics lab realize when they stay excited about troubleshooting?',
      options: [
        'That they are fully capable of solving tough mechanical puzzles.',
        'That wiring is much easier than checking a control circuit.',
        'That safety rules are unnecessary during weekend practice.',
      ],
      answer: 0,
      why: '\u201CIn fact, teens who are excited about troubleshooting soon realize they are fully capable of solving tough mechanical puzzles.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Adjective + Preposition Pairs',
    subtitle: 'Lock each adjective to its exact preposition partner: skills & feelings with at / in / about / of (Rule A), and comparisons, duties & manners with from / to / for / with (Rule B)!',
    visual: {
      kind: 'adj_preposition_map',
      groups: [
        { prep: 'AT · IN · ABOUT', examples: ['good at dribbling', 'interested in coding', 'excited about drills'], tone: 'blue' },
        { prep: 'OF · FROM', examples: ['proud of / fond of', 'tired of / capable of', 'different from last year'], tone: 'green' },
        { prep: 'FOR · TO · WITH', examples: ['responsible for / ready for', 'similar to / kind to', 'strict with lab safety'], tone: 'amber' },
      ],
      watchOut: [
        { bad: 'She is good in soccer.', good: 'She is good at soccer.' },
        { bad: 'We are proud for our team.', good: 'We are proud of our team.' },
        { bad: 'This drill is different of that.', good: 'This drill is different from that.' },
        { bad: 'He is interested to code.', good: 'He is interested in coding.' },
      ],
    },
    rules: {
      A: {
        title: 'Skills, Interests & Feelings — at / in / about / of (+ noun or -ing)',
        formula: 'good / bad AT  ·  interested IN  ·  excited ABOUT  ·  proud / tired / afraid / fond / capable OF (+ noun / -ing)',
        examples: [
          'Some players arrive already good at dribbling, while a rookie may feel afraid of making a bad pass.',
          'Our students are deeply interested in coding and excited about troubleshooting.',
          'Every mentor feels proud of the team and capable of solving tough puzzles.',
        ],
        wrongHint: 'Rule A: match "good AT", "interested IN", "excited ABOUT", and "proud / tired / afraid / fond / capable OF" — and always use "-ing" for a verb after a preposition!',
        noticeWrongHint: 'Look again: skill, interest, and feeling pairs using "at / in / about / of" follow Rule A.',
      },
      B: {
        title: 'Comparisons, Duties & Treatment — from / to / for / with',
        formula: 'different FROM  ·  similar TO / kind TO  ·  responsible FOR / ready FOR / eager FOR  ·  strict WITH',
        examples: [
          'Coaching kids is very different from playing college ball, though our scrimmage looks similar to a league match.',
          'Each crew is responsible for testing one distance sensor and ready for the regional meet.',
          'Kendra stays kind to rookies, while Rishi stays strict with lab safety.',
        ],
        wrongHint: 'Rule B: remember "different FROM", "similar TO", "kind TO", "responsible FOR", "ready / eager FOR", and "strict WITH"!',
        noticeWrongHint: 'Look again: comparison, responsibility, readiness, and manner pairs with "from / to / for / with" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Any verb right after a preposition MUST take "-ing":',
        body: 'Because "at, in, of, for, about, from" are prepositions, never put "to + base verb" after them: say "interested in coding" (NOT "interested to code") and "capable of solving" (NOT "capable to solve").',
      },
      {
        lead: 'Keep "different from" and "similar to" clearly separate:',
        body: 'Don’t swap their prepositions! In American English, pair "different" with "from" ("different from college ball") and "similar" with "to" ("similar to a real match").',
      },
      {
        lead: 'Watch "proud of" vs. "responsible for":',
        body: 'Many learners accidentally say "proud for" or "responsible of". Lock the contrast: you are "proud OF" an achievement, and "responsible FOR" a duty or piece of equipment.',
      },
    ],
    highlightButton: 'Highlight Adjective + Preposition pairs in the text',
    highlightRegex:
      /\b(different from|good at|afraid of|proud of|tired of|eager for|similar to|responsible for|kind to|fond of|ready for|interested in|strict with|bad about|excited about|capable of)\b/g,
    noticePrompt: 'Which group does each adjective + preposition pair belong to — Rule A (at / in / about / of) or Rule B (from / to / for / with)?',
    notice: [
      { sentence: 'Students in the San Jose club are deeply interested in coding and wiring.', rule: 'A' },
      { sentence: 'Each three-person crew is responsible for testing one distance sensor.', rule: 'B' },
      { sentence: 'After a long winter indoors, the players are tired of gym floors.', rule: 'A' },
      { sentence: 'Our Saturday scrimmage looks similar to a real league match.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Rishi’s youngest rookie is surprisingly good at wiring sensors.', 'Rishi’s youngest rookie is surprisingly good in wiring sensors.'], answer: 0, rule: 'A' },
      { options: ['Every captain is responsible of checking the team roster.', 'Every captain is responsible for checking the team roster.'], answer: 1, rule: 'B' },
      { options: ['Kendra felt truly proud of how warmly the squad welcomed beginners.', 'Kendra felt truly proud for how warmly the squad welcomed beginners.'], answer: 0, rule: 'A' },
      { options: ['This year’s robot design is very different from last season’s frame.', 'This year’s robot design is very different of last season’s frame.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the adjective + preposition (or -ing) error in each sentence',
    rewriteHint: 'Fix the wrong preposition or verb form after the preposition. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Several middle-schoolers are interested to build a small robot.', word: 'fix', answers: ['Several middle-schoolers are interested in building a small robot.'], rule: 'A' },
      { sentence: 'Our coach is very proud for every rookie on the field.', word: 'fix', answers: ['Our coach is very proud of every rookie on the field.'], rule: 'A' },
      { sentence: 'That new passing drill is similar with our warm-up from April.', word: 'fix', answers: ['That new passing drill is similar to our warm-up from April.'], rule: 'B' },
      { sentence: 'Each teammate is responsible to bring clean water bottles.', word: 'fix', answers: ['Each teammate is responsible for bringing clean water bottles.'], rule: 'B' },
      { sentence: 'Quiet beginners are fully capable to solve complex wiring problems.', word: 'fix', answers: ['Quiet beginners are fully capable of solving complex wiring problems.'], rule: 'A' },
      { sentence: 'Outdoor soccer feels completely different of indoor gym practice.', word: 'fix', answers: ['Outdoor soccer feels completely different from indoor gym practice.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right preposition (plus -ing where cued)',
    verbFormHint: 'Use the exact preposition partner—and add "-ing" whenever a verb cue appears in parentheses.',
    verbForm: [
      { before: 'Kendra is genuinely fond', hint: 'prep · affection', after: 'coaching supportive youth teams.', answers: ['of'], rule: 'A' },
      { before: 'Every student in the lab is ready', hint: 'prep · prepared', after: 'next month’s regional robotics match.', answers: ['for'], rule: 'B' },
      { before: 'Even shy rookies quickly become good', hint: 'prep + pass', after: 'the ball under pressure.', answers: ['at passing'], rule: 'A' },
      { before: 'Rishi stays kind', hint: 'prep · people', after: 'newcomers who struggle with wiring at first.', answers: ['to'], rule: 'B' },
      { before: 'After two rainy weeks inside, everyone is tired', hint: 'prep + wait', after: 'for dry grass.', answers: ['of waiting'], rule: 'A' },
      { before: 'He is always strict', hint: 'prep · rules', after: 'safety goggles in the workshop.', answers: ['with'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the team check-in dialogues',
    questionsHint: 'Add the exact adjective + preposition phrase that fits each short reply.',
    questionsWrongHint: 'Double-check: interested in, proud of, responsible for, different from, similar to, ready for, good at.',
    questions: [
      { before: 'What part of robotics hooks new students first? — Most rookies are', hint: 'interested / coding', after: 'right away.', answers: ['interested in coding'], answerLine: 'They are interested in coding and sensor tests right away.' },
      { before: 'Who checks the robot’s distance sensor before matches? — Maya is', hint: 'responsible / testing', after: 'it every Saturday.', answers: ['responsible for testing'], answerLine: 'She is responsible for testing the sensor before every round.' },
      { before: 'Is coaching teens just like coaching adults? — Not really; it is quite', hint: 'different / coaching', after: 'college players.', answers: ['different from coaching'], answerLine: 'Yes, it is quite different from coaching college players.' },
      { before: 'How did the team feel after climbing the ramp? — Everyone felt', hint: 'proud / their teammate', after: 'and eager for finals!', answers: ['proud of their teammate', 'proud of each teammate'], answerLine: 'Everyone felt proud of their teammate and ready for finals!' },
    ],
    wordBank: ['responsible', 'similar', 'eager', 'capable', 'strict', 'teammate'],
    vocabGaps: [
      { before: 'Every crew member is', after: 'for labeling cables cleanly before leaving the lab.', answers: ['responsible'] },
      { before: 'This weekend’s scrimmage feels very', after: 'to a real championship game.', answers: ['similar'] },
      { before: 'After weeks indoors, the whole soccer squad was', after: 'for sunny weather.', answers: ['eager'] },
      { before: 'Steady drills prove that every rookie is', after: 'of playing with calm confidence.', answers: ['capable'] },
      { before: 'Our robotics mentor stays', after: 'with eye-safety rules around soldering tools.', answers: ['strict'] },
      { before: 'Always encouraging your', after: 'keeps morale high after a tough drill.', answers: ['teammate'] },
    ],
    order: [
      { words: ['of every effort', 'I am', 'on the field', 'proud'], answer: ['I am', 'proud', 'of every effort', 'on the field'], end: '.', rule: 'A' },
      { words: ['testing the sensor', 'is responsible for', 'Each crew', 'before trials'], answer: ['Each crew', 'is responsible for', 'testing the sensor', 'before trials'], end: '.', rule: 'B' },
      { words: ['are interested in', 'Many teens', 'and clean wiring', 'building robots'], answer: ['Many teens', 'are interested in', 'building robots', 'and clean wiring'], end: '.', rule: 'A' },
      { words: ['playing college ball', 'is very different from', 'Coaching kids', 'in Kansas City'], answer: ['Coaching kids', 'in Kansas City', 'is very different from', 'playing college ball'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Teams, Strengths & What You Are Proud Of',
    topicTitle: 'Teams, Strengths & What You Are Proud Of',
    goalSummary:
      'Chat for 3–5 turns about a team, club, hobby, or skill you enjoy—what you are good at, proud of, and responsible for. Use at least 3 Day 51 adjective + preposition pairs — including BOTH Rule A (good at / interested in / excited about / proud of / tired of / capable of) AND Rule B (different from / similar to / responsible for / ready for / kind to / strict with) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about your skills, interests, and team experiences using exact adjective + preposition pairs. First question: what skill or activity are you genuinely interested in or good at, and how is it different from what you did a few years ago?',
    openingAudio: '/audio/day51/coach_open.mp3',
    prompt: 'Share your strengths, interests, and team roles with your AI coach using Rule A (at / in / about / of) and Rule B (from / to / for / with) pairs.',
    intent: 'experience',
    placeholder: 'Type or speak a full sentence, e.g. I am really interested in robotics, and I am responsible for checking the wiring for every teammate…',
    grammarRequirement: 'Use at least 3 adjective + preposition pairs — including BOTH Rule A (at / in / about / of) AND Rule B (from / to / for / with).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Adjective + Preposition pairs',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'adjective + preposition pair',
    ideas: [
      'I am genuinely interested in youth sports and proud of every rookie who tries a new drill.',
      'In my club, I am responsible for guiding each teammate and keeping our schedule ready for Saturday.',
      'My current hobby is very different from my old routine, and I feel eager for the next challenge.',
    ],
    example:
      'I have been interested in weekend robotics since college, and I am really fond of helping each rookie learn clean wiring. On our small squad, I am responsible for testing every sensor before a match, which is very different from my desk job. Seeing a quiet teammate become capable of solving tough drills always makes me proud of the whole group.',
  },
};
