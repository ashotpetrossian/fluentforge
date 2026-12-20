/**
 * Goal-Driven Spoken AI Coach Interview engine (Section 5 of every coursebook lesson).
 *
 * Design principles:
 *  - ONE focused topic per lesson, aligned directly with the unit's grammar & vocabulary.
 *  - Objective satisfaction metrics computed deterministically server-side from the full
 *    conversation history so the AI can neither stop prematurely nor ramble endlessly.
 *  - Incorporates the learner's saved Topics of Enjoyment (`profile.interests`, REQ-01).
 *  - Gives gentle corrections + a natural phrasing suggestion on every turn, then wraps up
 *    warmly ("See you in Day 2!" / "See you next lesson!") once all goals are satisfied
 *    or the 5-turn ceiling is reached.
 */
import { z } from 'zod';
import {
  LocalDeterministicCoach,
  type EvaluationResult,
  type LessonId,
  type LessonInterviewCorrection,
  type LessonInterviewMetrics,
  type LessonInterviewResponse,
  type LessonInterviewTurn,
} from '@fluentforge/curriculum';
import {
  buildW46OfflineInterviewResponse,
  detectW46LocalMistakes,
  evaluateW46InterviewMetrics,
  isW46LessonId,
  W46_INTERVIEW_CONFIGS,
} from './lessonInterviewW46';
import {
  buildW710OfflineInterviewResponse,
  detectW710LocalMistakes,
  evaluateW710InterviewMetrics,
  isW710LessonId,
  W710_INTERVIEW_CONFIGS,
} from './lessonInterviewW710';

export interface LessonInterviewConfig {
  lessonId: LessonId;
  day: number;
  topicTitle: string;
  goalDescription: string;
  grammarLabel: string;
  grammarTarget: number;
  grammarExtraRequired: boolean;
  grammarExtraHint: string;
  vocabTarget: number;
  vocabHints: readonly string[];
  turnsTarget: number;
  maxTurns: number;
  closingSignOff: string;
}

const DAY1_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'wake up', rx: /\bwak(?:e|es|ing) up\b|\bwoke up\b/i },
  { label: 'get up', rx: /\bget(?:s|ting)? up\b/i },
  { label: 'set an alarm', rx: /\balarm\b/i },
  { label: 'early bird', rx: /\bearly bird\b/i },
  { label: 'night owl', rx: /\bnight owl\b/i },
  { label: 'stay up late', rx: /\bstay(?:s|ing)? up late\b/i },
  { label: 'take a nap', rx: /\bnaps?\b/i },
  { label: 'work the night shift', rx: /\bnight shift\b/i },
  { label: 'sleepy', rx: /\bsleepy\b/i },
  { label: 'energy', rx: /\benergy\b/i },
];

const DAY2_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'book a flight', rx: /\bbook(?:ed|ing|s)? (?:a |my |our |the )?flights?\b/i },
  { label: 'miss the bus', rx: /\bmiss(?:ed|ing|es)? (?:the |my |our |a )?(?:[a-z]+ )?bus\b/i },
  { label: 'cancel', rx: /\bcancel(?:ed|led|s|ing)?\b/i },
  { label: 'gate', rx: /\bgate\b/i },
  { label: 'passenger', rx: /\bpassengers?\b/i },
  { label: 'rent a car', rx: /\brent(?:ed|ing|s)? (?:a |the |my |our )?(?:[a-z]+ )?cars?\b/i },
  { label: 'disappointed', rx: /\bdisappointed\b/i },
  { label: 'on schedule', rx: /\bon schedule\b/i },
  { label: 'road trip', rx: /\broad trip\b/i },
  { label: 'make memories', rx: /\b(?:make|made|making) (?:[a-z]+ )?memories\b/i },
];

const DAY3_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'move in', rx: /\bmov(?:e|es|ing|ed) in(?:to)?\b/i },
  { label: 'pack', rx: /\bpack(?:s|ed|ing)?\b/i },
  { label: 'neighborhood', rx: /\bneighborhoods?\b/i },
  { label: 'furniture', rx: /\bfurniture\b/i },
  { label: 'save money', rx: /\bsav(?:e|es|ed|ing) money\b/i },
  { label: 'sign up', rx: /\bsign(?:s|ed|ing)? up\b/i },
  { label: 'goal', rx: /\bgoals?\b/i },
  { label: 'invite', rx: /\binvit(?:e|es|ed|ing)\b/i },
  { label: 'decision', rx: /\bdecisions?\b/i },
  { label: 'look forward to', rx: /\blook(?:s|ed|ing)? forward to\b/i },
];

const DAY4_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'downtown', rx: /\bdowntown\b/i },
  { label: 'crowded', rx: /\bcrowded\b/i },
  { label: 'convenient', rx: /\bconvenient\b/i },
  { label: 'lively', rx: /\blivel(?:y|ier|iest)\b/i },
  { label: 'peaceful', rx: /\bpeaceful\b/i },
  { label: 'commute', rx: /\bcommut(?:e|es|ing|ed)\b/i },
  { label: 'affordable', rx: /\baffordable\b/i },
  { label: 'scenery', rx: /\bscenery\b/i },
  { label: 'local', rx: /\blocal\b/i },
  { label: 'atmosphere', rx: /\batmosphere\b/i },
];

const DAY5_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'experience', rx: /\bexperiences?\b/i },
  { label: 'brave', rx: /\bbrave\b/i },
  { label: 'nervous', rx: /\bnervous\b/i },
  { label: 'proud', rx: /\bproud\b/i },
  { label: 'abroad', rx: /\babroad\b/i },
  { label: 'dish', rx: /\bdish(?:es)?\b/i },
  { label: 'recipe', rx: /\brecipes?\b/i },
  { label: 'perform', rx: /\bperform(?:s|ed|ing)?\b/i },
  { label: 'stage', rx: /\bstage\b/i },
  { label: 'unforgettable', rx: /\bunforgettable\b/i },
];

const DAY6_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'advice', rx: /\badvice\b/i },
  { label: 'stretch', rx: /\bstretch(?:es|ed|ing)?\b/i },
  { label: 'screen', rx: /\bscreens?\b/i },
  { label: 'focus', rx: /\bfocus(?:es|ed|ing)?\b/i },
  { label: 'active', rx: /\bactive\b/i },
  { label: 'membership', rx: /\bmemberships?\b/i },
  { label: 'safety', rx: /\bsafety\b/i },
  { label: 'equipment', rx: /\bequipment\b/i },
  { label: 'warm up', rx: /\bwarm(?:s|ed|ing)? up\b/i },
  { label: 'helmet', rx: /\bhelmets?\b/i },
];

const DAY7_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'hobby', rx: /\bhobb(?:y|ies)\b/i },
  { label: 'creative', rx: /\bcreative\b/i },
  { label: 'community', rx: /\bcommunit(?:y|ies)\b/i },
  { label: 'garden', rx: /\bgarden(?:s|ing|er|ers)?\b/i },
  { label: 'relaxing', rx: /\brelaxing\b/i },
  { label: 'skill', rx: /\bskills?\b/i },
  { label: 'tool', rx: /\btools?\b/i },
  { label: 'measure', rx: /\bmeasur(?:e|es|ed|ing)\b/i },
  { label: 'wooden', rx: /\bwooden\b/i },
  { label: 'handmade', rx: /\bhandmade\b/i },
];

const DAY8_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'storm', rx: /\bstorms?\b/i },
  { label: 'suddenly', rx: /\bsuddenly\b/i },
  { label: 'power', rx: /\bpower\b/i },
  { label: 'flashlight', rx: /\bflashlights?\b/i },
  { label: 'candle', rx: /\bcandles?\b/i },
  { label: 'neighbor', rx: /\bneighbors?\b/i },
  { label: 'stranger', rx: /\bstrangers?\b/i },
  { label: 'umbrella', rx: /\bumbrellas?\b/i },
  { label: 'shelter', rx: /\bshelters?\b/i },
  { label: 'grateful', rx: /\bgrateful\b/i },
];

const DAY9_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'forecast', rx: /\bforecasts?\b/i },
  { label: 'trail', rx: /\btrails?\b/i },
  { label: 'backpack', rx: /\bbackpacks?\b/i },
  { label: 'sunscreen', rx: /\bsunscreen\b/i },
  { label: 'daylight', rx: /\bdaylight\b/i },
  { label: 'backup', rx: /\bbackups?\b/i },
  { label: 'tent', rx: /\btents?\b/i },
  { label: 'volunteer', rx: /\bvolunteers?\b/i },
  { label: 'remind', rx: /\bremind(?:s|ed|ing)?\b/i },
  { label: 'organize', rx: /\borganiz(?:e|es|ed|ing)\b/i },
];

const DAY10_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'settle in', rx: /\bsettl(?:e|es|ed|ing) in\b/i },
  { label: 'familiar', rx: /\bfamiliar\b/i },
  { label: 'cozy', rx: /\bcozy\b/i },
  { label: 'recently', rx: /\brecently\b/i },
  { label: 'colleague', rx: /\bcolleagues?\b/i },
  { label: 'customer', rx: /\bcustomers?\b/i },
  { label: 'deliver', rx: /\bdeliver(?:s|ed|ing)?\b/i },
  { label: 'improve', rx: /\bimprov(?:e|es|ed|ing)\b/i },
  { label: 'repair', rx: /\brepair(?:s|ed|ing)?\b/i },
  { label: 'celebrate', rx: /\bcelebrat(?:e|es|ed|ing)\b/i },
];

const DAY11_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'ingredient', rx: /\bingredients?\b/i },
  { label: 'grocery', rx: /\bgrocer(?:y|ies)\b/i },
  { label: 'portion', rx: /\bportions?\b/i },
  { label: 'flavor', rx: /\bflavors?\b/i },
  { label: 'snack', rx: /\bsnacks?\b/i },
  { label: 'prepare', rx: /\bprepar(?:e|es|ed|ing)\b/i },
  { label: 'balanced', rx: /\bbalanced\b/i },
  { label: 'waste', rx: /\bwast(?:e|es|ed|ing)\b/i },
  { label: 'container', rx: /\bcontainers?\b/i },
  { label: 'budget', rx: /\bbudgets?\b/i },
];

const DAY12_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'mentor', rx: /\bmentors?\b/i },
  { label: 'encourage', rx: /\bencourag(?:e|es|ed|ing)\b/i },
  { label: 'trust', rx: /\btrust(?:s|ed|ing)?\b/i },
  { label: 'reliable', rx: /\breliable\b/i },
  { label: 'generous', rx: /\bgenerous\b/i },
  { label: 'gather', rx: /\bgather(?:s|ed|ing)?\b/i },
  { label: 'regularly', rx: /\bregularly\b/i },
  { label: 'meaningful', rx: /\bmeaningful\b/i },
  { label: 'support', rx: /\bsupport(?:s|ed|ing)?\b/i },
  { label: 'belong', rx: /\bbelong(?:s|ed|ing)?\b/i },
];

const DAY13_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'childhood', rx: /\bchildhood\b/i },
  { label: 'handwritten', rx: /\bhandwritten\b/i },
  { label: 'borrow', rx: /\bborrow(?:s|ed|ing)?\b/i },
  { label: 'collect', rx: /\bcollect(?:s|ed|ing|ions?)?\b/i },
  { label: 'tradition', rx: /\btraditions?\b/i },
  { label: 'generation', rx: /\bgenerations?\b/i },
  { label: 'diary', rx: /\bdiar(?:y|ies)\b/i },
  { label: 'radio', rx: /\bradios?\b/i },
  { label: 'patient', rx: /\bpatient(?:ly)?\b/i },
  { label: 'digital', rx: /\bdigital(?:ly)?\b/i },
];

const DAY14_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'clue', rx: /\bclues?\b/i },
  { label: 'uncertain', rx: /\buncertain\b/i },
  { label: 'delay', rx: /\bdelay(?:s|ed|ing)?\b/i },
  { label: 'notice', rx: /\bnotic(?:e|es|ed|ing)\b/i },
  { label: 'empty', rx: /\bempty\b/i },
  { label: 'locked', rx: /\blocked\b/i },
  { label: 'probably', rx: /\bprobably\b/i },
  { label: 'guess', rx: /\bguess(?:es|ed|ing)?\b/i },
  { label: 'explain', rx: /\bexplain(?:s|ed|ing)?\b/i },
  { label: 'confirm', rx: /\bconfirm(?:s|ed|ing)?\b/i },
];

const DAY15_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'temporary', rx: /\btemporary\b/i },
  { label: 'permanent', rx: /\bpermanent(?:ly)?\b/i },
  { label: 'project', rx: /\bprojects?\b/i },
  { label: 'prefer', rx: /\bprefer(?:s|red|ring)?\b/i },
  { label: 'understand', rx: /\bunderstand(?:s|ing)?\b/i },
  { label: 'believe', rx: /\bbeliev(?:e|es|ed|ing)\b/i },
  { label: 'deadline', rx: /\bdeadlines?\b/i },
  { label: 'adapt', rx: /\badapt(?:s|ed|ing)?\b/i },
  { label: 'manage', rx: /\bmanag(?:e|es|ed|ing)\b/i },
  { label: 'currently', rx: /\bcurrently\b/i },
];

const DAY16_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'architect', rx: /\barchitects?\b/i },
  { label: 'design', rx: /\bdesign(?:s|ed|ing)?\b/i },
  { label: 'material', rx: /\bmaterials?\b/i },
  { label: 'culture', rx: /\bcultures?\b/i },
  { label: 'knowledge', rx: /\bknowledge\b/i },
  { label: 'sunlight', rx: /\bsunlight\b/i },
  { label: 'roast', rx: /\broast(?:s|ed|ing)?\b/i },
  { label: 'journal', rx: /\bjournals?\b/i },
  { label: 'quality', rx: /\bqualit(?:y|ies)\b/i },
  { label: 'purpose', rx: /\bpurposes?\b/i },
];

const DAY17_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'craft', rx: /\bcrafts?\b/i },
  { label: 'clay', rx: /\bclay\b/i },
  { label: 'bake', rx: /\bbak(?:e|es|ed|ing)\b/i },
  { label: 'polish', rx: /\bpolish(?:es|ed|ing)?\b/i },
  { label: 'recycle', rx: /\brecycl(?:e|es|ed|ing)\b/i },
  { label: 'inspect', rx: /\binspect(?:s|ed|ing)?\b/i },
  { label: 'restore', rx: /\brestor(?:e|es|ed|ing)\b/i },
  { label: 'frame', rx: /\bframes?\b/i },
  { label: 'factory', rx: /\bfactor(?:y|ies)\b/i },
  { label: 'invent', rx: /\binvent(?:s|ed|ing)?\b/i },
];

const DAY18_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'imagine', rx: /\bimagin(?:e|es|ed|ing)\b/i },
  { label: 'opportunity', rx: /\bopportunit(?:y|ies)\b/i },
  { label: 'freedom', rx: /\bfreedom\b/i },
  { label: 'explore', rx: /\bexplor(?:e|es|ed|ing)\b/i },
  { label: 'hesitate', rx: /\bhesitat(?:e|es|ed|ing)\b/i },
  { label: 'invest', rx: /\binvest(?:s|ed|ing)?\b/i },
  { label: 'donate', rx: /\bdonat(?:e|es|ed|ing)\b/i },
  { label: 'charity', rx: /\bcharit(?:y|ies)\b/i },
  { label: 'remote', rx: /\bremote\b/i },
  { label: 'realistic', rx: /\brealistic\b/i },
];

const DAY19_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'obstacle', rx: /\bobstacles?\b/i },
  { label: 'persist', rx: /\bpersist(?:s|ed|ing)?\b/i },
  { label: 'unexpected', rx: /\bunexpected\b/i },
  { label: 'switch', rx: /\bswitch(?:es|ed|ing)?\b/i },
  { label: 'outcome', rx: /\boutcomes?\b/i },
  { label: 'exhausted', rx: /\bexhausted\b/i },
  { label: 'determined', rx: /\bdetermined\b/i },
  { label: 'solution', rx: /\bsolutions?\b/i },
  { label: 'worthwhile', rx: /\bworthwhile\b/i },
  { label: 'eventually', rx: /\beventually\b/i },
];

const DAY20_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'polite', rx: /\bpolite(?:ly)?\b/i },
  { label: 'direct', rx: /\bdirect(?:ly)?\b/i },
  { label: 'direction', rx: /\bdirections?\b/i },
  { label: 'inquire', rx: /\binquir(?:e|es|ed|ing)\b/i },
  { label: 'assistance', rx: /\bassistance\b/i },
  { label: 'entrance', rx: /\bentrances?\b/i },
  { label: 'exhibit', rx: /\bexhibits?\b/i },
  { label: 'platform', rx: /\bplatforms?\b/i },
  { label: 'departure', rx: /\bdepartures?\b/i },
  { label: 'available', rx: /\bavailable\b/i },
];

