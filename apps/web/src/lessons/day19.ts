/**
 * Day 19 — "Even Though It Rained" (American English, B1, about 39 minutes).
 * Week 3, Day 5. 100% original text (~245 running words, B1 Preliminary length),
 * American spelling, international names only (Sujin Kim, Diego Herrera),
 * zero vocabulary or grammar overlap with Days 1–18.
 */
import type { LessonDefinition } from './types';

export const DAY19: LessonDefinition = {
  id: 'day-19',
  day: 19,
  title: 'Even Though It Rained',
  cardSubtitle: 'Unexpected hurdles & smart turns · Connectors (although / even though / however & because / because of / so)',
  grammarTopic: 'Connectors of Contrast, Reason & Result: although / even though / however & because / because of / so',
  vocabLead: 'Useful B1 words for handling surprises, finding practical solutions, and staying determined when plans shift. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'obstacle', meaning: 'a problem or difficulty that blocks your path or slows progress', example: 'The Portland marathon faced an unexpected obstacle before sunrise.', audio: '/audio/day19/v0.mp3' },
    { word: 'persist', meaning: 'to keep trying calmly even when things feel hard or slow', example: 'Filming street musicians taught Diego how to persist when gear fails.', audio: '/audio/day19/v1.mp3' },
    { word: 'unexpected', meaning: 'surprising because nobody planned or predicted it', example: 'Even though every shoot brings unexpected turns, calm teamwork helps.', audio: '/audio/day19/v2.mp3' },
    { word: 'switch', meaning: 'to change from one plan, route, or method to another', example: 'The lower bridge was closed, so Sujin had to switch to a hillside detour.', audio: '/audio/day19/v3.mp3' },
    { word: 'outcome', meaning: 'the final result of an effort, event, or decision', example: 'Although the team felt exhausted, the joyful outcome made them proud.', audio: '/audio/day19/v4.mp3' },
    { word: 'exhausted', meaning: 'extremely tired after long physical or mental effort', example: 'By late afternoon, Sujin and her volunteers felt completely exhausted.', audio: '/audio/day19/v5.mp3' },
    { word: 'determined', meaning: 'strongly decided to keep going until you reach your goal', example: 'Even though it rained all morning, every runner stayed determined.', audio: '/audio/day19/v6.mp3' },
    { word: 'solution', meaning: 'a practical answer or fix that solves a difficult problem', example: 'The wind ruined the outdoor audio, so the crew found a smart solution.', audio: '/audio/day19/v7.mp3' },
    { word: 'worthwhile', meaning: 'truly valuable and worth the time or hard work it takes', example: 'Seeing runners smile at the finish line made every wet hour worthwhile.', audio: '/audio/day19/v8.mp3' },
    { word: 'eventually', meaning: 'after a long wait or series of steps, in the end', example: 'The schedule felt chaotic at first; however, the film eventually won an award.', audio: '/audio/day19/v9.mp3' },
  ],

  match: ['obstacle', 'persist', 'unexpected', 'outcome', 'determined', 'worthwhile'],
  matchMeaningOrder: ['determined', 'worthwhile', 'obstacle', 'outcome', 'unexpected', 'persist'],

  text: [
    {
      heading: null,
      text: 'Real life rarely follows a neat script. When plans hit a surprise, B1 speakers connect ideas smoothly—showing contrast with "although", "even though", and "however", and linking cause and result with "because", "because of", and "so".',
      audio: '/audio/day19/intro.mp3',
    },
    {
      heading: 'Sujin Kim, 30, marathon organizer, Portland',
      text: '\u201CLast October, our city charity marathon faced an unexpected obstacle before sunrise. Because the river overflowed overnight, the lower bridge was closed to runners. We had only forty minutes before the starting horn, so my volunteers and I had to switch to a hillside detour fast. Although it rained steadily on the wet pavement all morning, almost two thousand runners stayed determined and refused to quit. Because of the slippery hills, nobody broke a speed record. However, every single runner smiled as they crossed the finish line. By late afternoon my whole team felt completely exhausted, yet the joyful outcome made every wet hour worthwhile!\u201D',
      audio: '/audio/day19/sujin.mp3',
    },
    {
      heading: 'Diego Herrera, 37, documentary filmmaker, San Francisco',
      text: '\u201CFilming an independent documentary about street musicians taught me how to persist when gear fails. Even though we tested our microphones twice at dawn, the coastal wind ruined our outdoor audio on day one. We couldn\u2019t re-shoot the parade because the festival only happens once a year, so we needed a creative solution right away. Because of the noise, we moved our interviews inside a quiet harbor caf\u00e9 nearby. The schedule felt chaotic at first. However, the warm indoor lighting looked even richer on camera, and eventually our film won an audience award. Even though every shoot brings surprises, calm teamwork always shapes a stronger story.\u201D',
      audio: '/audio/day19/diego.mp3',
    },
  ],

  helpfulWords: [
    { word: 'marathon', meaning: 'a long-distance running race, usually 26.2 miles (42 km)' },
    { word: 'detour', meaning: 'a different route used when the normal road or bridge is closed' },
    { word: 'pavement', meaning: 'the hard stone, concrete, or asphalt surface of a road or path' },
    { word: 'documentary', meaning: 'a non-fiction film that tells a true story about real people' },
  ],

  trueFalse: [
    { statement: 'Sujin’s marathon team switched to a hillside detour because the lower bridge was closed.', answer: true, why: '\u201CBecause the river overflowed overnight, the lower bridge was closed to runners. We had only forty minutes before the starting horn, so my volunteers and I had to switch to a hillside detour fast.\u201D' },
    { statement: 'Most runners gave up halfway through the Portland race because of the rain.', answer: false, why: '\u201CAlthough it rained steadily on the wet pavement all morning, almost two thousand runners stayed determined and refused to quit.\u201D' },
    { statement: 'Several runners broke speed records on the slippery hillside route.', answer: false, why: '\u201CBecause of the slippery hills, nobody broke a speed record.\u201D' },
    { statement: 'Diego’s crew had to move interviews indoors because coastal wind ruined their outdoor audio.', answer: true, why: '\u201CEven though we tested our microphones twice at dawn, the coastal wind ruined our outdoor audio on day one... Because of the noise, we moved our interviews inside a quiet harbor caf\u00e9 nearby.\u201D' },
    { statement: 'Diego’s documentary eventually won an audience award despite the chaotic first day.', answer: true, why: '\u201CHowever, the warm indoor lighting looked even richer on camera, and eventually our film won an audience award.\u201D' },
  ],

  choice: [
    {
      question: 'Why couldn’t Diego’s team re-shoot the street parade the next day?',
      options: [
        'Because the festival only happens once a year.',
        'Because the microphones were lost in the river.',
        'Because the harbor café refused to open.',
      ],
      answer: 0,
      why: '\u201CWe couldn\u2019t re-shoot the parade because the festival only happens once a year, so we needed a creative solution right away.\u201D',
    },
    {
      question: 'How did Sujin feel about the final outcome of the rainy marathon?',
      options: [
        'She regretted switching to the hillside detour.',
        'She felt exhausted, yet the joyful outcome made every wet hour worthwhile.',
        'She decided never to organize another charity race.',
      ],
      answer: 1,
      why: '\u201CBy late afternoon my whole team felt completely exhausted, yet the joyful outcome made every wet hour worthwhile!\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Connectors of Contrast, Reason & Result',
    subtitle: 'Link contrasting ideas cleanly with "although / even though / however", and show cause and effect with "because / because of / so"—without double-connecting one sentence.',
    visual: {
      kind: 'connectors_flow',
      contrastExample: 'Although it rained all morning, every runner finished.',
      howeverExample: 'Nobody broke a record. However, everyone smiled!',
      reasonExample: 'We stopped because it rained / because of the rain.',
      resultExample: 'The bridge closed, so we switched to a hillside detour.',
      watchOut: [
        { bad: 'Although it rained, but we ran', good: 'Although it rained, we ran' },
        { bad: 'Because of it was windy', good: 'Because it was windy' },
        { bad: 'It rained, however we ran', good: 'It rained. However, we ran' },
        { bad: 'Because I was tired, so I slept', good: 'Because I was tired, I slept' },
      ],
    },
    rules: {
      A: {
        title: 'Contrast Connectors — although / even though (same sentence) vs. However, (new sentence)',
        formula: 'Although / Even though + subject + verb, main clause  (NO "but"!)   ·   Sentence 1. However, Sentence 2.',
        examples: [
          'Although it rained steadily all morning, almost two thousand runners stayed determined.',
          'Even though we tested our microphones twice, the coastal wind ruined the audio.',
          'The schedule felt chaotic at first. However, the indoor lighting looked richer on camera.',
        ],
        wrongHint: 'Rule A: use "although / even though + subject + verb" WITHOUT "but" in the same sentence, or start a new sentence with "However,".',
        noticeWrongHint: 'Look again: "although", "even though", and "however" introduce a surprising contrast (Rule A).',
      },
      B: {
        title: 'Reason & Result — because + clause, because of + noun, and , so + result',
        formula: 'Reason: because + subject + verb  |  because of + noun    →    Result: cause, so + result  (NEVER "because … so"!)',
        examples: [
          'Because the river overflowed overnight, the lower bridge was closed.',
          'Because of the slippery hills, nobody broke a speed record.',
          'We had only forty minutes, so we had to switch to a hillside detour fast.',
        ],
        wrongHint: 'Rule B: use "because + subject + verb" or "because of + noun" for a reason, and ", so + clause" for a result—never put both "because" and "so" in one sentence.',
        noticeWrongHint: 'Look again: "because", "because of", and "so" connect a cause with its result (Rule B).',
      },
    },
    notes: [
      {
        lead: 'One connector per pair of clauses!',
        body: 'In English, never combine "Although … but …" or "Because … so …" in the same sentence. One connector already does the whole job!',
      },
      {
        lead: '"because" vs. "because of":',
        body: 'Follow "because" with a full clause (subject + verb): "because the wind was strong." Follow "because of" with a noun phrase (no verb): "because of the strong wind."',
      },
    ],
    highlightButton: 'Highlight connectors in the text',
    highlightRegex: /\b(Although|Even though|However|Because of|Because|because|so)\b/g,
    noticePrompt: 'Does each highlighted connector express Rule A (Contrast: although / even though / however) or Rule B (Reason or Result: because / because of / so)?',
    notice: [
      { sentence: 'Although it rained steadily all morning, almost two thousand runners stayed determined.', rule: 'A' },
      { sentence: 'Because of the slippery hills, nobody broke a speed record.', rule: 'B' },
      { sentence: 'The schedule felt chaotic at first. However, the indoor lighting looked richer.', rule: 'A' },
      { sentence: 'The lower bridge was closed, so Sujin switched to a hillside detour.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Although it rained steadily, but every runner finished.', 'Although it rained steadily, every runner finished.'], answer: 1, rule: 'A' },
      { options: ['We moved indoors because of the loud coastal wind.', 'We moved indoors because of the wind was loud.'], answer: 0, rule: 'B' },
      { options: ['Because the bridge flooded, so we took a detour.', 'The bridge flooded, so we took a detour.'], answer: 1, rule: 'B' },
      { options: ['The schedule felt chaotic. However, the film eventually won an award.', 'The schedule felt chaotic, however the film eventually won an award.'], answer: 0, rule: 'A' },
      { options: ['Even though we tested our mics twice, the wind ruined the audio.', 'Even though we tested our mics twice, but the wind ruined the audio.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the connector mistake in each sentence',
    rewriteHint: 'Remove double connectors ("although…but" / "because…so"), match "because" vs. "because of", and punctuate "However," as a new sentence. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Although the pavement was wet, but every runner persisted.', word: 'fix', answers: ['Although the pavement was wet, every runner persisted.'], rule: 'A' },
      { sentence: 'We switched the route because of the river overflowed overnight.', word: 'fix', answers: ['We switched the route because the river overflowed overnight.'], rule: 'B' },
      { sentence: 'Because the wind was loud, so Diego moved the interviews indoors.', word: 'fix', answers: ['Because the wind was loud, Diego moved the interviews indoors.', 'The wind was loud, so Diego moved the interviews indoors.'], rule: 'B' },
      { sentence: 'Even though the team felt exhausted, but the outcome was worthwhile.', word: 'fix', answers: ['Even though the team felt exhausted, the outcome was worthwhile.'], rule: 'A' },
      { sentence: 'Nobody broke a record because the slippery hills.', word: 'fix', answers: ['Nobody broke a record because of the slippery hills.'], rule: 'B' },
      { sentence: 'The first day looked chaotic, however the documentary eventually succeeded.', word: 'fix', answers: ['The first day looked chaotic. However, the documentary eventually succeeded.', 'The first day looked chaotic; however, the documentary eventually succeeded.'], rule: 'A' },
    ],
    verbFormTitle: 'C · Choose the right connector for each gap',
    verbFormHint: 'Use although, even though, however, because, because of, or so.',
    verbForm: [
      { before: '', hint: 'contrast · clause', after: 'it rained steadily on the pavement, two thousand runners stayed determined.', answers: ['Although', 'Even though'], rule: 'A' },
      { before: 'The lower bridge closed overnight,', hint: 'result', after: 'Sujin switched to a hillside detour.', answers: ['so'], rule: 'B' },
      { before: 'Diego couldn’t re-shoot the parade', hint: 'reason · clause', after: 'the festival only happens once a year.', answers: ['because'], rule: 'B' },
      { before: '', hint: 'reason · noun', after: 'the coastal wind, the crew moved inside a harbor café.', answers: ['Because of'], rule: 'B' },
      { before: 'The crew faced an unexpected obstacle.', hint: 'contrast · new sentence', after: ', they found a smart solution quickly.', answers: ['However'], rule: 'A' },
      { before: '', hint: 'strong contrast · clause', after: 'we checked our microphones twice, the outdoor audio failed.', answers: ['Even though', 'Although'], rule: 'A' },
    ],
    questionsTitle: 'D · Complete the short conversations with connectors',
    questionsHint: 'Read both speakers carefully and fill in because, because of, so, although / even though, or However.',
    questionsWrongHint: 'Check whether the second idea is a surprising contrast (although / even though / However) or a cause/result (because / because of / so).',
    questions: [
      { before: 'Why did Sujin change the marathon route? —', hint: 'reason · clause', after: 'the river flooded the lower bridge.', answers: ['Because'], answerLine: 'Because the river flooded the lower bridge.' },
      { before: 'Why did nobody set a speed record? —', hint: 'reason · noun', after: 'the slippery hillside detour.', answers: ['Because of'], answerLine: 'Because of the slippery hillside detour.' },
      { before: 'Did runners quit in the rain? — No!', hint: 'contrast · clause', after: 'they got soaked, everyone crossed the finish line.', answers: ['Although', 'Even though'], answerLine: 'Although / Even though they got soaked, everyone crossed the finish line.' },
      { before: 'Our tripod broke before the interview,', hint: 'result', after: 'we stacked books on a café table instead.', answers: ['so'], answerLine: 'Our tripod broke before the interview, so we stacked books on a café table instead.' },
      { before: 'The gear failed on day one.', hint: 'contrast · new sentence', after: ', the documentary eventually won an audience award.', answers: ['However'], answerLine: 'However, the documentary eventually won an audience award.' },
    ],
    wordBank: ['obstacle', 'persist', 'unexpected', 'outcome', 'determined', 'worthwhile'],
    vocabGaps: [
      { before: 'The flooded bridge was an', after: 'that nobody saw coming before sunrise.', answers: ['unexpected'] },
      { before: 'Facing a sudden', after: 'taught the volunteers how to stay calm under pressure.', answers: ['obstacle'] },
      { before: 'Good filmmakers learn to', after: 'even when weather ruins the original plan.', answers: ['persist'] },
      { before: 'Although the rain never stopped, the runners remained', after: 'to finish.', answers: ['determined'] },
      { before: 'Every wet hour felt', after: 'when smiling runners crossed the line.', answers: ['worthwhile'] },
      { before: 'After a stressful morning, the joyful', after: 'made the whole team cheer.', answers: ['outcome'] },
    ],
    order: [
      { words: ['every runner', 'Although', 'it rained,', 'stayed determined'], answer: ['Although', 'it rained,', 'every runner', 'stayed determined'], end: '.', rule: 'A' },
      { words: ['moved indoors', 'Because of', 'the noise,', 'the crew'], answer: ['Because of', 'the noise,', 'the crew', 'moved indoors'], end: '.', rule: 'B' },
      { words: ['we switched', 'The bridge closed,', 'so', 'to a detour'], answer: ['The bridge closed,', 'so', 'we switched', 'to a detour'], end: '.', rule: 'B' },
      { words: ['we found', 'Even though', 'it was unexpected,', 'a great solution'], answer: ['Even though', 'it was unexpected,', 'we found', 'a great solution'], end: '.', rule: 'A' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Overcoming an Unexpected Obstacle',
    topicTitle: 'Overcoming an Unexpected Obstacle',
    goalSummary:
      'Chat for 3–5 short turns about a time an unexpected obstacle changed your plans—how you switched to a creative solution and how the outcome turned out. Use at least 3 Day 19 connectors — including BOTH Rule A (Contrast: although / even though / however) AND Rule B (Reason or Result: because / because of / so) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s talk about handling surprises and turning setbacks into wins. First question: tell me about a time an unexpected obstacle changed your day—what happened, and how did you stay determined?',
    openingAudio: '/audio/day19/coach_open.mp3',
    prompt: 'Chat with your AI coach about overcoming an unexpected obstacle using connectors of contrast (although, even though, however) and reason/result (because, because of, so).',
    intent: 'opinion',
    placeholder: 'Type or speak a full sentence, e.g. Even though the rain caused an unexpected obstacle, we switched plans because we stayed determined…',
    grammarRequirement: 'Use at least 3 connectors — including BOTH Rule A (although / even though / however) AND Rule B (because / because of / so).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Connectors (contrast & cause)',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'connector',
    ideas: [
      'Even though an unexpected obstacle slowed us down, we stayed determined and persisted.',
      'Because of the heavy rain on the pavement, we had to switch to an indoor solution.',
      'I felt exhausted by evening, so I rested early; however, the final outcome was worthwhile.',
      'Although the schedule looked chaotic at first, everything eventually worked out because our team stayed calm.',
    ],
    example:
      'Last spring, my friends and I planned an outdoor bike ride, but we hit an unexpected obstacle when one bike tire went flat. Because the repair shop was already closed, we couldn’t fix it right away, so we switched to a walking tour instead. Even though we felt exhausted after hiking up steep hills, we stayed determined to reach the lookout point. Because of the sunny sky, the view was amazing. Our plan changed completely. However, the outcome eventually felt even more worthwhile!',
  },
};
