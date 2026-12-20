/**
 * Section 5 Goal-Driven Spoken AI Coach Interview specs, deterministic evaluators,
 * real-mistake detectors, and personalized offline follow-ups for Weeks 7–10 (Days 43–70).
 */
import type {
  EvaluationResult,
  LessonId,
  LessonInterviewCorrection,
  LessonInterviewResponse,
} from '@fluentforge/curriculum';
import type { EvaluatedProgress, LessonInterviewConfig } from './lessonInterview';

export type W710LessonId =
  | 'day-43'
  | 'day-44'
  | 'day-45'
  | 'day-46'
  | 'day-47'
  | 'day-48'
  | 'day-49'
  | 'day-50'
  | 'day-51'
  | 'day-52'
  | 'day-53'
  | 'day-54'
  | 'day-55'
  | 'day-56'
  | 'day-57'
  | 'day-58'
  | 'day-59'
  | 'day-60'
  | 'day-61'
  | 'day-62'
  | 'day-63'
  | 'day-64'
  | 'day-65'
  | 'day-66'
  | 'day-67'
  | 'day-68'
  | 'day-69'
  | 'day-70';

interface W710VocabRule {
  readonly label: string;
  readonly rx: RegExp;
}

interface W710InterviewSpec {
  readonly config: LessonInterviewConfig;
  readonly vocabRules: readonly W710VocabRule[];
  readonly allGrammarRx: RegExp;
  readonly ruleARx: RegExp;
  readonly ruleBRx: RegExp;
  readonly summaryUnit: string;
  readonly completionSuggestion: string;
  readonly shortReplyPrompt: string;
  readonly shortReplySuggestion: string;
  readonly followUps: {
    needExtra: (interest: string | null) => { q: string; tip: string };
    needVocab: (interest: string | null) => { q: string; tip: string };
    wrapUpNext: (interest: string | null) => { q: string; tip: string };
  };
  readonly detectMistakes: (
    reply: string,
    push: (original: string, natural: string, reason: string) => void,
  ) => void;
}

const GERUND_SPECIAL: Readonly<Record<string, string>> = {
  sit: 'sitting',
  run: 'running',
  get: 'getting',
  plan: 'planning',
  stop: 'stopping',
  drop: 'dropping',
  skip: 'skipping',
  split: 'splitting',
  prep: 'prepping',
  unplug: 'unplugging',
  begin: 'beginning',
  put: 'putting',
  cut: 'cutting',
  chat: 'chatting',
  swim: 'swimming',
  shop: 'shopping',
  prefer: 'preferring',
};

function toGerund(base: string): string {
  const b = base.toLowerCase();
  if (GERUND_SPECIAL[b]) return GERUND_SPECIAL[b];
  if (b.endsWith('ie')) return `${b.slice(0, -2)}ying`;
  if (b.endsWith('e') && !b.endsWith('ee') && b.length > 2) return `${b.slice(0, -1)}ing`;
  return `${b}ing`;
}

const GERUND_TO_BASE: Readonly<Record<string, string>> = {
  preferring: 'prefer',
  sitting: 'sit',
  staying: 'stay',
  waiting: 'wait',
  visiting: 'visit',
  booking: 'book',
  making: 'make',
  coding: 'code',
  solving: 'solve',
  driving: 'drive',
  checking: 'check',
  taking: 'take',
  coming: 'come',
  having: 'have',
  using: 'use',
  writing: 'write',
  giving: 'give',
  living: 'live',
  choosing: 'choose',
  planning: 'plan',
  stopping: 'stop',
  skipping: 'skip',
  running: 'run',
  getting: 'get',
  unplugging: 'unplug',
  prepping: 'prep',
  hydrating: 'hydrate',
  recording: 'record',
  speaking: 'speak',
};

function gerundToBase(ing: string): string {
  const w = ing.toLowerCase();
  if (GERUND_TO_BASE[w]) return GERUND_TO_BASE[w];
  return w.endsWith('ing') ? w.slice(0, -3) : w;
}

function presentForSubject(subject: string, baseVerb: string): string {
  const s = subject.trim().toLowerCase();
  const v = baseVerb.toLowerCase();
  if (s === 'i' || s === 'you' || s === 'we' || s === 'they') return v;
  const lastWord = s.split(/\s+/).pop() ?? s;
  if (lastWord.endsWith('s') && !['bus', 'glass', 'class', 'news', 'progress'].includes(lastWord)) {
    return v;
  }
  if (v === 'have') return 'has';
  if (v === 'go') return 'goes';
  if (v === 'do') return 'does';
  if (v === 'be') return 'is';
  if (/(?:s|sh|ch|x|z|o)$/.test(v)) return `${v}es`;
  if (/[^aeiou]y$/.test(v)) return `${v.slice(0, -1)}ies`;
  return `${v}s`;
}

const COMP_TO_BASE: Readonly<Record<string, string>> = {
  faster: 'fast',
  cheaper: 'cheap',
  higher: 'high',
  lower: 'low',
  bigger: 'big',
  longer: 'long',
  quicker: 'quick',
  more: 'much',
};

const GERUND_TO_V3: Readonly<Record<string, string>> = {
  painting: 'painted',
  testing: 'tested',
  checking: 'checked',
  calibrating: 'calibrated',
  assembling: 'assembled',
  mounting: 'mounted',
  approving: 'approved',
  reviewing: 'reviewed',
};

const SINGULAR_NOUN: Readonly<Record<string, string>> = {
  stalls: 'stall',
  vendors: 'vendor',
  judges: 'judge',
  contestants: 'contestant',
  entries: 'entry',
  booths: 'booth',
  canopies: 'canopy',
  samples: 'sample',
  ribbons: 'ribbon',
  pies: 'pie',
  tables: 'table',
  days: 'day',
};

const PLURAL_NOUN: Readonly<Record<string, string>> = {
  pie: 'pies',
  booth: 'booths',
  stall: 'stalls',
  entry: 'entries',
  vendor: 'vendors',
  canopy: 'canopies',
};

