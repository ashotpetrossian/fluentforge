/**
 * Compact, browser-safe lexicon for the LocalDeterministicCoach.
 * Words are listed roughly by frequency: when two spelling candidates tie, the earlier one wins.
 */

const WORD_SOURCE = `
the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an
will my one all would there their what so up out if about who get which go me when make can like time no just him know
take people into year your good some could them see other than then now look only come its over think also back after use
two how our work first well way even new want because any these give day most us is are was were been am has had did does
done made said went gone got seen came took taken gave given knew known thought told found felt left kept met paid sent spent
sold bought brought taught caught chose chosen wrote written spoke spoken drove driven ate eaten drank drunk began begun ran
swam sang read built held stood understood lost won led meant became grew grown threw flew forgot forgotten broke broken woke
wore worn sat lay hung children men women feet teeth better best worse worst more less least much many very really always never
often usually sometimes rarely seldom already yet still again ever once twice here where why while during before since until
till without within between among through across around against along toward towards near far inside outside above below under
behind beside next last every each both either neither few several such own same different another those something anything
nothing everything someone anyone everyone nobody somebody anybody everybody somewhere anywhere everywhere nowhere
myself yourself himself herself itself ourselves themselves mine yours hers ours theirs whose whom whatever whenever
yes okay ok please thanks thank sorry hello hi bye goodbye excuse welcome dear mr mrs ms
man woman child person friend family mother father parent parents sister brother son daughter husband wife baby boy girl
name city country home house apartment flat room kitchen office company job career manager marketplace market place store shop
seller buyer customer client vendor partner team colleague boss director leader employee staff assistant specialist analyst
engineer developer designer teacher student doctor nurse lawyer accountant consultant coordinator officer owner founder
business product products service price order delivery shipping warehouse stock brand category catalog listing listings review
reviews rating ratings report meeting call email message plan project task goal goals target deadline budget revenue sales profit
growth trend trends data number percent percentage quarter month week weekend morning afternoon evening night today tomorrow
yesterday tonight hour minute second moment period future past present nowadays daily weekly monthly yearly annual
english language word sentence grammar spelling question answer problem solution idea reason example opinion advice information
news story book books article magazine newspaper film movie music song game sport sports football tennis chess yoga gym
coffee tea water food breakfast lunch dinner meal restaurant cafe café menu waiter dish bill table chair door window car bus
train plane airport station ticket hotel trip travel holiday vacation journey tour beach sea mountain mountains lake river forest
park garden nature weather rain snow sun sky tree trees flower flowers animal dog cat bird street road bridge town village world
school university college class lesson course exam test education experience skill skills knowledge training degree
money cash card bank account phone computer laptop internet website app platform online offline screen video photo picture
life health body head hand eye face heart mind love fun hobby free interest interests interesting interested important
change chance choice decision difference part side end start beginning middle top bottom front line level point system process
result results effect cause rule law case fact way thing things place places area region space type kind sort group list set
work working worker job jobs role position title office desk computer tool tools document documents file files
good bad big small large little long short high low old young new great nice fine happy sad tired busy ready sure able
easy difficult hard simple clear early late fast slow quick quiet loud hot cold warm cool beautiful pretty ugly rich poor
cheap expensive full empty open closed right wrong true false real main major minor public private personal professional
local international national global social useful helpful successful popular famous favorite favourite special general
possible impossible necessary available responsible healthy safe dangerous strong weak heavy light dark bright fresh clean
dirty friendly polite rude kind calm careful serious funny boring exciting excited amazing wonderful terrible perfect
modern traditional typical normal usual common rare final whole certain only alone together abroad
be have do go get make take see come know think look want give use find tell ask work feel try leave call keep let begin
help talk turn start show hear play run move live believe bring happen write sit stand lose pay meet include continue set
learn lead understand watch follow stop create speak spend grow open walk win offer remember consider appear buy wait
serve send expect build stay fall cut reach remain suggest raise pass sell require report decide pull visit cook swim
study dance sing draw paint ride shop teach drive listen relax sleep eat drink explore improve manage launch join share
solve finish practice practise chat hike become choose apply prepare check negotiate present analyze analyse organize
organise earn save invest develop discuss explain describe compare enjoy hope agree return arrive rent fly climb jog
exercise meditate contact hire motivate support fix clean wash bake ski surf camp fish design code program deliver ship
pack track measure attend celebrate communicate connect collaborate focus rest mind hate prefer wish dream aim intend
afford refuse promise imagine miss avoid admit allow accept add answer arrange borrow lend carry catch close complain
complete cost count cover cry deal depend destroy die discover divide earn enter escape exist explain fail fill finish
forget forgive hang hold hurt invite jump kick kill kiss knock laugh lie lift like listen look love marry matter mean
mention notice own pick plan plant point print promise protect prove push put quit rain receive recommend reduce refer
relate release rely remove repair repeat replace reply request respond review ring rise rush search seem shake shout
shut sign smile solve sort sound spell steal stick suffer supply suppose surprise switch taste tear thank throw touch
train translate trust update upgrade upload download vote warn waste wear worry yell schedule scale optimize monitor
publish onboard escalate resolve prioritize handle follow-up feedback
sleepy owl nap naps alarm shift bakery baker bread curtain curtains routine energy energetic midnight noon weekday weekdays
wake wakes waking woke woken weeknight weeknights sofa couch hospital pizza flight flights cancel canceled cancelled gate passenger passengers disappointed
memory memories airline ocean coast coastal rainy snowy sunny cloudy windy storm traffic suitcase battery museum concert
bookstore mystery novel guitar band musician musicians photographer soup pancake pancakes science articles series podcast
podcasts documentary documentaries gadgets hiking fitness architecture lifestyle cooking heavily quietly naturally
neighborhood furniture boxes box calmer chapter outdoors workshop healthier neighbor neighbors coworker coworkers pieces van spring winter autumn summer fall running skipping moving packing inviting training
downtown crowded convenient lively peaceful commute affordable scenery atmosphere coastal hometown rent block blocks architect tester season seasons cafes cafés louder noisier noisiest quieter cheaper faster slower shorter smaller bigger higher lower busier easier nicer closer warmer colder cleaner safer farther further farthest furthest liveliest quietest cheapest fastest shortest smallest biggest highest busiest easiest happiest newest oldest calmest
brave nervous proud recipe recipes perform performed performing stage unforgettable kayak spicy audience clap clapped shook crossed smiled challenges notebook semester dishes sung swum ridden visited cooked traveled travelled haven't hasn't
stretch stretches stretched stretching membership memberships safety equipment helmet helmets posture neck lane lanes brake brakes headphones shoulder shoulders patient patients beginner beginners should shouldn't must mustn't paths corners riders therapist cycling
hobbies creative community relaxing wooden handmade rooftop herb herbs shelf shelves soil seed seeds tomato tomatoes pepper peppers plastic librarian planting watering rushing cutting measuring painting practicing joining starting finishing buying building growing learning working making wouldn't
it's don't doesn't didn't can't won't isn't aren't wasn't weren't i'm i've i'll i'd you're we're they're you've we've they've
`;

