/**
 * Day 68 — "A Review Worth Reading" (American English, CEFR B1, about 39 minutes).
 * Week 10, Day 5 — Real-World B1 Scenario: Movies, Books & Culture.
 * 100% original text (~255 running words), American spelling, international names only (Amara Mensah, Lucas Lindqvist).
 */
import type { LessonDefinition } from './types';

export const DAY_68: LessonDefinition = {
  id: 'day-68',
  day: 68,
  title: 'A Review Worth Reading',
  cardSubtitle: 'Indie cinema, sculpture & poetry · -ed/-ing Reactions, So/Such, Relative Clauses & Natural Opinions',
  grammarTopic: 'Culture & Reviews Toolkit: -ed/-ing & So/Such + Relative Clauses & Balanced Opinions',
  vocabLead: 'Vivid B1 words for reviewing indie films, gallery sculptures, poetry collections, soundtracks, and plotlines. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'cinematography', meaning: 'the visual style, camera framing, and lighting of a film', example: 'The coastal cinematography was so crisp that every rainy scene felt painterly.', audio: '/audio/day68/v0.mp3' },
    { word: 'sculpture', meaning: 'a three-dimensional artwork shaped from stone, wood, metal, or bronze', example: 'That cedar sculpture, which sits on a pale oak pedestal, draws quiet crowds.', audio: '/audio/day68/v1.mp3' },
    { word: 'stanza', meaning: 'a grouped set of lines forming one section of a poem', example: 'The closing stanza left the entire café room deeply moved.', audio: '/audio/day68/v2.mp3' },
    { word: 'soundtrack', meaning: 'the recorded music that accompanies scenes in a movie or play', example: 'It had such a gentle acoustic soundtrack that the ending lingered for days.', audio: '/audio/day68/v3.mp3' },
    { word: 'plotline', meaning: 'the main chain of events that moves a story forward from start to finish', example: 'Although the opening feels slow, the main plotline turns truly gripping.', audio: '/audio/day68/v4.mp3' },
    { word: 'gripping', meaning: 'holding your full attention so tightly that you cannot look away', example: 'Amara watched a gripping indie mystery at a Sunday matinee.', audio: '/audio/day68/v5.mp3' },
    { word: 'understated', meaning: 'quiet and subtle in style rather than loud or showy', example: 'I prefer an understated performance to loud special effects.', audio: '/audio/day68/v6.mp3' },
    { word: 'critique', meaning: 'a thoughtful written or spoken review weighing a work’s strengths and flaws', example: 'A fair critique explains why a film moved you instead of just giving stars.', audio: '/audio/day68/v7.mp3' },
    { word: 'protagonist', meaning: 'the central character whose choices drive a movie or novel', example: 'The protagonist, whose past stays mysterious, wins viewers over slowly.', audio: '/audio/day68/v8.mp3' },
    { word: 'thought-provoking', meaning: 'sparking deep questions and lingering in your mind long afterward', example: 'Everyone left the gallery feeling intrigued by the thought-provoking sculptures.', audio: '/audio/day68/v9.mp3' },
  ],

  match: ['cinematography', 'sculpture', 'stanza', 'plotline', 'gripping', 'critique'],
  matchMeaningOrder: ['gripping', 'stanza', 'critique', 'cinematography', 'plotline', 'sculpture'],

  text: [
    {
      heading: null,
      text: 'Writing or speaking a memorable review takes more than saying "good" or "boring." Pairing vivid -ed/-ing reactions and so/such emphasis with clean relative clauses lets you explain art, books, and movies like a confident B1 critic.',
      audio: '/audio/day68/intro.mp3',
    },
    {
      heading: 'Amara Mensah, 33, independent-film reviewer, Atlanta',
      text: '\u201CLast Saturday I attended a quiet afternoon matinee at an Atlanta theater where indie directors screen debut films. The drama had such a gripping plotline that nobody in the front row touched a phone. Personally, I was impressed by the cinematography, which used warm window light rather than flash. In my view, the understated acoustic soundtrack matched a protagonist whose careful silence spoke louder than speeches. Even though one middle scene felt slightly drawn out, overall it was so thought-provoking that viewers stayed afterward to compare notes. When I write a critique, I never spoil endings\u2014I share why the story left me genuinely moved.\u201D',
      audio: '/audio/day68/amara.mp3',
    },
    {
      heading: 'Lucas Lindqvist, 29, poetry-night host, Burlington',
      text: '\u201CEvery Friday in Burlington, I host a reading evening inside a small art space where a bronze sculpture stands beside a sunlit pedestal. Last week we invited a poet whose recent anthology explores winter train journeys across Vermont. Her opening stanza was so understated and vivid that the audience sat completely captivated. Honestly, she read with such calm warmth that even first-time guests who felt nervous about poetry looked thrilled by the end. Afterward, a lively critique circle formed by the table. To be fair, one poem sounded dense at first, yet the final lines, which echoed a distant train whistle, felt deeply thought-provoking.\u201D',
      audio: '/audio/day68/lucas.mp3',
    },
  ],

  helpfulWords: [
    { word: 'matinee', meaning: 'an afternoon movie screening or theater performance' },
    { word: 'pedestal', meaning: 'the solid base or stand that holds up a statue or sculpture' },
    { word: 'anthology', meaning: 'a published book collecting poems or short stories by several authors' },
    { word: 'indie', meaning: 'created by an independent artist or small studio outside major corporations' },
  ],

  trueFalse: [
    { statement: 'Amara attended an afternoon matinee in Atlanta at a theater where indie directors screen debut films.', answer: true, why: '\u201CLast Saturday I attended a quiet afternoon matinee at an Atlanta theater where indie directors screen debut films.\u201D' },
    { statement: 'Amara felt that the film’s protagonist relied on loud speeches rather than quiet silence.', answer: false, why: '\u201CIn my view, the understated acoustic soundtrack matched a protagonist whose careful silence spoke louder than speeches.\u201D' },
    { statement: 'When Amara writes a critique, she carefully avoids spoiling movie endings.', answer: true, why: '\u201CWhen I write a critique, I never spoil endings\u2014I share why the story left me genuinely moved.\u201D' },
    { statement: 'The poet Lucas invited in Burlington wrote an anthology about winter train journeys across Vermont.', answer: true, why: '\u201CLast week we invited a poet whose recent anthology explores winter train journeys across Vermont.\u201D' },
    { statement: 'First-time poetry guests in Burlington left Lucas’s evening feeling bored.', answer: false, why: '\u201CHonestly, she read with such calm warmth that even first-time guests who felt nervous about poetry looked thrilled by the end.\u201D' },
  ],

  choice: [
    {
      question: 'What balanced criticism did Amara mention inside her positive film review?',
      options: [
        'She noted that one middle scene felt slightly drawn out.',
        'She disliked the acoustic soundtrack completely.',
        'She thought the cinematography used too many bright flashes.',
      ],
      answer: 0,
      why: '\u201CEven though one middle scene felt slightly drawn out, overall it was so thought-provoking that viewers stayed afterward to compare notes.\u201D',
    },
    {
      question: 'What did the final lines of the dense Vermont poem echo?',
      options: [
        'Footsteps around a bronze pedestal.',
        'A distant train whistle.',
        'Applause at a Saturday movie matinee.',
      ],
      answer: 1,
      why: '\u201CTo be fair, one poem sounded dense at first, yet the final lines, which echoed a distant train whistle, felt deeply thought-provoking.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Culture & Reviews Toolkit — -ed/-ing, So/Such & Relative Clauses',
    subtitle: 'Give a review real polish: separate -ed feelings from -ing qualities plus so/such emphasis (Rule A), and pack clean extra detail into relative clauses and balanced opinions (Rule B).',
    visual: {
      kind: 'culture_reviews_toolkit',
      cards: [
        { angle: '-ed Feeling vs. -ing Quality', grammar: 'moved / thrilled (person) · gripping (work)', example: 'The gripping plotline left me deeply moved.', tone: 'blue' },
        { angle: 'So vs. Such Emphasis', grammar: 'so + adj + that · such (a) + adj + noun + that', example: 'It had such a gripping plotline that nobody moved.', tone: 'green' },
        { angle: 'Relative Clauses & Opinions', grammar: 'who / whose / where / , which + balanced frame', example: 'A poet whose anthology explores winter trains.', tone: 'amber' },
      ],
      watchOut: [
        { bad: 'The film was so a gripping tale.', good: 'It was such a gripping tale.' },
        { bad: 'I felt very gripping by it.', good: 'I felt gripped / fascinated by it.' },
        { bad: 'The song, that I loved, was soft.', good: 'The song, which I loved, shone.' },
        { bad: 'A director who film won awards.', good: 'A director whose film won awards.' },
      ],
    },
    rules: {
      A: {
        title: 'Vivid Reactions (-ed vs. -ing) & Result Emphasis (So vs. Such … That)',
        formula: '-ing (describes the film/poem) vs. -ed (describes the viewer)  ·  so + adj + that  ·  such (a/an) + adj + noun + that',
        examples: [
          'The cinematography was so crisp that every rainy street looked painterly.',
          'The drama had such a gripping plotline that nobody touched a phone.',
          'Even nervous newcomers looked thrilled by the thought-provoking stanza.',
        ],
        wrongHint: 'Rule A: use "-ing" for what causes a reaction, "-ed" for how a person feels; put "so" before a bare adjective and "such (a/an)" before an adjective + noun!',
        noticeWrongHint: 'Look again: sentences using "-ed/-ing" reactions or "so / such … that" emphasis follow Rule A.',
      },
      B: {
        title: 'Relative Clauses (Who / Which / Whose / Where) & Balanced Opinion Frames',
        formula: 'who (person) · whose (possession) · where (place) · , which (non-defining extra info—NEVER ", that"!)  ·  In my view / To be fair / Overall',
        examples: [
          'We visited a theater where indie directors screen debut films.',
          'The protagonist, whose quiet choices drove the story, felt completely real.',
          'To be fair, one scene ran slow, yet the cinematography, which used window light, shone.',
        ],
        wrongHint: 'Rule B: use "whose" for possession ("a poet whose anthology…"), "where" for places, and ", which" (NEVER ", that") after a comma for extra non-defining detail.',
        noticeWrongHint: 'Look again: sentences weaving in extra details with "who / whose / where / , which" or balanced review phrases ("In my view / To be fair") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Check whether a noun follows before choosing "so" or "such":',
        body: 'No noun → "so understated that…" · Singular countable noun → "such a gripping plotline that…" · Uncountable/plural noun → "such calm warmth that…" (NO "a"!).',
      },
      {
        lead: 'Never use "that" after a comma in a non-defining relative clause:',
        body: 'Write "the cinematography, which used natural light," (NOT ", that used natural light"). Commas protect extra bonus information.',
      },
      {
        lead: 'Sound credible by pairing praise with a gentle concession:',
        body: 'Frames like "To be fair, one scene felt slow, yet overall…" or "In my view, what stood out most was…" make your critique sound mature and persuasive.',
      },
    ],
    highlightButton: 'Highlight -ed/-ing, so/such, relative clauses & opinion frames in the text',
    highlightRegex:
      /\b(where indie directors screen|such a gripping plotline that|was impressed|which used warm window light|In my view|whose careful silence|so thought-provoking that|genuinely moved|where a bronze sculpture stands|whose recent anthology|so understated and vivid that|such calm warmth that|who felt nervous|looked thrilled|To be fair|which echoed a distant train whistle)\b/g,
    noticePrompt: 'Which reviewing craft does each line showcase — Rule A (-ed/-ing & so/such) or Rule B (Relative Clauses & Balanced Opinions)?',
    notice: [
      { sentence: 'The drama had such a gripping plotline that nobody touched a phone.', rule: 'A' },
      { sentence: 'We invited a poet whose recent anthology explores winter train journeys.', rule: 'B' },
      { sentence: 'Even first-time guests looked thrilled by the thought-provoking stanza.', rule: 'A' },
      { sentence: 'I loved the cinematography, which used soft window light instead of flash.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['It was so a gripping movie that nobody checked the time.', 'It was such a gripping movie that nobody checked the time.'], answer: 1, rule: 'A' },
      { options: ['The audience felt genuinely moved by the understated closing stanza.', 'The audience felt genuinely moving by the understated closing stanza.'], answer: 0, rule: 'A' },
      { options: ['We visited a Burlington art space where a bronze sculpture stands.', 'We visited a Burlington art space which a bronze sculpture stands.'], answer: 0, rule: 'B' },
      { options: ['Her acoustic soundtrack, that played softly at dusk, felt unforgettable.', 'Her acoustic soundtrack, which played softly at dusk, felt unforgettable.'], answer: 1, rule: 'B' },
    ],
    rewriteTitle: 'B · Fix the culture-review grammar mistake in each line',
    rewriteHint: 'Check "-ed/-ing", "so vs. such (a)", "whose/where", and ", which" after commas. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'The indie drama had so a gripping plotline that everyone stayed quiet.', word: 'fix', answers: ['The indie drama had such a gripping plotline that everyone stayed quiet.'], rule: 'A' },
      { sentence: 'She read with such a calm warmth that the whole room relaxed.', word: 'fix', answers: ['She read with such calm warmth that the whole room relaxed.'], rule: 'A' },
      { sentence: 'First-time guests looked very thrilling by the end of the reading.', word: 'fix', answers: ['First-time guests looked very thrilled by the end of the reading.', 'First-time guests looked thrilled by the end of the reading.'], rule: 'A' },
      { sentence: 'We met a sculptor who bronze statue stands on the oak pedestal.', word: 'fix', answers: ['We met a sculptor whose bronze statue stands on the oak pedestal.'], rule: 'B' },
      { sentence: 'The cinematography, that used natural light, made Atlanta look magical.', word: 'fix', answers: ['The cinematography, which used natural light, made Atlanta look magical.'], rule: 'B' },
      { sentence: 'That downtown theater is the place which indie directors show debut films.', word: 'fix', answers: ['That downtown theater is the place where indie directors show debut films.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each critique line with the exact review form',
    verbFormHint: 'Fill in "so / such / such a", the "-ed/-ing" adjective, or the right relative pronoun.',
    verbForm: [
      { before: 'The opening stanza was', hint: 'so / such', after: 'understated and clear that the room fell completely silent.', answers: ['so'], rule: 'A' },
      { before: 'The debut film had', hint: 'so / such a', after: 'memorable acoustic soundtrack that I bought it afterward.', answers: ['such a'], rule: 'A' },
      { before: 'Amara felt genuinely', hint: 'impress · -ed/-ing', after: 'by the protagonist’s quiet dignity.', answers: ['impressed'], rule: 'A' },
      { before: 'Lucas invited a Vermont poet', hint: 'possession · relative', after: 'latest anthology celebrates winter rail travel.', answers: ['whose'], rule: 'B' },
      { before: 'The cedar sculpture,', hint: 'extra info · relative', after: 'rests on a pale oak pedestal, draws dozens of sketchers.', answers: ['which'], rule: 'B' },
      { before: 'Atlanta has a cozy neighborhood theater', hint: 'place · relative', after: 'afternoon matinees always end with Q&A talks.', answers: ['where'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the balanced film and poetry review dialogues',
    questionsHint: 'Add the natural emphasis phrase, reaction adjective, or relative clause chunk.',
    questionsWrongHint: 'Check Rule A ("so + adj", "such (a) + adj + noun", "-ed/-ing") and Rule B ("whose / where / , which").',
    questions: [
      { before: 'How good was the indie film? — It had', hint: 'such a / gripping plotline', after: 'that nobody glanced at a watch.', answers: ['such a gripping plotline'], answerLine: 'It had such a gripping plotline that nobody glanced at a watch.' },
      { before: 'Did the poem leave you bored? — Not at all! The closing lines were deeply', hint: 'thought-provoking · -ing', after: '.', answers: ['thought-provoking'], answerLine: 'Not at all! The closing lines were deeply thought-provoking.' },
      { before: 'Which writer spoke last Friday? — The poet', hint: 'whose / anthology', after: 'focuses on winter train rides.', answers: ['whose anthology', 'whose recent anthology'], answerLine: 'The poet whose anthology focuses on winter train rides.' },
      { before: 'What stood out visually? — The cinematography,', hint: 'which / use · past', after: 'warm natural light in every scene.', answers: ['which used'], answerLine: 'The cinematography, which used warm natural light in every scene.' },
    ],
    wordBank: ['cinematography', 'sculpture', 'stanza', 'plotline', 'gripping', 'critique'],
    vocabGaps: [
      { before: 'Soft natural lighting gave the indie film extraordinary', after: '.', answers: ['cinematography'] },
      { before: 'A hand-carved wooden', after: 'stood quietly on an oak pedestal near the window.', answers: ['sculpture'] },
      { before: 'Everyone paused to admire the rhythm of the poem’s closing', after: '.', answers: ['stanza'] },
      { before: 'Even without loud action scenes, the family', after: 'kept viewers curious.', answers: ['plotline'] },
      { before: 'The courtroom mystery was so', after: 'that I finished the book in two evenings.', answers: ['gripping'] },
      { before: 'Amara’s thoughtful', after: 'balanced warm praise with one fair suggestion.', answers: ['critique'] },
    ],
    order: [
      { words: ['so understated', 'that everyone', 'The closing stanza', 'felt moved', 'was'], answer: ['The closing stanza', 'was', 'so understated', 'that everyone', 'felt moved'], end: '.', rule: 'A' },
      { words: ['a gripping plotline', 'The indie movie', 'had such', 'that nobody left'], answer: ['The indie movie', 'had such', 'a gripping plotline', 'that nobody left'], end: '.', rule: 'A' },
      { words: ['whose anthology', 'We met', 'a poet', 'explores winter trains'], answer: ['We met', 'a poet', 'whose anthology', 'explores winter trains'], end: '.', rule: 'B' },
      { words: ['which echoed', 'a distant train,', 'The final lines,', 'felt unforgettable'], answer: ['The final lines,', 'which echoed', 'a distant train,', 'felt unforgettable'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Roundtable: Recommending a Movie, Book, or Artwork',
    topicTitle: 'Recommending a Movie, Book, or Artwork',
    goalSummary:
      'Give a vivid, balanced 3–5 turn review of a movie, book, poem, or artwork you remember clearly. Use at least 3 Day 68 forms — including BOTH Rule A (-ed/-ing reactions & so/such … that) AND Rule B (relative clauses with who/whose/where/, which & balanced opinion frames) — plus 2 lesson words.',
    openingMessage:
      'Hi! Imagine you are recommending a memorable film, book, poem, or gallery artwork to a friend. What is it about, why did it move or intrigue you, and is there one small detail you’d critique fairly?',
    openingAudio: '/audio/day68/coach_open.mp3',
    prompt: 'Review a movie, book, or artwork using -ed/-ing & so/such (Rule A) and relative clauses + balanced opinions (Rule B).',
    intent: 'opinion',
    placeholder: 'Type or speak your review, e.g. It had such a gripping plotline that I stayed captivated, and the cinematography, which used natural light...',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (-ed/-ing / so-such) AND Rule B (relative clauses & balanced opinions).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Culture review toolkit',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'review structure',
    ideas: [
      'Last month I saw an indie film whose cinematography was so understated that every quiet frame felt unforgettable.',
      'It had such a gripping plotline and acoustic soundtrack that I left the matinee deeply moved and intrigued.',
      'To be fair, the protagonist’s backstory starts slowly, yet overall it is a thought-provoking story, which I recommend warmly.',
    ],
    example:
      'Recently I watched an indie film at a Sunday matinee whose protagonist stays quiet yet unforgettable. It had such a gripping plotline that I felt completely captivated from the first scene, and the cinematography, which relied on natural rain light, looked extraordinary. To be fair, one early dialogue dragged slightly, yet overall it was so thought-provoking that I shared a glowing critique with friends.',
  },
};
