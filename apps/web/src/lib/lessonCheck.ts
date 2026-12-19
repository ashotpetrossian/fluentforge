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

const DAY8_VOCAB_PATTERNS: RegExp[] = [
  /\bstorms?\b/i,
  /\bsuddenly\b/i,
  /\bpower\b/i,
  /\bflashlights?\b/i,
  /\bcandles?\b/i,
  /\bneighbors?\b/i,
  /\bstrangers?\b/i,
  /\bumbrellas?\b/i,
  /\bshelters?\b/i,
  /\bgrateful\b/i,
];

const DAY9_VOCAB_PATTERNS: RegExp[] = [
  /\bforecasts?\b/i,
  /\btrails?\b/i,
  /\bbackpacks?\b/i,
  /\bsunscreen\b/i,
  /\bdaylight\b/i,
  /\bbackups?\b/i,
  /\btents?\b/i,
  /\bvolunteers?\b/i,
  /\bremind(?:s|ed|ing)?\b/i,
  /\borganiz(?:e|es|ed|ing)\b/i,
];

const DAY10_VOCAB_PATTERNS: RegExp[] = [
  /\bsettl(?:e|es|ed|ing) in\b/i,
  /\bfamiliar\b/i,
  /\bcozy\b/i,
  /\brecently\b/i,
  /\bcolleagues?\b/i,
  /\bcustomers?\b/i,
  /\bdeliver(?:s|ed|ing)?\b/i,
  /\bimprov(?:e|es|ed|ing)\b/i,
  /\brepair(?:s|ed|ing)?\b/i,
  /\bcelebrat(?:e|es|ed|ing)\b/i,
];

const DAY11_VOCAB_PATTERNS: RegExp[] = [
  /\bingredients?\b/i,
  /\bgrocer(?:y|ies)\b/i,
  /\bportions?\b/i,
  /\bflavors?\b/i,
  /\bsnacks?\b/i,
  /\bprepar(?:e|es|ed|ing)\b/i,
  /\bbalanced\b/i,
  /\bwast(?:e|es|ed|ing)\b/i,
  /\bcontainers?\b/i,
  /\bbudgets?\b/i,
];

const DAY12_VOCAB_PATTERNS: RegExp[] = [
  /\bmentors?\b/i,
  /\bencourag(?:e|es|ed|ing)\b/i,
  /\btrust(?:s|ed|ing)?\b/i,
  /\breliable\b/i,
  /\bgenerous\b/i,
  /\bgather(?:s|ed|ing)?\b/i,
  /\bregularly\b/i,
  /\bmeaningful\b/i,
  /\bsupport(?:s|ed|ing)?\b/i,
  /\bbelong(?:s|ed|ing)?\b/i,
];

const DAY13_VOCAB_PATTERNS: RegExp[] = [
  /\bchildhood\b/i,
  /\bhandwritten\b/i,
  /\bborrow(?:s|ed|ing)?\b/i,
  /\bcollect(?:s|ed|ing|ions?)?\b/i,
  /\btraditions?\b/i,
  /\bgenerations?\b/i,
  /\bdiar(?:y|ies)\b/i,
  /\bradios?\b/i,
  /\bpatient(?:ly)?\b/i,
  /\bdigital(?:ly)?\b/i,
];

const DAY14_VOCAB_PATTERNS: RegExp[] = [
  /\bclues?\b/i,
  /\buncertain\b/i,
  /\bdelay(?:s|ed|ing)?\b/i,
  /\bnotic(?:e|es|ed|ing)\b/i,
  /\bempty\b/i,
  /\blocked\b/i,
  /\bprobably\b/i,
  /\bguess(?:es|ed|ing)?\b/i,
  /\bexplain(?:s|ed|ing)?\b/i,
  /\bconfirm(?:s|ed|ing)?\b/i,
];

const NON_GERUND_ING =
  '(?:something|nothing|everything|anything|morning|evening|spring|thing|things|ring|king|wing|string|ceiling|wedding|building|clothing|feeling|meaning|beijing)';
const NON_FUTURE_ING_ADJ =
  '(?:exciting|amazing|relaxing|boring|interesting|surprising|tiring|confusing|disappointing|worrying|annoying|challenging|rewarding|encouraging|missing|willing|following|looking)';

const PAST_CONT_RX = new RegExp(
  `\\b(?:(?:(?<!\\b(?:we|they|you|didn['’]t|did not)\\s+)(?:wasn['’]t|was not|was)|(?<!\\b(?:i|he|she|it|didn['’]t|did not)\\s+)(?:weren['’]t|were not|were))\\s+(?:still\\s+|just\\s+|also\\s+|really\\s+|not\\s+|always\\s+)?(?!going\\s+to\\b|${NON_GERUND_ING}\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing|(?:was\\s+(?:i|he|she|it)|were\\s+(?:you|we|they))\\s+(?:still\\s+)?(?!going\\s+to\\b|${NON_GERUND_ING}\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing)\\b`,
  'gi',
);