/** Known-correct words (lowercase). */
export const WORD_LIST: readonly string[] = Array.from(new Set(WORD_SOURCE.split(/\s+/).filter((w) => w.length > 0)));
export const WORDS: ReadonlySet<string> = new Set(WORD_LIST);

/** Learner misspellings with a fixed repair (Appendix A fossils + common transfer errors). */
export const COMMON_MISSPELLINGS: Readonly<Record<string, string>> = {
  menager: 'manager',
  menagers: 'managers',
  maneger: 'manager',
  manger: 'manager',
  marcetplace: 'marketplace',
  marketplase: 'marketplace',
  marcet: 'market',
  becouse: 'because',
  becuse: 'because',
  bacause: 'because',
  becose: 'because',
  becaus: 'because',
  whatch: 'watch',
  whatched: 'watched',
  whatching: 'watching',
  whant: 'want',
  whanted: 'wanted',
  wannt: 'want',
  taime: 'time',
  cheange: 'change',
  chenge: 'change',
  worc: 'work',
  worcing: 'working',
  mor: 'more',
  importatnt: 'important',
  importent: 'important',
  imortant: 'important',
  importand: 'important',
  mu: 'my',
  chosse: 'choose',
  choos: 'choose',
  oure: 'our',
  freind: 'friend',
  freinds: 'friends',
  beautifull: 'beautiful',
  intresting: 'interesting',
  interesing: 'interesting',
  realy: 'really',
  tommorow: 'tomorrow',
  tomorow: 'tomorrow',
  untill: 'until',
  wich: 'which',
  writting: 'writing',
  comming: 'coming',
  begining: 'beginning',
  recieve: 'receive',
  beleive: 'believe',
  adress: 'address',
  buisness: 'business',
  bussiness: 'business',
  enviroment: 'environment',
  goverment: 'government',
  knowlege: 'knowledge',
  langauge: 'language',
  languge: 'language',
  sucess: 'success',
  succes: 'success',
  profesional: 'professional',
  experiance: 'experience',
  responsable: 'responsible',
  managment: 'management',
  companie: 'company',
  compani: 'company',
  custumer: 'customer',
  costumer: 'customer',
  seler: 'seller',
  prodact: 'product',
  educasion: 'education',
  vizit: 'visit',
  wekend: 'weekend',
  evning: 'evening',
  morming: 'morning',
  offise: 'office',
  ofice: 'office',
  nesessary: 'necessary',
  necesary: 'necessary',
  definately: 'definitely',
  wheather: 'weather',
  thier: 'their',
  teh: 'the',
  alot: 'a lot',
  wat: 'what',
  whith: 'with',
  wiht: 'with',
  taim: 'time',
  laik: 'like',
  bicause: 'because',
};

