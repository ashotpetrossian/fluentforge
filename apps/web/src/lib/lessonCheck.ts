/**
 * Pure answer-checking helpers for coursebook lessons (unit-tested in test/lessonCheck.test.ts).
 */
import type { LessonId } from '@fluentforge/curriculum';

/** Lowercase, fold diacritics, drop punctuation and apostrophes, collapse spaces. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[.,!?'"\u201C\u201D]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const HAS_CONTRACTION_FOLLOWERS =
  '(?:never|ever|already|just|also|always|not|been|gone|eaten|seen|taken|written|sung|swum|ridden|made|had|done|forgotten|felt|found|known|met|spoken|driven|broken|chosen|given|left|lost|paid|read|run|sent|spent|told|won|bought|brought|built|come|drunk|flown|gotten|got|grown|heard|kept|slept|taught|thought|worn|[a-z]{2,}ed)\\b';

/** Expand common contractions so contracted and full forms are both accepted. */
export function expandContractions(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\bi'm\b/gi, 'I am')
    .replace(/'m\b/g, ' am')
    .replace(/\b(i|you|we|they)'ve\b/gi, '$1 have')
    .replace(/'ve\b/g, ' have')
    .replace(/\bhaven't\b/gi, 'have not')
    .replace(/\bhasn't\b/gi, 'has not')
    .replace(new RegExp(`\\b(he|she|it|that|there)'s(?=\\s+${HAS_CONTRACTION_FOLLOWERS})`, 'gi'), '$1 has')
    .replace(/\b(he|she|it|that|there)'s\b/gi, '$1 is')
    .replace(/\b(you|we|they)'re\b/gi, '$1 are')
    .replace(/\bisn't\b/gi, 'is not')
    .replace(/\baren't\b/gi, 'are not')
    .replace(/\bwon't\b/gi, 'will not')
    .replace(/\bdidn't\b/gi, 'did not')
    .replace(/\bwasn't\b/gi, 'was not')
    .replace(/\bweren't\b/gi, 'were not')
    .replace(/\bdon't\b/gi, 'do not')
    .replace(/\bdoesn't\b/gi, 'does not')
    .replace(/\bshouldn't\b/gi, 'should not')
    .replace(/\bmustn't\b/gi, 'must not');
}

export function matchesAny(value: string, answers: readonly string[]): boolean {
  const v = normalize(expandContractions(value));
  if (!v) return false;
  return answers.some((a) => normalize(expandContractions(a)) === v);
}

export const FREQUENCY_WORDS = ['always', 'usually', 'often', 'sometimes', 'rarely', 'never'] as const;

const DAY1_VOCAB_PATTERNS: RegExp[] = [
  /\bwak(?:e|es|ing) up\b|\bwoke up\b/i,
  /\bget(?:s|ting)? up\b/i,
  /\balarm\b/i,
  /\bearly bird\b/i,
  /\bnight owl\b/i,
  /\bstay(?:s|ing)? up late\b/i,
  /\bnaps?\b/i,
  /\bnight shift\b/i,
  /\bsleepy\b/i,
  /\benergy\b/i,
];

const DAY2_VOCAB_PATTERNS: RegExp[] = [
  /\bbook(?:ed|ing|s)? (?:a |my |our |the )?flights?\b/i,
  /\bmiss(?:ed|ing|es)? (?:the |my |our |a )?(?:[a-z]+ )?bus\b/i,
  /\bcancel(?:ed|led|s|ing)?\b/i,
  /\bgate\b/i,
  /\bpassengers?\b/i,
  /\brent(?:ed|ing|s)? (?:a |the |my |our )?(?:[a-z]+ )?cars?\b/i,
  /\bdisappointed\b/i,
  /\bon schedule\b/i,
  /\broad trip\b/i,
  /\b(?:make|made|making) (?:[a-z]+ )?memories\b/i,
];

const DAY3_VOCAB_PATTERNS: RegExp[] = [
  /\bmov(?:e|es|ing|ed) in(?:to)?\b/i,
  /\bpack(?:s|ed|ing)?\b/i,
  /\bneighborhoods?\b/i,
  /\bfurniture\b/i,
  /\bsav(?:e|es|ed|ing) money\b/i,
  /\bsign(?:s|ed|ing)? up\b/i,
  /\bgoals?\b/i,
  /\binvit(?:e|es|ed|ing)\b/i,
  /\bdecisions?\b/i,
  /\blook(?:s|ed|ing)? forward to\b/i,
];

const DAY4_VOCAB_PATTERNS: RegExp[] = [
  /\bdowntown\b/i,
  /\bcrowded\b/i,
  /\bconvenient\b/i,
  /\blivel(?:y|ier|iest)\b/i,
  /\bpeaceful\b/i,
  /\bcommut(?:e|es|ing|ed)\b/i,
  /\baffordable\b/i,
  /\bscenery\b/i,
  /\blocal\b/i,
  /\batmosphere\b/i,
];

const DAY5_VOCAB_PATTERNS: RegExp[] = [
  /\bexperiences?\b/i,
  /\bbrave\b/i,
  /\bnervous\b/i,
  /\bproud\b/i,
  /\babroad\b/i,
  /\bdish(?:es)?\b/i,
  /\brecipes?\b/i,
  /\bperform(?:s|ed|ing)?\b/i,
  /\bstage\b/i,
  /\bunforgettable\b/i,
];

const DAY6_VOCAB_PATTERNS: RegExp[] = [
  /\badvice\b/i,
  /\bstretch(?:es|ed|ing)?\b/i,
  /\bscreens?\b/i,
  /\bfocus(?:es|ed|ing)?\b/i,
  /\bactive\b/i,
  /\bmemberships?\b/i,
  /\bsafety\b/i,
  /\bequipment\b/i,
  /\bwarm(?:s|ed|ing)? up\b/i,
  /\bhelmets?\b/i,
];

const DAY7_VOCAB_PATTERNS: RegExp[] = [
  /\bhobb(?:y|ies)\b/i,
  /\bcreative\b/i,
  /\bcommunit(?:y|ies)\b/i,
  /\bgarden(?:s|ing|er|ers)?\b/i,
  /\brelaxing\b/i,
  /\bskills?\b/i,
  /\btools?\b/i,
  /\bmeasur(?:e|es|ed|ing)\b/i,
  /\bwooden\b/i,
  /\bhandmade\b/i,
];

const NON_GERUND_ING =
  '(?:something|nothing|everything|anything|morning|evening|spring|thing|things|ring|king|wing|string|ceiling|wedding|building|clothing|feeling|meaning|beijing)';
const NON_FUTURE_ING_ADJ =
  '(?:exciting|amazing|relaxing|boring|interesting|surprising|tiring|confusing|disappointing|worrying|annoying|challenging|rewarding|encouraging|missing|willing|following|looking)';

const VERB_ING_PATTERN_RX = new RegExp(
  `\\b(?:enjoys?|enjoyed|finish(?:es|ed)?|avoids?|avoided|keeps?|kept|minds?|minded|suggests?|suggested|practi[cs](?:es?|ed)|miss(?:es|ed)?)\\s+(?!${NON_GERUND_ING}\\b)[a-z]{2,}ing\\b`,
  'gi',
);
const VERB_TO_PATTERN_RX =
  /\b(?:decides?|decided|hopes?|hoped|hoping|plans?|planned|planning|wants?|wanted|learns?|learned|learning|promises?|promised|offers?|offered|would\s+(?:really\s+)?(?:like|love)|['’]d\s+(?:really\s+)?(?:like|love))\s+to\s+[a-z]{2,}\b/gi;
const VERB_PATTERN_RX = new RegExp(
  `\\b(?:(?:enjoys?|enjoyed|finish(?:es|ed)?|avoids?|avoided|keeps?|kept|minds?|minded|suggests?|suggested|practi[cs](?:es?|ed)|miss(?:es|ed)?)\\s+(?!${NON_GERUND_ING}\\b)[a-z]{2,}ing|(?:decides?|decided|hopes?|hoped|hoping|plans?|planned|planning|wants?|wanted|learns?|learned|learning|promises?|promised|offers?|offered|would\\s+(?:really\\s+)?(?:like|love)|['’]d\\s+(?:really\\s+)?(?:like|love))\\s+to\\s+[a-z]{2,})\\b`,
  'gi',
);

function baseToGerund(base: string): string {
  const b = base.toLowerCase();
  const special: Record<string, string> = {
    get: 'getting',
    run: 'running',
    sit: 'sitting',
    cut: 'cutting',
    plan: 'planning',
    stop: 'stopping',
    swim: 'swimming',
    shop: 'shopping',
    put: 'putting',
    knit: 'knitting',
    chat: 'chatting',
    jog: 'jogging',
    begin: 'beginning',
    lie: 'lying',
    tie: 'tying',
    die: 'dying',
  };
  if (special[b]) return special[b]!;
  if (b.endsWith('e') && !b.endsWith('ee') && b.length > 2) return `${b.slice(0, -1)}ing`;
  return `${b}ing`;
}

function gerundToBase(ing: string): string {
  const w = ing.toLowerCase();
  const map: Record<string, string> = {
    getting: 'get',
    running: 'run',
    sitting: 'sit',
    cutting: 'cut',
    planning: 'plan',
    stopping: 'stop',
    swimming: 'swim',
    shopping: 'shop',
    knitting: 'knit',
    chatting: 'chat',
    jogging: 'jog',
    beginning: 'begin',
    making: 'make',
    writing: 'write',
    practicing: 'practice',
    practising: 'practise',
    taking: 'take',
    using: 'use',
    having: 'have',
    giving: 'give',
    living: 'live',
    moving: 'move',
    baking: 'bake',
    saving: 'save',
    riding: 'ride',
    coming: 'come',
    leaving: 'leave',
    sharing: 'share',
    measuring: 'measure',
    dancing: 'dance',
    biking: 'bike',
    hiking: 'hike',
    hoping: 'hope',
    smiling: 'smile',
    driving: 'drive',
    serving: 'serve',
    choosing: 'choose',
    closing: 'close',
    losing: 'lose',
    changing: 'change',
    inviting: 'invite',
    creating: 'create',
    improving: 'improve',
    arriving: 'arrive',
    deciding: 'decide',
    promising: 'promise',
    organizing: 'organize',
    exploring: 'explore',
    lying: 'lie',
    tying: 'tie',
  };
  if (map[w]) return map[w]!;
  return w.endsWith('ing') ? w.slice(0, -3) : w;
}

const MODAL_FORM_RX =
  /\b(?:(?:(?<!\b(?:don['’]t|doesn['’]t|do not|does not)\s+)(?:shouldn['’]t|should not|should|mustn['’]t|must not|must)\s+(?!to\b)(?:i\b|[a-z]{2,}))|(?:(?:don['’]t|do not|doesn['’]t|does not)\s+have to|(?<!\b(?:he|she|it|everyone|everybody)\s+)have to|(?<!\b(?:doesn['’]t|does not|don['’]t|do not)\s+)has to)\s+[a-z]{2,})\b/gi;

const PP_PARTICIPLES =
  'been|gone|eaten|seen|taken|written|sung|swum|ridden|made|had|done|forgotten|felt|found|known|met|spoken|driven|broken|chosen|given|left|lost|paid|read|run|sent|spent|told|won|bought|brought|built|come|drunk|flown|gotten|got|grown|heard|kept|slept|taught|thought|worn|[a-z]{2,}ed';

const PRESENT_PERFECT_RX = new RegExp(
  `\\b(?:(?:have|has|haven['’]t|hasn['’]t|have not|has not|['’]ve|['’]s)\\s+(?:never\\s+|ever\\s+|always\\s+|also\\s+|already\\s+|just\\s+|only\\s+)?(?:${PP_PARTICIPLES})\\b|(?:have|has)\\s+(?:you|we|they|he|she|it|i)\\s+(?:ever\\s+)?(?:${PP_PARTICIPLES})\\b)`,
  'gi',
);

const SUPERLATIVE_CORE =
  'most\\s+[a-z]{3,}|least\\s+[a-z]{3,}|best|worst|farthest|furthest|quietest|noisiest|cheapest|fastest|slowest|shortest|smallest|biggest|highest|lowest|busiest|easiest|happiest|nicest|closest|warmest|coldest|cleanest|safest|liveliest|newest|oldest|calmest|loudest|hottest|prettiest|sunniest|friendliest|greenest|brightest|widest|simplest';

const COMPARISON_FORM_RX = new RegExp(
  `\\b(?:the\\s+(?:${SUPERLATIVE_CORE})|(?:more|less)\\s+(?:crowded|convenient|affordable|peaceful|lively|beautiful|expensive|interesting|relaxing|comfortable|modern|popular|famous|exciting|boring|difficult|important|friendly|useful|colorful|dangerous)\\b|better|worse|farther|further|quieter|louder|noisier|cheaper|faster|slower|shorter|smaller|bigger|higher|lower|busier|easier|happier|nicer|closer|warmer|colder|cleaner|safer|livelier|newer|older|calmer|hotter|prettier|sunnier|friendlier|greener|brighter|wider|simpler)\\b`,
  'gi',
);

const FUTURE_FORM_RX = new RegExp(
  `\\b(?:(?:am|is|are|['’]m|['’]s|['’]re|isn['’]t|aren['’]t)\\s+(?:not\\s+)?(?:also\\s+)?(?:really\\s+)?(?:going to\\s+[a-z]{2,}|(?!${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing)|(?:are|is|am)\\s+(?:you|we|they|he|she|it|i)\\s+(?:going to\\s+[a-z]{2,}|(?!${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing))\\b`,
  'gi',
);

const PAST_VERB_RX =
  /\b(went|took|met|gave|drove|made|felt|got|bought|saw|ate|came|left|found|had|told|sat|knew|was|were|did|didn't|planned|missed|started|walked|played|talked|stopped|booked|arrived|checked|waited|canceled|cancelled|decided|laughed|visited|stayed|enjoyed|traveled|travelled|rented|wanted|died|rained|snowed)\b/gi;

const PAST_TO_BASE: Record<string, string> = {
  went: 'go',
  took: 'take',
  met: 'meet',
  gave: 'give',
  drove: 'drive',
  made: 'make',
  felt: 'feel',
  got: 'get',
  bought: 'buy',
  saw: 'see',
  ate: 'eat',
  came: 'come',
  left: 'leave',
  had: 'have',
  arrived: 'arrive',
  booked: 'book',
  missed: 'miss',
  canceled: 'cancel',
  stayed: 'stay',
  wanted: 'want',
  walked: 'walk',
  enjoyed: 'enjoy',
  planned: 'plan',
  visited: 'visit',
  stopped: 'stop',
  decided: 'decide',
  rented: 'rent',
};

export interface WordOrderFix {
  from: string;
  to: string;
  why: string;
  rule: 'A' | 'B';
}

export interface WritingCheck {
  sentences: number;
  /** Grammar target tokens detected (e.g. frequency adverbs on Day 1, past verbs on Day 2). */
  grammarMatches: string[];
  /** Legacy alias kept for Day 1 tests. */
  frequencyWords: string[];
  vocabularyCount: number;
  fixes: WordOrderFix[];
  nextTip: string;
}

/** Offline checker for the Day 1 AI Work task: counts targets and finds adverb word-order mistakes. */
export function checkRoutineWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(/\b(always|usually|often|sometimes|rarely|never)\b/gi) ?? []).map((w) => w.toLowerCase());
  const frequencyWords = [...new Set(found)];
  const vocabularyCount = DAY1_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const beWrong = /\b(I|you|we|they|he|she|it)\s+(always|usually|often|sometimes|rarely|never)\s+(am|is|are)\b/gi;
  for (const m of text.matchAll(beWrong)) {
    fixes.push({ from: m[0], to: `${m[1]} ${m[3]} ${m[2]}`, why: 'With am / is / are, the adverb goes after.', rule: 'B' });
  }
  const verbWrong =
    /\b(I|you|we|they|he|she)\s+(drink|drinks|eat|eats|go|goes|watch|watches|take|takes|get|gets|wake|wakes|play|plays|read|reads|work|works|walk|walks|have|has|cook|cooks|drive|drives)\s+(?:(always|usually|never|rarely)\b|(often|sometimes)(?=\s+[a-z]))/gi;
  for (const m of text.matchAll(verbWrong)) {
    const adv = m[3] ?? m[4]!;
    fixes.push({ from: m[0], to: `${m[1]} ${adv} ${m[2]}`, why: 'The adverb goes before the main verb.', rule: 'A' });
  }

  let nextTip: string;
  if (frequencyWords.length < 3) nextTip = 'Add more frequency words. Try one with be, like \u201CI\u2019m usually tired after lunch.\u201D';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, for example \u201Cnight owl\u201D or \u201Ctake a nap\u201D.';
  else if (sentences < 5) nextTip = `Write ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} about what you enjoy.`;
  else nextTip = 'Ask a question too, like \u201CHow often do you stay up late?\u201D Then answer it.';

  return { sentences, grammarMatches: frequencyWords, frequencyWords, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 2 AI Work: checks Past Simple verbs, did/didn't + base verb, and vocabulary. */
export function checkPastStoryWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(PAST_VERB_RX) ?? []).map((w) => w.toLowerCase());
  const pastVerbs = [...new Set(found)];
  const vocabularyCount = DAY2_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const pastKeys = Object.keys(PAST_TO_BASE).join('|');
  const didntPast = new RegExp(`\\b(didn['’]t|did not)\\s+(${pastKeys})\\b`, 'gi');
  for (const m of text.matchAll(didntPast)) {
    const base = PAST_TO_BASE[m[2]!.toLowerCase()];
    if (base) {
      fixes.push({
        from: m[0],
        to: `${m[1]} ${base}`,
        why: 'After didn’t / did not, use the base verb (Rule B).',
        rule: 'B',
      });
    }
  }
  const didSubjPast = new RegExp(`\\b(did)\\s+(I|you|we|they|he|she|it)\\s+(${pastKeys})\\b`, 'gi');
  for (const m of text.matchAll(didSubjPast)) {
    const base = PAST_TO_BASE[m[3]!.toLowerCase()];
    if (base) {
      fixes.push({
        from: m[0],
        to: `${m[1]} ${m[2]} ${base}`,
        why: 'In past questions with did, keep the main verb in its base form (Rule B).',
        rule: 'B',
      });
    }
  }
  const irregEd = /\b(goed|taked|meeted|drived|maked|feeled|buyed|eated)\b/gi;
  const irregMap: Record<string, string> = {
    goed: 'went',
    taked: 'took',
    meeted: 'met',
    drived: 'drove',
    maked: 'made',
    feeled: 'felt',
    buyed: 'bought',
    eated: 'ate',
  };
  for (const m of text.matchAll(irregEd)) {
    const fixed = irregMap[m[1]!.toLowerCase()];
    if (fixed) {
      fixes.push({
        from: m[0],
        to: fixed,
        why: `This verb is irregular in the past simple: use "${fixed}" (Rule A).`,
        rule: 'A',
      });
    }
  }

  const hasDid = /\b(didn['’]t|did not|did)\b/i.test(text);
  let nextTip: string;
  if (pastVerbs.length < 3) nextTip = 'Add more Past Simple verbs (for example: went, booked, arrived, met, felt).';
  else if (!hasDid) nextTip = 'Include one negative with didn’t or a past question, like \u201CWe didn\u2019t arrive on schedule.\u201D';
  else if (vocabularyCount < 2) nextTip = 'Try using two phrases from Vocabulary, like \u201Cbook a flight\u201D, \u201Con schedule\u201D, or \u201Cmake memories\u201D.';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining how the day ended.`;
  else nextTip = 'Nice story! Next, try adding one detail about why you felt surprised or glad at the end.';

  return { sentences, grammarMatches: pastVerbs, frequencyWords: pastVerbs, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 3 AI Work: checks going to + base verb, Present Continuous arrangements, and vocabulary. */
export function checkFuturePlansWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(FUTURE_FORM_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
  const futureForms = [...new Set(found)];
  const vocabularyCount = DAY3_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const goingToIng = new RegExp(
    `\\bgoing to\\s+(?!${NON_GERUND_ING}\\b)([a-z]{3,}ing)\\b(?!\\s+(?:club|class|classes|lesson|lessons|camp|pool|mall|center|lot|room|hall|party|yoga|walk|run|session|workshop|school|trip)\\b)`,
    'gi',
  );
  for (const m of text.matchAll(goingToIng)) {
    const base = gerundToBase(m[1]!);
    fixes.push({
      from: m[0],
      to: `going to ${base}`,
      why: 'After going to, use the base verb (no -ing) — Rule A.',
      rule: 'A',
    });
  }
  const missingBeGoing = /(?<!\b(?:do|does|am|is|are|was|were)\s+)\b(I|you|we|they|he|she)\s+going to\b/gi;
  for (const m of text.matchAll(missingBeGoing)) {
    const subj = m[1]!;
    const lower = subj.toLowerCase();
    const be = lower === 'i' ? 'am' : lower === 'he' || lower === 'she' ? 'is' : 'are';
    fixes.push({
      from: m[0],
      to: `${subj} ${be} going to`,
      why: 'Remember am / is / are before going to (Rule A).',
      rule: 'A',
    });
  }
  const doGoing = /\b(do|does)\s+(I|you|we|they|he|she)\s+going to\b/gi;
  for (const m of text.matchAll(doGoing)) {
    const subj = m[2]!;
    const lower = subj.toLowerCase();
    const be = lower === 'i' ? 'Am' : lower === 'he' || lower === 'she' ? 'Is' : 'Are';
    fixes.push({
      from: m[0],
      to: `${be} ${subj} going to`,
      why: 'In going to questions, use Am / Is / Are — not Do / Does (Rule A).',
      rule: 'A',
    });
  }

  let nextTip: string;
  if (futureForms.length < 3) nextTip = 'Add more future forms using "be going to" or "am / is / are + -ing".';
  else if (vocabularyCount < 2) nextTip = 'Use two phrases from Vocabulary, like "save money", "sign up", or "look forward to".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} about a fixed plan on your calendar.`;
  else nextTip = 'Great future plans! Try adding one negative plan with "I’m not going to…".';

  return { sentences, grammarMatches: futureForms, frequencyWords: futureForms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 4 AI Work: checks comparatives, superlatives, common errors, and vocabulary. */
export function checkComparisonWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(COMPARISON_FORM_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' '));
  const comparisons = [...new Set(found)];
  const vocabularyCount = DAY4_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const shortComp =
    'better|worse|farther|further|quieter|louder|noisier|cheaper|faster|slower|shorter|smaller|bigger|higher|lower|busier|easier|happier|nicer|closer|warmer|colder|cleaner|safer|livelier|newer|older|calmer';
  const doubleComp = new RegExp(`\\bmore\\s+(${shortComp})\\b`, 'gi');
  for (const m of text.matchAll(doubleComp)) {
    fixes.push({
      from: m[0],
      to: m[1]!,
      why: `Never use "more" before "${m[1]}" — it is already a comparative (Rule A).`,
      rule: 'A',
    });
  }
  const doubleSup =
    /\bmost\s+(best|worst|farthest|furthest|quietest|noisiest|cheapest|fastest|slowest|shortest|smallest|biggest|highest|lowest|busiest|easiest|happiest|nicest|closest|warmest|coldest|cleanest|safest|liveliest|newest|oldest|calmest|loudest)\b/gi;
  for (const m of text.matchAll(doubleSup)) {
    fixes.push({
      from: m[0],
      to: m[1]!,
      why: `Never use "most" before "${m[1]}" — it is already a superlative (Rule B).`,
      rule: 'B',
    });
  }
  const wrongIrreg: Record<string, { to: string; rule: 'A' | 'B' }> = {
    gooder: { to: 'better', rule: 'A' },
    badder: { to: 'worse', rule: 'A' },
    'more good': { to: 'better', rule: 'A' },
    'more bad': { to: 'worse', rule: 'A' },
    goodest: { to: 'best', rule: 'B' },
    baddest: { to: 'worst', rule: 'B' },
    'most good': { to: 'best', rule: 'B' },
    'most bad': { to: 'worst', rule: 'B' },
    convenienter: { to: 'more convenient', rule: 'A' },
    crowdeder: { to: 'more crowded', rule: 'A' },
    peacefuler: { to: 'more peaceful', rule: 'A' },
    affordabler: { to: 'more affordable', rule: 'A' },
  };
  const irregRx = /\b(gooder|badder|more good|more bad|goodest|baddest|most good|most bad|convenienter|crowdeder|peacefuler|affordabler)\b/gi;
  for (const m of text.matchAll(irregRx)) {
    const fix = wrongIrreg[m[1]!.toLowerCase()];
    if (fix) {
      fixes.push({
        from: m[0],
        to: fix.to,
        why: `Use "${fix.to}" instead of "${m[0]}" (Rule ${fix.rule}).`,
        rule: fix.rule,
      });
    }
  }
  const compThen = new RegExp(`\\b(${shortComp}|(?:more|less)\\s+(?!(?:${shortComp})\\b)[a-z]{3,})\\s+then(?=\\s+[a-z])`, 'gi');
  for (const m of text.matchAll(compThen)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} than`,
      why: 'Use "than" (with an A) for comparisons, not "then" (Rule A).',
      rule: 'A',
    });
  }

  const hasSuperlative = new RegExp(`\\bthe\\s+(?:${SUPERLATIVE_CORE})\\b`, 'i').test(text);
  let nextTip: string;
  if (comparisons.length < 3) nextTip = 'Add more comparisons using "-er than" or "more … than" (e.g., quieter, more affordable).';
  else if (!hasSuperlative) nextTip = 'Include at least one superlative with "the" (for example: "the best atmosphere" or "the most peaceful").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "downtown", "commute", "affordable", or "atmosphere".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining which place you prefer and why.`;
  else nextTip = 'Great comparisons! Try adding a strength booster like "much quieter" or "far more convenient".';

  return { sentences, grammarMatches: comparisons, frequencyWords: comparisons, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 5 AI Work: checks Present Perfect forms, ever/never, irregular V3 mistakes, and vocabulary. */
export function checkExperienceWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(PRESENT_PERFECT_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
  const perfForms = [...new Set(found)];
  const vocabularyCount = DAY5_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const badParticiple: Record<string, string> = {
    went: 'been',
    ate: 'eaten',
    saw: 'seen',
    took: 'taken',
    wrote: 'written',
    sang: 'sung',
    swam: 'swum',
    rode: 'ridden',
    did: 'done',
    forgot: 'forgotten',
  };
  const badKeys = Object.keys(badParticiple).join('|');
  const haveBadV3 = new RegExp(`\\b(have|has|haven['’]t|hasn['’]t|['’]ve)\\s+(ever\\s+|never\\s+|already\\s+|also\\s+)?(${badKeys})\\b`, 'gi');
  for (const m of text.matchAll(haveBadV3)) {
    const fixed = badParticiple[m[3]!.toLowerCase()];
    if (fixed) {
      fixes.push({
        from: m[0],
        to: `${m[1]} ${m[2] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(),
        why: `With have / has, use the past participle "${fixed}" instead of "${m[3]}" (Rule A).`,
        rule: 'A',
      });
    }
  }
  const haveSubjBadV3 = new RegExp(`\\b(have|has)\\s+(I|you|we|they|he|she|it)\\s+(ever\\s+)?(${badKeys})\\b`, 'gi');
  for (const m of text.matchAll(haveSubjBadV3)) {
    const fixed = badParticiple[m[4]!.toLowerCase()];
    if (fixed) {
      fixes.push({
        from: m[0],
        to: `${m[1]} ${m[2]} ${m[3] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(),
        why: `In Present Perfect questions, use the past participle "${fixed}" (Rule A).`,
        rule: 'A',
      });
    }
  }
  const doubleNeg = /\b(haven['’]t|hasn['’]t|have not|has not)\s+never\b/gi;
  for (const m of text.matchAll(doubleNeg)) {
    const aux = m[1]!.toLowerCase().startsWith('has') ? 'has' : 'have';
    fixes.push({
      from: m[0],
      to: `${aux} never`,
      why: 'Use a positive verb with "never" (have never / has never, not haven’t never) — Rule A.',
      rule: 'A',
    });
  }

  const hasEverNever = /\b(ever|never)\b/i.test(text);
  let nextTip: string;
  if (perfForms.length < 3) nextTip = 'Add more Present Perfect forms using "have / has + past participle" (e.g., have tried, have been, have never seen).';
  else if (!hasEverNever) nextTip = 'Include "ever" or "never", like "I have never performed on a stage."';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "abroad", "recipe", "nervous", "proud", or "unforgettable".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} giving one Past Simple detail about when it happened.`;
  else nextTip = 'Great experiences! Try adding a Past Simple follow-up sentence telling when one experience happened.';

  return { sentences, grammarMatches: perfForms, frequencyWords: perfForms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 6 AI Work: checks advice & obligation modals, common modal mistakes, and vocabulary. */
export function checkModalsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(MODAL_FORM_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
  const modalForms = [...new Set(found)];
  const vocabularyCount = DAY6_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const modalTo = /\b(shouldn['’]t|should not|should|mustn['’]t|must not|must)\s+to\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(modalTo)) {
    const isAdvice = m[1]!.toLowerCase().startsWith('should');
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]}`,
      why: `Never put "to" after ${m[1]} — use the base verb directly (Rule ${isAdvice ? 'A' : 'B'}).`,
      rule: isAdvice ? 'A' : 'B',
    });
  }
  const dontShould = /\b(don['’]t|doesn['’]t|do not|does not)\s+should\b/gi;
  for (const m of text.matchAll(dontShould)) {
    fixes.push({
      from: m[0],
      to: "shouldn't",
      why: 'Form the negative directly as "shouldn’t" (or "should not"), never "don’t / doesn’t should" (Rule A).',
      rule: 'A',
    });
  }
  const thirdPersonHaveTo = /\b(he|she|it|everyone|everybody)\s+have to\b/gi;
  for (const m of text.matchAll(thirdPersonHaveTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} has to`,
      why: `With "${m[1]}", use "has to" instead of "have to" (Rule B).`,
      rule: 'B',
    });
  }
  const doesntHasTo = /\b(doesn['’]t|does not|don['’]t|do not)\s+has to\b/gi;
  for (const m of text.matchAll(doesntHasTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} have to`,
      why: 'After doesn’t / don’t, always use the base form "have to" (Rule B).',
      rule: 'B',
    });
  }

  const hasAdvice = /\b(shouldn['’]t|should not|should)\b/i.test(text);
  const hasObligation = /\b(have to|has to|don['’]t have to|do not have to|doesn['’]t have to|does not have to|mustn['’]t|must not|must)\b/i.test(text);
  let nextTip: string;
  if (modalForms.length < 3) nextTip = 'Add more modal expressions (for example: should stretch, don’t have to buy, have to wear).';
  else if (!hasAdvice) nextTip = 'Include at least one piece of friendly advice with "should" or "shouldn’t".';
  else if (!hasObligation) nextTip = 'Include at least one rule or choice with "have to", "don’t have to", "must", or "mustn’t".';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "stretch", "focus", "membership", "safety", or "helmet".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} contrasting what is optional (don’t have to) with what is required (have to / must).`;
  else nextTip = 'Clear advice and rules! Try adding one sentence contrasting "don’t have to" (optional) with "mustn’t" (not allowed).';

  return { sentences, grammarMatches: modalForms, frequencyWords: modalForms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 7 AI Work: checks verb + -ing vs. verb + to patterns, common mix-ups, and vocabulary. */
export function checkVerbPatternsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(VERB_PATTERN_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
  const patterns = [...new Set(found)];
  const vocabularyCount = DAY7_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const ingVerbWithTo =
    /\b(enjoys?|enjoyed|finish(?:es|ed)?|avoids?|avoided|keeps?|kept|minds?|minded|suggests?|suggested|practi[cs](?:es?|ed))\s+to\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(ingVerbWithTo)) {
    const gerund = baseToGerund(m[2]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} ${gerund}`,
      why: `After "${m[1]}", use verb-ing ("${gerund}") instead of "to ${m[2]}" (Rule A).`,
      rule: 'A',
    });
  }
  const toVerbWithIng = new RegExp(
    `\\b(decides?|decided|hopes?|hoped|plans?|planned|wants?|wanted|promises?|promised|offers?|offered|would\\s+(?:like|love)|['’]d\\s+(?:like|love))\\s+(?!${NON_GERUND_ING}\\b)([a-z]{3,}ing)\\b`,
    'gi',
  );
  for (const m of text.matchAll(toVerbWithIng)) {
    const base = gerundToBase(m[2]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} to ${base}`,
      why: `After "${m[1]}", use "to ${base}" instead of "${m[2]}" (Rule B).`,
      rule: 'B',
    });
  }

  const hasIng = VERB_ING_PATTERN_RX.test(text);
  VERB_ING_PATTERN_RX.lastIndex = 0;
  const hasTo = VERB_TO_PATTERN_RX.test(text);
  VERB_TO_PATTERN_RX.lastIndex = 0;

  let nextTip: string;
  if (patterns.length < 3) nextTip = 'Add more verb patterns (for example: enjoy working, avoid rushing, decided to join, hope to learn).';
  else if (!hasIng) nextTip = 'Include at least one verb + -ing form (for example: "I enjoy working with my hands").';
  else if (!hasTo) nextTip = 'Include at least one verb + to + base verb form (for example: "I would like to learn a new skill").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "hobby", "creative", "community", "relaxing", or "handmade".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} describing a skill you hope to learn next.`;
  else nextTip = 'Great verb patterns! Try adding one sentence with "don’t mind + -ing" or "would like to + base verb".';

  return { sentences, grammarMatches: patterns, frequencyWords: patterns, vocabularyCount, fixes, nextTip };
}

export function checkLessonWriting(lessonId: LessonId, text: string): WritingCheck {
  if (lessonId === 'day-2') return checkPastStoryWriting(text);
  if (lessonId === 'day-3') return checkFuturePlansWriting(text);
  if (lessonId === 'day-4') return checkComparisonWriting(text);
  if (lessonId === 'day-5') return checkExperienceWriting(text);
  if (lessonId === 'day-6') return checkModalsWriting(text);
  if (lessonId === 'day-7') return checkVerbPatternsWriting(text);
  return checkRoutineWriting(text);
}
