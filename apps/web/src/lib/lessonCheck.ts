/**
 * Pure answer-checking helpers for coursebook lessons (unit-tested in test/lessonCheck.test.ts).
 */
import type { LessonId } from '@fluentforge/curriculum';
import { checkW46LessonWriting, isW46LessonId } from './lessonCheckW46';
import { checkW710LessonWriting, isW710LessonId } from './lessonCheckW710';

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
    .replace(/\bmustn't\b/gi, 'must not')
    .replace(/\bhadn't\b/gi, 'had not')
    .replace(/\bwouldn't\b/gi, 'would not')
    .replace(/\bcouldn't\b/gi, 'could not')
    .replace(/\bcan't\b/gi, 'cannot')
    .replace(/\bcan not\b/gi, 'cannot')
    .replace(/\b(i|you|we|they|he|she|it|that|there)'ll\b/gi, '$1 will')
    .replace(
      /\b(i|you|we|they|he|she|it)'d(?=\s+(?:better|never|already|just|been|known|left|gone|seen|eaten|taken|written|made|done|found|given|packed|checked|arrived|finished|started|studied|visited|tried|booked|missed|called|forgotten|remembered|[a-z]{3,}ed)\b)/gi,
      '$1 had',
    )
    .replace(/\b(i|you|we|they|he|she|it)'d\b/gi, '$1 would');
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

const DAY15_VOCAB_PATTERNS: RegExp[] = [
  /\btemporary\b/i,
  /\bpermanent(?:ly)?\b/i,
  /\bprojects?\b/i,
  /\bprefer(?:s|red|ring)?\b/i,
  /\bunderstand(?:s|ing)?\b/i,
  /\bbeliev(?:e|es|ed|ing)\b/i,
  /\bdeadlines?\b/i,
  /\badapt(?:s|ed|ing)?\b/i,
  /\bmanag(?:e|es|ed|ing)\b/i,
  /\bcurrently\b/i,
];

const DAY16_VOCAB_PATTERNS: RegExp[] = [
  /\barchitects?\b/i,
  /\bdesign(?:s|ed|ing)?\b/i,
  /\bmaterials?\b/i,
  /\bcultures?\b/i,
  /\bknowledge\b/i,
  /\bsunlight\b/i,
  /\broast(?:s|ed|ing)?\b/i,
  /\bjournals?\b/i,
  /\bqualit(?:y|ies)\b/i,
  /\bpurposes?\b/i,
];

const DAY17_VOCAB_PATTERNS: RegExp[] = [
  /\bcrafts?\b/i,
  /\bclay\b/i,
  /\bbak(?:e|es|ed|ing)\b/i,
  /\bpolish(?:es|ed|ing)?\b/i,
  /\brecycl(?:e|es|ed|ing)\b/i,
  /\binspect(?:s|ed|ing)?\b/i,
  /\brestor(?:e|es|ed|ing)\b/i,
  /\bframes?\b/i,
  /\bfactor(?:y|ies)\b/i,
  /\binvent(?:s|ed|ing)?\b/i,
];

const DAY18_VOCAB_PATTERNS: RegExp[] = [
  /\bimagin(?:e|es|ed|ing)\b/i,
  /\bopportunit(?:y|ies)\b/i,
  /\bfreedom\b/i,
  /\bexplor(?:e|es|ed|ing)\b/i,
  /\bhesitat(?:e|es|ed|ing)\b/i,
  /\binvest(?:s|ed|ing)?\b/i,
  /\bdonat(?:e|es|ed|ing)\b/i,
  /\bcharit(?:y|ies)\b/i,
  /\bremote\b/i,
  /\brealistic\b/i,
];

const DAY19_VOCAB_PATTERNS: RegExp[] = [
  /\bobstacles?\b/i,
  /\bpersist(?:s|ed|ing)?\b/i,
  /\bunexpected\b/i,
  /\bswitch(?:es|ed|ing)?\b/i,
  /\boutcomes?\b/i,
  /\bexhausted\b/i,
  /\bdetermined\b/i,
  /\bsolutions?\b/i,
  /\bworthwhile\b/i,
  /\beventually\b/i,
];

const DAY20_VOCAB_PATTERNS: RegExp[] = [
  /\bpolite(?:ly)?\b/i,
  /\bdirect(?:ly)?\b/i,
  /\bdirections?\b/i,
  /\binquir(?:e|es|ed|ing)\b/i,
  /\bassistance\b/i,
  /\bentrances?\b/i,
  /\bexhibits?\b/i,
  /\bplatforms?\b/i,
  /\bdepartures?\b/i,
  /\bavailable\b/i,
];

const DAY21_VOCAB_PATTERNS: RegExp[] = [
  /\bfriendly\b/i,
  /\bagree(?:s|d|ing)?\b/i,
  /\bconversations?\b/i,
  /\bimpressions?\b/i,
  /\bcharming\b/i,
  /\bawkward\b/i,
  /\benthusiastic\b/i,
  /\bopinions?\b/i,
  /\bcommon\b/i,
  /\bconnect(?:s|ed|ing)?\b/i,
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

const DAY15_BAD_STATE_ING = '(?:understanding|knowing|believing|preferring|wanting|needing|belonging|owning|remembering|seeming)';
const DAY15_ING_TO_BASE: Record<string, string> = {
  understanding: 'understand',
  knowing: 'know',
  believing: 'believe',
  preferring: 'prefer',
  wanting: 'want',
  needing: 'need',
  belonging: 'belong',
  owning: 'own',
  remembering: 'remember',
  seeming: 'seem',
};
const DAY15_PRES_CONT_RX = new RegExp(
  `\\b(?:(?:i['’]m|you['’]re|we['’]re|they['’]re|he['’]s|she['’]s|it['’]s|(?:am|is|are))\\s+(?:currently\\s+|still\\s+|just\\s+|also\\s+|not\\s+)?(?!going\\s+to\\b|${DAY15_BAD_STATE_ING}\\b|${NON_GERUND_ING}\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing)\\b`,
  'gi',
);
const DAY15_STATE_SIMPLE_RX =
  /\b(?:i|you|we|they)\s+(?:really\s+|also\s+|still\s+|always\s+)?(?:know|believe|understand|prefer|want|need|own|remember|love|like)\b|\b(?:he|she|it|[a-z]+)\s+(?:really\s+|also\s+|still\s+|always\s+)?(?:knows|believes|understands|prefers|wants|needs|owns|remembers|loves|likes)\b/gi;
const DAY15_ALL_RX = new RegExp(`(?:${DAY15_PRES_CONT_RX.source}|${DAY15_STATE_SIMPLE_RX.source})`, 'gi');

const DAY16_VOWEL_SOUND_NOUNS = '(?:architect|espresso|hour|independent|interesting|office|artist|engineer|umbrella|apple|evening|afternoon|island|idea|open)';
const DAY16_CONSONANT_SOUND_NOUNS = '(?:university|useful|unit|european|unique|uniform|journal|library|caf[eé]|building|counter|terrace|museum|park|purpose|material|cup|city|book)';
const DAY16_JOBS = '(?:architect|engineer|teacher|doctor|student|manager|barista|writer|painter|designer|nurse|librarian|chef|developer)';
const DAY16_ZERO_COUNTRIES_MEALS = '(?:canada|japan|colombia|ethiopia|brazil|france|spain|italy|germany|breakfast|lunch|dinner)';
const DAY16_ZERO_GENERALS = '(?:coffee|coffee\\s+culture|good\\s+design|design|natural\\s+sunlight|sunlight|good\\s+materials|fresh\\s+materials|shared\\s+knowledge|knowledge|architecture|music|tea|water|quality|warmth|conversation)';
const DAY16_RULE_A_RX = new RegExp(
  `\\b(?:an\\s+${DAY16_VOWEL_SOUND_NOUNS}\\b|a\\s+${DAY16_CONSONANT_SOUND_NOUNS}\\b|the\\s+(?:united\\s+states|rocky\\s+mountains|pacific\\s+ocean|world|sun|best\\s+[a-z]+|library|caf[eé]|espresso|reading\\s+hall|water|counter|terrace|job|real\\s+secret|building|park|room|city|morning|afternoon|evening))`,
  'gi',
);
const DAY16_RULE_B_RX = new RegExp(
  `(?<!\\bthe\\s+)\\b(?:(?:after|before|during|for)\\s+(?:breakfast|lunch|dinner)|in\\s+(?:canada|japan|colombia|ethiopia|brazil|france|spain|italy|germany)|${DAY16_ZERO_GENERALS})\\b`,
  'gi',
);
const DAY16_ALL_RX = new RegExp(`(?:${DAY16_RULE_A_RX.source}|${DAY16_RULE_B_RX.source})`, 'gi');

const DAY17_V3 =
  '(?:shaped|baked|dried|brushed|fired|founded|used|recycled|wrapped|inspected|polished|built|rebuilt|cared|restored|brought|stripped|cleaned|repainted|painted|tightened|invented|admired|tested|returned|made|grown|sold|written|designed|created|repaired|delivered|prepared|cooked|roasted|served|woven|carved|printed|drawn|known|chosen|kept|opened|closed)';
const DAY17_BASE_TO_V3: Record<string, string> = {
  shape: 'shaped',
  bake: 'baked',
  build: 'built',
  make: 'made',
  bring: 'brought',
  inspect: 'inspected',
  polish: 'polished',
  restore: 'restored',
  recycle: 'recycled',
  invent: 'invented',
  paint: 'painted',
  write: 'written',
  grow: 'grown',
  sell: 'sold',
};
const DAY17_PLURAL_NOUNS = '(?:bicycles|bikes|mugs|bowls|cups|scraps|gears|wheels|frames|bridges|buildings|pieces|books)';
const DAY17_PRES_PASSIVE_RX = new RegExp(
  `(?:(?<!\\b${DAY17_PLURAL_NOUNS}\\s+)\\b(?:is|isn['’]t)|\\b(?:are|aren['’]t))\\s+(?:still\\s+|usually\\s+|always\\s+|often\\s+|carefully\\s+|slowly\\s+|completely\\s+)?${DAY17_V3}\\b`,
  'gi',
);
const DAY17_PAST_PASSIVE_RX = new RegExp(
  `(?:(?<!\\b${DAY17_PLURAL_NOUNS}\\s+)\\b(?:was|wasn['’]t)|\\b(?:were|weren['’]t))\\s+(?:first\\s+|originally\\s+|carefully\\s+|completely\\s+|also\\s+)?${DAY17_V3}\\b`,
  'gi',
);
const DAY17_ALL_RX = new RegExp(`(?:${DAY17_PRES_PASSIVE_RX.source}|${DAY17_PAST_PASSIVE_RX.source})`, 'gi');

const DAY18_WOULD_RX =
  /(?<!\bif\s+(?:i|you|we|they|he|she|it|[a-z]+)\s+)(?:\b(?:wouldn['’]t|would\s+not|would)\b|['’]d)\s+(?!to\b)(?:also\s+|still\s+|never\s+|definitely\s+|probably\s+|happily\s+)?[a-z]{2,}\b/gi;
const DAY18_IF_WERE_RX = /\bif\s+(?:i|he|she|it|music|work|time|the\s+[a-z]+|my\s+[a-z]+)\s+were\b/gi;
const DAY18_ALL_RX = new RegExp(`(?:${DAY18_WOULD_RX.source}|${DAY18_IF_WERE_RX.source})`, 'gi');

const DAY19_CONTRAST_RX =
  /(?:\b(?:although|even\s+though)\b(?![^.!?\n]{1,80},\s*but\b)|(?:^|[.!?;]\s*)however\s*,)/gim;
const DAY19_CAUSE_RESULT_RX =
  /(?:\bbecause\s+of\b(?!\s+(?:i|you|we|they|he|she|it)\s+(?:was|were|is|are|am|had|have|rained|flooded|failed|broke|felt|needed|wanted|couldn['’]t|didn['’]t)\b)|(?<=[a-z,]\s+)\bbecause\b(?!\s+of\b)|\bbecause\b(?!\s+of\b)(?![^.!?\n]{1,80},\s*so\b)|(?<!(?:^|[.!?\n]\s*)because\s+(?!of\b)[^.!?\n]{1,80}),\s*so\b(?=\s+[a-z]{2,}\b))/gim;
const DAY19_ALL_RX = new RegExp(`(?:${DAY19_CONTRAST_RX.source}|${DAY19_CAUSE_RESULT_RX.source})`, 'gim');

const DAY20_OPENER =
  "(?:could\\s+you\\s+(?:tell\\s+me|let\\s+me\\s+know)|can\\s+you\\s+tell\\s+me|do\\s+you\\s+know|would\\s+you\\s+mind\\s+telling\\s+me|i(?:'d|\\u2019d|\\s+would)\\s+like\\s+to\\s+know|i\\s+was\\s+wondering)";
const DAY20_WH_INDIRECT_RX = new RegExp(
  `\\b${DAY20_OPENER}\\s+(?:what\\s+time|which\\s+(?!(?:is|are|was|were|do|does|did|can|will)\\b)[a-z]+|how\\s+(?:far|long|much|many)|where|when|what(?!\\s+time\\b)|who|why)\\s+(?!(?:is|are|was|were|do|does|did|can|will)\\b)(?:the\\s+[a-z0-9]+(?:\\s+[a-z0-9]+)?|this\\s+[a-z]+|that\\s+[a-z]+|my\\s+[a-z]+|our\\s+[a-z]+|platform\\s+\\d+|[a-z]{2,})\\b`,
  'gi',
);
const DAY20_YESNO_INDIRECT_RX = new RegExp(
  `\\b(?:${DAY20_OPENER}|ask(?:ed|ing)?)\\s+(?:if|whether)\\s+(?!(?:is|are|was|were|do|does|did)\\b)[a-z]{2,}\\b`,
  'gi',
);
const DAY20_ALL_RX = new RegExp(`(?:${DAY20_WH_INDIRECT_RX.source}|${DAY20_YESNO_INDIRECT_RX.source})`, 'gi');
const DAY20_BASE_TO_PAST: Record<string, string> = {
  leave: 'left',
  go: 'went',
  open: 'opened',
  close: 'closed',
  start: 'started',
  change: 'changed',
  arrive: 'arrived',
  stop: 'stopped',
};

const DAY21_NEG_TO_POS_AUX: Record<string, string> = {
  "don't": 'do',
  "doesn't": 'does',
  "didn't": 'did',
  "haven't": 'have',
  "hasn't": 'has',
  "aren't": 'am',
  "isn't": 'is',
  "can't": 'can',
  "won't": 'will',
  "wouldn't": 'would',
};
const DAY21_TAG_RX =
  /(?<=,\s*)(?:(?<!\b(?:love|like|enjoy|prefer|smells|feels|visit)\b[^,!?\n]{0,45},\s*)isn['’]t\s+it|(?:aren['’]t|wasn['’]t|weren['’]t|don['’]t|doesn['’]t|didn['’]t|haven['’]t|hasn['’]t|can['’]t|won['’]t|wouldn['’]t|shouldn['’]t|is|are|was|were|do|does|did|have|has|can|will|would|shall)\s+(?:it|you|he|she|they|we|i|there))\b(?=\s*[?!.]|\s*$)/gi;
const DAY21_AGREE_RX =
  /\b(?:so|neither)\s+(?:am|is|are|was|were|do|does|did|have|has|can|will|would)\s+(?:i|we|you|he|she|they)\b/gi;
const DAY21_ALL_RX = new RegExp(`(?:${DAY21_TAG_RX.source}|${DAY21_AGREE_RX.source})`, 'gi');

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

/** Offline checker for Day 15 AI Work: checks Present Simple vs. Present Continuous & State Verbs. */
export function checkStateActionWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY15_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY15_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const badStateIng = new RegExp(
    `\\b(i['’]m|i\\s+am|you['’]re|you\\s+are|we['’]re|we\\s+are|they['’]re|they\\s+are|he['’]s|he\\s+is|she['’]s|she\\s+is)\\s+(${DAY15_BAD_STATE_ING})\\b`,
    'gi',
  );
  for (const m of text.matchAll(badStateIng)) {
    const subjRaw = m[1]!.split(/['’\s]/)[0]!;
    const lowerSubj = subjRaw.toLowerCase();
    const base = DAY15_ING_TO_BASE[m[2]!.toLowerCase()] ?? m[2]!;
    const conj = lowerSubj === 'he' || lowerSubj === 'she' ? thirdPersonPresent(base) : base;
    fixes.push({
      from: m[0],
      to: `${subjRaw} ${conj}`,
      why: `"${base}" is a state verb — keep it in Present Simple ("${subjRaw} ${conj}"), never "-ing" (Rule B).`,
      rule: 'B',
    });
  }
  const missingBe = /\b(I|you|we|they|he|she)\s+(currently\s+)?(working|staying|covering|testing|learning|racing|adapting|visiting)\b/gi;
  for (const m of text.matchAll(missingBe)) {
    const subj = m[1]!;
    const lower = subj.toLowerCase();
    const be = lower === 'i' ? 'am' : lower === 'he' || lower === 'she' ? 'is' : 'are';
    fixes.push({
      from: m[0],
      to: `${subj} ${be} ${m[2] ?? ''}${m[3]}`.replace(/\s+/g, ' ').trim(),
      why: `Include "${be}" before "-ing" in Present Continuous (Rule A).`,
      rule: 'A',
    });
  }

  const hasCont = new RegExp(DAY15_PRES_CONT_RX.source, 'i').test(text);
  const hasState = new RegExp(DAY15_STATE_SIMPLE_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Contrast what you normally do with temporary actions ("I’m working on…") and state verbs ("I prefer / understand / believe…").';
  else if (!hasCont || !hasState) nextTip = 'Include BOTH a Present Continuous temporary action (am/is/are + -ing) AND a Present Simple state verb (prefer, believe, understand, know, want).';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "temporary", "permanent", "project", "deadline", "adapt", or "currently".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining how you adapt this week.`;
  else nextTip = 'Great contrast! Remember: Present Continuous for temporary/right-now actions, and Present Simple for state verbs (no -ing).';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 16 AI Work: checks Articles (a / an vs. the vs. zero article). */
export function checkArticlesWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY16_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY16_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const missingJobArt = new RegExp(`\\b(I\\s+am|I['’]m|he\\s+is|he['’]s|she\\s+is|she['’]s)\\s+(${DAY16_JOBS})\\b`, 'gi');
  for (const m of text.matchAll(missingJobArt)) {
    const job = m[2]!;
    const art = /^[aeiou]/i.test(job) ? 'an' : 'a';
    fixes.push({
      from: m[0],
      to: `${m[1]} ${art} ${job}`,
      why: `Use "${art}" before singular jobs like "${job}" (Rule A).`,
      rule: 'A',
    });
  }
  const wrongA = new RegExp(`\\ba\\s+(${DAY16_VOWEL_SOUND_NOUNS})\\b`, 'gi');
  for (const m of text.matchAll(wrongA)) {
    fixes.push({
      from: m[0],
      to: `an ${m[1]}`,
      why: `Use "an" before a vowel sound like "${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }
  const wrongAn = /\ban\s+(university|useful|unique|uniform|european)\b/gi;
  for (const m of text.matchAll(wrongAn)) {
    fixes.push({
      from: m[0],
      to: `a ${m[1]}`,
      why: `"${m[1]}" starts with a consonant "y" sound, so use "a ${m[1]}" (Rule A).`,
      rule: 'A',
    });
  }
  const theBeforeMealOrCountry = new RegExp(`\\b(after|before|during|in)\\s+the\\s+(${DAY16_ZERO_COUNTRIES_MEALS})\\b`, 'gi');
  for (const m of text.matchAll(theBeforeMealOrCountry)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]}`,
      why: `Do not use "the" before meals or single countries like "${m[2]}" (Rule B).`,
      rule: 'B',
    });
  }
  const bareUS = /(?<!\bthe\s+)\bUnited\s+States\b/g;
  for (const m of text.matchAll(bareUS)) {
    fixes.push({
      from: m[0],
      to: 'the United States',
      why: 'Use "the" with plural country names like "the United States" (Rule A).',
      rule: 'A',
    });
  }

  const hasA = new RegExp(DAY16_RULE_A_RX.source, 'i').test(text);
  const hasB = new RegExp(DAY16_RULE_B_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Use a mix of "a / an" (first mention or job), "the" (specific/2nd mention), and zero article for general nouns or meals.';
  else if (!hasA || !hasB) nextTip = 'Include BOTH a specific article ("a / an / the") AND a general zero-article phrase (like "good design", "coffee culture", or "after dinner").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "architect", "design", "material", "culture", "sunlight", "journal", or "quality".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} describing the place or everyday culture you love.`;
  else nextTip = 'Great article control! Remember: a/an by sound, the for specific/2nd mentions, and zero article for general ideas & meals.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 17 AI Work: checks Present & Past Passive (is/are + V3 vs. was/were + V3). */
export function checkPassiveWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY17_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY17_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const baseKeys = Object.keys(DAY17_BASE_TO_V3).join('|');
  const beBase = new RegExp(`\\b(is|are|was|were)\\s+(${baseKeys})\\b`, 'gi');
  for (const m of text.matchAll(beBase)) {
    const v3 = DAY17_BASE_TO_V3[m[2]!.toLowerCase()] ?? m[2]!;
    const isPast = /^w/i.test(m[1]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} ${v3}`,
      why: `In Passive Voice, follow "${m[1]}" with the V3 past participle "${v3}", not "${m[2]}" (Rule ${isPast ? 'B' : 'A'}).`,
      rule: isPast ? 'B' : 'A',
    });
  }
  const pluralWrongBe =
    /\b(bicycles|bikes|mugs|bowls|cups|scraps|gears|wheels|frames|bridges|buildings|pieces|books)\s+(is|was)\s+([a-z]{3,})\b/gi;
  for (const m of text.matchAll(pluralWrongBe)) {
    const fixedBe = m[2]!.toLowerCase() === 'is' ? 'are' : 'were';
    fixes.push({
      from: m[0],
      to: `${m[1]} ${fixedBe} ${m[3]}`,
      why: `"${m[1]}" is plural, so use "${fixedBe} ${m[3]}" (Rule ${fixedBe === 'were' ? 'B' : 'A'}).`,
      rule: fixedBe === 'were' ? 'B' : 'A',
    });
  }

  const hasPres = new RegExp(DAY17_PRES_PASSIVE_RX.source, 'i').test(text);
  const hasPast = new RegExp(DAY17_PAST_PASSIVE_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more passive voice forms like "is shaped", "are recycled", "was built", or "were invented".';
  else if (!hasPres || !hasPast) nextTip = 'Include BOTH Present Passive (is/are + V3) AND Past Passive (was/were + V3).';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "craft", "clay", "bake", "recycle", "inspect", "restore", or "invent".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining how the object is cared for or was built.`;
  else nextTip = 'Great passive voice! Remember: is/are + V3 for regular processes and was/were + V3 for finished history.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 18 AI Work: checks Second Conditional (If + Past Simple, would + base & If I were you). */
export function checkSecondConditionalWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY18_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
  const forms = [...new Set(found)];
  const vocabularyCount = DAY18_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const ifWould = /\bif\s+(I|you|we|they|he|she|it)\s+would\s+(have|be|own|win|know|go|live|get|find|see)\b/gi;
  const pastMap: Record<string, string> = {
    have: 'had',
    be: 'were',
    own: 'owned',
    win: 'won',
    know: 'knew',
    go: 'went',
    live: 'lived',
    get: 'got',
    find: 'found',
    see: 'saw',
  };
  for (const m of text.matchAll(ifWould)) {
    const past = pastMap[m[2]!.toLowerCase()] ?? m[2]!;
    fixes.push({
      from: m[0],
      to: `if ${m[1]} ${past}`,
      why: `Never put "would" inside an if-clause — use Past Simple ("if ${m[1]} ${past}") (Rule A).`,
      rule: 'A',
    });
  }
  const ifIAmYou = /\bif\s+I\s+am\s+you\b/gi;
  for (const m of text.matchAll(ifIAmYou)) {
    fixes.push({
      from: m[0],
      to: 'if I were you',
      why: 'For imaginary advice, always say "If I were you" (not "If I am you") (Rule B).',
      rule: 'B',
    });
  }
  const wouldTo = /\b(would|wouldn['’]t)\s+to\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(wouldTo)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]}`,
      why: `Follow "${m[1]}" directly with the bare base verb "${m[2]}", never "to" (Rule A).`,
      rule: 'A',
    });
  }

  const hasWould = new RegExp(DAY18_WOULD_RX.source, 'i').test(text);
  const hasWere = new RegExp(DAY18_IF_WERE_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more Second Conditional clauses ("If I had… I would…", "I wouldn’t…", "If I were you…").';
  else if (!hasWould || !hasWere) nextTip = 'Include BOTH a "would / wouldn’t + verb" dream result AND an unreal "If I were you / If … were" clause.';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "imagine", "opportunity", "freedom", "explore", "hesitate", "donate", or "remote".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} explaining your ideal extra day.`;
  else nextTip = 'Great Second Conditional! Remember: If + Past Simple (no "would" after If), would + bare verb, and "If I were you" for advice.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 19 AI Work: checks Contrast & Reason/Result connectors without double-connecting. */
export function checkConnectorsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY19_ALL_RX) ?? [])
    .map((w) => w.toLowerCase().replace(/^[.!?;,\s]+/, '').replace(/[,]+$/, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const forms = [...new Set(found)];
  const vocabularyCount = DAY19_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const althoughBut = /\b(although|even\s+though)\s+([^.!?\n]{3,80}?),\s*but\b/gi;
  for (const m of text.matchAll(althoughBut)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]},`,
      why: `Never combine "${m[1]}" and "but" in the same sentence — remove "but" (Rule A).`,
      rule: 'A',
    });
  }
  const becauseSo = /(?:^|[.!?\n]\s*)(because)\s+(?!of\b)([^.!?\n]{3,80}?),\s*so\b/gim;
  for (const m of text.matchAll(becauseSo)) {
    fixes.push({
      from: `${m[1]} ${m[2]}, so`,
      to: `because ${m[2]},`,
      why: 'Never combine "because" and "so" in one sentence — keep only one connector (Rule B).',
      rule: 'B',
    });
  }
  const becauseOfClause =
    /\bbecause\s+of\s+(I|you|we|they|he|she|it)\s+(was|were|is|are|am|had|have|rained|flooded|failed|broke|felt|needed|wanted|couldn['’]t|didn['’]t)\b/gi;
  for (const m of text.matchAll(becauseOfClause)) {
    fixes.push({
      from: m[0],
      to: `because ${m[1]} ${m[2]}`,
      why: 'Use "because" (without "of") before a full clause with subject + verb (Rule B).',
      rule: 'B',
    });
  }
  const commaHowever = /,\s*however(?:\s*,|\s+)(?=[a-z])/gi;
  for (const m of text.matchAll(commaHowever)) {
    fixes.push({
      from: m[0].trim(),
      to: '. However,',
      why: 'Start a new sentence (or use a semicolon) before "However," — not a comma (Rule A).',
      rule: 'A',
    });
  }

  const hasContrast = new RegExp(DAY19_CONTRAST_RX.source, 'im').test(text);
  const hasCauseResult = new RegExp(DAY19_CAUSE_RESULT_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Connect more ideas using "although / even though / However," and "because / because of / so".';
  else if (!hasContrast || !hasCauseResult) nextTip = 'Include BOTH a contrast connector (although / even though / However,) AND a reason/result connector (because / because of / so).';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "obstacle", "persist", "unexpected", "switch", "outcome", "determined", or "worthwhile".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} describing the final outcome.`;
  else nextTip = 'Great connector flow! Remember: one connector per clause pair (never "although…but" or "because…so").';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}

/** Offline checker for Day 20 AI Work: checks Polite Indirect Questions (Wh- statement order & if/whether). */
export function checkIndirectQuestionsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY20_ALL_RX) ?? [])
    .map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const forms = [...new Set(found)];
  const vocabularyCount = DAY20_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const invertedWhBe =
    /\b(could\s+you\s+(?:tell\s+me|let\s+me\s+know)|can\s+you\s+tell\s+me|do\s+you\s+know)\s+(where|when|what\s+time)\s+(is|are|was|were)\s+(the\s+[a-z0-9]+(?:\s+(?!and\b|or\b|but\b|if\b|whether\b|for\b|at\b|in\b|on\b|near\b|from\b|to\b|with\b)[a-z0-9]+)?|this\s+[a-z]+|it|they)\b/gi;
  for (const m of text.matchAll(invertedWhBe)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]} ${m[4]} ${m[3]}`,
      why: `In indirect questions, keep statement word order (subject BEFORE verb): "${m[2]} ${m[4]} ${m[3]}" (Rule A).`,
      rule: 'A',
    });
  }
  const strayDoAux =
    /\b(could\s+you\s+(?:tell\s+me|let\s+me\s+know)|can\s+you\s+tell\s+me|do\s+you\s+know)\s+(what\s+time|where|when|which\s+[a-z]+|if|whether)\s+(do|does|did)\s+(the\s+[a-z]+(?:\s+[a-z]+)?|it|they|you|we|he|she)\s+([a-z]{2,})\b/gi;
  for (const m of text.matchAll(strayDoAux)) {
    const aux = m[3]!.toLowerCase();
    const base = m[5]!.toLowerCase();
    const verb = aux === 'does' ? thirdPersonPresent(base) : aux === 'did' ? (DAY20_BASE_TO_PAST[base] ?? `${base}ed`) : base;
    const isYesNo = /^(?:if|whether)$/i.test(m[2]!);
    fixes.push({
      from: m[0],
      to: `${m[1]} ${m[2]} ${m[4]} ${verb}`,
      why: `Drop "${m[3]}" inside an indirect question and use normal statement order ("${m[4]} ${verb}") (Rule ${isYesNo ? 'B' : 'A'}).`,
      rule: isYesNo ? 'B' : 'A',
    });
  }
  const missingIf =
    /\b(do\s+you\s+know|could\s+you\s+(?:tell\s+me|let\s+me\s+know))\s+(is|are)\s+(this\s+[a-z]+|the\s+[a-z]+|quiet\s+seats|free\s+[a-z]+|audio\s+assistance|assistance|lockers|it|they)\b/gi;
  for (const m of text.matchAll(missingIf)) {
    fixes.push({
      from: m[0],
      to: `${m[1]} if ${m[3]} ${m[2]}`,
      why: `For Yes/No indirect questions, add "if" or "whether" and put the subject before "${m[2]}" (Rule B).`,
      rule: 'B',
    });
  }

  const hasWh = new RegExp(DAY20_WH_INDIRECT_RX.source, 'i').test(text);
  const hasYesNo = new RegExp(DAY20_YESNO_INDIRECT_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Ask more polite indirect questions using "Could you tell me where / what time…" and "Do you know if / whether…".';
  else if (!hasWh || !hasYesNo) nextTip = 'Include BOTH a Wh- indirect question ("where / what time + subject + verb") AND a Yes/No indirect question ("if / whether + subject + verb").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "polite", "inquire", "assistance", "entrance", "exhibit", "platform", "departure", or "available".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} asking politely at the help desk.`;
  else nextTip = 'Warm, polite phrasing! Remember: only ONE inversion per sentence — keep SUBJECT before VERB after the opener.';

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
  if (lessonId === 'day-15') return checkStateActionWriting(text);
  if (lessonId === 'day-16') return checkArticlesWriting(text);
  if (lessonId === 'day-17') return checkPassiveWriting(text);
  if (lessonId === 'day-18') return checkSecondConditionalWriting(text);
  if (lessonId === 'day-19') return checkConnectorsWriting(text);
  if (lessonId === 'day-20') return checkIndirectQuestionsWriting(text);
  if (lessonId === 'day-21') return checkQuestionTagsWriting(text);
  if (isW46LessonId(lessonId)) return checkW46LessonWriting(lessonId, text);
  if (isW710LessonId(lessonId)) return checkW710LessonWriting(lessonId, text);
  return checkRoutineWriting(text);
}

/** Offline checker for Day 21 AI Work: checks Question Tags & Natural Agreement (So / Neither + aux + I). */
export function checkQuestionTagsWriting(text: string): WritingCheck {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(DAY21_ALL_RX) ?? [])
    .map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const forms = [...new Set(found)];
  const vocabularyCount = DAY21_VOCAB_PATTERNS.filter((rx) => rx.test(text)).length;

  const fixes: WordOrderFix[] = [];
  const wrongIsntIt = /\b(you|we|they)\s+(love|like|enjoy|prefer|visit|want)\b([^,!?\n]{0,45}),\s*isn['’]t\s+it\b/gi;
  for (const m of text.matchAll(wrongIsntIt)) {
    const subj = m[1]!.toLowerCase();
    fixes.push({
      from: `${m[0]}`,
      to: `${m[1]} ${m[2]}${m[3]}, don't ${subj}`,
      why: `Match the main verb "${m[2]}" with "don't ${subj}?" instead of "isn't it?" (Rule A).`,
      rule: 'A',
    });
  }
  const amntI = /\bamn['’]t\s+I\b/gi;
  for (const m of text.matchAll(amntI)) {
    fixes.push({
      from: m[0],
      to: "aren't I",
      why: 'For "I’m …", always use the special question tag "aren’t I?" (Rule A).',
      rule: 'A',
    });
  }
  const neitherNeg = /\bneither\s+(don['’]t|doesn['’]t|didn['’]t|haven['’]t|hasn['’]t|aren['’]t|isn['’]t|can['’]t|won['’]t|wouldn['’]t)\s+(I|we|he|she|they)\b/gi;
  for (const m of text.matchAll(neitherNeg)) {
    const pos = DAY21_NEG_TO_POS_AUX[m[1]!.toLowerCase().replace(/\u2019/g, "'")] ?? 'do';
    fixes.push({
      from: m[0],
      to: `Neither ${pos} ${m[2]}`,
      why: `"Neither" is already negative — follow it with a positive auxiliary: "Neither ${pos} ${m[2]}" (Rule B).`,
      rule: 'B',
    });
  }
  const neitherAuxNot = /\bneither\s+(am|is|are|do|does|did|have|has|can|will|would)\s+not\s+(I|we|he|she|they)\b/gi;
  for (const m of text.matchAll(neitherAuxNot)) {
    fixes.push({
      from: m[0],
      to: `Neither ${m[1]} ${m[2]}`,
      why: `Never add "not" after "Neither" — say "Neither ${m[1]} ${m[2]}" (Rule B).`,
      rule: 'B',
    });
  }

  const hasTag = new RegExp(DAY21_TAG_RX.source, 'i').test(text);
  const hasAgree = new RegExp(DAY21_AGREE_RX.source, 'i').test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = 'Add more question tags ("isn’t it?", "don’t you?", "haven’t you?") and short replies ("So do I!", "Neither have I!").';
  else if (!hasTag || !hasAgree) nextTip = 'Include BOTH a Question Tag ("doesn’t it? / haven’t you? / aren’t I?") AND Natural Agreement ("So do I / Neither do I / So am I").';
  else if (vocabularyCount < 2) nextTip = 'Use two words from Vocabulary, like "friendly", "impression", "charming", "awkward", "enthusiastic", "common", or "connect".';
  else if (sentences < 5) nextTip = `Add ${5 - sentences} more sentence${5 - sentences > 1 ? 's' : ''} to keep the conversation flowing.`;
  else nextTip = 'Warm, natural small talk! Remember: flip +/− in tags and match the exact auxiliary after So / Neither.';

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}
