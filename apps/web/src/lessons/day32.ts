/**
 * Day 32 — "The Clockmaker, Whose Shop Still Stands" (American English, B1, about 39 minutes).
 * Week 5, Day 4. 100% original text (~255 running words, upper-B1 length),
 * American spelling, international names only (Zara Al-Mansoor, Gavin Walsh).
 */
import type { LessonDefinition } from './types';

export const DAY32: LessonDefinition = {
  id: 'day-32',
  day: 32,
  title: 'The Clockmaker, Whose Shop Still Stands',
  cardSubtitle: 'Historic streets & living craft · Non-Defining Relative Clauses (, who / , which) & Possessive "whose"',
  grammarTopic: 'Non-Defining Relative Clauses (, who…, / , which… — never "that") & Possessive "whose"',
  vocabLead: 'Rich B1 words for describing historic neighborhoods, master makers, cultural roots, and landmarks worth keeping alive. You will hear all of them in today’s two stories.',
  minutes: 39,
  sections: ['Vocabulary', 'Listen & Read', 'Grammar', 'Exercises', 'AI Work'],
  sectionMinutes: [6, 8, 6, 12, 7],

  vocab: [
    { word: 'heritage', meaning: 'historic buildings, crafts, and traditions passed down through generations', example: 'Savannah protects its architectural heritage with strict neighborhood rules.', audio: '/audio/day32/v0.mp3' },
    { word: 'century', meaning: 'a full period of one hundred years', example: 'This brick townhouse, which was built over a century ago, still feels solid.', audio: '/audio/day32/v1.mp3' },
    { word: 'founder', meaning: 'the person who originally established a city, school, or family business', example: 'Gavin’s great-grandfather was the founder of the clock workshop on Benefit Street.', audio: '/audio/day32/v2.mp3' },
    { word: 'feature', meaning: 'a noticeable or memorable detail of a building, square, or object', example: 'A hand-carved oak doorway is the house’s most admired feature.', audio: '/audio/day32/v3.mp3' },
    { word: 'renovate', meaning: 'to repair and refresh an older building while respecting its structure', example: 'Local teams renovate damaged brick arches instead of tearing them down.', audio: '/audio/day32/v4.mp3' },
    { word: 'resident', meaning: 'a person who lives permanently in a particular house, street, or city', example: 'Mrs. Osei, who has been a resident here since 1978, knows every legend.', audio: '/audio/day32/v5.mp3' },
    { word: 'preserve', meaning: 'to protect something historic or valuable so it stays intact for the future', example: 'Craftspeople work patiently to preserve delicate brass gears and wooden cases.', audio: '/audio/day32/v6.mp3' },
    { word: 'origin', meaning: 'the place, time, or story where something first began', example: 'Every brass plaque on the lane tells the origin of the building behind it.', audio: '/audio/day32/v7.mp3' },
    { word: 'craftsmanship', meaning: 'patient, high-level skill shown in handmade work', example: 'Visitors admire the craftsmanship of a clock that still keeps time after 120 years.', audio: '/audio/day32/v8.mp3' },
    { word: 'monument', meaning: 'a permanent historic structure or statue built to honor a person or event', example: 'The stone monument, which stands in the center of the square, draws photographers.', audio: '/audio/day32/v9.mp3' },
  ],

  match: ['heritage', 'founder', 'renovate', 'preserve', 'craftsmanship', 'monument'],
  matchMeaningOrder: ['preserve', 'monument', 'heritage', 'craftsmanship', 'founder', 'renovate'],

  text: [
    {
      heading: null,
      text: 'When you already know which person or landmark you mean, you can tuck extra background details neatly between commas using ", who…" or ", which…". And whenever you want to show ownership—without confusing it with "who’s"—reach for "whose"!',
      audio: '/audio/day32/intro.mp3',
    },
    {
      heading: 'Zara Al-Mansoor, 34, architecture guide, Savannah',
      text: '\u201CLeading walking tours through historic Savannah lets me share stories hidden in brick and iron. Our favorite stop is Monterey Square, which was laid out nearly two centuries ago beneath towering live oaks. Beside the marble monument, which honors a Revolutionary hero, a small bronze plaque explains the origin of the cobblestone lane. I always introduce guests to Mercer House, whose tall brick chimney and iron balcony remain a signature feature of the district. Every year, city planners renovate aging porches so we can preserve our shared heritage. Even Mr. Callahan, who has been a resident on this block for fifty years, steps outside to wave at my tour groups!\u201D',
      audio: '/audio/day32/zara.mp3',
    },
    {
      heading: 'Gavin Walsh, 41, antique clockmaker, Providence',
      text: '\u201COn a quiet hill in Providence sits my family’s clock shop, which my great-grandfather opened in 1904. Our founder, whose walnut workbench I still use today, believed honest craftsmanship should outlast a full century. Inside, dozens of tall wooden clocks tick together in soft rhythm. Yesterday a retired violinist brought in a mantel clock, whose brass pendulum had stopped swinging back in 1986. My assistant Elena, who trained in horology in Boston, cleaned every tiny wheel by hand. Customers love knowing that their heirloom—which could easily have been discarded—will preserve their family’s memory for another generation.\u201D',
      audio: '/audio/day32/gavin.mp3',
    },
  ],

  helpfulWords: [
    { word: 'pendulum', meaning: 'a weighted hanging bar that swings back and forth to regulate a clock' },
    { word: 'chimney', meaning: 'a tall brick or stone shaft rising above a roof to carry fireplace smoke' },
    { word: 'plaque', meaning: 'a flat metal or stone sign mounted on a wall to record historic facts' },
    { word: 'cobblestone', meaning: 'rounded natural paving stones set closely together on historic streets' },
  ],

  trueFalse: [
    { statement: 'Monterey Square in Savannah was laid out nearly two centuries ago beneath towering live oaks.', answer: true, why: '\u201COur favorite stop is Monterey Square, which was laid out nearly two centuries ago beneath towering live oaks.\u201D' },
    { statement: 'Mr. Callahan just moved to Zara’s tour block last month.', answer: false, why: '\u201CEven Mr. Callahan, who has been a resident on this block for fifty years, steps outside to wave at my tour groups!\u201D' },
    { statement: 'Gavin’s great-grandfather opened the Providence clock shop in 1904.', answer: true, why: '\u201COn a quiet hill in Providence sits my family’s clock shop, which my great-grandfather opened in 1904.\u201D' },
    { statement: 'Gavin replaced his great-grandfather’s walnut workbench with a plastic desk.', answer: false, why: '\u201COur founder, whose walnut workbench I still use today, believed honest craftsmanship should outlast a full century.\u201D' },
    { statement: 'Gavin’s assistant Elena trained in horology in Boston and cleaned the brass clock wheels by hand.', answer: true, why: '\u201CMy assistant Elena, who trained in horology in Boston, cleaned every tiny wheel by hand.\u201D' },
  ],

  choice: [
    {
      question: 'Which architectural features of Mercer House does Zara highlight on her tour?',
      options: [
        'Its glass elevator and modern concrete roof.',
        'Its tall brick chimney and iron balcony.',
        'Its brass pendulum and walnut workbench.',
      ],
      answer: 1,
      why: '\u201CI always introduce guests to Mercer House, whose tall brick chimney and iron balcony remain a signature feature of the district.\u201D',
    },
    {
      question: 'What was wrong with the mantel clock the retired violinist brought to Gavin’s shop?',
      options: [
        'Its brass pendulum had stopped swinging back in 1986.',
        'Its wooden case had been lost on a cobblestone street in Savannah.',
        'Its bronze plaque had fallen off in 1904.',
      ],
      answer: 0,
      why: '\u201CYesterday a retired violinist brought in a mantel clock, whose brass pendulum had stopped swinging back in 1986.\u201D',
    },
  ],

  grammar: {
    heading: 'Grammar: Non-Defining Relative Clauses (, who / , which) & Possessive "whose"',
    subtitle: 'Set extra background info inside commas using ", who…" (people) or ", which…" (things/places)—NEVER "that"—and use "whose + noun" to show possession!',
    visual: {
      kind: 'non_defining_relatives',
      commaWhoExample: 'Elena, who trained in Boston, cleaned every gear.',
      commaWhichExample: 'Monterey Square, which dates to 1847, glows at dusk.',
      whoseExample: 'Our founder, whose workbench I still use, opened in 1904.',
      watchOut: [
        { bad: 'Savannah, that is historic, glows.', good: 'Savannah, which is historic, glows.' },
        { bad: 'Zara, who she leads tours, smiles.', good: 'Zara, who leads tours, smiles.' },
        { bad: 'The shop, who’s clock works, opens.', good: 'The shop, whose clock works, opens.' },
        { bad: 'The oak square which I love, shines.', good: 'The oak square, which I love, shines.' },
      ],
    },
    rules: {
      A: {
        title: 'Extra Information Between Commas — , who… / , which… (NEVER "that"!)',
        formula: 'Named person/place, who / which + extra detail, main verb…   (two commas in the middle!)',
        examples: [
          'Mr. Callahan, who has been a resident here for fifty years, waves every morning.',
          'Monterey Square, which was laid out nearly two centuries ago, sits under live oaks.',
          'My family’s clock shop, which my great-grandfather opened in 1904, still stands. (NOT ", that…"!)',
        ],
        wrongHint: 'Rule A: after a comma in a non-defining clause, NEVER use "that", NEVER drop "who/which", and NEVER repeat the subject ("who she").',
        noticeWrongHint: 'Look again: extra non-defining clauses using ", who…" or ", which…" follow Rule A.',
      },
      B: {
        title: 'Showing Possession — "whose + noun" (for BOTH people AND things!)',
        formula: 'Person / Building / Object, whose + NOUN + verb…   (NOT "who’s"!)',
        examples: [
          'Our founder, whose walnut workbench I still use today, opened the shop in 1904.',
          'Guests admire Mercer House, whose tall brick chimney rises above the oaks.',
          'She brought a mantel clock, whose brass pendulum had stopped in 1986.',
        ],
        wrongHint: 'Rule B: use "whose + noun" for possession (for people, buildings, OR objects!), and never confuse possessive "whose" with "who’s" (= who is / who has).',
        noticeWrongHint: 'Look again: clauses showing ownership with "whose + noun" follow Rule B.',
      },
    },
    notes: [
      {
        lead: 'Comma test — can you lift the middle clause out?',
        body: 'In a non-defining clause, the sentence STILL makes complete sense without the part between commas: "Elena [, who trained in Boston,] cleaned every gear." Always wrap a middle clause in TWO commas!',
      },
      {
        lead: '"whose" works for buildings and objects too — not only people!',
        body: 'You can say "the clockmaker, whose shop still stands" AND "Mercer House, whose tall brick chimney remains famous" OR "a clock, whose brass pendulum had stopped".',
      },
    ],
    highlightButton: 'Highlight non-defining clauses & "whose" in the text',
    highlightRegex:
      /(,\s*(?:who has been a resident on this block for fifty years|who trained in horology in Boston|which was laid out nearly two centuries ago|which honors a Revolutionary hero|which my great-grandfather opened in 1904|whose tall brick chimney and iron balcony remain a signature feature of the district|whose walnut workbench I still use today|whose brass pendulum had stopped swinging back in 1986))/g,
    noticePrompt: 'Does each sentence feature Rule A (Non-defining ", who / , which" clause) or Rule B (Possessive "whose + noun")?',
    notice: [
      { sentence: 'Monterey Square, which was laid out nearly two centuries ago, draws visitors daily.', rule: 'A' },
      { sentence: 'Our founder, whose walnut workbench I still use today, prized honest craftsmanship.', rule: 'B' },
      { sentence: 'My assistant Elena, who trained in horology in Boston, cleaned every wheel.', rule: 'A' },
      { sentence: 'She brought in a mantel clock, whose brass pendulum had stopped swinging in 1986.', rule: 'B' },
    ],
  },

  exercises: {
    pickSentence: [
      { options: ['Savannah, that is famous for its oak squares, draws architecture fans.', 'Savannah, which is famous for its oak squares, draws architecture fans.'], answer: 1, rule: 'A' },
      { options: ['Mr. Callahan, who has lived here for fifty years, greets every tour.', 'Mr. Callahan, who he has lived here for fifty years, greets every tour.'], answer: 0, rule: 'A' },
      { options: ['The clockmaker, who’s shop opened in 1904, works on Benefit Street.', 'The clockmaker, whose shop opened in 1904, works on Benefit Street.'], answer: 1, rule: 'B' },
      { options: ['Mercer House, whose tall brick chimney overlooks the park, is on Zara’s route.', 'Mercer House, which its tall brick chimney overlooks the park, is on Zara’s route.'], answer: 0, rule: 'B' },
      { options: ['Gavin’s shop, which his great-grandfather founded, still preserves antique gears.', 'Gavin’s shop, his great-grandfather founded, still preserves antique gears.'], answer: 0, rule: 'A' },
    ],
    rewriteTitle: 'B · Fix the relative clause or "whose" error in each sentence',
    rewriteHint: 'Never use "that" after a comma, remove extra pronouns ("he/she/its"), and spell possessive "whose" correctly. Rewrite the full sentence.',
    rewrite: [
      { sentence: 'Monterey Square, that honors a hero, sits under tall live oaks.', word: 'fix', answers: ['Monterey Square, which honors a hero, sits under tall live oaks.'], rule: 'A' },
      { sentence: 'Elena, who she trained in Boston, repairs tiny brass gears.', word: 'fix', answers: ['Elena, who trained in Boston, repairs tiny brass gears.'], rule: 'A' },
      { sentence: 'Providence, that has many colonial streets, is home to Gavin’s shop.', word: 'fix', answers: ["Providence, which has many colonial streets, is home to Gavin's shop."], rule: 'A' },
      { sentence: 'The clockmaker, who’s grandfather founded the shop, keeps every tool.', word: 'fix', answers: ['The clockmaker, whose grandfather founded the shop, keeps every tool.'], rule: 'B' },
      { sentence: 'That old townhouse, which its chimney is brick, dates to 1850.', word: 'fix', answers: ['That old townhouse, whose chimney is brick, dates to 1850.'], rule: 'B' },
      { sentence: 'The retired violinist, who’s mantel clock stopped in 1986, visited yesterday.', word: 'fix', answers: ['The retired violinist, whose mantel clock stopped in 1986, visited yesterday.'], rule: 'B' },
    ],
    verbFormTitle: 'C · Complete each sentence with "who", "which", or "whose"',
    verbFormHint: 'Use "who" for people, "which" for places/things after a comma (never "that"), and "whose" before a possessed noun.',
    verbForm: [
      { before: 'Zara Al-Mansoor,', hint: 'person · extra info', after: 'leads architecture tours in Savannah, loves bronze street plaques.', answers: ['who'], rule: 'A' },
      { before: 'The marble monument,', hint: 'thing · extra info', after: 'stands in the center of the square, was renovated last spring.', answers: ['which'], rule: 'A' },
      { before: 'Gavin’s great-grandfather,', hint: 'possession · workbench', after: 'walnut workbench still sits by the window, opened the shop in 1904.', answers: ['whose'], rule: 'B' },
      { before: 'Benefit Street,', hint: 'place · extra info', after: 'preserves rows of century-old homes, feels calm at dawn.', answers: ['which'], rule: 'A' },
      { before: 'We visited an antique clock,', hint: 'possession · pendulum', after: 'brass pendulum hadn’t moved for forty years.', answers: ['whose'], rule: 'B' },
      { before: 'That retired resident,', hint: 'possession · grandfather', after: 'grandfather laid the cobblestones, shared old photos with us.', answers: ['whose'], rule: 'B' },
    ],
    questionsTitle: 'D · Combine the extra detail into one smooth sentence',
    questionsHint: 'Fill the blank with ", who…", ", which…", or ", whose…" (include the pronoun and phrase cleanly).',
    questionsWrongHint: 'Remember: after a comma, use "who" for people, "which" for things/places (never "that"), and "whose + noun" for possession.',
    questions: [
      { before: 'Elena', hint: 'who / trained in Boston', after: ', cleaned every brass gear by hand.', answers: [', who trained in Boston', 'who trained in Boston'], answerLine: 'Elena, who trained in Boston, cleaned every brass gear by hand.' },
      { before: 'Our family shop', hint: 'which / opened in 1904', after: ', still repairs antique clocks.', answers: [', which opened in 1904', 'which opened in 1904'], answerLine: 'Our family shop, which opened in 1904, still repairs antique clocks.' },
      { before: 'Gavin Walsh', hint: 'whose / shop still stands', after: ', values patient craftsmanship.', answers: [', whose shop still stands', 'whose shop still stands'], answerLine: 'Gavin Walsh, whose shop still stands, values patient craftsmanship.' },
      { before: 'The bronze plaque', hint: 'which / explains the origin', after: ', sits beside the cobblestone lane.', answers: [', which explains the origin', 'which explains the origin'], answerLine: 'The bronze plaque, which explains the origin, sits beside the cobblestone lane.' },
      { before: 'Mercer House', hint: 'whose / chimney is brick', after: ', is a famous feature of the square.', answers: [', whose chimney is brick', 'whose chimney is brick'], answerLine: 'Mercer House, whose chimney is brick, is a famous feature of the square.' },
    ],
    wordBank: ['heritage', 'founder', 'renovate', 'preserve', 'craftsmanship', 'monument'],
    vocabGaps: [
      { before: 'Historic squares and oak-lined lanes are a proud part of Savannah’s', after: '.', answers: ['heritage'] },
      { before: 'The workshop’s original', after: 'built that walnut bench over a century ago.', answers: ['founder'] },
      { before: 'City teams carefully', after: 'aging wooden porches instead of replacing them with plastic.', answers: ['renovate'] },
      { before: 'Restoring an heirloom clock helps a family', after: 'memories across generations.', answers: ['preserve'] },
      { before: 'A mechanism that ticks faithfully for 120 years proves extraordinary', after: '.', answers: ['craftsmanship'] },
      { before: 'Zara pauses beside the tall marble', after: 'to explain the square’s origin.', answers: ['monument'] },
    ],
    order: [
      { words: ['who trained', 'Elena,', 'in Boston,', 'cleaned every gear'], answer: ['Elena,', 'who trained', 'in Boston,', 'cleaned every gear'], end: '.', rule: 'A' },
      { words: ['which opened', 'The clock shop,', 'in 1904,', 'still stands today'], answer: ['The clock shop,', 'which opened', 'in 1904,', 'still stands today'], end: '.', rule: 'A' },
      { words: ['whose workbench', 'Our founder,', 'I still use,', 'loved fine craft'], answer: ['Our founder,', 'whose workbench', 'I still use,', 'loved fine craft'], end: '.', rule: 'B' },
      { words: ['whose pendulum', 'The antique clock,', 'had stopped,', 'ticks smoothly now'], answer: ['The antique clock,', 'whose pendulum', 'had stopped,', 'ticks smoothly now'], end: '.', rule: 'B' },
    ],
  },

  aiTask: {
    heading: 'AI Coach Interview: Historic Landmarks & Local Makers',
    topicTitle: 'Historic Landmarks & Local Makers',
    goalSummary:
      'Describe a memorable historic building, neighborhood, or local craftsperson over 3–5 turns. Use at least 3 Day 32 clauses — including BOTH Rule A (non-defining ", who…" / ", which…" — never "that"!) AND Rule B (possessive "whose + noun") — plus 2 lesson words.',
    openingMessage:
      'Hi! Today let’s practice adding rich background details smoothly between commas. Tell me about a historic street, landmark, or local shop you admire—try describing it with ", which…" or ", who…" and adding one possessive detail with "whose"!',
    openingAudio: '/audio/day32/coach_open.mp3',
    prompt: 'Describe a historic landmark, street, or craftsperson with your AI coach using non-defining relative clauses (, who / , which) and possessive "whose".',
    intent: 'opinion',
    placeholder: 'Type or speak a description, e.g. Old Harbor Square, which dates back a century, has a bakery whose founder still greets residents.',
    grammarRequirement: 'Use at least 3 clauses — including BOTH Rule A (non-defining ", who…" / ", which…") AND Rule B (possessive "whose + noun").',
    vocabRequirement: 'Use at least 2 words from today’s Vocabulary.',
    grammarGoalLabel: 'Non-defining & whose',
    vocabGoalLabel: 'Lesson vocabulary',
    turnsTarget: 3,
    maxTurns: 5,
    targetCountLabel: 'non-defining or whose clause',
    ideas: [
      'My favorite landmark is the Old Mill, which was built over a century ago beside the river.',
      'Mr. Sato, who has been a resident on our block for forty years, knows the origin of every plaque.',
      'I admire a tiny bookbindery, whose founder still preserves hand-stitched craftsmanship.',
      'City planners renovated the stone monument, whose carved arches remain our neighborhood’s best feature.',
    ],
    example:
      'One place I truly love is Union Market Hall, which was built more than a century ago in the heart of town. Inside sits a small watch shop, whose founder still repairs heirloom clocks by hand. My neighbor Clara, who works as a local heritage guide, told me the origin of the brass plaque near the front gate. Even the tall brick roof, whose chimney rises above the cobblestone alley, was carefully renovated to preserve its craftsmanship for future residents!',
  },
};