const FIRST_COND_WILL_RX =
  /(?<!\bif\s+(?:i|you|we|they|he|she|it|everyone|anyone|rain|the weather)\s+)(?<!\b(?:don['’]t|doesn['’]t|do not|does not)\s+)(?:\b(?:won['’]t|will not|will)\b|['’]ll)\s+(?!to\b)(?:also\s+|still\s+|definitely\s+|probably\s+)?[a-z]{2,}\b/gi;

const DAY10_DURATION_UNIT = '(?:minutes?|hours?|days?|weeks?|months?|years?|decades?)';
const DAY10_DURATION_NUM = '(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|several|many|a\\s+few|a\\s+couple\\s+of|\\d+)';
const DAY10_FOR_SINCE_RX = new RegExp(
  `\\b(?:for\\s+(?:a\\s+long\\s+time|a\\s+while|ages|${DAY10_DURATION_NUM}\\s+${DAY10_DURATION_UNIT})|since\\s+(?!${DAY10_DURATION_NUM}\\s+${DAY10_DURATION_UNIT}\\b)(?:19\\d\\d|20\\d\\d|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|last\\b|yesterday\\b|childhood\\b|college\\b|school\\b|i\\b|we\\b|he\\b|she\\b|they\\b|the\\b))\\b`,
  'i',
);

const DAY11_UNCOUNTABLE =
  '(?:water|salt|sugar|butter|oil|cooking\\s+oil|olive\\s+oil|milk|rice|pasta|bread|soup|broth|food|money|time|space|waste|flavor|information|advice|furniture|luggage|coffee|tea|juice|cheese|meat|fruit|produce|flour|honey|pepper|traffic|homework|music|weather|help|planning|energy)';
const DAY11_PLURAL_COUNT =
  '(?:apples|eggs|snacks|vegetables|lemons|tomatoes|onions|potatoes|bananas|oranges|carrots|beans|ingredients|portions|containers|bags|bottles|bowls|cups|plates|meals|groceries|people|students|friends|dishes|cookies|cakes|sandwiches|items|things|hours|minutes|days|dollars|questions|ideas)';
const DAY11_ENOUGH_ADJ =
  '(?:warm|hot|cold|cool|big|small|large|fresh|sweet|salty|spicy|rich|healthy|simple|clean|fast|quick|easy|good|strong|old|long|tall|high|cheap|light|heavy|full|ready|quiet|bright|soft|hard|tasty|delicious|balanced)';
const DAY11_QUANT_RX = new RegExp(
  `\\b(?:(?:too\\s+many|how\\s+many|a\\s+few|many)\\s+(?!${DAY11_UNCOUNTABLE}\\b)[a-z]{2,}|(?:too\\s+much|how\\s+much|a\\s+little|much)\\s+(?!${DAY11_PLURAL_COUNT}\\b)[a-z]{2,}|(?:some|any|a\\s+lot\\s+of)\\s+[a-z]{2,}|enough\\s+(?!${DAY11_ENOUGH_ADJ}\\b)[a-z]{2,}|${DAY11_ENOUGH_ADJ}\\s+enough)\\b`,
  'gi',
);
const DAY11_RULE_B_RX = new RegExp(
  `\\b(?:too\\s+many\\s+(?!${DAY11_UNCOUNTABLE}\\b)[a-z]{2,}|too\\s+much\\s+(?!${DAY11_PLURAL_COUNT}\\b)[a-z]{2,}|enough\\s+(?!${DAY11_ENOUGH_ADJ}\\b)[a-z]{2,}|${DAY11_ENOUGH_ADJ}\\s+enough)\\b`,
  'i',
);

const DAY12_PERSON_NOUNS =
  '(?:person|people|friend|friends|mentor|mentors|teacher|teachers|neighbor|neighbors|student|students|painter|painters|writer|writers|colleague|colleagues|someone|somebody|anyone|everybody|everyone|man|woman|doctor|coach|boss|parent|parents|mother|father|sister|brother|artist|artists|musician|musicians|volunteer|volunteers|resident|residents)';
const DAY12_PLACE_NOUNS =
  '(?:place|places|spot|spots|room|rooms|studio|studios|park|parks|caf[eé]|caf[eé]s|shop|shops|city|cities|town|towns|street|streets|corner|corners|bench|benches|seat|seats|building|buildings|library|museum|garden|neighborhood|home|house|apartment|restaurant|school|office|gym|beach|lake|market|square|hall|club|center)';
const DAY12_THING_ONLY_NOUNS =
  '(?:book|books|picture|pictures|portrait|portraits|thing|things|song|songs|movie|movies|story|stories|box|table|tables|chair|chairs|bench|benches|seat|seats|studio|room|park|caf[eé]|shop|city|town|advice|feedback|painting|paintings)';
const DAY12_PLACE_VERB = '(?:is|are|was|were|has|have|opens?|closes?|looks?|sells?|serves?|offers?|gives?|brings?|makes?|feels?)';
const DAY12_REL_WHO_WHICH_THAT_RX = new RegExp(
  `\\b(?:(?:${DAY12_PERSON_NOUNS})\\s+who\\s+(?!(?:he|she)\\s+(?:is|was|has|always|never|usually|often|really|truly|helps|listens|encourages|supports|gives|works|lives|makes|teaches|runs)\\b)[a-z]{2,}|(?!(?:${DAY12_PERSON_NOUNS})\\b)[a-z]{2,}\\s+which\\s+[a-z]{2,}|(?:${DAY12_PERSON_NOUNS}|${DAY12_PLACE_NOUNS}|${DAY12_THING_ONLY_NOUNS}|one|something|anything|everything|nothing|work|music|food|time|way|idea|group|team|event|class)\\s+that\\s+[a-z]{2,})\\b`,
  'gi',
);
const DAY12_REL_WHERE_RX = new RegExp(
  `\\b(?:${DAY12_PLACE_NOUNS})\\s+where\\s+(?!${DAY12_PLACE_VERB}\\b)(?!(?:[a-z'’]+\\s+){1,5}there\\b)[a-z]{2,}\\b`,
  'gi',
);
const DAY12_REL_ALL_RX = new RegExp(
  `(?:${DAY12_REL_WHO_WHICH_THAT_RX.source}|${DAY12_REL_WHERE_RX.source})`,
  'gi',
);

const DAY13_PAST_AFTER_USED_TO =
  '(?:walked|went|played|had|did|ate|drank|lived|collected|bought|mailed|listened|borrowed|kept|sent|wrote|watched|spent|worked|studied|visited|drove|stayed|talked|met|made)';
const DAY13_PAST_TO_BASE: Record<string, string> = {
  walked: 'walk',
  went: 'go',
  played: 'play',
  had: 'have',
  did: 'do',
  ate: 'eat',
  drank: 'drink',
  lived: 'live',
  collected: 'collect',
  bought: 'buy',
  mailed: 'mail',
  listened: 'listen',
  borrowed: 'borrow',
  kept: 'keep',
  sent: 'send',
  wrote: 'write',
  watched: 'watch',
  spent: 'spend',
  worked: 'work',
  studied: 'study',
  visited: 'visit',
  drove: 'drive',
  stayed: 'stay',
  talked: 'talk',
  met: 'meet',
  made: 'make',
};
const DAY13_USED_TO_RX = new RegExp(
  `(?<!\\b(?:didn['’]t|did\\s+not)\\s+)(?<!\\bdid\\s+[a-z]+\\s+)\\bused\\s+to\\s+(?!${DAY13_PAST_AFTER_USED_TO}\\b|[a-z]{3,}ing\\b)[a-z]{2,}\\b`,
  'gi',
);
const DAY13_NEG_Q_USE_TO_RX = new RegExp(
  `\\b(?:(?:didn['’]t|did\\s+not)\\s+use\\s+to|did\\s+(?:i|you|we|they|he|she|it|[a-z]+)\\s+use\\s+to)\\s+(?!${DAY13_PAST_AFTER_USED_TO}\\b)[a-z]{2,}\\b`,
  'gi',
);
const DAY13_USUALLY_RX = /\busually\s+[a-z]{2,}\b/gi;
const DAY13_ALL_RX = new RegExp(
  `(?:${DAY13_USED_TO_RX.source}|${DAY13_NEG_Q_USE_TO_RX.source}|${DAY13_USUALLY_RX.source})`,
  'gi',
);

const DAY14_WRONG_MODAL_FOLLOWERS =
  '(?:to|being|leaves|opens|returns|reaches|arrives|works|stays|comes|goes|gets|makes|takes|knows|looks|waits|closes|starts|happens)';
const DAY14_S_TO_BASE: Record<string, string> = {
  leaves: 'leave',
  opens: 'open',
  returns: 'return',
  reaches: 'reach',
  arrives: 'arrive',
  works: 'work',
  stays: 'stay',
  comes: 'come',
  goes: 'go',
  gets: 'get',
  makes: 'make',
  takes: 'take',
  knows: 'know',
  looks: 'look',
  waits: 'wait',
  closes: 'close',
  starts: 'start',
  happens: 'happen',
};
const DAY14_POSSIBILITY_RX = new RegExp(
  `\\b(?:might\\s+not|may\\s+not|might|may|could)\\s+(?!${DAY14_WRONG_MODAL_FOLLOWERS}\\b)(?:also\\s+|still\\s+|just\\s+|probably\\s+)?[a-z]{2,}\\b`,
  'gi',
);
const DAY14_DEDUCTION_RX = new RegExp(
  `\\b(?:must|can['’]t|cannot)\\s+(?!${DAY14_WRONG_MODAL_FOLLOWERS}\\b)(?:still\\s+|just\\s+|really\\s+|definitely\\s+)?(?:be|have|know|live|work|mean|feel|need|want|seem|sound|look)\\b`,
  'gi',
);
const DAY14_ALL_RX = new RegExp(`(?:${DAY14_POSSIBILITY_RX.source}|${DAY14_DEDUCTION_RX.source})`, 'gi');

function thirdPersonPresent(base: string): string {
  const b = base.toLowerCase();
  if (b === 'have') return 'has';
  if (b === 'go') return 'goes';
  if (b === 'do') return 'does';
  if (b === 'be') return 'is';
  if (/(?:s|sh|ch|x|z|o)$/.test(b)) return `${b}es`;
  if (/[^aeiou]y$/.test(b)) return `${b.slice(0, -1)}ies`;
  return `${b}s`;
}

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

/** Offline checker for Day 8 AI Work: checks Past Continuous forms, when/while clauses, agreement/verb-ing fixes, and vocabulary. */
export function checkPastContinuousWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(PAST_CONT_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
  const forms = [...new Set(found)];
  const vocabularyCount = DAY8_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const pluralWas = /\b(we|they|you)\s+(wasn['’]t|was not|was)\b/gi;
  for (const m of text.matchAll(pluralWas)) {
    const isNeg = /n['’]t|not/i.test(m[2]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} ${isNeg ? "weren't" : 'were'}`,
      why: `With "${m[1]}", use "${isNeg ? "weren't" : 'were'}" instead of "${m[2]}" (Rule A).`,
      rule: 'A',
    });
  }
  const singularWere = /(?<!\bif\s+)\b(I|he|she|it)\s+(weren['’]t|were not|were)\b/gi;
  for (const m of text.matchAll(singularWere)) {
    const isNeg = /n['’]t|not/i.test(m[2]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} ${isNeg ? "wasn't" : 'was'}`,
      why: `With "${m[1]}", use "${isNeg ? "wasn't" : 'was'}" instead of "${m[2]}" (Rule A).`,
      rule: 'A',
    });
  }
  const beBaseVerb =
    /\b(wasn['’]t|weren['’]t|was|were)\s+(walk|wait|cook|read|sleep|watch|listen|work|talk|drive|run|sit|stand|rain|close|eat|drink|carry|study|play|write|clean|shop|chat|look|laugh|hold|turn)\b/gi;
  for (const m of text.matchAll(beBaseVerb)) {
    const gerund = baseToGerund(m[2]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} ${gerund}`,
      why: `Use verb-ing ("${gerund}") after ${m[1]} for an action in progress (Rule A).`,
      rule: 'A',
    });
  }
  const didntBe = /\bdidn['’]t\s+(was|were)\b/gi;
  for (const m of text.matchAll(didntBe)) {
    const fixed = m[1]!.toLowerCase() === 'were' ? "weren't" : "wasn't";
    fixes.push({
      from: m[0],
      to: fixed,
      why: `Use "${fixed}" directly for Past Continuous negatives, never "didn't ${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }

  const hasWhenWhile = /\b(when|while)\b/i.test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more Past Continuous forms with "was / were + verb-ing" (e.g., was walking, were waiting, was listening).';
  else if (!hasWhenWhile) nextTip = 'Connect a background action and a sudden event with "when" or "while" (e.g., "While I was walking home, a storm suddenly started").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "storm", "suddenly", "power", "flashlight", "neighbor", or "grateful".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining what people around you were doing.`;
  else nextTip = 'Vivid story! Try adding one negative Past Continuous detail like "Nobody was checking a phone anymore."';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 9 AI Work: checks First Conditional (if + Present Simple, will / won't + base verb) and vocabulary. */
export function checkFirstConditionalWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(FIRST_COND_WILL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY9_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const ifWill = /\bif\s+(I|you|we|they|he|she|it|everyone|anyone|rain|the weather)\s+(?:will|['’]ll)\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(ifWill)) {
    const subj = m[1]!;
    const lowerSubj = subj.toLowerCase();
    const is3sg =
      lowerSubj === 'he' ||
      lowerSubj === 'she' ||
      lowerSubj === 'it' ||
      lowerSubj === 'everyone' ||
      lowerSubj === 'anyone' ||
      lowerSubj === 'rain' ||
      lowerSubj === 'the weather';
    const verb = is3sg ? thirdPersonPresent(m[2]!) : m[2]!.toLowerCase();
    fixes.push({
      from: m[0],
      to: `if ${subj} ${verb}`,
      why: 'Never use "will" inside an if-clause — use Present Simple (Rule A).',
      rule: 'A',
    });
  }
  const ifWont = /\bif\s+(I|you|we|they|he|she|it|everyone|anyone|the weather)\s+(?:won['’]t|will not)\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(ifWont)) {
    const subj = m[1]!;
    const lowerSubj = subj.toLowerCase();
    const is3sg =
      lowerSubj === 'he' ||
      lowerSubj === 'she' ||
      lowerSubj === 'it' ||
      lowerSubj === 'everyone' ||
      lowerSubj === 'anyone' ||
      lowerSubj === 'the weather';
    const aux = is3sg ? "doesn't" : "don't";
    fixes.push({
      from: m[0],
      to: `if ${subj} ${aux} ${m[2]!.toLowerCase()}`,
      why: `Use Present Simple ("${aux}") inside an if-clause, never "won't" (Rule A).`,
      rule: 'A',
    });
  }
  const willTo = /(?:\b(won['’]t|will not|will)\b|(['’]ll))\s+to\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(willTo)) {
    const aux = m[1] ?? m[2]!;
    fixes.push({
      from: m[0],
      to: `${aux} ${m[3]}`,
      why: `Never put "to" after ${aux} — use the base verb directly (Rule B).`,
      rule: 'B',
    });
  }
  const dontWill = /\b(don['’]t|doesn['’]t|do not|does not)\s+will\b/gi;
  for (const m of text.matchAll(dontWill)) {
    fixes.push({
      from: m[0],
      to: "won't",
      why: 'Form the negative future result directly as "won\'t" (or "will not"), never "don\'t will" (Rule B).',
      rule: 'B',
    });
  }

  const hasIf = /\bif\b/i.test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more future results with "will / won’t / ’ll + base verb" (e.g., we’ll leave early, it won’t fail).';
  else if (!hasIf) nextTip = 'Include an "if"-clause in Present Simple (e.g., "If the forecast stays clear, we’ll hike the trail").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "forecast", "trail", "backpack", "sunscreen", "backup", or "volunteer".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining your indoor backup plan.`;
  else nextTip = 'Great First Conditional! Try flipping one sentence so the result comes first with no comma ("We’ll stay inside if it rains.").';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 10 AI Work: checks Present Perfect with for/since and just/already/yet, plus vocabulary. */
export function checkPresentPerfectTimeWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const day10PerfRx = new RegExp(
    `\\b(?:(?:have|has|['’]ve|['’]s)\\s+(?:just\\s+|already\\s+|also\\s+|really\\s+|recently\\s+)?(?:${PP_PARTICIPLES})\\b|(?:haven['’]t|hasn['’]t|have not|has not)\\s+(?:really\\s+)?(?:${PP_PARTICIPLES})\\b|(?:have|has)\\s+(?:you|we|they|he|she|it|i)\\s+(?:${PP_PARTICIPLES})\\b)`,
    'gi',
  );
  const found = (text.match(day10PerfRx) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY10_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const sinceDuration = new RegExp(
    `\\bsince\\s+(a\\s+long\\s+time|a\\s+while|${DAY10_DURATION_NUM}\\s+${DAY10_DURATION_UNIT})\\b`,
    'gi',
  );
  for (const m of text.matchAll(sinceDuration)) {
    fixes.push({
      from: m[0],
      to: `for ${m[1]}`,
      why: `Use "for" (not "since") with a length of time like "${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }
  const forPoint =
    /\bfor\s+(19\d\d|20\d\d|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|last\s+(?:year|month|week|summer|winter|spring|fall)|yesterday)\b/gi;
  for (const m of text.matchAll(forPoint)) {
    fixes.push({
      from: m[0],
      to: `since ${m[1]}`,
      why: `Use "since" (not "for") with a starting point like "${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }
  const presSimpleDuration =
    /\b(I|you|we|they|he|she)\s+(live|lives|work|works|know|knows|own|owns|study|studies)\b(?=[^.!?]{0,45}\b(?:since\s+(?:19\d\d|20\d\d|january|february|march|april|may|june|july|august|september|october|november|december|last\b|yesterday\b)|for\s+(?:a\s+long\s+time|(?:two|three|four|five|six|seven|eight|nine|ten|\d+)\s+(?:months?|years?)))\b)/gi;
  const v3Map: Record<string, string> = {
    live: 'lived',
    lives: 'lived',
    work: 'worked',
    works: 'worked',
    know: 'known',
    knows: 'known',
    own: 'owned',
    owns: 'owned',
    study: 'studied',
    studies: 'studied',
  };
  for (const m of text.matchAll(presSimpleDuration)) {
    const subj = m[1]!;
    const aux = subj.toLowerCase() === 'he' || subj.toLowerCase() === 'she' ? 'has' : 'have';
    const v3 = v3Map[m[2]!.toLowerCase()] ?? m[2]!;
    fixes.push({
      from: m[0],
      to: `${subj} ${aux} ${v3}`,
      why: `Use Present Perfect ("${aux} ${v3}") — not Present Simple — for actions started in the past and still true now (Rule A).`,
      rule: 'A',
    });
  }
  const negAlready = /\b(haven['’]t|hasn['’]t|have not|has not)\s+already\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(negAlready)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]} ... yet`,
      why: 'Use "yet" at the end of negative sentences, not "already" (Rule B).',
      rule: 'B',
    });
  }
  const qYetMid = /\b(have|has)\s+(I|you|we|they|he|she|it)\s+yet\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(qYetMid)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]} ${m[3]} ... yet`,
      why: 'Put "yet" at the very end of the question (Rule B).',
      rule: 'B',
    });
  }

  const hasForSince = DAY10_FOR_SINCE_RX.test(text);
  const hasStatus = /\b(just|already|yet)\b/i.test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more Present Perfect verbs (have lived, have worked, has just repaired, haven’t visited yet).';
  else if (!hasForSince) nextTip = 'Add a duration phrase with "for" (for three years) or "since" (since 2022).';
  else if (!hasStatus) nextTip = 'Add an update word like "just", "already", or "yet" (e.g., "I haven’t seen every landmark yet.").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "settle in", "cozy", "familiar", "colleague", or "improve".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} about what you have already finished or still plan to do.`;
  else nextTip = 'Great Present Perfect updates! Remember: "for" + length of time, "since" + starting point, and "yet" at the end.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 11 AI Work: checks countable/uncountable quantifiers, too/enough placement, and vocabulary. */
export function checkQuantifiersWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY11_QUANT_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY11_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const muchPlural = new RegExp(`\\b(too\\s+much|how\\s+much|much)\\s+(${DAY11_PLURAL_COUNT})\\b`, 'gi');
  for (const m of text.matchAll(muchPlural)) {
    const fixedQ = m[1]!.replace(/much/i, 'many');
    const isToo = /^too/i.test(m[1]!);
    fixes.push({
      from: m[0],
      to: `${fixedQ} ${m[2]}`,
      why: `Use "${fixedQ}" with countable plural nouns like "${m[2]}" (Rule ${isToo ? 'B' : 'A'}).`,
      rule: isToo ? 'B' : 'A',
    });
  }
  const littlePlural = new RegExp(`\\ba\\s+little\\s+(${DAY11_PLURAL_COUNT})\\b`, 'gi');
  for (const m of text.matchAll(littlePlural)) {
    fixes.push({
      from: m[0],
      to: `a few ${m[1]}`,
      why: `Use "a few" (not "a little") with countable plural nouns like "${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }
  const manyUncount = new RegExp(`\\b(too\\s+many|how\\s+many|many)\\s+(${DAY11_UNCOUNTABLE})\\b`, 'gi');
  for (const m of text.matchAll(manyUncount)) {
    const fixedQ = m[1]!.replace(/many/i, 'much');
    const isToo = /^too/i.test(m[1]!);
    fixes.push({
      from: m[0],
      to: `${fixedQ} ${m[2]}`,
      why: `Use "${fixedQ}" with uncountable nouns like "${m[2]}" (Rule ${isToo ? 'B' : 'A'}).`,
      rule: isToo ? 'B' : 'A',
    });
  }
  const fewUncount = new RegExp(`\\ba\\s+few\\s+(${DAY11_UNCOUNTABLE})\\b`, 'gi');
  for (const m of text.matchAll(fewUncount)) {
    fixes.push({
      from: m[0],
      to: `a little ${m[1]}`,
      why: `Use "a little" (not "a few") with uncountable nouns like "${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }
  const enoughBeforeAdj = new RegExp(`\\benough\\s+(${DAY11_ENOUGH_ADJ})\\b`, 'gi');
  for (const m of text.matchAll(enoughBeforeAdj)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} enough`,
      why: `Put "enough" AFTER an adjective ("${m[1]} enough"), and BEFORE a noun (Rule B).`,
      rule: 'B',
    });
  }
  const pluralUncount = /\b(informations|advices|furnitures|luggages|homeworks|breads|rices|pastas|salts|sugars|butters)\b/gi;
  for (const m of text.matchAll(pluralUncount)) {
    const singular = m[1]!.slice(0, -1);
    fixes.push({
      from: m[0],
      to: singular,
      why: `"${singular}" is uncountable in English — do not add "-s" (Rule A).`,
      rule: 'A',
    });
  }

  const hasRuleB = DAY11_RULE_B_RX.test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more quantifiers like "a few vegetables", "a little salt", "some rice", or "enough containers".';
  else if (!hasRuleB) nextTip = 'Add a Rule B phrase using "too much", "too many", or "enough" (e.g., "too many snacks" or "warm enough").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "grocery", "ingredient", "portion", "flavor", "container", or "budget".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining how you avoid food waste.`;
  else nextTip = 'Great quantifiers! Remember: a few / too many + countable plurals, a little / too much + uncountables, and adjective + enough.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 12 AI Work: checks Defining Relative Clauses (who / which / that / where) and vocabulary. */
export function checkRelativeClausesWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY12_REL_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY12_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const personWhich = new RegExp(`\\b(${DAY12_PERSON_NOUNS})\\s+which\\b`, 'gi');
  for (const m of text.matchAll(personWhich)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} who`,
      why: `Use "who" (or "that") for people like "${m[1]}", not "which" (Rule A).`,
      rule: 'A',
    });
  }
  const thingWho = new RegExp(`\\b(${DAY12_THING_ONLY_NOUNS})\\s+who\\b`, 'gi');
  for (const m of text.matchAll(thingWho)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} which`,
      why: `Use "which" (or "that") for things and places like "${m[1]}", not "who" (Rule A).`,
      rule: 'A',
    });
  }
  const whereVerb = new RegExp(`\\b(${DAY12_PLACE_NOUNS})\\s+where\\s+(${DAY12_PLACE_VERB})\\b`, 'gi');
  for (const m of text.matchAll(whereVerb)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} which ${m[2]}`,
      why: `Use "which" (or "that") directly before a verb ("${m[2]}"); use "where" before a subject + verb (Rule B).`,
      rule: 'B',
    });
  }
  const whereThere = /\b(where\s+[a-z][a-z'’\s]{2,35}?)\s+there\b/gi;
  for (const m of text.matchAll(whereThere)) {
    fixes.push({
      from: m[0],
      to: m[1]!.trim(),
      why: 'Never add "there" inside a "where"-clause — "where" already means "in/at that place" (Rule B).',
      rule: 'B',
    });
  }
  const doubleSubjWho =
    /\b(who)\s+(he|she)\s+(is|was|has|always|never|usually|often|really|truly|helps|listens|encourages|supports|gives|works|lives|makes|teaches|runs)\b/gi;
  for (const m of text.matchAll(doubleSubjWho)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[3]}`,
      why: `Do not repeat "${m[2]}" after "who" — "who" is already the subject (Rule A).`,
      rule: 'A',
    });
  }

  const hasWhere = new RegExp(DAY12_REL_WHERE_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more defining relative clauses using "who" (people), "which / that" (things), and "where" (places).';
  else if (!hasWhere) nextTip = 'Include a place clause with "where" + subject + verb (e.g., "a quiet park where we gather regularly").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "mentor", "encourage", "reliable", "generous", "gather", or "belong".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} describing why this person or place matters to you.`;
  else nextTip = 'Great relative clauses! Remember: who for people, which/that for things, and where + subject + verb for places (never adding "there").';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 13 AI Work: checks Past Habits (used to / didn't use to vs. usually) and vocabulary. */
export function checkPastHabitsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY13_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY13_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const didntUsedTo = /\b(didn['’]t|did\s+not)\s+used\s+to\b/gi;
  for (const m of text.matchAll(didntUsedTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} use to`,
      why: 'Drop the "-d" after didn’t / did not — write "didn’t use to" (Rule A).',
      rule: 'A',
    });
  }
  const didSubjUsedTo = /\b(did)\s+(I|you|we|they|he|she|it|[a-z]+)\s+used\s+to\b/gi;
  for (const m of text.matchAll(didSubjUsedTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]} use to`,
      why: 'Drop the "-d" in questions with Did — write "Did ... use to" (Rule A).',
      rule: 'A',
    });
  }
  const nowUseTo = /\b(now|today|these\s+days)(,?\s+)(I|you|we|they|he|she)\s+use\s+to\b/gi;
  for (const m of text.matchAll(nowUseTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]}${m[2]}${m[3]} usually`,
      why: 'Never use "use to" for present habits — use "usually" + Present Simple (Rule B).',
      rule: 'B',
    });
  }
  const usedToPast = new RegExp(`\\bused\\s+to\\s+(${DAY13_PAST_AFTER_USED_TO})\\b`, 'gi');
  for (const m of text.matchAll(usedToPast)) {
    const base = DAY13_PAST_TO_BASE[m[1]!.toLowerCase()] ?? m[1]!;
    fixes.push({
      from: m[0],
      to: `used to ${base}`,
      why: `After "used to", always use the base verb "${base}" (Rule A).`,
      rule: 'A',
    });
  }

  const hasContrast =
    new RegExp(DAY13_NEG_Q_USE_TO_RX.source, 'i').test(text) || new RegExp(DAY13_USUALLY_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more past-habit forms like "used to borrow", "didn’t use to have", or "now I usually listen".';
  else if (!hasContrast) nextTip = 'Add a contrast using "didn’t use to + verb" or a present habit with "usually" (e.g., "Today I usually stream music").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "childhood", "handwritten", "borrow", "collect", "tradition", or "digital".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} comparing life then and now.`;
  else nextTip = 'Great past-habit contrast! Remember: used to + base verb, didn’t use to (no -d), and "usually" for today.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 14 AI Work: checks Modals of Possibility & Deduction (might / may / could vs. must be / can't be) and vocabulary. */
export function checkPossibilityModalsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY14_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY14_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const mustntBe = /\b(mustn['’]t|must\s+not)\s+be\b/gi;
  for (const m of text.matchAll(mustntBe)) {
    fixes.push({
      from: m[0],
      to: "can't be",
      why: 'For logical impossibility, use "can’t be" — never "mustn’t be" (Rule B).',
      rule: 'B',
    });
  }
  const modalTo = /\b(might|may|could|must|can['’]t|cannot)(\s+not)?\s+to\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(modalTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]}${m[2] ?? ''} ${m[3]}`.replace(/\s+/g, ' ').trim(),
      why: `Never put "to" after "${m[1]}" — follow it directly with the bare verb "${m[3]}" (Rule A).`,
      rule: 'A',
    });
  }
  const modalBeing = /\b(might|may|could|must|can['’]t|cannot)(\s+not)?\s+being\b/gi;
  for (const m of text.matchAll(modalBeing)) {
    fixes.push({
      from: m[0],
      to: `${m[1]}${m[2] ?? ''} be`.replace(/\s+/g, ' ').trim(),
      why: `Use the bare verb "be" after "${m[1]}", not "being" (Rule B).`,
      rule: 'B',
    });
  }
  const modalS = new RegExp(
    `\\b(might|may|could|must|can['’]t|cannot)(\\s+not)?\\s+(${Object.keys(DAY14_S_TO_BASE).join('|')})\\b`,
    'gi',
  );
  for (const m of text.matchAll(modalS)) {
    const base = DAY14_S_TO_BASE[m[3]!.toLowerCase()] ?? m[3]!;
    fixes.push({
      from: m[0],
      to: `${m[1]}${m[2] ?? ''} ${base}`.replace(/\s+/g, ' ').trim(),
      why: `After "${m[1]}", always use the bare base verb "${base}" without "-s" (Rule A).`,
      rule: 'A',
    });
  }

  const hasDeduction = new RegExp(DAY14_DEDUCTION_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more possibility and deduction modals like "might leave", "could return", "must be", or "can’t be".';
  else if (!hasDeduction) nextTip = 'Include a strong logical deduction with "must be" or "can’t be" based on a clue (e.g., "There must be a delay").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "clue", "uncertain", "delay", "empty", "locked", or "confirm".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining what clues led to your guess.`;
  else nextTip = 'Great possibility and deduction modals! Remember: might/may/could for ~50% sure, must be for 95% sure, and can’t be for impossible.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

export function checkLessonWriting(lessonId: LessonId, text: string): WritingCheck {
  if (lessonId === 'day-2') return checkPastStoryWriting(text);
  if (lessonId === 'day-3') return checkFuturePlansWriting(text);
  if (lessonId === 'day-4') return checkComparisonWriting(text);
  if (lessonId === 'day-5') return checkExperienceWriting(text);
  if (lessonId === 'day-6') return checkModalsWriting(text);
  if (lessonId === 'day-7') return checkVerbPatternsWriting(text);
  if (lessonId === 'day-8') return checkPastContinuousWriting(text);
  if (lessonId === 'day-9') return checkFirstConditionalWriting(text);
  if (lessonId === 'day-10') return checkPresentPerfectTimeWriting(text);
  if (lessonId === 'day-11') return checkQuantifiersWriting(text);
  if (lessonId === 'day-12') return checkRelativeClausesWriting(text);
  if (lessonId === 'day-13') return checkPastHabitsWriting(text);
  if (lessonId === 'day-14') return checkPossibilityModalsWriting(text);
  return checkRoutineWriting(text);
}
