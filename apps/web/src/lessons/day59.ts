/**
 * Day 59 — "Worth Thinking Twice" (American English, CEFR B1, about 39 minutes).
 * Week 9, Day 3. 100% original text (~252 running words), American spelling,
 * international names only (Hannah Lindstrom, Marcus Boateng), zero vocabulary overlap with Days 1–42 or Days 57–58.
 */
import type { LessonDefinition } from './types';

export const DAY_59: LessonDefinition = {
  id: 'day-59',
  day: 59,
  title: 'Worth Thinking Twice',
  cardSubtitle: 'Cabin vs. beach trip tradeoffs · Weighing Options & Deciding Together (on the one hand / worth + -ing / instead of + -ing)',
  grammarTopic: 'Weighing Options Together: on the one hand / on the other hand vs. (be) worth + -ing & instead of + -ing',
  vocabLead: 'Clear B1 words for comparing trip choices, weighing pros and drawbacks, splitting costs, and agreeing on a practical getaway. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'tradeoff', meaning: 'a balance where gaining one advantage means giving up something else', example: 'Choosing between mountains and ocean always involves a clear tradeoff.', audio: '/audio/day59/v0.mp3' },
    { word: 'drawback', meaning: 'a disadvantage or negative side that makes an option less ideal', example: 'The main drawback of the beachfront cottage is the four-hour drive.', audio: '/audio/day59/v1.mp3' },
    { word: 'benefit', meaning: 'a clear advantage or positive feature that makes a choice helpful', example: 'A huge benefit of the lakeside place is the quiet backyard firepit.', audio: '/audio/day59/v2.mp3' },
    { word: 'weigh', meaning: 'to compare the pros and drawbacks carefully before choosing', example: 'Our friends sat down on Sunday to weigh both holiday options together.', audio: '/audio/day59/v3.mp3' },
    { word: 'factor', meaning: 'one key detail or condition that influences a final decision', example: 'Travel time for the younger kids was the deciding factor for Marcus.', audio: '/audio/day59/v4.mp3' },
    { word: 'secluded', meaning: 'peaceful, private, and tucked far away from noisy crowds and traffic', example: 'Hannah loved how secluded the wooded trail felt near sunrise.', audio: '/audio/day59/v5.mp3' },
    { word: 'practical', meaning: 'sensible and realistic for everyday needs, budgets, and schedules', example: 'Booking one larger house near the shoreline turned out more practical.', audio: '/audio/day59/v6.mp3' },
    { word: 'split', meaning: 'to divide a rental price, grocery bill, or drive fairly among a group', example: 'When six adults split the cottage lodging bill, everyone saves money.', audio: '/audio/day59/v7.mp3' },
    { word: 'lodging', meaning: 'a rented house, cabin, or cottage where travelers stay overnight', example: 'Finding affordable summer lodging near the cove took two evenings.', audio: '/audio/day59/v8.mp3' },
    { word: 'appeal', meaning: 'to feel attractive, inviting, or well-suited to someone’s taste', example: 'Calm morning swims in the sandy cove really appeal to our parents.', audio: '/audio/day59/v9.mp3' },
  ],

  match: ['tradeoff', 'drawback', 'benefit', 'secluded', 'practical', 'lodging'],
  matchMeaningOrder: ['benefit', 'lodging', 'drawback', 'practical', 'tradeoff', 'secluded'],

  text: [
    {
      heading: null,
      text: 'When friends plan a trip together, clear decision phrases help everyone weigh both sides calmly. Use "on the one hand / on the other hand" to balance pros and cons, and always put verb-ing after "worth" and "instead of".',
      audio: '/audio/day59/intro.mp3',
    },
    {
      heading: 'Hannah Lindstrom, 33, outdoor trip planner, Burlington',
      text: '\u201CEvery July my cousins and I weigh a mountain getaway against a beach week, and there is always a real tradeoff. On the one hand, a secluded pine lodge gives us quiet mornings in a hammock and starry evenings around a stone firepit. On the other hand, bright coastal lodging lets us stroll down a quiet sandy cove right beside the shoreline. One clear drawback of the ocean rental is its higher summer price, yet splitting the full bill six ways makes it surprisingly practical. Instead of rushing to book the cheapest room online, I think the extra deck space is definitely worth paying for.\u201D',
      audio: '/audio/day59/hannah.mp3',
    },
    {
      heading: 'Marcus Boateng, 38, middle-school coach, Raleigh',
      text: '\u201CLast summer three families from Raleigh planned a long weekend, and driving time became our biggest factor. On the one hand, the misty mountain park really appealed to the hikers in our group. On the other hand, an easy two-hour drive to the Carolina shoreline brought a huge benefit for tired kids. Instead of spending half of Friday stuck in highway traffic, we chose breezy lodging two blocks from a sheltered cove. Because we split groceries and cooked together instead of eating out every night, we saved plenty—and waking up to ocean air was truly worth thinking twice about!\u201D',
      audio: '/audio/day59/marcus.mp3',
    },
  ],

  helpfulWords: [
    { word: 'cove', meaning: 'a small, sheltered coastal bay with calm water and sandy shore' },
    { word: 'firepit', meaning: 'an outdoor stone or metal ring built safely for evening campfires' },
    { word: 'hammock', meaning: 'a woven hanging sling tied between two trees or posts for resting' },
    { word: 'shoreline', meaning: 'the edge where ocean waves or lake water meet the sand or rocks' },
  ],

  trueFalse: [
    { statement: 'Hannah says a secluded pine lodge offers quiet mornings in a hammock and evenings by a firepit.', answer: true, why: '\u201COn the one hand, a secluded pine lodge gives us quiet mornings in a hammock and evenings around a stone firepit.\u201D' },
    { statement: 'Hannah’s cousins decided to rush and book the cheapest small room available.', answer: false, why: '\u201CInstead of rushing to book the cheapest room, I think the extra deck space is definitely worth paying for.\u201D' },
    { statement: 'Splitting the coastal lodging bill six ways makes the higher price practical for Hannah’s family.', answer: true, why: '\u201COne clear drawback of the ocean rental is its higher summer price, yet splitting the full bill six ways makes it surprisingly practical.\u201D' },
    { statement: 'Driving time was a minor detail that barely mattered to Marcus’s three families.', answer: false, why: '\u201CLast summer three families from Raleigh planned a long weekend, and driving time became our biggest factor.\u201D' },
    { statement: 'Marcus’s group split groceries and cooked together instead of eating out every night.', answer: true, why: '\u201CBecause we split groceries and cooked together instead of eating out every night, we saved plenty...\u201D' },
  ],

  choice: [
    {
      question: 'What tradeoff does Hannah weigh between the pine lodge and the coastal cottage?',
      options: [
        'A secluded wooded setting with a firepit versus coastal lodging beside a sandy cove and shoreline.',
        'Flying overseas versus staying home all summer.',
        'Renting bicycles versus buying a boat.',
      ],
      answer: 0,
      why: '\u201COn the one hand, a secluded pine lodge gives us quiet mornings in a hammock and starry evenings around a stone firepit. On the other hand, bright coastal lodging lets us stroll down a quiet sandy cove right beside the shoreline.\u201D',
    },
    {
      question: 'Why did Marcus’s group choose coastal lodging over the mountain park?',
      options: [
        'Because nobody in their group liked hiking.',
        'Because the shorter two-hour drive was a major benefit for tired kids instead of sitting in highway traffic.',
        'Because the mountain park had no firepit.',
      ],
      answer: 1,
      why: '\u201COn the other hand, an easy two-hour drive to the Carolina shoreline brought a huge benefit for tired kids. Instead of spending half of Friday stuck in highway traffic, we chose breezy lodging two blocks from a sheltered cove.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Weighing Options — On the One Hand / Worth + -ing / Instead of + -ing',
    subtitle: 'Present two balanced sides cleanly with "On the one hand…, on the other hand…" (Rule A), and follow BOTH "worth" and "instead of" directly with verb-ing (Rule B)!',
    visual: {
      kind: 'weighing_options_scale',
      leftSide: 'On the one hand, the secluded lodge is quiet and peaceful.',
      rightSide: 'On the other hand, the beach house sits right by a calm cove.',
      worthExample: 'Splitting the house six ways is definitely worth considering.',
      insteadExample: 'Instead of driving five hours, we picked a closer shoreline.',
      watchOut: [
        { bad: 'In one hand, the beach is fun.', good: 'On the one hand, it’s fun.' },
        { bad: 'The pine lodge is worth to book.', good: 'The pine lodge is worth booking.' },
        { bad: 'Instead of drive, let’s walk.', good: 'Instead of driving, let’s walk.' },
        { bad: 'It’s worth visiting it today.', good: 'It’s worth visiting today.' },
      ],
    },
    rules: {
      A: {
        title: 'Balanced Comparison — On the one hand…, on the other hand…',
        formula: 'On the one hand, [pro / angle 1].   On the other hand, [drawback / angle 2].',
        examples: [
          'On the one hand, a secluded pine lodge gives us quiet mornings in a hammock.',
          'On the other hand, bright coastal lodging sits right beside a calm cove.',
          'On the one hand, ocean lodging costs more; on the other hand, splitting it six ways is practical.',
        ],
        wrongHint: 'Rule A: always use the exact fixed pair "On the one hand, …" and "On the other hand, …" (never "In one hand" or "On other hand"!).',
        noticeWrongHint: 'Look again: two-sided comparisons using "On the one hand…" and "On the other hand…" follow Rule A.',
      },
      B: {
        title: 'Weighing Actions with -ing — (be) worth + verb-ing & instead of + verb-ing / noun',
        formula: 'Subject + be + worth + verb-ing / noun   ·   instead of + verb-ing / noun',
        examples: [
          'The extra deck space is definitely worth paying for. (NEVER "worth to pay"!)',
          'Waking up to fresh ocean air was truly worth thinking twice about.',
          'Instead of spending half of Friday in traffic, we chose a closer townhouse. / We cooked instead of eating out.',
        ],
        wrongHint: 'Rule B: BOTH "worth" and "instead of" take verb-ing (NEVER "worth to + verb" or "instead of + bare verb")—and do not repeat "it" at the end of "The lodge is worth visiting"!',
        noticeWrongHint: 'Look again: "(be) worth + -ing" and "instead of + -ing" evaluate or swap actions (Rule B).',
      },
    },
    notes: [
      {
        lead: 'Never say "worth to + verb"—ALWAYS use "worth + -ing"!',
        body: 'Say "That sheltered cove is worth visiting" or "It’s worth splitting the rental" (NEVER "worth to visit" or "worth to split").',
      },
      {
        lead: 'Don’t add an extra "it" after "The cabin is worth booking":',
        body: 'When the thing is already the subject, stop cleanly after the -ing verb: "This cottage is worth seeing" (not "worth seeing it"). When you start with "It’s worth...", include the object: "It’s worth seeing this cottage."',
      },
      {
        lead: '"Instead of" needs a noun or -ing; "instead" stands alone:',
        body: 'Compare: "Instead of driving, we took the ferry" ("instead of" + -ing) vs. "We didn’t drive; we took the ferry instead."',
      },
    ],
    highlightButton: 'Highlight option-weighing structures in the text',
    highlightRegex:
      /\b(On the one hand|On the other hand|Instead of rushing|worth paying for|Instead of spending|instead of eating out|worth thinking twice about)\b/g,
    noticePrompt: 'Does each sentence use Rule A (On the one hand / On the other hand) or Rule B (worth + -ing / instead of + -ing)?',
    notice: [
      { sentence: 'On the one hand, a secluded pine lodge gives us quiet mornings in a hammock.', rule: 'A' },
      { sentence: 'The extra deck space is definitely worth paying for.', rule: 'B' },
      { sentence: 'On the other hand, a coastal cottage puts us right by the shoreline.', rule: 'A' },
      { sentence: 'We cooked together instead of eating out every night.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['In one hand, the pine lodge is quiet and secluded.', 'On the one hand, the pine lodge is quiet and secluded.'], answer: 1, rule: 'A' },
      { options: ['That sheltered coastal cove is definitely worth visiting.', 'That sheltered coastal cove is definitely worth to visit.'], answer: 0, rule: 'B' },
      { options: ['Instead of sit in Friday traffic, we booked a closer town.', 'Instead of sitting in Friday traffic, we booked a closer town.'], answer: 1, rule: 'B' },
      { options: ['On the other hand, splitting the lodging bill makes it practical.', 'On other hand, splitting the lodging bill makes it practical.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the weighing-options mistake in each sentence',
    rewriteHint: 'Use "On the one hand / On the other hand", "worth + -ing" (no extra "it"!), and "instead of + -ing". Rewrite the full sentence.',
    rewrite: [
      { sentence: 'In the one hand, the wooded lodge has a stone firepit.', word: 'fix', answers: ['On the one hand, the wooded lodge has a stone firepit.'], rule: 'A' },
      { sentence: 'On other hand, the shoreline really appeals to the kids.', word: 'fix', answers: ['On the other hand, the shoreline really appeals to the kids.'], rule: 'A' },
      { sentence: 'On the one side, the drive is long; on the other hand, the view is calm.', word: 'use hand', answers: ['On the one hand, the drive is long; on the other hand, the view is calm.'], rule: 'A' },
      { sentence: 'The larger deck is worth to pay for when six cousins split it.', word: 'fix', answers: ['The larger deck is worth paying for when six cousins split it.'], rule: 'B' },
      { sentence: 'Instead of rush to book, let’s weigh every factor first.', word: 'fix', answers: ["Instead of rushing to book, let's weigh every factor first.", 'Instead of rushing to book, let us weigh every factor first.'], rule: 'B' },
      { sentence: 'This secluded mountain trail is definitely worth hiking it.', word: 'fix', answers: ['This secluded mountain trail is definitely worth hiking.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with the right balancing phrase or -ing form',
    verbFormHint: 'Use "On the one hand", "on the other hand", "worth + -ing", or "instead of + -ing".',
    verbForm: [
      { before: '', hint: 'balance side 1 · 4 words', after: ', a secluded mountain lodge feels peaceful and quiet.', answers: ['On the one hand'], rule: 'A' },
      { before: 'Summer beach lodging is pricey;', hint: 'balance side 2 · 4 words', after: ', splitting it six ways lowers the cost.', answers: ['on the other hand'], rule: 'A' },
      { before: 'On the one hand, cooking takes effort;', hint: 'balance side 2 · 4 words', after: ', it saves a lot of money.', answers: ['on the other hand'], rule: 'A' },
      { before: 'A breezy oceanfront deck is definitely', hint: 'worth / consider', after: 'for a three-family trip.', answers: ['worth considering'], rule: 'B' },
      { before: '', hint: 'instead of / eat', after: 'out every evening, we split groceries and cooked pasta.', answers: ['Instead of eating'], rule: 'B' },
      { before: 'Is the two-hour coastal drive', hint: 'worth / make', after: 'for just a two-day weekend?', answers: ['worth making'], rule: 'B' },
    ],
    questionsTitle: 'D · Complete the group trip-planning replies',
    questionsHint: 'Add the requested option-weighing structure in each reply.',
    questionsWrongHint: 'Check: "On the one hand / On the other hand" (Rule A), and "worth + -ing" / "instead of + -ing" (Rule B).',
    questions: [
      { before: 'Should we book the coastal lodging today? — Wait, it’s', hint: 'worth / check', after: 'the rain policy first.', answers: ['worth checking'], answerLine: 'Wait, it’s worth checking the rain policy first.' },
      { before: 'How can we keep food costs practical? — We can cook together', hint: 'instead of / buy', after: 'restaurant dinners every night.', answers: ['instead of buying'], answerLine: 'We can cook together instead of buying restaurant dinners every night.' },
      { before: 'Are you torn between the woods and the beach? — Yes!', hint: 'On the one hand', after: ', I love hammocks; on the other hand, kids adore the sandy cove.', answers: ['On the one hand'], answerLine: 'On the one hand, I love hammocks; on the other hand, kids adore the sandy cove.' },
      { before: 'Was the extra porch space a smart upgrade? — Totally! It was', hint: 'worth / pay', after: 'for.', answers: ['worth paying'], answerLine: 'Totally! It was worth paying for.' },
    ],
    wordBank: ['tradeoff', 'drawback', 'benefit', 'secluded', 'practical', 'lodging'],
    vocabGaps: [
      { before: 'Comparing mountain peace against ocean breezes is always a classic', after: '.', answers: ['tradeoff'] },
      { before: 'The only', after: 'of the coastal house is a busy Saturday highway.', answers: ['drawback'] },
      { before: 'Walking two minutes to the shoreline is a huge', after: 'for families.', answers: ['benefit'] },
      { before: 'Hannah loves relaxing in a hammock at a quiet,', after: 'pine lodge.', answers: ['secluded'] },
      { before: 'Splitting one larger townhouse among three families turned out very', after: '.', answers: ['practical'] },
      { before: 'We checked every factor carefully before booking our summer', after: '.', answers: ['lodging'] },
    ],
    order: [
      { words: ['a secluded lodge', 'On the one hand,', 'quiet mornings', 'gives us'], answer: ['On the one hand,', 'a secluded lodge', 'gives us', 'quiet mornings'], end: '.', rule: 'A' },
      { words: ['is worth', 'The extra', 'paying for', 'deck space'], answer: ['The extra', 'deck space', 'is worth', 'paying for'], end: '.', rule: 'B' },
      { words: ['the shoreline', 'On the other hand,', 'the whole family', 'appeals to'], answer: ['On the other hand,', 'the shoreline', 'appeals to', 'the whole family'], end: '.', rule: 'A' },
      { words: ['every night,', 'Instead of', 'we cooked together', 'eating out'], answer: ['Instead of', 'eating out', 'every night,', 'we cooked together'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Weighing a Trip or Everyday Tradeoff',
    topicTitle: 'Weighing a Trip or Everyday Tradeoff',
    goalSummary:
      'Discuss a real or imagined choice (such as a wooded getaway vs. a beach week, or two weekend options) for 3–5 short turns. Use at least 3 Day 59 forms — including BOTH Rule A (on the one hand / on the other hand) AND Rule B (worth + -ing / instead of + -ing) — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice weighing options together calmly. First question: imagine you and your friends are deciding between a secluded mountain getaway and a lively beach town—how would you weigh the pros and drawbacks?',
    openingAudio: '/audio/day59/coach_open.mp3',
    prompt: 'Weigh two getaway or lifestyle options with your AI coach using "on the one hand / on the other hand" (Rule A) and "worth + -ing / instead of + -ing" (Rule B).',
    intent: 'comparison',
    placeholder: 'Type or speak a full sentence, e.g. On the one hand, the secluded pine lodge is calm; on the other hand, the shoreline is worth visiting...',
    grammarRequirement: 'Use at least 3 Day 59 forms — including BOTH Rule A (on the one hand / on the other hand) AND Rule B (worth + -ing / instead of + -ing).',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Weighing options & -ing forms',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'option-weighing form',
    ideas: [
      'On the one hand, a secluded lodge near a firepit sounds restful; on the other hand, a sandy cove appeals to everyone.',
      'Splitting bigger lodging is definitely worth considering when travel time is a key factor.',
      'Instead of paying for restaurants every evening, we could cook together to keep the budget practical.',
    ],
    example:
      'When my friends weigh a mountain week against a beach trip, there is always a real tradeoff. On the one hand, a secluded wooded house has a cozy firepit and zero traffic; on the other hand, walking right out onto the shoreline brings a huge benefit for everyone. Instead of rushing to book the first listing, splitting larger lodging near a sheltered cove is definitely worth considering.',
  },
};