const SPECS: Record<W710LessonId, W710InterviewSpec> = {
  'day-43': {
    config: {
      lessonId: 'day-43',
      day: 43,
      topicTitle: 'Your Next Arrival & Step-by-Step Travel Plan',
      goalDescription:
        'Have a focused 3–5 turn chat describing a step-by-step future arrival or transit plan, using at least 3 Day 43 forms — combining BOTH Rule A (Present Simple after when / as soon as / until / before / after / once — never "will") AND Rule B (future result in the main clause: will / going to / imperative) — plus 2 Day 43 vocabulary words.',
      grammarLabel: 'Future Time Clauses (when / as soon as / until + Present Simple)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (time linker + Present Simple, never "will") AND Rule B (future result with "will / going to" or an imperative in the main clause).',
      vocabTarget: 2,
      vocabHints: ['land', 'terminal', 'rideshare', 'checkpoint', 'carousel', 'layover', 'curbside', 'jetway', 'alert', 'claim'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Smooth arrival planning today! See you in Day 44!',
    },
    vocabRules: [
      { label: 'land', rx: /\bland(?:s|ed|ing)?\b/i },
      { label: 'terminal', rx: /\bterminals?\b/i },
      { label: 'rideshare', rx: /\brideshares?\b/i },
      { label: 'checkpoint', rx: /\bcheckpoints?\b/i },
      { label: 'carousel', rx: /\bcarousels?\b/i },
      { label: 'layover', rx: /\blayovers?\b/i },
      { label: 'curbside', rx: /\bcurbside\b/i },
      { label: 'jetway', rx: /\bjetways?\b/i },
      { label: 'alert', rx: /\balert(?:s|ed|ing)?\b/i },
      { label: 'claim', rx: /\bclaim(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx:
      /\b(?:as\s+soon\s+as|when|until|before|after|once)\s+(?:I|you|we|they|he|she|it|(?:my|our|your|the|a|an)\s+[a-z]+(?:\s+[a-z]+)?)\s+(?!will\b|won['’]t\b)[a-z]{2,}\b|\b(?:(?:will|won['’]t|will\s+not|['’]ll)\s+[a-z]{2,}|(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}|(?:stay|wait|text|alert|call|meet|keep|head)\s+(?:inside|here|curbside|me|us|your))\b/gi,
    ruleARx:
      /\b(?:as\s+soon\s+as|when|until|before|after|once)\s+(?:I|you|we|they|he|she|it|(?:my|our|your|the|a|an)\s+[a-z]+(?:\s+[a-z]+)?)\s+(?!will\b|won['’]t\b)[a-z]{2,}\b/i,
    ruleBRx:
      /\b(?:(?:will|won['’]t|will\s+not|['’]ll)\s+[a-z]{2,}|(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}|(?:stay|wait|text|alert|call|meet|keep|head)\s+(?:inside|here|curbside|me|us|your))\b/i,
    summaryUnit: 'future time clause form',
    completionSuggestion:
      '"As soon as my plane lands at the terminal, I will alert my friend and wait inside until my rideshare pulls up curbside!"',
    shortReplyPrompt:
      'Good start! Try a full sentence with "as soon as / when / until + Present Simple" and "will / going to" in the main clause.',
    shortReplySuggestion:
      'Try: "As soon as my plane lands, I will alert my sister and claim my bag at the carousel."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice step! Imagine flying in for a big ${interest} event—pair a Present Simple time clause ("as soon as / until…") with a clear future main clause ("I will / I’m going to…")!`
          : 'Nice step! Now combine BOTH halves in one sentence: a Present Simple time clause ("as soon as / before / until…") plus a future result ("I will / I’m going to…")!',
        tip: 'Try: "Before I leave the terminal, I am going to claim my bag and wait inside until my rideshare arrives."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If you had a short layover on a trip for ${interest}, would you alert your pickup curbside right off the jetway or after the baggage carousel?`
          : 'During a real arrival, do you alert your driver right off the jetway, or wait until you clear the checkpoint and claim your bag at the carousel?',
        tip: 'Try: "Once I pass the checkpoint and claim my bag at the carousel, I will alert my rideshare curbside."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `One last arrival detail: after your rideshare drops you off for that ${interest} trip, what is the very first thing you’ll do?`
          : 'One last arrival step: after you finally grab your bag and meet your ride curbside, what will you do first once you get home?',
        tip: 'Try: "As soon as I step through my front door, I will unpack and grab a warm dinner."',
      }),
    },
    detectMistakes(reply, push) {
      const willInTime =
        /\b(as\s+soon\s+as|when|until|before|after|once)\s+(I|you|we|they|he|she|it|(?:my|our|your|the|a)\s+[a-z]+)\s+will\s+([a-z]{2,})\b/gi;
      for (const m of reply.matchAll(willInTime)) {
        const conj = presentForSubject(m[2]!, m[3]!);
        push(
          m[0],
          `${m[1]} ${m[2]} ${conj}`,
          `Never use "will" inside a future time clause — use Present Simple ("${m[1]} ${m[2]} ${conj}") (Rule A).`,
        );
      }
    },
  },

  'day-44': {
    config: {
      lessonId: 'day-44',
      day: 44,
      topicTitle: 'Your Favorite Cozy Spot to Unwind',
      goalDescription:
        'Have a 3–5 turn chat about a favorite cozy spot to relax in cold or rainy weather, using at least 3 Day 44 forms — including BOTH Rule A (accurate some- / any- / no- / every- choice without double negatives) AND Rule B (singular verb agreement + adjective after pronoun like "something warm" or "somewhere quiet") — plus 2 Day 44 vocabulary words.',
      grammarLabel: 'Indefinite Pronouns (some-/any-/no-/every-, singular verbs & post-adjectives)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (clean some- / any- / no- / every- without double negatives) AND Rule B (singular verb like "Everyone loves" + pronoun + adjective like "something warm" / "somewhere quiet").',
      vocabTarget: 2,
      vocabHints: ['cocoa', 'browse', 'nook', 'muffin', 'scone', 'fireplace', 'scarf', 'bookmark', 'simmer', 'unwind'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Cozy phrasing and spotless pronouns today! See you in Day 45!',
    },
    vocabRules: [
      { label: 'cocoa', rx: /\bcocoa\b/i },
      { label: 'browse', rx: /\bbrows(?:e|es|ed|ing)\b/i },
      { label: 'nook', rx: /\bnooks?\b/i },
      { label: 'muffin', rx: /\bmuffins?\b/i },
      { label: 'scone', rx: /\bscones?\b/i },
      { label: 'fireplace', rx: /\bfireplaces?\b/i },
      { label: 'scarf', rx: /\bscar(?:f|ves)\b/i },
      { label: 'bookmark', rx: /\bbookmarks?\b/i },
      { label: 'simmer', rx: /\bsimmer(?:s|ed|ing)?\b/i },
      { label: 'unwind', rx: /\bunwind(?:s|ing)?\b/i },
    ],
    allGrammarRx:
      /\b(?:something|anything|nothing|somewhere|anywhere|nowhere)\s+(?:warm|hot|cold|sweet|quiet|cozy|calm|special|light|loud|fancy|urgent|new|good|nice|fresh|different|interesting|relaxing|spiced)\b|\b(?:everyone|everybody|everything|someone|somebody|no\s+one|nobody|nothing)\s+(?:is|was|has|feels|loves|needs|wants|knows|rushes|craves|enjoys|prefers|lights|brings|orders|finds|stays|makes)\b|(?<!\b(?:didn['’]t|don['’]t|doesn['’]t|haven['’]t|hasn['’]t|isn['’]t|aren['’]t|never)\s+(?:[a-z]+\s+){0,2})\b(?:someone|somebody|something|somewhere|anyone|anybody|anything|anywhere|no\s+one|nobody|nothing|nowhere|everyone|everybody|everything|everywhere)\b/gi,
    ruleARx:
      /(?<!\b(?:didn['’]t|don['’]t|doesn['’]t|haven['’]t|hasn['’]t|isn['’]t|aren['’]t|never)\s+(?:[a-z]+\s+){0,2})\b(?:someone|somebody|something|somewhere|no\s+one|nobody|nothing|nowhere|everyone|everybody|everything|everywhere)\b|\b(?:didn['’]t|don['’]t|doesn['’]t|never|hardly|not|if|did|do|does|without)\b[^.!?]{0,30}?\b(?:anyone|anybody|anything|anywhere)\b/i,
    ruleBRx:
      /\b(?:something|anything|nothing|somewhere|anywhere|nowhere)\s+(?:warm|hot|cold|sweet|quiet|cozy|calm|special|light|loud|fancy|urgent|new|good|nice|fresh|different|interesting|relaxing|spiced)\b|\b(?:everyone|everybody|everything|nobody|no\s+one|someone|somebody)\s+(?:is|was|has|feels|loves|needs|wants|knows|rushes|craves|enjoys|prefers|stays|makes)\b/i,
    summaryUnit: 'indefinite pronoun form',
    completionSuggestion:
      '"On snowy Sundays, everyone needs somewhere quiet to unwind—nobody rushes, and I order something warm like spiced cocoa!"',
    shortReplyPrompt:
      'Good start! Try a full sentence with "everyone / nobody / anything" and a phrase like "something warm" or "somewhere quiet".',
    shortReplySuggestion:
      'Try: "When it rains, everyone loves somewhere quiet to browse books with something warm like cocoa."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Love that cozy vibe! When you unwind with ${interest}, pair a singular verb ("everyone loves / nobody rushes") with a post-adjective phrase like "something warm" or "somewhere quiet"!`
          : 'Love that cozy vibe! Now pair a singular verb ("everyone needs / nobody rushes") with an adjective AFTER the pronoun ("something warm / somewhere quiet")!',
        tip: 'Try: "Everyone needs somewhere quiet on winter weekends, and nobody rushes while drinking something warm."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If you brought ${interest} into a quiet reading nook by a fireplace, would you order spiced cocoa, a muffin, or a fresh scone?`
          : 'Do you prefer browsing in a quiet nook beside a fireplace with hot cocoa and a warm scone or muffin?',
        tip: 'Try: "I love browsing a quiet nook by the fireplace with hot cocoa, a scarf, and a blueberry muffin."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `What makes everything feel calmer when you have nowhere urgent to go and can simply unwind with ${interest}?`
          : 'What is one simple ritual—like soup simmering on the stove or tucking in a bookmark—that helps you unwind when you have nowhere urgent to go?',
        tip: 'Try: "Everything feels peaceful when soup simmers gently and I tuck a bookmark into a good novel."',
      }),
    },
    detectMistakes(reply, push) {
      const dblNegVerb =
        /\b(didn['’]t|don['’]t|doesn['’]t|haven['’]t|hasn['’]t|never)\s+([a-z]{2,})\s+(nothing|nobody|no\s+one|nowhere)\b/gi;
      const anyMap: Record<string, string> = { nothing: 'anything', nobody: 'anyone', 'no one': 'anyone', nowhere: 'anywhere' };
      for (const m of reply.matchAll(dblNegVerb)) {
        const fixed = anyMap[m[3]!.toLowerCase()] ?? 'anything';
        push(
          m[0],
          `${m[1]} ${m[2]} ${fixed}`,
          `Avoid double negatives — use "${fixed}" after "${m[1]}" (Rule A).`,
        );
      }
      for (const m of reply.matchAll(/\b(isn['’]t|aren['’]t|wasn['’]t|weren['’]t)\s+(nothing|nobody|no\s+one|nowhere)\b/gi)) {
        const fixed = anyMap[m[2]!.toLowerCase()] ?? 'anything';
        push(m[0], `${m[1]} ${fixed}`, `Avoid double negatives — pair "${m[1]}" with "${fixed}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\b(everyone|everybody|everything|nobody|no\s+one|someone|somebody)\s+(are|were|have)\b/gi)) {
        const singMap: Record<string, string> = { are: 'is', were: 'was', have: 'has' };
        const fixed = singMap[m[2]!.toLowerCase()] ?? 'is';
        push(m[0], `${m[1]} ${fixed}`, `Indefinite pronouns like "${m[1]}" always take a singular verb ("${fixed}") (Rule B).`);
      }
      for (const m of reply.matchAll(/\b(warm|hot|cold|sweet|quiet|cozy|special|light|loud|nice|new)\s+(something|anything|nothing|somewhere|anywhere|nowhere)\b/gi)) {
        push(m[0], `${m[2]} ${m[1]}`, `Place the adjective AFTER an indefinite pronoun: "${m[2]} ${m[1]}" (Rule B).`);
      }
    },
  },

  'day-45': {
    config: {
      lessonId: 'day-45',
      day: 45,
      topicTitle: 'Comparing Two Choices for Your Space',
      goalDescription:
        'Have a 3–5 turn chat comparing two decor, furniture, or floorplan options, using at least 3 Day 45 paired structures — including BOTH Rule A (both … and / either … or) AND Rule B (neither … nor / neither of us is…) — plus 2 Day 45 vocabulary words.',
      grammarLabel: 'both … and, either … or, neither … nor & neither of us',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("both … and" or "either … or") AND Rule B ("neither … nor" or "neither of us/them + singular verb").',
      vocabTarget: 2,
      vocabHints: ['wallpaper', 'rug', 'lampshade', 'cushion', 'oak', 'beige', 'drawer', 'cabinet', 'fabric', 'floorplan'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Balanced choices and spotless pairs today! See you in Day 46!',
    },
    vocabRules: [
      { label: 'wallpaper', rx: /\bwallpapers?\b/i },
      { label: 'rug', rx: /\brugs?\b/i },
      { label: 'lampshade', rx: /\blampshades?\b/i },
      { label: 'cushion', rx: /\bcushions?\b/i },
      { label: 'oak', rx: /\boak\b/i },
      { label: 'beige', rx: /\bbeige\b/i },
      { label: 'drawer', rx: /\bdrawers?\b/i },
      { label: 'cabinet', rx: /\bcabinets?\b/i },
      { label: 'fabric', rx: /\bfabrics?\b/i },
      { label: 'floorplan', rx: /\bfloorplans?\b/i },
    ],
    allGrammarRx:
      /\bboth\b[^.!?,;]{1,40}?\band\b|\beither\b(?![^.!?,;]{1,35}?\bnor\b)[^.!?,;]{1,40}?\bor\b|\bneither\b(?![^.!?,;]{1,35}?\bor\b)[^.!?,;]{1,40}?\bnor\b|\bneither\s+of\s+(?:us|them|the\s+[a-z]+)\s+(?:is|was|has|wants|likes|needs|feels|works|fits|prefers|[a-z]{3,}s)\b/gi,
    ruleARx: /\bboth\b[^.!?,;]{1,40}?\band\b|\beither\b(?![^.!?,;]{1,35}?\bnor\b)[^.!?,;]{1,40}?\bor\b/i,
    ruleBRx:
      /\bneither\b(?![^.!?,;]{1,35}?\bor\b)[^.!?,;]{1,40}?\bnor\b|\bneither\s+of\s+(?:us|them|the\s+[a-z]+)\s+(?:is|was|has|wants|likes|needs|feels|works|fits|prefers|[a-z]{3,}s)\b/i,
    summaryUnit: 'paired choice structure',
    completionSuggestion:
      '"I picked both a warm wool rug and an oak cabinet, because neither beige wallpaper nor shiny fabric suited our floorplan!"',
    shortReplyPrompt:
      'Good start! Try a full sentence comparing two room options with "both … and", "either … or", or "neither … nor".',
    shortReplySuggestion:
      'Try: "I want both a solid oak cabinet and a soft rug, and neither dark wallpaper nor shiny fabric feels cozy."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Great taste! Thinking about a home corner for ${interest}, add the other paired pattern—either "both … and / either … or" OR "neither … nor / neither of us is…"!`
          : 'Great taste! Now use the other paired pattern—either "both … and / either … or" OR "neither … nor / neither of us is…"!',
        tip: 'Try: "Neither shiny fabric nor heavy beige wallpaper worked, so neither of us is keeping that old look."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `To organize gear for ${interest}, would you choose an oak cabinet with a deep drawer, or add a soft rug, cushion, and lampshade to your floorplan?`
          : 'Which two items would transform your floorplan most—a solid oak cabinet, a warm rug, a linen lampshade, or fresh cushions?',
        tip: 'Try: "We can place the oak cabinet either beside the window or near the rug so every drawer stays tidy."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `One last design choice: for a cozy ${interest} space, would you put your favorite lamp either by the window or next to the bookshelf?`
          : 'One last layout choice: do you prefer updating either wall colors and wallpaper first, or starting with rugs and cushions?',
        tip: 'Try: "I prefer picking both a cozy rug and soft cushions first before touching any wallpaper."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(neither\s+(?:the\s+|a\s+|my\s+|our\s+)?[a-z]+(?:\s+[a-z]+)?)\s+or\b/gi)) {
        push(m[0], `${m[1]} nor`, 'Always pair "neither" with "nor", never "or" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(either\s+(?:the\s+|a\s+|my\s+|our\s+)?[a-z]+(?:\s+[a-z]+)?)\s+nor\b/gi)) {
        push(m[0], `${m[1]} or`, 'Always pair "either" with "or", never "nor" (Rule A).');
      }
      for (const m of reply.matchAll(/\b(didn['’]t|don['’]t|doesn['’]t)\s+([a-z]{2,})\s+neither\b/gi)) {
        push(m[0], `${m[1]} ${m[2]} either`, 'Avoid double negatives — use "not … either" or "neither" with a positive verb (Rule B).');
      }
      for (const m of reply.matchAll(/\b(both\s+[a-z]+s)\s+(is|was)\b/gi)) {
        push(m[0], `${m[1]} ${m[2]!.toLowerCase() === 'is' ? 'are' : 'were'}`, '"Both + plural noun" always takes a plural verb (Rule A).');
      }
    },
  },

  'day-46': {
    config: {
      lessonId: 'day-46',
      day: 46,
      topicTitle: 'Your Weekly Deadlines & Time Routine',
      goalDescription:
        'Have a 3–5 turn chat about weekly schedules and deadlines, using at least 3 Day 46 time expressions — including BOTH Rule A (at / on / in + by vs. until) AND Rule B (during + noun / while + clause / for + length) — plus 2 Day 46 vocabulary words.',
      grammarLabel: 'Time Prepositions (at/on/in, by/until, during/while/for)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("at / on / in" or "by / until") AND Rule B ("during + noun", "while + subject + verb", or "for + length of time").',
      vocabTarget: 2,
      vocabHints: ['submit', 'finalize', 'renew', 'agenda', 'slot', 'quarter', 'rearrange', 'overdue', 'extension', 'allocate'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Right on schedule today! See you in Day 47!',
    },
    vocabRules: [
      { label: 'submit', rx: /\bsubmit(?:s|ted|ting)?\b/i },
      { label: 'finalize', rx: /\bfinaliz(?:e|es|ed|ing)\b/i },
      { label: 'renew', rx: /\brenew(?:s|ed|ing)?\b/i },
      { label: 'agenda', rx: /\bagendas?\b/i },
      { label: 'slot', rx: /\bslots?\b/i },
      { label: 'quarter', rx: /\bquarters?\b/i },
      { label: 'rearrange', rx: /\brearrang(?:e|es|ed|ing)\b/i },
      { label: 'overdue', rx: /\boverdue\b/i },
      { label: 'extension', rx: /\bextensions?\b/i },
      { label: 'allocate', rx: /\ballocat(?:e|es|ed|ing)\b/i },
    ],
    allGrammarRx:
      /\b(?:at\s+(?:\d{1,2}(?::\d{2})?|noon|midnight|night|five|six|seven|eight|nine|ten|eleven|twelve)\b|on\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekdays?|weekends?)s?\b|in\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|winter|spring|summer|fall|autumn|the\s+(?:morning|afternoon|evening)|20\d\d)\b|by\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|tomorrow|\d{1,2}(?::\d{2})?|five|six|nine|ten|the\s+end)\b|(?<!submit\s+[a-z]+\s+)(?<!finalize\s+[a-z]+\s+)until\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|\d{1,2}(?::\d{2})?|five|six|seven|eight|nine|ten)\b|during\s+(?:the\s+|a\s+|my\s+|our\s+|this\s+|busy\s+)?(?!I\b|we\b|you\b|he\b|she\b|they\b)[a-z]{3,}\b|while\s+(?:I|you|we|they|he|she|it|(?:my|our|the)\s+[a-z]+)\s+[a-z]{2,}\b|for\s+(?:a|an|one|two|three|four|five|ten|fifteen|twenty|thirty|forty|forty-five|fifty|sixty|\d+|half\s+an|several)\s+(?:minutes?|hours?|days?|weeks?|months?)\b)/gi,
    ruleARx:
      /\b(?:at\s+(?:\d{1,2}(?::\d{2})?|noon|midnight|night|five|six|seven|eight|nine|ten|eleven|twelve)\b|on\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekdays?|weekends?)s?\b|in\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|winter|spring|summer|fall|autumn|the\s+(?:morning|afternoon|evening)|20\d\d)\b|by\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|tomorrow|\d{1,2}(?::\d{2})?|five|six|nine|ten|the\s+end)\b|(?<!submit\s+[a-z]+\s+)(?<!finalize\s+[a-z]+\s+)until\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|\d{1,2}(?::\d{2})?|five|six|seven|eight|nine|ten)\b)/i,
    ruleBRx:
      /\b(?:during\s+(?:the\s+|a\s+|my\s+|our\s+|this\s+|busy\s+)?(?!I\b|we\b|you\b|he\b|she\b|they\b)[a-z]{3,}\b|while\s+(?:I|you|we|they|he|she|it|(?:my|our|the)\s+[a-z]+)\s+[a-z]{2,}\b|for\s+(?:a|an|one|two|three|four|five|ten|fifteen|twenty|thirty|forty|forty-five|fifty|sixty|\d+|half\s+an|several)\s+(?:minutes?|hours?|days?|weeks?|months?)\b)/i,
    summaryUnit: 'time preposition expression',
    completionSuggestion:
      '"On Mondays I allocate forty minutes for my agenda, submit reports by Thursday at five, and review notes while coffee brews!"',
    shortReplyPrompt:
      'Good start! Try a full sentence with "by / until" or "during / while / for" about your weekly schedule.',
    shortReplySuggestion:
      'Try: "I submit my weekly summary by Friday at noon, and our office stays open until six."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice schedule! Even when you make time for ${interest}, add a "during + noun", "while + subject + verb", or "for + duration" phrase—or a sharp "by / until" cutoff!`
          : 'Nice schedule! Now add a "during + noun", "while + subject + verb", or "for + length of time" phrase alongside "at / on / in / by / until"!',
        tip: 'Try: "During a busy quarter, I check my calendar while I drink tea and allocate focus time for thirty minutes."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When a busy quarter squeezes your time for ${interest}, do you rearrange an afternoon slot or ask for a short extension so nothing turns overdue?`
          : 'How do you keep your agenda smooth—do you allocate an early slot to finalize tasks, or ever rearrange meetings to avoid overdue items?',
        tip: 'Try: "On Tuesdays I allocate an early slot to finalize my agenda so I never need an extension."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `When do you usually protect time on weekends to unwind with ${interest}—in the morning or until early evening?`
          : 'One last check: what routine do you stick to during busy weeks so you always renew your energy by Friday?',
        tip: 'Try: "During busy weeks I step outside for twenty minutes at noon so I finish strong by Friday."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(submit|finalize|finish|deliver|send|renew)\s+((?:(?:the|my|our|a|an)\s+)?(?:[a-z]+\s+){1,3})until\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|five|six|nine|ten|\d{1,2})\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${m[2]}by ${m[3]}`,
          'Use "by" (not "until") for a deadline that finishes on or before a cutoff (Rule A).',
        );
      }
      for (const m of reply.matchAll(
        /\b(wait|stay\s+open|stays\s+open|work)\s+(here\s+)?by\s+(five|six|seven|eight|nine|ten|noon|midnight|\d{1,2}(?::\d{2})?)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${m[2] ?? ''}until ${m[3]}`,
          'Use "until" (not "by") for an action or state that continues up to a time (Rule A).',
        );
      }
      for (const m of reply.matchAll(/\bduring\s+(I|you|we|they|he|she)\s+([a-z]{2,})\b/gi)) {
        push(m[0], `while ${m[1]} ${m[2]}`, 'Use "while + subject + verb" before a clause — "during" takes a noun (Rule B).');
      }
      for (const m of reply.matchAll(/\bfor\s+the\s+(meeting|class|quarter|session|check-in|flight|shift)\b/gi)) {
        push(m[0], `during the ${m[1]}`, 'Use "during + event noun" rather than "for" when naming an event (Rule B).');
      }
    },
  },

  'day-47': {
    config: {
      lessonId: 'day-47',
      day: 47,
      topicTitle: 'How You Practice a Practical Skill or Sport',
      goalDescription:
        'Have a 3–5 turn chat describing how you cook, play a sport, or practice a hands-on skill, using at least 3 Day 47 forms — including BOTH Rule A (manner adverbs after verb + object, plus "fast") AND Rule B (tricky pairs: good/well, hard/hardly, late/lately) — plus 2 Day 47 vocabulary words.',
      grammarLabel: 'Manner Adverbs, Word Order & Tricky Pairs (well / hard / hardly / lately / fast)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (a manner adverb placed cleanly after verb + object, or "fast") AND Rule B (tricky pairs: well, hard/hardly, or late/lately).',
      vocabTarget: 2,
      vocabHints: ['slice', 'whisk', 'knead', 'sprinkle', 'sprint', 'dribble', 'serve', 'nimble', 'crisp', 'grip'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You handled every adverb cleanly and well! See you in Day 48!',
    },
    vocabRules: [
      { label: 'slice', rx: /\bslic(?:e|es|ed|ing)\b/i },
      { label: 'whisk', rx: /\bwhisk(?:s|ed|ing)?\b/i },
      { label: 'knead', rx: /\bknead(?:s|ed|ing)?\b/i },
      { label: 'sprinkle', rx: /\bsprinkl(?:e|es|ed|ing)\b/i },
      { label: 'sprint', rx: /\bsprint(?:s|ed|ing)?\b/i },
      { label: 'dribble', rx: /\bdribbl(?:e|es|ed|ing)\b/i },
      { label: 'serve', rx: /\bserv(?:e|es|ed|ing)\b/i },
      { label: 'nimble', rx: /\bnimble\b/i },
      { label: 'crisp', rx: /\bcrisp\b/i },
      { label: 'grip', rx: /\bgrips?\b/i },
    ],
    allGrammarRx:
      /\b(?:evenly|smoothly|cleanly|lightly|carefully|steadily|gently|quietly|quickly|slowly|calmly|clearly|neatly|properly|easily|firmly)\b|\b(?:move|moves|moved|run|runs|ran|sprint|sprints|sprinted|dribble|dribbles|work|works|worked)\s+fast\b|\b(?:bakes?|cooks?|plays?|serves?|performs?|works?|handles?|writes?|speaks?|runs?)\s+(?:very\s+|remarkably\s+|really\s+|quite\s+|pretty\s+)?well\b|\b(?:trains?|trained|works?|worked|practices?|practiced|tries?|tried|studies?|studied)\s+hard\b|\bhardly\s+(?:ever\s+)?[a-z]{2,}\b|\blately\b|\b(?:arrives?|arrived|comes?|came|works?|worked|stays?|stayed)\s+late\b/gi,
    ruleARx:
      /\b(?:evenly|smoothly|cleanly|lightly|carefully|steadily|gently|quietly|quickly|slowly|calmly|clearly|neatly|properly|easily|firmly)\b|\b(?:move|moves|moved|run|runs|ran|sprint|sprints|sprinted|dribble|dribbles|work|works|worked)\s+fast\b/i,
    ruleBRx:
      /\b(?:bakes?|cooks?|plays?|serves?|performs?|works?|handles?|writes?|speaks?|runs?)\s+(?:very\s+|remarkably\s+|really\s+|quite\s+|pretty\s+)?well\b|\b(?:trains?|trained|works?|worked|practices?|practiced|tries?|tried|studies?|studied)\s+hard\b|\bhardly\s+(?:ever\s+)?[a-z]{2,}\b|\blately\b|\b(?:arrives?|arrived|comes?|came|works?|worked|stays?|stayed)\s+late\b/i,
    summaryUnit: 'manner adverb / tricky-pair form',
    completionSuggestion:
      '"Lately I have been working hard in the kitchen—I whisk the batter smoothly, slice fruit evenly, and hardly ever rush!"',
    shortReplyPrompt:
      'Good start! Describe how you do a hands-on skill using a manner adverb ("smoothly / evenly / fast") and "well / hard / hardly / lately".',
    shortReplySuggestion:
      'Try: "Lately I train hard on weekends, keep a relaxed grip, and sprint fast so I serve well."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice technique! Connecting that to ${interest}, add one tricky pair ("work hard", "hardly ever", "lately", or "perform well") alongside a clean manner adverb!`
          : 'Nice technique! Now include one tricky pair ("work hard", "hardly ever", "lately", or "bake/play well") alongside a manner adverb placed after the object!',
        tip: 'Try: "Lately I practice hard every week, so I handle the ball cleanly and hardly ever miss a serve."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `Whether in the kitchen or during ${interest}, do you prefer to whisk or knead slowly for a crisp result, or stay nimble with a relaxed grip and sprint fast?`
          : 'Tell me one concrete detail: do you slice and whisk ingredients for a crisp crust, or dribble, serve, and sprint with a nimble grip?',
        tip: 'Try: "I knead the dough steadily and sprinkle salt lightly so the crust bakes crisp and well."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `What is one habit you’ve practiced lately in ${interest} that feels much smoother now than when you first started?`
          : 'What small step in your favorite kitchen or sports routine do you hardly ever rush anymore?',
        tip: 'Try: "I hardly ever rush warming up now—moving smoothly helps me perform well every time."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bfastly\b/gi)) {
        push(m[0], 'fast', '"Fast" is already an adverb — never add "-ly" (Rule A).');
      }
      for (const m of reply.matchAll(
        /\b(cooks?|bakes?|plays?|serves?|performs?|speaks?|writes?|dribbles?|skates?|swims?)\s+(very\s+|really\s+|pretty\s+|so\s+)?good\b/gi,
      )) {
        push(m[0], `${m[1]} ${m[2] ?? ''}well`, 'After an action verb, use the adverb "well" instead of "good" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(trained|worked|practiced|studied|trains?|works?|practices?)\s+hardly\b/gi)) {
        push(m[0], `${m[1]} hard`, '"Hard" means with strong effort; "hardly" means "almost not at all" (Rule B).');
      }
      for (const m of reply.matchAll(
        /\b(slices?|whisk(?:s|ed)?|knead(?:s|ed)?|sprinkl(?:e|es|ed)|dribbl(?:e|es|ed))\s+(evenly|smoothly|cleanly|lightly|carefully|gently)\s+(the\s+[a-z]+|[a-z]{3,})\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${m[3]} ${m[2]}`,
          `Place the manner adverb AFTER the verb and direct object: "${m[1]} ${m[3]} ${m[2]}" (Rule A).`,
        );
      }
    },
  },

  'day-48': {
    config: {
      lessonId: 'day-48',
      day: 48,
      topicTitle: 'Everyday Weather Rules & Tomorrow’s Forecast',
      goalDescription:
        'Have a 3–5 turn chat contrasting always-true weather/nature facts with tomorrow’s specific plan, using at least 3 Day 48 sentences — including BOTH Rule A (Zero Conditional: If / When / Whenever + Present Simple, Present Simple) AND Rule B (First Conditional: If + Present Simple, will + verb) — plus 2 Day 48 vocabulary words.',
      grammarLabel: 'Zero Conditional vs. First Conditional & when vs. if',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (Zero Conditional: Present Simple + Present Simple for always-true facts) AND Rule B (First Conditional: If + Present Simple, will + verb for one specific future plan).',
      vocabTarget: 2,
      vocabHints: ['melt', 'evaporate', 'condense', 'shrink', 'frost', 'humid', 'breeze', 'boil', 'float', 'absorb'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Crisp conditionals for every forecast! See you in Day 49!',
    },
    vocabRules: [
      { label: 'melt', rx: /\bmelt(?:s|ed|ing)?\b/i },
      { label: 'evaporate', rx: /\bevaporat(?:e|es|ed|ing)\b/i },
      { label: 'condense', rx: /\bcondens(?:e|es|ed|ing)\b/i },
      { label: 'shrink', rx: /\b(?:shrink|shrinks|shrank|shrinking)\b/i },
      { label: 'frost', rx: /\bfrost\b/i },
      { label: 'humid', rx: /\bhumid\b/i },
      { label: 'breeze', rx: /\bbreezes?\b/i },
      { label: 'boil', rx: /\bboil(?:s|ed|ing)?\b/i },
      { label: 'float', rx: /\bfloat(?:s|ed|ing)?\b/i },
      { label: 'absorb', rx: /\babsorb(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx:
      /\bwhenever\s+(?![^.!?,]{0,30}\bwill\b)[^.!?,]{3,45}?,\s*(?![^.!?\n]{0,30}\b(?:will|won['’]t|['’]ll)\b)[a-z]+(?:\s+[a-z]+){1,4}\b|\b(?:if|when)\s+(?![^.!?,]{0,30}\bwill\b)[^.!?,]{3,45}?\b(?:freezes?|melts?|boils?|evaporates?|condenses?|shrinks?|floats?|absorbs?|heats?|hits?|touches?|drops?|rises?|gets?|reaches?|turns?)\b[^.!?,]{0,25},\s*(?![^.!?\n]{0,30}\b(?:will|won['’]t|['’]ll)\b)[a-z]+(?:\s+[a-z]+){1,4}\b|\bif\s+(?![^.!?,]{0,30}\bwill\b)[^.!?,]{3,45}?,\s*[^.!?;]{0,25}?\b(?:will|won['’]t|['’]ll)\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\bwhenever\s+(?![^.!?,]{0,30}\bwill\b)[^.!?,]{3,45}?,\s*(?![^.!?\n]{0,30}\b(?:will|won['’]t|['’]ll)\b)[a-z]+(?:\s+[a-z]+){1,4}\b|\b(?:if|when)\s+(?![^.!?,]{0,30}\bwill\b)[^.!?,]{3,45}?\b(?:freezes?|melts?|boils?|evaporates?|condenses?|shrinks?|floats?|absorbs?|heats?|hits?|touches?|drops?|rises?|gets?|reaches?|turns?)\b[^.!?,]{0,25},\s*(?![^.!?\n]{0,30}\b(?:will|won['’]t|['’]ll)\b)[a-z]+(?:\s+[a-z]+){1,4}\b/i,
    ruleBRx: /\bif\s+(?![^.!?,]{0,30}\bwill\b)[^.!?,]{3,45}?,\s*[^.!?;]{0,25}?\b(?:will|won['’]t|['’]ll)\s+[a-z]{2,}\b/i,
    summaryUnit: 'Zero / First Conditional sentence',
    completionSuggestion:
      '"Whenever sunlight hits overnight frost, it melts fast; if a chilly breeze arrives tomorrow, I will wear a warm jacket!"',
    shortReplyPrompt:
      'Good start! Try a full Zero Conditional ("Whenever…, Present Simple") or First Conditional ("If…, I will…").',
    shortReplySuggestion:
      'Try: "Whenever water boils in a pot, steam condenses on cold glass; if it gets humid tomorrow, I will open the vents."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice science! Now add the other conditional—for instance, if the weather shifts before your ${interest} plans tomorrow, what WILL you do (First Conditional), OR share a 100% always-true Zero Conditional fact!`
          : 'Nice! Now contrast it with the other conditional: share a specific plan for tomorrow with "If + Present Simple, I will…" OR an always-true Zero Conditional fact with "Whenever + Present Simple, Present Simple"!',
        tip: 'Try: "If a cool breeze arrives tomorrow afternoon, I will bring a sweater and walk along the park."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When you’re outdoors enjoying ${interest}, how do frost, humid air, or a sudden breeze affect your gear—or what melts and evaporates fastest?`
          : 'Share another weather or kitchen rule using words like frost, melt, evaporate, condense, boil, float, or absorb!',
        tip: 'Try: "When bright sunlight hits dark stone tiles, they absorb heat and morning frost melts quickly."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `One last forecast question: if tomorrow turns sunny and calm with a light breeze, will you spend time on ${interest} outdoors?`
          : 'One last check: when morning frost melts and puddles evaporate on a bright day, how does your daily routine change?',
        tip: 'Try: "Whenever morning frost melts early, I enjoy a crisp walk; if it stays sunny tomorrow, I will eat lunch outside."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(if|when|whenever)\s+(I|you|we|they|he|she|it|water|frost|steam|ice|(?:the|a|an|my|our)\s+[a-z]+)\s+will\s+([a-z]{2,})\b/gi,
      )) {
        const conj = presentForSubject(m[2]!, m[3]!);
        push(
          m[0],
          `${m[1]} ${m[2]} ${conj}`,
          `Never put "will" inside an if/when/whenever clause — use Present Simple ("${m[1]} ${m[2]} ${conj}") (Rule A/B).`,
        );
      }
      for (const m of reply.matchAll(/\bwhen\s+you\s+(win|lose|miss)\s+(tomorrow|tonight|next\s+[a-z]+)\b/gi)) {
        push(m[0], `if you ${m[1]} ${m[2]}`, 'Use "if" (not "when") for an uncertain future outcome (Rule B).');
      }
    },
  },

  'day-49': {
    config: {
      lessonId: 'day-49',
      day: 49,
      topicTitle: 'Comparing Two Items & Replacing Worn Gear',
      goalDescription:
        'Have a 3–5 turn Week 7 Finale chat comparing two everyday items or pieces of gear, using at least 3 Day 49 reference forms — including BOTH Rule A (one / ones replacing repeated countable nouns) AND Rule B (another / other / the other / others) — plus 2 Day 49 vocabulary words.',
      grammarLabel: 'Reference Words (one / ones & another / other / the other / others)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("a durable one" / "the metal ones") AND Rule B ("another + singular", "other + plural", "the other", or standalone "others").',
      vocabTarget: 2,
      vocabHints: ['strap', 'buckle', 'latch', 'cord', 'charger', 'hinge', 'durable', 'sturdy', 'warranty', 'exchange'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Brilliant work finishing Week 7! See you in the Week 7 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'strap', rx: /\bstraps?\b/i },
      { label: 'buckle', rx: /\bbuckles?\b/i },
      { label: 'latch', rx: /\blatch(?:es)?\b/i },
      { label: 'cord', rx: /\bcords?\b/i },
      { label: 'charger', rx: /\bchargers?\b/i },
      { label: 'hinge', rx: /\bhinges?\b/i },
      { label: 'durable', rx: /\bdurable\b/i },
      { label: 'sturdy', rx: /\bsturd(?:y|ier|iest)\b/i },
      { label: 'warranty', rx: /\bwarrant(?:y|ies)\b/i },
      { label: 'exchange', rx: /\bexchang(?:e|es|ed|ing)\b/i },
    ],
    allGrammarRx:
      /\b(?:a|an|the|this|that|my|our)\s+(?:[a-z]+\s+){1,2}one\b|\b(?:the|these|those|my|our)\s+(?:[a-z]+\s+){1,2}ones\b|\b(?:durable|sturdy|metal|steel|plastic|braided|cheaper|better|older|newer|stronger|sturdier|other)\s+ones?\b|\banother\s+(?!ones\b|[a-z]+s\b)[a-z]{3,}\b|\bthe\s+other\b|\bother\s+[a-z]{3,}\b|\bothers\s+(?!chargers|straps|buckles|latches|cords|hinges|shoppers|people|items|tools|bottles)[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:a|an|the|this|that|my|our)\s+(?:[a-z]+\s+){1,2}one\b|\b(?:the|these|those|my|our)\s+(?:[a-z]+\s+){1,2}ones\b|\b(?:durable|sturdy|metal|steel|plastic|braided|cheaper|better|older|newer|stronger|sturdier)\s+ones?\b/i,
    ruleBRx:
      /\banother\s+(?!ones\b|[a-z]+s\b)[a-z]{3,}\b|\bthe\s+other\b|\bother\s+[a-z]{3,}\b|\bothers\s+(?!chargers|straps|buckles|latches|cords|hinges|shoppers|people|items|tools|bottles)[a-z]{2,}\b/i,
    summaryUnit: 'reference form',
    completionSuggestion:
      '"One charger had a frayed cord and the other had a loose latch, so I exchanged it under warranty for a sturdy braided one!"',
    shortReplyPrompt:
      'Good start! Compare two items without repeating the noun—use "a sturdy one / the metal ones" and "another / the other / others".',
    shortReplySuggestion:
      'Try: "I skipped the thin plastic strap and picked a durable steel one, while others prefer padded ones."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Good comparison! Thinking about tools or gear for ${interest}, add BOTH "one / ones" AND "another / the other / others" cleanly!`
          : 'Good comparison! Now pair BOTH Rule A ("a sturdy one / the aluminum ones") AND Rule B ("another / the other / others")!',
        tip: 'Try: "Instead of buying another fragile charger, I got a durable one; some people toss old ones, while others repair them."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When a buckle, strap, cord, or hinge wears out on gear you use for ${interest}, do you check the warranty to exchange it or fix it yourself?`
          : 'When a charger cord, bag strap, or box latch breaks, do you exchange it under warranty or hunt for a sturdier replacement?',
        tip: 'Try: "When the hinge on my case broke, I used the warranty to exchange it for a durable metal one."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Final Week 7 question: what is one sturdy item for ${interest} that has outlasted all the other ones you owned?`
          : 'Final Week 7 question: what is one durable everyday tool you own that beats all the cheaper ones?',
        tip: 'Try: "My steel thermos outlasted every plastic one—some friends buy another bottle every year, while others choose sturdy ones."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\banother\s+(straps|buckles|latches|cords|chargers|hinges|bottles|bags|tools|items|models|shoes|pairs|ones)\b/gi,
      )) {
        push(m[0], `other ${m[1]}`, '"Another" only goes with a singular noun — use "other" before plural nouns (Rule B).');
      }
      for (const m of reply.matchAll(
        /\b(the\s+)?others\s+(charger|chargers|strap|straps|buckle|buckles|latch|latches|cord|cords|hinge|hinges|shoppers|people|tools|items|bottle|bottles)\b/gi,
      )) {
        push(m[0], `${m[1] ?? ''}other ${m[2]}`, '"Others" stands alone as a pronoun — use "other" before a noun (Rule B).');
      }
      for (const m of reply.matchAll(/\b(these|those)\s+([a-z]+\s+)?one\b/gi)) {
        push(m[0], `${m[1]} ${m[2] ?? ''}ones`, `Pair plural "${m[1]}" with plural "ones" (Rule A).`);
      }
      for (const m of reply.matchAll(/\b(water|milk|coffee|advice|information|luggage)\s*,\s*a\s+([a-z]+)\s+one\b/gi)) {
        push(m[0], `${m[2]} ${m[1]}`, `Never use "a … one" to replace an uncountable noun like "${m[1]}" (Rule A).`);
      }
    },
  },

  'day-50': {
    config: {
      lessonId: 'day-50',
      day: 50,
      topicTitle: 'Helping Out, Errands & Daily Teamwork',
      goalDescription:
        'Have a 3–5 turn chat about weekly errands, chores, and favors, using at least 3 Day 50 collocations — including BOTH Rule A (make a plan / decision / effort / mistake / excuse / mess) AND Rule B (do a favor / chores / research / laundry, or take a break / have a chat) — plus 2 Day 50 vocabulary words.',
      grammarLabel: 'make vs. do & Core Verb Collocations (take / have)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("make a plan / decision / mistake / effort / mess") AND Rule B ("do a favor / chores / research / laundry", or "take a break / have a chat").',
      vocabTarget: 2,
      vocabHints: ['chore', 'favor', 'research', 'mistake', 'excuse', 'laundry', 'mess', 'inventory', 'pharmacy', 'tidy'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You made real progress and did great work today! See you in Day 51!',
    },
    vocabRules: [
      { label: 'chore', rx: /\bchores?\b/i },
      { label: 'favor', rx: /\bfavors?\b/i },
      { label: 'research', rx: /\bresearch\b/i },
      { label: 'mistake', rx: /\bmistakes?\b/i },
      { label: 'excuse', rx: /\bexcuses?\b/i },
      { label: 'laundry', rx: /\blaundry\b/i },
      { label: 'mess', rx: /\bmess(?:es)?\b/i },
      { label: 'inventory', rx: /\binventor(?:y|ies)\b/i },
      { label: 'pharmacy', rx: /\bpharmac(?:y|ies)\b/i },
      { label: 'tidy', rx: /\btid(?:y|ies|ied|ying)\b/i },
    ],
    allGrammarRx:
      /\b(?:make|makes|made|making)\s+(?:(?:a|an|the|my|our)\s+)?(?:(?:quick|simple|clear|small|big|huge|real)\s+)?(?:plans?|decisions?|efforts?|mistakes?|excuses?|mess(?:es)?|progress|changes?|lists?)\b|\b(?:do|does|did|doing|done)\s+(?:(?:me|you|him|her|us|them|my\s+[a-z]+|a\s+[a-z]+)\s+)?(?:(?:a|the|my|our|some)\s+)?(?:(?:quick|heavy|weekly|morning|small|big|huge)\s+)?(?:favors?|chores?|research|laundry|work|best|homework|errands?|dishes)\b|\b(?:take|takes|took|taking)\s+(?:a\s+)?(?:(?:short|quick)\s+)?(?:breaks?|notes?)\b|\b(?:have|has|had|having)\s+(?:a\s+)?(?:(?:warm|quick|good)\s+)?(?:chats?|laughs?)\b/gi,
    ruleARx:
      /\b(?:make|makes|made|making)\s+(?:(?:a|an|the|my|our)\s+)?(?:(?:quick|simple|clear|small|big|huge|real)\s+)?(?:plans?|decisions?|efforts?|mistakes?|excuses?|mess(?:es)?|progress|changes?|lists?)\b/i,
    ruleBRx:
      /\b(?:do|does|did|doing|done)\s+(?:(?:me|you|him|her|us|them|my\s+[a-z]+|a\s+[a-z]+)\s+)?(?:(?:a|the|my|our|some)\s+)?(?:(?:quick|heavy|weekly|morning|small|big|huge)\s+)?(?:favors?|chores?|research|laundry|work|best|homework|errands?|dishes)\b|\b(?:take|takes|took|taking)\s+(?:a\s+)?(?:(?:short|quick)\s+)?(?:breaks?|notes?)\b|\b(?:have|has|had|having)\s+(?:a\s+)?(?:(?:warm|quick|good)\s+)?(?:chats?|laughs?)\b/i,
    summaryUnit: 'verb collocation',
    completionSuggestion:
      '"Every Saturday I make a simple plan, do the laundry and weekly chores, and take a break to have a warm chat!"',
    shortReplyPrompt:
      'Good start! Try a full sentence combining a "make" phrase ("make a plan/effort") with "do" ("do chores/a favor") or "take a break".',
    shortReplySuggestion:
      'Try: "Before running errands, I make a quick plan, do the laundry, and sometimes do my neighbor a favor."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice teamwork! Before diving into ${interest} on a weekend, pair a "make" collocation ("make a plan / decision") with a "do / take / have" collocation ("do chores / take a break / have a chat")!`
          : 'Nice teamwork! Now pair BOTH sides: use a "make" collocation ("make a plan / mistake / effort") alongside a "do / take / have" phrase ("do a favor / do research / take a break")!',
        tip: 'Try: "I did quick research on pharmacy hours, made a clear plan, and took a short break afterward."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When errands pile up before ${interest}, do you tidy up a mess right away, check your inventory, or stop by the pharmacy as a favor for someone?`
          : 'Which weekly chore feels easiest to finish—folding laundry, keeping shelves tidy, checking inventory, or doing a quick pharmacy favor?',
        tip: 'Try: "I do the laundry first, keep my desk tidy, and never make an excuse to skip a quick pharmacy favor."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Once your chores are done and you take a break for ${interest}, who do you love having a warm chat or a good laugh with?`
          : 'When someone makes a small mistake while helping you out, how do you keep things calm and have a laugh about it?',
        tip: 'Try: "If anyone makes a mistake or makes a mess, we tidy up together, take a break, and have a good laugh."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(do|does|did|doing)\s+((?:a|an|the|my|our)\s+(?:[a-z]+\s+)?)?(mistakes?|plans?|decisions?|excuses?|mess(?:es)?|efforts?)\b/gi,
      )) {
        const makeMap: Record<string, string> = { do: 'make', does: 'makes', did: 'made', doing: 'making' };
        const fixed = makeMap[m[1]!.toLowerCase()] ?? 'make';
        push(m[0], `${fixed} ${m[2] ?? ''}${m[3]}`, `Use "${fixed}" (not "${m[1]}") with "${m[3]}" (Rule A).`);
      }
      for (const m of reply.matchAll(
        /\b(make|makes|made|making)\s+((?:me|you|him|her|us|them)\s+)?((?:a|the|my|our|some|quick|online)\s+)?(favors?|research|chores?|laundry|homework)\b/gi,
      )) {
        const doMap: Record<string, string> = { make: 'do', makes: 'does', made: 'did', making: 'doing' };
        const fixed = doMap[m[1]!.toLowerCase()] ?? 'do';
        push(
          m[0],
          `${fixed} ${m[2] ?? ''}${m[3] ?? ''}${m[4]}`,
          `Use "${fixed}" (not "${m[1]}") with "${m[4]}" (Rule B).`,
        );
      }
      for (const m of reply.matchAll(/\b(make|makes|made)\s+(a\s+(?:short\s+|quick\s+)?)?break\b/gi)) {
        const takeMap: Record<string, string> = { make: 'take', makes: 'takes', made: 'took' };
        const fixed = takeMap[m[1]!.toLowerCase()] ?? 'take';
        push(m[0], `${fixed} ${m[2] ?? 'a '}break`, 'Collocation tip: say "take a break", not "make a break" (Rule B).');
      }
    },
  },

  'day-51': {
    config: {
      lessonId: 'day-51',
      day: 51,
      topicTitle: 'Teams, Strengths & What You Are Proud Of',
      goalDescription:
        'Have a 3–5 turn chat about your strengths, interests, and team roles, using at least 3 Day 51 adjective + preposition pairs — including BOTH Rule A (good at / interested in / excited about / proud of / tired of / fond of / capable of) AND Rule B (different from / similar to / responsible for / ready for / eager for / kind to / strict with) — plus 2 Day 51 vocabulary words.',
      grammarLabel: 'Adjective + Preposition Pairs (at/in/about/of & from/to/for/with)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (good at / interested in / excited about / proud of / capable of) AND Rule B (different from / similar to / responsible for / ready for / strict with).',
      vocabTarget: 2,
      vocabHints: ['responsible', 'interested', 'similar', 'different', 'eager', 'capable', 'fond', 'strict', 'rookie', 'teammate'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You should be proud of your accuracy today! See you in Day 52!',
    },
    vocabRules: [
      { label: 'responsible', rx: /\bresponsible\b/i },
      { label: 'interested', rx: /\binterested\b/i },
      { label: 'similar', rx: /\bsimilar\b/i },
      { label: 'different', rx: /\bdifferent\b/i },
      { label: 'eager', rx: /\beager\b/i },
      { label: 'capable', rx: /\bcapable\b/i },
      { label: 'fond', rx: /\bfond\b/i },
      { label: 'strict', rx: /\bstrict\b/i },
      { label: 'rookie', rx: /\brookies?\b/i },
      { label: 'teammate', rx: /\bteammates?\b/i },
    ],
    allGrammarRx:
      /\b(?:(?:good|bad|great)\s+at|interested\s+in|excited\s+about|(?:proud|tired|afraid|fond|capable)\s+of|different\s+from|(?:similar|kind|polite|friendly)\s+to|(?:responsible|ready|eager|famous)\s+for|(?:strict|patient|pleased|happy)\s+with)\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:(?:good|bad|great)\s+at|interested\s+in|excited\s+about|(?:proud|tired|afraid|fond|capable)\s+of)\s+[a-z]{2,}\b/i,
    ruleBRx:
      /\b(?:different\s+from|(?:similar|kind|polite|friendly)\s+to|(?:responsible|ready|eager|famous)\s+for|(?:strict|patient|pleased|happy)\s+with)\s+[a-z]{2,}\b/i,
    summaryUnit: 'adjective + preposition pair',
    completionSuggestion:
      '"I am deeply interested in mentoring every rookie, responsible for team planning, and proud of how capable our teammates are!"',
    shortReplyPrompt:
      'Good start! Share a full sentence using exact pairs like "good at", "interested in", "proud of", "different from", or "responsible for".',
    shortReplySuggestion:
      'Try: "I am genuinely interested in my hobby, responsible for organizing our group, and proud of my teammates."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Awesome! Thinking about ${interest}, pair one comparison or duty phrase ("different from", "similar to", "responsible for", or "eager for") with a skill/feeling pair ("good at", "proud of", "interested in")!`
          : 'Awesome! Now add a Rule B pair ("different from", "similar to", "responsible for", "ready for", or "strict with") alongside a Rule A pair!',
        tip: 'Try: "My role today is very different from my first year—now I am responsible for guiding rookies and proud of their progress."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When a new rookie joins a ${interest} group, are you fond of coaching teammates gently or fairly strict with the rules?`
          : 'Do you feel fond of welcoming a rookie teammate, and what makes a team truly capable of handling a big challenge?',
        tip: 'Try: "I am fond of helping each rookie teammate feel capable of tackling drills, while staying strict with safety."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `What upcoming milestone in ${interest} are you most eager for or excited about right now?`
          : 'What is one skill you are already good at, and one new goal you feel eager for next?',
        tip: 'Try: "I am proud of staying consistent, and I feel eager for our next team showcase."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(good|bad)\s+in\b/gi)) {
        push(m[0], `${m[1]} at`, `Pair "${m[1]}" with "at" for skills and activities (Rule A).`);
      }
      for (const m of reply.matchAll(/\bproud\s+for\b/gi)) {
        push(m[0], 'proud of', 'Always say "proud of", never "proud for" (Rule A).');
      }
      for (const m of reply.matchAll(/\bdifferent\s+of\b/gi)) {
        push(m[0], 'different from', 'Use "different from", never "different of" (Rule B).');
      }
      for (const m of reply.matchAll(/\bresponsible\s+of\b/gi)) {
        push(m[0], 'responsible for', 'Use "responsible for" a duty or task, never "responsible of" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(interested|capable|fond|tired|afraid)\s+to\s+([a-z]{2,})\b/gi)) {
        const prep = m[1]!.toLowerCase() === 'interested' ? 'in' : 'of';
        push(
          m[0],
          `${m[1]} ${prep} ${toGerund(m[2]!)}`,
          `Pair "${m[1]}" with "${prep}" + verb-ing: "${m[1]} ${prep} ${toGerund(m[2]!)}" (Rule A).`,
        );
      }
    },
  },

  'day-52': {
    config: {
      lessonId: 'day-52',
      day: 52,
      topicTitle: 'Staying Prompt & Managing Bookings',
      goalDescription:
        'Have a 3–5 turn chat about commuting and staying on schedule, using at least 3 Day 52 patterns — including BOTH Rule A (depend on / rely on / wait for / listen to / belong to / agree with) AND Rule B (apologize for + -ing / insist on + -ing, OR clean zero-prep discuss / call / enter / answer) — plus 2 Day 52 vocabulary words.',
      grammarLabel: 'Verb + Preposition Pairs, Prep + -ing & Zero-Prep Verbs',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (depend on / rely on / wait for / listen to / belong to / agree with) AND Rule B (apologize for + -ing / insist on + -ing, or zero-prep discuss / call / enter).',
      vocabTarget: 2,
      vocabHints: ['depend', 'headset', 'booking', 'prompt', 'rely', 'insist', 'reconfirm', 'vanpool', 'traffic', 'update'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You can rely on your grammar instincts now! See you in Day 53!',
    },
    vocabRules: [
      { label: 'depend', rx: /\bdepend(?:s|ed|ing)?\b/i },
      { label: 'headset', rx: /\bheadsets?\b/i },
      { label: 'booking', rx: /\bbookings?\b/i },
      { label: 'prompt', rx: /\bprompt(?:ly)?\b/i },
      { label: 'rely', rx: /\brel(?:y|ies|ied|ying)\b/i },
      { label: 'insist', rx: /\binsist(?:s|ed|ing)?\b/i },
      { label: 'reconfirm', rx: /\breconfirm(?:s|ed|ing)?\b/i },
      { label: 'vanpool', rx: /\bvanpools?\b/i },
      { label: 'traffic', rx: /\btraffic\b/i },
      { label: 'update', rx: /\bupdates?\b|\bupdat(?:ed|ing)\b/i },
    ],
    allGrammarRx:
      /\b(?:depend(?:s|ed|ing)?\s+on|rel(?:y|ies|ied|ying)\s+on|wait(?:s|ed|ing)?\s+for|belong(?:s|ed|ing)?\s+to|listen(?:s|ed|ing)?\s+to|agree(?:s|d|ing)?\s+with|appl(?:y|ies|ied|ying)\s+for)\s+[a-z]{2,}\b|\b(?:apologiz(?:e|es|ed|ing)\s+for|insist(?:s|ed|ing)?\s+on)\s+[a-z]{3,}ing\b|\b(?:discuss(?:es|ed|ing)?|call(?:s|ed|ing)?|enter(?:s|ed|ing)?|answer(?:s|ed|ing)?)\s+(?!about\b|to\b|into\b)(?:the\s+|my\s+|our\s+|a\s+|an\s+)?[a-z]{3,}\b/gi,
    ruleARx:
      /\b(?:depend(?:s|ed|ing)?\s+on|rel(?:y|ies|ied|ying)\s+on|wait(?:s|ed|ing)?\s+for|belong(?:s|ed|ing)?\s+to|listen(?:s|ed|ing)?\s+to|agree(?:s|d|ing)?\s+with|appl(?:y|ies|ied|ying)\s+for)\s+[a-z]{2,}\b/i,
    ruleBRx:
      /\b(?:apologiz(?:e|es|ed|ing)\s+for|insist(?:s|ed|ing)?\s+on)\s+[a-z]{3,}ing\b|\b(?:discuss(?:es|ed|ing)?|call(?:s|ed|ing)?|enter(?:s|ed|ing)?|answer(?:s|ed|ing)?)\s+(?!about\b|to\b|into\b)(?:the\s+|my\s+|our\s+|a\s+|an\s+)?[a-z]{3,}\b/i,
    summaryUnit: 'verb + preposition pattern',
    completionSuggestion:
      '"My timing depends on bridge traffic, so I rely on our prompt vanpool, call the clinic early, and apologize for arriving late!"',
    shortReplyPrompt:
      'Good start! Try a full sentence with "depend on / rely on / listen to" plus "apologize for + -ing" or clean "call / discuss".',
    shortReplySuggestion:
      'Try: "My commute depends on traffic, so I insist on checking updates early and call the office if I run late."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Good point! When traffic slows you down on the way to ${interest}, add a "prep + -ing" phrase ("apologize for arriving / insist on checking") or a clean zero-prep verb ("call the desk / discuss the route")!`
          : 'Good point! Now add a Rule B form: "apologize for + -ing", "insist on + -ing", or a clean zero-prep verb like "call the clinic / discuss the timing"!',
        tip: 'Try: "I always call the office right away, apologize for arriving late, and insist on reconfirming my booking."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `Before heading to a ${interest} event, do you rely on traffic updates, reconfirm your booking, or listen through a headset while waiting for a prompt ride?`
          : 'Do you rely on traffic updates or a prompt vanpool to reach bookings on time, and do you ever reconfirm times beforehand?',
        tip: 'Try: "I rely on live traffic updates through my headset and reconfirm every booking so I stay prompt."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Do you agree with friends who insist on arriving fifteen minutes early for ${interest}, or do you prefer cutting it close?`
          : 'Do you agree with organizers who insist on reconfirming appointments a day ahead so nobody waits long?',
        tip: 'Try: "I totally agree with them—insisting on a quick update helps everyone stay prompt."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(depend(?:s|ed|ing)?|rel(?:y|ies|ied|ying))\s+of\b/gi)) {
        push(m[0], `${m[1]} on`, `Always pair "${m[1]}" with "on", never "of" (Rule A).`);
      }
      for (const m of reply.matchAll(/\b(discuss(?:es|ed|ing)?)\s+about\b/gi)) {
        push(m[0], m[1]!, '"Discuss" takes a direct object with NO "about" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(call(?:s|ed|ing)?)\s+to\s+(the\s+[a-z]+|my\s+[a-z]+|him|her|them|me|us)\b/gi)) {
        push(m[0], `${m[1]} ${m[2]}`, '"Call" takes a direct object with NO "to" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(enter(?:s|ed|ing)?)\s+into\s+(the\s+[a-z]+|a\s+[a-z]+)\b/gi)) {
        push(m[0], `${m[1]} ${m[2]}`, '"Enter" a physical space takes NO "into" (Rule B).');
      }
      for (const m of reply.matchAll(/\blisten\s+(?!to\b)(the\s+[a-z]+|my\s+[a-z]+|music|updates?)\b/gi)) {
        push(m[0], `listen to ${m[1]}`, 'Always include "to" after "listen" before an object (Rule A).');
      }
      for (const m of reply.matchAll(/\b(apologiz(?:e|es|ed|ing)\s+for|insist(?:s|ed|ing)?\s+on)\s+to\s+([a-z]{2,})\b/gi)) {
        push(
          m[0],
          `${m[1]} ${toGerund(m[2]!)}`,
          `Use verb-ing after a preposition: "${m[1]} ${toGerund(m[2]!)}" (Rule B).`,
        );
      }
    },
  },

  'day-53': {
    config: {
      lessonId: 'day-53',
      day: 53,
      topicTitle: 'Describing a Favorite Park Walk or Route',
      goalDescription:
        'Have a 3–5 turn chat guiding someone along a favorite park walk or neighborhood route, using at least 3 Day 53 prepositions — including BOTH Rule A (static place: in / on / at) AND Rule B (movement: into / out of / through / across / along / toward) — plus 2 Day 53 vocabulary words.',
      grammarLabel: 'Place (in / on / at) & Movement Prepositions (into / through / across / along / toward)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (static place: "at the fountain / on the wall / in the shade") AND Rule B (movement: "along / across / through / into / out of / toward").',
      vocabTarget: 2,
      vocabHints: ['footbridge', 'meadow', 'greenhouse', 'pathway', 'tunnel', 'fountain', 'riverbank', 'orchard', 'pond', 'shade'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You guided that walk vividly every step of the way! See you in Day 54!',
    },
    vocabRules: [
      { label: 'footbridge', rx: /\bfootbridges?\b/i },
      { label: 'meadow', rx: /\bmeadows?\b/i },
      { label: 'greenhouse', rx: /\bgreenhouses?\b/i },
      { label: 'pathway', rx: /\bpathways?\b/i },
      { label: 'tunnel', rx: /\btunnels?\b/i },
      { label: 'fountain', rx: /\bfountains?\b/i },
      { label: 'riverbank', rx: /\briverbanks?\b/i },
      { label: 'orchard', rx: /\borchards?\b/i },
      { label: 'pond', rx: /\bponds?\b/i },
      { label: 'shade', rx: /\bshade\b/i },
    ],
    allGrammarRx:
      /\b(?:in\s+(?:the\s+|a\s+)?(?:shade|pond|greenhouse|park|garden|city|meadow|orchard|neighborhood|town)|on\s+(?:the\s+|a\s+|low\s+)?(?:wall|walls|bench|bridge|footbridge|boardwalk|pathway|path|street|avenue|[A-Z][a-z]+\s+(?:Street|Avenue|Road))|at\s+(?:the\s+)?(?:stone\s+)?(?:fountain|archway|entrance|gate|corner|park|pond|bridge|trailhead)|(?:into|out\s+of|through|across|along|toward)\s+(?:the\s+|a\s+|an\s+|our\s+)?(?:[a-z]+\s+)?(?:footbridge|bridge|meadow|greenhouse|pathway|path|tunnel|fountain|riverbank|river|orchard|pond|shade|park|street|woods|wind|garden|gate|field))\b/gi,
    ruleARx:
      /\b(?:in\s+(?:the\s+|a\s+)?(?:shade|pond|greenhouse|park|garden|city|meadow|orchard|neighborhood|town)|on\s+(?:the\s+|a\s+|low\s+)?(?:wall|walls|bench|bridge|footbridge|boardwalk|pathway|path|street|avenue|[A-Z][a-z]+\s+(?:Street|Avenue|Road))|at\s+(?:the\s+)?(?:stone\s+)?(?:fountain|archway|entrance|gate|corner|park|pond|bridge|trailhead))\b/i,
    ruleBRx:
      /\b(?:into|out\s+of|through|across|along|toward)\s+(?:the\s+|a\s+|an\s+|our\s+)?(?:[a-z]+\s+)?(?:footbridge|bridge|meadow|greenhouse|pathway|path|tunnel|fountain|riverbank|river|orchard|pond|shade|park|street|woods|wind|garden|gate|field)\b/i,
    summaryUnit: 'place / movement preposition',
    completionSuggestion:
      '"We meet at the stone fountain, stroll along the riverbank, walk across the footbridge, and step into the warm greenhouse!"',
    shortReplyPrompt:
      'Good start! Describe a walk using static "in / on / at" AND movement words like "along / across / through / into".',
    shortReplySuggestion:
      'Try: "I meet friends at the fountain, walk along the riverbank, and head across the footbridge into the meadow."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice route! Picture strolling there while chatting about ${interest}—pair a static spot ("at the fountain / in the shade") with a movement path ("through the tunnel / across the footbridge / along the riverbank")!`
          : 'Nice route! Now pair BOTH a static location ("at the fountain / in the shade / on the wall") AND a movement path ("along / across / through / into / toward")!',
        tip: 'Try: "We meet at the stone fountain, walk through a short brick tunnel, and rest in the shade by the pond."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If you stopped to sketch or relax with ${interest} along the way, would you pause in the shade by a duck pond, step into a glass greenhouse, or wander toward an orchard?`
          : 'Which landmark makes a walk unforgettable for you—a timber footbridge, a wildflower meadow, a glass greenhouse, or a quiet duck pond?',
        tip: 'Try: "On cool days we step out of the wind and into the glass greenhouse beside the pond, then walk toward the orchard."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `At the end of your walk, where is your favorite spot on the pathway to sit and enjoy ${interest}?`
          : 'Where do you usually finish your route—resting in the shade by the pond or strolling back across the footbridge?',
        tip: 'Try: "We rest in the shade beside the pond before walking back across the footbridge toward home."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(meet|greet|wait|gather)(\s+(?:me|us|them|friends?))?\s+on\s+the\s+(fountain|entrance|archway|gate)\b/gi)) {
        push(m[0], `${m[1]}${m[2] ?? ''} at the ${m[3]}`, `Use "at" for an exact meeting point like "at the ${m[3]}" (Rule A).`);
      }
      for (const m of reply.matchAll(
        /\b(walk(?:s|ed|ing)?|go(?:es|ing)?|went|pass(?:es|ed|ing)?|head(?:s|ed|ing)?)\s+across\s+((?:the|a)\s+(?:[a-z]+\s+)?tunnel)\b/gi,
      )) {
        push(m[0], `${m[1]} through ${m[2]}`, 'Use "through" (not "across") when passing inside a 3D tunnel (Rule B).');
      }
      for (const m of reply.matchAll(
        /\b(step(?:s|ped|ping)?|walk(?:s|ed|ing)?)\s+in\s+((?:the|a)\s+(?:[a-z]+\s+)?greenhouse)\b/gi,
      )) {
        push(m[0], `${m[1]} into ${m[2]}`, 'Use "into" (not static "in") for entering movement (Rule B).');
      }
      for (const m of reply.matchAll(
        /\b(stroll(?:s|ed|ing)?|walk(?:s|ed|ing)?|jog(?:s|ged|ging)?)\s+through\s+(the\s+(?:[a-z]+\s+)?riverbank|the\s+(?:[a-z]+\s+)?pathway)\b/gi,
      )) {
        push(m[0], `${m[1]} along ${m[2]}`, 'Use "along" when following a line like a riverbank or pathway (Rule B).');
      }
    },
  },

  'day-54': {
    config: {
      lessonId: 'day-54',
      day: 54,
      topicTitle: 'Learning Together & Sharing Tools',
      goalDescription:
        'Have a 3–5 turn chat about studying together or sharing tools, using at least 3 Day 54 verb-object patterns — including BOTH Rule A (explain/describe/introduce … to [person] OR suggest + -ing / that-clause) AND Rule B (borrow from / lend to OR bring here / take there) — plus 2 Day 54 vocabulary words.',
      grammarLabel: 'Tricky Verb Objects (explain…to, suggest + -ing, borrow/lend, bring/take)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("explain/describe … to me" or "suggest + -ing / that-clause") AND Rule B ("borrow … from / lend … to" or "bring here / take home").',
      vocabTarget: 2,
      vocabHints: ['lend', 'suggest', 'describe', 'introduce', 'tutor', 'outline', 'worksheet', 'sandpaper', 'clamp', 'pliers'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You explained every pattern clearly today! See you in Day 55!',
    },
    vocabRules: [
      { label: 'lend', rx: /\b(?:lend(?:s|ing)?|lent)\b/i },
      { label: 'suggest', rx: /\bsuggest(?:s|ed|ing)?\b/i },
      { label: 'describe', rx: /\bdescrib(?:e|es|ed|ing)\b/i },
      { label: 'introduce', rx: /\bintroduc(?:e|es|ed|ing)\b/i },
      { label: 'tutor', rx: /\btutor(?:s|ed|ing)?\b/i },
      { label: 'outline', rx: /\boutlines?\b/i },
      { label: 'worksheet', rx: /\bworksheets?\b/i },
      { label: 'sandpaper', rx: /\bsandpaper\b/i },
      { label: 'clamp', rx: /\bclamps?\b/i },
      { label: 'pliers', rx: /\bpliers\b/i },
    ],
    allGrammarRx:
      /\b(?:explain(?:s|ed|ing)?|describ(?:e|es|ed|ing)|introduc(?:e|es|ed|ing))\s+(?!me\b|him\b|her\b|them\b|us\b)[^.!?,]{2,35}?\bto\s+(?:me|you|him|her|us|them|[a-z]+)\b|\bsuggest(?:s|ed|ing)?\s+(?:[a-z]{3,}ing|that\s+[a-z]{2,})\b|\bborrow(?:s|ed|ing)?\s+[^.!?,]{2,35}?\bfrom\b|\b(?:lend(?:s|ing)?|lent)\s+(?:me|you|him|her|us|them|[a-z]+\s+[^.!?,]{0,20}\bto)\b|\b(?:bring(?:s|ing)?|brought)\s+[^.!?,]{2,35}?\b(?:here|back)\b|\b(?:take|takes|took|taking)\s+[^.!?,]{2,35}?\b(?:home|there|away|with)\b/gi,
    ruleARx:
      /\b(?:explain(?:s|ed|ing)?|describ(?:e|es|ed|ing)|introduc(?:e|es|ed|ing))\s+(?!me\b|him\b|her\b|them\b|us\b)[^.!?,]{2,35}?\bto\s+(?:me|you|him|her|us|them|[a-z]+)\b|\bsuggest(?:s|ed|ing)?\s+(?:[a-z]{3,}ing|that\s+[a-z]{2,})\b/i,
    ruleBRx:
      /\bborrow(?:s|ed|ing)?\s+[^.!?,]{2,35}?\bfrom\b|\b(?:lend(?:s|ing)?|lent)\s+(?:me|you|him|her|us|them|[a-z]+\s+[^.!?,]{0,20}\bto)\b|\b(?:bring(?:s|ing)?|brought)\s+[^.!?,]{2,35}?\b(?:here|back)\b|\b(?:take|takes|took|taking)\s+[^.!?,]{2,35}?\b(?:home|there|away|with)\b/i,
    summaryUnit: 'verb-object pattern',
    completionSuggestion:
      '"When a friend borrows tools from me, I explain each step to them, suggest making an outline, and lend them spare clamps!"',
    shortReplyPrompt:
      'Good start! Try a full sentence with "explain … to me", "suggest + -ing", and "borrow from / lend to" or "bring here / take home".',
    shortReplySuggestion:
      'Try: "I explain the worksheet to my friend, suggest making a short outline, and lend them my spare notes."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Helpful tip! When you share books or gear for ${interest}, add the other side—use "borrow from / lend to / bring here / take home" OR "explain … to + person / suggest + -ing"!`
          : 'Helpful tip! Now include BOTH Rule A ("explain … to me" / "suggest + -ing") AND Rule B ("borrow from / lend to" or "bring here / take home")!',
        tip: 'Try: "Last weekend I borrowed pliers and a clamp from my neighbor, and he suggested using fine sandpaper first."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If you were tutoring a newcomer in ${interest}, would you describe a worksheet or outline to them, or lend them practical tools like clamps, pliers, or sandpaper?`
          : 'Do you prefer to tutor a friend using a clean outline and worksheet, or lend hands-on tools like clamps, pliers, and sandpaper?',
        tip: 'Try: "When I tutor a friend, I introduce them to a clear outline and lend them my clean worksheet to take home."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `When a friend asks to borrow your favorite ${interest} guide, what single tip do you always suggest trying first?`
          : 'When someone brings a tricky project here for help, what simple habit do you always suggest trying before they take it home?',
        tip: 'Try: "I always ask them to bring their outline here, explain the hard part to me, and suggest practicing one step at a time."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(explain(?:s|ed|ing)?|describ(?:e|es|ed|ing))\s+(me|him|her|them|us)\s+(the\s+[a-z]+|this\s+[a-z]+|that\s+[a-z]+|my\s+[a-z]+|each\s+[a-z]+|it)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${m[3]} to ${m[2]}`,
          `Never put a person directly after "${m[1]}" — say "${m[1]} ${m[3]} to ${m[2]}" (Rule A).`,
        );
      }
      for (const m of reply.matchAll(/\b(suggest(?:s|ed|ing)?)\s+(me|him|her|them|us|you)\s+to\s+([a-z]{2,})\b/gi)) {
        push(
          m[0],
          `${m[1]} ${toGerund(m[3]!)}`,
          `Never use "suggest + person + to" — use "${m[1]} ${toGerund(m[3]!)}" or "${m[1]} that ${m[2]} ${m[3]}" (Rule A).`,
        );
      }
      for (const m of reply.matchAll(/\bborrow\s+(me|him|her|them|us)\s+(a|an|the|your|some)\s+([a-z]+)\b/gi)) {
        push(m[0], `lend ${m[1]} ${m[2]} ${m[3]}`, 'Use "lend" to give temporarily — you "borrow FROM" someone (Rule B).');
      }
      for (const m of reply.matchAll(/\btake\s+(your\s+[a-z]+|the\s+[a-z]+|my\s+[a-z]+)\s+here\b/gi)) {
        push(m[0], `bring ${m[1]} here`, 'Use "bring" for movement toward HERE, and "take" for away to THERE (Rule B).');
      }
    },
  },

  'day-55': {
    config: {
      lessonId: 'day-55',
      day: 55,
      topicTitle: 'Local Festivals, Markets & Contests',
      goalDescription:
        'Have a 3–5 turn chat about a neighborhood fair, market, or contest, using at least 3 Day 55 determiners — including BOTH Rule A (all / every / each / the whole) AND Rule B (most / most of / none of) — plus 2 Day 55 vocabulary words.',
      grammarLabel: 'Whole-Group Determiners (all / every / each / the whole & most / most of / none of)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("all / every / each + singular / the whole") AND Rule B ("most + noun", "most of + the/my/them", or "none of + the/them").',
      vocabTarget: 2,
      vocabHints: ['crust', 'filling', 'judge', 'entry', 'ribbon', 'stall', 'vendor', 'canopy', 'contestant', 'sample'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Every single detail was spot on today! See you in Day 56!',
    },
    vocabRules: [
      { label: 'crust', rx: /\bcrusts?\b/i },
      { label: 'filling', rx: /\bfillings?\b/i },
      { label: 'judge', rx: /\bjudg(?:e|es|ed|ing)\b/i },
      { label: 'entry', rx: /\bentr(?:y|ies)\b/i },
      { label: 'ribbon', rx: /\bribbons?\b/i },
      { label: 'stall', rx: /\bstalls?\b/i },
      { label: 'vendor', rx: /\bvendors?\b/i },
      { label: 'canopy', rx: /\bcanop(?:y|ies)\b/i },
      { label: 'contestant', rx: /\bcontestants?\b/i },
      { label: 'sample', rx: /\bsamples?\b/i },
    ],
    allGrammarRx:
      /\b(?:all\s+(?:the\s+)?[a-z]{3,}|(?:every|each)\s+(?!stalls\b|vendors\b|judges\b|contestants\b|entries\b|booths\b|people\b|canopies\b|pies\b)[a-z]{3,}|(?:the|my|our|a)\s+whole\s+[a-z]{3,}|most\s+(?!of\s+(?:people|bakers|visitors|fairgoers|guests|vendors|judges|contestants)\b)(?:of\s+(?:the|my|our|these|those|them|us)\b|[a-z]{3,})|none\s+of\s+(?:the|my|our|these|those|them|us)\b)/gi,
    ruleARx:
      /\b(?:all\s+(?:the\s+)?[a-z]{3,}|(?:every|each)\s+(?!stalls\b|vendors\b|judges\b|contestants\b|entries\b|booths\b|people\b|canopies\b|pies\b)[a-z]{3,}|(?:the|my|our|a)\s+whole\s+[a-z]{3,})\b/i,
    ruleBRx:
      /\b(?:most\s+(?!of\s+(?:people|bakers|visitors|fairgoers|guests|vendors|judges|contestants)\b)(?:of\s+(?:the|my|our|these|those|them|us)\b|[a-z]{3,})|none\s+of\s+(?:the|my|our|these|those|them|us)\b)/i,
    summaryUnit: 'whole-group determiner',
    completionSuggestion:
      '"Every stall along the whole block offered a free sample, most visitors loved the flaky crust, and none of the entries tasted dry!"',
    shortReplyPrompt:
      'Good start! Describe a fair or market with "every / each / the whole" AND "most / most of / none of".',
    shortReplySuggestion:
      'Try: "Every vendor opened under a white canopy across the whole street, and none of the booths ran out of samples."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Lively scene! Imagine a local festival celebrating ${interest}—pair "every / each / the whole" with general "most" or specific "most of / none of"!`
          : 'Lively scene! Now pair BOTH Rule A ("every / each + singular" or "the whole + noun") AND Rule B ("most + noun" or "most of / none of the…")!',
        tip: 'Try: "Most fairgoers grabbed a free sample, and most of the canopies stayed busy until sunset."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `At a weekend fair with booths for ${interest}, did every vendor offer a free sample under a canopy, or did judges award a ribbon to each contestant?`
          : 'At your favorite market or contest, what caught your eye most—a flaky pie crust and berry filling, friendly vendor stalls, or judges awarding a ribbon?',
        tip: 'Try: "Each contestant brought a crisp crust and rich filling for the judges, and every stall handed out a tasty sample."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `If you could organize a neighborhood fair focused on ${interest}, would you decorate the whole street so none of the visitors left bored?`
          : 'Looking back on that fair, what made the whole afternoon so memorable for most visitors?',
        tip: 'Try: "All the volunteers kept the whole block cheerful, and none of the guests wanted to leave early."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(every|each)\s+(stalls|vendors|judges|contestants|entries|booths|canopies|samples|ribbons|pies|tables|days)\b/gi,
      )) {
        const sing = SINGULAR_NOUN[m[2]!.toLowerCase()] ?? m[2]!.slice(0, -1);
        push(m[0], `${m[1]} ${sing}`, `"${m[1]}" always takes a SINGULAR noun: "${m[1]} ${sing}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\bwhole\s+(the|my|our)\s+([a-z]{3,})\b/gi)) {
        push(m[0], `${m[1]} whole ${m[2]}`, `Put "${m[1]}" BEFORE "whole": "${m[1]} whole ${m[2]}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\bmost\s+of\s+(people|bakers|visitors|fairgoers|guests|vendors|judges|contestants)\b/gi)) {
        push(m[0], `most ${m[1]}`, `For general groups with no "the/my/these", drop "of": "most ${m[1]}" (Rule B).`);
      }
      for (const m of reply.matchAll(/\bnone\s+(pie|pies|booth|booths|stall|stalls|entry|entries|vendor|vendors|canopy|canopies)\b/gi)) {
        const w = m[1]!.toLowerCase();
        const plur = PLURAL_NOUN[w] ?? w;
        push(m[0], `none of the ${plur}`, `Use "none of the + plural" (or "no + noun"), never "none ${m[1]}" (Rule B).`);
      }
    },
  },

  'day-56': {
    config: {
      lessonId: 'day-56',
      day: 56,
      topicTitle: 'Courteous Requests & Warm Hospitality',
      goalDescription:
        'Role-play a courteous 3–5 turn Week 8 Finale exchange at a hotel or café, using at least 3 Day 56 forms — including BOTH Rule A (Would you mind + -ing / if I + past, Could I possibly…?, I was wondering if…) AND Rule B (Would you like…?, Would you care to…?, Shall I…?, Let me…) — plus 2 Day 56 vocabulary words.',
      grammarLabel: 'Polite Requests (Would you mind / Could I possibly / I was wondering) & Offers',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (a softened request: "Would you mind + -ing", "Could I possibly…?", or "I was wondering if…") AND Rule B (a warm offer/invitation: "Would you like…?", "Shall I…?", "Let me…").',
      vocabTarget: 2,
      vocabHints: ['hospitality', 'reservation', 'suite', 'amenity', 'courteous', 'accommodate', 'complimentary', 'beverage', 'seating', 'checkout'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Gracious hospitality and Week 8 complete! See you in the Week 8 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'hospitality', rx: /\bhospitality\b/i },
      { label: 'reservation', rx: /\breservations?\b/i },
      { label: 'suite', rx: /\bsuites?\b/i },
      { label: 'amenity', rx: /\bamenit(?:y|ies)\b/i },
      { label: 'courteous', rx: /\bcourteous(?:ly)?\b/i },
      { label: 'accommodate', rx: /\baccommodat(?:e|es|ed|ing)\b/i },
      { label: 'complimentary', rx: /\bcomplimentary\b/i },
      { label: 'beverage', rx: /\bbeverages?\b/i },
      { label: 'seating', rx: /\bseating\b/i },
      { label: 'checkout', rx: /\bcheckouts?\b/i },
    ],
    allGrammarRx:
      /\bwould\s+you\s+mind\s+(?:(?!to\b)[a-z]{3,}ing|if\s+I\s+[a-z]{2,})\b|\bcould\s+I\s+possibly\s+[a-z]{2,}\b|\bI\s+was\s+wondering\s+if\s+(?!could\b|can\b|would\b)[a-z]+\s+(?:could|might|can|would|you|we|I)\b|\bwould\s+you\s+like\s+(?:to\s+[a-z]{2,}|(?:a|an|some|our|the)\s+[a-z]{2,})\b|\bwould\s+you\s+care\s+to\s+[a-z]{2,}\b|\b(?:shall\s+I|let\s+me)\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\bwould\s+you\s+mind\s+(?:(?!to\b)[a-z]{3,}ing|if\s+I\s+[a-z]{2,})\b|\bcould\s+I\s+possibly\s+[a-z]{2,}\b|\bI\s+was\s+wondering\s+if\s+(?!could\b|can\b|would\b)[a-z]+\s+(?:could|might|can|would|you|we|I)\b/i,
    ruleBRx:
      /\bwould\s+you\s+like\s+(?:to\s+[a-z]{2,}|(?:a|an|some|our|the)\s+[a-z]{2,})\b|\bwould\s+you\s+care\s+to\s+[a-z]{2,}\b|\b(?:shall\s+I|let\s+me)\s+[a-z]{2,}\b/i,
    summaryUnit: 'polite request or offer',
    completionSuggestion:
      '"I was wondering if we could request late checkout—and would you like a complimentary beverage while I accommodate your reservation?"',
    shortReplyPrompt:
      'Good start! Try a full courteous frame like "Would you mind waiting…?", "I was wondering if we could…", or "Would you like…?".',
    shortReplySuggestion:
      'Try: "Would you mind holding our bags by the desk, and would you like me to confirm our reservation?"',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Very gracious! Imagine welcoming guests to a boutique lounge themed around ${interest}—pair a softened request ("Would you mind + -ing / I was wondering if…") with a warm offer ("Would you like… / Shall I… / Let me…")!`
          : 'Very gracious! Now pair BOTH a softened request ("Would you mind + -ing / Could I possibly… / I was wondering if…") AND a warm offer ("Would you like… / Shall I… / Let me…")!',
        tip: 'Try: "Would you like a complimentary herbal beverage, or shall I prepare quiet patio seating for your group?"',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If you stayed at a hotel during a ${interest} trip, which courteous hospitality touch matters most—a quiet suite, flexible checkout, or a complimentary beverage?`
          : 'As a hotel host, how would you accommodate a reservation update—offering a quiet suite, patio seating, or a complimentary beverage?',
        tip: 'Try: "Let me accommodate your reservation right away—would you care to enjoy a complimentary beverage while we prepare your suite?"',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Final Week 8 check: could I possibly ask what courteous habit makes a ${interest} gathering feel truly welcoming?`
          : 'Final Week 8 check: if a guest says "Would you mind opening the window?", how do you answer warmly and offer one more amenity?',
        tip: 'Try: "Not at all! Let me open it for you—would you like another complimentary beverage or extra seating?"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(would|do)\s+you\s+mind\s+to\s+([a-z]{2,})\b/gi)) {
        push(
          m[0],
          `${m[1]} you mind ${toGerund(m[2]!)}`,
          `Always follow "Would you mind" with verb-ing: "${m[1]} you mind ${toGerund(m[2]!)}" (Rule A).`,
        );
      }
      for (const m of reply.matchAll(/\bI\s+(?:was\s+wondering|wonder)\s+if\s+(could|can|would)\s+(we|I|you)\b/gi)) {
        push(
          m[0],
          `I was wondering if ${m[2]} ${m[1]}`,
          'Keep statement word order (subject before modal) inside "I was wondering if…" (Rule A).',
        );
      }
      for (const m of reply.matchAll(/\bwould\s+you\s+like\s+(?!seating\b|parking\b|morning\b|evening\b)([a-z]{3,}ing)\b/gi)) {
        push(
          m[0],
          `would you like to ${gerundToBase(m[1]!)}`,
          `Use "would you like + to + base verb" for invitations, not -ing (Rule B).`,
        );
      }
    },
  },

  'day-57': {
    config: {
      lessonId: 'day-57',
      day: 57,
      topicTitle: 'Planning an Event So Everything Runs Smoothly',
      goalDescription:
        'Have a 3–5 turn chat about organizing a workshop, screening, or gathering, using at least 3 Day 57 linkers — including BOTH Rule A (so that + clause / in order to + base) AND Rule B (therefore / as a result / besides / as well as + noun or -ing) — plus 2 Day 57 vocabulary words.',
      grammarLabel: 'Purpose (so that / in order to), Result & Addition Linkers',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (purpose: "so that + subject + verb" or "in order to + base") AND Rule B (result/addition: "therefore", "as a result", "besides", or "as well as + noun/-ing").',
      vocabTarget: 2,
      vocabHints: ['smoothly', 'screening', 'venue', 'coordinate', 'attendee', 'supplies', 'setup', 'label', 'efficient', 'assign'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Everything ran smoothly today! See you in Day 58!',
    },
    vocabRules: [
      { label: 'smoothly', rx: /\bsmoothly\b/i },
      { label: 'screening', rx: /\bscreenings?\b/i },
      { label: 'venue', rx: /\bvenues?\b/i },
      { label: 'coordinate', rx: /\bcoordinat(?:e|es|ed|ing)\b/i },
      { label: 'attendee', rx: /\battendees?\b/i },
      { label: 'supplies', rx: /\bsupplies\b/i },
      { label: 'setup', rx: /\bsetups?\b/i },
      { label: 'label', rx: /\blabel(?:s|ed|ing|led|ling)?\b/i },
      { label: 'efficient', rx: /\befficient(?:ly)?\b/i },
      { label: 'assign', rx: /\bassign(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx:
      /\bso\s+that\s+(?:I|you|we|they|he|she|it|everyone|every\s+[a-z]+|guests?|attendees?|beginners?|the\s+[a-z]+)\s+[a-z]{2,}\b|\bin\s+order\s+(?:not\s+)?to\s+[a-z]{2,}\b|\btherefore\b|\bas\s+a\s+result\b|\b(?:besides|as\s+well\s+as)\s+(?!check\b|test\b|welcome\b|prepare\b|assign\b|label\b|serve\b|coordinate\b|organize\b|bring\b|pack\b)(?:[a-z]{3,}ing|(?:the|a|an|my|our|clear|extra|warm|fresh|free)\s+[a-z]{3,})\b/gi,
    ruleARx:
      /\bso\s+that\s+(?:I|you|we|they|he|she|it|everyone|every\s+[a-z]+|guests?|attendees?|beginners?|the\s+[a-z]+)\s+[a-z]{2,}\b|\bin\s+order\s+(?:not\s+)?to\s+[a-z]{2,}\b/i,
    ruleBRx:
      /\btherefore\b|\bas\s+a\s+result\b|\b(?:besides|as\s+well\s+as)\s+(?!check\b|test\b|welcome\b|prepare\b|assign\b|label\b|serve\b|coordinate\b|organize\b|bring\b|pack\b)(?:[a-z]{3,}ing|(?:the|a|an|my|our|clear|extra|warm|fresh|free)\s+[a-z]{3,})\b/i,
    summaryUnit: 'purpose / result / addition linker',
    completionSuggestion:
      '"I arrive at the venue early in order to test the setup so that attendees relax; as a result, the screening runs smoothly!"',
    shortReplyPrompt:
      'Good start! Connect your steps using "in order to / so that" AND "therefore / as a result / besides / as well as".',
    shortReplySuggestion:
      'Try: "I label supplies early so that guests move smoothly; as a result, our screening stays efficient."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Well organized! If you hosted a ${interest} night, connect a result or extra task using "therefore", "as a result", "besides + -ing", or "as well as + -ing" alongside "so that / in order to"!`
          : 'Well organized! Now connect BOTH a purpose ("so that / in order to") AND a result or addition ("therefore / as a result / besides + -ing / as well as + -ing")!',
        tip: 'Try: "Besides testing the audio, we assign clear roles; as a result, the whole evening runs smoothly."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `For a ${interest} meetup at a busy venue, how do you coordinate supplies, label the setup, and assign roles so every attendee feels welcome?`
          : 'Before attendees arrive at a venue, how do you coordinate the setup, label supplies, and assign tasks to keep things efficient?',
        tip: 'Try: "We arrive at the venue early in order to coordinate the setup and label every supply tray so attendees find things fast."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `What is one extra detail—besides checking the main setup—that turns a good ${interest} event into a truly efficient one?`
          : 'Besides testing equipment early, what one final check guarantees a community screening starts smoothly?',
        tip: 'Try: "As well as checking cables twice, we greet every attendee at the door; therefore, the screening starts on time."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bfor\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `in order to ${m[1]}`, 'Never write "for to + verb" — use "in order to + base verb" (Rule A).');
      }
      for (const m of reply.matchAll(/\bso\s+that\s+(find|check|get|start|run|make|keep|save|avoid|help|prepare|label)\b/gi)) {
        push(m[0], `so that we can ${m[1]}`, '"So that" needs a subject + verb clause after it (Rule A).');
      }
      for (const m of reply.matchAll(
        /\b(besides|as\s+well\s+as)\s+(check|test|welcome|prepare|assign|label|serve|coordinate|organize|bring|pack)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${toGerund(m[2]!)}`,
          `Use verb-ing after "${m[1]}": "${m[1]} ${toGerund(m[2]!)}" (Rule B).`,
        );
      }
    },
  },

  'day-58': {
    config: {
      lessonId: 'day-58',
      day: 58,
      topicTitle: 'Friendly Book & Movie Debates',
      goalDescription:
        'Have a 3–5 turn friendly debate about a book, movie, or trend, using at least 3 Day 58 forms — including BOTH Rule A (In my view / tend to / fairly / a bit / to some extent) AND Rule B (I see your point, though… / agree up to a point / Fair enough / I disagree) — plus 2 Day 58 vocabulary words.',
      grammarLabel: 'Opinion Frames, Softening Language & Polite Disagreement',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("In my view", "tend to + base", "fairly / a bit / to some extent") AND Rule B ("I see your point, though…", "up to a point", "Fair enough", or "I disagree").',
      vocabTarget: 2,
      vocabHints: ['viewpoint', 'debate', 'convincing', 'respectful', 'criticize', 'disagree', 'fairly', 'overrated', 'subtle', 'compromise'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Respectful debate and smooth phrasing today! See you in Day 59!',
    },
    vocabRules: [
      { label: 'viewpoint', rx: /\bviewpoints?\b/i },
      { label: 'debate', rx: /\bdebates?\b|\bdebat(?:ed|ing)\b/i },
      { label: 'convincing', rx: /\bconvincing\b/i },
      { label: 'respectful', rx: /\brespectful(?:ly)?\b/i },
      { label: 'criticize', rx: /\bcriticiz(?:e|es|ed|ing)\b/i },
      { label: 'disagree', rx: /\bdisagree(?:s|d|ing)?\b/i },
      { label: 'fairly', rx: /\bfairly\b/i },
      { label: 'overrated', rx: /\boverrated\b/i },
      { label: 'subtle', rx: /\bsubtle\b/i },
      { label: 'compromise', rx: /\bcompromis(?:e|es|ed|ing)\b/i },
    ],
    allGrammarRx:
      /\bin\s+my\s+view\b(?!\s*,?\s*I\s+think\b)|\btend(?:s|ed)?\s+to\s+[a-z]{2,}\b|\bto\s+some\s+extent\b|\b(?:a\s+bit|fairly|not\s+completely)\s+[a-z]{3,}\b|\bI\s+see\s+your\s+point\b|\bup\s+to\s+a\s+point\b|\bfair\s+enough\b|\b(?<!am\s|['’]m\s)I\s+(?:slightly\s+|respectfully\s+|politely\s+|completely\s+)?disagree\b/gi,
    ruleARx:
      /\bin\s+my\s+view\b(?!\s*,?\s*I\s+think\b)|\btend(?:s|ed)?\s+to\s+[a-z]{2,}\b|\bto\s+some\s+extent\b|\b(?:a\s+bit|fairly|not\s+completely)\s+[a-z]{3,}\b/i,
    ruleBRx:
      /\bI\s+see\s+your\s+point\b|\bup\s+to\s+a\s+point\b|\bfair\s+enough\b|\b(?<!am\s|['’]m\s)I\s+(?:slightly\s+|respectfully\s+|politely\s+|completely\s+)?disagree\b/i,
    summaryUnit: 'opinion / polite-disagreement form',
    completionSuggestion:
      '"I see your point, though in my view that sequel felt a bit overrated—I tend to prefer subtle stories and reach a fair compromise!"',
    shortReplyPrompt:
      'Good start! Share your viewpoint with "In my view / tend to" and bridge politely with "I see your point, though…" or "up to a point".',
    shortReplySuggestion:
      'Try: "I see your point, though I tend to find loud sequels a bit overrated and prefer subtle plots."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Interesting viewpoint! Imagine a friend claims the most famous trend in ${interest} is unbeatable—politely push back using "I see your point, though…" or "I agree up to a point, but…" alongside "In my view / tend to"!`
          : 'Interesting viewpoint! Now politely disagree with a friend who loved a hyped sequel—use "I see your point, though…" or "I agree up to a point, but…"!',
        tip: 'Try: "I agree with you up to a point, though in my view the middle felt fairly slow and not completely convincing."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `During a friendly debate about ${interest}, how do you stay respectful when you criticize an overrated idea and find a compromise?`
          : 'In a lively club debate, what keeps a respectful tone when two viewpoints disagree—softening criticism and reaching a compromise?',
        tip: 'Try: "Staying respectful helps every viewpoint feel heard even when we disagree and criticize an overrated ending."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Fair enough! What subtle quality makes a book, film, or ${interest} recommendation truly convincing to you?`
          : 'Fair enough! When friends disagree over movie night, what smart compromise tends to work best for your group?',
        tip: 'Try: "Fair enough—in my view, rotating picks is a great compromise, and I tend to love subtle, convincing stories."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bin\s+my\s+view\s*,?\s+I\s+think\b/gi)) {
        push(m[0], 'In my view,', '"In my view" already means "I think" — avoid doubling both together (Rule A).');
      }
      for (const m of reply.matchAll(/\b(I['’]m|I\s+am)\s+(completely\s+|totally\s+|slightly\s+)?(agree|disagree)\b/gi)) {
        push(m[0], `I ${m[2] ?? ''}${m[3]}`, `"${m[3]}" is a verb — never add "am" before it (Rule B).`);
      }
      for (const m of reply.matchAll(/\b(tend(?:s|ed)?)\s+([a-z]{3,}ing)\b/gi)) {
        push(m[0], `${m[1]} to ${gerundToBase(m[2]!)}`, `Always follow "tend" with "to + base verb": "${m[1]} to ${gerundToBase(m[2]!)}" (Rule A).`);
      }
    },
  },

  'day-59': {
    config: {
      lessonId: 'day-59',
      day: 59,
      topicTitle: 'Weighing a Trip or Everyday Tradeoff',
      goalDescription:
        'Have a 3–5 turn chat weighing two getaway or lifestyle options, using at least 3 Day 59 forms — including BOTH Rule A (on the one hand / on the other hand) AND Rule B ((be) worth + -ing / instead of + -ing) — plus 2 Day 59 vocabulary words.',
      grammarLabel: 'Weighing Options (on the one hand / on the other hand, worth + -ing, instead of + -ing)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("On the one hand… / On the other hand…") AND Rule B ("worth + verb-ing" or "instead of + verb-ing").',
      vocabTarget: 2,
      vocabHints: ['tradeoff', 'drawback', 'benefit', 'weigh', 'factor', 'secluded', 'practical', 'split', 'lodging', 'appeal'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Every tradeoff was well worth weighing today! See you in Day 60!',
    },
    vocabRules: [
      { label: 'tradeoff', rx: /\btradeoffs?\b/i },
      { label: 'drawback', rx: /\bdrawbacks?\b/i },
      { label: 'benefit', rx: /\bbenefits?\b/i },
      { label: 'weigh', rx: /\bweigh(?:s|ed|ing)?\b/i },
      { label: 'factor', rx: /\bfactors?\b/i },
      { label: 'secluded', rx: /\bsecluded\b/i },
      { label: 'practical', rx: /\bpractical\b/i },
      { label: 'split', rx: /\bsplit(?:s|ting)?\b/i },
      { label: 'lodging', rx: /\blodging\b/i },
      { label: 'appeal', rx: /\bappeal(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx:
      /\bon\s+the\s+one\s+hand\b|\bon\s+the\s+other\s+hand\b|\bworth\s+(?!to\b)[a-z]{3,}ing\b|\binstead\s+of\s+(?!drive\b|pay\b|book\b|cook\b|stay\b|fly\b|walk\b|rush\b|spend\b|eat\b|split\b|rent\b)[a-z]{3,}ing\b/gi,
    ruleARx: /\bon\s+the\s+one\s+hand\b|\bon\s+the\s+other\s+hand\b/i,
    ruleBRx:
      /\bworth\s+(?!to\b)[a-z]{3,}ing\b|\binstead\s+of\s+(?!drive\b|pay\b|book\b|cook\b|stay\b|fly\b|walk\b|rush\b|spend\b|eat\b|split\b|rent\b)[a-z]{3,}ing\b/i,
    summaryUnit: 'option-weighing structure',
    completionSuggestion:
      '"On the one hand, secluded lodging is peaceful; on the other hand, splitting a beach house is worth considering instead of driving far!"',
    shortReplyPrompt:
      'Good start! Weigh two sides with "On the one hand…, on the other hand…" and "worth + -ing" or "instead of + -ing".',
    shortReplySuggestion:
      'Try: "On the one hand, a secluded cabin is restful; on the other hand, the shoreline is definitely worth visiting."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Good tradeoff! Thinking about a trip or choice around ${interest}, pair "On the one hand…, on the other hand…" with "worth + -ing" or "instead of + -ing"!`
          : 'Good tradeoff! Now pair BOTH Rule A ("On the one hand…, on the other hand…") AND Rule B ("worth + -ing" or "instead of + -ing")!',
        tip: 'Try: "Instead of driving five hours, splitting larger lodging closer to the coast is definitely worth considering."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When you weigh the benefit and drawback of a ${interest} getaway, which factor matters most—secluded lodging, a practical budget, or splitting costs?`
          : 'When you weigh a trip tradeoff, which factor has the biggest appeal—secluded lodging, a clear benefit for everyone, or splitting practical costs?',
        tip: 'Try: "Splitting bigger lodging is a practical benefit, and weighing every drawback early is worth doing."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `All factors weighed, what experience connected to ${interest} is always worth saving up for instead of settling for a quick substitute?`
          : 'All things considered, what small travel upgrade is truly worth paying extra for instead of skipping?',
        tip: 'Try: "On the one hand I like staying practical, yet on the other hand a quiet view is worth paying for instead of rushing."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bin\s+(?:the\s+)?one\s+hand\b/gi)) {
        push(m[0], 'On the one hand', 'Always say "On the one hand", never "In one hand" (Rule A).');
      }
      for (const m of reply.matchAll(/\bon\s+other\s+hand\b/gi)) {
        push(m[0], 'on the other hand', 'Include "the" in the fixed phrase: "on the other hand" (Rule A).');
      }
      for (const m of reply.matchAll(/\bworth\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `worth ${toGerund(m[1]!)}`, `Always follow "worth" with verb-ing: "worth ${toGerund(m[1]!)}" (Rule B).`);
      }
      for (const m of reply.matchAll(/\binstead\s+of\s+(drive|pay|book|cook|stay|fly|walk|rush|spend|eat|split|rent)\b/gi)) {
        push(
          m[0],
          `instead of ${toGerund(m[1]!)}`,
          `Use verb-ing after "instead of": "instead of ${toGerund(m[1]!)}" (Rule B).`,
        );
      }
    },
  },

  'day-60': {
    config: {
      lessonId: 'day-60',
      day: 60,
      topicTitle: 'Tracking Habits, Bills & Everyday Numbers',
      goalDescription:
        'Have a 3–5 turn chat about a habit, commute, or monthly bill you track, using at least 3 Day 60 forms — including BOTH Rule A (twice / half as much/fast as, nearly / roughly) AND Rule B (every other + singular, increase / drop by / from…to) — plus 2 Day 60 vocabulary words.',
      grammarLabel: 'Multipliers, Approximations, Alternating Frequency & Trend Prepositions',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("twice/half as fast/much as" or "nearly / roughly + number") AND Rule B ("every other day/week" or "increased/dropped by / from X to Y").',
      vocabTarget: 2,
      vocabHints: ['roughly', 'nearly', 'average', 'rate', 'figure', 'decline', 'usage', 'peak', 'track', 'mileage'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Your numbers and trends were twice as sharp today! See you in Day 61!',
    },
    vocabRules: [
      { label: 'roughly', rx: /\broughly\b/i },
      { label: 'nearly', rx: /\bnearly\b/i },
      { label: 'average', rx: /\baverages?\b/i },
      { label: 'rate', rx: /\brates?\b/i },
      { label: 'figure', rx: /\bfigures?\b/i },
      { label: 'decline', rx: /\bdeclin(?:e|es|ed|ing)\b/i },
      { label: 'usage', rx: /\busage\b/i },
      { label: 'peak', rx: /\bpeaks?\b/i },
      { label: 'track', rx: /\btrack(?:s|ed|ing)?\b/i },
      { label: 'mileage', rx: /\bmileage\b/i },
    ],
    allGrammarRx:
      /\b(?:twice|three\s+times|half)\s+as\s+(?:fast|much|many|high|low|long|cheap|big|quick|far|often|efficient)\s+as\b|\b(?:nearly|roughly)\s+(?!around\b|about\b)(?:twice|half|\$?\d+|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|a\s+third|a\s+quarter)\b|\bevery\s+other\s+(?:day|week|morning|evening|month|weekend|night)\b|\b(?:increased?|rose|rises?|dropped?|fell|falls?|cut|declined?|grew|went\s+up|went\s+down)\s+(?:[a-z]+\s+){0,3}?(?:by\s+(?:roughly\s+|nearly\s+|more\s+than\s+)?(?:\$?\d+|half|ten|twenty|thirty|forty|fifty|a\s+quarter)|from\s+\$?\d+[^.!?]{0,15}?\bto\s+\$?\d+)\b/gi,
    ruleARx:
      /\b(?:twice|three\s+times|half)\s+as\s+(?:fast|much|many|high|low|long|cheap|big|quick|far|often|efficient)\s+as\b|\b(?:nearly|roughly)\s+(?!around\b|about\b)(?:twice|half|\$?\d+|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|a\s+third|a\s+quarter)\b/i,
    ruleBRx:
      /\bevery\s+other\s+(?:day|week|morning|evening|month|weekend|night)\b|\b(?:increased?|rose|rises?|dropped?|fell|falls?|cut|declined?|grew|went\s+up|went\s+down)\s+(?:[a-z]+\s+){0,3}?(?:by\s+(?:roughly\s+|nearly\s+|more\s+than\s+)?(?:\$?\d+|half|ten|twenty|thirty|forty|fifty|a\s+quarter)|from\s+\$?\d+[^.!?]{0,15}?\bto\s+\$?\d+)\b/i,
    summaryUnit: 'number / trend expression',
    completionSuggestion:
      '"I bike every other day so my mileage rose from 15 to 30, my fuel usage dropped by roughly 30%, and it feels twice as fast as peak traffic!"',
    shortReplyPrompt:
      'Good start! Share a real trend using "twice as … as / roughly" AND "every other day" or "increased / dropped by / from…to".',
    shortReplySuggestion:
      'Try: "I walk every other day, so my weekly mileage rose from 10 to 20 miles and my bus usage dropped by roughly half."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Great numbers! Thinking about tracking ${interest} or your bills, pair a multiplier/estimate ("twice as fast as", "roughly 25%") with "every other day" or "dropped by / rose from … to …"!`
          : 'Great numbers! Now pair BOTH Rule A ("twice as fast/much as" or "nearly / roughly") AND Rule B ("every other day/week" or "dropped by / rose from X to Y")!',
        tip: 'Try: "Since I bike every other day, my fuel usage dropped by roughly 30 percent, and the bike lane is twice as fast as peak traffic."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `Do you track an average figure or weekly rate for ${interest}—or watch your mileage and utility usage decline outside peak hours?`
          : 'What everyday figure do you love to track—your average walking mileage, utility usage outside peak rates, or a monthly savings decline?',
        tip: 'Try: "I track my average monthly usage closely so my peak electricity rate declined from 240 to 180 units."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `What steady habit—even done every other day—has made your progress in ${interest} nearly twice as strong as last year?`
          : 'What small habit change helped your monthly bill or daily routine improve by nearly 20 percent or more?',
        tip: 'Try: "Checking my budget every other week cut extra spending by roughly 25 percent—nearly twice as effective as guessing!"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(?:two\s+times|twice)\s+(faster|cheaper|higher|lower|bigger|longer|quicker|more)\s+as\b/gi)) {
        const base = COMP_TO_BASE[m[1]!.toLowerCase()] ?? m[1]!;
        push(m[0], `twice as ${base} as`, `Use the base form inside "twice as ${base} as", never "${m[1]} as" (Rule A).`);
      }
      for (const m of reply.matchAll(/\bevery\s+(?:second|other)\s+(days|weeks|months|mornings|evenings)\b/gi)) {
        push(m[0], `every other ${m[1]!.slice(0, -1)}`, 'Use "every other" + SINGULAR noun ("every other day") (Rule B).');
      }
      for (const m of reply.matchAll(/\b(nearly|roughly)\s+(?:around|about)\b/gi)) {
        push(m[0], m[1]!, `Use ONE approximation word ("${m[1]}" alone, never "${m[0]}") (Rule A).`);
      }
      for (const m of reply.matchAll(/\b(fell|dropped)\s+down\s+to\s+(\d+\s*%|(?:\d+|twenty|thirty|forty|fifty)\s+percent)\b/gi)) {
        push(m[0], `${m[1]} by ${m[2]}`, `Use "${m[1]} by ${m[2]}" to state the size of a percentage drop (Rule B).`);
      }
    },
  },

  'day-61': {
    config: {
      lessonId: 'day-61',
      day: 61,
      topicTitle: 'Clearing Up a Mix-Up Calmly',
      goalDescription:
        'Have a 3–5 turn chat role-playing or recounting a shipping, invoice, or scheduling mix-up, using at least 3 Day 61 forms — including BOTH Rule A (be supposed to / turned out to be) AND Rule B (What I meant was… / That’s not what I meant / I didn’t mean to…) — plus 2 Day 61 vocabulary words.',
      grammarLabel: 'Expected vs. Actual (supposed to / turned out to be) & Calm Clarification',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("was supposed to + base" / "turned out to be") AND Rule B ("What I meant was…", "That’s not what I meant", or "I didn’t mean to + base").',
      vocabTarget: 2,
      vocabHints: ['mix-up', 'shipment', 'damaged', 'misunderstanding', 'resolve', 'replacement', 'invoice', 'mismatched', 'reassure', 'verify'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You cleared up every mix-up calmly today! See you in Day 62!',
    },
    vocabRules: [
      { label: 'mix-up', rx: /\bmix-?ups?\b/i },
      { label: 'shipment', rx: /\bshipments?\b/i },
      { label: 'damaged', rx: /\bdamaged\b/i },
      { label: 'misunderstanding', rx: /\bmisunderstandings?\b/i },
      { label: 'resolve', rx: /\bresolv(?:e|es|ed|ing)\b/i },
      { label: 'replacement', rx: /\breplacements?\b/i },
      { label: 'invoice', rx: /\binvoices?\b/i },
      { label: 'mismatched', rx: /\bmismatched\b/i },
      { label: 'reassure', rx: /\breassur(?:e|es|ed|ing)\b/i },
      { label: 'verify', rx: /\bverif(?:y|ies|ied|ying)\b/i },
    ],
    allGrammarRx:
      /\b(?:am|is|are|was|were|['’]m|['’]s|['’]re|wasn['’]t|weren['’]t)\s+supposed\s+to\s+[a-z]{2,}\b|\bturn(?:s|ed)?\s+out\s+(?:to\s+be\s+[a-z]{2,}|(?:great|fine|well|mismatched|damaged|wrong|better|wonderful|smooth))\b|\bwhat\s+I\s+meant\s+was\b|\bthat(?:['’]s|\s+is)\s+not\s+what\s+I\s+meant\b|\bI\s+didn['’]t\s+mean\s+to\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:am|is|are|was|were|['’]m|['’]s|['’]re|wasn['’]t|weren['’]t)\s+supposed\s+to\s+[a-z]{2,}\b|\bturn(?:s|ed)?\s+out\s+(?:to\s+be\s+[a-z]{2,}|(?:great|fine|well|mismatched|damaged|wrong|better|wonderful|smooth))\b/i,
    ruleBRx:
      /\bwhat\s+I\s+meant\s+was\b|\bthat(?:['’]s|\s+is)\s+not\s+what\s+I\s+meant\b|\bI\s+didn['’]t\s+mean\s+to\s+[a-z]{2,}\b/i,
    summaryUnit: 'problem-clarifying form',
    completionSuggestion:
      '"My shipment was supposed to hold blue bowls but turned out to be mismatched—what I meant was we just need a replacement to resolve the mix-up!"',
    shortReplyPrompt:
      'Good start! Explain the mix-up using "was supposed to / turned out to be" AND "What I meant was… / I didn’t mean to…".',
    shortReplySuggestion:
      'Try: "The box was supposed to arrive Tuesday, and I didn’t mean to sound rushed—what I meant was let’s verify the invoice."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Stay calm—you’ve got this! Imagine a gear order for ${interest} got swapped: add a clarifying phrase ("What I meant was… / That’s not what I meant / I didn’t mean to…") alongside "was supposed to / turned out to be"!`
          : 'Great setup! Now add a calm clarifying phrase ("What I meant was…", "That’s not what I meant", or "I didn’t mean to + base verb") alongside "was supposed to / turned out to be"!',
        tip: 'Try: "Oh, that’s not what I meant! I didn’t mean to rush you—what I meant was we should verify the replacement."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If a shipment for ${interest} arrived damaged or mismatched, how would you verify the invoice and reassure everyone while you resolve the mix-up?`
          : 'When a shipment turns out damaged or an invoice has a misunderstanding, how do you verify the details and reassure the customer while sending a replacement?',
        tip: 'Try: "I verify the invoice right away, reassure the customer, and send a free replacement to resolve the mix-up."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Looking back on a mix-up around ${interest}, did the final outcome turn out better once everyone cleared up the misunderstanding?`
          : 'In the end, what calm phrase reassures people fastest when an order wasn’t what was supposed to arrive?',
        tip: 'Try: "Saying ‘I didn’t mean to cause a misunderstanding’ reassures everyone, and our replacement turned out to be perfect."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /(?<!\b(?:am|is|are|was|were|['’]m|['’]s|['’]re|wasn['’]t|weren['’]t)\s+)\b(it|the\s+[a-z]+|my\s+[a-z]+|they|we)\s+suppose\s+to\s+([a-z]{2,})\b/gi,
      )) {
        const subj = m[1]!;
        const be = /^(?:they|we)$/i.test(subj) ? 'were' : 'was';
        push(m[0], `${subj} ${be} supposed to ${m[2]}`, `Include "be" and "-d" in "${subj} ${be} supposed to ${m[2]}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\b(am|is|are|was|were)\s+suppose\s+to\b/gi)) {
        push(m[0], `${m[1]} supposed to`, 'Always write "supposed to" with "-d" (Rule A).');
      }
      for (const m of reply.matchAll(/\bturned\s+out\s+be\b/gi)) {
        push(m[0], 'turned out to be', 'Include "to" in "turned out to be" (Rule A).');
      }
      for (const m of reply.matchAll(/\bdidn['’]t\s+meant\s+to\b/gi)) {
        push(m[0], "didn't mean to", 'After "didn’t", keep the base verb "mean": "didn’t mean to" (Rule B).');
      }
      for (const m of reply.matchAll(/\bwhat\s+I\s+mean\s+was\b/gi)) {
        push(m[0], 'What I meant was', 'Keep both verbs in past tense: "What I meant was…" (Rule B).');
      }
    },
  },

  'day-62': {
    config: {
      lessonId: 'day-62',
      day: 62,
      topicTitle: 'Reunions, Potlucks & How Plans Turned Out',
      goalDescription:
        'Have a 3–5 turn chat about a gathering, reunion, or hangout that surprised you, using at least 3 Day 62 phrasal verbs — including BOTH Rule A (get along with / catch up with / show up / check (it) out / drop by / hang out / bring up / reach out) AND Rule B (end up + -ing / turn out) — plus 2 Day 62 vocabulary items.',
      grammarLabel: 'Conversational Phrasal Verbs (Social Connection & Unexpected Outcomes)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (social verbs: "get along with", "catch up with", "show up", "check it out", "drop by") AND Rule B (outcome verbs: "end up + -ing" or "turn out").',
      vocabTarget: 2,
      vocabHints: ['get along with', 'catch up with', 'end up', 'turn out', 'check out', 'show up', 'drop by', 'hang out', 'bring up', 'reach out'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Everything turned out wonderfully today! See you in Day 63!',
    },
    vocabRules: [
      { label: 'get along with', rx: /\b(?:get|gets|got|getting)\s+along\s+with\b/i },
      { label: 'catch up with', rx: /\b(?:catch|catches|caught|catching)\s+up\s+with\b/i },
      { label: 'end up', rx: /\bend(?:s|ed|ing)?\s+up\b/i },
      { label: 'turn out', rx: /\bturn(?:s|ed|ing)?\s+out\b/i },
      { label: 'check out', rx: /\bcheck(?:s|ed|ing)?\s+(?:[a-z]+\s+)?out\b/i },
      { label: 'show up', rx: /\bshow(?:s|ed|ing)?\s+up\b/i },
      { label: 'drop by', rx: /\bdrop(?:s|ped|ping)?\s+by\b/i },
      { label: 'hang out', rx: /\b(?:hang|hangs|hung|hanging)\s+out\b/i },
      { label: 'bring up', rx: /\b(?:bring|brings|brought|bringing)\s+(?:[a-z]+\s+)?up\b/i },
      { label: 'reach out', rx: /\breach(?:es|ed|ing)?\s+out\b/i },
    ],
    allGrammarRx:
      /\b(?:get|gets|got|getting)\s+along\s+with\s+[a-z]{2,}\b|\b(?:catch|catches|caught|catching)\s+up\s+with\s+[a-z]{2,}\b|\bshow(?:s|ed|ing)?\s+up\b|\bcheck(?:s|ed|ing)?\s+(?:it|them|that|the\s+[a-z]+|a\s+[a-z]+)\s+out\b|\bcheck(?:s|ed|ing)?\s+out\s+(?!it\b|them\b)(?:the|a|an|my|our|that)\s+[a-z]+\b|\bdrop(?:s|ped|ping)?\s+by\b|\b(?:hang|hangs|hung|hanging)\s+out\b|\b(?:bring|brings|brought|bringing)\s+(?:it|that|them\s+)?up\b|\breach(?:es|ed|ing)?\s+out\b|\bend(?:s|ed|ing)?\s+up\s+(?!to\b)(?:[a-z]{3,}ing|in\s+[a-z]+|at\s+[a-z]+)\b|\bturn(?:s|ed|ing)?\s+out\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:(?:get|gets|got|getting)\s+along\s+with\s+[a-z]{2,}|(?:catch|catches|caught|catching)\s+up\s+with\s+[a-z]{2,}|show(?:s|ed|ing)?\s+up|check(?:s|ed|ing)?\s+(?:it|them|that|the\s+[a-z]+|a\s+[a-z]+)\s+out|check(?:s|ed|ing)?\s+out\s+(?!it\b|them\b)(?:the|a|an|my|our|that)\s+[a-z]+|drop(?:s|ped|ping)?\s+by|(?:hang|hangs|hung|hanging)\s+out|(?:bring|brings|brought|bringing)\s+(?:it|that|them\s+)?up|reach(?:es|ed|ing)?\s+out)\b/i,
    ruleBRx: /\bend(?:s|ed|ing)?\s+up\s+(?!to\b)(?:[a-z]{3,}ing|in\s+[a-z]+|at\s+[a-z]+)\b|\bturn(?:s|ed|ing)?\s+out\s+[a-z]{2,}\b/i,
    summaryUnit: 'conversational phrasal verb',
    completionSuggestion:
      '"I dropped by our patio potluck to catch up with old friends, got along with everyone, and we ended up staying until midnight—it turned out awesome!"',
    shortReplyPrompt:
      'Good start! Try a full sentence with "get along with / catch up with / show up" AND "ended up + -ing / turned out".',
    shortReplySuggestion:
      'Try: "I reached out to an old friend to check out a new cafe, and we ended up talking for three hours!"',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Sounds fun! Think of a casual ${interest} hangout—add an outcome verb ("ended up + -ing" or "turned out…") alongside a social verb ("catch up with / get along with / check it out")!`
          : 'Sounds fun! Now pair BOTH a social verb ("get along with / catch up with / show up / check it out") AND an outcome verb ("ended up + -ing" or "turned out…")!',
        tip: 'Try: "We showed up early to check it out, got along with our neighbors, and ended up laughing until ten!"',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When you reach out to friends who enjoy ${interest}, do they usually drop by to hang out or bring up a new spot to check out?`
          : 'Who do you love to reach out to when you want to drop by, hang out, or catch up with recent news?',
        tip: 'Try: "I reach out to my college roommate to drop by and hang out—we always bring up old stories and catch up with each other."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Tell me about one spontaneous ${interest} plan that turned out much warmer than you first expected!`
          : 'Tell me about one casual evening where you only planned to drop by for twenty minutes, yet ended up staying for hours!',
        tip: 'Try: "I only meant to drop by briefly, yet I got along with everyone so well that we ended up chatting all evening!"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(end(?:s|ed|ing)?\s+up)\s+to\s+([a-z]{2,})\b/gi)) {
        push(
          m[0],
          `${m[1]} ${toGerund(m[2]!)}`,
          `Always follow "end up" directly with verb-ing: "${m[1]} ${toGerund(m[2]!)}" (Rule B).`,
        );
      }
      for (const m of reply.matchAll(/\b(check(?:s|ed|ing)?)\s+out\s+(it|them)\b/gi)) {
        push(m[0], `${m[1]} ${m[2]} out`, `Split "check out" around a pronoun: "${m[1]} ${m[2]} out" (Rule A).`);
      }
      for (const m of reply.matchAll(
        /\b(get(?:s|ting)?|got)\s+along\s+(?!with\b|great\b|well\b|so\b|together\b|really\b)(my|our|his|her|their|the|everyone)\b/gi,
      )) {
        push(m[0], `${m[1]} along with ${m[2]}`, 'Include "with" before a person: "get along with…" (Rule A).');
      }
      for (const m of reply.matchAll(
        /\b(catch(?:es|ing)?|caught)\s+up\s+(?!with\b|on\b|soon\b|later\b|today\b)(my|our|old|friends?|everyone|[A-Z][a-z]+)\b/gi,
      )) {
        push(m[0], `${m[1]} up with ${m[2]}`, 'Include "with" before a person: "catch up with…" (Rule A).');
      }
    },
  },

  'day-63': {
    config: {
      lessonId: 'day-63',
      day: 63,
      topicTitle: 'Telling a Funny Anecdote & Reacting Naturally',
      goalDescription:
        'Have a lively 3–5 turn Week 9 Finale anecdote swap, using at least 3 Day 63 forms — including BOTH Rule A (actually / anyway / by the way / to be honest) AND Rule B (No way! / Seriously? / You’re kidding! / That makes sense / What a relief!) — plus 2 Day 63 vocabulary words.',
      grammarLabel: 'Storytelling Discourse Markers & Natural Listener Reactions',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (flow markers: "actually", "anyway", "by the way", "to be honest") AND Rule B (listener reactions: "No way!", "Seriously?", "You’re kidding!", "That makes sense", "What a relief!").',
      vocabTarget: 2,
      vocabHints: ['actually', 'anyway', 'by the way', 'to be honest', 'no way', 'seriously', 'anecdote', 'punchline', 'sidetracked', 'react'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Fantastic storytelling to finish Week 9! See you in the Week 9 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'actually', rx: /\bactually\b/i },
      { label: 'anyway', rx: /\banyway\b/i },
      { label: 'by the way', rx: /\bby\s+the\s+way\b/i },
      { label: 'to be honest', rx: /\bto\s+be\s+honest\b/i },
      { label: 'no way', rx: /\bno\s+way\b/i },
      { label: 'seriously', rx: /\bseriously\b/i },
      { label: 'anecdote', rx: /\banecdotes?\b/i },
      { label: 'punchline', rx: /\bpunchlines?\b/i },
      { label: 'sidetracked', rx: /\bsidetracked\b/i },
      { label: 'react', rx: /\breact(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx:
      /\b(?:actually|anyway|by\s+the\s+way|to\s+be\s+honest(?!\s+with\s*,)|no\s+way|seriously|you(?:['’]re|\s+are)\s+kidding|that\s+makes\s+sense|what\s+a\s+relief)\b/gi,
    ruleARx: /\b(?:actually|anyway|by\s+the\s+way|to\s+be\s+honest(?!\s+with\s*,))\b/i,
    ruleBRx: /\b(?:no\s+way|seriously|you(?:['’]re|\s+are)\s+kidding|that\s+makes\s+sense|what\s+a\s+relief)\b/i,
    summaryUnit: 'storytelling marker / reaction',
    completionSuggestion:
      '"To be honest, I got sidetracked—anyway, actually the pie turned out great, and everyone shouted ‘No way! What a relief!’"',
    shortReplyPrompt:
      'Good start! Steer your anecdote with "To be honest / Actually / Anyway / By the way" and react with "No way! / Seriously? / What a relief!".',
    shortReplySuggestion:
      'Try: "To be honest, I panicked at first—anyway, actually it was just a raccoon, and my friend laughed, ‘No way! You’re kidding!’"',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Haha, love that twist! Now imagine I tell you my biggest ${interest} surprise turned out to be a total accident—react naturally ("No way! / Seriously? / You’re kidding! / What a relief!") and add "Anyway" or "By the way"!`
          : 'Haha, great twist! Last weekend a curious raccoon actually unzipped my snack bin at camp! React naturally with "No way! / Seriously? / You’re kidding! / What a relief!" and add a marker like "By the way" or "Anyway"!',
        tip: 'Try: "No way! Seriously? What a relief nothing broke—and by the way, I always latch my cooler now!"',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When you tell a funny ${interest} anecdote, do you ever get sidetracked before the punchline, and how do listeners usually react?`
          : 'When you share a favorite dinner anecdote, do you ever get sidetracked before the punchline—and how do friends react?',
        tip: 'Try: "To be honest, I sometimes get sidetracked mid-anecdote—anyway, friends react with ‘No way!’ at the punchline."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Final Week 9 twist: by the way, what is one funny ${interest} punchline you still laugh about today?`
          : 'Final Week 9 check: by the way, what is the funniest relief-moment anecdote you love retelling to new friends?',
        tip: 'Try: "Actually, my favorite anecdote ended with everyone shouting ‘You’re kidding! What a relief!’—that makes sense why we still laugh."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bto\s+be\s+honest\s+with(?=\s*,|\s+(?:I|we|it|my)\b)/gi)) {
        push(m[0], 'To be honest', 'Say "To be honest," OR "To be honest with you," — never stop at "To be honest with" (Rule A).');
      }
      for (const m of reply.matchAll(/\byou\s+kidding\b/gi)) {
        push(m[0], "You're kidding", 'Keep "are" in the reaction: "You’re kidding!" (Rule B).');
      }
      for (const m of reply.matchAll(/\bin\s+the\s+way\s*,/gi)) {
        push(m[0], 'By the way,', 'Use "By the way," to introduce a casual side note (Rule A).');
      }
      for (const m of reply.matchAll(/\bthat\s+make\s+sense\b/gi)) {
        push(m[0], 'That makes sense', 'Use third-person singular "makes": "That makes sense" (Rule B).');
      }
    },
  },

  'day-64': {
    config: {
      lessonId: 'day-64',
      day: 64,
      topicTitle: 'A Memory Across Past, Present & Future',
      goalDescription:
        'Have a 3–5 turn story chat weaving past, present, and future around a photo album, heirloom, or milestone, using at least 3 Day 64 tense shifts — including BOTH Rule A (Past Cont. / Past Simple / Past Perf.) AND Rule B (Present Perf. / Present Cont. / Future + time clause) — plus 2 Day 64 vocabulary words.',
      grammarLabel: 'Tense Mixing (Past Layers + Present-to-Future Bridge)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (Past Continuous "was/were -ing" or Past Perfect "had + V3") AND Rule B (Present Perfect "have/has + V3", Present Continuous, or Future "going to / will").',
      vocabTarget: 2,
      vocabHints: ['album', 'heirloom', 'reunion', 'caption', 'relative', 'chronicle', 'archive', 'faded', 'keepsake', 'pass down'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Seamless transitions across past, present, and future! See you in Day 65!',
    },
    vocabRules: [
      { label: 'album', rx: /\balbums?\b/i },
      { label: 'heirloom', rx: /\bheirlooms?\b/i },
      { label: 'reunion', rx: /\breunions?\b/i },
      { label: 'caption', rx: /\bcaptions?\b/i },
      { label: 'relative', rx: /\brelatives?\b/i },
      { label: 'chronicle', rx: /\bchronicl(?:e|es|ed|ing)\b/i },
      { label: 'archive', rx: /\barchiv(?:e|es|ed|ing)\b/i },
      { label: 'faded', rx: /\bfaded\b/i },
      { label: 'keepsake', rx: /\bkeepsakes?\b/i },
      { label: 'pass down', rx: /\bpass(?:es|ed|ing)?\s+down\b/i },
    ],
    allGrammarRx:
      /\b(?:was|were)\s+[a-z]{3,}ing\b|\bhad\s+(?:already\s+|never\s+|carefully\s+)?(?:kept|saved|written|packed|stored|collected|shared|found|given|taken|made|[a-z]{3,}ed)\b|\b(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:scanned|archived|added|collected|shared|found|kept|saved|written|made|recorded|sorted|passed|[a-z]{3,}ed)\b|\b(?:am|is|are|['’]m|['’]s|['’]re)\s+(?:currently\s+|still\s+|now\s+)?(?:going\s+to\s+[a-z]{2,}|[a-z]{3,}ing)\b|\b(?<!(?:when|as\s+soon\s+as|before|until)\s+(?:[a-z]+\s+){1,2})(?:will|['’]ll)\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:was|were)\s+[a-z]{3,}ing\b|\bhad\s+(?:already\s+|never\s+|carefully\s+)?(?:kept|saved|written|packed|stored|collected|shared|found|given|taken|made|[a-z]{3,}ed)\b/i,
    ruleBRx:
      /\b(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:scanned|archived|added|collected|shared|found|kept|saved|written|made|recorded|sorted|passed|[a-z]{3,}ed)\b|\b(?:am|is|are|['’]m|['’]s|['’]re)\s+(?:currently\s+|still\s+|now\s+)?(?:going\s+to\s+[a-z]{2,}|[a-z]{3,}ing)\b|\b(?<!(?:when|as\s+soon\s+as|before|until)\s+(?:[a-z]+\s+){1,2})(?:will|['’]ll)\s+[a-z]{2,}\b/i,
    summaryUnit: 'clean tense-lane form',
    completionSuggestion:
      '"I was sorting boxes when I found a faded album my aunt had saved; since then I have scanned sixty photos, and when our reunion starts I will share the archive!"',
    shortReplyPrompt:
      'Good start! Connect a past layer ("was …ing / had + V3") to the present ("have + V3 / am …ing") and a future step ("going to / will").',
    shortReplySuggestion:
      'Try: "I was visiting relatives when I found an heirloom they had kept; since January I have built a digital archive and next year I will pass down copies."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Wonderful story! Bridge the other time lane—maybe tying into ${interest}: add what had already happened ("was …ing / had + V3") OR what you have done since then and will do next!`
          : 'Wonderful story! Now bridge to the missing time lane: add a Past layer ("was …ing / had + V3") OR a Present-to-Future update ("Since then I have…, and when… I am going to…")!',
        tip: 'Try: "Since January I have scanned dozens of faded prints, and when our reunion begins, I am going to share our digital archive."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `If you built a family archive or keepsake album connected to ${interest}, which relative would help write each caption to pass down?`
          : 'What faded album, family heirloom, or keepsake chronicle would you most love to archive and pass down to a relative?',
        tip: 'Try: "I am adding a caption to every faded photo in our archive so we can pass down that keepsake at the reunion."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Looking ahead to your next chapter with ${interest}, when your next big milestone arrives, how will you chronicle it for the future?`
          : 'When your next family reunion begins, what keepsake story are you going to share first?',
        tip: 'Try: "When our reunion starts next summer, I will share the digital archive we have built and pass down printed albums."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(when|as\s+soon\s+as|before|until)\s+(our\s+[a-z]+|the\s+[a-z]+|it|I|we|they)\s+will\s+([a-z]{2,})\b/gi,
      )) {
        const conj = presentForSubject(m[2]!, m[3]!);
        push(
          m[0],
          `${m[1]} ${m[2]} ${conj}`,
          `Keep Present Simple inside future time clauses: "${m[1]} ${m[2]} ${conj}" (Rule B).`,
        );
      }
      for (const m of reply.matchAll(
        /\bsince\s+(january|february|march|april|may|june|july|august|september|october|november|december|last\s+[a-z]+|then|20\d\d)\s*,?\s*(I|we)\s+(scanned|collected|added|saved|sorted|archived|wrote|found)\b/gi,
      )) {
        const v3 = m[3]!.toLowerCase() === 'wrote' ? 'written' : m[3]!;
        push(
          m[0],
          `Since ${m[1]}, ${m[2]} have ${v3}`,
          `With "since + starting point", use Present Perfect ("${m[2]} have ${v3}") (Rule B).`,
        );
      }
    },
  },

  'day-65': {
    config: {
      lessonId: 'day-65',
      day: 65,
      topicTitle: 'Solving a Travel Disruption at the Ticket Counter',
      goalDescription:
        'Role-play a calm 3–5 turn ticket-counter conversation after a weather disruption, using at least 3 Day 65 forms — including BOTH Rule A (polite indirect questions / Would you mind + -ing) AND Rule B (if / unless / in case + Present Simple / transit modals) — plus 2 Day 65 vocabulary words.',
      grammarLabel: 'Travel Toolkit (Polite Indirect Questions, Conditionals & Transit Modals)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("Could you tell me / Do you know + statement order" or "Would you mind + -ing") AND Rule B ("if / unless / in case + Present Simple" or "don’t have to / should / might").',
      vocabTarget: 2,
      vocabHints: ['reroute', 'voucher', 'pier', 'minibus', 'standby', 'transfer', 'fare', 'crew', 'stranded', 'disruption'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Calm, polite travel problem-solving today! See you in Day 66!',
    },
    vocabRules: [
      { label: 'reroute', rx: /\brerout(?:e|es|ed|ing)\b/i },
      { label: 'voucher', rx: /\bvouchers?\b/i },
      { label: 'pier', rx: /\bpiers?\b/i },
      { label: 'minibus', rx: /\bminibus(?:es)?\b/i },
      { label: 'standby', rx: /\bstandby\b/i },
      { label: 'transfer', rx: /\btransfers?\b/i },
      { label: 'fare', rx: /\bfares?\b/i },
      { label: 'crew', rx: /\bcrews?\b/i },
      { label: 'stranded', rx: /\bstranded\b/i },
      { label: 'disruption', rx: /\bdisruptions?\b/i },
    ],
    allGrammarRx:
      /\b(?:could\s+you\s+tell\s+me|do\s+you\s+know)\s+(?:where|when|what|which|if|whether)\s+(?!stops\b|leaves\b|is\b|are\b|does\b|do\b|did\b)[a-z]{2,}\b|\bwould\s+you\s+mind\s+(?!to\b)[a-z]{3,}ing\b|\b(?:if|unless|in\s+case)\s+(?![^.!?,]{0,25}\bwill\b)[a-z]{2,}\b|\b(?:don['’]t|doesn['’]t|do\s+not)\s+have\s+to\s+[a-z]{2,}\b|\b(?:have\s+to|should(?:n['’]t)?|might)\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:could\s+you\s+tell\s+me|do\s+you\s+know)\s+(?:where|when|what|which|if|whether)\s+(?!stops\b|leaves\b|is\b|are\b|does\b|do\b|did\b)[a-z]{2,}\b|\bwould\s+you\s+mind\s+(?!to\b)[a-z]{3,}ing\b/i,
    ruleBRx:
      /\b(?:if|unless|in\s+case)\s+(?![^.!?,]{0,25}\bwill\b)[a-z]{2,}\b|\b(?:don['’]t|doesn['’]t|do\s+not)\s+have\s+to\s+[a-z]{2,}\b|\b(?:have\s+to|should(?:n['’]t)?|might)\s+[a-z]{2,}\b/i,
    summaryUnit: 'travel toolkit form',
    completionSuggestion:
      '"Could you tell me where the minibus stops, and would you mind checking standby? I don’t have to pay a new fare in case fog delays our transfer!"',
    shortReplyPrompt:
      'Good start! Ask politely ("Could you tell me where… / Would you mind + -ing?") and check a rule or backup plan ("if / in case / don’t have to").',
    shortReplySuggestion:
      'Try: "Could you tell me where the minibus stops, and do you know whether I have to pay another fare if fog delays our transfer?"',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Of course—let’s get you to your ${interest} trip safely! Now pair a polite question ("Could you tell me… / Would you mind checking…?") with a conditional or modal ("if / in case / don’t have to / should")!`
          : 'Of course! Now include BOTH a polite counter question ("Could you tell me… / Would you mind + -ing?") AND a backup condition or transit modal ("in case / unless / don’t have to / should")!',
        tip: 'Try: "Would you mind checking standby for me? I’ll keep my digital voucher handy in case this disruption delays my transfer."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `To make sure you aren’t stranded before your ${interest} event, do you need a meal voucher, a minibus from the south pier, or standby on the next transfer?`
          : 'Let me check the board—do you want the crew to reroute you by minibus from the pier, put you on standby, or issue a voucher so you don’t pay a second fare?',
        tip: 'Try: "Do you know whether the crew will reroute our minibus from the pier? I don’t want to feel stranded during this disruption."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Your seat is confirmed! One last check before you head to your ${interest} plans—anything else you’d like to ask about your voucher or transfer?`
          : 'Your transfer is all set—unless heavy fog returns, the minibus leaves in ten minutes. One last polite question for the desk?',
        tip: 'Try: "Could you tell me which gate the transfer boards from, and should I show my voucher to the crew?"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bwould\s+you\s+mind\s+to\s+([a-z]{2,})\b/gi)) {
        push(
          m[0],
          `would you mind ${toGerund(m[1]!)}`,
          `Use verb-ing after "would you mind": "would you mind ${toGerund(m[1]!)}" (Rule A).`,
        );
      }
      for (const m of reply.matchAll(
        /\b(could\s+you\s+tell\s+me|do\s+you\s+know)\s+(where|when)\s+(stops|leaves|departs|arrives)\s+(the\s+[a-z]+)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${m[2]} ${m[4]} ${m[3]}`,
          'Keep statement word order (subject before verb) inside indirect questions (Rule A).',
        );
      }
      for (const m of reply.matchAll(
        /\b(if|unless|in\s+case)\s+(the\s+[a-z]+|my\s+[a-z]+|it|weather|fog|snow)\s+will\s+([a-z]{2,})\b/gi,
      )) {
        const conj = presentForSubject(m[2]!, m[3]!);
        push(m[0], `${m[1]} ${m[2]} ${conj}`, 'Use Present Simple (never "will") right after "if / unless / in case" (Rule B).');
      }
      for (const m of reply.matchAll(/\byou\s+mustn['’]t\s+pay\b/gi)) {
        push(m[0], "you don't have to pay", 'When paying is unnecessary (not forbidden), use "don’t have to pay" (Rule B).');
      }
    },
  },

  'day-66': {
    config: {
      lessonId: 'day-66',
      day: 66,
      topicTitle: 'Giving a Clear Project Update',
      goalDescription:
        'Give a clear 3–5 turn project update mixing ongoing duration, passive updates, work collocations, and deadlines, using at least 3 Day 66 forms — including BOTH Rule A (Present Perfect Continuous / Passive Voice) AND Rule B (make vs. do / by vs. until) — plus 2 Day 66 vocabulary words.',
      grammarLabel: 'Project Briefing Toolkit (Pres. Perf. Cont., Passive, make/do & by/until)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("have/has been + -ing" or Passive "is being / has been / must be + V3") AND Rule B ("make changes / do research" or "by [deadline] / until [time]").',
      vocabTarget: 2,
      vocabHints: ['prototype', 'apprentice', 'showcase', 'draft', 'assemble', 'flowchart', 'calibrate', 'handoff', 'benchmark', 'troubleshoot'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Executive-level project clarity today! See you in Day 67!',
    },
    vocabRules: [
      { label: 'prototype', rx: /\bprototypes?\b/i },
      { label: 'apprentice', rx: /\bapprentices?\b/i },
      { label: 'showcase', rx: /\bshowcases?\b/i },
      { label: 'draft', rx: /\bdrafts?\b/i },
      { label: 'assemble', rx: /\bassembl(?:e|es|ed|ing)\b/i },
      { label: 'flowchart', rx: /\bflowcharts?\b/i },
      { label: 'calibrate', rx: /\bcalibrat(?:e|es|ed|ing)\b/i },
      { label: 'handoff', rx: /\bhandoffs?\b/i },
      { label: 'benchmark', rx: /\bbenchmarks?\b/i },
      { label: 'troubleshoot', rx: /\btroubleshoot(?:s|ing)?\b/i },
    ],
    allGrammarRx:
      /\b(?:have|has|['’]ve|['’]s)\s+been\s+[a-z]{3,}ing\b|\b(?:is|are|was|were)\s+(?:being\s+)?(?:tested|checked|painted|mounted|built|approved|calibrated|assembled|completed|submitted|reviewed|[a-z]{3,}ed)\b|\b(?:has|have)\s+(?:already\s+)?been\s+(?:tested|checked|approved|calibrated|assembled|completed|submitted|reviewed|[a-z]{3,}ed)\b|\b(?:must|should|will|has\s+to|have\s+to)\s+be\s+(?:tested|checked|approved|calibrated|assembled|completed|submitted|reviewed|[a-z]{3,}ed)\b|\b(?:make|makes|made|making)\s+(?:(?:a|an|the|my|our|two|some)\s+)?(?:(?:small|clean|real|quick|simple)\s+)?(?:changes?|adjustments?|edits?|flowcharts?|drafts?|progress|decisions?|plans?)\b|\b(?:do|does|did|doing)\s+(?:(?:a|an|the|my|our|some)\s+)?(?:(?:careful|thorough|full|quick)\s+)?(?:research|safety\s+checks?|safety\s+tests?|tests?|checks?|work|repairs?)\b|\bby\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|tomorrow|\d{1,2})\b|\b(?<!submit\s+(?:the\s+|our\s+)?[a-z]+\s+)until\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|six|seven|eight|nine|\d{1,2})\b/gi,
    ruleARx:
      /\b(?:have|has|['’]ve|['’]s)\s+been\s+[a-z]{3,}ing\b|\b(?:is|are|was|were)\s+(?:being\s+)?(?:tested|checked|painted|mounted|built|approved|calibrated|assembled|completed|submitted|reviewed|[a-z]{3,}ed)\b|\b(?:has|have)\s+(?:already\s+)?been\s+(?:tested|checked|approved|calibrated|assembled|completed|submitted|reviewed|[a-z]{3,}ed)\b|\b(?:must|should|will|has\s+to|have\s+to)\s+be\s+(?:tested|checked|approved|calibrated|assembled|completed|submitted|reviewed|[a-z]{3,}ed)\b/i,
    ruleBRx:
      /\b(?:make|makes|made|making)\s+(?:(?:a|an|the|my|our|two|some)\s+)?(?:(?:small|clean|real|quick|simple)\s+)?(?:changes?|adjustments?|edits?|flowcharts?|drafts?|progress|decisions?|plans?)\b|\b(?:do|does|did|doing)\s+(?:(?:a|an|the|my|our|some)\s+)?(?:(?:careful|thorough|full|quick)\s+)?(?:research|safety\s+checks?|safety\s+tests?|tests?|checks?|work|repairs?)\b|\bby\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|tomorrow|\d{1,2})\b|\b(?<!submit\s+(?:the\s+|our\s+)?[a-z]+\s+)until\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|six|seven|eight|nine|\d{1,2})\b/i,
    summaryUnit: 'project-briefing form',
    completionSuggestion:
      '"We have been assembling our prototype since Monday, the flowchart has been approved after we did careful research, and handoff finishes by Friday!"',
    shortReplyPrompt:
      'Good start! Give a full update using "have been …ing / has been + V3" AND "make adjustments / do research / by Friday / until six".',
    shortReplySuggestion:
      'Try: "We have been calibrating the prototype since Tuesday, we did a safety test, and our final draft must be approved by Friday."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Clear update! Imagine presenting a ${interest} project—add BOTH progress/passive ("have been …ing / has been checked") AND "do research / make changes / submit by Friday / stay open until six"!`
          : 'Clear update! Now add the missing side: pair Present Perfect Continuous / Passive ("have been …ing / has been checked") with "do research / make changes / by Friday / until six"!',
        tip: 'Try: "We did thorough research and made two edits to our draft—it must be submitted by Thursday while the lab stays open until seven."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `Before your ${interest} showcase, how will your team assemble the prototype, calibrate benchmarks, or troubleshoot the handoff?`
          : 'What is left before the showcase—finishing the flowchart draft, calibrating benchmarks, or doing a final apprentice handoff?',
        tip: 'Try: "Every prototype benchmark has been calibrated, and our apprentice team is ready to troubleshoot before the Friday handoff."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `One last briefing note: once this ${interest} milestone is approved by your deadline, what benchmark are you most proud of hitting?`
          : 'One last briefing check: what final draft or flowchart needs to be signed off by your deadline, and how late will the team stay until it’s wrapped?',
        tip: 'Try: "Our flowchart has already been approved, and we will work until six tonight so the final handoff is completed by Friday."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(made|make|makes)\s+(careful\s+|some\s+|thorough\s+)?(research|a\s+(?:full\s+|safety\s+)?test)\b/gi,
      )) {
        const doMap: Record<string, string> = { make: 'do', makes: 'does', made: 'did' };
        const fixed = doMap[m[1]!.toLowerCase()] ?? 'do';
        push(m[0], `${fixed} ${m[2] ?? ''}${m[3]}`, `Use "${fixed}" (not "${m[1]}") with "${m[3]}" (Rule B).`);
      }
      for (const m of reply.matchAll(
        /\b(submit|submitted|approve|approved|complete|completed|finish|finished)\s+((?:(?:the|our|my|a|an)\s+)?(?:[a-z]+\s+){1,3})until\s+(monday|tuesday|wednesday|thursday|friday|noon|tomorrow)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} ${m[2] ?? ''}by ${m[3]}`,
          'Use "by" (not "until") for a finish-before deadline (Rule B).',
        );
      }
      for (const m of reply.matchAll(
        /\b(the\s+(?:chart|flowchart|prototype|draft|frame))\s+is\s+(painting|testing|checking|calibrating|assembling|mounting|reviewing)\b/gi,
      )) {
        const v3 = GERUND_TO_V3[m[2]!.toLowerCase()] ?? `${m[2]!.slice(0, -3)}ed`;
        push(m[0], `${m[1]} is being ${v3}`, `Use Present Continuous Passive ("is being ${v3}") when the object receives the action (Rule A).`);
      }
    },
  },

  'day-67': {
    config: {
      lessonId: 'day-67',
      day: 67,
      topicTitle: 'Everyday Habits That Keep Your Energy Steady',
      goalDescription:
        'Have a helpful 3–5 turn wellness chat giving practical advice to a busy friend, using at least 3 Day 67 forms — including BOTH Rule A (should / don’t have to / had better not) AND Rule B (be/get used to + -ing / verb patterns like avoid -ing or remember to) — plus 2 Day 67 vocabulary words.',
      grammarLabel: 'Health Advice Modals, Had Better, Be/Get Used To & Verb Patterns',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("should / don’t have to / had better (not) + base") AND Rule B ("be/get used to + -ing" or verb patterns like "avoid + -ing / remember to + base").',
      vocabTarget: 2,
      vocabHints: ['hydrate', 'nutrition', 'mobility', 'stiffness', 'recover', 'burnout', 'wholesome', 'unplug', 'wind down', 'well-being'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Healthy habits and sharp phrasing today! See you in Day 68!',
    },
    vocabRules: [
      { label: 'hydrate', rx: /\bhydrat(?:e|es|ed|ing)\b/i },
      { label: 'nutrition', rx: /\bnutrition\b/i },
      { label: 'mobility', rx: /\bmobility\b/i },
      { label: 'stiffness', rx: /\bstiffness\b/i },
      { label: 'recover', rx: /\brecover(?:s|ed|ing)?\b/i },
      { label: 'burnout', rx: /\bburnout\b/i },
      { label: 'wholesome', rx: /\bwholesome\b/i },
      { label: 'unplug', rx: /\bunplug(?:s|ged|ging)?\b/i },
      { label: 'wind down', rx: /\b(?:wind|winds|wound|winding)\s+down\b/i },
      { label: 'well-being', rx: /\bwell-?being\b/i },
    ],
    allGrammarRx:
      /\b(?:should(?:n['’]t)?|don['’]t\s+have\s+to|doesn['’]t\s+have\s+to|(?:had|['’]d)\s+better(?:\s+not)?)\s+(?!to\b)[a-z]{2,}\b|\b(?:am|is|are|['’]m|['’]re|get|gets|got|gotten|getting)\s+(?:completely\s+|finally\s+)?used\s+to\s+[a-z]{3,}ing\b|\b(?:avoid(?:s|ed)?|keep(?:s)?|kept|enjoy(?:s|ed)?|tr(?:y|ies|ied))\s+[a-z]{3,}ing\b|\b(?:decid(?:e|es|ed)|remember(?:s|ed)?|plan(?:s|ned)?)\s+to\s+[a-z]{2,}\b/gi,
    ruleARx: /\b(?:should(?:n['’]t)?|don['’]t\s+have\s+to|doesn['’]t\s+have\s+to|(?:had|['’]d)\s+better(?:\s+not)?)\s+(?!to\b)[a-z]{2,}\b/i,
    ruleBRx:
      /\b(?:am|is|are|['’]m|['’]re|get|gets|got|gotten|getting)\s+(?:completely\s+|finally\s+)?used\s+to\s+[a-z]{3,}ing\b|\b(?:avoid(?:s|ed)?|keep(?:s)?|kept|enjoy(?:s|ed)?|tr(?:y|ies|ied))\s+[a-z]{3,}ing\b|\b(?:decid(?:e|es|ed)|remember(?:s|ed)?|plan(?:s|ned)?)\s+to\s+[a-z]{2,}\b/i,
    summaryUnit: 'health-advice / habit form',
    completionSuggestion:
      '"You’d better not skip breaks or burnout hits fast—I got used to unplugging at nine, avoid sitting all day, and remember to hydrate!"',
    shortReplyPrompt:
      'Good start! Give practical advice with "should / don’t have to / had better not" AND share a habit with "used to + -ing" or "avoid + -ing / remember to".',
    shortReplySuggestion:
      'Try: "You don’t have to change everything overnight, but you’d better not skip water breaks—I got used to unplugging at nine to wind down."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Smart advice! Even when staying energized for ${interest}, pair a Rule A warning ("should / don’t have to / had better not") with a Rule B habit ("be/get used to + -ing", "avoid + -ing", or "remember to + base")!`
          : 'Smart advice! Now pair BOTH Rule A ("should / don’t have to / had better not") AND Rule B ("be/get used to + -ing", "avoid + -ing", or "remember to + base")!',
        tip: 'Try: "I avoid sitting all afternoon and got used to prepping wholesome lunches, and you should remember to hydrate early."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `After a long session of ${interest}, what keeps stiffness and burnout away—gentle mobility stretches, wholesome nutrition, or unplugging early to wind down and recover?`
          : 'Which small habit protects your well-being most—wholesome nutrition, five minutes of mobility to ease stiffness, or unplugging at nine to wind down?',
        tip: 'Try: "Wholesome nutrition and quick mobility stretches ease stiffness, and unplugging early helps me wind down and recover."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `What is one evening habit you’ve gotten used to keeping so you wake up refreshed for work and ${interest}?`
          : 'What one simple reminder would you give any busy friend who wants steady energy and better well-being without burnout?',
        tip: 'Try: "You don’t have to be extreme—just avoid working late, remember to hydrate, and you’ll quickly get used to winding down calmly."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(had|['’]d)\s+better\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `${m[1]} better ${m[2]}`, 'Never put "to" after "had better" — use the base verb directly (Rule A).');
      }
      for (const m of reply.matchAll(/\bhadn['’]t\s+better\b/gi)) {
        push(m[0], 'had better not', 'Put "not" after "better": "had better not + base verb" (Rule A).');
      }
      for (const m of reply.matchAll(
        /\b(am|is|are|['’]m|['’]re|get|got|getting)\s+used\s+to\s+(unplug|prep|stretch|hydrate|walk|sleep|eat|wind|sit|take|wake)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} used to ${toGerund(m[2]!)}`,
          `Use verb-ing after "be/get used to": "${m[1]} used to ${toGerund(m[2]!)}" (Rule B).`,
        );
      }
      for (const m of reply.matchAll(/\b(avoid(?:s|ed)?|keep(?:s)?|enjoy(?:s|ed)?)\s+to\s+([a-z]{2,})\b/gi)) {
        push(
          m[0],
          `${m[1]} ${toGerund(m[2]!)}`,
          `Follow "${m[1]}" with verb-ing, never "to + verb" (Rule B).`,
        );
      }
    },
  },

  'day-68': {
    config: {
      lessonId: 'day-68',
      day: 68,
      topicTitle: 'Recommending a Movie, Book, or Artwork',
      goalDescription:
        'Give a vivid, balanced 3–5 turn review of a movie, book, poem, or artwork, using at least 3 Day 68 forms — including BOTH Rule A (-ed/-ing reactions & so/such … that) AND Rule B (relative clauses who / whose / where / , which & balanced opinion frames like To be fair / In my view / Overall) — plus 2 Day 68 vocabulary words.',
      grammarLabel: 'Culture Review Toolkit (-ed/-ing, so/such … that, Relative Clauses & Opinions)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("-ed/-ing" reactions or "so/such … that") AND Rule B (relative clauses "who / whose / where / , which" or balanced frames like "To be fair / In my view / Overall").',
      vocabTarget: 2,
      vocabHints: ['cinematography', 'sculpture', 'stanza', 'soundtrack', 'plotline', 'gripping', 'understated', 'critique', 'protagonist', 'thought-provoking'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'A five-star review today! See you in Day 69!',
    },
    vocabRules: [
      { label: 'cinematography', rx: /\bcinematography\b/i },
      { label: 'sculpture', rx: /\bsculptures?\b/i },
      { label: 'stanza', rx: /\bstanzas?\b/i },
      { label: 'soundtrack', rx: /\bsoundtracks?\b/i },
      { label: 'plotline', rx: /\bplotlines?\b/i },
      { label: 'gripping', rx: /\bgripping\b/i },
      { label: 'understated', rx: /\bunderstated\b/i },
      { label: 'critique', rx: /\bcritiques?\b|\bcritiqu(?:ed|ing)\b/i },
      { label: 'protagonist', rx: /\bprotagonists?\b/i },
      { label: 'thought-provoking', rx: /\bthought-provoking\b/i },
    ],
    allGrammarRx:
      /\bso\s+(?!a\b|an\b)[a-z-]{3,}\s+that\b|\bsuch\s+(?:an?\s+)?[a-z-]{3,}\s+[a-z]{3,}\b|\b(?:gripping|thought-provoking|moving|fascinating|captivating|thrilling|understated|thrilled|moved|captivated|intrigued|inspired)\b|,\s*which\s+[a-z]{2,}\b|\bwhose\s+[a-z]{2,}\b|\b(?:theater|gallery|cinema|bookshop|museum|city|scene|film|story)\s+where\s+[a-z]{2,}\b|\b(?:director|poet|artist|protagonist|actor|author|composer)\s+who\s+[a-z]{2,}\b|\b(?:to\s+be\s+fair|in\s+my\s+view|overall)\b/gi,
    ruleARx:
      /\bso\s+(?!a\b|an\b)[a-z-]{3,}\s+that\b|\bsuch\s+(?:an?\s+)?[a-z-]{3,}\s+[a-z]{3,}\b|\b(?:gripping|thought-provoking|moving|fascinating|captivating|thrilling|understated|thrilled|moved|captivated|intrigued|inspired)\b/i,
    ruleBRx:
      /,\s*which\s+[a-z]{2,}\b|\bwhose\s+[a-z]{2,}\b|\b(?:theater|gallery|cinema|bookshop|museum|city|scene|film|story)\s+where\s+[a-z]{2,}\b|\b(?:director|poet|artist|protagonist|actor|author|composer)\s+who\s+[a-z]{2,}\b|\b(?:to\s+be\s+fair|in\s+my\s+view|overall)\b/i,
    summaryUnit: 'review structure',
    completionSuggestion:
      '"It had such a gripping plotline that I left deeply moved, and the cinematography, which stayed understated, made the whole critique glow!"',
    shortReplyPrompt:
      'Good start! Review a film, book, or artwork with "so/such … that" or "-ed/-ing" AND a relative clause ("whose / , which") or "To be fair".',
    shortReplySuggestion:
      'Try: "It had such a gripping plotline that I felt moved, and the soundtrack, which was understated, fit every scene."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Compelling take! Connecting to ${interest}, add a relative clause ("whose / where / , which") or balanced frame ("To be fair / Overall") alongside "so/such … that" or "-ed/-ing"!`
          : 'Compelling take! Now add a relative clause ("whose / where / , which") or balanced review frame ("To be fair / Overall") alongside "so/such … that" or "-ed/-ing"!',
        tip: 'Try: "To be fair, the opening moved slowly, yet the protagonist, whose choices felt real, left me captivated."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `In a favorite work linked to ${interest}, what impressed you most—an understated soundtrack, crisp cinematography, a gripping plotline, or a thought-provoking stanza or sculpture?`
          : 'What detail stood out in your critique—the gripping plotline, the understated cinematography and soundtrack, or the thought-provoking protagonist?',
        tip: 'Try: "The understated soundtrack and cinematography, which relied on soft light, made the protagonist’s plotline truly thought-provoking."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Overall, how would you sum up why a friend who loves ${interest} shouldn’t miss this recommendation?`
          : 'To be fair, even if one tiny part wasn’t perfect, why was the overall work so thought-provoking that you still recommend it?',
        tip: 'Try: "Overall, it is such a thought-provoking story that I still recommend it—even my toughest critique is tiny!"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bso\s+(a|an)\s+([a-z-]{3,})\s+([a-z]{3,})\b/gi)) {
        push(m[0], `such ${m[1]} ${m[2]} ${m[3]}`, `Use "such ${m[1]} + adjective + noun" when a noun follows (Rule A).`);
      }
      for (const m of reply.matchAll(/,\s*that\s+([a-z]{2,})\b/gi)) {
        push(m[0], `, which ${m[1]}`, 'Never use "that" after a comma in a non-defining relative clause — use ", which" (Rule B).');
      }
      for (const m of reply.matchAll(
        /\b(I|we|he|she|they)\s+(?:felt|feel|was|were|am|is|are)\s+(?:very\s+|really\s+|so\s+)?(gripping|moving|thrilling|fascinating|boring|confusing)\b/gi,
      )) {
        const edMap: Record<string, string> = {
          gripping: 'gripped',
          moving: 'moved',
          thrilling: 'thrilled',
          fascinating: 'fascinated',
          boring: 'bored',
          confusing: 'confused',
        };
        const fixed = edMap[m[2]!.toLowerCase()] ?? m[2]!;
        push(m[0], m[0].replace(new RegExp(`${m[2]}$`, 'i'), fixed), `Use "-ed" ("${fixed}") for how a person feels (Rule A).`);
      }
      for (const m of reply.matchAll(
        /\b(director|poet|artist|author|actor|protagonist)\s+who\s+(film|book|anthology|soundtrack|story|work|sculpture|choices)\b/gi,
      )) {
        push(m[0], `${m[1]} whose ${m[2]}`, 'Use "whose" (not "who") to show possession before a noun (Rule B).');
      }
    },
  },

  'day-69': {
    config: {
      lessonId: 'day-69',
      day: 69,
      topicTitle: 'Auditing & Retiring Your Own Grammar Blind Spots',
      goalDescription:
        'Have a 3–5 turn Detox Clinic chat about stubborn English traps you caught and retired, using at least 3 clean Day 69 Detox structures — including BOTH Rule A (explain … to / depend on / listen to / married to / suggest + -ing / some advice) AND Rule B (for/since + Pres. Perf. / despite / when + Present Simple / be used to + -ing / indirect Q statement order) — plus 2 Day 69 vocabulary words.',
      grammarLabel: 'B1 Fossil-Error Detox Patterns (Top 12 Traps Cleared)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A ("explain … to", "depend on", "suggest + -ing", "some advice") AND Rule B ("have/has + V3 + for/since", "despite + noun", "when + Present", or "be/get used to + -ing").',
      vocabTarget: 2,
      vocabHints: ['self-correct', 'rephrase', 'collocation', 'slip-up', 'idiomatic', 'audit', 'tune-up', 'paraphrase', 'blind spot', 'automatic'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Zero fossil errors left standing! See you in Day 70!',
    },
    vocabRules: [
      { label: 'self-correct', rx: /\bself-correct(?:s|ed|ing)?\b/i },
      { label: 'rephrase', rx: /\brephras(?:e|es|ed|ing)\b/i },
      { label: 'collocation', rx: /\bcollocations?\b/i },
      { label: 'slip-up', rx: /\bslip-?ups?\b/i },
      { label: 'idiomatic', rx: /\bidiomatic\b/i },
      { label: 'audit', rx: /\baudit(?:s|ed|ing)?\b/i },
      { label: 'tune-up', rx: /\btune-?ups?\b/i },
      { label: 'paraphrase', rx: /\bparaphras(?:e|es|ed|ing)\b/i },
      { label: 'blind spot', rx: /\bblind\s+spots?\b/i },
      { label: 'automatic', rx: /\bautomatic(?:ally)?\b/i },
    ],
    allGrammarRx:
      /\bexplain(?:s|ed|ing)?\s+(?!me\b|him\b|her\b|them\b|us\b)[^.!?,]{2,35}?\bto\s+(?:me|you|him|her|us|them|[a-z]+)\b|\bdepend(?:s|ed|ing)?\s+on\s+[a-z]{2,}\b|\blisten(?:s|ed|ing)?\s+to\s+[a-z]{2,}\b|\bmarried\s+to\s+[a-z]{2,}\b|\bsuggest(?:s|ed|ing)?\s+[a-z]{3,}ing\b|\bsome\s+(?:helpful\s+|honest\s+|good\s+|practical\s+)?(?:advice|information|news)\b|\b(?:have|has|['’]ve|['’]s)\s+[a-z]{3,}(?:ed|en|ne)\b[^.!?]{0,35}?\b(?:for|since)\b|\bdespite\s+(?!of\b)[a-z]{2,}\b|\bwhen\s+(?:I|you|we|they|he|she|it)\s+(?!will\b)[a-z]{2,}\b|\b(?:am|is|are|get|gets|got|getting|be)\s+used\s+to\s+[a-z-]{3,}ing\b|\bdo\s+you\s+know\s+(?:where|when|what)\s+(?!is\b|are\b|does\b)[a-z]{2,}\b/gi,
    ruleARx:
      /\bexplain(?:s|ed|ing)?\s+(?!me\b|him\b|her\b|them\b|us\b)[^.!?,]{2,35}?\bto\s+(?:me|you|him|her|us|them|[a-z]+)\b|\bdepend(?:s|ed|ing)?\s+on\s+[a-z]{2,}\b|\blisten(?:s|ed|ing)?\s+to\s+[a-z]{2,}\b|\bmarried\s+to\s+[a-z]{2,}\b|\bsuggest(?:s|ed|ing)?\s+[a-z]{3,}ing\b|\bsome\s+(?:helpful\s+|honest\s+|good\s+|practical\s+)?(?:advice|information|news)\b/i,
    ruleBRx:
      /\b(?:have|has|['’]ve|['’]s)\s+[a-z]{3,}(?:ed|en|ne)\b[^.!?]{0,35}?\b(?:for|since)\b|\bdespite\s+(?!of\b)[a-z]{2,}\b|\bwhen\s+(?:I|you|we|they|he|she|it)\s+(?!will\b)[a-z]{2,}\b|\b(?:am|is|are|get|gets|got|getting|be)\s+used\s+to\s+[a-z-]{3,}ing\b|\bdo\s+you\s+know\s+(?:where|when|what)\s+(?!is\b|are\b|does\b)[a-z]{2,}\b/i,
    summaryUnit: 'clean Detox pattern',
    completionSuggestion:
      '"My mentor explained that collocation to me and gave me some helpful advice; despite busy weeks, I have practiced for months and am used to self-correcting!"',
    shortReplyPrompt:
      'Good start! Share a grammar blind spot using clean Rule A ("depend on / explain … to / suggest + -ing") AND Rule B ("despite / for + Pres. Perf. / used to + -ing").',
    shortReplySuggestion:
      'Try: "Progress depends on daily speaking, so I suggest recording a voice memo—despite busy days, I am used to self-correcting calmly."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Great catch! Even when chatting casually about ${interest}, pair a Rule A fix ("depend on / explain … to / suggest + -ing / some advice") with a Rule B fix ("despite + noun / have practiced for… / used to self-correcting")!`
          : 'Great catch! Now pair BOTH a Rule A Detox form ("depend on / explain … to / suggest + -ing / some advice") AND a Rule B Detox form ("despite + noun / have practiced for… / be used to + -ing")!',
        tip: 'Try: "Despite a busy week, I have practiced aloud for ten weeks and am used to self-correcting every small slip-up."',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `When you talk about ${interest} in English, how do you audit a sneaky slip-up—do you pause to rephrase or paraphrase a collocation until it feels idiomatic and automatic?`
          : 'What daily tune-up helps you audit a blind spot—recording voice memos to rephrase each slip-up until idiomatic collocations feel automatic?',
        tip: 'Try: "I do a five-minute tune-up to audit each blind spot and rephrase collocations until idiomatic speech feels automatic."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `Before Day 70 graduation tomorrow, what is one idiomatic habit you’ll keep using whenever you chat about ${interest}?`
          : 'Before Day 70 graduation tomorrow, what piece of practical advice would you share with learners auditing their own blind spots?',
        tip: 'Try: "I suggest recording one minute a day—when you audit slip-ups calmly, clean English becomes automatic."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bexplain\s+(me|him|her|them|us)\s+(the\s+[a-z]+|this\s+[a-z]+|that\s+[a-z]+|it)\b/gi)) {
        push(m[0], `explain ${m[2]} to ${m[1]}`, `Never say "explain me" — say "explain ${m[2]} to ${m[1]}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\b(depend(?:s|ed|ing)?)\s+of\b/gi)) {
        push(m[0], `${m[1]} on`, `Always pair "${m[1]}" with "on", never "of" (Rule A).`);
      }
      for (const m of reply.matchAll(/\bdespite\s+of\b/gi)) {
        push(m[0], 'despite', '"Despite" never takes "of" — say "despite" alone or "in spite of" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(an\s+advice|advices|informations)\b/gi)) {
        const clean = m[1]!.toLowerCase().includes('info') ? 'some information' : 'some advice';
        push(m[0], clean, `Uncountable noun: use "${clean}" with no "a/an" or "-s" (Rule A).`);
      }
      for (const m of reply.matchAll(
        /\b(I|we)\s+(live|work|study|host|practice)\s+(?:here\s+)?since\s+(two|three|four|five|\d+)\s+(years|months|weeks)\b/gi,
      )) {
        const v3Map: Record<string, string> = {
          live: 'lived',
          work: 'worked',
          study: 'studied',
          host: 'hosted',
          practice: 'practiced',
        };
        const v3 = v3Map[m[2]!.toLowerCase()] ?? `${m[2]}ed`;
        push(
          m[0],
          `${m[1]} have ${v3} for ${m[3]} ${m[4]}`,
          `Pair durations ("${m[3]} ${m[4]}") with "for" and Present Perfect (Rule B).`,
        );
      }
      for (const m of reply.matchAll(/\bsuggest\s+(me|him|her|them|us)\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `suggest ${toGerund(m[2]!)}`, `Use "suggest + verb-ing", never "suggest + person + to" (Rule A).`);
      }
    },
  },

  'day-70': {
    config: {
      lessonId: 'day-70',
      day: 70,
      topicTitle: 'Looking Back on 10 Weeks & Stepping Into Your Next Chapter',
      goalDescription:
        'Deliver a proud 3–5 turn Day 70 B1 Graduation reflection tracing where you started, how far you have come, and your pledge for what comes next, using at least 3 Day 70 forms — including BOTH Rule A (used to / had + V3 / Present Perfect / be used to + -ing) AND Rule B (going to / will / once + Present Simple / First Conditional) — plus 2 Day 70 vocabulary words.',
      grammarLabel: 'Full B1 Graduation Arc (Past & Present Growth + Future & Conditionals)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint:
        'Use BOTH Rule A (looking back & today: "used to + base", "had + V3", "have/has + V3", "am used to + -ing") AND Rule B (looking ahead: "going to / will", "once/when + Present", or "If…, will…").',
      vocabTarget: 2,
      vocabHints: ['commencement', 'certificate', 'tribute', 'outlook', 'momentum', 'breakthrough', 'articulate', 'stepping-stone', 'pledge', 'embrace'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff:
        'Congratulations on completing all 10 weeks and 70 days of the A2 → B1 course! See you in the Week 10 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'commencement', rx: /\bcommencement\b/i },
      { label: 'certificate', rx: /\bcertificates?\b/i },
      { label: 'tribute', rx: /\btributes?\b/i },
      { label: 'outlook', rx: /\boutlooks?\b/i },
      { label: 'momentum', rx: /\bmomentum\b/i },
      { label: 'breakthrough', rx: /\bbreakthroughs?\b/i },
      { label: 'articulate', rx: /\barticulate\b/i },
      { label: 'stepping-stone', rx: /\bstepping-?stones?\b/i },
      { label: 'pledge', rx: /\bpledges?\b/i },
      { label: 'embrace', rx: /\bembrac(?:e|es|ed|ing)\b/i },
    ],
    allGrammarRx:
      /\b(?<!am\s|is\s|are\s|was\s|were\s|get\s|got\s|getting\s)used\s+to\s+(?!the\b|a\b|[a-z]{3,}ing\b)[a-z]{2,}\b|\bhad\s+(?:rarely\s+|never\s+|already\s+)?[a-z]{3,}(?:ed|en|ne)\b|\b(?:have|has|['’]ve|['’]s)\s+(?:been\s+[a-z]{3,}ing|(?:already\s+)?(?:built|reached|gained|made|completed|practiced|grown|spoken|improved|kept|learned|[a-z]{3,}ed))\b|\b(?:am|is|are|['’]m|['’]re)\s+used\s+to\s+[a-z]{3,}ing\b|\b(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}\b|\b(?:once|as\s+soon\s+as|when|if)\s+(?![^.!?,]{0,25}\bwill\b)[a-z]{2,}[^.!?,]{1,35}?,\s*[^.!?]{0,25}?\b(?:will|['’]ll|am\s+going\s+to|is\s+going\s+to|are\s+going\s+to)\s+[a-z]{2,}\b|\b(?<!(?:once|as\s+soon\s+as|when|if)\s+(?:[a-z]+\s+){1,2})(?:will|['’]ll)\s+(?:embrace|join|keep|carry|take|share|continue|practice|celebrate|frame|speak|build)\b/gi,
    ruleARx:
      /\b(?<!am\s|is\s|are\s|was\s|were\s|get\s|got\s|getting\s)used\s+to\s+(?!the\b|a\b|[a-z]{3,}ing\b)[a-z]{2,}\b|\bhad\s+(?:rarely\s+|never\s+|already\s+)?[a-z]{3,}(?:ed|en|ne)\b|\b(?:have|has|['’]ve|['’]s)\s+(?:been\s+[a-z]{3,}ing|(?:already\s+)?(?:built|reached|gained|made|completed|practiced|grown|spoken|improved|kept|learned|[a-z]{3,}ed))\b|\b(?:am|is|are|['’]m|['’]re)\s+used\s+to\s+[a-z]{3,}ing\b/i,
    ruleBRx:
      /\b(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}\b|\b(?:once|as\s+soon\s+as|when|if)\s+(?![^.!?,]{0,25}\bwill\b)[a-z]{2,}[^.!?,]{1,35}?,\s*[^.!?]{0,25}?\b(?:will|['’]ll|am\s+going\s+to|is\s+going\s+to|are\s+going\s+to)\s+[a-z]{2,}\b|\b(?<!(?:once|as\s+soon\s+as|when|if)\s+(?:[a-z]+\s+){1,2})(?:will|['’]ll)\s+(?:embrace|join|keep|carry|take|share|continue|practice|celebrate|frame|speak|build)\b/i,
    summaryUnit: 'B1 graduation-arc form',
    completionSuggestion:
      '"Ten weeks ago I used to freeze on calls; since Day 1 I have built steady momentum, and once commencement ends I am going to embrace weekly roundtables!"',
    shortReplyPrompt:
      'Congratulations on reaching Day 70! Share your full arc: where you "used to" start, how you "have grown" today, and what you "will / are going to" do next!',
    shortReplySuggestion:
      'Try: "Ten weeks ago I used to hesitate, since Day 1 I have built real momentum, and once I frame my certificate I will embrace new conversations!"',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `What an inspiring reflection! Now add the other half of your graduation arc—linking ${interest} to either your growth ("used to / have built / am used to + -ing") OR your next chapter ("Once commencement ends, I am going to / If I keep going, I will…")!`
          : 'What an inspiring reflection! Now complete both halves of your graduation arc: trace where you began ("used to / have built / am used to + -ing") AND launch your next chapter ("Once…, I am going to / If I keep…, I will…")!',
        tip: 'Try: "Once commencement ends, I am going to embrace weekly conversations—if I keep my pledge, this stepping-stone will carry my momentum!"',
      }),
      needVocab: (interest) => ({
        q: interest
          ? `As you celebrate this commencement certificate and share a tribute to your progress, what breakthrough outlook will you embrace next in ${interest}?`
          : 'As you celebrate your certificate and commencement tribute, which breakthrough made your voice feel more articulate—and what pledge will you embrace next?',
        tip: 'Try: "My biggest breakthrough was feeling articulate aloud, so this certificate is a stepping-stone to keep my momentum and outlook bright."',
      }),
      wrapUpNext: (interest) => ({
        q: interest
          ? `One final graduation line before the Week 10 Quiz: if you protect twenty calm minutes a day, how will you embrace English alongside ${interest} next month?`
          : 'One final graduation pledge before the Week 10 Checkpoint Quiz: once you finish today’s celebration, what exciting next step will you embrace?',
        tip: 'Try: "Once I finish this commencement tribute, I will embrace real conversations every week—if I protect twenty minutes a day, my momentum will keep growing!"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(
        /\b(am|is|are|['’]m|['’]re)\s+used\s+to\s+(speak|express|share|talk|practice|read|write|present|join)\b/gi,
      )) {
        push(
          m[0],
          `${m[1]} used to ${toGerund(m[2]!)}`,
          `After "be used to", use verb-ing: "${m[1]} used to ${toGerund(m[2]!)}" (Rule A).`,
        );
      }
      for (const m of reply.matchAll(
        /\b(once|as\s+soon\s+as|when|if)\s+((?:the\s+|my\s+|this\s+|tonight['’]s\s+)?[a-z]+|I|we|they)\s+will\s+([a-z]{2,})\b/gi,
      )) {
        const conj = presentForSubject(m[2]!, m[3]!);
        push(
          m[0],
          `${m[1]} ${m[2]} ${conj}`,
          `Never put "will" inside an "if / when / once / as soon as" clause — use Present Simple ("${m[1]} ${m[2]} ${conj}") (Rule B).`,
        );
      }
    },
  },
};

export const W710_INTERVIEW_CONFIGS: Record<W710LessonId, LessonInterviewConfig> = Object.fromEntries(
  (Object.keys(SPECS) as W710LessonId[]).map((id) => [id, SPECS[id].config]),
) as Record<W710LessonId, LessonInterviewConfig>;

export function isW710LessonId(id: LessonId): id is W710LessonId {
  return id in SPECS;
}

export function evaluateW710InterviewMetrics(
  lessonId: W710LessonId,
  combined: string,
): { grammarUsed: string[]; grammarExtraMet: boolean; vocabUsed: string[] } {
  const spec = SPECS[lessonId];
  const found = (combined.match(spec.allGrammarRx) ?? [])
    .map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const grammarUsed = [...new Set(found)];
  const grammarExtraMet = spec.ruleARx.test(combined) && spec.ruleBRx.test(combined);
  const vocabUsed = spec.vocabRules.filter((v) => v.rx.test(combined)).map((v) => v.label);
  return { grammarUsed, grammarExtraMet, vocabUsed };
}

export function detectW710LocalMistakes(
  lessonId: W710LessonId,
  latestReply: string,
  push: (original: string, natural: string, reason: string) => void,
): void {
  SPECS[lessonId].detectMistakes(latestReply, push);
}

export function buildW710OfflineInterviewResponse(params: {
  lessonId: W710LessonId;
  learnerInterests: readonly string[];
  progress: EvaluatedProgress;
  localCorrections: readonly LessonInterviewCorrection[];
  offlineReason: EvaluationResult['offlineReason'];
}): LessonInterviewResponse {
  const spec = SPECS[params.lessonId];
  const cfg = spec.config;
  const { metrics, shouldComplete, isShortReply } = params.progress;
  const interest = params.learnerInterests[0] ?? null;
  const hasCorrection = params.localCorrections.length > 0;

  if (shouldComplete) {
    const summaryParts: string[] = [];
    if (metrics.grammarUsed.length > 0) {
      summaryParts.push(
        `used ${metrics.grammarUsed.length} ${spec.summaryUnit}${metrics.grammarUsed.length === 1 ? '' : 's'} (${metrics.grammarUsed.slice(0, 3).join(', ')})`,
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
      suggestion: spec.completionSuggestion,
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
      coachReply: spec.shortReplyPrompt,
      corrections: [...params.localCorrections],
      suggestion: spec.shortReplySuggestion,
      metrics,
      completed: false,
      closingNote: null,
    };
  }

  const ack = hasCorrection
    ? 'Nice answer—check the quick grammar tip below!'
    : metrics.turnsCompleted === 1
      ? 'Great answer!'
      : 'Love that detail!';

  const next = !metrics.grammarExtraMet
    ? spec.followUps.needExtra(interest)
    : !metrics.vocabMet
      ? spec.followUps.needVocab(interest)
      : spec.followUps.wrapUpNext(interest);

  return {
    source: 'local',
    offlineReason: params.offlineReason,
    coachReply: `${ack} ${next.q}`,
    corrections: [...params.localCorrections],
    suggestion: next.tip,
    metrics,
    completed: false,
    closingNote: null,
  };
}