/** Proper nouns that must be capitalized (lowercase key → canonical form). */
export const PROPER_NOUNS: Readonly<Record<string, string>> = {
  yerevan: 'Yerevan',
  armenia: 'Armenia',
  armenian: 'Armenian',
  canada: 'Canada',
  canadian: 'Canadian',
  english: 'English',
  america: 'America',
  american: 'American',
  london: 'London',
  paris: 'Paris',
  germany: 'Germany',
  german: 'German',
  france: 'France',
  french: 'French',
  spain: 'Spain',
  spanish: 'Spanish',
  italy: 'Italy',
  japan: 'Japan',
  china: 'China',
  georgia: 'Georgia',
  tbilisi: 'Tbilisi',
  dubai: 'Dubai',
  toronto: 'Toronto',
  vancouver: 'Vancouver',
  europe: 'Europe',
  european: 'European',
  asia: 'Asia',
  africa: 'Africa',
  australia: 'Australia',
  amazon: 'Amazon',
  google: 'Google',
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
  january: 'January',
  february: 'February',
  april: 'April',
  june: 'June',
  july: 'July',
  august: 'August',
  september: 'September',
  october: 'October',
  november: 'November',
  december: 'December',
  christmas: 'Christmas',
};

/** Misspelled proper nouns (lowercase key → canonical form). */
export const PROPER_MISSPELLINGS: Readonly<Record<string, string>> = {
  erevan: 'Yerevan',
  yerevn: 'Yerevan',
  kanada: 'Canada',
  canda: 'Canada',
  englich: 'English',
  inglish: 'English',
  englis: 'English',
  amerika: 'America',
  londan: 'London',
  armeniya: 'Armenia',
  germani: 'Germany',
};

