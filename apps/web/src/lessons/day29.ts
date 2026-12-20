/**
 * Day 29 — "You Must Have Left It on the Train" (American English, B1, about 39 minutes).
 * Week 5, Day 1. 100% original text (~255 running words, upper-B1 length),
 * American spelling, international names only (Naomi Reed, Farid Mansour).
 */
import type { LessonDefinition } from './types';

export const DAY29: LessonDefinition = {
  id: 'day-29',
  day: 29,
  title: 'You Must Have Left It on the Train',
  cardSubtitle: 'Lost items & smart hindsight · Modals of Past Deduction (must / might / can’t have + V3) & Past Regret (should / shouldn’t have + V3)',
  grammarTopic: 'Modals of Past Deduction (must / might / could / can’t have + V3) & Past Regret (should / shouldn’t have + V3)',
  vocabLead: 'Sharp B1 words for piecing together what happened, owning up to small slip-ups, and learning from hindsight. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'regret', meaning: 'a feeling of wishing you had acted differently in a past moment', example: 'Farid felt a wave of regret when he realized his extra battery was still at home.', audio: '/audio/day29/v0.mp3' },
    { word: 'hindsight', meaning: 'clear understanding of a mistake or situation only after it has happened', example: 'In hindsight, I should have checked every zipper before stepping off the train.', audio: '/audio/day29/v1.mp3' },
    { word: 'assume', meaning: 'to believe something is true without checking the facts first', example: 'Never assume a missing briefcase is gone forever until you call the station desk.', audio: '/audio/day29/v2.mp3' },
    { word: 'misplace', meaning: 'to put an item in the wrong spot and temporarily forget where it is', example: 'Even organized commuters misplace a scarf or lanyard on a hectic morning.', audio: '/audio/day29/v3.mp3' },
    { word: 'double-check', meaning: 'to inspect something a second time carefully to be completely sure', example: 'I should have paused to double-check my camera bag before the reception began.', audio: '/audio/day29/v4.mp3' },
    { word: 'obvious', meaning: 'clear and easy to see or understand from the clues right in front of you', example: 'Once we saw the muddy footprint, the explanation became obvious.', audio: '/audio/day29/v5.mp3' },
    { word: 'fault', meaning: 'responsibility for a mistake, problem, or unfortunate outcome', example: 'Farid admitted the dead battery was his own fault, not his assistant’s.', audio: '/audio/day29/v6.mp3' },
    { word: 'careless', meaning: 'not paying enough attention, leading to avoidable mistakes', example: 'Tossing a fragile lens into an open pocket was a careless move.', audio: '/audio/day29/v7.mp3' },
    { word: 'prevent', meaning: 'to stop a problem or accident from happening before it starts', example: 'A five-second checklist can prevent hours of stress later.', audio: '/audio/day29/v8.mp3' },
    { word: 'admit', meaning: 'to say honestly that you made a mistake or that something is true', example: 'It is much easier to admit an error quickly and fix it right away.', audio: '/audio/day29/v9.mp3' },
  ],

  match: ['hindsight', 'misplace', 'double-check', 'obvious', 'careless', 'prevent'],
  matchMeaningOrder: ['obvious', 'prevent', 'hindsight', 'careless', 'misplace', 'double-check'],

  text: [
    {
      heading: null,
      text: 'When something goes missing or a plan slips sideways, English speakers become detectives of the past. Using "must have", "might have", and "can’t have" lets you weigh past clues, while "should have" and "shouldn’t have" help you reflect with honest hindsight.',
      audio: '/audio/day29/intro.mp3',
    },
    {
      heading: 'Naomi Reed, 33, lost-and-found specialist, Boston',
      text: '\u201CEvery weekday at South Station, panicked commuters hurry to my counter after they misplace a coat, a wallet, or a leather briefcase. People often assume a stranger took their item, yet the real clue is usually obvious. Last Tuesday, a violinist rushed in without his ID lanyard or sheet music. His train had just arrived from Providence, so I told him, \u2018You must have left it on the train—it can’t have vanished from your locked locker, and it might have slipped beneath your seat.\u2019 Twenty minutes later, a conductor walked in holding the folder! The musician laughed and said, \u2018I should have slowed down to double-check my row, and I shouldn’t have sprinted for the escalator.\u2019 One calm pause can prevent so much worry.\u201D',
      audio: '/audio/day29/naomi.mp3',
    },
    {
      heading: 'Farid Mansour, 36, event photographer, Detroit',
      text: '\u201CAs an event photographer in Detroit, I hate feeling regret after an important shoot. Last month at a charity gala, my wide-angle lens stayed crisp, yet my main camera went dark right before the speeches! At first I thought the charger could have failed overnight, then I checked the wall outlet at home and had to admit it was my own fault. I hadn’t plugged the cord in, so the spare battery can’t have charged at all! That careless slip taught me a lesson in hindsight: I should have tested every pack the night before, and I shouldn’t have trusted my memory alone. Luckily, a colleague lent me a backup, and now I double-check my kit twice.\u201D',
      audio: '/audio/day29/farid.mp3',
    },
  ],

  helpfulWords: [
    { word: 'briefcase', meaning: 'a flat, structured work bag used to carry laptops, folders, and documents' },
    { word: 'lens', meaning: 'the curved glass piece on the front of a camera that focuses light and images' },
    { word: 'battery', meaning: 'a rechargeable power cell that runs a camera, phone, or flashlight' },
    { word: 'lanyard', meaning: 'a woven neck strap used to hold a work badge, transit card, or keys' },
  ],

  trueFalse: [
    { statement: 'Naomi tells commuters that missing items at South Station are almost always stolen by strangers.', answer: false, why: '\u201CPeople often assume a stranger took their item, yet the real clue is usually obvious.\u201D' },
    { statement: 'A conductor returned the violinist’s missing folder about twenty minutes after he visited Naomi’s counter.', answer: true, why: '\u201CTwenty minutes later, a conductor walked in holding the folder!\u201D' },
    { statement: 'The violinist wished he had slowed down to double-check his row instead of sprinting for the escalator.', answer: true, why: '\u201CThe musician laughed and said, \u2018I should have slowed down to double-check my row, and I shouldn’t have sprinted for the escalator.\u2019\u201D' },
    { statement: 'Farid’s camera went dark during a Detroit gala because his charger was broken.', answer: false, why: '\u201CI hadn’t plugged the cord in, so the spare battery can’t have charged at all!\u201D' },
    { statement: 'Farid admitted the problem was his own fault and borrowed a backup from a colleague.', answer: true, why: '\u201C...had to admit it was my own fault... Luckily, a colleague lent me a backup, and now I double-check my kit twice.\u201D' },
  ],

  choice: [
    {
      question: 'What strong deduction did Naomi make when the violinist came to her counter?',
      options: [
        'He must have left his lanyard and folder on the train from Providence.',
        'He should have bought a brand-new violin at South Station.',
        'He must have dropped his folder at a Detroit gala.',
      ],
      answer: 0,
      why: '\u201C...so I told him, \u2018You must have left it on the train—it can’t have vanished from your locked locker, and it might have slipped beneath your seat.\u2019\u201D',
    },
    {
      question: 'What did Farid conclude in hindsight after the charity gala?',
      options: [
        'He shouldn’t have borrowed a backup from his colleague.',
        'He should have tested every battery pack the night before instead of trusting his memory alone.',
        'His wide-angle lens must have drained the outlet overnight.',
      ],
      answer: 1,
      why: '\u201CThat careless slip taught me a lesson in hindsight: I should have tested every pack the night before, and I shouldn’t have trusted my memory alone.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Modals of Past Deduction & Past Regret (modal + have + V3)',
    subtitle: 'Use "must / might / could / can’t + have + V3" to guess logically about the past, and "should / shouldn’t + have + V3" to talk about hindsight and regret.',
    visual: {
      kind: 'past_modals_scale',
      deductionRows: [
        { pct: '95% Sure (+)', form: 'must have + V3', example: 'You must have left it on the train.', tone: 'green' },
        { pct: '50% Maybe', form: 'might / could have + V3', example: 'It might have slipped under a seat.', tone: 'blue' },
        { pct: '95% Impossible (−)', form: 'can’t have + V3', example: 'The battery can’t have charged at all.', tone: 'red' },
      ],
      regretExample: 'I should have tested every pack—I shouldn’t have rushed out!',
      watchOut: [
        { bad: 'He must left it on the train.', good: 'He must have left it on the train.' },
        { bad: 'She mustn’t have taken my bag.', good: 'She can’t have taken my bag.' },
        { bad: 'I should double-checked the cord.', good: 'I should have double-checked it.' },
        { bad: 'We shouldn’t have rush outside.', good: 'We shouldn’t have rushed outside.' },
      ],
    },
    rules: {
      A: {
        title: 'Guessing About the Past — must / might / could / can’t + have + V3',
        formula: '95% sure (+): must have + V3   ·   50% maybe: might / could have + V3   ·   95% impossible (−): can’t have + V3',
        examples: [
          'You must have left your briefcase on the train. (strong positive evidence)',
          'It might have slipped beneath your seat during the ride. (possible explanation)',
          'The battery can’t have charged—the cord wasn’t plugged in! (NEVER "mustn’t have"!)',
        ],
        wrongHint: 'Rule A: always include "have + V3" (past participle) after the modal, and use "can’t have + V3" (never "mustn’t have") when something was impossible.',
        noticeWrongHint: 'Look again: past guesses based on evidence ("must have", "might have", "could have", "can’t have") follow Rule A.',
      },
      B: {
        title: 'Hindsight & Past Regret — should have / shouldn’t have + V3',
        formula: 'Missed good action: should have + V3   ·   Regretted past mistake: shouldn’t have + V3',
        examples: [
          'I should have slowed down to double-check my row before leaving.',
          'I should have tested every battery pack the night before the gala.',
          'I shouldn’t have sprinted for the escalator without checking my seat.',
        ],
        wrongHint: 'Rule B: use "should have + V3" for something wise you DIDN’T do, and "shouldn’t have + V3" for something careless you DID do.',
        noticeWrongHint: 'Look again: sentences expressing hindsight, self-advice, or past regret ("should have", "shouldn’t have") follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Opposite of "must have" is "can’t have" — NEVER "mustn’t have"!',
        body: 'When clues prove something was impossible in the past, English uses "can’t have + V3" (or "couldn’t have + V3"): "He can’t have dropped it at home—he scanned it at the station."',
      },
      {
        lead: 'Don’t forget "have" and the V3 participle!',
        body: 'In fast American speech, "must have" and "should have" sound like "must’ve / should’ve", so learners sometimes drop "have" or write "of". Always write "have + V3": "should have checked", "must have left".',
      },
    ],
    highlightButton: 'Highlight past modals & regrets in the text',
    highlightRegex:
      /\b((?:must|might|could|can[’']t|should|shouldn[’']t)\s+have\s+(?:left|vanished|slipped|slowed|sprinted|failed|charged|tested|trusted))\b/gi,
    noticePrompt: 'Is each sentence showing Rule A (Past Deduction from clues) or Rule B (Past Regret / Hindsight)?',
    notice: [
      { sentence: 'You must have left your folder on the train from Providence.', rule: 'A' },
      { sentence: 'I should have slowed down to double-check my row.', rule: 'B' },
      { sentence: 'The spare battery can’t have charged overnight because the cord was unplugged.', rule: 'A' },
      { sentence: 'I shouldn’t have trusted my memory alone before a major event.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['You must left your lanyard on the train.', 'You must have left your lanyard on the train.'], answer: 1, rule: 'A' },
      { options: ['The charger wasn’t plugged in, so it can’t have charged.', 'The charger wasn’t plugged in, so it mustn’t have charged.'], answer: 0, rule: 'A' },
      { options: ['I should have tested the camera battery last night.', 'I should tested the camera battery last night.'], answer: 0, rule: 'B' },
      { options: ['He shouldn’t have sprinting for the escalator.', 'He shouldn’t have sprinted for the escalator.'], answer: 1, rule: 'B' },
      { options: ['Her briefcase might have slipped under the bench.', 'Her briefcase might has slipped under the bench.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the past modal or regret error in each sentence',
    rewriteHint: 'Use "modal + have + V3" (and "can’t have" for impossible past deductions). Rewrite the full sentence.',
    rewrite: [
      { sentence: 'She must left her briefcase at the gate.', word: 'fix', answers: ['She must have left her briefcase at the gate.'], rule: 'A' },
      { sentence: 'He mustn’t have dropped his lanyard at home because he wore it on the train.', word: 'fix', answers: ["He can't have dropped his lanyard at home because he wore it on the train.", 'He cannot have dropped his lanyard at home because he wore it on the train.', "He couldn't have dropped his lanyard at home because he wore it on the train."], rule: 'A' },
      { sentence: 'The lens cap might fell inside the backpack.', word: 'fix', answers: ['The lens cap might have fallen inside the backpack.'], rule: 'A' },
      { sentence: 'I should double-checked my camera bag last night.', word: 'fix', answers: ['I should have double-checked my camera bag last night.'], rule: 'B' },
      { sentence: 'We shouldn’t have rush off the platform so quickly.', word: 'fix', answers: ["We shouldn't have rushed off the platform so quickly.", 'We should not have rushed off the platform so quickly.'], rule: 'B' },
      { sentence: 'Farid should have admit his fault right away.', word: 'fix', answers: ['Farid should have admitted his fault right away.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right past modal + have + V3',
    verbFormHint: 'Use must have / might have / can’t have (Rule A) or should have / shouldn’t have (Rule B) + V3.',
    verbForm: [
      { before: 'The conductor found the folder on Seat 14, so the violinist', hint: '95% sure · leave', after: 'it there.', answers: ['must have left'], rule: 'A' },
      { before: 'The outlet had no power, so the battery', hint: 'impossible · charge', after: 'overnight.', answers: ["can't have charged", 'cannot have charged', "couldn't have charged"], rule: 'A' },
      { before: 'I’m not totally sure, but my lanyard', hint: '50% maybe · slip', after: 'into my coat pocket.', answers: ['might have slipped', 'could have slipped'], rule: 'A' },
      { before: 'In hindsight, Farid', hint: 'regret · test', after: 'every battery pack before leaving home.', answers: ['should have tested'], rule: 'B' },
      { before: 'I feel silly—I', hint: 'regret · not assume', after: 'that my assistant packed the extra lens.', answers: ["shouldn't have assumed", 'should not have assumed'], rule: 'B' },
      { before: 'You', hint: 'hindsight · double-check', after: 'your row before running down the stairs.', answers: ['should have double-checked'], rule: 'B' },
    ],
    questionsTitle: 'D · React to each clue or mistake using past deduction or hindsight',
    questionsHint: 'Fill in the missing "modal + have + V3" phrase to complete each realistic response.',
    questionsWrongHint: 'Check whether the sentence is guessing from clues (must / might / can’t have + V3) or expressing regret (should / shouldn’t have + V3).',
    questions: [
      { before: 'The grass is soaked and puddles cover the sidewalk. It', hint: '95% sure · rain', after: 'heavily overnight.', answers: ['must have rained'], answerLine: 'It must have rained heavily overnight.' },
      { before: 'Naomi was in Boston all morning, so she', hint: 'impossible · be', after: 'in Detroit at noon.', answers: ["can't have been", 'cannot have been', "couldn't have been"], answerLine: 'She can’t have been in Detroit at noon.' },
      { before: 'We got stuck without cash at the toll. We', hint: 'hindsight · bring', after: 'a backup card.', answers: ['should have brought'], answerLine: 'We should have brought a backup card.' },
      { before: 'My briefcase zipper is torn. I', hint: 'regret · not pack', after: 'so many heavy binders inside.', answers: ["shouldn't have packed", 'should not have packed'], answerLine: 'I shouldn’t have packed so many heavy binders inside.' },
      { before: 'Farid’s lens cap isn’t on the table—he', hint: '50% maybe · misplace', after: 'it near the stage.', answers: ['might have misplaced', 'could have misplaced'], answerLine: 'He might have misplaced it near the stage.' },
    ],
    wordBank: ['hindsight', 'misplace', 'double-check', 'obvious', 'careless', 'prevent'],
    vocabGaps: [
      { before: 'In', after: ', leaving fifteen minutes earlier would have saved us a lot of stress.', answers: ['hindsight'] },
      { before: 'Busy travelers often', after: 'small items like a scarf, lanyard, or umbrella.', answers: ['misplace'] },
      { before: 'Before exiting the train, pause for three seconds to', after: 'your seat.', answers: ['double-check'] },
      { before: 'Once Naomi saw the train stub, the', after: 'answer was right in front of them.', answers: ['obvious'] },
      { before: 'Leaving the charger unplugged overnight was a', after: 'slip before a big shoot.', answers: ['careless'] },
      { before: 'A simple packing checklist can', after: 'avoidable mistakes on event days.', answers: ['prevent'] },
    ],
    order: [
      { words: ['on the train', 'have left', 'You must', 'your briefcase'], answer: ['You must', 'have left', 'your briefcase', 'on the train'], end: '.', rule: 'A' },
      { words: ['charged', 'have', 'The battery', 'can’t', 'overnight'], answer: ['The battery', 'can’t', 'have', 'charged', 'overnight'], end: '.', rule: 'A' },
      { words: ['double-checked', 'I should', 'my seat', 'have'], answer: ['I should', 'have', 'double-checked', 'my seat'], end: '.', rule: 'B' },
      { words: ['trusted', 'my memory', 'have', 'I shouldn’t', 'alone'], answer: ['I shouldn’t', 'have', 'trusted', 'my memory', 'alone'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Detective Clues & Honest Hindsight',
    topicTitle: 'Detective Clues & Honest Hindsight',
    goalSummary:
      'Discuss a time you misplaced something or ran into an avoidable mix-up over 3–5 turns. Use at least 3 Day 29 forms — including BOTH Rule A (Past Deduction: must have / might have / can’t have + V3) AND Rule B (Past Regret: should have / shouldn’t have + V3) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today we are practicing past detective guesses and honest hindsight. Think of a time you misplaced something or forgot a key item before a trip or meeting: what do you think must have or might have happened, and what should you have done differently?',
    openingAudio: '/audio/day29/coach_open.mp3',
    prompt: 'Tell your AI coach about a past mix-up or lost item using Past Deduction (must have / might have / can’t have + V3) and Past Regret (should have / shouldn’t have + V3).',
    intent: 'past_story',
    placeholder: 'Type or speak your story, e.g. I must have left my keys at the café—in hindsight, I should have double-checked my table before leaving.',
    grammarRequirement: 'Use at least 3 forms — including BOTH Rule A (must / might / could / can’t have + V3) AND Rule B (should / shouldn’t have + V3).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Past modals & regret',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'past modal or regret form',
    ideas: [
      'I must have left my lanyard on the commuter train—it can’t have fallen out inside my apartment.',
      'My spare battery might have drained overnight, so I should have double-checked it before the event.',
      'In hindsight, I shouldn’t have assumed everything was in my briefcase without looking.',
      'I admit it was a careless mistake, and a quick checklist would have helped prevent it.',
    ],
    example:
      'Last month I misplaced my conference lanyard right before an early train! At first I thought someone might have picked it up by mistake, because it can’t have disappeared from my zipped briefcase. Then the obvious answer hit me: I must have left it on the kitchen counter while making coffee. In hindsight, I admit it was my own fault—I should have double-checked my bag the night before, and I shouldn’t have rushed out so carelessly. Now a ten-second routine helps prevent that regret!',
  },
};
