/**
 * Day 70 — "Looking Back, Looking Ahead" (American English, CEFR B1, about 39 minutes).
 * Week 10, Day 7 — B1 Graduation Capstone (Past, Present & Next Chapter across all 10 weeks).
 * 100% original text (~255 running words), American spelling, international names only (Mei-Ling Zhou, Samir Farouk).
 */
import type { LessonDefinition } from './types';

export const DAY_70: LessonDefinition = {
  id: 'day-70',
  day: 70,
  title: 'Looking Back, Looking Ahead',
  cardSubtitle: 'B1 Graduation Capstone · Weaving Past Reflections, Present Mastery & Future Chapters Across 10 Weeks',
  grammarTopic: 'B1 Graduation Capstone: Looking Back (Past & Present Perfect) + Looking Ahead (Future & Conditionals)',
  vocabLead: 'Inspiring B1 words for graduation ceremonies, earning certificates, personal breakthroughs, momentum, and embracing your next chapter. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'commencement', meaning: 'a formal graduation ceremony marking both a completion and a new beginning', example: 'Friends and our whole cohort gathered in the sunlit auditorium for the spring commencement.', audio: '/audio/day70/v0.mp3' },
    { word: 'certificate', meaning: 'an official printed or digital document confirming you finished a course', example: 'Samir felt genuinely proud when he received his B1 English certificate.', audio: '/audio/day70/v1.mp3' },
    { word: 'tribute', meaning: 'a warm short speech or gesture honoring someone’s effort and growth', example: 'Mei-Ling gave a heartfelt tribute to ten weeks of steady daily effort.', audio: '/audio/day70/v2.mp3' },
    { word: 'outlook', meaning: 'your attitude and expectations toward the future ahead of you', example: 'Completing seventy lessons completely transformed his outlook on international travel.', audio: '/audio/day70/v3.mp3' },
    { word: 'momentum', meaning: 'the steady forward energy you build by showing up day after day', example: 'If you keep this daily momentum alive, your fluency will keep growing.', audio: '/audio/day70/v4.mp3' },
    { word: 'breakthrough', meaning: 'an exciting moment when a difficult skill suddenly clicks into place', example: 'Speaking smoothly during a client roundtable was Samir’s biggest breakthrough.', audio: '/audio/day70/v5.mp3' },
    { word: 'articulate', meaning: 'able to express ideas smoothly, clearly, and confidently in speech', example: 'Graduates who used to whisper now sound warm, calm, and articulate at the podium.', audio: '/audio/day70/v6.mp3' },
    { word: 'stepping-stone', meaning: 'an achievement that helps you move forward to an even bigger goal', example: 'Every B1 milestone is a solid stepping-stone toward effortless real-world conversation.', audio: '/audio/day70/v7.mp3' },
    { word: 'pledge', meaning: 'a sincere personal promise to keep up a meaningful habit', example: 'Each graduate wrote a one-line pledge to speak English ten minutes every day.', audio: '/audio/day70/v8.mp3' },
    { word: 'embrace', meaning: 'to welcome a new challenge or chapter openly with curiosity', example: 'Once commencement ends, she plans to embrace local book clubs and travel talks.', audio: '/audio/day70/v9.mp3' },
  ],

  match: ['commencement', 'certificate', 'momentum', 'breakthrough', 'articulate', 'embrace'],
  matchMeaningOrder: ['breakthrough', 'embrace', 'commencement', 'articulate', 'certificate', 'momentum'],

  text: [
    {
      heading: null,
      text: 'Reaching Day 70 means you can look back at how far you have traveled, describe who you are today with clarity, and step into your next English chapter with real momentum.',
      audio: '/audio/day70/intro.mp3',
    },
    {
      heading: 'Mei-Ling Zhou, 30, adult-learning coordinator, Philadelphia',
      text: '\u201CEvery spring, I stand behind the wooden podium in our Philadelphia auditorium to host our ten-week commencement. Looking back, many graduates used to freeze whenever they had to speak aloud, and several had never given a presentation in English before enrolling. Over the past ten weeks, they have built daily momentum and have been practicing real conversations together until speaking felt natural. Right now, I am signing each earned certificate while our proud spring cohort sets up warm tea for our closing tribute. As soon as tonight\u2019s ceremony ends, our graduates are going to share a one-line pledge for their next stepping-stone. If they embrace everyday curiosity, their confident outlook will open doors everywhere.\u201D',
      audio: '/audio/day70/meiling.mp3',
    },
    {
      heading: 'Samir Farouk, 38, engineering team lead & B1 graduate, Raleigh',
      text: '\u201CTen weeks ago, I used to dread international calls because I thought my sentences sounded stiff. Before I joined this course, I had rarely practiced speaking aloud without reading notes. My real breakthrough arrived in Week 7 during a live roundtable in Raleigh: despite a tough question, I answered clearly and stayed calm. Since Day 1, I have completed every weekly checkpoint, and now I am used to expressing complex updates in an articulate voice. Tomorrow, once I frame my B1 certificate, I will keep my study pledge alive by joining a local engineering roundtable. If I protect twenty minutes a morning, this stepping-stone will carry my momentum straight into my next chapter.\u201D',
      audio: '/audio/day70/samir.mp3',
    },
  ],

  helpfulWords: [
    { word: 'podium', meaning: 'the raised stand a speaker stands behind while addressing a room' },
    { word: 'auditorium', meaning: 'the large seating hall where graduation speeches and events take place' },
    { word: 'cohort', meaning: 'a group of learners who begin and complete a course together' },
    { word: 'roundtable', meaning: 'a lively small-group discussion where every participant shares ideas equally' },
  ],

  trueFalse: [
    { statement: 'Before enrolling, several of Mei-Ling’s graduates had never given a presentation in English.', answer: true, why: '\u201CLooking back, many graduates used to freeze whenever they had to speak aloud, and several had never given a presentation in English before enrolling.\u201D' },
    { statement: 'Mei-Ling says graduates will write their one-line pledge before signing up for Week 1.', answer: false, why: '\u201CAs soon as tonight\u2019s ceremony ends, our graduates are going to share a one-line pledge for their next stepping-stone.\u201D' },
    { statement: 'Ten weeks ago, Samir used to dread international calls because he felt his sentences sounded stiff.', answer: true, why: '\u201CTen weeks ago, I used to dread international calls because I thought my sentences sounded stiff.\u201D' },
    { statement: 'Samir’s real breakthrough happened in Week 7 when he answered a tough question calmly during a roundtable in Raleigh.', answer: true, why: '\u201CMy real breakthrough arrived in Week 7 during a live roundtable in Raleigh: despite a tough question, I answered clearly and stayed calm.\u201D' },
    { statement: 'Once Samir frames his B1 certificate, he plans to stop practicing English completely.', answer: false, why: '\u201CTomorrow, once I frame my B1 certificate, I will keep my study pledge alive by joining a local engineering roundtable.\u201D' },
  ],

  choice: [
    {
      question: 'Who is setting up warm tea for the closing tribute in the Philadelphia auditorium?',
      options: [
        'The proud spring cohort of graduates.',
        'Engineering managers flying in from Raleigh.',
        'New students enrolling for Day 1.',
      ],
      answer: 0,
      why: '\u201CRight now, I am signing each earned certificate while our proud spring cohort sets up warm tea for our closing tribute.\u201D',
    },
    {
      question: 'How does Samir plan to keep his momentum moving into his next chapter?',
      options: [
        'By memorizing written scripts before every international phone call.',
        'By joining a local engineering roundtable and protecting twenty minutes each morning.',
        'By retaking Day 1 every Monday without speaking aloud.',
      ],
      answer: 1,
      why: '\u201C...I will keep my study pledge alive by joining a local engineering roundtable. If I protect twenty minutes a morning, this stepping-stone will carry my momentum straight into my next chapter.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: B1 Graduation Arc — Looking Back, Standing Strong & Looking Ahead',
    subtitle: 'Bring all ten weeks together in one confident story: trace where you began and how far you have come (Rule A), then launch your next chapter with sharp future forms and conditionals (Rule B).',
    visual: {
      kind: 'b1_graduation_arc',
      chapters: [
        { stage: '1 · Looking Back', tenses: 'used to + base · Past Simple · Past Perfect', example: 'I used to freeze and had rarely spoken aloud.', tone: 'blue' },
        { stage: '2 · Standing Here Today', tenses: 'Present Perfect (Cont.) · be used to + -ing', example: 'I have built momentum and am used to speaking.', tone: 'green' },
        { stage: '3 · Next Chapter Ahead', tenses: 'going to / will · once + Present · 1st Cond.', example: 'Once commencement ends, I’ll embrace new talks.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Before Day 1, I rarely spoke.', good: 'Before Day 1, I’d rarely spoken.' },
        { bad: 'I am used to speak aloud now.', good: 'I am used to speaking aloud now.' },
        { bad: 'Once ceremony will end, we clap.', good: 'Once it ends, we will celebrate.' },
        { bad: 'If I will keep going, I improve.', good: 'If I keep going, I’ll improve.' },
      ],
    },
    rules: {
      A: {
        title: 'Looking Back & Present Growth — Past Habits, Past Perfect, Present Perfect & Be Used To',
        formula: 'used to + base (old habit) · had + V3 (before starting) · have/has (+ been) + V3/-ing (ten-week growth) · am/is/are used to + V-ing (comfortable now)',
        examples: [
          'Ten weeks ago, I used to dread calls, and I had rarely practiced without notes.',
          'Since Day 1, our graduates have built steady momentum and have been practicing aloud.',
          'Now Samir is used to expressing complex updates in an articulate voice.',
        ],
        wrongHint: 'Rule A: use "used to + base" for old habits, "had + V3" for before a past start point, Present Perfect for growth up to today, and "be used to + -ing" for what feels natural now.',
        noticeWrongHint: 'Look again: sentences tracing past beginnings ("used to", "had + V3") and present progress ("have built", "am used to + -ing") belong to Rule A.',
      },
      B: {
        title: 'Looking Ahead — Future Plans, Future Time Clauses & Motivating Conditionals',
        formula: 'be going to / will + base  ·  once / as soon as / when + Present Simple (NO "will"!)  ·  If + Present Simple, will + base',
        examples: [
          'As soon as tonight’s ceremony ends, graduates are going to share a one-line pledge.',
          'Tomorrow, once I frame my certificate, I will join a local engineering roundtable.',
          'If you protect twenty minutes every morning, this stepping-stone will carry you far.',
        ],
        wrongHint: 'Rule B: express next-chapter plans with "going to / will", keep Present Simple (never "will") inside "once / as soon as / if" clauses, and put "will" in the main result clause!',
        noticeWrongHint: 'Look again: sentences looking forward with future plans ("going to / will"), future time clauses ("once / as soon as"), or conditionals ("If … , will …") belong to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Tell your full growth arc in three clean beats:',
        body: 'Beat 1 (Past): "Ten weeks ago I used to…" → Beat 2 (Present bridge): "Since then I have… and now I’m used to…" → Beat 3 (Future): "Once I finish, I’m going to…"',
      },
      {
        lead: 'Keep "will" out of "if", "when", "once", and "as soon as" clauses:',
        body: 'Say "Once I frame my certificate, I will join a roundtable" and "If they embrace curiosity, their outlook will shine"—never double "will" in both halves.',
      },
      {
        lead: 'You now own the entire CEFR B1 core toolkit:',
        body: 'Combining clean tense control, polite requests, passive clarity, advice modals, relative clauses, and zero fossil errors is exactly what makes an articulate B1 speaker stand out.',
      },
    ],
    highlightButton: 'Highlight past reflections, present growth & future plans in the text',
    highlightRegex:
      /\b(used to freeze|had never given|have built daily momentum|have been practicing|am signing|As soon as tonight[’']s ceremony ends|are going to share|If they embrace|will open|used to dread|had rarely practiced|have completed|am used to expressing|once I frame|will keep|If I protect|will carry)\b/g,
    noticePrompt: 'Which half of the graduation arc does each sentence express — Rule A (Looking Back & Present Growth) or Rule B (Looking Ahead)?',
    notice: [
      { sentence: 'Before enrolling, several graduates had never given a presentation in English.', rule: 'A' },
      { sentence: 'As soon as tonight’s ceremony ends, everyone is going to share a one-line pledge.', rule: 'B' },
      { sentence: 'Now Samir is used to expressing complex updates in an articulate voice.', rule: 'A' },
      { sentence: 'If I protect twenty minutes each morning, this stepping-stone will carry my momentum.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Before joining Week 1, Samir had rarely practiced speaking aloud without notes.', 'Before joining Week 1, Samir has rarely practiced speaking aloud without notes.'], answer: 0, rule: 'A' },
      { options: ['Now our graduates are used to express clear opinions at the podium.', 'Now our graduates are used to expressing clear opinions at the podium.'], answer: 1, rule: 'A' },
      { options: ['Once commencement will end tonight, our cohort is going to share a warm tribute.', 'Once commencement ends tonight, our cohort is going to share a warm tribute.'], answer: 1, rule: 'B' },
      { options: ['If you embrace everyday curiosity, your English momentum will keep growing.', 'If you will embrace everyday curiosity, your English momentum keeps growing.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Polish each graduation-speech sentence to B1 perfection',
    rewriteHint: 'Fix Past Perfect / Present Perfect / be used to + -ing (Rule A) or future time clauses / 1st conditionals (Rule B). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Ten weeks ago, I used to dreading every international conference call.', word: 'fix', answers: ['Ten weeks ago, I used to dread every international conference call.'], rule: 'A' },
      { sentence: 'Since Day 1, Mei-Ling’s students completed every weekly checkpoint.', word: 'fix', answers: ['Since Day 1, Mei-Ling’s students have completed every weekly checkpoint.', "Since Day 1, Mei-Ling's students have completed every weekly checkpoint."], rule: 'A' },
      { sentence: 'After ten weeks of practice, I am used to speak at our roundtable.', word: 'fix', answers: ['After ten weeks of practice, I am used to speaking at our roundtable.'], rule: 'A' },
      { sentence: 'As soon as the ceremony will finish, we will celebrate with warm tea.', word: 'fix', answers: ['As soon as the ceremony finishes, we will celebrate with warm tea.', "As soon as the ceremony finishes, we'll celebrate with warm tea."], rule: 'B' },
      { sentence: 'Once Samir will frame his certificate, he is going to join a local group.', word: 'fix', answers: ['Once Samir frames his certificate, he is going to join a local group.'], rule: 'B' },
      { sentence: 'If graduates will keep their daily pledge, their fluency will soar.', word: 'fix', answers: ['If graduates keep their daily pledge, their fluency will soar.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete the ten-week graduation arc cleanly',
    verbFormHint: 'Use the exact past, present-perfect, -ing, or future/conditional verb form.',
    verbForm: [
      { before: 'Before starting this course, several learners', hint: 'never / give · earlier past', after: 'a speech from a podium.', answers: ['had never given'], rule: 'A' },
      { before: 'Over the past ten weeks, our group', hint: 'build · up to now', after: 'remarkable daily momentum.', answers: ['has built', 'have built'], rule: 'A' },
      { before: 'Samir is completely used to', hint: 'share · -ing', after: 'clear updates at international roundtables now.', answers: ['sharing'], rule: 'A' },
      { before: 'As soon as tonight’s tribute', hint: 'end · future clause', after: ', graduates are going to sign the cohort book.', answers: ['ends'], rule: 'B' },
      { before: 'Once I earn my B1 certificate tomorrow, I', hint: 'embrace · future', after: 'a weekly neighborhood book club.', answers: ['will embrace', "'ll embrace", 'am going to embrace'], rule: 'B' },
      { before: 'If you', hint: 'protect · 1st cond', after: 'twenty quiet minutes each morning, your fluency will keep rising.', answers: ['protect'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the commencement interview reflections',
    questionsHint: 'Supply the natural reflection or future-chapter phrase.',
    questionsWrongHint: 'Check Rule A ("used to + base", "have + V3", "am used to + -ing") and Rule B ("once / if + Present Simple", "will / going to").',
    questions: [
      { before: 'How did you feel about speaking ten weeks ago? — I', hint: 'used to / hesitate', after: 'before every single phone call.', answers: ['used to hesitate'], answerLine: 'I used to hesitate before every single phone call.' },
      { before: 'How comfortable do you feel today? — Now I', hint: 'be used to / speak', after: 'aloud calmly in front of a group.', answers: ['am used to speaking', "'m used to speaking"], answerLine: 'Now I’m used to speaking aloud calmly in front of a group.' },
      { before: 'What will you do after tonight’s tribute? — Once commencement', hint: 'finish · present', after: ', I’m going to frame my certificate.', answers: ['finishes'], answerLine: 'Once commencement finishes, I’m going to frame my certificate.' },
      { before: 'How will you keep growing next month? — If I', hint: 'keep / pledge', after: ', my outlook will stay bright all year.', answers: ['keep my pledge', 'keep this pledge'], answerLine: 'If I keep my pledge, my outlook will stay bright all year.' },
    ],
    wordBank: ['commencement', 'certificate', 'momentum', 'breakthrough', 'articulate', 'embrace'],
    vocabGaps: [
      { before: 'Families filled the Philadelphia auditorium to celebrate the spring', after: '.', answers: ['commencement'] },
      { before: 'Receiving her signed B1', after: 'reminded her of every single morning lesson.', answers: ['certificate'] },
      { before: 'Showing up for twenty minutes daily builds unstoppable', after: '.', answers: ['momentum'] },
      { before: 'Handling an unexpected client question smoothly felt like a real', after: '.', answers: ['breakthrough'] },
      { before: 'By Week 10, shy learners sounded calm, thoughtful, and', after: 'at the podium.', answers: ['articulate'] },
      { before: 'Graduates pledged to', after: 'every chance to converse in English next year.', answers: ['embrace'] },
    ],
    order: [
      { words: ['speaking aloud', 'had rarely', 'Before enrolling,', 'Samir', 'practiced'], answer: ['Before enrolling,', 'Samir', 'had rarely', 'practiced', 'speaking aloud'], end: '.', rule: 'A' },
      { words: ['daily momentum', 'have built', 'Over ten weeks,', 'our graduates'], answer: ['Over ten weeks,', 'our graduates', 'have built', 'daily momentum'], end: '.', rule: 'A' },
      { words: ['we will', 'Once the', 'ceremony ends,', 'give a tribute'], answer: ['Once the', 'ceremony ends,', 'we will', 'give a tribute'], end: '.', rule: 'B' },
      { words: ['this stepping-stone', 'If you keep', 'your pledge,', 'will carry you far'], answer: ['If you keep', 'your pledge,', 'this stepping-stone', 'will carry you far'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Graduation Speech: Looking Back on 10 Weeks & Stepping Into Your Next Chapter',
    topicTitle: 'Looking Back on 10 Weeks & Stepping Into Your Next Chapter',
    goalSummary:
      'Deliver a proud, natural 3–5 turn graduation reflection with your AI coach! Trace where you started ten weeks ago, celebrate your biggest breakthrough today, and share your pledge for what comes next. Use at least 3 Day 70 forms — including BOTH Rule A (used to / Past Perfect / Present Perfect / be used to + -ing) AND Rule B (going to / will / once + Present / 1st Conditional) — plus 2 lesson words.',
    openingMessage:
      'Congratulations on reaching Day 70—your B1 Graduation Capstone! Let’s share a warm tribute to your ten weeks of hard work. Looking back to Day 1, what used to feel challenging for you, what breakthrough are you proudest of today, and what pledge will you embrace next?',
    openingAudio: '/audio/day70/coach_open.mp3',
    prompt: 'Reflect across all ten weeks using past & present-growth forms (Rule A) and future plans & conditionals (Rule B).',
    intent: 'future_goal',
    placeholder: 'Type or speak your reflection, e.g. Ten weeks ago I used to hesitate, since Day 1 I have built real momentum, and once I finish...',
    grammarRequirement: 'Use at least 3 capstone forms — including BOTH Rule A (Past / Present Perfect / be used to) AND Rule B (Future / Time Clauses / Conditionals).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Full B1 Graduation Arc',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'graduation-arc form',
    ideas: [
      'Ten weeks ago, I used to hesitate before speaking aloud, and I had never felt truly articulate in real conversations.',
      'Since Day 1, I have built steady momentum through daily practice, and now I am used to expressing complex ideas calmly.',
      'Once I celebrate this certificate, I am going to embrace weekly English roundtables—if I keep my pledge, this stepping-stone will take me far!',
    ],
    example:
      'Ten weeks ago, I used to freeze on live calls because I had rarely practiced speaking without notes. Since Day 1, I have built real momentum through every lesson, and today I am used to expressing my outlook in a calm, articulate voice—reaching my biggest breakthrough felt wonderful. Once commencement wraps up, I am going to embrace a local conversation roundtable, and if I keep my daily study pledge, this certificate will be an exciting stepping-stone!',
  },
};