export const WEEKDAYS = new Set(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']);
export const MONTHS = new Set([
  'january',
  'february',
  'april',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
]);

/** All-caps tokens that are legitimate acronyms (never a CapsLock burst). */
export const ACRONYMS = new Set([
  'TV', 'OK', 'KPI', 'CEO', 'CTO', 'CFO', 'COO', 'HR', 'IT', 'UK', 'USA', 'US', 'EU', 'PC', 'AI', 'PR', 'SEO', 'B2B', 'B2C',
  'FAQ', 'ID', 'CV', 'SMS', 'UN', 'VIP', 'SKU', 'ROI', 'GMV', 'CRM', 'ERP', 'API', 'PDF', 'URL', 'AM', 'PM', 'DIY', 'BBC',
  'NASA', 'MBA', 'QA', 'UX', 'UI', 'OKR', 'OKRS', 'ASAP', 'FYI', 'ETA', 'NGO', 'IELTS', 'TOEFL', 'CEFR',
]);

/** Job-role nouns (for "work as a [role]" and "I am a [role]"). */
export const ROLES = new Set([
  'manager', 'developer', 'engineer', 'teacher', 'designer', 'analyst', 'accountant', 'assistant', 'director', 'specialist',
  'consultant', 'coordinator', 'lead', 'officer', 'nurse', 'doctor', 'seller', 'marketer', 'programmer', 'lawyer',
  'student', 'intern', 'tester', 'writer', 'editor', 'translator', 'administrator', 'agent', 'representative',
  'supervisor', 'executive', 'founder', 'owner', 'cashier', 'waiter', 'driver', 'architect', 'scientist', 'researcher',
  'economist', 'banker', 'pharmacist', 'dentist', 'chef', 'cook', 'photographer', 'journalist', 'freelancer',
]);

export const COMPANY_WORDS = new Set([
  'company', 'team', 'organization', 'organisation', 'firm', 'business', 'brand', 'department', 'office', 'store',
  'platform', 'marketplace', 'mission', 'product', 'products', 'culture', 'values',
]);

export const DETERMINERS = new Set([
  'a', 'an', 'the', 'my', 'your', 'our', 'his', 'her', 'their', 'its', 'this', 'that', 'these', 'those', 'some', 'any',
  'every', 'each', 'no',
]);

/** Base-form verbs used by the verb-pattern rules. */
export const BASE_VERBS = new Set([
  'be', 'have', 'do', 'go', 'get', 'make', 'take', 'see', 'come', 'know', 'think', 'look', 'give', 'use', 'find', 'tell',
  'ask', 'work', 'feel', 'try', 'leave', 'call', 'keep', 'begin', 'help', 'talk', 'start', 'show', 'hear', 'play', 'run',
  'move', 'live', 'believe', 'bring', 'write', 'sit', 'stand', 'pay', 'meet', 'continue', 'learn', 'change', 'lead',
  'understand', 'watch', 'follow', 'stop', 'create', 'speak', 'read', 'spend', 'grow', 'open', 'walk', 'win', 'offer',
  'remember', 'buy', 'wait', 'send', 'build', 'stay', 'reach', 'sell', 'decide', 'travel', 'visit', 'cook', 'swim',
  'study', 'dance', 'sing', 'draw', 'paint', 'ride', 'shop', 'teach', 'drive', 'listen', 'relax', 'sleep', 'eat',
  'drink', 'explore', 'improve', 'manage', 'launch', 'join', 'share', 'solve', 'finish', 'practice', 'practise', 'chat',
  'hike', 'become', 'choose', 'apply', 'prepare', 'check', 'review', 'negotiate', 'present', 'analyze', 'analyse',
  'organize', 'organise', 'earn', 'save', 'invest', 'develop', 'discuss', 'explain', 'describe', 'compare', 'return',
  'arrive', 'rent', 'fly', 'climb', 'jog', 'exercise', 'meditate', 'contact', 'hire', 'motivate', 'support', 'fix',
  'clean', 'wash', 'bake', 'ski', 'surf', 'camp', 'fish', 'design', 'code', 'deliver', 'ship', 'attend', 'celebrate',
  'communicate', 'connect', 'collaborate', 'focus', 'rest', 'move', 'open', 'close', 'complete', 'discover', 'enjoy',
  'plan', 'love', 'hate', 'want', 'need',
]);

/** Verbs that take -ing (like / enjoy / love / mind …). */
export const ING_TRIGGERS = new Set([
  'like', 'likes', 'liked', 'enjoy', 'enjoys', 'enjoyed', 'love', 'loves', 'loved', 'hate', 'hates', 'hated', 'mind',
  'minds', 'finish', 'finished', 'avoid', 'avoids', 'avoided', 'keep', 'keeps', 'kept', 'practice', 'practise', 'suggest',
  'suggested', 'consider', 'considered', 'imagine', 'miss', 'dislike', 'dislikes',
]);
/** -ing verbs where "to + V" is wrong (enjoy to read → enjoy reading). like/love/hate accept both. */
export const ING_ONLY = new Set([
  'enjoy', 'enjoys', 'enjoyed', 'mind', 'minds', 'finish', 'finished', 'avoid', 'avoids', 'avoided', 'keep', 'keeps',
  'kept', 'practice', 'practise', 'suggest', 'suggested', 'consider', 'considered', 'imagine', 'miss', 'dislike', 'dislikes',
]);

/** Verbs that take to + V (want / choose / decide / plan / need …). */
export const TO_TRIGGERS = new Set([
  'want', 'wants', 'wanted', 'choose', 'chooses', 'chose', 'decide', 'decides', 'decided', 'plan', 'plans', 'planned',
  'need', 'needs', 'needed', 'hope', 'hopes', 'hoped', 'agree', 'agreed', 'promise', 'promised', 'learn', 'learned',
  'try', 'tries', 'tried', 'refuse', 'refused', 'expect', 'expected', 'afford', 'aim', 'intend', 'intends', 'wish',
  'manage', 'managed', 'prepare', 'offer', 'offered', 'forget', 'remember', 'seem', 'seems',
]);

/** Base verbs that are too often nouns after a trigger (I like work / I need help). */
export const NOUNISH_AFTER_ING = new Set([
  'work', 'fish', 'design', 'code', 'practice', 'practise', 'exercise', 'rest', 'plan', 'love', 'help', 'change', 'call',
  'show', 'ship', 'camp', 'review', 'support', 'contact', 'present', 'need', 'want', 'hate', 'enjoy',
]);
export const NOUNISH_AFTER_TO = new Set(['help', 'rest', 'love', 'support', 'review', 'contact', 'present', 'need', 'want', 'hate']);

export const IRREGULAR_PAST: Readonly<Record<string, string>> = {
  was: 'be', were: 'be', had: 'have', did: 'do', went: 'go', got: 'get', made: 'make', took: 'take', saw: 'see',
  came: 'come', knew: 'know', thought: 'think', gave: 'give', found: 'find', told: 'tell', felt: 'feel', left: 'leave',
  kept: 'keep', began: 'begin', ran: 'run', brought: 'bring', wrote: 'write', sat: 'sit', stood: 'stand', paid: 'pay',
  met: 'meet', led: 'lead', understood: 'understand', spoke: 'speak', spent: 'spend', grew: 'grow', won: 'win',
  bought: 'buy', sent: 'send', built: 'build', sold: 'sell', swam: 'swim', sang: 'sing', drew: 'draw', rode: 'ride',
  taught: 'teach', drove: 'drive', slept: 'sleep', ate: 'eat', drank: 'drink', became: 'become', chose: 'choose',
  flew: 'fly', said: 'say', lost: 'lose', forgot: 'forget', wore: 'wear', woke: 'wake', broke: 'break',
};

/** Verbs that end in a consonant that doubles before -ing. */
export const DOUBLING_VERBS = new Set([
  'run', 'swim', 'shop', 'stop', 'plan', 'get', 'sit', 'begin', 'put', 'cut', 'chat', 'jog', 'set', 'win', 'hit', 'skip',
  'drop', 'forget', 'admit', 'prefer', 'refer', 'occur', 'permit', 'commit', 'ship', 'quit', 'travel', 'control',
]);
