/**
 * Day 69 — "B1 Fossil-Error Detox Clinic" (American English, CEFR B1, about 39 minutes).
 * Week 10, Day 6 — Targeted Mastery of Top 12 A2→B1 Traps.
 * 100% original text (~255 running words), American spelling, international names only (Tessa Lind, Rohan Kulkarni).
 */
import type { LessonDefinition } from './types';

export const DAY_69: LessonDefinition = {
  id: 'day-69',
  day: 69,
  title: 'B1 Fossil-Error Detox Clinic',
  cardSubtitle: 'Language coaching & accuracy · Top 12 A2→B1 Traps (explain to me, since/for, despite, depend on, when + present, used to)',
  grammarTopic: 'B1 Fossil-Error Detox Clinic: Eliminating the Top 12 Stubborn A2→B1 Grammar Traps',
  vocabLead: 'Sharp B1 words for language-exchange coaching, self-correction, collocations, spotting blind spots, and automatic fluency. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'self-correct', meaning: 'to notice and fix your own speaking or writing slip right away', example: 'Listening to short voice memos helped Tessa self-correct within seconds.', audio: '/audio/day69/v0.mp3' },
    { word: 'rephrase', meaning: 'to express the same idea again using clearer or more natural words', example: 'If a sentence feels awkward, pause calmly and rephrase it simply.', audio: '/audio/day69/v1.mp3' },
    { word: 'collocation', meaning: 'two or more words that naturally go together in everyday English', example: '"Depend on" is a high-frequency collocation worth practicing aloud.', audio: '/audio/day69/v2.mp3' },
    { word: 'slip-up', meaning: 'a small, accidental mistake made while speaking or writing quickly', example: 'Nobody judges a small slip-up when you repair it smoothly and keep talking.', audio: '/audio/day69/v3.mp3' },
    { word: 'idiomatic', meaning: 'sounding natural and authentic to native speakers rather than word-for-word translated', example: 'Saying "explain it to me" sounds far more idiomatic than "explain me".', audio: '/audio/day69/v4.mp3' },
    { word: 'audit', meaning: 'a careful check of your own speech or writing to spot repeated patterns', example: 'Rohan runs a five-minute voice audit with each learner every Friday.', audio: '/audio/day69/v5.mp3' },
    { word: 'tune-up', meaning: 'a focused short practice check that keeps a skill sharp and smooth', example: 'One two-minute speaking tune-up beats rereading a grammar chart ten times.', audio: '/audio/day69/v6.mp3' },
    { word: 'paraphrase', meaning: 'to restate someone’s point in your own fresh words to check understanding', example: 'Ask your partner to paraphrase your tip so the right pattern sticks.', audio: '/audio/day69/v7.mp3' },
    { word: 'blind spot', meaning: 'a repeated mistake you stop noticing until someone points it out', example: 'Using "since" with durations was his biggest grammar blind spot.', audio: '/audio/day69/v8.mp3' },
    { word: 'automatic', meaning: 'happening smoothly and naturally without stopping to translate in your head', example: 'After three weeks of lively meetups, "used to" and "be used to" felt automatic.', audio: '/audio/day69/v9.mp3' },
  ],

  match: ['self-correct', 'rephrase', 'collocation', 'slip-up', 'blind spot', 'automatic'],
  matchMeaningOrder: ['slip-up', 'automatic', 'collocation', 'self-correct', 'blind spot', 'rephrase'],

  text: [
    {
      heading: null,
      text: 'Even confident B1 speakers carry a few stubborn A2 habits from word-for-word translation. Spotting your top twelve blind spots—and drilling clean repairs aloud—makes accurate, idiomatic English feel automatic.',
      audio: '/audio/day69/intro.mp3',
    },
    {
      heading: 'Tessa Lind, 34, language-exchange organizer, Austin',
      text: '\u201CFor four years, I have hosted a Tuesday language meetup in Austin where adults trade honest feedback over coffee. Despite busy work schedules, twenty regulars show up every week because progress depends on active speaking. Early on, even strong members had a classic blind spot: they would say \u2018explain me\u2019 instead of \u2018explain to me,\u2019 or ask for \u2018an advice\u2019 instead of \u2018some advice.\u2019 Now we start every table with a quick sticky note tune-up on one tricky collocation. When a speaker hears a tiny slip-up, they simply smile, rephrase it aloud, and paraphrase their partner\u2019s point. As soon as the clean habit becomes automatic, everyone sounds noticeably more idiomatic.\u201D',
      audio: '/audio/day69/tessa.mp3',
    },
    {
      heading: 'Rohan Kulkarni, 27, bilingual conversation coach, San Jose',
      text: '\u201CIn San Jose, I coach engineers who have lived in California for three years and want to retire stubborn grammar habits before big meetings. Every Thursday I suggest recording a sixty-second voice memo so we can audit recurring slips together. Usually the same traps appear: mixing \u2018since\u2019 with lengths of time, adding \u2018of\u2019 after \u2018despite,\u2019 putting \u2018will\u2019 after \u2018when,\u2019 or forgetting statement order in \u2018Do you know where it is?\u2019 We write each clean pair on one index card\u2014never long lists. At first, clients felt annoyed when they caught a slip-up, yet now they are used to self-correcting calmly. When they finish a ten-week cycle, clean English feels automatic.\u201D',
      audio: '/audio/day69/rohan.mp3',
    },
  ],

  helpfulWords: [
    { word: 'index card', meaning: 'a stiff lined paper card used for writing study prompts or speech notes' },
    { word: 'voice memo', meaning: 'a brief audio recording saved on your phone for listening back later' },
    { word: 'meetup', meaning: 'an informal local gathering for people who share a learning goal or interest' },
    { word: 'sticky note', meaning: 'a small adhesive paper square used to post quick reminders where you see them' },
  ],

  trueFalse: [
    { statement: 'Tessa has hosted her Tuesday language meetup in Austin for four years.', answer: true, why: '\u201CFor four years, I have hosted a Tuesday language meetup in Austin where adults trade honest feedback over coffee.\u201D' },
    { statement: 'Tessa’s meetup starts with rereading long grammar textbooks silently.', answer: false, why: '\u201CNow we start every table with a quick sticky note tune-up on one tricky collocation.\u201D' },
    { statement: 'Rohan suggests recording a sixty-second voice memo so clients can audit recurring slips together.', answer: true, why: '\u201CEvery Thursday I suggest recording a sixty-second voice memo so we can audit recurring slips together.\u201D' },
    { statement: 'Rohan writes long lists of twenty grammar rules on each index card.', answer: false, why: '\u201CWe write each clean pair on one index card\u2014never long lists.\u201D' },
    { statement: 'Rohan’s clients are now used to self-correcting calmly when they notice a slip-up.', answer: true, why: '\u201CAt first, clients felt annoyed when they caught a slip-up, yet now they are used to self-correcting calmly.\u201D' },
  ],

  choice: [
    {
      question: 'Which two classic blind spots did Tessa notice early on among strong members?',
      options: [
        'Saying "explain me" instead of "explain to me," and "an advice" instead of "some advice."',
        'Forgetting to bring sticky notes and arriving late for coffee.',
        'Confusing Austin street names with San Jose highways.',
      ],
      answer: 0,
      why: '\u201CEarly on, even strong members had a classic blind spot: they would say \u2018explain me\u2019 instead of \u2018explain to me,\u2019 or ask for \u2018an advice\u2019 instead of \u2018some advice.\u2019\u201D',
    },
    {
      question: 'Why does Rohan ask his San Jose clients to record a sixty-second voice memo?',
      options: [
        'To post it publicly on a coffee-shop bulletin board.',
        'So they can audit recurring grammar traps together and build clean index cards.',
        'Because his clients are not allowed to take written notes.',
      ],
      answer: 1,
      why: '\u201CEvery Thursday I suggest recording a sixty-second voice memo so we can audit recurring slips together... We write each clean pair on one index card...\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: B1 Fossil-Error Detox Clinic — Mastering the Top 12 A2→B1 Traps',
    subtitle: 'Retire the twelve most stubborn learner errors for good: fix verb/preposition/noun traps (Rule A) and time/linker/clause traps (Rule B).',
    visual: {
      kind: 'b1_detox_clinic',
      clusters: [
        { area: 'Verbs, Preps & Nouns', traps: ['explain to me', 'depend on', 'suggest + -ing', 'some advice / news'], tone: 'blue' },
        { area: 'Time & Linkers', traps: ['for 3 years / since May', 'despite + noun (no of!)', 'when + Present Simple', 'listen to / married to'], tone: 'green' },
        { area: 'Habits & Clauses', traps: ['used to + V / be used to -ing', 'bored vs. boring', 'know where it is', 'much / little + uncount.'], tone: 'amber' },
      ],
      watchOut: [
        { bad: 'Explain me this collocation.', good: 'Explain this to me.' },
        { bad: 'It depends of your routine.', good: 'It depends on your routine.' },
        { bad: 'Despite of rain, we met up.', good: 'Despite the rain, we met up.' },
        { bad: 'I live here since three years.', good: 'I’ve lived here for 3 years.' },
      ],
    },
    rules: {
      A: {
        title: 'Verb, Preposition & Uncountable-Noun Detox (Traps 1–6)',
        formula: 'explain (sth) to me · depend on · listen to · married to · suggest + V-ing · some advice / information (no "a/an" or "-s"!)',
        examples: [
          'Could you explain this collocation to me? (NEVER "explain me")',
          'Steady progress depends on active speaking, and I suggest recording a voice memo.',
          'Tessa gave me some helpful advice—not "an advice" or "advices"!',
        ],
        wrongHint: 'Rule A: check fixed verb-preposition pairs ("explain to", "depend on", "listen to", "married to"), "suggest + -ing" (never "suggest me to"), and uncountable nouns ("some advice/information").',
        noticeWrongHint: 'Look again: fixes involving verb objects/prepositions ("explain to me", "depend on", "suggest + -ing") or uncountable nouns ("some advice") belong to Rule A.',
      },
      B: {
        title: 'Time, Linker, Habit & Clause-Order Detox (Traps 7–12)',
        formula: 'for + duration / since + start (Pres. Perf.) · despite + noun (NO "of"!) · when + Present Simple · be used to + -ing · indirect Q = subject + verb',
        examples: [
          'I have lived in California for three years (NOT "I live here since three years").',
          'Despite busy schedules, everyone shows up, and when they finish, it feels automatic.',
          'Now they are used to self-correcting, and they ask, "Do you know where it is?"',
        ],
        wrongHint: 'Rule B: use "for" with durations (with Present Perfect!), drop "of" after "despite", keep Present Simple after "when/as soon as", add "-ing" after "be used to", and keep statement order in indirect questions.',
        noticeWrongHint: 'Look again: fixes involving "since/for", "despite", "when + present", "be used to + -ing", or indirect question word order belong to Rule B.',
      },
    },
    notes: [
      {
        lead: 'Never translate "explain" or "suggest" word for word:',
        body: 'Say "explain the rule to me" (NEVER "explain me the rule") and "suggest recording a memo" or "suggest that we record" (NEVER "suggest me to record").',
      },
      {
        lead: 'Keep "despite" and "in spite of" separate:',
        body: '"Despite" NEVER takes "of": write "Despite the rain" OR "In spite of the rain" (never "despite of"). And both take a noun or "-ing", not a full clause!',
      },
      {
        lead: 'Pair "for / since" with Present Perfect—not Present Simple:',
        body: 'To talk about a state starting in the past and continuing now, say "I have hosted this meetup for four years / since 2022" (NEVER "I host it since four years").',
      },
    ],
    highlightButton: 'Highlight fossil-error detox models in the text',
    highlightRegex:
      /\b(For four years, I have hosted|Despite busy work schedules|depends on|explain to me|some advice|As soon as the clean habit becomes|have lived in California for three years|suggest recording|Do you know where it is|felt annoyed|are used to self-correcting|When they finish)\b/g,
    noticePrompt: 'Which Detox Clinic lane repairs each sentence — Rule A (Verbs, Preps & Uncountable Nouns) or Rule B (Time, Linkers, Habits & Clause Order)?',
    notice: [
      { sentence: 'Progress depends on active speaking, and I suggest recording short voice memos.', rule: 'A' },
      { sentence: 'I have lived in San Jose for three years, and despite busy weeks I never miss our meetup.', rule: 'B' },
      { sentence: 'Could you explain that collocation to me and give me some honest advice?', rule: 'A' },
      { sentence: 'When you finish the tune-up, you will be used to self-correcting calmly.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Could you explain me this collocation before our tune-up?', 'Could you explain this collocation to me before our tune-up?'], answer: 1, rule: 'A' },
      { options: ['Rohan suggested recording a sixty-second voice memo every Thursday.', 'Rohan suggested me to record a sixty-second voice memo every Thursday.'], answer: 0, rule: 'A' },
      { options: ['Despite of his busy week, he joined the Austin language meetup.', 'Despite his busy week, he joined the Austin language meetup.'], answer: 1, rule: 'B' },
      { options: ['Tessa has hosted the Tuesday table for four years.', 'Tessa hosts the Tuesday table since four years.'], answer: 0, rule: 'B' },
    ],
    rewriteTitle: 'B · Detox each classic A2→B1 fossil error completely',
    rewriteHint: 'Spot the hidden trap in each line (preposition, uncountable noun, suggest, despite, since/for, when + present, or word order) and rewrite the full sentence cleanly.',
    rewrite: [
      { sentence: 'Please explain me why this phrase sounds more idiomatic.', word: 'fix', answers: ['Please explain to me why this phrase sounds more idiomatic.'], rule: 'A' },
      { sentence: 'Your speaking confidence depends of regular weekly practice.', word: 'fix', answers: ['Your speaking confidence depends on regular weekly practice.'], rule: 'A' },
      { sentence: 'My coach gave me an useful advice about my biggest blind spot.', word: 'fix', answers: ['My coach gave me some useful advice about my biggest blind spot.', 'My coach gave me useful advice about my biggest blind spot.'], rule: 'A' },
      { sentence: 'Despite of a tiny slip-up, she kept speaking with calm clarity.', word: 'fix', answers: ['Despite a tiny slip-up, she kept speaking with calm clarity.'], rule: 'B' },
      { sentence: 'I work in San Jose since three years and enjoy our meetups.', word: 'fix', answers: ['I have worked in San Jose for three years and enjoy our meetups.', "I've worked in San Jose for three years and enjoy our meetups."], rule: 'B' },
      { sentence: 'When I will finish my voice audit, I will make two index cards.', word: 'fix', answers: ['When I finish my voice audit, I will make two index cards.', "When I finish my voice audit, I'll make two index cards."], rule: 'B' },
    ],
    verbFormTitle: 'C · Repair each high-frequency trap in context',
    verbFormHint: 'Type the exact idiomatic word, preposition, or verb form.',
    verbForm: [
      { before: 'Real fluency depends', hint: 'preposition', after: 'practicing short conversations aloud every week.', answers: ['on'], rule: 'A' },
      { before: 'Rohan suggested', hint: 'listen · -ing', after: 'to a sixty-second voice memo after every meetup.', answers: ['listening'], rule: 'A' },
      { before: 'Could you explain that tricky collocation', hint: 'to + person', after: 'one more time?', answers: ['to me'], rule: 'A' },
      { before: 'Tessa has organized the Austin language table', hint: 'for / since', after: 'four years without missing a month.', answers: ['for'], rule: 'B' },
      { before: 'After two months of practice, our group is used to', hint: 'self-correct · -ing', after: 'calmly in mid-sentence.', answers: ['self-correcting'], rule: 'B' },
      { before: 'Do you know where the index card box', hint: 'be · indirect order', after: '?', answers: ['is'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the Detox Clinic coaching replies',
    questionsHint: 'Supply the clean B1 form that avoids the classic translation trap.',
    questionsWrongHint: 'Check Rule A ("explain to me", "suggest + -ing", "some advice") and Rule B ("despite + noun", "when + Present", "for + duration").',
    questions: [
      { before: 'What do you recommend for fixing slip-ups? — I', hint: 'suggest / audit · -ing', after: 'a one-minute voice memo every Friday.', answers: ['suggest auditing'], answerLine: 'I suggest auditing a one-minute voice memo every Friday.' },
      { before: 'Did she give you good tips? — Yes, she gave me', hint: 'some / advice', after: 'about sticky-note tune-ups.', answers: ['some advice', 'some helpful advice', 'some great advice'], answerLine: 'Yes, she gave me some helpful advice about sticky-note tune-ups.' },
      { before: 'How long have you coached in San Jose? — I have coached here', hint: 'for / three years', after: '.', answers: ['for three years'], answerLine: 'I have coached here for three years.' },
      { before: 'Did the rain stop the meetup? — No,', hint: 'despite / rain', after: ', twenty regulars still showed up.', answers: ['despite the rain'], answerLine: 'No, despite the rain, twenty regulars still showed up.' },
    ],
    wordBank: ['self-correct', 'rephrase', 'collocation', 'slip-up', 'blind spot', 'automatic'],
    vocabGaps: [
      { before: 'Hearing your own voice memo makes it much easier to', after: 'right away.', answers: ['self-correct'] },
      { before: 'When a long sentence tangles up, simply pause and', after: 'it cleanly.', answers: ['rephrase'] },
      { before: 'Learning "depend on" as one natural', after: 'prevents preposition slips.', answers: ['collocation'] },
      { before: 'Don’t freeze over a tiny', after: '—repair it calmly and keep chatting.', answers: ['slip-up'] },
      { before: 'A friendly coach can spot a recurring grammar', after: 'you no longer notice.', answers: ['blind spot'] },
      { before: 'After short daily tune-ups, accurate English begins to feel', after: '.', answers: ['automatic'] },
    ],
    order: [
      { words: ['this collocation', 'explain', 'to me', 'Could you'], answer: ['Could you', 'explain', 'this collocation', 'to me'], end: '?', rule: 'A' },
      { words: ['a voice memo', 'recording', 'Rohan', 'suggested'], answer: ['Rohan', 'suggested', 'recording', 'a voice memo'], end: '.', rule: 'A' },
      { words: ['we met up', 'Despite', 'for our tune-up', 'busy schedules,'], answer: ['Despite', 'busy schedules,', 'we met up', 'for our tune-up'], end: '.', rule: 'B' },
      { words: ['it becomes', 'When you', 'every day,', 'automatic', 'practice aloud'], answer: ['When you', 'practice aloud', 'every day,', 'it becomes', 'automatic'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Clinic: Auditing & Retiring Your Own Grammar Blind Spots',
    topicTitle: 'Auditing & Retiring Your Own Grammar Blind Spots',
    goalSummary:
      'Talk with your AI coach for 3–5 turns about which English traps used to trip you up, how you catch and self-correct them now, and what habits help accuracy become automatic. Use at least 3 clean Day 69 Detox structures — including BOTH Rule A (explain to / depend on / suggest + -ing / some advice) AND Rule B (for/since + Pres. Perf. / despite / when + present / be used to + -ing) — plus 2 lesson words.',
    openingMessage:
      'Welcome to our B1 Fossil-Error Detox Clinic! Everyone has two or three sneaky grammar traps they used to repeat. Which blind spot has been the trickiest for you—and what practical habit do you suggest using so clean English feels automatic?',
    openingAudio: '/audio/day69/coach_open.mp3',
    prompt: 'Share your own grammar blind spots and repair habits using clean Rule A and Rule B structures with zero traps.',
    intent: 'experience',
    placeholder: 'Type or speak cleanly, e.g. For months my biggest blind spot was "depend on", so I suggest recording a voice memo...',
    grammarRequirement: 'Use at least 3 clean Detox patterns — including BOTH Rule A (verb/prep/uncountable) AND Rule B (since-for/despite/when/used to).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Top 12 Detox patterns',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'clean Detox pattern',
    ideas: [
      'For a long time, my biggest blind spot was mixing "explain to me" and "depend on," so I practiced each collocation aloud.',
      'Despite busy evenings, I suggest recording a short voice memo so you can audit every slip-up and rephrase it cleanly.',
      'When I finish my daily index card tune-up, I feel used to self-correcting calmly until the right form becomes automatic.',
    ],
    example:
      'For the past two months, my biggest blind spot was saying "depends of" instead of "depends on," until a coach gave me some helpful advice and explained the collocation to me. Despite a busy schedule, I suggest recording a one-minute voice memo every Friday so you can audit each slip-up and rephrase it aloud. When I do a quick tune-up every day, I get used to self-correcting until natural English feels automatic.',
  },
};