const DAY21_VOCAB_RULES: readonly { label: string; rx: RegExp }[] = [
  { label: 'friendly', rx: /\bfriendly\b/i },
  { label: 'agree', rx: /\bagree(?:s|d|ing)?\b/i },
  { label: 'conversation', rx: /\bconversations?\b/i },
  { label: 'impression', rx: /\bimpressions?\b/i },
  { label: 'charming', rx: /\bcharming\b/i },
  { label: 'awkward', rx: /\bawkward\b/i },
  { label: 'enthusiastic', rx: /\benthusiastic\b/i },
  { label: 'opinion', rx: /\bopinions?\b/i },
  { label: 'common', rx: /\bcommon\b/i },
  { label: 'connect', rx: /\bconnect(?:s|ed|ing)?\b/i },
];

const NON_GERUND_ING =
  '(?:something|nothing|everything|anything|morning|evening|spring|thing|things|ring|king|wing|string|ceiling|wedding|building|clothing|feeling|meaning|beijing)';
const NON_FUTURE_ING_ADJ =
  '(?:exciting|amazing|relaxing|boring|interesting|surprising|tiring|confusing|disappointing|worrying|annoying|challenging|rewarding|encouraging|missing|willing|following|looking)';

const DAY1_FREQ_RX = /\b(always|usually|often|sometimes|rarely|never)\b/gi;
const DAY2_PAST_RX =
  /\b(went|took|met|gave|drove|made|felt|got|bought|saw|ate|came|left|found|had|told|sat|knew|was|were|did|didn['’]t|planned|missed|started|walked|played|talked|stopped|booked|arrived|checked|waited|canceled|cancelled|decided|laughed|visited|stayed|enjoyed|traveled|travelled|rented|wanted|died|rained|snowed|changed|helped|called|hoped|turned|ended)\b/gi;
const DAY3_FUTURE_RX = new RegExp(
  `\\b(?:(?:am|is|are|['’]m|['’]s|['’]re|isn['’]t|aren['’]t)\\s+(?:not\\s+)?(?:also\\s+)?(?:really\\s+)?(?:going to\\s+[a-z]{2,}|(?!${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing)|(?:are|is|am)\\s+(?:you|we|they|he|she|it|i)\\s+(?:going to\\s+[a-z]{2,}|(?!${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing))\\b`,
  'gi',
);
const DAY3_ARRANGEMENT_RX = new RegExp(
  `\\b(?:(?:am|is|are|['’]m|['’]s|['’]re|isn['’]t|aren['’]t)\\s+(?:not\\s+)?(?:also\\s+)?(?:really\\s+)?(?!going\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing|(?:are|is|am)\\s+(?:you|we|they|he|she|it|i)\\s+(?!going\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing)\\b`,
  'i',
);
const DAY4_SUPERLATIVE_CORE =
  'most\\s+[a-z]{3,}|least\\s+[a-z]{3,}|best|worst|farthest|furthest|quietest|noisiest|cheapest|fastest|slowest|shortest|smallest|biggest|highest|lowest|busiest|easiest|happiest|nicest|closest|warmest|coldest|cleanest|safest|liveliest|newest|oldest|calmest|loudest|hottest|prettiest|sunniest|friendliest|greenest|brightest|widest|simplest';
const DAY4_COMPARE_RX = new RegExp(
  `\\b(?:the\\s+(?:${DAY4_SUPERLATIVE_CORE})|(?:more|less)\\s+(?:crowded|convenient|affordable|peaceful|lively|beautiful|expensive|interesting|relaxing|comfortable|modern|popular|famous|exciting|boring|difficult|important|friendly|useful|colorful|dangerous)\\b|better|worse|farther|further|quieter|louder|noisier|cheaper|faster|slower|shorter|smaller|bigger|higher|lower|busier|easier|happier|nicer|closer|warmer|colder|cleaner|safer|livelier|newer|older|calmer|hotter|prettier|sunnier|friendlier|greener|brighter|wider|simpler)\\b`,
  'gi',
);
const DAY4_SUPERLATIVE_RX = new RegExp(`\\bthe\\s+(?:${DAY4_SUPERLATIVE_CORE})\\b`, 'i');
const DAY5_PARTICIPLES =
  'been|gone|eaten|seen|taken|written|sung|swum|ridden|made|had|done|forgotten|felt|found|known|met|spoken|driven|broken|chosen|given|left|lost|paid|read|run|sent|spent|told|won|bought|brought|built|come|drunk|flown|gotten|got|grown|heard|kept|slept|taught|thought|worn|[a-z]{2,}ed';
const DAY5_PERFECT_RX = new RegExp(
  `\\b(?:(?:have|has|haven['’]t|hasn['’]t|have not|has not|['’]ve|['’]s)\\s+(?:never\\s+|ever\\s+|always\\s+|also\\s+|already\\s+|just\\s+|only\\s+)?(?:${DAY5_PARTICIPLES})\\b|(?:have|has)\\s+(?:you|we|they|he|she|it|i)\\s+(?:ever\\s+)?(?:${DAY5_PARTICIPLES})\\b)`,
  'gi',
);
const DAY5_EVER_NEVER_RX = /\b(ever|never)\b/i;
const DAY6_MODAL_RX =
  /\b(?:(?:(?<!\b(?:don['’]t|doesn['’]t|do not|does not)\s+)(?:shouldn['’]t|should not|should|mustn['’]t|must not|must)\s+(?!to\b)(?:i\b|[a-z]{2,}))|(?:(?:don['’]t|do not|doesn['’]t|does not)\s+have to|(?<!\b(?:he|she|it|everyone|everybody)\s+)have to|(?<!\b(?:doesn['’]t|does not|don['’]t|do not)\s+)has to)\s+[a-z]{2,})\b/gi;
const DAY6_ADVICE_RX = /\b(shouldn['’]t|should not|should)\b/i;
const DAY6_OBLIGATION_RX = /\b(have to|has to|don['’]t have to|do not have to|doesn['’]t have to|does not have to|mustn['’]t|must not|must)\b/i;
const DAY7_ING_RX = new RegExp(
  `\\b(?:enjoys?|enjoyed|finish(?:es|ed)?|avoids?|avoided|keeps?|kept|minds?|minded|suggests?|suggested|practi[cs](?:es?|ed)|miss(?:es|ed)?)\\s+(?!${NON_GERUND_ING}\\b)[a-z]{2,}ing\\b`,
  'i',
);
const DAY7_TO_RX =
  /\b(?:decides?|decided|hopes?|hoped|hoping|plans?|planned|planning|wants?|wanted|learns?|learned|learning|promises?|promised|offers?|offered|would\s+(?:really\s+)?(?:like|love)|['’]d\s+(?:really\s+)?(?:like|love))\s+to\s+[a-z]{2,}\b/i;
const DAY7_PATTERN_RX = new RegExp(
  `\\b(?:(?:enjoys?|enjoyed|finish(?:es|ed)?|avoids?|avoided|keeps?|kept|minds?|minded|suggests?|suggested|practi[cs](?:es?|ed)|miss(?:es|ed)?)\\s+(?!${NON_GERUND_ING}\\b)[a-z]{2,}ing|(?:decides?|decided|hopes?|hoped|hoping|plans?|planned|planning|wants?|wanted|learns?|learned|learning|promises?|promised|offers?|offered|would\\s+(?:really\\s+)?(?:like|love)|['’]d\\s+(?:really\\s+)?(?:like|love))\\s+to\\s+[a-z]{2,})\\b`,
  'gi',
);
const DAY8_PAST_CONT_RX = new RegExp(
  `\\b(?:(?:(?<!\\b(?:we|they|you|didn['’]t|did not)\\s+)(?:wasn['’]t|was not|was)|(?<!\\b(?:i|he|she|it|didn['’]t|did not)\\s+)(?:weren['’]t|were not|were))\\s+(?:still\\s+|just\\s+|also\\s+|really\\s+|not\\s+|always\\s+)?(?!going\\s+to\\b|${NON_GERUND_ING}\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing|(?:was\\s+(?:i|he|she|it)|were\\s+(?:you|we|they))\\s+(?:still\\s+)?(?!going\\s+to\\b|${NON_GERUND_ING}\\b|${NON_FUTURE_ING_ADJ}\\b)[a-z]{2,}ing)\\b`,
  'gi',
);
const DAY8_WHEN_WHILE_RX = /\b(when|while)\b/i;
const DAY9_WILL_RX =
  /(?<!\bif\s+(?:i|you|we|they|he|she|it|everyone|anyone|rain|the weather)\s+)(?<!\b(?:don['’]t|doesn['’]t|do not|does not)\s+)(?:\b(?:won['’]t|will not|will)\b|['’]ll)\s+(?!to\b)(?:also\s+|still\s+|definitely\s+|probably\s+)?[a-z]{2,}\b/gi;
const DAY9_IF_RX = /\bif\b/i;

const DAY10_PERF_RX = new RegExp(
  `\\b(?:(?:have|has|['’]ve|['’]s)\\s+(?:just\\s+|already\\s+|also\\s+|really\\s+|recently\\s+)?(?:${DAY5_PARTICIPLES})\\b|(?:haven['’]t|hasn['’]t|have not|has not)\\s+(?:really\\s+)?(?:${DAY5_PARTICIPLES})\\b|(?:have|has)\\s+(?:you|we|they|he|she|it|i)\\s+(?:${DAY5_PARTICIPLES})\\b)`,
  'gi',
);
const DAY10_DURATION_UNIT = '(?:minutes?|hours?|days?|weeks?|months?|years?|decades?)';
const DAY10_DURATION_NUM = '(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|several|many|a\\s+few|a\\s+couple\\s+of|\\d+)';
const DAY10_FOR_SINCE_RX = new RegExp(
  `\\b(?:for\\s+(?:a\\s+long\\s+time|a\\s+while|ages|${DAY10_DURATION_NUM}\\s+${DAY10_DURATION_UNIT})|since\\s+(?!${DAY10_DURATION_NUM}\\s+${DAY10_DURATION_UNIT}\\b)(?:19\\d\\d|20\\d\\d|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|last\\b|yesterday\\b|childhood\\b|college\\b|school\\b|i\\b|we\\b|he\\b|she\\b|they\\b|the\\b))\\b`,
  'i',
);
const DAY10_STATUS_RX = /\b(just|already|yet)\b/i;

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
const DAY11_RULE_A_RX = new RegExp(
  `\\b(?:(?:how\\s+many|a\\s+few|(?<!too\\s+)many)\\s+(?!${DAY11_UNCOUNTABLE}\\b)[a-z]{2,}|(?:how\\s+much|a\\s+little|(?<!too\\s+)much)\\s+(?!${DAY11_PLURAL_COUNT}\\b)[a-z]{2,}|(?:some|any|a\\s+lot\\s+of)\\s+[a-z]{2,})\\b`,
  'i',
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

const IRREG_ED_MAP: Record<string, string> = {
  goed: 'went',
  taked: 'took',
  meeted: 'met',
  drived: 'drove',
  maked: 'made',
  feeled: 'felt',
  buyed: 'bought',
  eated: 'ate',
};

export const INTERVIEW_CONFIGS: Record<LessonId, LessonInterviewConfig> = {
  'day-1': {
    lessonId: 'day-1',
    day: 1,
    topicTitle: 'Your Daily Routine & Energy',
    goalDescription:
      'Have a natural 3–5 turn conversation about the learner’s daily routine and energy, guiding them to use at least 3 frequency adverbs (always, usually, often, sometimes, rarely, never) and at least 2 Day 1 vocabulary phrases.',
    grammarLabel: 'frequency adverbs (always, usually, often, sometimes, rarely, never)',
    grammarTarget: 3,
    grammarExtraRequired: false,
    grammarExtraHint: '',
    vocabTarget: 2,
    vocabHints: ['wake up', 'get up', 'set an alarm', 'early bird', 'night owl', 'stay up late', 'take a nap', 'sleepy', 'energy'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 2!',
  },
  'day-2': {
    lessonId: 'day-2',
    day: 2,
    topicTitle: 'A Time Your Plans Changed',
    goalDescription:
      'Have a natural 3–5 turn conversation about a trip, weekend, or day when the learner’s plans changed, guiding them to use at least 3 Past Simple verbs, at least 1 negative with didn’t (or past question with did), and at least 2 Day 2 travel vocabulary phrases.',
    grammarLabel: 'Past Simple verbs + at least one negative (didn’t + base verb) or past question',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use at least one negative with didn’t + base verb (for example: "We didn’t arrive on schedule").',
    vocabTarget: 2,
    vocabHints: ['book a flight', 'miss the bus', 'cancel', 'gate', 'passenger', 'rent a car', 'disappointed', 'on schedule', 'road trip', 'make memories'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Awesome work today! See you in Day 3!',
  },
  'day-3': {
    lessonId: 'day-3',
    day: 3,
    topicTitle: 'Your Plans & Goals for Next Month',
    goalDescription:
      'Have a natural 3–5 turn conversation about one upcoming plan or goal for next month, guiding the learner to use at least 3 future forms (be going to + base verb and at least 1 fixed arrangement using am/is/are + verb-ing) and at least 2 Day 3 vocabulary phrases.',
    grammarLabel: 'future forms (be going to + base verb and am/is/are + verb-ing for fixed plans)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use at least one fixed arrangement with am / is / are + verb-ing (for example: "I’m meeting a friend on Friday").',
    vocabTarget: 2,
    vocabHints: ['move in', 'pack', 'neighborhood', 'furniture', 'save money', 'sign up', 'goal', 'invite', 'decision', 'look forward to'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Fantastic work today! See you in Day 4!',
  },
  'day-4': {
    lessonId: 'day-4',
    day: 4,
    topicTitle: 'Comparing Two Places You Know',
    goalDescription:
      'Have a natural 3–5 turn conversation comparing two places the learner knows (cities, neighborhoods, or cafés), guiding them to use at least 3 comparisons (including at least 1 superlative such as the best / the most …) and at least 2 Day 4 vocabulary words.',
    grammarLabel: 'comparatives (-er / more … than) and superlatives (the -est / the most / the best)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use at least one superlative with "the" (for example: "the best atmosphere" or "the most peaceful park").',
    vocabTarget: 2,
    vocabHints: ['downtown', 'crowded', 'convenient', 'lively', 'peaceful', 'commute', 'affordable', 'scenery', 'local', 'atmosphere'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great job today! See you in Day 5!',
  },
  'day-5': {
    lessonId: 'day-5',
    day: 5,
    topicTitle: 'Memorable Experiences & Trying New Things',
    goalDescription:
      'Have a natural 3–5 turn conversation about memorable experiences and new things the learner has tried (or has never tried yet), guiding them to use at least 3 Present Perfect forms (have/has + past participle, including at least one with ever or never) and at least 2 Day 5 vocabulary words.',
    grammarLabel: 'Present Perfect forms (have / has + past participle) with ever or never',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use "ever" or "never" with Present Perfect (for example: "I have never performed on a stage").',
    vocabTarget: 2,
    vocabHints: ['experience', 'brave', 'nervous', 'proud', 'abroad', 'dish', 'recipe', 'perform', 'stage', 'unforgettable'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Wonderful work today! See you in Day 6!',
  },
  'day-6': {
    lessonId: 'day-6',
    day: 6,
    topicTitle: 'Healthy Habits, Focus & Everyday Rules',
    goalDescription:
      'Have a natural 3–5 turn conversation sharing practical health/focus advice and everyday rules, guiding the learner to use at least 3 modal expressions (including both advice with should/shouldn’t AND rules/choice with have to, don’t have to, must, or mustn’t) and at least 2 Day 6 vocabulary words.',
    grammarLabel: 'advice & rule modals (should / shouldn’t + have to / don’t have to / must / mustn’t)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use BOTH advice (should / shouldn’t) and a rule or optional choice (have to / don’t have to / must / mustn’t).',
    vocabTarget: 2,
    vocabHints: ['advice', 'stretch', 'screen', 'focus', 'active', 'membership', 'safety', 'equipment', 'warm up', 'helmet'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Terrific work today! See you in Day 7!',
  },
  'day-7': {
    lessonId: 'day-7',
    day: 7,
    topicTitle: 'Creative Hobbies & Skills You Want to Learn',
    goalDescription:
      'Have a natural 3–5 turn conversation about creative hobbies and skills the learner wants to learn, guiding them to use at least 3 verb patterns (including both verb + -ing like enjoy/avoid/finish/mind AND verb + to + base verb like decide/hope/plan/want/would like) and at least 2 Day 7 vocabulary words.',
    grammarLabel: 'verb patterns (verb + -ing and verb + to + base verb)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use BOTH a verb + -ing pattern (enjoy, avoid, finish, mind) and a verb + to pattern (decide, hope, plan, want, would like).',
    vocabTarget: 2,
    vocabHints: ['hobby', 'creative', 'community', 'garden', 'relaxing', 'skill', 'tool', 'measure', 'wooden', 'handmade'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Brilliant work today! See you in Day 8!',
  },
  'day-8': {
    lessonId: 'day-8',
    day: 8,
    topicTitle: 'An Unexpected Moment & What You Were Doing',
    goalDescription:
      'Have a natural 3–5 turn conversation about a sudden surprise, storm, or unexpected moment, guiding the learner to use at least 3 Past Continuous forms (was / were + verb-ing), connect at least one with "when" or "while" + Past Simple, and use at least 2 Day 8 vocabulary words.',
    grammarLabel: 'Past Continuous forms (was / were + verb-ing) with when / while',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Connect a background action and a sudden event using "when" or "while" (for example: "While I was walking home, a storm suddenly started").',
    vocabTarget: 2,
    vocabHints: ['storm', 'suddenly', 'power', 'flashlight', 'candle', 'neighbor', 'stranger', 'umbrella', 'shelter', 'grateful'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Awesome work today! See you in Day 9!',
  },
  'day-9': {
    lessonId: 'day-9',
    day: 9,
    topicTitle: 'Weekend Plans, Choices & Backup Plans',
    goalDescription:
      'Have a natural 3–5 turn conversation about an upcoming weekend outing or event and its backup plans, guiding the learner to use at least 3 future result forms (will / won’t / ’ll + base verb), at least 1 real "if"-clause in Present Simple, and at least 2 Day 9 vocabulary words.',
    grammarLabel: 'First Conditional (If + Present Simple, will / won’t + base verb)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Include an "if"-clause in Present Simple (for example: "If it rains on Saturday, we’ll use our backup plan").',
    vocabTarget: 2,
    vocabHints: ['forecast', 'trail', 'backpack', 'sunscreen', 'daylight', 'backup', 'tent', 'volunteer', 'remind', 'organize'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Fantastic work today! See you in Day 10!',
  },
  'day-10': {
    lessonId: 'day-10',
    day: 10,
    topicTitle: 'Your City, Your Work & Recent Progress',
    goalDescription:
      'Have a natural 3–5 turn conversation about how long the learner has lived in their city or worked/studied on a project, plus what they have just/already done or have not done yet, guiding them to use at least 3 Present Perfect forms (have / has + V3), both a duration marker (for / since) AND a progress word (just / already / yet), and at least 2 Day 10 vocabulary words.',
    grammarLabel: 'Present Perfect with for / since & just / already / yet',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use BOTH a duration phrase (for / since) and an update word (just / already / yet).',
    vocabTarget: 2,
    vocabHints: ['settle in', 'familiar', 'cozy', 'recently', 'colleague', 'customer', 'deliver', 'improve', 'repair', 'celebrate'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Wonderful work today! See you in Day 11!',
  },
  'day-11': {
    lessonId: 'day-11',
    day: 11,
    topicTitle: 'Grocery Shopping, Meals & Smart Portions',
    goalDescription:
      'Have a natural 3–5 turn conversation about grocery shopping, cooking meals, and avoiding food waste, guiding the learner to use at least 3 valid quantifiers — including BOTH a countable/uncountable quantifier (a few, a little, many, much, some, any) AND an amount/excess phrase (too much, too many, or enough) — plus at least 2 Day 11 vocabulary words.',
    grammarLabel: 'quantifiers (a few / a little / many / much / some / any & too / enough)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use BOTH a countable/uncountable quantifier (a few, a little, some, any, many, much) AND "too much / too many" or "enough".',
    vocabTarget: 2,
    vocabHints: ['ingredient', 'grocery', 'portion', 'flavor', 'snack', 'prepare', 'balanced', 'waste', 'container', 'budget'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 12!',
  },
  'day-12': {
    lessonId: 'day-12',
    day: 12,
    topicTitle: 'People Who Support You & Places Where You Belong',
    goalDescription:
      'Have a natural 3–5 turn conversation about a mentor, friend, or neighbor who supports the learner and a favorite place where they gather or relax, guiding them to use at least 3 Defining Relative Clauses — including BOTH a person/thing clause (who / which / that) AND a place clause (where + subject + verb) — plus at least 2 Day 12 vocabulary words.',
    grammarLabel: 'Defining Relative Clauses (who / which / that / where)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint: 'Use BOTH a person/thing relative clause (who / which / that) AND a place clause with "where" + subject + verb (e.g., "a café where we gather").',
    vocabTarget: 2,
    vocabHints: ['mentor', 'encourage', 'trust', 'reliable', 'generous', 'gather', 'regularly', 'meaningful', 'support', 'belong'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Wonderful work today! See you in Day 13!',
  },
  'day-13': {
    lessonId: 'day-13',
    day: 13,
    topicTitle: 'How Your Daily Life Used to Be vs. Today',
    goalDescription:
      'Have a natural 3–5 turn conversation comparing a childhood routine or past habit with what the learner usually does today, guiding them to use at least 3 Past Habit / Contrast forms — including BOTH Rule A (used to + base verb) AND Rule B (didn’t use to or a present-day contrast with usually) — plus at least 2 Day 13 vocabulary words.',
    grammarLabel: 'Past Habits (used to / didn’t use to / usually)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A ("used to + base verb") AND Rule B ("didn’t use to + base verb" or a present contrast with "usually").',
    vocabTarget: 2,
    vocabHints: ['childhood', 'handwritten', 'borrow', 'collect', 'tradition', 'generation', 'diary', 'radio', 'patient', 'digital'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 14!',
  },
  'day-14': {
    lessonId: 'day-14',
    day: 14,
    topicTitle: 'Reading Everyday Clues & Guessing What Might Happen',
    goalDescription:
      'Have a natural 3–5 turn conversation about everyday clues and uncertain situations (such as a locked shop or a sudden delay), guiding them to use at least 3 Modals of Possibility & Deduction — including BOTH Rule A (might / may / could) AND Rule B (must be / can’t be) — plus at least 2 Day 14 vocabulary words.',
    grammarLabel: 'Modals of Possibility & Deduction (might / may / could / must be / can’t be)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A (uncertain possibility: "might / may / could + verb") AND Rule B (logical deduction: "must be / can’t be").',
    vocabTarget: 2,
    vocabHints: ['clue', 'uncertain', 'delay', 'notice', 'empty', 'locked', 'probably', 'guess', 'explain', 'confirm'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Fantastic work finishing Week 2! See you in Day 15!',
  },
  'day-15': {
    lessonId: 'day-15',
    day: 15,
    topicTitle: 'Your Normal Routine vs. What Is Happening This Week',
    goalDescription:
      'Have a natural 3–5 turn conversation comparing the learner’s normal routine with a temporary project or change happening right now, guiding them to use at least 3 contrasting forms — including BOTH Rule A (Present Continuous: am/is/are + -ing) AND Rule B (a State Verb in Present Simple: know, believe, understand, prefer, want, need) — plus at least 2 Day 15 vocabulary words.',
    grammarLabel: 'Present Simple vs. Present Continuous & State Verbs',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A (a temporary Present Continuous action: "I’m working / learning / staying…") AND Rule B (a State Verb in Present Simple: "I prefer / believe / understand / know").',
    vocabTarget: 2,
    vocabHints: ['temporary', 'permanent', 'project', 'prefer', 'understand', 'believe', 'deadline', 'adapt', 'manage', 'currently'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work starting Week 3! See you in Day 16!',
  },
  'day-16': {
    lessonId: 'day-16',
    day: 16,
    topicTitle: 'A Memorable Place & Everyday Things You Love',
    goalDescription:
      'Have a natural 3–5 turn conversation about a memorable building, café, or library the learner visited and general things (like coffee, design, sunlight, or music) they enjoy, guiding them to use at least 3 accurate article structures — including BOTH Rule A (a/an + specific the) AND Rule B (zero article for general nouns, meals, or single countries) — plus at least 2 Day 16 vocabulary words.',
    grammarLabel: 'Articles (a / an, the & zero article Ø)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A ("a / an" or specific "the") AND Rule B (a general zero-article noun like "good design", "coffee culture", "knowledge", or "after dinner").',
    vocabTarget: 2,
    vocabHints: ['architect', 'design', 'material', 'culture', 'knowledge', 'sunlight', 'roast', 'journal', 'quality', 'purpose'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 17!',
  },
  'day-17': {
    lessonId: 'day-17',
    day: 17,
    topicTitle: 'How Something You Love Is Made or Was Built',
    goalDescription:
      'Have a natural 3–5 turn conversation about a handmade craft, local food, or historic landmark—describing how it is made/cared for today AND when/how it was built or invented, guiding the learner to use at least 3 Passive Voice forms — including BOTH Rule A (Present Passive: is/are + V3) AND Rule B (Past Passive: was/were + V3) — plus at least 2 Day 17 vocabulary words.',
    grammarLabel: 'Present & Past Passive (is/are + V3 & was/were + V3)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A (Present Passive: "is/are + V3", e.g., "is shaped / are recycled") AND Rule B (Past Passive: "was/were + V3", e.g., "was built / were invented").',
    vocabTarget: 2,
    vocabHints: ['craft', 'clay', 'bake', 'polish', 'recycle', 'inspect', 'restore', 'frame', 'factory', 'invent'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 18!',
  },
  'day-18': {
    lessonId: 'day-18',
    day: 18,
    topicTitle: 'If You Had One Extra Day Every Week',
    goalDescription:
      'Have a natural 3–5 turn conversation about imaginary "what if" scenarios and warm advice, guiding the learner to use at least 3 Second Conditional forms — including BOTH Rule A (If + Past Simple, would/wouldn’t + verb) AND Rule B (unreal "If I were you / If … were") — plus at least 2 Day 18 vocabulary words.',
    grammarLabel: 'Second Conditional (If + Past Simple, would & If I were)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A ("would / wouldn’t + verb" for an imaginary result) AND Rule B ("If I were you…" or "if … were").',
    vocabTarget: 2,
    vocabHints: ['imagine', 'opportunity', 'freedom', 'explore', 'hesitate', 'invest', 'donate', 'charity', 'remote', 'realistic'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 19!',
  },
  'day-19': {
    lessonId: 'day-19',
    day: 19,
    topicTitle: 'Overcoming an Unexpected Obstacle',
    goalDescription:
      'Have a natural 3–5 turn conversation about a time an unexpected obstacle changed plans and how the learner stayed determined to find a solution, guiding them to use at least 3 Day 19 connectors — including BOTH Rule A (Contrast: although / even though / However,) AND Rule B (Reason/Result: because / because of / so) — plus at least 2 Day 19 vocabulary words.',
    grammarLabel: 'Connectors (although / even though / however & because / because of / so)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A (contrast: "although / even though / However,") AND Rule B (reason/result: "because / because of / so").',
    vocabTarget: 2,
    vocabHints: ['obstacle', 'persist', 'unexpected', 'switch', 'outcome', 'exhausted', 'determined', 'solution', 'worthwhile', 'eventually'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 20!',
  },
  'day-20': {
    lessonId: 'day-20',
    day: 20,
    topicTitle: 'Asking Politely at a Museum or Train Station',
    goalDescription:
      'Have a natural 3–5 turn role-play at a busy museum or rail station, guiding the learner to use at least 3 Polite Indirect Questions — including BOTH Rule A (Wh- indirect: "Could you tell me where / what time + subject + verb?") AND Rule B (Yes/No indirect: "Do you know if / whether + subject + verb?") — plus at least 2 Day 20 vocabulary words.',
    grammarLabel: 'Polite Indirect Questions (wh- statement order & if / whether)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A (Wh- indirect question: "Could you tell me where / what time + subject + verb?") AND Rule B (Yes/No indirect question: "Do you know if / whether + subject + verb?").',
    vocabTarget: 2,
    vocabHints: ['polite', 'direct', 'direction', 'inquire', 'assistance', 'entrance', 'exhibit', 'platform', 'departure', 'available'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Great work today! See you in Day 21!',
  },
  'day-21': {
    lessonId: 'day-21',
    day: 21,
    topicTitle: 'Warm Small Talk & Finding Common Ground',
    goalDescription:
      'Have a lively 3–5 turn friendly chat finding common interests and sharing opinions, guiding the learner to use at least 3 Day 21 forms — including BOTH Rule A (Question Tags: isn’t it? / don’t you? / haven’t you? / aren’t I?) AND Rule B (Natural Agreement: So do I / So am I / Neither do I / Neither have I) — plus at least 2 Day 21 vocabulary words.',
    grammarLabel: 'Question Tags & Natural Agreement (So / Neither + aux + I)',
    grammarTarget: 3,
    grammarExtraRequired: true,
    grammarExtraHint:
      'Use BOTH Rule A (a Question Tag like "doesn’t it?", "haven’t you?", or "aren’t I?") AND Rule B (Natural Agreement like "So do I", "So am I", or "Neither do I").',
    vocabTarget: 2,
    vocabHints: ['friendly', 'agree', 'conversation', 'impression', 'charming', 'awkward', 'enthusiastic', 'opinion', 'common', 'connect'],
    turnsTarget: 3,
    maxTurns: 5,
    closingSignOff: 'Amazing job finishing Week 3! See you in the Week 3 Checkpoint Quiz!',
  },
  ...W46_INTERVIEW_CONFIGS,
  ...W710_INTERVIEW_CONFIGS,
};

export interface EvaluatedProgress {
  metrics: LessonInterviewMetrics;
  shouldComplete: boolean;
  isShortReply: boolean;
  missingGoals: string[];
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Deterministically evaluates satisfaction metrics across ALL learner replies in the interview.
 */
export function evaluateInterviewProgress(
  lessonId: LessonId,
  history: readonly LessonInterviewTurn[],
  latestReply: string,
): EvaluatedProgress {
  const cfg = INTERVIEW_CONFIGS[lessonId];
  const learnerReplies = [
    ...history.filter((m) => m.role === 'learner').map((m) => m.text),
    latestReply.trim(),
  ].filter(Boolean);

  const combined = learnerReplies.join('\n');
  const isShortReply = countWords(latestReply) < 4;

  // Count substantive replies (≥4 words), while guaranteeing total messages still advance if stuck
  const substantiveTurns = learnerReplies.filter((r) => countWords(r) >= 4).length;
  const totalLearnerMessages = learnerReplies.length;
  const turnsCompleted = Math.min(cfg.maxTurns, Math.max(substantiveTurns, totalLearnerMessages >= cfg.maxTurns + 1 ? cfg.maxTurns : substantiveTurns));

  let grammarUsed: string[];
  let grammarExtraMet = true;
  let vocabUsed: string[];

  if (lessonId === 'day-1') {
    const found = (combined.match(DAY1_FREQ_RX) ?? []).map((w) => w.toLowerCase());
    grammarUsed = [...new Set(found)];
    vocabUsed = DAY1_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-2') {
    const found = (combined.match(DAY2_PAST_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = /\b(didn['’]t|did not)\b/i.test(combined) || /\bdid\s+(i|you|we|they|he|she|it|[a-z]+)\b[^.!?]*\?/i.test(combined);
    vocabUsed = DAY2_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-3') {
    const found = (combined.match(DAY3_FUTURE_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY3_ARRANGEMENT_RX.test(combined);
    vocabUsed = DAY3_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-4') {
    const found = (combined.match(DAY4_COMPARE_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' '));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY4_SUPERLATIVE_RX.test(combined);
    vocabUsed = DAY4_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-5') {
    const found = (combined.match(DAY5_PERFECT_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY5_EVER_NEVER_RX.test(combined);
    vocabUsed = DAY5_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-6') {
    const found = (combined.match(DAY6_MODAL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY6_ADVICE_RX.test(combined) && DAY6_OBLIGATION_RX.test(combined);
    vocabUsed = DAY6_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-7') {
    const found = (combined.match(DAY7_PATTERN_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY7_ING_RX.test(combined) && DAY7_TO_RX.test(combined);
    vocabUsed = DAY7_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-8') {
    const found = (combined.match(DAY8_PAST_CONT_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'"));
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY8_WHEN_WHILE_RX.test(combined);
    vocabUsed = DAY8_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-9') {
    const found = (combined.match(DAY9_WILL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").trim());
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY9_IF_RX.test(combined);
    vocabUsed = DAY9_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-10') {
    const found = (combined.match(DAY10_PERF_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").trim());
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY10_FOR_SINCE_RX.test(combined) && DAY10_STATUS_RX.test(combined);
    vocabUsed = DAY10_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-11') {
    const found = (combined.match(DAY11_QUANT_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    grammarExtraMet = DAY11_RULE_A_RX.test(combined) && DAY11_RULE_B_RX.test(combined);
    vocabUsed = DAY11_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-12') {
    const found = (combined.match(DAY12_REL_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasRuleA = new RegExp(DAY12_REL_WHO_WHICH_THAT_RX.source, 'i').test(combined);
    const hasRuleB = new RegExp(DAY12_REL_WHERE_RX.source, 'i').test(combined);
    grammarExtraMet = hasRuleA && hasRuleB;
    vocabUsed = DAY12_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-13') {
    const found = (combined.match(DAY13_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasUsedTo = new RegExp(DAY13_USED_TO_RX.source, 'i').test(combined);
    const hasContrast =
      new RegExp(DAY13_NEG_Q_USE_TO_RX.source, 'i').test(combined) || new RegExp(DAY13_USUALLY_RX.source, 'i').test(combined);
    grammarExtraMet = hasUsedTo && hasContrast;
    vocabUsed = DAY13_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-14') {
    const found = (combined.match(DAY14_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasPossibility = new RegExp(DAY14_POSSIBILITY_RX.source, 'i').test(combined);
    const hasDeduction = new RegExp(DAY14_DEDUCTION_RX.source, 'i').test(combined);
    grammarExtraMet = hasPossibility && hasDeduction;
    vocabUsed = DAY14_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-15') {
    const found = (combined.match(DAY15_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasCont = new RegExp(DAY15_PRES_CONT_RX.source, 'i').test(combined);
    const hasState = new RegExp(DAY15_STATE_SIMPLE_RX.source, 'i').test(combined);
    grammarExtraMet = hasCont && hasState;
    vocabUsed = DAY15_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-16') {
    const found = (combined.match(DAY16_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasA = new RegExp(DAY16_RULE_A_RX.source, 'i').test(combined);
    const hasB = new RegExp(DAY16_RULE_B_RX.source, 'i').test(combined);
    grammarExtraMet = hasA && hasB;
    vocabUsed = DAY16_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-17') {
    const found = (combined.match(DAY17_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasPres = new RegExp(DAY17_PRES_PASSIVE_RX.source, 'i').test(combined);
    const hasPast = new RegExp(DAY17_PAST_PASSIVE_RX.source, 'i').test(combined);
    grammarExtraMet = hasPres && hasPast;
    vocabUsed = DAY17_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-18') {
    const found = (combined.match(DAY18_ALL_RX) ?? []).map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim());
    grammarUsed = [...new Set(found)];
    const hasWould = new RegExp(DAY18_WOULD_RX.source, 'i').test(combined);
    const hasWere = new RegExp(DAY18_IF_WERE_RX.source, 'i').test(combined);
    grammarExtraMet = hasWould && hasWere;
    vocabUsed = DAY18_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-19') {
    const found = (combined.match(DAY19_ALL_RX) ?? [])
      .map((w) => w.toLowerCase().replace(/^[.!?;,\s]+/, '').replace(/[,]+$/, '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    grammarUsed = [...new Set(found)];
    const hasContrast = new RegExp(DAY19_CONTRAST_RX.source, 'im').test(combined);
    const hasCauseResult = new RegExp(DAY19_CAUSE_RESULT_RX.source, 'i').test(combined);
    grammarExtraMet = hasContrast && hasCauseResult;
    vocabUsed = DAY19_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (lessonId === 'day-20') {
    const found = (combined.match(DAY20_ALL_RX) ?? [])
      .map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    grammarUsed = [...new Set(found)];
    const hasWh = new RegExp(DAY20_WH_INDIRECT_RX.source, 'i').test(combined);
    const hasYesNo = new RegExp(DAY20_YESNO_INDIRECT_RX.source, 'i').test(combined);
    grammarExtraMet = hasWh && hasYesNo;
    vocabUsed = DAY20_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  } else if (isW46LessonId(lessonId)) {
    const w46 = evaluateW46InterviewMetrics(lessonId, combined);
    grammarUsed = w46.grammarUsed;
    grammarExtraMet = w46.grammarExtraMet;
    vocabUsed = w46.vocabUsed;
  } else if (isW710LessonId(lessonId)) {
    const w710 = evaluateW710InterviewMetrics(lessonId, combined);
    grammarUsed = w710.grammarUsed;
    grammarExtraMet = w710.grammarExtraMet;
    vocabUsed = w710.vocabUsed;
  } else {
    const found = (combined.match(DAY21_ALL_RX) ?? [])
      .map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    grammarUsed = [...new Set(found)];
    const hasTag = new RegExp(DAY21_TAG_RX.source, 'i').test(combined);
    const hasAgree = new RegExp(DAY21_AGREE_RX.source, 'i').test(combined);
    grammarExtraMet = hasTag && hasAgree;
    vocabUsed = DAY21_VOCAB_RULES.filter((v) => v.rx.test(combined)).map((v) => v.label);
  }

  const grammarMet = grammarUsed.length >= cfg.grammarTarget && (!cfg.grammarExtraRequired || grammarExtraMet);
  const vocabMet = vocabUsed.length >= cfg.vocabTarget;
  const goalSatisfied = turnsCompleted >= cfg.turnsTarget && grammarMet && vocabMet;
  const hitCeiling = turnsCompleted >= cfg.maxTurns || totalLearnerMessages >= cfg.maxTurns + 2;
  const shouldComplete = goalSatisfied || hitCeiling;

  const missingGoals: string[] = [];
  if (turnsCompleted < cfg.turnsTarget) {
    missingGoals.push(`Need ${cfg.turnsTarget - turnsCompleted} more full-sentence answer(s) on the topic.`);
  }
  if (grammarUsed.length < cfg.grammarTarget) {
    missingGoals.push(`Encourage ${cfg.grammarTarget - grammarUsed.length} more ${cfg.grammarLabel}.`);
  }
  if (cfg.grammarExtraRequired && !grammarExtraMet) {
    missingGoals.push(cfg.grammarExtraHint);
  }
  if (vocabUsed.length < cfg.vocabTarget) {
    const unused = cfg.vocabHints.filter((h) => !vocabUsed.includes(h)).slice(0, 4);
    missingGoals.push(`Invite ${cfg.vocabTarget - vocabUsed.length} more lesson vocabulary word(s) such as: ${unused.join(', ')}.`);
  }

  return {
    metrics: {
      turnsCompleted,
      turnsTarget: cfg.turnsTarget,
      maxTurns: cfg.maxTurns,
      grammarUsed,
      grammarTarget: cfg.grammarTarget,
      grammarExtraRequired: cfg.grammarExtraRequired,
      grammarExtraMet,
      grammarMet,
      vocabUsed,
      vocabTarget: cfg.vocabTarget,
      vocabMet,
      goalSatisfied,
    },
    shouldComplete,
    isShortReply,
    missingGoals,
  };
}

function stripCaseAndPunct(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[.,!?;:'"\u201C\u201D()\-–—]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Drops capitalization-only, punctuation-only, or no-op nitpicks so spoken/chat
 * interviews only highlight genuine grammar, verb tense, word-order, or word-choice fixes.
 */
export function filterMeaningfulCorrections(
  items: readonly LessonInterviewCorrection[],
): LessonInterviewCorrection[] {
  const out: LessonInterviewCorrection[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const original = item.original.trim();
    const natural = item.natural.trim();
    const reason = item.reason.trim();
    if (!original || !natural || !reason) continue;
    // Reject if the only difference is upper/lowercase letters or punctuation
    if (stripCaseAndPunct(original) === stripCaseAndPunct(natural)) continue;
    // Also reject reasons explicitly talking only about capitalization/punctuation
    if (/^(start|begin|use|capitalize)\b.*\b(capital letter|uppercase|lowercase|period|full stop|punctuation)\b/i.test(reason)) {
      continue;
    }
    const key = `${stripCaseAndPunct(original)}->${stripCaseAndPunct(natural)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ original: original.slice(0, 200), natural: natural.slice(0, 200), reason: reason.slice(0, 240) });
    if (out.length >= 2) break;
  }
  return out;
}

/**
 * Deterministic lesson-specific grammar & spelling check on the learner's latest reply.
 */
export function detectLessonMistakes(
  lessonId: LessonId,
  latestReply: string,
  coach: LocalDeterministicCoach,
): LessonInterviewCorrection[] {
  const out: LessonInterviewCorrection[] = [];
  const push = (original: string, natural: string, reason: string) => {
    if (!original.trim() || !natural.trim()) return;
    out.push({ original: original.trim(), natural: natural.trim(), reason });
  };

  if (lessonId === 'day-1') {
    const beWrong = /\b(I|you|we|they|he|she|it)\s+(always|usually|often|sometimes|rarely|never)\s+(am|is|are)\b/gi;
    for (const m of latestReply.matchAll(beWrong)) {
      push(m[0], `${m[1]} ${m[3]} ${m[2]}`, 'Put frequency adverbs after am / is / are (Rule B).');
    }
    const verbWrong =
      /\b(I|you|we|they|he|she)\s+(drink|drinks|eat|eats|go|goes|watch|watches|take|takes|get|gets|wake|wakes|play|plays|read|reads|work|works|walk|walks|have|has|cook|cooks|drive|drives)\s+(?:(always|usually|never|rarely)\b|(often|sometimes)(?=\s+[a-z]))/gi;
    for (const m of latestReply.matchAll(verbWrong)) {
      const adv = m[3] ?? m[4]!;
      push(m[0], `${m[1]} ${adv} ${m[2]}`, 'Put the frequency adverb before the main verb (Rule A).');
    }
  } else if (lessonId === 'day-2') {
    const pastKeys = Object.keys(PAST_TO_BASE).join('|');
    const didntPast = new RegExp(`\\b(didn['’]t|did not)\\s+(${pastKeys})\\b`, 'gi');
    for (const m of latestReply.matchAll(didntPast)) {
      const base = PAST_TO_BASE[m[2]!.toLowerCase()];
      if (base) push(m[0], `${m[1]} ${base}`, 'After didn’t / did not, always use the base verb (Rule B).');
    }
    const didSubjPast = new RegExp(`\\b(did)\\s+(I|you|we|they|he|she|it)\\s+(${pastKeys})\\b`, 'gi');
    for (const m of latestReply.matchAll(didSubjPast)) {
      const base = PAST_TO_BASE[m[3]!.toLowerCase()];
      if (base) push(m[0], `${m[1]} ${m[2]} ${base}`, 'In questions with did, keep the main verb in its base form (Rule B).');
    }
    const irregEd = /\b(goed|taked|meeted|drived|maked|feeled|buyed|eated)\b/gi;
    for (const m of latestReply.matchAll(irregEd)) {
      const fixed = IRREG_ED_MAP[m[1]!.toLowerCase()];
      if (fixed) push(m[0], fixed, `Irregular Past Simple form: use "${fixed}" (Rule A).`);
    }
  } else if (lessonId === 'day-3') {
    const goingToIng = new RegExp(
      `\\bgoing to\\s+(?!${NON_GERUND_ING}\\b)([a-z]{3,}ing)\\b(?!\\s+(?:club|class|classes|lesson|lessons|camp|pool|mall|center|lot|room|hall|party|yoga|walk|run|session|workshop|school|trip)\\b)`,
      'gi',
    );
    for (const m of latestReply.matchAll(goingToIng)) {
      const base = gerundToBase(m[1]!);
      push(m[0], `going to ${base}`, 'After going to, always use the base verb without -ing (Rule A).');
    }
    const missingBeGoing = /(?<!\b(?:do|does|am|is|are|was|were)\s+)\b(I|you|we|they|he|she)\s+going to\b/gi;
    for (const m of latestReply.matchAll(missingBeGoing)) {
      const subj = m[1]!;
      const lower = subj.toLowerCase();
      const be = lower === 'i' ? 'am' : lower === 'he' || lower === 'she' ? 'is' : 'are';
      push(m[0], `${subj} ${be} going to`, 'Include am / is / are before going to (Rule A).');
    }
    const doGoing = /\b(do|does)\s+(I|you|we|they|he|she)\s+going to\b/gi;
    for (const m of latestReply.matchAll(doGoing)) {
      const subj = m[2]!;
      const lower = subj.toLowerCase();
      const be = lower === 'i' ? 'Am' : lower === 'he' || lower === 'she' ? 'Is' : 'Are';
      push(m[0], `${be} ${subj} going to`, 'Use Am / Is / Are (not Do / Does) in going to questions (Rule A).');
    }
  } else if (lessonId === 'day-4') {
    const shortComp =
      'better|worse|farther|further|quieter|louder|noisier|cheaper|faster|slower|shorter|smaller|bigger|higher|lower|busier|easier|happier|nicer|closer|warmer|colder|cleaner|safer|livelier|newer|older|calmer';
    const doubleComp = new RegExp(`\\bmore\\s+(${shortComp})\\b`, 'gi');
    for (const m of latestReply.matchAll(doubleComp)) {
      push(m[0], m[1]!, `Never use "more" before "${m[1]}" — it is already a comparative (Rule A).`);
    }
    const doubleSup =
      /\bmost\s+(best|worst|farthest|furthest|quietest|noisiest|cheapest|fastest|slowest|shortest|smallest|biggest|highest|lowest|busiest|easiest|happiest|nicest|closest|warmest|coldest|cleanest|safest|liveliest|newest|oldest|calmest|loudest)\b/gi;
    for (const m of latestReply.matchAll(doubleSup)) {
      push(m[0], m[1]!, `Never use "most" before "${m[1]}" — it is already a superlative (Rule B).`);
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
    for (const m of latestReply.matchAll(irregRx)) {
      const fix = wrongIrreg[m[1]!.toLowerCase()];
      if (fix) push(m[0], fix.to, `Use "${fix.to}" instead of "${m[0]}" (Rule ${fix.rule}).`);
    }
    const compThen = new RegExp(`\\b(${shortComp}|(?:more|less)\\s+(?!(?:${shortComp})\\b)[a-z]{3,})\\s+then(?=\\s+[a-z])`, 'gi');
    for (const m of latestReply.matchAll(compThen)) {
      push(m[0], `${m[1]} than`, 'Use "than" (with an A) for comparisons, not "then" (Rule A).');
    }
  } else if (lessonId === 'day-5') {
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
    for (const m of latestReply.matchAll(haveBadV3)) {
      const fixed = badParticiple[m[3]!.toLowerCase()];
      if (fixed) {
        push(
          m[0],
          `${m[1]} ${m[2] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(),
          `After have / has, use the past participle "${fixed}" instead of "${m[3]}" (Rule A).`,
        );
      }
    }
    const haveSubjBadV3 = new RegExp(`\\b(have|has)\\s+(I|you|we|they|he|she|it)\\s+(ever\\s+)?(${badKeys})\\b`, 'gi');
    for (const m of latestReply.matchAll(haveSubjBadV3)) {
      const fixed = badParticiple[m[4]!.toLowerCase()];
      if (fixed) {
        push(
          m[0],
          `${m[1]} ${m[2]} ${m[3] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(),
          `In Present Perfect questions, use the past participle "${fixed}" (Rule A).`,
        );
      }
    }
    const doubleNeg = /\b(haven['’]t|hasn['’]t|have not|has not)\s+never\b/gi;
    for (const m of latestReply.matchAll(doubleNeg)) {
      const aux = m[1]!.toLowerCase().startsWith('has') ? 'has' : 'have';
      push(m[0], `${aux} never`, 'Use a positive verb with "never" (have never / has never, not haven’t never) — Rule A.');
    }
  } else if (lessonId === 'day-6') {
    const modalTo = /\b(shouldn['’]t|should not|should|mustn['’]t|must not|must)\s+to\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(modalTo)) {
      const isAdvice = m[1]!.toLowerCase().startsWith('should');
      push(m[0], `${m[1]} ${m[2]}`, `Never put "to" after ${m[1]} — use the base verb directly (Rule ${isAdvice ? 'A' : 'B'}).`);
    }
    const dontShould = /\b(don['’]t|doesn['’]t|do not|does not)\s+should\b/gi;
    for (const m of latestReply.matchAll(dontShould)) {
      push(m[0], "shouldn't", 'Form the negative directly as "shouldn’t", never "don’t / doesn’t should" (Rule A).');
    }
    const thirdPersonHaveTo = /\b(he|she|it|everyone|everybody)\s+have to\b/gi;
    for (const m of latestReply.matchAll(thirdPersonHaveTo)) {
      push(m[0], `${m[1]} has to`, `With "${m[1]}", use "has to" instead of "have to" (Rule B).`);
    }
    const doesntHasTo = /\b(doesn['’]t|does not|don['’]t|do not)\s+has to\b/gi;
    for (const m of latestReply.matchAll(doesntHasTo)) {
      push(m[0], `${m[1]} have to`, 'After doesn’t / don’t, always use the base form "have to" (Rule B).');
    }
  } else if (lessonId === 'day-7') {
    const ingVerbWithTo =
      /\b(enjoys?|enjoyed|finish(?:es|ed)?|avoids?|avoided|keeps?|kept|minds?|minded|suggests?|suggested|practi[cs](?:es?|ed))\s+to\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(ingVerbWithTo)) {
      const gerund = baseToGerund(m[2]!);
      push(m[0], `${m[1]} ${gerund}`, `After "${m[1]}", use verb-ing ("${gerund}") instead of "to ${m[2]}" (Rule A).`);
    }
    const toVerbWithIng = new RegExp(
      `\\b(decides?|decided|hopes?|hoped|plans?|planned|wants?|wanted|promises?|promised|offers?|offered|would\\s+(?:like|love)|['’]d\\s+(?:like|love))\\s+(?!${NON_GERUND_ING}\\b)([a-z]{3,}ing)\\b`,
      'gi',
    );
    for (const m of latestReply.matchAll(toVerbWithIng)) {
      const base = gerundToBase(m[2]!);
      push(m[0], `${m[1]} to ${base}`, `After "${m[1]}", use "to ${base}" instead of "${m[2]}" (Rule B).`);
    }
  } else if (lessonId === 'day-8') {
    const pluralWas = /\b(we|they|you)\s+(wasn['’]t|was not|was)\b/gi;
    for (const m of latestReply.matchAll(pluralWas)) {
      const isNeg = /n['’]t|not/i.test(m[2]!);
      push(m[0], `${m[1]} ${isNeg ? "weren't" : 'were'}`, `With "${m[1]}", use "${isNeg ? "weren't" : 'were'}" instead of "${m[2]}" (Rule A).`);
    }
    const singularWere = /(?<!\bif\s+)\b(I|he|she|it)\s+(weren['’]t|were not|were)\b/gi;
    for (const m of latestReply.matchAll(singularWere)) {
      const isNeg = /n['’]t|not/i.test(m[2]!);
      push(m[0], `${m[1]} ${isNeg ? "wasn't" : 'was'}`, `With "${m[1]}", use "${isNeg ? "wasn't" : 'was'}" instead of "${m[2]}" (Rule A).`);
    }
    const beBaseVerb =
      /\b(wasn['’]t|weren['’]t|was|were)\s+(walk|wait|cook|read|sleep|watch|listen|work|talk|drive|run|sit|stand|rain|close|eat|drink|carry|study|play|write|clean|shop|chat|look|laugh|hold|turn)\b/gi;
    for (const m of latestReply.matchAll(beBaseVerb)) {
      const gerund = baseToGerund(m[2]!);
      push(m[0], `${m[1]} ${gerund}`, `Use verb-ing ("${gerund}") after ${m[1]} for an action in progress (Rule A).`);
    }
    const didntBe = /\bdidn['’]t\s+(was|were)\b/gi;
    for (const m of latestReply.matchAll(didntBe)) {
      const fixed = m[1]!.toLowerCase() === 'were' ? "weren't" : "wasn't";
      push(m[0], fixed, `Use "${fixed}" directly for Past Continuous negatives, never "didn't ${m[1]}" (Rule A).`);
    }
  } else if (lessonId === 'day-9') {
    const ifWill = /\bif\s+(I|you|we|they|he|she|it|everyone|anyone|rain|the weather)\s+(?:will|['’]ll)\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(ifWill)) {
      const subj = m[1]!;
      const lowerSubj = subj.toLowerCase();
      const is3sg = lowerSubj === 'he' || lowerSubj === 'she' || lowerSubj === 'it' || lowerSubj === 'everyone' || lowerSubj === 'anyone' || lowerSubj === 'rain' || lowerSubj === 'the weather';
      const verb = is3sg ? thirdPersonPresent(m[2]!) : m[2]!.toLowerCase();
      push(m[0], `if ${subj} ${verb}`, 'Never use "will" inside an if-clause — use Present Simple (Rule A).');
    }
    const ifWont = /\bif\s+(I|you|we|they|he|she|it|everyone|anyone|the weather)\s+(?:won['’]t|will not)\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(ifWont)) {
      const subj = m[1]!;
      const lowerSubj = subj.toLowerCase();
      const is3sg = lowerSubj === 'he' || lowerSubj === 'she' || lowerSubj === 'it' || lowerSubj === 'everyone' || lowerSubj === 'anyone' || lowerSubj === 'the weather';
      const aux = is3sg ? "doesn't" : "don't";
      push(m[0], `if ${subj} ${aux} ${m[2]!.toLowerCase()}`, `Use Present Simple ("${aux}") inside an if-clause, never "won't" (Rule A).`);
    }
    const willTo = /(?:\b(won['’]t|will not|will)\b|(['’]ll))\s+to\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(willTo)) {
      const aux = m[1] ?? m[2]!;
      push(m[0], `${aux} ${m[3]}`, `Never put "to" after ${aux} — use the base verb directly (Rule B).`);
    }
    const dontWill = /\b(don['’]t|doesn['’]t|do not|does not)\s+will\b/gi;
    for (const m of latestReply.matchAll(dontWill)) {
      push(m[0], "won't", 'Form the negative future result directly as "won\'t" (or "will not"), never "don\'t will" (Rule B).');
    }
  } else if (lessonId === 'day-10') {
    const sinceDuration = new RegExp(
      `\\bsince\\s+(a\\s+long\\s+time|a\\s+while|${DAY10_DURATION_NUM}\\s+${DAY10_DURATION_UNIT})\\b`,
      'gi',
    );
    for (const m of latestReply.matchAll(sinceDuration)) {
      push(m[0], `for ${m[1]}`, `Use "for" (not "since") with a length of time like "${m[1]}" (Rule A).`);
    }
    const forPoint =
      /\bfor\s+(19\d\d|20\d\d|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|last\s+(?:year|month|week|summer|winter|spring|fall)|yesterday)\b/gi;
    for (const m of latestReply.matchAll(forPoint)) {
      push(m[0], `since ${m[1]}`, `Use "since" (not "for") with a starting point like "${m[1]}" (Rule A).`);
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
    for (const m of latestReply.matchAll(presSimpleDuration)) {
      const subj = m[1]!;
      const aux = subj.toLowerCase() === 'he' || subj.toLowerCase() === 'she' ? 'has' : 'have';
      const v3 = v3Map[m[2]!.toLowerCase()] ?? m[2]!;
      push(
        m[0],
        `${subj} ${aux} ${v3}`,
        `Use Present Perfect ("${aux} ${v3}") — not Present Simple — for something that started in the past and is still true now (Rule A).`,
      );
    }
    const negAlready = /\b(haven['’]t|hasn['’]t|have not|has not)\s+already\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(negAlready)) {
      push(m[0], `${m[1]} ${m[2]} ... yet`, 'Use "yet" at the end of negative sentences, not "already" (Rule B).');
    }
    const qYetMid = /\b(have|has)\s+(I|you|we|they|he|she|it)\s+yet\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(qYetMid)) {
      push(m[0], `${m[1]} ${m[2]} ${m[3]} ... yet`, 'Put "yet" at the very end of the question (Rule B).');
    }
    const badPerfV3 = /\b(have|has|haven['’]t|hasn['’]t|['’]ve)\s+(just\s+|already\s+)?(knew|saw|did|went|wrote)\b/gi;
    const fixV3: Record<string, string> = { knew: 'known', saw: 'seen', did: 'done', went: 'been', wrote: 'written' };
    for (const m of latestReply.matchAll(badPerfV3)) {
      const fixed = fixV3[m[3]!.toLowerCase()];
      if (fixed) {
        push(m[0], `${m[1]} ${m[2] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(), `After have / has, use the past participle "${fixed}" (Rule A).`);
      }
    }
  } else if (lessonId === 'day-11') {
    const muchPlural = new RegExp(`\\b(too\\s+much|how\\s+much|much)\\s+(${DAY11_PLURAL_COUNT})\\b`, 'gi');
    for (const m of latestReply.matchAll(muchPlural)) {
      const fixedQ = m[1]!.replace(/much/i, 'many');
      const isToo = /^too/i.test(m[1]!);
      push(m[0], `${fixedQ} ${m[2]}`, `Use "${fixedQ}" with countable plural nouns like "${m[2]}" (Rule ${isToo ? 'B' : 'A'}).`);
    }
    const littlePlural = new RegExp(`\\ba\\s+little\\s+(${DAY11_PLURAL_COUNT})\\b`, 'gi');
    for (const m of latestReply.matchAll(littlePlural)) {
      push(m[0], `a few ${m[1]}`, `Use "a few" (not "a little") with countable plural nouns like "${m[1]}" (Rule A).`);
    }
    const manyUncount = new RegExp(`\\b(too\\s+many|how\\s+many|many)\\s+(${DAY11_UNCOUNTABLE})\\b`, 'gi');
    for (const m of latestReply.matchAll(manyUncount)) {
      const fixedQ = m[1]!.replace(/many/i, 'much');
      const isToo = /^too/i.test(m[1]!);
      push(m[0], `${fixedQ} ${m[2]}`, `Use "${fixedQ}" with uncountable nouns like "${m[2]}" (Rule ${isToo ? 'B' : 'A'}).`);
    }
    const fewUncount = new RegExp(`\\ba\\s+few\\s+(${DAY11_UNCOUNTABLE})\\b`, 'gi');
    for (const m of latestReply.matchAll(fewUncount)) {
      push(m[0], `a little ${m[1]}`, `Use "a little" (not "a few") with uncountable nouns like "${m[1]}" (Rule A).`);
    }
    const enoughBeforeAdj = new RegExp(`\\benough\\s+(${DAY11_ENOUGH_ADJ})\\b`, 'gi');
    for (const m of latestReply.matchAll(enoughBeforeAdj)) {
      push(m[0], `${m[1]} enough`, `Put "enough" AFTER an adjective ("${m[1]} enough"), and BEFORE a noun (Rule B).`);
    }
    const pluralUncount = /\b(informations|advices|furnitures|luggages|homeworks|breads|rices|pastas|salts|sugars|butters)\b/gi;
    for (const m of latestReply.matchAll(pluralUncount)) {
      const singular = m[1]!.slice(0, -1);
      push(m[0], singular, `"${singular}" is uncountable in English — do not add "-s" (Rule A).`);
    }
  } else if (lessonId === 'day-12') {
    const personWhich = new RegExp(`\\b(${DAY12_PERSON_NOUNS})\\s+which\\b`, 'gi');
    for (const m of latestReply.matchAll(personWhich)) {
      push(m[0], `${m[1]} who`, `Use "who" (or "that") for people like "${m[1]}", not "which" (Rule A).`);
    }
    const thingWho = new RegExp(`\\b(${DAY12_THING_ONLY_NOUNS})\\s+who\\b`, 'gi');
    for (const m of latestReply.matchAll(thingWho)) {
      push(m[0], `${m[1]} which`, `Use "which" (or "that") for things and places like "${m[1]}", not "who" (Rule A).`);
    }
    const whereVerb = new RegExp(`\\b(${DAY12_PLACE_NOUNS})\\s+where\\s+(${DAY12_PLACE_VERB})\\b`, 'gi');
    for (const m of latestReply.matchAll(whereVerb)) {
      push(
        m[0],
        `${m[1]} which ${m[2]}`,
        `Use "which" (or "that") directly before a verb ("${m[2]}"); use "where" before a subject + verb (Rule B).`,
      );
    }
    const whereThere = /\b(where\s+[a-z][a-z'’\s]{2,35}?)\s+there\b/gi;
    for (const m of latestReply.matchAll(whereThere)) {
      push(m[0], m[1]!.trim(), 'Never add "there" inside a "where"-clause — "where" already means "in/at that place" (Rule B).');
    }
    const doubleSubjWho =
      /\b(who)\s+(he|she)\s+(is|was|has|always|never|usually|often|really|truly|helps|listens|encourages|supports|gives|works|lives|makes|teaches|runs)\b/gi;
    for (const m of latestReply.matchAll(doubleSubjWho)) {
      push(m[0], `${m[1]} ${m[3]}`, `Do not repeat "${m[2]}" after "who" — "who" is already the subject (Rule A).`);
    }
  } else if (lessonId === 'day-13') {
    const didntUsedTo = /\b(didn['’]t|did\s+not)\s+used\s+to\b/gi;
    for (const m of latestReply.matchAll(didntUsedTo)) {
      push(m[0], `${m[1]} use to`, 'Drop the "-d" after didn’t / did not — write "didn’t use to" (Rule A).');
    }
    const didSubjUsedTo = /\b(did)\s+(I|you|we|they|he|she|it|[a-z]+)\s+used\s+to\b/gi;
    for (const m of latestReply.matchAll(didSubjUsedTo)) {
      push(m[0], `${m[1]} ${m[2]} use to`, 'Drop the "-d" in questions with Did — write "Did ... use to" (Rule A).');
    }
    const nowUseTo = /\b(now|today|these\s+days)(,?\s+)(I|you|we|they|he|she)\s+use\s+to\b/gi;
    for (const m of latestReply.matchAll(nowUseTo)) {
      push(m[0], `${m[1]}${m[2]}${m[3]} usually`, 'Never use "use to" for present habits — use "usually" + Present Simple (Rule B).');
    }
    const usedToPast = new RegExp(`\\bused\\s+to\\s+(${DAY13_PAST_AFTER_USED_TO})\\b`, 'gi');
    for (const m of latestReply.matchAll(usedToPast)) {
      const base = DAY13_PAST_TO_BASE[m[1]!.toLowerCase()] ?? m[1]!;
      push(m[0], `used to ${base}`, `After "used to", always use the base verb "${base}" (Rule A).`);
    }
  } else if (lessonId === 'day-14') {
    const mustntBe = /\b(mustn['’]t|must\s+not)\s+be\b/gi;
    for (const m of latestReply.matchAll(mustntBe)) {
      push(m[0], "can't be", 'For logical impossibility, use "can’t be" — never "mustn’t be" (Rule B).');
    }
    const modalTo = /\b(might|may|could|must|can['’]t|cannot)(\s+not)?\s+to\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(modalTo)) {
      push(
        m[0],
        `${m[1]}${m[2] ?? ''} ${m[3]}`.replace(/\s+/g, ' ').trim(),
        `Never put "to" after "${m[1]}" — follow it directly with the bare verb "${m[3]}" (Rule A).`,
      );
    }
    const modalBeing = /\b(might|may|could|must|can['’]t|cannot)(\s+not)?\s+being\b/gi;
    for (const m of latestReply.matchAll(modalBeing)) {
      push(
        m[0],
        `${m[1]}${m[2] ?? ''} be`.replace(/\s+/g, ' ').trim(),
        `Use the bare verb "be" after "${m[1]}", not "being" (Rule B).`,
      );
    }
    const modalS = new RegExp(
      `\\b(might|may|could|must|can['’]t|cannot)(\\s+not)?\\s+(${Object.keys(DAY14_S_TO_BASE).join('|')})\\b`,
      'gi',
    );
    for (const m of latestReply.matchAll(modalS)) {
      const base = DAY14_S_TO_BASE[m[3]!.toLowerCase()] ?? m[3]!;
      push(
        m[0],
        `${m[1]}${m[2] ?? ''} ${base}`.replace(/\s+/g, ' ').trim(),
        `After "${m[1]}", always use the bare base verb "${base}" without "-s" (Rule A).`,
      );
    }
  } else if (lessonId === 'day-15') {
    const badStateIng = new RegExp(
      `\\b(i['’]m|i\\s+am|you['’]re|you\\s+are|we['’]re|we\\s+are|they['’]re|they\\s+are|he['’]s|he\\s+is|she['’]s|she\\s+is)\\s+(${DAY15_BAD_STATE_ING})\\b`,
      'gi',
    );
    for (const m of latestReply.matchAll(badStateIng)) {
      const subjRaw = m[1]!.split(/['’\s]/)[0]!;
      const lowerSubj = subjRaw.toLowerCase();
      const base = DAY15_ING_TO_BASE[m[2]!.toLowerCase()] ?? m[2]!;
      const conj = lowerSubj === 'he' || lowerSubj === 'she' ? thirdPersonPresent(base) : base;
      push(m[0], `${subjRaw} ${conj}`, `"${base}" is a state verb — keep it in Present Simple ("${subjRaw} ${conj}"), never "-ing" (Rule B).`);
    }
    const missingBe = /\b(I|you|we|they|he|she)\s+(currently\s+)?(working|staying|covering|testing|learning|racing|adapting|visiting)\b/gi;
    for (const m of latestReply.matchAll(missingBe)) {
      const subj = m[1]!;
      const lower = subj.toLowerCase();
      const be = lower === 'i' ? 'am' : lower === 'he' || lower === 'she' ? 'is' : 'are';
      push(
        m[0],
        `${subj} ${be} ${m[2] ?? ''}${m[3]}`.replace(/\s+/g, ' ').trim(),
        `Include "${be}" before "-ing" in Present Continuous (Rule A).`,
      );
    }
  } else if (lessonId === 'day-16') {
    const missingJobArt = new RegExp(`\\b(I\\s+am|I['’]m|he\\s+is|he['’]s|she\\s+is|she['’]s)\\s+(${DAY16_JOBS})\\b`, 'gi');
    for (const m of latestReply.matchAll(missingJobArt)) {
      const job = m[2]!;
      const art = /^[aeiou]/i.test(job) ? 'an' : 'a';
      push(m[0], `${m[1]} ${art} ${job}`, `Use "${art}" before singular jobs like "${job}" (Rule A).`);
    }
    const wrongA = new RegExp(`\\ba\\s+(${DAY16_VOWEL_SOUND_NOUNS})\\b`, 'gi');
    for (const m of latestReply.matchAll(wrongA)) {
      push(m[0], `an ${m[1]}`, `Use "an" before a vowel sound like "${m[1]}" (Rule A).`);
    }
    const wrongAn = /\ban\s+(university|useful|unique|uniform|european)\b/gi;
    for (const m of latestReply.matchAll(wrongAn)) {
      push(m[0], `a ${m[1]}`, `"${m[1]}" starts with a consonant "y" sound, so use "a ${m[1]}" (Rule A).`);
    }
    const theBeforeMealOrCountry = new RegExp(`\\b(after|before|during|in)\\s+the\\s+(${DAY16_ZERO_COUNTRIES_MEALS})\\b`, 'gi');
    for (const m of latestReply.matchAll(theBeforeMealOrCountry)) {
      push(m[0], `${m[1]} ${m[2]}`, `Do not use "the" before meals or single countries like "${m[2]}" (Rule B).`);
    }
    const bareUS = /(?<!\bthe\s+)\bUnited\s+States\b/g;
    for (const m of latestReply.matchAll(bareUS)) {
      push(m[0], 'the United States', 'Use "the" with plural country names like "the United States" (Rule A).');
    }
  } else if (lessonId === 'day-17') {
    const baseKeys = Object.keys(DAY17_BASE_TO_V3).join('|');
    const beBase = new RegExp(`\\b(is|are|was|were)\\s+(${baseKeys})\\b`, 'gi');
    for (const m of latestReply.matchAll(beBase)) {
      const v3 = DAY17_BASE_TO_V3[m[2]!.toLowerCase()] ?? m[2]!;
      const isPast = /^w/i.test(m[1]!);
      push(m[0], `${m[1]} ${v3}`, `In Passive Voice, follow "${m[1]}" with the V3 past participle "${v3}", not "${m[2]}" (Rule ${isPast ? 'B' : 'A'}).`);
    }
    const pluralWrongBe =
      /\b(bicycles|bikes|mugs|bowls|cups|scraps|gears|wheels|frames|bridges|buildings|pieces|books)\s+(is|was)\s+([a-z]{3,})\b/gi;
    for (const m of latestReply.matchAll(pluralWrongBe)) {
      const fixedBe = m[2]!.toLowerCase() === 'is' ? 'are' : 'were';
      push(m[0], `${m[1]} ${fixedBe} ${m[3]}`, `"${m[1]}" is plural, so use "${fixedBe} ${m[3]}" (Rule ${fixedBe === 'were' ? 'B' : 'A'}).`);
    }
  } else if (lessonId === 'day-18') {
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
    for (const m of latestReply.matchAll(ifWould)) {
      const past = pastMap[m[2]!.toLowerCase()] ?? m[2]!;
      push(m[0], `if ${m[1]} ${past}`, `Never put "would" inside an if-clause — use Past Simple ("if ${m[1]} ${past}") (Rule A).`);
    }
    const ifIAmYou = /\bif\s+I\s+am\s+you\b/gi;
    for (const m of latestReply.matchAll(ifIAmYou)) {
      push(m[0], 'if I were you', 'For imaginary advice, always say "If I were you" (not "If I am you") (Rule B).');
    }
    const wouldTo = /\b(would|wouldn['’]t)\s+to\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(wouldTo)) {
      push(m[0], `${m[1]} ${m[2]}`, `Follow "${m[1]}" directly with the bare base verb "${m[2]}", never "to" (Rule A).`);
    }
  } else if (lessonId === 'day-19') {
    const althoughBut = /\b(although|even\s+though)\s+([^.!?\n]{3,80}?),\s*but\b/gi;
    for (const m of latestReply.matchAll(althoughBut)) {
      push(m[0], `${m[1]} ${m[2]},`, `Never combine "${m[1]}" and "but" in the same sentence — remove "but" (Rule A).`);
    }
    const becauseSo = /(?:^|[.!?\n]\s*)(because)\s+(?!of\b)([^.!?\n]{3,80}?),\s*so\b/gim;
    for (const m of latestReply.matchAll(becauseSo)) {
      push(`${m[1]} ${m[2]}, so`, `because ${m[2]},`, 'Never combine "because" and "so" in one sentence — keep only one connector (Rule B).');
    }
    const becauseOfClause =
      /\bbecause\s+of\s+(I|you|we|they|he|she|it)\s+(was|were|is|are|am|had|have|rained|flooded|failed|broke|felt|needed|wanted|couldn['’]t|didn['’]t)\b/gi;
    for (const m of latestReply.matchAll(becauseOfClause)) {
      push(m[0], `because ${m[1]} ${m[2]}`, 'Use "because" (without "of") before a full clause with subject + verb (Rule B).');
    }
    const commaHowever = /,\s*however(?:\s*,|\s+)(?=[a-z])/gi;
    for (const m of latestReply.matchAll(commaHowever)) {
      push(m[0].trim(), '. However,', 'Start a new sentence (or use a semicolon) before "However," — not a comma (Rule A).');
    }
  } else if (lessonId === 'day-20') {
    const invertedWhBe =
      /\b(could\s+you\s+(?:tell\s+me|let\s+me\s+know)|can\s+you\s+tell\s+me|do\s+you\s+know)\s+(where|when|what\s+time)\s+(is|are|was|were)\s+(the\s+[a-z0-9]+(?:\s+(?!and\b|or\b|but\b|if\b|whether\b|for\b|at\b|in\b|on\b|near\b|from\b|to\b|with\b)[a-z0-9]+)?|this\s+[a-z]+|it|they)\b/gi;
    for (const m of latestReply.matchAll(invertedWhBe)) {
      push(
        m[0],
        `${m[1]} ${m[2]} ${m[4]} ${m[3]}`,
        `In indirect questions, keep statement word order (subject BEFORE verb): "${m[2]} ${m[4]} ${m[3]}" (Rule A).`,
      );
    }
    const strayDoAux =
      /\b(could\s+you\s+(?:tell\s+me|let\s+me\s+know)|can\s+you\s+tell\s+me|do\s+you\s+know)\s+(what\s+time|where|when|which\s+[a-z]+|if|whether)\s+(do|does|did)\s+(the\s+[a-z]+(?:\s+[a-z]+)?|it|they|you|we|he|she)\s+([a-z]{2,})\b/gi;
    for (const m of latestReply.matchAll(strayDoAux)) {
      const aux = m[3]!.toLowerCase();
      const base = m[5]!.toLowerCase();
      const verb = aux === 'does' ? thirdPersonPresent(base) : aux === 'did' ? (DAY20_BASE_TO_PAST[base] ?? `${base}ed`) : base;
      const isYesNo = /^(?:if|whether)$/i.test(m[2]!);
      push(
        m[0],
        `${m[1]} ${m[2]} ${m[4]} ${verb}`,
        `Drop "${m[3]}" inside an indirect question and use normal statement order ("${m[4]} ${verb}") (Rule ${isYesNo ? 'B' : 'A'}).`,
      );
    }
    const missingIf =
      /\b(do\s+you\s+know|could\s+you\s+(?:tell\s+me|let\s+me\s+know))\s+(is|are)\s+(this\s+[a-z]+|the\s+[a-z]+|quiet\s+seats|free\s+[a-z]+|audio\s+assistance|assistance|lockers|it|they)\b/gi;
    for (const m of latestReply.matchAll(missingIf)) {
      push(
        m[0],
        `${m[1]} if ${m[3]} ${m[2]}`,
        `For Yes/No indirect questions, add "if" or "whether" and put the subject before "${m[2]}" (Rule B).`,
      );
    }
  } else if (lessonId === 'day-21') {
    const wrongIsntIt = /\b(you|we|they)\s+(love|like|enjoy|prefer|visit|want)\b([^,!?\n]{0,45}),\s*isn['’]t\s+it\b/gi;
    for (const m of latestReply.matchAll(wrongIsntIt)) {
      const subj = m[1]!.toLowerCase();
      push(
        m[0],
        `${m[1]} ${m[2]}${m[3]}, don't ${subj}`,
        `Match the main verb "${m[2]}" with "don't ${subj}?" instead of "isn't it?" (Rule A).`,
      );
    }
    const amntI = /\bamn['’]t\s+I\b/gi;
    for (const m of latestReply.matchAll(amntI)) {
      push(m[0], "aren't I", 'For "I’m …", always use the special question tag "aren’t I?" (Rule A).');
    }
    const neitherNeg =
      /\bneither\s+(don['’]t|doesn['’]t|didn['’]t|haven['’]t|hasn['’]t|aren['’]t|isn['’]t|can['’]t|won['’]t|wouldn['’]t)\s+(I|we|he|she|they)\b/gi;
    for (const m of latestReply.matchAll(neitherNeg)) {
      const pos = DAY21_NEG_TO_POS_AUX[m[1]!.toLowerCase().replace(/\u2019/g, "'")] ?? 'do';
      push(m[0], `Neither ${pos} ${m[2]}`, `"Neither" is already negative — follow it with a positive auxiliary: "Neither ${pos} ${m[2]}" (Rule B).`);
    }
    const neitherAuxNot = /\bneither\s+(am|is|are|do|does|did|have|has|can|will|would)\s+not\s+(I|we|he|she|they)\b/gi;
    for (const m of latestReply.matchAll(neitherAuxNot)) {
      push(m[0], `Neither ${m[1]} ${m[2]}`, `Never add "not" after "Neither" — say "Neither ${m[1]} ${m[2]}" (Rule B).`);
    }
  } else if (isW46LessonId(lessonId)) {
    detectW46LocalMistakes(lessonId, latestReply, push);
  } else if (isW710LessonId(lessonId)) {
    detectW710LocalMistakes(lessonId, latestReply, push);
  }

  // Merge high-signal grammar & known misspelling checks from LocalDeterministicCoach
  // Skip capitalization/capslock (conversational chat!) and low-confidence fuzzy dictionary guesses
  const report = coach.analyze(latestReply);
  for (const issue of report.issues) {
    if (
      issue.category === 'empty' ||
      issue.category === 'expansion' ||
      issue.category === 'capitalization' ||
      issue.category === 'capslock'
    ) {
      continue;
    }
    if (issue.category === 'spelling' && !issue.fossilId && issue.message.startsWith('Possible spelling error')) continue;
    if (issue.original.trim() && issue.suggestion.trim()) {
      push(issue.original, issue.suggestion, issue.message);
    }
  }

  return filterMeaningfulCorrections(out);
}

export const LESSON_INTERVIEW_SYSTEM_INSTRUCTION = `You are FluentForge's warm, focused American English speaking & writing coach for CEFR A2->B1 learners.
You conduct a disciplined, goal-driven short interview on ONE single lesson topic.

CRITICAL RULES:
1. Stay strictly on the provided single lesson topic. Never drift to unrelated subjects.
2. Naturally weave in one of the learner's saved enjoyment topics (learnerInterests) when asking a follow-up question so the conversation feels personal and engaging.
3. Keep coachReply crisp, friendly, and spoken-natural (2-3 short A2/B1 sentences, max 55 words) because it is spoken aloud to the learner.
4. Provide 0-2 gentle, accurate items in "corrections" for REAL spoken-English grammar, verb tense, word-order, or word-choice mistakes in latestLearnerReply. NEVER correct capitalization, lowercase/uppercase letters (such as "nothing" -> "Nothing" or "i" -> "I"), or missing punctuation/periods. If there are no real grammar or word-choice mistakes, return "corrections": [].
5. Provide "suggestion": ONE short natural alternative sentence or upgrade the learner can reuse (max 18 words), or null if not needed.
6. STRICT COMPLETION CONTROL:
   - Check the field "mustCompleteNow" in the user prompt.
   - If "mustCompleteNow" is false:
     * Set "completed": false and "closingNote": null.
     * End coachReply with EXACTLY ONE clear follow-up question on the topic that helps the learner hit any remaining item in "missingGoals".
     * NEVER say goodbye or end the interview while "mustCompleteNow" is false.
   - If "mustCompleteNow" is true:
     * Set "completed": true.
     * Do NOT ask another question.
     * Praise 1-2 specific things the learner shared, give any final corrections/suggestion, and end coachReply warmly using the exact closing sign-off phrase provided in "closingSignOff".
     * Provide "closingNote": one encouraging summary sentence of what they accomplished today.

Return strictly valid JSON ONLY matching this exact schema:
{
  "coachReply": "string (max 380 chars)",
  "corrections": [{"original": "string", "natural": "string", "reason": "string"}],
  "suggestion": "string or null",
  "completed": true or false,
  "closingNote": "string or null"
}`;

const RawCorrectionItemSchema = z.object({
  original: z.string().optional().default(''),
  natural: z.string().optional().default(''),
  reason: z.string().optional().default(''),
});

export const LessonInterviewJsonSchema = z.object({
  coachReply: z.string().trim().min(1).transform((s) => s.slice(0, 600)),
  corrections: z.preprocess(
    (v) => (Array.isArray(v) ? v : []),
    z.array(RawCorrectionItemSchema).transform((arr) =>
      arr
        .filter((c) => c.original.trim().length > 0 && c.natural.trim().length > 0 && c.reason.trim().length > 0)
        .slice(0, 4),
    ),
  ),
  suggestion: z
    .string()
    .nullable()
    .optional()
    .transform((s) => (s && s.trim() ? s.trim().slice(0, 240) : null)),
  completed: z.boolean().optional(),
  closingNote: z
    .string()
    .nullable()
    .optional()
    .transform((s) => (s && s.trim() ? s.trim().slice(0, 300) : null)),
});

export function buildInterviewUserPrompt(params: {
  lessonId: LessonId;
  learnerName: string;
  learnerInterests: readonly string[];
  history: readonly LessonInterviewTurn[];
  latestReply: string;
  progress: EvaluatedProgress;
  localCorrections: readonly LessonInterviewCorrection[];
}): string {
  const cfg = INTERVIEW_CONFIGS[params.lessonId];
  return JSON.stringify({
    lessonDay: cfg.day,
    singleTopic: cfg.topicTitle,
    coachGoal: cfg.goalDescription,
    learnerName: params.learnerName || 'Learner',
    learnerInterests: params.learnerInterests,
    satisfactionMetrics: params.progress.metrics,
    missingGoals: params.progress.missingGoals,
    isShortReply: params.progress.isShortReply,
    mustCompleteNow: params.progress.shouldComplete,
    closingSignOff: cfg.closingSignOff,
    localPrecheckCorrections: params.localCorrections,
    conversationHistory: params.history.slice(-10),
    latestLearnerReply: params.latestReply,
  });
}

/**
 * High-quality deterministic offline fallback so Section 5 remains a complete,
 * goal-driven 3–5 turn interview even without internet or when free-tier quota is busy.
 */
export function buildOfflineInterviewResponse(params: {
  lessonId: LessonId;
  learnerInterests: readonly string[];
  progress: EvaluatedProgress;
  localCorrections: readonly LessonInterviewCorrection[];
  offlineReason: EvaluationResult['offlineReason'];
}): LessonInterviewResponse {
  if (isW46LessonId(params.lessonId)) {
    return buildW46OfflineInterviewResponse({
      lessonId: params.lessonId,
      learnerInterests: params.learnerInterests,
      progress: params.progress,
      localCorrections: params.localCorrections,
      offlineReason: params.offlineReason,
    });
  }
  if (isW710LessonId(params.lessonId)) {
    return buildW710OfflineInterviewResponse({
      lessonId: params.lessonId,
      learnerInterests: params.learnerInterests,
      progress: params.progress,
      localCorrections: params.localCorrections,
      offlineReason: params.offlineReason,
    });
  }
  const cfg = INTERVIEW_CONFIGS[params.lessonId];
  const { metrics, shouldComplete, isShortReply } = params.progress;
  const interest = params.learnerInterests[0] ?? null;
  const hasCorrection = params.localCorrections.length > 0;

  if (shouldComplete) {
    const summaryParts: string[] = [];
    if (metrics.grammarUsed.length > 0) {
      summaryParts.push(
        params.lessonId === 'day-1'
          ? `used ${metrics.grammarUsed.length} frequency word${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 4).join(', ')})`
          : params.lessonId === 'day-2'
            ? `used ${metrics.grammarUsed.length} Past Simple verb${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 4).join(', ')})`
            : params.lessonId === 'day-3'
              ? `used ${metrics.grammarUsed.length} future form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
              : params.lessonId === 'day-4'
                ? `used ${metrics.grammarUsed.length} comparison${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 4).join(', ')})`
                : params.lessonId === 'day-5'
                  ? `used ${metrics.grammarUsed.length} Present Perfect form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                  : params.lessonId === 'day-6'
                    ? `used ${metrics.grammarUsed.length} modal expression${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                    : params.lessonId === 'day-7'
                      ? `used ${metrics.grammarUsed.length} verb pattern${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                      : params.lessonId === 'day-8'
                        ? `used ${metrics.grammarUsed.length} Past Continuous form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                        : params.lessonId === 'day-9'
                          ? `used ${metrics.grammarUsed.length} First Conditional result${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                          : params.lessonId === 'day-10'
                            ? `used ${metrics.grammarUsed.length} Present Perfect form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                            : params.lessonId === 'day-11'
                              ? `used ${metrics.grammarUsed.length} quantifier phrase${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                              : params.lessonId === 'day-12'
                                ? `used ${metrics.grammarUsed.length} relative clause${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                : params.lessonId === 'day-13'
                                  ? `used ${metrics.grammarUsed.length} past-habit form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                  : params.lessonId === 'day-14'
                                    ? `used ${metrics.grammarUsed.length} possibility/deduction modal${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                    : params.lessonId === 'day-15'
                                      ? `used ${metrics.grammarUsed.length} present-tense / state form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                      : params.lessonId === 'day-16'
                                        ? `used ${metrics.grammarUsed.length} article structure${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                        : params.lessonId === 'day-17'
                                          ? `used ${metrics.grammarUsed.length} passive voice form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                          : params.lessonId === 'day-18'
                                            ? `used ${metrics.grammarUsed.length} Second Conditional form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`
                                            : params.lessonId === 'day-19'
                                              ? `used ${metrics.grammarUsed.length} connector${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 4).join(', ')})`
                                              : params.lessonId === 'day-20'
                                                ? `used ${metrics.grammarUsed.length} polite indirect question${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 2).join(', ')})`
                                                : `used ${metrics.grammarUsed.length} tag/agreement form${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 4).join(', ')})`,
      );
    }
    if (metrics.vocabUsed.length > 0) {
      summaryParts.push(`practiced today’s vocabulary (${metrics.vocabUsed.slice(0, 3).join(', ')})`);
    }
    const praise = summaryParts.length > 0 ? `You ${summaryParts.join(' and ')}.` : 'You answered every question clearly in your own words.';
    const fixNote = hasCorrection ? ' Check the quick grammar note below so next time feels even smoother.' : '';
    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `Thanks for sharing! ${praise}${fixNote} ${cfg.closingSignOff}`,
      corrections: [...params.localCorrections],
      suggestion:
        params.lessonId === 'day-1'
          ? '"I usually feel most energetic after a short walk."'
          : params.lessonId === 'day-2'
            ? '"We didn’t arrive on schedule, but we made great memories."'
            : params.lessonId === 'day-3'
              ? '"Next Saturday, I’m meeting a friend and starting my new goal."'
              : params.lessonId === 'day-4'
                ? '"My neighborhood is quieter and more affordable, and the local park has the best atmosphere."'
                : params.lessonId === 'day-5'
                  ? '"I have tried a new recipe from abroad, and I felt really proud after."'
                  : params.lessonId === 'day-6'
                    ? '"You should stretch every hour for focus, and you don’t have to buy expensive equipment to stay active."'
                    : params.lessonId === 'day-7'
                      ? '"I enjoy working on a creative hobby, and I would like to learn how to make handmade gifts."'
                      : params.lessonId === 'day-8'
                        ? '"While I was walking home during the storm, a kind neighbor offered me shelter and I felt so grateful."'
                        : params.lessonId === 'day-9'
                          ? '"If the forecast stays clear on Saturday, we’ll hike the trail early and use our backup plan if it rains."'
                          : params.lessonId === 'day-10'
                            ? '"I have lived here for four years, and I have already settled in, though I haven’t visited every landmark yet."'
                            : params.lessonId === 'day-11'
                              ? '"I buy a few fresh vegetables and a little oil, avoid too many snacks, and always cook enough food for leftovers."'
                              : params.lessonId === 'day-12'
                                ? '"I have a generous mentor who encourages me, and we meet at a sunny park where everyone feels they belong."'
                                : params.lessonId === 'day-13'
                                  ? '"During my childhood, we didn’t use to stream songs, so I used to listen to the radio—now I usually use digital playlists."'
                                  : params.lessonId === 'day-14'
                                    ? '"The gate is locked, so the boat can’t be boarding yet—there must be a fog delay and we might leave in ten minutes."'
                                    : params.lessonId === 'day-15'
                                      ? '"Normally I manage regular tasks, but currently I’m working on a temporary project, and I prefer quiet mornings."'
                                      : params.lessonId === 'day-16'
                                        ? '"I visited an independent café near a park—the café has great quality, and good design makes sunlight feel magical."'
                                        : params.lessonId === 'day-17'
                                          ? '"Every ceramic cup is shaped from local clay, and our neighborhood hall was built in 1912 by local craftspeople."'
                                          : params.lessonId === 'day-18'
                                            ? '"If I had an extra day of freedom, I would explore a remote island, and if I were you, I wouldn’t hesitate to rest."'
                                            : params.lessonId === 'day-19'
                                              ? '"Even though the unexpected rain caused an obstacle, we switched plans because we stayed determined, so the outcome was worthwhile."'
                                              : params.lessonId === 'day-20'
                                                ? '"Excuse me, could you tell me where the north entrance is and do you know if audio assistance is available?"'
                                                : '"So do I! Peaceful neighborhood parks make a charming first impression, don’t they? And neither do I—I never enjoy loud malls!"',
      metrics,
      completed: true,
      closingNote: metrics.goalSatisfied
        ? `Goal complete! ${praise}`
        : `Session complete (${metrics.turnsCompleted}/${metrics.maxTurns} turns). ${praise}`,
    };
  }

  if (isShortReply) {
    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply:
        params.lessonId === 'day-1'
          ? 'Good start! Try answering in a full sentence with a word like "usually" or "sometimes" — what does your typical morning or evening look like?'
          : params.lessonId === 'day-2'
            ? 'Good start! Try sharing a full sentence in the past tense — what happened first when your plans changed?'
            : params.lessonId === 'day-3'
              ? 'Good start! Try sharing a full sentence using "I’m going to…" — what is one plan or goal you have for next month?'
              : params.lessonId === 'day-4'
                ? 'Good start! Try comparing two places in a full sentence using "-er than" or "more … than" — which one is quieter or more convenient?'
                : params.lessonId === 'day-5'
                  ? 'Good start! Try answering in a full sentence with "I have tried…" or "I have never…" — what is one memorable experience you have had?'
                  : params.lessonId === 'day-6'
                    ? 'Good start! Try answering in a full sentence with "You should…" or "You have to…" — what advice or rule helps you stay healthy and focused?'
                    : params.lessonId === 'day-7'
                      ? 'Good start! Try answering in a full sentence with "I enjoy + -ing" or "I would like to…" — what creative hobby do you enjoy doing?'
                      : params.lessonId === 'day-8'
                        ? 'Good start! Try answering in a full sentence with "I was + verb-ing" — what were you doing when a sudden surprise happened?'
                        : params.lessonId === 'day-9'
                          ? 'Good start! Try answering in a full sentence with "If + Present Simple, I’ll…" — what will you do this weekend if the weather is nice?'
                          : params.lessonId === 'day-10'
                            ? 'Good start! Try answering in a full sentence with "I have lived / worked ... for / since ..." — how long have you been in your city or job?'
                            : params.lessonId === 'day-11'
                              ? 'Good start! Try answering in a full sentence using "a few", "a little", "some", or "too much / enough" — what groceries do you usually buy?'
                              : params.lessonId === 'day-12'
                                ? 'Good start! Try answering in a full sentence with "who", "which", or "where" — who is a person who really supports you?'
                                : params.lessonId === 'day-13'
                                  ? 'Good start! Try answering in a full sentence with "I used to…" or "We didn’t use to…" — what did you use to do during your childhood?'
                                  : params.lessonId === 'day-14'
                                    ? 'Good start! Try answering in a full sentence with "might / could" or "must be / can’t be" — what do you think is happening when a café is dark and locked?'
                                    : params.lessonId === 'day-15'
                                      ? 'Good start! Try answering in a full sentence contrasting your normal routine with what you’re working on this week — plus a state verb like "prefer" or "believe"!'
                                      : params.lessonId === 'day-16'
                                        ? 'Good start! Try describing a café or library in a full sentence using "a / an", "the", and a general zero-article word like "design" or "coffee"!'
                                        : params.lessonId === 'day-17'
                                          ? 'Good start! Try answering in a full sentence with Passive Voice ("is made / are recycled" or "was built / were invented")!'
                                          : params.lessonId === 'day-18'
                                            ? 'Good start! Try answering in a full Second Conditional sentence ("If I had… I would…" or "If I were you…")!'
                                            : params.lessonId === 'day-19'
                                              ? 'Good start! Try answering in a full sentence with a connector ("Although / Even though…", "because / because of…", or "…, so…")!'
                                              : params.lessonId === 'day-20'
                                                ? 'Good start! Try asking a polite indirect question ("Could you tell me where … is?" or "Do you know if … is available?")!'
                                                : 'Good start! Try answering with a short agreement ("So do I!" / "Neither do I!") and a friendly question tag ("isn’t it?" / "don’t you?")!',
      corrections: [...params.localCorrections],
      suggestion:
        params.lessonId === 'day-1'
          ? 'Try: "I usually wake up around seven, and I never skip breakfast."'
          : params.lessonId === 'day-2'
            ? 'Try: "Last year, I planned a weekend trip, but the weather changed everything."'
            : params.lessonId === 'day-3'
              ? 'Try: "Next month, I’m going to sign up for a class and save money."'
              : params.lessonId === 'day-4'
                ? 'Try: "My neighborhood is quieter and more affordable than downtown."'
                : params.lessonId === 'day-5'
                  ? 'Try: "I have tried a new dish from abroad, and it was an unforgettable experience."'
                  : params.lessonId === 'day-6'
                    ? 'Try: "You should stretch every hour, and you shouldn’t stare at a screen without breaks."'
                    : params.lessonId === 'day-7'
                      ? 'Try: "I enjoy doing a relaxing hobby on weekends, and I hope to learn a new skill."'
                      : params.lessonId === 'day-8'
                        ? 'Try: "I was walking home from work when a big storm suddenly started."'
                        : params.lessonId === 'day-9'
                          ? 'Try: "If the forecast looks sunny, I’ll pack my backpack and hike a new trail."'
                          : params.lessonId === 'day-10'
                            ? 'Try: "I have lived in my city for three years, and I have already found a cozy café nearby."'
                            : params.lessonId === 'day-11'
                              ? 'Try: "I usually buy a few fresh vegetables, some eggs, and a little cooking oil so I don’t waste food."'
                              : params.lessonId === 'day-12'
                                ? 'Try: "My older sister is a reliable mentor who always encourages me and gives meaningful advice."'
                                : params.lessonId === 'day-13'
                                  ? 'Try: "During my childhood, I used to borrow books from the library, and now I usually read digital ones."'
                                  : params.lessonId === 'day-14'
                                    ? 'Try: "The lights are off and the door is locked, so it can’t be open yet—they might be on a short break."'
                                    : params.lessonId === 'day-15'
                                      ? 'Try: "Currently I’m working on a temporary project toward a deadline, and I prefer quiet mornings."'
                                      : params.lessonId === 'day-16'
                                        ? 'Try: "Last week I visited an independent café—the café had warm sunlight and wonderful coffee culture."'
                                        : params.lessonId === 'day-17'
                                          ? 'Try: "Traditional cups are shaped from clay and baked in a kiln, and our old bridge was built in 1924."'
                                          : params.lessonId === 'day-18'
                                            ? 'Try: "If I had an extra day of freedom, I would explore a remote mountain trail and rest."'
                                            : params.lessonId === 'day-19'
                                              ? 'Try: "Even though it rained heavily, we stayed determined and switched to an indoor solution."'
                                              : params.lessonId === 'day-20'
                                                ? 'Try: "Excuse me, could you tell me which platform the express leaves from and whether quiet seats are available?"'
                                                : 'Try: "So do I! Peaceful gardens make a charming impression, don’t they?"',
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  const ack = hasCorrection ? 'Nice answer — check the quick tip below.' : 'Clear and natural answer!';

  if (params.lessonId === 'day-1') {
    let nextQuestion: string;
    let suggestion: string;

    if (!metrics.vocabMet && !metrics.vocabUsed.includes('sleepy') && !metrics.vocabUsed.includes('take a nap')) {
      nextQuestion = 'Do you ever feel sleepy in the afternoon or take a nap, and what gives you energy again?';
      suggestion = 'Try: "I sometimes feel sleepy after lunch, so I take a short nap for energy."';
    } else if (metrics.turnsCompleted === 1) {
      nextQuestion = interest
        ? `How often do you stay up late for ${interest}, or are you usually in bed early?`
        : 'How often do you stay up late on weeknights, and what do you usually do before bed?';
      suggestion = 'Try: "I rarely stay up late on weeknights, and I’m usually in bed by eleven."';
    } else if (!metrics.grammarMet) {
      nextQuestion = 'Tell me one thing you always do in the morning and one thing you never do at night.';
      suggestion = 'Try: "I always drink water right away, and I never drink coffee after dinner."';
    } else {
      nextQuestion = interest
        ? `When during the day do you have the most energy for ${interest}?`
        : 'When during the day do you feel the most energy, and how do you usually spend that time?';
      suggestion = 'Try: "I’m always full of energy in the evening, so I often relax with a good show."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-2') {
    // Day 2 deterministic follow-up guided by missing Past Simple metrics
    let nextQuestion: string;
    let suggestion: string;
    if (metrics.turnsCompleted === 1) {
      nextQuestion = 'What went wrong or changed your plan — did a flight or event cancel, or did you miss a bus?';
      suggestion = 'Try: "The airline canceled our flight, so I felt disappointed at the gate."';
    } else if (!metrics.grammarExtraMet) {
      nextQuestion = 'What did NOT go on schedule that day? Try a sentence with "didn’t" + a base verb.';
      suggestion = 'Try: "We didn’t arrive on schedule, so we decided to rent a car."';
    } else if (!metrics.vocabMet) {
      nextQuestion = interest
        ? `Did you meet any friendly passengers or share a fun moment around ${interest}? How did you make memories?`
        : 'How did you feel when the plan changed — were you disappointed at first, and did you still make good memories?';
      suggestion = 'Try: "I felt disappointed at first, but I met friendly people and made great memories."';
    } else {
      nextQuestion = 'How did the day turn out in the end, and would you take a trip like that again?';
      suggestion = 'Try: "In the end, it turned into the best road trip of the year."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-3') {
    // Day 3 deterministic follow-up guided by missing Future Plans & Arrangements metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Do you already have a fixed time on your calendar for ${interest} or with someone else? Try am / is / are + -ing.`
        : 'Do you already have a fixed time on your calendar with someone this week or next weekend? Try am / is / are + -ing.';
      suggestion = 'Try: "On Saturday evening, I’m meeting my friend and inviting two coworkers over."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Are you going to save money, sign up for something new, or organize things in your home or neighborhood?';
      suggestion = 'Try: "I’m going to save money and sign up for a new class in my neighborhood."';
    } else {
      nextQuestion = 'What are you looking forward to most once your plan starts?';
      suggestion = 'Try: "I’m really looking forward to reaching my goal next month."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-4') {
    // Day 4 deterministic follow-up guided by missing Comparatives & Superlatives metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Out of all the places you know for ${interest}, which one has the best atmosphere or the most peaceful scenery? Try a superlative with "the".`
        : 'Out of all the places you know, which spot has the best atmosphere or the most peaceful scenery? Try a superlative with "the".';
      suggestion = 'Try: "The small park by the river is the most peaceful spot and has the best scenery."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'How do the commute, prices, and local atmosphere compare — is one area more affordable or more crowded?';
      suggestion = 'Try: "Downtown is more crowded, but my local neighborhood is more affordable and my commute is shorter."';
    } else {
      nextQuestion = 'Overall, which place feels better for your daily life right now, and what makes it livelier or easier?';
      suggestion = 'Try: "My neighborhood feels much better right now because it is quieter and more convenient."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-5') {
    // Day 5 deterministic follow-up guided by missing Present Perfect & ever/never metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Is there something connected to ${interest} that you have never tried yet, or a place abroad you have never visited? Try "I have never…".`
        : 'Is there something exciting—like performing on a stage or traveling abroad—that you have never tried yet? Try "I have never…".';
      suggestion = 'Try: "I have never performed on a stage, and I have never traveled abroad."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Have you ever cooked a new dish from a recipe or done something brave that made you feel proud afterward?';
      suggestion = 'Try: "I have cooked a spicy dish from a new recipe, and I felt really proud."';
    } else {
      nextQuestion = 'Tell me one quick detail about an unforgettable experience you have had—when did it happen, and how did you feel?';
      suggestion = 'Try: "I have taken on a big challenge before—last year I tried it, and it was unforgettable."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-6') {
    // Day 6 deterministic follow-up guided by missing Advice & Obligation modals metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      const hasAdviceAlready = metrics.grammarUsed.some((g) => /\bshould/i.test(g));
      if (hasAdviceAlready) {
        nextQuestion = interest
          ? `Now tell me one real rule (using "have to" or "mustn’t") and one optional thing (using "don’t have to") when someone starts ${interest} or a new hobby.`
          : 'Now tell me one real safety rule (using "have to" or "mustn’t") and one optional thing (using "don’t have to") when starting a sport or riding a bike.';
        suggestion = 'Try: "You have to wear a helmet for safety, and you don’t have to buy expensive equipment at first."';
      } else {
        nextQuestion = interest
          ? `Now give one piece of friendly advice with "should" or "shouldn’t" for someone trying ${interest} or working at a desk.`
          : 'Now give one piece of friendly advice with "should" or "shouldn’t" for someone who wants better focus and health.';
        suggestion = 'Try: "You should stretch every hour, and you shouldn’t sit too close to your screen."';
      }
    } else if (!metrics.vocabMet) {
      nextQuestion = 'What advice helps people stay active and keep clear focus—do you think they have to buy a club membership or warm up first?';
      suggestion = 'Try: "You should warm up before exercise, and you don’t have to buy an expensive membership to stay active."';
    } else {
      nextQuestion = 'What is one rule you think everyone must follow for safety in busy places, and one thing people mustn’t do?';
      suggestion = 'Try: "Everyone must look carefully in traffic, and you mustn’t wear headphones near cars."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-7') {
    // Day 7 deterministic follow-up guided by missing Verb Patterns (-ing vs. to) metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Tell me one thing you avoid doing or enjoy doing with ${interest}, and one new skill you hope to learn or plan to try this year.`
        : 'Tell me one thing you enjoy doing or avoid doing in your free time, and one creative skill you hope to learn or decide to try this year.';
      suggestion = 'Try: "I enjoy working on a creative hobby, and I hope to learn how to make handmade gifts."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Would you like to join a local community garden or make something wooden and handmade with simple tools?';
      suggestion = 'Try: "I would like to join a community garden because planting herbs feels really relaxing."';
    } else {
      nextQuestion = 'When you start learning a new skill, do you mind practicing slowly at first, and what project do you plan to finish next?';
      suggestion = 'Try: "I don’t mind practicing slowly, and I plan to build a small wooden shelf next."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-8') {
    // Day 8 deterministic follow-up guided by missing Past Continuous & when/while metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Connect the background action and the surprise using "when" or "while" — were you enjoying ${interest} or walking outside when it happened?`
        : 'Connect what you were doing and the sudden moment using "when" or "while" — what were you doing when the power went out or the storm hit?';
      suggestion = 'Try: "While I was cooking dinner, the power suddenly went out, so I lit a candle."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Did a neighbor or a kind stranger help you find shelter, an umbrella, or a flashlight—and did you feel grateful afterward?';
      suggestion = 'Try: "A kind neighbor lent me a flashlight during the storm, and I felt really grateful."';
    } else {
      nextQuestion = 'While you were waiting for things to get back to normal, what were people around you doing?';
      suggestion = 'Try: "While we were waiting under the shelter, everyone was laughing and talking like old friends."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-9') {
    // Day 9 deterministic follow-up guided by missing First Conditional (If + Present Simple, will/won't) metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Add an "if"-clause in Present Simple: if the weather changes during your ${interest} plans, what will you do instead?`
        : 'Add an "if"-clause in Present Simple: if the forecast predicts rain this weekend, what will you do instead?';
      suggestion = 'Try: "If it rains on Saturday, we’ll switch to our indoor backup plan."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'When you organize an outing or hike a trail, what do you remind friends to pack in their backpack—like sunscreen or a tent?';
      suggestion = 'Try: "If we hike a long trail, I’ll remind everyone to pack sunscreen and water in their backpack."';
    } else {
      nextQuestion = 'What will happen if everyone arrives early during cool daylight, and what won’t you forget to bring?';
      suggestion = 'Try: "If volunteers arrive early, we’ll set up every tent before noon and we won’t feel rushed."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-10') {
    // Day 10 deterministic follow-up guided by missing Present Perfect (for/since + just/already/yet) metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Tell me one thing connected to ${interest} that you have already done this week—and one thing you haven’t done yet!`
        : 'Tell me one task you have just or already finished this week—and one thing you haven’t done yet!';
      suggestion = 'Try: "I have already cleaned my desk this week, and I haven’t repaired my old chair yet."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Have you settled in with familiar routines or friendly colleagues recently, or improved something cozy at home?';
      suggestion = 'Try: "I have recently improved my cozy workspace, and my colleagues have helped me settle in."';
    } else {
      nextQuestion = 'What is one milestone you have worked hard on lately, and how do you plan to celebrate once you finish it?';
      suggestion = 'Try: "We have worked hard since January, so we are going to celebrate with friends next weekend."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-11') {
    // Day 11 deterministic follow-up guided by missing Countable/Uncountable & too/enough metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `When you prepare snacks or meals around ${interest}, do you ever buy too many items or add too much salt—and do you usually have enough time to cook?`
        : 'When you prepare dinner on busy nights, do you ever make too much food or buy too many snacks—and do you usually have enough time to cook?';
      suggestion = 'Try: "I try not to buy too many snacks, and I make sure I have enough time for a balanced dinner."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'How do you keep your grocery budget balanced and avoid food waste—do you use glass containers for extra portions?';
      suggestion = 'Try: "I keep a few clean containers for extra portions so I stay on budget and stop waste."';
    } else {
      nextQuestion = 'What simple ingredients give your favorite meal great flavor without needing too much butter or sugar?';
      suggestion = 'Try: "A little cooking oil, some fresh vegetables, and a few lemons give my soup rich flavor."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-12') {
    // Day 12 deterministic follow-up guided by missing Defining Relative Clauses (who / which / that / where) metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Tell me about a favorite spot in your city connected to ${interest}—a café, park, or studio where you gather regularly or feel you belong!`
        : 'Now tell me about a favorite spot in your city—a park, café, or room where you gather regularly or feel you belong!';
      suggestion = 'Try: "There is a quiet river park where my friends gather regularly on Sunday afternoons."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'What makes a friend or mentor truly reliable and generous—is there meaningful advice that you still trust today?';
      suggestion = 'Try: "A reliable mentor is someone who gives meaningful support and encourages you during hard weeks."';
    } else {
      nextQuestion = 'Is there a small object, book, or favorite corner which has special memories for you and your friends?';
      suggestion = 'Try: "There is a bright corner studio which has tall windows and brings our whole group together."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-13') {
    // Day 13 deterministic follow-up guided by missing Past Habits (used to / didn't use to vs. usually) metrics
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `What didn’t your family use to have when you enjoyed ${interest} years ago—and what do you usually do instead today?`
        : 'What didn’t your family use to have during your childhood—and what do you usually do instead today?';
      suggestion = 'Try: "We didn’t use to have fast internet, so I used to borrow books—now I usually read digital articles."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Did you use to keep a paper diary, collect anything special, or keep a handwritten family tradition alive?';
      suggestion = 'Try: "I used to collect old radio albums and send handwritten letters, which taught me to be patient."';
    } else {
      nextQuestion = 'Do you think the younger generation is missing any simple tradition from how things used to be?';
      suggestion = 'Try: "I used to spend hours at the library, and I hope every generation keeps that peaceful tradition."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-14') {
    // Day 14 deterministic follow-up guided by missing Modals of Possibility & Deduction (might / may / could vs. must be / can't be)
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Think about a moment connected to ${interest} when a clue made you 95% sure—what did you realize must be true or can’t be true?`
        : 'Now look at the clues: if a train station is suddenly crowded and silent, what must be happening—and what can’t be true?';
      suggestion = 'Try: "There must be a sudden weather delay, so our train can’t be at the platform yet."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'When a schedule feels uncertain and you notice an unexpected delay, how do you guess what happened and confirm the new time?';
      suggestion = 'Try: "When I notice a delay, I check for a clue, guess we may not arrive early, and confirm updates online."';
    } else {
      nextQuestion = 'If a friend forgets a warm coat in an empty room, where might they be right now—and could they return soon?';
      suggestion = 'Try: "They must be nearby in the building—they might be downstairs and could probably return in five minutes."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-15') {
    // Day 15 deterministic follow-up guided by Present Simple vs. Present Continuous & State Verbs
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `What do you prefer or believe about ${interest}, and what temporary thing are you currently learning or working on this month?`
        : 'How do you feel about temporary changes at work or home—do you prefer a steady permanent routine, and what are you currently adapting to?';
      suggestion = 'Try: "I prefer a calm permanent routine, but currently I’m working on an exciting project and I believe it helps me adapt."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'When a big project deadline approaches, how do you manage your time and help your team adapt smoothly?';
      suggestion = 'Try: "When a tight deadline arrives, I manage my tasks early and understand why clear communication matters."';
    } else {
      nextQuestion = 'Right now, what is one skill or habit you are building this month that you want to keep permanently?';
      suggestion = 'Try: "Currently I’m practicing English every day because I believe steady habits build permanent confidence."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-16') {
    // Day 16 deterministic follow-up guided by Articles (a/an, the & zero article Ø)
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `In general, what kind of music, coffee culture, or design connected to ${interest} do you love—especially after dinner or on weekends?`
        : 'Speaking in general (no "the"!), what do you love most about good design, natural sunlight, or café culture after dinner?';
      suggestion = 'Try: "Good design and natural sunlight matter a lot to me, and after dinner I love quiet music and tea."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'When you visit a museum or independent café, do you notice the materials, the quality, or carry a small journal for ideas?';
      suggestion = 'Try: "I carry a paper journal and admire warm materials, great quality, and a clear purpose in every building."';
    } else {
      nextQuestion = 'Is there a famous place in the United States, Canada, or another country where you would love to explore local architecture?';
      suggestion = 'Try: "I would love to visit a quiet library in Canada or an independent café in the United States."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-17') {
    // Day 17 deterministic follow-up guided by Present & Past Passive
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Think of an iconic invention or historic place linked to ${interest}—when was it built or invented, and how is it still restored or cared for today?`
        : 'Now tell me about a historic building, bridge, or invention—when was it built or invented, and who was it created by?';
      suggestion = 'Try: "Our city’s stone bridge was built in 1924 by local workers, and the steel frame is inspected every spring."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Do you prefer traditional handmade craft—like clay pottery or restored bikes—over things made in a big factory?';
      suggestion = 'Try: "I admire handmade craft where clay bowls are baked and polished by hand instead of rushed in a factory."';
    } else {
      nextQuestion = 'What everyday materials are recycled best in your city so old things are restored rather than thrown away?';
      suggestion = 'Try: "Glass bottles and steel frames are recycled and restored every week in local workshops."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-18') {
    // Day 18 deterministic follow-up guided by Second Conditional (would & If I were)
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Imagine a busy friend wants to explore ${interest} but keeps waiting—starting with "If I were you…", what warm advice would you give them?`
        : 'Now imagine a friend works too hard and keeps postponing a dream—starting with "If I were you…", what would you tell them?';
      suggestion = 'Try: "If I were you, I wouldn’t hesitate to protect twenty calm minutes every evening for that opportunity."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'If you suddenly won a huge prize—even if it isn’t realistic—would you invest in learning, donate to a charity, or explore a remote place?';
      suggestion = 'Try: "If I won a prize, I would invest in a scholarship, donate to a charity, and explore a remote island."';
    } else {
      nextQuestion = 'If you could live anywhere for six months with total freedom, where would you go and what new skill would you practice?';
      suggestion = 'Try: "If I had six months of freedom, I would rent a quiet mountain cabin and learn acoustic guitar."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-19') {
    // Day 19 deterministic follow-up guided by Contrast (although/even though/however) & Reason/Result (because/because of/so)
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Think of a surprising hurdle connected to ${interest}—using "although / even though" or "because / so", how did you switch to a new solution?`
        : 'Tell me why your plans had to shift—using "because / because of" or "although / even though", how did you switch to a creative solution?';
      suggestion = 'Try: "Because of the unexpected weather, we switched indoors; however, the outcome eventually felt worthwhile."';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Even when you felt exhausted after facing an obstacle, what helped you persist and make the final outcome worthwhile?';
      suggestion = 'Try: "Although I felt exhausted, I persisted with a clear solution, and the outcome was completely worthwhile."';
    } else {
      nextQuestion = 'Looking back now, what lesson did you eventually learn from handling that unexpected turn calmly?';
      suggestion = 'Try: "Even though setbacks feel stressful at first, staying determined helps you find a better solution."';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  if (params.lessonId === 'day-20') {
    // Day 20 deterministic follow-up guided by Polite Indirect Questions (Wh- statement order & if/whether)
    let nextQuestion: string;
    let suggestion: string;
    if (!metrics.grammarExtraMet) {
      nextQuestion = interest
        ? `Great! Now ask me a polite Yes/No question using "Do you know if…" or "Could you let me know whether…" about a tour or ticket connected to ${interest}!`
        : 'Great! Now try a polite Yes/No indirect question using "Do you know if…" or "Could you let me know whether…" about audio assistance or quiet seats!';
      suggestion = 'Try: "Do you know if free audio assistance is available, or whether quiet seats are still open?"';
    } else if (!metrics.vocabMet) {
      nextQuestion = 'Suppose you just walked into a large museum—how would you inquire politely about the north entrance, an exhibit schedule, or friendly directions?';
      suggestion = 'Try: "Excuse me, I’d like to inquire politely—could you tell me where the main exhibit entrance is?"';
    } else {
      nextQuestion = 'One last station check: ask me politely what time the next express departure leaves or which platform it boards from!';
      suggestion = 'Try: "Could you tell me what time the next departure leaves and which platform it boards from?"';
    }

    return {
      source: 'local',
      offlineReason: params.offlineReason,
      coachReply: `${ack} ${nextQuestion}`,
      corrections: [...params.localCorrections],
      suggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  // Day 21 deterministic follow-up guided by Question Tags & Natural Agreement (So / Neither)
  let nextQuestion: string;
  let suggestion: string;
  if (!metrics.grammarExtraMet) {
    nextQuestion = interest
      ? `I’m super enthusiastic about ${interest}, and I’ve never met anyone who dislikes a warm conversation! How would you agree using "So…" or "Neither…"—or add a friendly question tag like "doesn’t it?" or "haven’t you?"`
      : 'I’m super enthusiastic about live neighborhood music, and I’ve never been to a jazz show in New Orleans! Agree with "So am I" or "Neither have I"—and add a friendly question tag!';
    suggestion = 'Try: "So am I, and neither have I! Live music helps strangers connect quickly, doesn’t it?"';
  } else if (!metrics.vocabMet) {
    nextQuestion = 'What makes a great first impression so a friendly conversation never feels awkward—is finding something in common the secret?';
    suggestion = 'Try: "Yes, a friendly smile makes a charming impression and helps people connect without feeling awkward, doesn’t it?"';
  } else {
    nextQuestion = 'One last thought: sharing an honest opinion about charming local spots is the best icebreaker, isn’t it?';
    suggestion = 'Try: "It really is—and I love enthusiastic conversations about local cafés, don’t you?"';
  }

  return {
    source: 'local',
    offlineReason: params.offlineReason,
    coachReply: `${ack} ${nextQuestion}`,
    corrections: [...params.localCorrections],
    suggestion,
    metrics,
    completed: false,
    closingNote: null,
  };
}
