/**
 * Dedicated deterministic offline writing checkers for Weeks 7–10 (Days 43–70).
 * Each day checks target grammar usage, detects real B1 grammar and usage mistakes
 * without flagging capitalization/punctuation, counts lesson vocabulary, and returns
 * a tailored next-step tip matching the lesson's Rule A + Rule B rubric.
 */
import type { LessonId } from '@fluentforge/curriculum';
import type { WordOrderFix, WritingCheck } from './lessonCheck';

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

interface W710DayCheckSpec {
  vocab: readonly RegExp[];
  allGrammarRx: RegExp;
  ruleARx: RegExp;
  ruleBRx: RegExp;
  detectFixes: (text: string) => WordOrderFix[];
  tips: {
    needMoreForms: string;
    needBothRules: string;
    needVocab: string;
    needSentences: (missing: number) => string;
    praise: string;
  };
}

const BAD_V3_W710: Readonly<Record<string, string>> = {
  went: 'gone',
  saw: 'seen',
  ate: 'eaten',
  wrote: 'written',
  took: 'taken',
  spoke: 'spoken',
  broke: 'broken',
  drove: 'driven',
  knew: 'known',
  did: 'done',
  gave: 'given',
  forgot: 'forgotten',
  came: 'come',
  ran: 'run',
};

const BAD_V3_W710_LIST = Object.keys(BAD_V3_W710).join('|');

function pushUnique(fixes: WordOrderFix[], fix: WordOrderFix): void {
  if (!fixes.some((f) => f.from.toLowerCase() === fix.from.toLowerCase() && f.to.toLowerCase() === fix.to.toLowerCase())) {
    fixes.push(fix);
  }
}

function thirdPersonVerb(base: string): string {
  const b = base.toLowerCase();
  if (b === 'have') return 'has';
  if (b === 'be') return 'is';
  if (b === 'go') return 'goes';
  if (b === 'do') return 'does';
  if (/(?:s|sh|ch|x|z|o)$/.test(b)) return `${b}es`;
  if (/[^aeiou]y$/.test(b)) return `${b.slice(0, -1)}ies`;
  return `${b}s`;
}

function isPluralOrFirstSecondSubject(subject: string): boolean {
  const s = subject.trim().toLowerCase();
  if (/^(?:i|you|we|they)$/.test(s)) return true;
  if (/\b(?:students|graduates|passengers|riders|guests|friends|volunteers|people|cups|bowls|plates|boxes|trains|planes|flights|prices|temperatures)$/.test(s)) {
    return true;
  }
  return false;
}

function conjugatePresent(subject: string, base: string): string {
  return isPluralOrFirstSecondSubject(subject) ? base.toLowerCase() : thirdPersonVerb(base);
}

function toGerund(base: string): string {
  const b = base.toLowerCase();
  const special: Record<string, string> = {
    sit: 'sitting',
    run: 'running',
    get: 'getting',
    put: 'putting',
    cut: 'cutting',
    stop: 'stopping',
    drop: 'dropping',
    plan: 'planning',
    prep: 'prepping',
    unplug: 'unplugging',
    shop: 'shopping',
    swim: 'swimming',
    chat: 'chatting',
    wrap: 'wrapping',
    be: 'being',
    see: 'seeing',
  };
  if (special[b]) return special[b]!;
  if (b.endsWith('e') && !b.endsWith('ee') && b.length > 2) return `${b.slice(0, -1)}ing`;
  return `${b}ing`;
}

function fromGerund(ing: string): string {
  const w = ing.toLowerCase();
  const map: Record<string, string> = {
    sitting: 'sit',
    running: 'run',
    getting: 'get',
    putting: 'put',
    stopping: 'stop',
    prepping: 'prep',
    unplugging: 'unplug',
    preferring: 'prefer',
    tasting: 'taste',
    taking: 'take',
    making: 'make',
    having: 'have',
    writing: 'write',
    driving: 'drive',
    arriving: 'arrive',
    leaving: 'leave',
    hydrating: 'hydrate',
    practicing: 'practice',
    freezing: 'freeze',
    giving: 'give',
    moving: 'move',
    winding: 'wind',
    dreading: 'dread',
    speaking: 'speak',
    studying: 'study',
    trying: 'try',
    staying: 'stay',
    joining: 'join',
    walking: 'walk',
    waiting: 'wait',
    sleeping: 'sleep',
    stretching: 'stretch',
    cooking: 'cook',
    eating: 'eat',
    avoiding: 'avoid',
    hiding: 'hide',
    working: 'work',
  };
  if (map[w]) return map[w]!;
  return w.endsWith('ing') ? w.slice(0, -3) : w;
}

const W710_SPECS: Record<W710LessonId, W710DayCheckSpec> = {
  'day-43': {
    vocab: [
      /\bland(?:s|ed|ing)?\b/i,
      /\bterminals?\b/i,
      /\brideshares?\b/i,
      /\bcheckpoints?\b/i,
      /\bcarousels?\b/i,
      /\blayovers?\b/i,
      /\bcurbside\b/i,
      /\bjetways?\b/i,
      /\balert(?:s|ed|ing)?\b/i,
      /\bclaim(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:as\s+soon\s+as|when|until|before|after|once)\s+(?:I|you|we|they|he|she|it|(?:my|our|your|the)\s+[a-z]+)\s+(?!will\b|won['’]t\b)[a-z]{2,}\b|\b(?:will|won['’]t|['’]ll)\s+(?!to\b)[a-z]{2,}\b|\b(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}\b/gi,
    ruleARx:
      /\b(?:as\s+soon\s+as|when|until|before|after|once)\s+(?:I|you|we|they|he|she|it|(?:my|our|your|the)\s+[a-z]+)\s+(?!will\b|won['’]t\b)[a-z]{2,}\b/i,
    ruleBRx:
      /\b(?:(?:will|won['’]t|['’]ll)\s+(?!to\b)[a-z]{2,}|(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}|(?:wait|stay|text|call|grab|check)\s+(?:inside|by|near|me|us|the))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const timeClauseWill =
        /\b(as\s+soon\s+as|when|until|before|after|once)\s+(I|you|we|they|he|she|it|(?:my|our|your|the)\s+[a-z]+)\s+will\s+([a-z]{2,})\b/gi;
      for (const m of text.matchAll(timeClauseWill)) {
        const verb = conjugatePresent(m[2]!, m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${verb}`,
          why: `Use Present Simple (never "will") right after "${m[1]}" when talking about the future (Rule A).`,
          rule: 'A',
        });
      }
      const timeClauseWont =
        /\b(as\s+soon\s+as|when|until|before|after|once)\s+(I|you|we|they|he|she|it|(?:my|our|your|the)\s+[a-z]+)\s+won['’]t\s+([a-z]{2,})\b/gi;
      for (const m of text.matchAll(timeClauseWont)) {
        const neg = isPluralOrFirstSecondSubject(m[2]!) ? "don't" : "doesn't";
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${neg} ${m[3]}`,
          why: `Use Present Simple ("${neg} ${m[3]}") instead of "won’t" inside a future time clause (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(I|we|they|you)\s+going\s+to\s+([a-z]{2,})\b/gi)) {
        const be = m[1]!.toLowerCase() === 'i' ? 'am' : 'are';
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${be} going to ${m[2]}`,
          why: `Include "${be}" before "going to" in the future main clause (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more future time clauses ("As soon as my plane lands…", "until our rideshare pulls up", "I’ll alert…").',
      needBothRules: 'Combine BOTH Rule A (time linker + Present Simple, never "will") AND Rule B (future result with "will / going to" or a command).',
      needVocab: 'Use two words from Vocabulary, like "land", "terminal", "rideshare", "checkpoint", "carousel", "curbside", "jetway", "alert", or "claim".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} walking through your arrival step by step.`,
      praise: 'Clean future time clauses! Present Simple after when/as soon as/until/before/after, and future forms in the main clause.',
    },
  },

  'day-44': {
    vocab: [
      /\bcocoa\b/i,
      /\bbrows(?:e|es|ed|ing)\b/i,
      /\bnooks?\b/i,
      /\bmuffins?\b/i,
      /\bscones?\b/i,
      /\bfireplaces?\b/i,
      /\bscar(?:f|ves)\b/i,
      /\bbookmarks?\b/i,
      /\bsimmer(?:s|ed|ing)?\b/i,
      /\bunwind(?:s|ing)?|\bunwound\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:everyone|everybody|everything|nobody|no\s+one|nothing|someone|somebody|something)\s+(?!are\b|were\b|have\b|don['’]t\b|love\b|know\b|need\b|feel\b|smell\b|rush\b)[a-z]{2,}|(?:something|anything|nothing|somewhere|anywhere|nowhere)\s+(?:warm|quiet|sweet|light|fresh|new|nice|good|cozy|special|urgent|loud|better|calm|hot|cold|simple)|(?:someone|somebody|something|somewhere|anyone|anybody|anything|anywhere|nobody|no\s+one|nothing|nowhere|everyone|everybody|everything|everywhere))\b/gi,
    ruleARx:
      /\b(?:someone|somebody|something|somewhere|anyone|anybody|anything|anywhere|nobody|no\s+one|nothing|nowhere|everyone|everybody|everything|everywhere)\b/i,
    ruleBRx:
      /\b(?:(?:everyone|everybody|everything|nobody|no\s+one|nothing|someone|somebody|something)\s+(?:is|was|has|needs|feels|loves|knows|rushes|smells|craves|wants|[a-z]{2,}s)\b|(?:something|anything|nothing|somewhere|anywhere|nowhere)\s+(?:warm|quiet|sweet|light|fresh|new|nice|good|cozy|special|urgent|loud|better|calm|hot|cold|simple)\b)/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const doubleNeg =
        /\b(didn['’]t|did\s+not|don['’]t|do\s+not|doesn['’]t|does\s+not|can['’]t|cannot|won['’]t|isn['’]t|aren['’]t|wasn['’]t|weren['’]t)\s+((?:[a-z]+\s+)?)(nothing|nobody|nowhere|no\s+one)\b/gi;
      const anyMap: Record<string, string> = {
        nothing: 'anything',
        nobody: 'anybody',
        nowhere: 'anywhere',
        'no one': 'anyone',
      };
      for (const m of text.matchAll(doubleNeg)) {
        const rep = anyMap[m[3]!.toLowerCase().replace(/\s+/g, ' ')] ?? 'anything';
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}${rep}`.replace(/\s+/g, ' ').trim(),
          why: `Avoid double negatives: use "${rep}" after "${m[1]}" (or a positive verb with "${m[3]}") (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(nobody|no\s+one|nothing)\s+(don['’]t|doesn['’]t)\s+([a-z]{2,})\b/gi)) {
        const v = thirdPersonVerb(m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${v}`,
          why: `"${m[1]}" is already negative — use a positive singular verb ("${m[1]} ${v}") (Rule A).`,
          rule: 'A',
        });
      }
      const pluralVerb =
        /\b(everyone|everybody|everything|nobody|no\s+one|nothing|someone|somebody|something)\s+((?:(?:in|on|at)\s+(?:the\s+)?[a-z]+(?:\s+[a-z]+)?\s+)?)(are|were|have|love|know|need|feel|smell|rush|want)\b/gi;
      const singMap: Record<string, string> = {
        are: 'is',
        were: 'was',
        have: 'has',
        love: 'loves',
        know: 'knows',
        need: 'needs',
        feel: 'feels',
        smell: 'smells',
        rush: 'rushes',
        want: 'wants',
      };
      for (const m of text.matchAll(pluralVerb)) {
        const fixed = singMap[m[3]!.toLowerCase()] ?? 'is';
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}${fixed}`.replace(/\s+/g, ' '),
          why: `Indefinite pronouns like "${m[1]}" always take a SINGULAR verb: "${fixed}" (Rule B).`,
          rule: 'B',
        });
      }
      const adjBefore =
        /\b(warm|quiet|sweet|fresh|hot|cold|nice|good|new|cozy|light|special)\s+(something|anything|nothing|somewhere|anywhere|nowhere)\b/gi;
      for (const m of text.matchAll(adjBefore)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[2]} ${m[1]}`,
          why: `Place adjectives AFTER indefinite pronouns: "${m[2]} ${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Use more indefinite pronouns like "everyone needs", "nobody rushes", "something warm", or "somewhere quiet".',
      needBothRules: 'Combine BOTH Rule A (clean some-/any-/no-/every- without double negatives) AND Rule B (singular verb + adjective after the pronoun).',
      needVocab: 'Use two words from Vocabulary, like "cocoa", "browse", "nook", "muffin", "scone", "fireplace", "bookmark", or "unwind".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} describing your cozy rainy-day corner.`,
      praise: 'Warm, natural indefinite pronouns! Clean singular verbs, zero double negatives, and adjectives right after the pronoun.',
    },
  },

  'day-45': {
    vocab: [
      /\bwallpaper\b/i,
      /\brugs?\b/i,
      /\blampshades?\b/i,
      /\bcushions?\b/i,
      /\boak\b/i,
      /\bbeige\b/i,
      /\bdrawers?\b/i,
      /\bcabinets?\b/i,
      /\bfabrics?\b/i,
      /\bfloorplans?\b/i,
    ],
    allGrammarRx:
      /\bboth\b[^.!?]{1,50}\band\b|\beither\b[^.!?]{1,50}\bor\b|\bneither\b[^.!?]{1,50}\bnor\b|\bneither\s+of\s+(?:us|them|you|the\s+[a-z]+)\s+(?:is|was|has|[a-z]{2,}s)\b/gi,
    ruleARx: /\bboth\b[^.!?]{1,50}\band\b|\beither\b[^.!?]{1,50}\bor\b/i,
    ruleBRx: /\bneither\b[^.!?]{1,50}\bnor\b|\bneither\s+of\s+(?:us|them|you|the\s+[a-z]+)\s+(?:is|was|has|[a-z]{2,}s)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(neither\s+(?:the\s+)?[a-z]+(?:\s+[a-z]+){0,3})\s+or\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} nor`,
          why: 'Always pair "neither" with "nor" (never "or") (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(either\s+(?:the\s+)?[a-z]+(?:\s+[a-z]+){0,3})\s+nor\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} or`,
          why: 'Always pair "either" with "or" (never "nor") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(both\s+(?:the\s+)?[a-z]+(?:\s+[a-z]+){0,2})\s+or\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} and`,
          why: 'Always pair "both" with "and" (never "or") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(didn['’]t|did\s+not|don['’]t|do\s+not|doesn['’]t|won['’]t)\s+([a-z]{2,})\s+neither\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} either`,
          why: 'Keep the verb positive with "neither", or use "either" after a negative verb (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bboth\s+([a-z]+s)\s+(is|was)\b/gi)) {
        const pl = m[2]!.toLowerCase() === 'is' ? 'are' : 'were';
        pushUnique(fixes, {
          from: m[0],
          to: `both ${m[1]} ${pl}`,
          why: `"Both" takes a plural verb: "both ${m[1]} ${pl}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(both\s+[^,.!?]{2,35}\band\s+(?:the\s+)?[a-z]+(?:\s+[a-z]+)?)\s+(is|was|looks|feels)\b/gi)) {
        const plMap: Record<string, string> = { is: 'are', was: 'were', looks: 'look', feels: 'feel' };
        const pl = plMap[m[2]!.toLowerCase()] ?? 'are';
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${pl}`,
          why: '"Both A and B" is always plural — use a plural verb (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bneither\s+of\s+(us|them)\s+(are|were|aren['’]t|weren['’]t)\b/gi)) {
        const sg = m[2]!.toLowerCase().startsWith('w') ? 'was' : 'is';
        pushUnique(fixes, {
          from: m[0],
          to: `neither of ${m[1]} ${sg}`,
          why: `Use a positive singular verb after "neither of ${m[1]}": "neither of ${m[1]} ${sg}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Weave in more paired choices: "both … and", "either … or", "neither … nor", and "neither of us is…".',
      needBothRules: 'Include BOTH Rule A ("both … and" / "either … or") AND Rule B ("neither … nor" or "neither of us/them + singular verb").',
      needVocab: 'Use two words from Vocabulary, like "wallpaper", "rug", "lampshade", "cushion", "oak", "beige", "cabinet", "fabric", or "floorplan".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} comparing your decor options.`,
      praise: 'Balanced paired choices! Clean both…and, either…or, neither…nor, and singular verbs after neither of us.',
    },
  },

  'day-46': {
    vocab: [
      /\bsubmit(?:s|ted|ting)?\b/i,
      /\bfinaliz(?:e|es|ed|ing)\b/i,
      /\brenew(?:s|ed|ing|als?)?\b/i,
      /\bagendas?\b/i,
      /\bslots?\b/i,
      /\bquarters?\b/i,
      /\brearrang(?:e|es|ed|ing)\b/i,
      /\boverdue\b/i,
      /\bextensions?\b/i,
      /\ballocat(?:e|es|ed|ing)\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:by|until)\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|tomorrow|next\s+[a-z]+|five|six|seven|eight|nine|ten|\d{1,2}(?::\d{2})?)|at\s+(?:noon|midnight|\d{1,2}(?::\d{2})?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)|on\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekdays?)|in\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|the\s+(?:morning|afternoon|evening)|winter|spring|summer|fall|autumn)|during\s+(?:the|a|an|my|our|this|that)\s+[a-z]{2,}|while\s+(?:I|you|we|they|he|she|it|my\s+[a-z]+|our\s+[a-z]+|the\s+[a-z]+)\s+[a-z]{2,}|for\s+(?:\d+|a\s+few|several|ten|fifteen|twenty|thirty|forty|fifty|sixty|two|three|four|five|six|one|an?)\s+(?:minutes?|hours?|days?|weeks?|months?))\b/gi,
    ruleARx:
      /\b(?:(?:by|until)\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|tomorrow|five|six|seven|eight|nine|ten|\d)|at\s+(?:noon|midnight|\d|five|six|seven|eight|nine|ten)|on\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekdays?)|in\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|the\s+(?:morning|afternoon|evening)))\b/i,
    ruleBRx:
      /\b(?:during\s+(?:the|a|an|my|our|this|that)\s+[a-z]{2,}|while\s+(?:I|you|we|they|he|she|it|my\s+[a-z]+|our\s+[a-z]+|the\s+[a-z]+)\s+[a-z]{2,}|for\s+(?:\d+|a\s+few|several|ten|fifteen|twenty|thirty|forty|fifty|sixty|two|three|four|five|six|one|an?)\s+(?:minutes?|hours?|days?|weeks?|months?))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(
        /\b(submit|finalize|renew|send|return|upload|complete)\s+(it|the\s+[a-z]+(?:\s+[a-z]+)?|your\s+[a-z]+(?:\s+[a-z]+)?|my\s+[a-z]+(?:\s+[a-z]+)?)\s+until\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|tomorrow|\d)/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} by ${m[3]}`,
          why: 'Use "by" (not "until") for a deadline when something must be done on or before a point in time (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(wait(?:\s+here)?|stays?\s+open|stayed\s+open|remains?\s+open)\s+by\s+(five|six|seven|eight|nine|ten|midnight|noon|\d)/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} until ${m[2]}`,
          why: 'Use "until" (not "by") for an action or state that continues up to a stopping point (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bin\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `on ${m[1]}`,
          why: `Use "on" with days of the week: "on ${m[1]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\bduring\s+(I|we|they|he|she|the\s+(?:coordinator|team|manager|nurse|doctor|teacher))\s+([a-z]{2,}(?:ed|s)|spoke|ran|went|came|sat|ate|slept|drove)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `while ${m[1]} ${m[2]}`,
          why: 'Use "while" before a subject + verb; use "during" only before a noun (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\bduring\s+(\d+|ten|fifteen|twenty|thirty|forty|fifty|sixty|two|three|four|five|six)\s+(minutes?|hours?|days?|weeks?|months?)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `for ${m[1]} ${m[2]}`,
          why: `Use "for" with a length of time: "for ${m[1]} ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\bwhile\s+(the\s+(?:first|second|last|whole)\s+(?:week|month|quarter|meeting)|the\s+(?:meeting|class|rush|lunch|flight|session))\b(?!\s+(?:is|was|ran|runs|lasted|started))/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `during ${m[1]}`,
          why: `Use "during" before a noun event: "during ${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Mix exact time markers ("on Monday", "at five", "by Thursday", "until six") with "during + noun", "while + clause", or "for + duration".',
      needBothRules: 'Include BOTH Rule A (at / on / in / by / until) AND Rule B (during + noun / while + subject+verb / for + length).',
      needVocab: 'Use two words from Vocabulary, like "submit", "finalize", "renew", "agenda", "slot", "quarter", "overdue", or "allocate".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} explaining your weekly deadlines and schedule.`,
      praise: 'Sharp time precision! Clean at/on/in, by (deadline) vs. until (continuous), and during/while/for.',
    },
  },

  'day-47': {
    vocab: [
      /\bslic(?:e|es|ed|ing)\b/i,
      /\bwhisk(?:s|ed|ing)?\b/i,
      /\bknead(?:s|ed|ing)?\b/i,
      /\bsprinkl(?:e|es|ed|ing)\b/i,
      /\bsprint(?:s|ed|ing)?\b/i,
      /\bdribbl(?:e|es|ed|ing)\b/i,
      /\bserv(?:e|es|ed|ing)\b/i,
      /\bnimble\b/i,
      /\bcrisp\b/i,
      /\bgrips?\b|\bgrip(?:ped|ping)\b/i,
    ],
    allGrammarRx:
      /\b(?:evenly|smoothly|cleanly|lightly|steadily|carefully|quickly|quietly|gently|neatly|clearly|patiently|fast|lately|hardly\s+(?:ever|any|felt|feel|miss|burn|tired|able)|(?:work|works|worked|train|trains|trained|practice|practices|practiced|study|studies|studied)\s+hard|(?:cook|cooks|cooked|bake|bakes|baked|play|plays|played|serve|serves|served|perform|performs|performed|speak|speaks|spoke)\s+(?:very\s+|really\s+|remarkably\s+|pretty\s+)?well)\b/gi,
    ruleARx: /\b(?:evenly|smoothly|cleanly|lightly|steadily|carefully|quickly|quietly|gently|neatly|clearly|patiently|fast)\b/i,
    ruleBRx:
      /\b(?:lately|hardly\s+(?:ever|any|felt|feel|miss|burn|tired|able)|(?:work|works|worked|train|trains|trained|practice|practices|practiced|study|studies|studied)\s+hard|(?:cook|cooks|cooked|bake|bakes|baked|play|plays|played|serve|serves|served|perform|performs|performed|speak|speaks|spoke)\s+(?:very\s+|really\s+|remarkably\s+|pretty\s+)?well|arriv(?:e|es|ed)\s+late)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bfastly\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'fast',
          why: '"Fast" is an irregular adverb — never add "-ly" ("fastly" does not exist) (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(slices?|sliced|whisks?|whisked|kneads?|kneaded|sprinkles?|sprinkled|dribbles?|dribbled)\s+(evenly|smoothly|steadily|lightly|cleanly|carefully|gently)\s+(the\s+[a-z]+(?:\s+[a-z]+)?)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[3]} ${m[2]}`,
          why: `Do not split a verb and its object — put "${m[2]}" after "${m[3]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(cooks?|cooked|bakes?|baked|serves?|served|plays?|played|speaks?|spoke|writes?|wrote|dribbles?)\s+(very\s+|really\s+|pretty\s+)?good\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2] ?? ''}well`.replace(/\s+/g, ' '),
          why: 'Use the adverb "well" (not the adjective "good") after action verbs (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(works?|worked|trains?|trained|practices?|practiced|stud(?:y|ies|ied))\s+hardly\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} hard`,
          why: '"Hard" means with big effort; "hardly" means almost not at all (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/(?:^|[.!?]\s*)late\s+(I|we|he|she|they)\s+(have|has|['’]ve|['’]s)\b/gi)) {
        pushUnique(fixes, {
          from: `Late ${m[1]} ${m[2]}`,
          to: `Lately ${m[1]} ${m[2]}`,
          why: 'Use "Lately" (meaning recently) instead of "Late" (meaning tardy) (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add manner adverbs after verb + object ("slice pears evenly", "whisk the batter smoothly") plus tricky pairs ("work hard", "cook well", "lately", "hardly ever").',
      needBothRules: 'Combine BOTH Rule A (manner adverb after verb + object or "fast") AND Rule B (good/well, hard/hardly, or late/lately).',
      needVocab: 'Use two words from Vocabulary, like "slice", "whisk", "knead", "sprinkle", "sprint", "dribble", "serve", "nimble", "crisp", or "grip".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} explaining how you cook or practice your skill.`,
      praise: 'Smooth adverb control! Clean verb + object + adverb order and exact good/well, hard/hardly, and late/lately meanings.',
    },
  },

  'day-48': {
    vocab: [
      /\bmelt(?:s|ed|ing)?\b/i,
      /\bevaporat(?:e|es|ed|ing)\b/i,
      /\bcondens(?:e|es|ed|ing)\b/i,
      /\bshrink(?:s|ing)?|\bshrank\b/i,
      /\bfrost\b/i,
      /\bhumid\b/i,
      /\bbreezes?\b/i,
      /\bboil(?:s|ed|ing)?\b/i,
      /\bfloat(?:s|ed|ing)?\b/i,
      /\babsorb(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:whenever|when|if)\s+(?!it\s+will\b|water\s+will\b|you\s+will\b)[^.!?,]{3,55},\s*(?:[^.!?]{2,55})|\b(?:will|won['’]t|['’]ll)\s+[a-z]{2,}\b/gi,
    ruleARx: /(?:^|[.!?]\s*)[^.!?]*\b(?:whenever|when|if)\s+(?![^.!?,]{1,40}\bwill\b)[^.!?,]{3,55},\s*(?![^.!?]*\b(?:will|won['’]t|['’]ll)\b)[^.!?]{4,}/i,
    ruleBRx: /\bif\s+(?![^.!?,]{1,40}\bwill\b)[^.!?,]{3,55},\s*[^.!?]*\b(?:will|won['’]t|['’]ll)\s+[a-z]{2,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const ifWill =
        /\b(if|when|whenever)\s+(I|you|we|they|he|she|it|water|(?:a|the|warm|cold)\s+[a-z]+(?:\s+[a-z]+)?)\s+will\s+([a-z]{2,})\b/gi;
      for (const m of text.matchAll(ifWill)) {
        const verb = conjugatePresent(m[2]!, m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${verb}`,
          why: `Never put "will" inside an "${m[1]}" clause — use Present Simple ("${m[1]} ${m[2]} ${verb}") (Rule A).`,
          rule: 'A',
        });
      }
      const zeroPast =
        /\b(whenever|when)\s+[^.!?,]{3,55},\s*(it|steam|ice|frost|water)\s+(melted|boiled|froze|rose|shrank|evaporated|condensed|floated)\b/gi;
      const presMap: Record<string, string> = {
        melted: 'melts',
        boiled: 'boils',
        froze: 'freezes',
        rose: 'rises',
        shrank: 'shrinks',
        evaporated: 'evaporates',
        condensed: 'condenses',
        floated: 'floats',
      };
      for (const m of text.matchAll(zeroPast)) {
        const fixed = presMap[m[3]!.toLowerCase()] ?? m[3]!;
        pushUnique(fixes, {
          from: `${m[2]} ${m[3]}`,
          to: `${m[2]} ${fixed}`,
          why: `Zero Conditional general facts use Present Simple in both halves ("${m[2]} ${fixed}"), not Past Simple (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bwhen\s+(it\s+(?:rains|snows|freezes)|you\s+win)\s+tomorrow\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `if ${m[1]} tomorrow`,
          why: 'Use "if" (not "when") for an uncertain future possibility like tomorrow’s weather or winning (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Pair Zero Conditional facts ("Whenever temperatures drop…, frost coats…") with a specific First Conditional plan ("If a breeze arrives tomorrow, I will…").',
      needBothRules: 'Include BOTH Rule A (Zero Conditional: Present Simple + Present Simple) AND Rule B (First Conditional: If + Present Simple, will + verb).',
      needVocab: 'Use two words from Vocabulary, like "melt", "evaporate", "condense", "shrink", "frost", "humid", "breeze", "boil", "float", or "absorb".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} contrasting general facts with a specific tomorrow plan.`,
      praise: 'Clear conditional contrast! Zero Conditional for always-true facts, and First Conditional for specific future possibilities.',
    },
  },

  'day-49': {
    vocab: [
      /\bstraps?\b/i,
      /\bbuckles?\b/i,
      /\blatch(?:es)?\b/i,
      /\bcords?\b/i,
      /\bchargers?\b/i,
      /\bhinges?\b/i,
      /\bdurable\b/i,
      /\bsturd(?:y|ier|iest)\b/i,
      /\bwarrant(?:y|ies)\b/i,
      /\bexchang(?:e|es|ed|ing)\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:a|an|the|this|that|these|those|durable|sturdy|metal|plastic|braided|steel|aluminum|padded|new|old|fragile|extra)\s+(?:[a-z]+\s+)?ones?|another\s+(?!straps\b|buckles\b|latches\b|cords\b|chargers\b|hinges\b|tools\b)[a-z]{2,}|the\s+other(?:\s+one|\s+[a-z]{2,})?|other\s+[a-z]{2,}s|others(?!\s+(?:customers|campers|shoppers|people|chargers|straps|models|tools)\b))\b/gi,
    ruleARx:
      /\b(?:a|an|the|this|that|these|those|durable|sturdy|metal|plastic|braided|steel|aluminum|padded|new|old|fragile|extra)\s+(?:[a-z]+\s+)?ones?\b/i,
    ruleBRx:
      /\b(?:another\s+(?!straps\b|buckles\b|latches\b|cords\b|chargers\b|hinges\b|tools\b)[a-z]{2,}|the\s+other(?:\s+one|\s+[a-z]{2,})?|other\s+[a-z]{2,}s|others(?!\s+(?:customers|campers|shoppers|people|chargers|straps|models|tools)\b))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(these|those)\s+((?:[a-z]+\s+)?)one\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}ones`.replace(/\s+/g, ' '),
          why: `Use plural "ones" after "${m[1]}": "${m[1]} ${m[2]}ones" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\banother\s+((?:[a-z]+\s+)?)(straps|buckles|latches|cords|chargers|hinges|tools|bottles|models|options|items)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `other ${m[1]}${m[2]}`.replace(/\s+/g, ' '),
          why: `"Another" only takes a singular noun — use "other" before plural "${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\bothers\s+(customers|campers|shoppers|people|chargers|straps|buckles|latches|cords|tools|models|items|friends)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `other ${m[1]}`,
          why: `"Others" stands alone as a pronoun (never before a noun) — say "other ${m[1]}" or "others" alone (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bthe\s+others\s+(charger|strap|buckle|latch|cord|hinge|one|tool|bottle)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `the other ${m[1]}`,
          why: `Drop the "-s" before a noun: "the other ${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\b(water|milk|coffee|tea|advice|information)\b[^.!?]{0,25}\b(?:a\s+)?(cold|warm|hot|fresh|good|new)\s+one\b/gi,
      )) {
        pushUnique(fixes, {
          from: `${m[2]} one`,
          to: `${m[2]} ${m[1]}`,
          why: `Never replace an uncountable noun like "${m[1]}" with "one" — repeat "${m[2]} ${m[1]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(buy|carry|need|want|find)\s+(durable|sturdy|metal|plastic|steel|nylon|new|old)\s+((?:[a-z]+\s+)?)one\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} a ${m[2]} ${m[3]}one`.replace(/\s+/g, ' '),
          why: `Singular countable "one" needs an article like "a": "${m[1]} a ${m[2]} ${m[3]}one" (Rule A).`,
          rule: 'A',
        });
      }
      if (/\btwo\s+[a-z]+s\b[^.!?]{0,45}\bone\b[^.!?]{0,30}\band\s+another\b/i.test(text)) {
        pushUnique(fixes, {
          from: 'and another',
          to: 'and the other',
          why: 'For the second of exactly two items, use "the other" (not "another") (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Replace repeated nouns cleanly using "a durable one", "sturdy ones", "another", "the other", and "others".',
      needBothRules: 'Include BOTH Rule A ("one / ones" for countable nouns) AND Rule B ("another / other / the other / others").',
      needVocab: 'Use two words from Vocabulary, like "strap", "buckle", "latch", "cord", "charger", "hinge", "durable", "sturdy", "warranty", or "exchange".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} comparing two everyday gadgets or pieces of gear.`,
      praise: 'Smooth reference words! Zero clumsy noun repetition and spot-on another / other / the other / others control.',
    },
  },

  'day-50': {
    vocab: [
      /\bchores?\b/i,
      /\bfavors?\b/i,
      /\bresearch\b/i,
      /\bmistakes?\b/i,
      /\bexcuses?\b/i,
      /\blaundry\b/i,
      /\bmess(?:es)?\b/i,
      /\binventor(?:y|ies)\b/i,
      /\bpharmac(?:y|ies)\b/i,
      /\btid(?:y|ies|ied|ying)\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:make|makes|made|making)\s+(?:a\s+|an\s+|the\s+|some\s+|any\s+|my\s+|our\s+|your\s+)?(?:[a-z]+\s+)?(?:plans?|decisions?|efforts?|mistakes?|excuses?|mess(?:es)?|progress|changes?|promises?|lists?)|(?:do|does|did|doing)\s+(?:(?:me|him|her|us|them|(?:my|our|the)\s+[a-z]+)\s+)?(?:a\s+|the\s+|my\s+|our\s+|your\s+|some\s+)?(?:[a-z]+\s+)?(?:favors?|chores?|research|laundry|work|homework|dishes|errands)|(?:take|takes|took|taking)\s+(?:a\s+)?(?:[a-z]+\s+)?(?:breaks?|notes?|walks?|rests?)|(?:have|has|had|having)\s+(?:a\s+)?(?:[a-z]+\s+)?(?:chats?|laughs?|talks?|looks?))\b/gi,
    ruleARx:
      /\b(?:make|makes|made|making)\s+(?:a\s+|an\s+|the\s+|some\s+|any\s+|my\s+|our\s+|your\s+)?(?:[a-z]+\s+)?(?:plans?|decisions?|efforts?|mistakes?|excuses?|mess(?:es)?|progress|changes?|promises?|lists?)\b/i,
    ruleBRx:
      /\b(?:(?:do|does|did|doing)\s+(?:(?:me|him|her|us|them|(?:my|our|the)\s+[a-z]+)\s+)?(?:a\s+|the\s+|my\s+|our\s+|your\s+|some\s+)?(?:[a-z]+\s+)?(?:favors?|chores?|research|laundry|work|homework|dishes|errands)|(?:take|takes|took|taking)\s+(?:a\s+)?(?:[a-z]+\s+)?(?:breaks?|notes?|walks?|rests?)|(?:have|has|had|having)\s+(?:a\s+)?(?:[a-z]+\s+)?(?:chats?|laughs?|talks?|looks?))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const doToMake: Record<string, string> = { do: 'make', does: 'makes', did: 'made', doing: 'making' };
      const makeToDo: Record<string, string> = { make: 'do', makes: 'does', made: 'did', making: 'doing' };
      const makeToTake: Record<string, string> = { make: 'take', makes: 'takes', made: 'took', making: 'taking' };
      const doToHave: Record<string, string> = { do: 'have', does: 'has', did: 'had', doing: 'having' };

      for (const m of text.matchAll(
        /\b(do|does|did|doing)\s+((?:a|an|the|some|my|our)\s+)?((?:[a-z]+\s+)?)(plans?|decisions?|efforts?|mistakes?|excuses?|mess(?:es)?|progress)\b/gi,
      )) {
        const fixed = doToMake[m[1]!.toLowerCase()] ?? 'make';
        pushUnique(fixes, {
          from: m[0],
          to: `${fixed} ${m[2] ?? ''}${m[3] ?? ''}${m[4]}`.replace(/\s+/g, ' ').trim(),
          why: `Use "${fixed}" (not "${m[1]}") with "${m[4]}" — we create outcomes with "make" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(make|makes|made|making)\s+((?:me|him|her|us|them)\s+)?((?:a|the|my|our|some|quick)\s+)?((?:[a-z]+\s+)?)(favors?|chores?|research|laundry|homework)\b/gi,
      )) {
        const fixed = makeToDo[m[1]!.toLowerCase()] ?? 'do';
        pushUnique(fixes, {
          from: m[0],
          to: `${fixed} ${m[2] ?? ''}${m[3] ?? ''}${m[4] ?? ''}${m[5]}`.replace(/\s+/g, ' ').trim(),
          why: `Use "${fixed}" (not "${m[1]}") for tasks, research, and favors like "${m[5]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(make|makes|made)\s+(a\s+(?:[a-z]+\s+)?break)\b/gi)) {
        const fixed = makeToTake[m[1]!.toLowerCase()] ?? 'take';
        pushUnique(fixes, {
          from: m[0],
          to: `${fixed} ${m[2]}`,
          why: `Say "${fixed} ${m[2]}", not "${m[1]} ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(do|does|did)\s+(a\s+(?:[a-z]+\s+)?chat)\b/gi)) {
        const fixed = doToHave[m[1]!.toLowerCase()] ?? 'have';
        pushUnique(fixes, {
          from: m[0],
          to: `${fixed} ${m[2]}`,
          why: `Say "${fixed} ${m[2]}", not "${m[1]} ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Pair natural collocations: "make a plan / mistake / effort" with "do chores / a favor / research / the laundry" and "take a break / have a chat".',
      needBothRules: 'Include BOTH Rule A ("make" + plan/decision/effort/mistake/excuse/mess) AND Rule B ("do" + favor/chores/research/laundry or "take a break / have a chat").',
      needVocab: 'Use two words from Vocabulary, like "chore", "favor", "research", "mistake", "excuse", "laundry", "mess", "pharmacy", or "tidy".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about your weekly errands and chores.`,
      praise: 'Natural American collocations! Clean make vs. do choices plus smooth take/have expressions.',
    },
  },

  'day-51': {
    vocab: [
      /\bresponsible\b/i,
      /\binterested\b/i,
      /\bsimilar\b/i,
      /\bdifferent\b/i,
      /\beager\b/i,
      /\bcapable\b/i,
      /\bfond\b/i,
      /\bstrict\b/i,
      /\brookies?\b/i,
      /\bteammates?\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:good|bad|great)\s+at|interested\s+in|excited\s+about|worried\s+about|(?:proud|tired|afraid|scared|fond|capable)\s+of|different\s+from|(?:similar|kind|nice|polite)\s+to|(?:responsible|ready|eager|famous|grateful)\s+for|(?:strict|patient|pleased)\s+with)\s+[a-z]{2,}\b/gi,
    ruleARx: /\b(?:(?:good|bad|great)\s+at|interested\s+in|excited\s+about|worried\s+about|(?:proud|tired|afraid|scared|fond|capable)\s+of)\s+[a-z]{2,}\b/i,
    ruleBRx: /\b(?:different\s+from|(?:similar|kind|nice|polite)\s+to|(?:responsible|ready|eager|famous|grateful)\s+for|(?:strict|patient|pleased)\s+with)\s+[a-z]{2,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(
        /\b(good|bad|great)\s+in\s+([a-z]{3,}ing|soccer|math|coding|cooking|sports|chess|music|tennis|science|writing|reading|swimming|drawing|wiring)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} at ${m[2]}`,
          why: `Use "at" for skills: "${m[1]} at ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bproud\s+for\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'proud of',
          why: 'Always pair "proud" with "of" (never "for") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\binterested\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `interested in ${ing}`,
          why: `Pair "interested" with "in + -ing": "interested in ${ing}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bcapable\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `capable of ${ing}`,
          why: `Pair "capable" with "of + -ing": "capable of ${ing}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bdifferent\s+of\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'different from',
          why: 'Say "different from" (never "different of") (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bsimilar\s+(?:with|of)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'similar to',
          why: 'Always pair "similar" with "to" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bresponsible\s+of\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'responsible for',
          why: 'Always pair "responsible" with "for" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bresponsible\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `responsible for ${ing}`,
          why: `Use "responsible for + -ing": "responsible for ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more adjective + preposition pairs: "good at", "interested in", "proud of", "capable of", "responsible for", and "different from".',
      needBothRules: 'Include BOTH Rule A (at / in / about / of) AND Rule B (from / to / for / with).',
      needVocab: 'Use two words from Vocabulary, like "responsible", "interested", "similar", "different", "eager", "capable", "fond", "rookie", or "teammate".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about a club, team, or skill you enjoy.`,
      praise: 'Exact adjective + preposition pairs! Clean prepositions and -ing verbs after every preposition.',
    },
  },

  'day-52': {
    vocab: [
      /\bdepend(?:s|ed|ing)?\b/i,
      /\bheadsets?\b/i,
      /\bbookings?\b/i,
      /\bprompt(?:ly)?\b/i,
      /\brel(?:y|ies|ied|ying)\b/i,
      /\binsist(?:s|ed|ing)?\b/i,
      /\breconfirm(?:s|ed|ing)?\b/i,
      /\bvanpools?\b/i,
      /\btraffic\b/i,
      /\bupdates?\b|\bupdat(?:ed|ing)\b/i,
    ],
    allGrammarRx:
      /\b(?:depend(?:s|ed|ing)?\s+on|rel(?:y|ies|ied|ying)\s+on|wait(?:s|ed|ing)?\s+for|belong(?:s|ed|ing)?\s+to|listen(?:s|ed|ing)?\s+to|agree(?:s|d|ing)?\s+with|appl(?:y|ies|ied|ying)\s+for|apologiz(?:e|es|ed|ing)\s+for\s+[a-z]{3,}ing|insist(?:s|ed|ing)?\s+on\s+[a-z]{3,}ing|(?:discuss(?:es|ed|ing)?|call(?:s|ed|ing)?|enter(?:s|ed|ing)?|answer(?:s|ed|ing)?)\s+(?!about\b|to\b|into\b)(?:the|my|our|a|every|each|[a-z]{3,}))\b/gi,
    ruleARx:
      /\b(?:depend(?:s|ed|ing)?\s+on|rel(?:y|ies|ied|ying)\s+on|wait(?:s|ed|ing)?\s+for|belong(?:s|ed|ing)?\s+to|listen(?:s|ed|ing)?\s+to|agree(?:s|d|ing)?\s+with|appl(?:y|ies|ied|ying)\s+for)\b/i,
    ruleBRx:
      /\b(?:apologiz(?:e|es|ed|ing)\s+for\s+[a-z]{3,}ing|insist(?:s|ed|ing)?\s+on\s+[a-z]{3,}ing|(?:discuss(?:es|ed|ing)?|call(?:s|ed|ing)?|enter(?:s|ed|ing)?|answer(?:s|ed|ing)?)\s+(?!about\b|to\b|into\b)(?:the|my|our|a|every|each|[a-z]{3,}))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(depend(?:s|ed|ing)?|rel(?:y|ies|ied|ying))\s+of\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} on`,
          why: `Always pair "${m[1]}" with "on" (never "of") (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(belong(?:s|ed)?)\s+with\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} to`,
          why: 'Use "belong to" for ownership (never "belong with") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(listen(?:s|ed|ing)?)\s+(the|my|our|every|this|that|him|her|me|us|them)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} to ${m[2]}`,
          why: `Include "to" after "listen" before an object: "${m[1]} to ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(wait(?:s|ed|ing)?)\s+(the|a|my|our)\s+(?:[a-z]+\s+)?(bus|train|vanpool|driver|doctor|dentist|checkup|update|call)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: m[0].replace(/\b(wait(?:s|ed|ing)?)\s+/i, '$1 for '),
          why: 'Include "for" before what you are waiting for: "wait for …" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(discuss(?:es|ed|ing)?)\s+about\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: m[1]!,
          why: `"Discuss" takes a direct object with NO "about": "${m[1]} [topic]" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(call(?:s|ed|ing)?)\s+to\s+(the|my|our|a|patients|him|her|me|us|them)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}`,
          why: `Drop "to" after "call": "${m[1]} ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(enter(?:s|ed|ing)?)\s+into\s+(the\s+(?:[a-z]+\s+)?(?:room|building|clinic|office|hall|lobby))\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}`,
          why: `Drop "into" after "enter" for physical spaces: "${m[1]} ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(apologiz(?:e|es|ed))\s+for\s+(arrive|be|miss|come|delay|forget|leave|call)\b/gi)) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} for ${ing}`,
          why: `Use verb-ing after the preposition "for": "${m[1]} for ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(insist(?:s|ed)?)\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} on ${ing}`,
          why: `Pair "insist" with "on + -ing": "${m[1]} on ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Use more verb + preposition partners ("depend on", "rely on", "listen to", "apologize for + -ing", "insist on + -ing") and clean zero-prep verbs ("call", "discuss").',
      needBothRules: 'Include BOTH Rule A (depend/rely on, wait for, belong/listen to, agree with) AND Rule B (prep + -ing OR zero-prep discuss/call/enter).',
      needVocab: 'Use two words from Vocabulary, like "depend", "headset", "booking", "prompt", "rely", "insist", "reconfirm", "vanpool", "traffic", or "update".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about commuting and keeping bookings on schedule.`,
      praise: 'Spot-on verb + preposition control! Clean fixed partners, prep + -ing, and zero extra prepositions on call/discuss/enter.',
    },
  },

  'day-53': {
    vocab: [
      /\bfootbridges?\b/i,
      /\bmeadows?\b/i,
      /\bgreenhouses?\b/i,
      /\bpathways?\b/i,
      /\btunnels?\b/i,
      /\bfountains?\b/i,
      /\briverbanks?\b/i,
      /\borchards?\b/i,
      /\bponds?\b/i,
      /\bshade\b/i,
    ],
    allGrammarRx:
      /\b(?:at\s+the\s+(?:[a-z]+\s+)?(?:fountain|archway|entrance|gate|corner|bench|desk|station)|on\s+(?:[A-Z][a-z]+\s+(?:Street|Avenue|Road|Lane)|the\s+(?:wall|bridge|boardwalk|bench|grass|path))|in\s+the\s+(?:[a-z]+\s+)?(?:shade|pond|greenhouse|park|meadow|orchard|city|garden|room|building)|(?:into|out\s+of|through|across|along|toward)\s+(?:the|a|an|my|our)\s+[a-z]{2,})\b/gi,
    ruleARx:
      /\b(?:at\s+the\s+(?:[a-z]+\s+)?(?:fountain|archway|entrance|gate|corner|bench|desk|station)|on\s+(?:[A-Z][a-z]+\s+(?:Street|Avenue|Road|Lane)|the\s+(?:wall|bridge|boardwalk|bench|grass|path))|in\s+the\s+(?:[a-z]+\s+)?(?:shade|pond|greenhouse|park|meadow|orchard|city|garden|room|building))\b/i,
    ruleBRx: /\b(?:into|out\s+of|through|across|along|toward)\s+(?:the|a|an|my|our)\s+[a-z]{2,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(
        /\b(meet(?:s|ing)?|met)\s+((?:[a-z]+\s+){0,3})(?:on|in)\s+(the\s+(?:[a-z]+\s+)?(?:fountain|archway|entrance))\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}at ${m[3]}`.replace(/\s+/g, ' '),
          why: `Use "at" for an exact meeting point: "${m[1]} … at ${m[3]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(walk(?:s|ed|ing)?|go(?:es)?|went|wind(?:s)?|wound|pass(?:es|ed|ing)?|stroll(?:s|ed|ing)?)\s+across\s+(the\s+(?:[a-z]+\s+)?(?:tunnel|woods|forest))\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} through ${m[2]}`,
          why: `Use "through" (not "across") when moving inside a 3D space like a tunnel or woods (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\b(step(?:s|ped|ping)?|walk(?:s|ed|ing)?)\s+in\s+(the\s+(?:[a-z]+\s+)?(?:greenhouse|meadow|orchard|room|building|garden))\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} into ${m[2]}`,
          why: `Use "into" for movement entering a space: "${m[1]} into ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\b(stroll(?:s|ed|ing)?|jog(?:s|ged|ging)?|walk(?:s|ed|ing)?|run(?:s)?|ran)\s+through\s+(the\s+(?:[a-z]+\s+)?(?:riverbank|pathway|shoreline|coast|sidewalk))\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} along ${m[2]}`,
          why: `Use "along" to follow a line like a riverbank or pathway (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(float(?:s|ed|ing)?|swim(?:s|ming)?|swam)\s+((?:[a-z]+ly\s+)?)at\s+(the\s+(?:[a-z]+\s+)?pond)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}in ${m[3]}`.replace(/\s+/g, ' '),
          why: `Use "in" for being inside water: "in ${m[3]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(sits?|stands?|is)\s+in\s+([A-Z][a-z]+\s+(?:Avenue|Street|Road|Boulevard))\b/g)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} on ${m[2]}`,
          why: `Use "on" with street names: "on ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(step(?:s|ped|ping)?)\s+out\s+(the\s+[a-z]+)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} out of ${m[2]}`,
          why: `Include "of" when exiting a place or weather: "${m[1]} out of ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Mix static locations ("at the fountain", "on River Street", "in the shade") with movement paths ("along the riverbank", "across the footbridge", "through the tunnel", "into the meadow").',
      needBothRules: 'Include BOTH Rule A (static place: in / on / at) AND Rule B (movement: into / out of / through / across / along / toward).',
      needVocab: 'Use two words from Vocabulary, like "footbridge", "meadow", "greenhouse", "pathway", "tunnel", "fountain", "riverbank", "orchard", "pond", or "shade".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} guiding the reader along your park route.`,
      praise: 'Vivid spatial precision! Crystal-clear in/on/at locations and smooth into/through/across/along movement.',
    },
  },

  'day-54': {
    vocab: [
      /\b(?:lend|lends|lent|lending)\b/i,
      /\bsuggest(?:s|ed|ing)?\b/i,
      /\bdescrib(?:e|es|ed|ing)\b/i,
      /\bintroduc(?:e|es|ed|ing)\b/i,
      /\btutors?\b|\btutor(?:ed|ing)\b/i,
      /\boutlines?\b|\boutlin(?:ed|ing)\b/i,
      /\bworksheets?\b/i,
      /\bsandpaper\b/i,
      /\bclamps?\b/i,
      /\bpliers\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:explain(?:s|ed|ing)?|describ(?:e|es|ed|ing)|introduc(?:e|es|ed|ing))\s+(?:to\s+(?:me|you|him|her|us|them)|[^.!?]{2,40}\s+to\s+(?:me|you|him|her|us|them|[a-z]+))|suggest(?:s|ed|ing)?\s+(?:[a-z]{3,}ing|that\s+[a-z]+)|borrow(?:s|ed|ing)?\s+[^.!?]{1,35}\s+from\b|(?:lend|lends|lent|lending)\s+(?:me|you|him|her|us|them|[a-z]+)\b|(?:bring|brings|brought|bringing)\s+[^.!?]{1,35}\s+here\b|(?:take|takes|took|taking)\s+(?:[^.!?]{1,35}\s+)?(?:home|there|away)\b)/gi,
    ruleARx:
      /\b(?:(?:explain(?:s|ed|ing)?|describ(?:e|es|ed|ing)|introduc(?:e|es|ed|ing))\s+(?:to\s+(?:me|you|him|her|us|them)|[^.!?]{2,40}\s+to\s+(?:me|you|him|her|us|them|[a-z]+))|suggest(?:s|ed|ing)?\s+(?:[a-z]{3,}ing|that\s+[a-z]+))\b/i,
    ruleBRx:
      /\b(?:borrow(?:s|ed|ing)?\s+[^.!?]{1,35}\s+from\b|(?:lend|lends|lent|lending)\s+(?:me|you|him|her|us|them|[a-z]+)\b|(?:bring|brings|brought|bringing)\s+[^.!?]{1,35}\s+here\b|(?:take|takes|took|taking)\s+(?:[^.!?]{1,35}\s+)?(?:home|there|away)\b)/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(explain(?:s|ed)?|describ(?:e|es|ed))\s+(me|him|her|us|them)\s+(how|why|what)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} to ${m[2]} ${m[3]}`,
          why: `Always include "to" before the person after "${m[1]}": "${m[1]} to ${m[2]} ${m[3]}…" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(explain(?:s|ed)?|describ(?:e|es|ed))\s+(me|him|her|us|them|your\s+[a-z]+)\s+(?!to\b|how\b|why\b|what\b)((?:this|that|the|a|my|our)\s+[a-z]+(?:\s+[a-z]+)?)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[3]} to ${m[2]}`,
          why: `Never put a person directly after "${m[1]}" — say "${m[1]} ${m[3]} to ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(suggest(?:s|ed)?)\s+(me|him|her|us|them|you)\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${ing}`,
          why: `Never use "suggest + person + to" — say "${m[1]} ${ing}" or "${m[1]} that + subject + base verb" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(borrow(?:s|ed)?)\s+(me|you|him|her|us|them)\s+((?:a|an|the|two|some|my|your)\s+[a-z]+|[a-z]+)\b/gi)) {
        const v = m[1]!.toLowerCase();
        const lendForm = v === 'borrowed' ? 'lent' : v === 'borrows' ? 'lends' : 'lend';
        pushUnique(fixes, {
          from: m[0],
          to: `${lendForm} ${m[2]} ${m[3]}`,
          why: `You "borrow FROM" someone and "lend TO" someone — say "${lendForm} ${m[2]} ${m[3]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(lend|lends|lent)\s+((?:a|an|the|my|your|some)\s+[a-z]+(?:\s+[a-z]+)?)\s+from\b/gi)) {
        const v = m[1]!.toLowerCase();
        const bor = v === 'lent' ? 'borrowed' : v === 'lends' ? 'borrows' : 'borrow';
        pushUnique(fixes, {
          from: m[0],
          to: `${bor} ${m[2]} from`,
          why: `Receiving an item uses "borrow … from", not "${m[1]} … from" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(take|takes|took)\s+((?:your|my|the|our|his|her)\s+[a-z]+(?:\s+[a-z]+){0,2})\s+(back\s+)?here\b/gi)) {
        const v = m[1]!.toLowerCase();
        const br = v === 'took' ? 'brought' : v === 'takes' ? 'brings' : 'bring';
        pushUnique(fixes, {
          from: m[0],
          to: `${br} ${m[2]} ${m[3] ?? ''}here`.replace(/\s+/g, ' '),
          why: 'Use "bring" for movement toward HERE, and "take" for movement away from here (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Practice "explain/describe [thing] to [person]", "suggest + -ing", "borrow from / lend to", and "bring here / take home".',
      needBothRules: 'Include BOTH Rule A (explain/describe/introduce … to [person] OR suggest + -ing/that) AND Rule B (borrow/lend OR bring/take).',
      needVocab: 'Use two words from Vocabulary, like "lend", "suggest", "describe", "introduce", "tutor", "outline", "worksheet", "sandpaper", "clamp", or "pliers".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about studying together or sharing tools.`,
      praise: 'Clean verb objects! Crisp "explain/describe … to", "suggest + -ing", and accurate borrow/lend & bring/take directions.',
    },
  },

  'day-55': {
    vocab: [
      /\bcrusts?\b/i,
      /\bfillings?\b/i,
      /\bjudges?\b/i,
      /\bentr(?:y|ies)\b/i,
      /\bribbons?\b/i,
      /\bstalls?\b/i,
      /\bvendors?\b/i,
      /\bcanop(?:y|ies)\b/i,
      /\bcontestants?\b/i,
      /\bsamples?\b/i,
    ],
    allGrammarRx:
      /\b(?:all\s+(?:the\s+|my\s+|our\s+)?[a-z]{2,}s|(?:every|each)\s+(?!stalls\b|judges\b|vendors\b|contestants\b|entries\b|canopies\b|pies\b|people\b)[a-z]{2,}|(?:the|my|our|a)\s+whole\s+[a-z]{2,}|most\s+(?!of\s+(?:people|fairgoers|contestants|bakers|visitors|students)\b)(?:of\s+(?:the|my|our|these|those|us|them)|[a-z]{3,}s)|none\s+of\s+(?:the|my|our|these|those|us|them))\b/gi,
    ruleARx:
      /\b(?:all\s+(?:the\s+|my\s+|our\s+)?[a-z]{2,}s|(?:every|each)\s+(?!stalls\b|judges\b|vendors\b|contestants\b|entries\b|canopies\b|pies\b|people\b)[a-z]{2,}|(?:the|my|our|a)\s+whole\s+[a-z]{2,})\b/i,
    ruleBRx:
      /\b(?:most\s+(?!of\s+(?:people|fairgoers|contestants|bakers|visitors|students)\b)(?:of\s+(?:the|my|our|these|those|us|them)|[a-z]{3,}s)|none\s+of\s+(?:the|my|our|these|those|us|them))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bwhole\s+(the|my|our|this|that)\s+([a-z]+)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} whole ${m[2]}`,
          why: `Put "${m[1]}" BEFORE "whole": "${m[1]} whole ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      const everyPlural =
        /\b(every|each)\s+(stalls|judges|vendors|contestants|entries|canopies|pies|people|days|hours|volunteers|booths|samples)\b/gi;
      const singNoun: Record<string, string> = {
        stalls: 'stall',
        judges: 'judge',
        vendors: 'vendor',
        contestants: 'contestant',
        entries: 'entry',
        canopies: 'canopy',
        pies: 'pie',
        people: 'person',
        days: 'day',
        hours: 'hour',
        volunteers: 'volunteer',
        booths: 'booth',
        samples: 'sample',
      };
      for (const m of text.matchAll(everyPlural)) {
        const sg = singNoun[m[2]!.toLowerCase()] ?? m[2]!.slice(0, -1);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${sg}`,
          why: `"${m[1]}" always takes a SINGULAR noun: "${m[1]} ${sg}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(every|each)\s+(vendor|stall|judge|contestant|booth|volunteer|entry)\s+(open|bring|write|receive|taste|work|run|check)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${thirdPersonVerb(m[3]!)}`,
          why: `Use a singular verb after "${m[1]} ${m[2]}": "${thirdPersonVerb(m[3]!)}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bmost\s+of\s+(people|fairgoers|contestants|bakers|visitors|students|friends|neighbors|customers)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `most ${m[1]}`,
          why: `For people or things in general, drop "of": "most ${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(most|none)\s+(the|my|our|these|those)\s+([a-z]+)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} of ${m[2]} ${m[3]}`,
          why: `Include "of" before "${m[2]}": "${m[1]} of ${m[2]} ${m[3]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bnone\s+(pie|pies|canopy|canopies|entry|entries|stall|stalls|vendor|vendors|booth|booths)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `none of the ${m[1]}`,
          why: `Use "none of the + plural noun" before a noun: "none of the ${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more whole-group determiners: "every stall", "each contestant", "the whole street", "most visitors", and "none of the canopies".',
      needBothRules: 'Include BOTH Rule A ("all / every / each / the whole") AND Rule B ("most / most of / none of").',
      needVocab: 'Use two words from Vocabulary, like "crust", "filling", "judge", "entry", "ribbon", "stall", "vendor", "canopy", "contestant", or "sample".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} describing your local fair or market.`,
      praise: 'Clean group determiners! Singular every/each, "the whole + noun", general "most", and specific "most of / none of".',
    },
  },

  'day-56': {
    vocab: [
      /\bhospitality\b/i,
      /\breservations?\b/i,
      /\bsuites?\b/i,
      /\bamenit(?:y|ies)\b/i,
      /\bcourteous\b/i,
      /\baccommodat(?:e|es|ed|ing)\b/i,
      /\bcomplimentary\b/i,
      /\bbeverages?\b/i,
      /\bseating\b/i,
      /\bcheckout\b/i,
    ],
    allGrammarRx:
      /\b(?:would\s+you\s+mind\s+(?:[a-z]{3,}ing|if\s+I\s+[a-z]{2,})|could\s+I\s+possibly\s+(?!to\b)[a-z]{2,}|I\s+(?:was\s+wondering|wonder)\s+if\s+(?!could\b|can\b|would\b|is\b|are\b)[a-z]+\s+(?:could|can|might|would|is|are|have)|would\s+you\s+like\s+(?:to\s+[a-z]{2,}|a\s+|an\s+|some\s+|the\s+)|would\s+you\s+care\s+to\s+[a-z]{2,}|shall\s+I\s+(?!to\b)[a-z]{2,}|let\s+me\s+(?!to\b)[a-z]{2,})\b/gi,
    ruleARx:
      /\b(?:would\s+you\s+mind\s+(?:[a-z]{3,}ing|if\s+I\s+[a-z]{2,})|could\s+I\s+possibly\s+(?!to\b)[a-z]{2,}|I\s+(?:was\s+wondering|wonder)\s+if\s+(?!could\b|can\b|would\b|is\b|are\b)[a-z]+\s+(?:could|can|might|would|is|are|have))\b/i,
    ruleBRx:
      /\b(?:would\s+you\s+like\s+(?:to\s+[a-z]{2,}|a\s+|an\s+|some\s+|the\s+)|would\s+you\s+care\s+to\s+[a-z]{2,}|shall\s+I\s+(?!to\b)[a-z]{2,}|let\s+me\s+(?!to\b)[a-z]{2,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bwould\s+you\s+mind\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `Would you mind ${ing}`,
          why: `Always use verb-ing after "Would you mind": "Would you mind ${ing}…" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(I\s+(?:was\s+wondering|wonder)\s+if)\s+(could|can|would)\s+(I|we|you|they)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[3]} ${m[2]}`,
          why: `Keep statement word order (subject before "${m[2]}") after "I was wondering if" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bcould\s+I\s+possibly\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `Could I possibly ${m[1]}`,
          why: 'Use a bare base verb (no "to") after "Could I possibly" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\bwould\s+you\s+like\s+(sitting|tasting|trying|having|staying|walking|eating|drinking|joining|visiting|taking|waiting)\b/gi,
      )) {
        const base = fromGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `Would you like to ${base}`,
          why: `Use "Would you like to + base verb" (not "-ing") for offers and invitations (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bwould\s+you\s+care\s+(sitting|tasting|trying|joining|walking|staying)\b/gi)) {
        const base = fromGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `Would you care to ${base}`,
          why: `Use "Would you care to + base verb": "Would you care to ${base}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(let\s+me|shall\s+I)\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}`,
          why: `Drop "to" after "${m[1]}" — use the base verb directly (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Blend softened requests ("Would you mind waiting…?", "I was wondering if…") with warm offers ("Would you like…?", "Shall I…?", "Let me…").',
      needBothRules: 'Include BOTH Rule A (Would you mind + -ing / Could I possibly / I was wondering if) AND Rule B (Would you like / Shall I / Let me / Would you care to).',
      needVocab: 'Use two words from Vocabulary, like "hospitality", "reservation", "suite", "amenity", "courteous", "accommodate", "complimentary", "beverage", or "checkout".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} continuing the polite hotel or cafe exchange.`,
      praise: 'Gracious, polished hospitality English! Clean -ing after Would you mind, statement order after wondering if, and warm offers.',
    },
  },

  'day-57': {
    vocab: [
      /\bsmoothly\b/i,
      /\bscreenings?\b/i,
      /\bvenues?\b/i,
      /\bcoordinat(?:e|es|ed|ing)\b/i,
      /\battendees?\b/i,
      /\bsupplies\b/i,
      /\bsetups?\b/i,
      /\blabel(?:s|ed|ing)?\b/i,
      /\befficient\b/i,
      /\bassign(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:so\s+that\s+(?:I|you|we|they|he|she|it|(?:every|each|all|the|our|my)\s+[a-z]+|beginners|guests|everyone)\s+[a-z]{2,}|in\s+order\s+(?:not\s+)?to\s+[a-z]{2,}|therefore|as\s+a\s+result|(?:besides|as\s+well\s+as)\s+(?:[a-z]{3,}ing|(?:the|a|an|my|our|extra|free)\s+[a-z]+))\b/gi,
    ruleARx:
      /\b(?:so\s+that\s+(?:I|you|we|they|he|she|it|(?:every|each|all|the|our|my)\s+[a-z]+|beginners|guests|everyone)\s+[a-z]{2,}|in\s+order\s+(?:not\s+)?to\s+[a-z]{2,})\b/i,
    ruleBRx:
      /\b(?:therefore|as\s+a\s+result|(?:besides|as\s+well\s+as)\s+(?:[a-z]{3,}ing|(?:the|a|an|my|our|extra|free)\s+[a-z]+))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bfor\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `in order to ${m[1]}`,
          why: `Never write "for to" — use "in order to ${m[1]}" (or plain "to ${m[1]}") for purpose (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bin\s+order\s+not\s+(?!to\b)([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `in order not to ${m[1]}`,
          why: `Keep "to" after "not": "in order not to ${m[1]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bso\s+that\s+(find|avoid|get|sit|check|make|keep|save|help|see|hear|finish)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `so that you can ${m[1]}`,
          why: '"So that" needs a subject + verb ("so that you can…"), not a bare verb (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(besides|as\s+well\s+as)\s+(check|coordinate|sweep|welcome|label|assign|test|greet|serve|prepare|pack|print)\b/gi,
      )) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${ing}`,
          why: `Use verb-ing (or a noun) after "${m[1]}": "${m[1]} ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Connect your event plan with "in order to", "so that + subject + can", "therefore / as a result", and "besides / as well as + -ing".',
      needBothRules: 'Include BOTH Rule A (purpose: "so that / in order to") AND Rule B (result/addition: "therefore / as a result / besides / as well as").',
      needVocab: 'Use two words from Vocabulary, like "smoothly", "screening", "venue", "coordinate", "attendee", "supplies", "setup", "label", "efficient", or "assign".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} explaining how you organize a smooth event.`,
      praise: 'Crisp cause, purpose, and addition linkers! Clean "so that + clause", "in order to", and "besides/as well as + -ing".',
    },
  },

  'day-58': {
    vocab: [
      /\bviewpoints?\b/i,
      /\bdebates?\b|\bdebat(?:ed|ing)\b/i,
      /\bconvincing\b/i,
      /\brespectful(?:ly)?\b/i,
      /\bcriticiz(?:e|es|ed|ing)\b/i,
      /\bdisagree(?:s|d|ing)?\b/i,
      /\bfairly\b/i,
      /\boverrated\b/i,
      /\bsubtle\b/i,
      /\bcompromis(?:e|es|ed|ing)\b/i,
    ],
    allGrammarRx:
      /\b(?:in\s+my\s+view(?!,?\s*I\s+think\b)|tend(?:s|ed)?\s+to\s+[a-z]{2,}|(?:fairly|a\s+bit|to\s+some\s+extent)\s+[a-z]{3,}|I\s+see\s+your\s+point|up\s+to\s+a\s+point|fair\s+enough|I\s+(?:slightly\s+|completely\s+|respectfully\s+)?disagree|I\s+agree\s+with)\b/gi,
    ruleARx: /\b(?:in\s+my\s+view(?!,?\s*I\s+think\b)|tend(?:s|ed)?\s+to\s+[a-z]{2,}|(?:fairly|a\s+bit|to\s+some\s+extent)\s+[a-z]{3,})\b/i,
    ruleBRx: /\b(?:I\s+see\s+your\s+point|up\s+to\s+a\s+point|fair\s+enough|I\s+(?:slightly\s+|completely\s+|respectfully\s+)?disagree|I\s+agree\s+with)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bin\s+my\s+view,?\s+I\s+think\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'In my view,',
          why: 'Choose EITHER "In my view," OR "I think" — do not double them up (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(I|we|you|they)(?:\s+(?:am|are)|['’](?:m|re))\s+((?:completely|totally|slightly)\s+)?(disagree|agree)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2] ?? ''}${m[3]}`.replace(/\s+/g, ' '),
          why: `"${m[3]}" is a verb, not an adjective — drop "am/are" and say "${m[1]} ${m[2] ?? ''}${m[3]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(tend(?:s|ed)?)\s+([a-z]{3,}ing)\b/gi)) {
        const base = fromGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} to ${base}`,
          why: `Always follow "tend" with "to + base verb": "${m[1]} to ${base}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bto\s+some\s+point\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'to some extent',
          why: 'Use the fixed phrase "to some extent" OR "up to a point" (Rule A).',
          rule: 'A',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Soften your opinions ("In my view", "I tend to…", "fairly", "a bit") and bridge politely ("I see your point, though…", "up to a point").',
      needBothRules: 'Include BOTH Rule A (opinion/softening: "In my view / tend to / fairly / a bit") AND Rule B (polite bridge: "I see your point, though… / up to a point / Fair enough").',
      needVocab: 'Use two words from Vocabulary, like "viewpoint", "debate", "convincing", "respectful", "criticize", "disagree", "fairly", "overrated", "subtle", or "compromise".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} sharing your balanced take on a book or movie.`,
      praise: 'Thoughtful, respectful discussion style! Natural softening and smooth disagreement bridges.',
    },
  },

  'day-59': {
    vocab: [
      /\btradeoffs?\b/i,
      /\bdrawbacks?\b/i,
      /\bbenefits?\b/i,
      /\bweigh(?:s|ed|ing)?\b/i,
      /\bfactors?\b/i,
      /\bsecluded\b/i,
      /\bpractical\b/i,
      /\bsplit(?:s|ting)?\b/i,
      /\blodging\b/i,
      /\bappeal(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:on\s+the\s+(?:one|other)\s+hand|worth\s+(?:[a-z]{3,}ing|the\s+[a-z]+)|instead\s+of\s+(?:[a-z]{3,}ing|(?:the|a|an|my|our)\s+[a-z]+))\b/gi,
    ruleARx: /\bon\s+the\s+(?:one|other)\s+hand\b/i,
    ruleBRx: /\b(?:worth\s+(?:[a-z]{3,}ing|the\s+[a-z]+)|instead\s+of\s+(?:[a-z]{3,}ing|(?:the|a|an|my|our)\s+[a-z]+))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bin\s+(?:the\s+)?one\s+hand\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'On the one hand',
          why: 'Use the exact fixed phrase "On the one hand" (not "In one hand") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bon\s+other\s+hand\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'On the other hand',
          why: 'Include "the": "On the other hand" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bon\s+the\s+one\s+side\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'On the one hand',
          why: 'Pair "on the other hand" with "On the one hand" (not "On the one side") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bworth\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `worth ${ing}`,
          why: `Always use verb-ing after "worth": "worth ${ing}" (never "worth to ${m[1]}") (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bworth\s+([a-z]{3,}ing)\s+it\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `worth ${m[1]}`,
          why: `Drop the extra "it" at the end — just say "worth ${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\binstead\s+of\s+(drive|rush|sit|book|spend|pay|eat|stay|wait|fly|buy|rent|cook)\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `instead of ${ing}`,
          why: `Use verb-ing after "instead of": "instead of ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Balance both sides with "On the one hand…, on the other hand…" and evaluate choices using "worth + -ing" and "instead of + -ing".',
      needBothRules: 'Include BOTH Rule A ("On the one hand / On the other hand") AND Rule B ("worth + -ing" or "instead of + -ing").',
      needVocab: 'Use two words from Vocabulary, like "tradeoff", "drawback", "benefit", "weigh", "factor", "secluded", "practical", "split", "lodging", or "appeal".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} weighing the pros and drawbacks of your two choices.`,
      praise: 'Balanced decision-making English! Crisp on the one hand / on the other hand plus smooth worth + -ing and instead of + -ing.',
    },
  },

  'day-60': {
    vocab: [
      /\broughly\b/i,
      /\bnearly\b/i,
      /\baverages?\b/i,
      /\brates?\b/i,
      /\bfigures?\b/i,
      /\bdeclin(?:e|es|ed|ing)\b/i,
      /\busage\b/i,
      /\bpeaks?\b/i,
      /\btrack(?:s|ed|ing)?\b/i,
      /\bmileage\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:twice|half|three\s+times|four\s+times)\s+as\s+(?:fast|much|many|long|high|low|big|small|cheap|warm|loud|far|often)\s+as|(?:nearly|roughly)\s+(?:\$?\d[\d,.]*|twice|half|ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|a\s+hundred)|every\s+other\s+(?:day|week|month|morning|evening|weekend|year)|(?:increased?|rose|grew|dropped|fell|declined)\s+(?:by\s+[a-z0-9$%]+|from\s+[a-z0-9$,.]+\s+to\s+(?:nearly\s+|roughly\s+)?[a-z0-9$,.]+))\b/gi,
    ruleARx:
      /\b(?:(?:twice|half|three\s+times|four\s+times)\s+as\s+(?:fast|much|many|long|high|low|big|small|cheap|warm|loud|far|often)\s+as|(?:nearly|roughly)\s+(?:\$?\d[\d,.]*|twice|half|ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|a\s+hundred))\b/i,
    ruleBRx:
      /\b(?:every\s+other\s+(?:day|week|month|morning|evening|weekend|year)|(?:increased?|rose|grew|dropped|fell|declined)\s+(?:by\s+[a-z0-9$%]+|from\s+[a-z0-9$,.]+\s+to\s+(?:nearly\s+|roughly\s+)?[a-z0-9$,.]+))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const baseAdj: Record<string, string> = {
        faster: 'fast',
        cheaper: 'cheap',
        slower: 'slow',
        higher: 'high',
        lower: 'low',
        bigger: 'big',
        smaller: 'small',
        longer: 'long',
        more: 'much',
      };
      for (const m of text.matchAll(/\b(?:two\s+times|twice)\s+(?:as\s+)?(faster|cheaper|slower|higher|lower|bigger|smaller|longer|more)\s+as\b/gi)) {
        const base = baseAdj[m[1]!.toLowerCase()] ?? m[1]!;
        pushUnique(fixes, {
          from: m[0],
          to: `twice as ${base} as`,
          why: `Use the base form with "twice as … as": "twice as ${base} as" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(twice|half)\s+as\s+many\s+(electricity|water|gas|fuel|energy|money|time|usage|heat)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} as much ${m[2]}`,
          why: `Use "as much" (not "as many") before uncountable "${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(?:nearly\s+around|roughly\s+around|about\s+roughly|almost\s+nearly)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'roughly',
          why: 'Use ONE approximation word ("roughly" OR "nearly"), not two together (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bevery\s+(?:other|second)\s+(days|weeks|months|mornings|evenings|years)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `every other ${m[1]!.slice(0, -1)}`,
          why: `Use singular after "every other": "every other ${m[1]!.slice(0, -1)}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(increased?|rose|dropped|fell|declined)\s+of\s+(\d[\d,.]*)\s+to\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} from ${m[2]} to`,
          why: `Use "from … to …" for a start and end figure: "${m[1]} from ${m[2]} to …" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(increased?|rose|dropped|fell|declined)\s+with\s+(\d[\d,.]*\s*(?:%|percent))\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} by ${m[2]}`,
          why: `Use "by" for the size of a change: "${m[1]} by ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(fell|dropped)\s+down\s+to\s+(\d[\d,.]*\s*(?:%|percent))\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} by ${m[2]}`,
          why: `Use "${m[1]} by ${m[2]}" to state the size of a drop (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Describe your stats with "twice as fast/much as", "roughly / nearly", "every other day", and "dropped by / increased from … to".',
      needBothRules: 'Include BOTH Rule A (multipliers/estimates: "twice as … as / nearly / roughly") AND Rule B ("every other + singular" or "by / from … to").',
      needVocab: 'Use two words from Vocabulary, like "roughly", "nearly", "average", "rate", "figure", "decline", "usage", "peak", "track", or "mileage".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} comparing your numbers and trends.`,
      praise: 'Crisp numbers and trends! Accurate twice as … as, clean estimates, every other + singular, and exact by / from…to.',
    },
  },

  'day-61': {
    vocab: [
      /\bmix-ups?\b/i,
      /\bshipments?\b/i,
      /\bdamaged\b/i,
      /\bmisunderstandings?\b/i,
      /\bresolv(?:e|es|ed|ing)\b/i,
      /\breplacements?\b/i,
      /\binvoices?\b/i,
      /\bmismatched\b/i,
      /\breassur(?:e|es|ed|ing)\b/i,
      /\bverif(?:y|ies|ied|ying)\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:am|is|are|was|were|['’]m|['’]s|['’]re|wasn['’]t|weren['’]t|isn['’]t|aren['’]t)\s+supposed\s+to\s+[a-z]{2,}|turned\s+out\s+to\s+be|what\s+I\s+meant\s+was|that(?:['’]s|\s+is)\s+not\s+what\s+I\s+meant|(?:I|we)\s+(?:didn['’]t|did\s+not)\s+mean\s+to\s+[a-z]{2,})\b/gi,
    ruleARx:
      /\b(?:(?:am|is|are|was|were|['’]m|['’]s|['’]re|wasn['’]t|weren['’]t|isn['’]t|aren['’]t)\s+supposed\s+to\s+[a-z]{2,}|turned\s+out\s+to\s+be)\b/i,
    ruleBRx:
      /\b(?:what\s+I\s+meant\s+was|that(?:['’]s|\s+is)\s+not\s+what\s+I\s+meant|(?:I|we)\s+(?:didn['’]t|did\s+not)\s+mean\s+to\s+[a-z]{2,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(it|he|she|we|they|the\s+[a-z]+(?:\s+[a-z]+)?)\s+suppose\s+to\b/gi)) {
        const be = /^(?:we|they)$/i.test(m[1]!) ? 'were' : 'was';
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${be} supposed to`,
          why: `Include "be" and "-d" in "supposed": "${m[1]} ${be} supposed to …" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(they|we|(?:those|these|the)\s+(?:cups|bowls|plates|boxes|menus|orders))\s+was\s+supposed\s+to\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} were supposed to`,
          why: `Match plural "${m[1]}" with "were supposed to" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bturned\s+out\s+be\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'turned out to be',
          why: 'Include "to" before "be": "turned out to be" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(didn['’]t|did\s+not)\s+meant\s+to\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} mean to`,
          why: `Use the base verb "mean" after "${m[1]}": "${m[1]} mean to …" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bwhat\s+I\s+mean\s+was\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'what I meant was',
          why: 'Match past tense in both halves: "What I meant was …" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bthat(?:['’]s|\s+is)\s+not\s+what\s+I\s+mean\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: "That's not what I meant",
          why: 'Use past "meant" to clarify an earlier remark: "That’s not what I meant" (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Contrast expectations ("was supposed to…", "turned out to be…") with calm clarifications ("What I meant was…", "I didn’t mean to…").',
      needBothRules: 'Include BOTH Rule A ("be supposed to / turned out to be") AND Rule B ("What I meant was… / That’s not what I meant / I didn’t mean to…").',
      needVocab: 'Use two words from Vocabulary, like "mix-up", "shipment", "damaged", "misunderstanding", "resolve", "replacement", "invoice", "mismatched", "reassure", or "verify".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} calmly clearing up the mix-up.`,
      praise: 'Calm, diplomatic clarification! Crisp "be supposed to / turned out to be" and exact "meant / didn’t mean to" forms.',
    },
  },

  'day-62': {
    vocab: [
      /\b(?:get|gets|got|getting)\s+along\s+with\b/i,
      /\b(?:catch|catches|caught|catching)\s+up\s+with\b/i,
      /\bend(?:s|ed|ing)?\s+up\b/i,
      /\bturn(?:s|ed|ing)?\s+out\b/i,
      /\bcheck(?:s|ed|ing)?\s+(?:[a-z]+\s+)?out\b/i,
      /\bshow(?:s|ed|ing)?\s+up\b/i,
      /\bdrop(?:s|ped|ping)?\s+by\b/i,
      /\b(?:hang|hangs|hung|hanging)\s+out\b/i,
      /\b(?:bring|brings|brought|bringing)\s+up\b/i,
      /\breach(?:es|ed|ing)?\s+out\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:get|gets|got|getting)\s+along\s+with|(?:catch|catches|caught|catching)\s+up\s+with|show(?:s|ed|ing)?\s+up|check(?:s|ed|ing)?\s+(?:it|them)\s+out|check(?:s|ed|ing)?\s+out\s+(?!it\b|them\b)[a-z]{2,}|drop(?:s|ped|ping)?\s+by|(?:hang|hangs|hung|hanging)\s+out|(?:bring|brings|brought|bringing)\s+up|reach(?:es|ed|ing)?\s+out|end(?:s|ed|ing)?\s+up\s+(?:[a-z]{3,}ing|in\s+[a-z]+|at\s+[a-z]+)|turn(?:s|ed|ing)?\s+out\s+(?:to\s+be\s+)?[a-z]{3,})\b/gi,
    ruleARx:
      /\b(?:(?:get|gets|got|getting)\s+along\s+with|(?:catch|catches|caught|catching)\s+up\s+with|show(?:s|ed|ing)?\s+up|check(?:s|ed|ing)?\s+(?:it|them)\s+out|check(?:s|ed|ing)?\s+out\s+(?!it\b|them\b)[a-z]{2,}|drop(?:s|ped|ping)?\s+by|(?:hang|hangs|hung|hanging)\s+out|(?:bring|brings|brought|bringing)\s+up|reach(?:es|ed|ing)?\s+out)\b/i,
    ruleBRx: /\b(?:end(?:s|ed|ing)?\s+up\s+(?:[a-z]{3,}ing|in\s+[a-z]+|at\s+[a-z]+)|turn(?:s|ed|ing)?\s+out\s+(?:to\s+be\s+)?[a-z]{3,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(end(?:s|ed|ing)?)\s+up\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} up ${ing}`,
          why: `Always use verb-ing after "end up": "${m[1]} up ${ing}" (never "end up to ${m[2]}") (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bended\s+up\s+be\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'turned out to be',
          why: 'Use "turned out (to be)" to describe how an event finished (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bended\s+out\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'turned out',
          why: 'Say "turned out" (not "ended out") for how something finishes (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\b(get|gets|got|getting)\s+along\s+(?!with\b|well\b|great\b|fine\b|so\b|really\b|together\b|in\b|at\b|on\b)(everyone|everybody|her|him|them|my|our|his|their|[A-Z][a-z]+)\b/g,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} along with ${m[2]}`,
          why: `Keep "with" before a person: "${m[1]} along with ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(catch|catches|caught|catching)\s+up\s+(?!with\b|on\b|to\b|soon\b|later\b|after\b|at\b|in\b)(everyone|everybody|her|him|them|my|our|his|their|[A-Z][a-z]+)\b/g,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} up with ${m[2]}`,
          why: `Keep "with" before a person: "${m[1]} up with ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(check(?:s|ed|ing)?)\s+out\s+(it|them)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} out`,
          why: `Put pronouns inside "check out": "${m[1]} ${m[2]} out" (Rule A).`,
          rule: 'A',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Mix social phrasal verbs ("get along with", "catch up with", "show up", "drop by") with outcome verbs ("ended up + -ing", "turned out").',
      needBothRules: 'Include BOTH Rule A (get along with / catch up with / show up / check out / drop by) AND Rule B (end up + -ing / turn out).',
      needVocab: 'Use at least two phrasal verbs from today’s Vocabulary list.',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} telling how the hangout unfolded.`,
      praise: 'Effortless conversational phrasal verbs! Clean "with" partners, split "check it out", and "end up + -ing / turn out".',
    },
  },

  'day-63': {
    vocab: [
      /\bactually\b/i,
      /\banyway\b/i,
      /\bby\s+the\s+way\b/i,
      /\bto\s+be\s+honest\b/i,
      /\bno\s+way\b/i,
      /\bseriously\b/i,
      /\banecdotes?\b/i,
      /\bpunchlines?\b/i,
      /\bsidetracked\b/i,
      /\breact(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:actually|anyway|by\s+the\s+way|to\s+be\s+honest(?!\s+with\s*,)|no\s+way|seriously|you(?:['’]re|\s+are)\s+kidding|that\s+makes\s+sense|what\s+a\s+relief)\b/gi,
    ruleARx: /\b(?:actually|anyway|by\s+the\s+way|to\s+be\s+honest(?!\s+with\s*,))\b/i,
    ruleBRx: /\b(?:no\s+way|seriously|you(?:['’]re|\s+are)\s+kidding|that\s+makes\s+sense|what\s+a\s+relief)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bto\s+be\s+honest\s+with\b(?!\s+(?:you|me|him|her|us|them|everyone))/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'To be honest',
          why: 'Say "To be honest," alone (or "To be honest with you,") — never leave "with" dangling (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\byou\s+kidding\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: "You're kidding",
          why: 'Keep the verb "are" in "You’re kidding!" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bwhat\s+relief\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'What a relief',
          why: 'Include "a" in the fixed exclamation "What a relief!" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bthat\s+make\s+sense\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'That makes sense',
          why: 'Use third-person singular "-s": "That makes sense" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bby\s+the\s+way,?\s+back\s+to\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'anyway, back to',
          why: 'Use "anyway" (not "by the way") to steer back to your main story (Rule A).',
          rule: 'A',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Steer your anecdote with "To be honest", "actually", "anyway", and "by the way", and react warmly with "No way!", "Seriously?", or "You’re kidding!".',
      needBothRules: 'Include BOTH Rule A (actually / anyway / by the way / to be honest) AND Rule B (No way! / Seriously? / You’re kidding! / That makes sense / What a relief!).',
      needVocab: 'Use two words or phrases from today’s Vocabulary list.',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} with a twist and warm reaction.`,
      praise: 'Week 9 mastered! Your storytelling markers and listener reactions sound relaxed and genuinely conversational.',
    },
  },

  'day-64': {
    vocab: [
      /\balbums?\b/i,
      /\bheirlooms?\b/i,
      /\breunions?\b/i,
      /\bcaptions?\b/i,
      /\brelatives?\b/i,
      /\bchronicles?\b/i,
      /\barchives?\b/i,
      /\bfaded\b/i,
      /\bkeepsakes?\b/i,
      /\bpass(?:es|ed|ing)?\s+down\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:was|were)\s+[a-z]{3,}ing\b[^.!?]{0,45}\bwhen\b|(?:had|['’]d)\s+(?:already\s+|rarely\s+|never\s+)?(?:kept|written|saved|packed|gone|taken|built|found|made|[a-z]{3,}ed)|(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:scanned|interviewed|shared|saved|recorded|built|found|kept|made|[a-z]{3,}ed)|(?:am|is|are|['’]m|['’]s|['’]re)\s+(?:going\s+to\s+[a-z]{2,}|[a-z]{3,}ing)|(?:when|as\s+soon\s+as)\s+(?:(?:our|the|my)\s+[a-z]+(?:\s+[a-z]+)?|I|we|they|he|she|it)\s+(?!will\b)[a-z]{2,}s?)\b/gi,
    ruleARx:
      /\b(?:(?:was|were)\s+[a-z]{3,}ing\b[^.!?]{0,45}\bwhen\b|(?:had|['’]d)\s+(?:already\s+|rarely\s+|never\s+)?(?:kept|written|saved|packed|gone|taken|built|found|made|[a-z]{3,}ed))\b/i,
    ruleBRx:
      /\b(?:(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:scanned|interviewed|shared|saved|recorded|built|found|kept|made|[a-z]{3,}ed)|(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}|(?:when|as\s+soon\s+as)\s+(?:(?:our|the|my)\s+[a-z]+(?:\s+[a-z]+)?|I|we|they|he|she|it)\s+(?!will\b)[a-z]{2,}s?)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(when|as\s+soon\s+as)\s+((?:our|the|my)\s+[a-z]+|I|we|they|he|she|it)\s+will\s+([a-z]{2,})\b/gi)) {
        const verb = conjugatePresent(m[2]!, m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${verb}`,
          why: `Use Present Simple (never "will") inside a "${m[1]}" future time clause (Rule B).`,
          rule: 'B',
        });
      }
      const hadBad = new RegExp(`\\b(had)\\s+(${BAD_V3_W710_LIST})\\b`, 'gi');
      for (const m of text.matchAll(hadBad)) {
        const fixed = BAD_V3_W710[m[2]!.toLowerCase()];
        if (fixed) {
          pushUnique(fixes, {
            from: m[0],
            to: `had ${fixed}`,
            why: `Use Past Perfect "had + V3" ("had ${fixed}") for the earlier past event (Rule A).`,
            rule: 'A',
          });
        }
      }
      for (const m of text.matchAll(
        /\b(since\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|20\d\d)|so\s+far)\s*,?\s*(I|we|they|he|she|[A-Z][a-z]+(?:['’]s\s+[a-z]+)?)\s+(scanned|interviewed|recorded|collected|saved|shared|finished|completed)\b/gi,
      )) {
        const aux = isPluralOrFirstSecondSubject(m[2]!) ? 'have' : 'has';
        pushUnique(fixes, {
          from: `${m[2]} ${m[3]}`,
          to: `${m[2]} ${aux} ${m[3]}`,
          why: `Use Present Perfect ("${aux} ${m[3]}") with "${m[1]}" to connect past progress to now (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\b(I|we|he|she|they)\s+(cleaned|sorted|worked)\b([^.!?]{0,30})\bwhen\s+(I|we|he|she|they|a\s+student)\s+(was|were)\s+(finding|bringing|seeing|noticing)\b/gi,
      )) {
        const be = /^(?:we|they)$/i.test(m[1]!) ? 'were' : 'was';
        const pastMap: Record<string, string> = { finding: 'found', bringing: 'brought', seeing: 'saw', noticing: 'noticed' };
        const bgIng = toGerund(m[2]!.replace(/ed$/i, ''));
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${be} ${bgIng}${m[3]}when ${m[4]} ${pastMap[m[6]!.toLowerCase()] ?? m[6]}`,
          why: 'Put the ongoing background scene in Past Continuous and the sudden interrupting action in Past Simple (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bright\s+now\s*,?\s*([A-Z][a-z]+|he|she)\s+(organizes|scans|types|records|sorts)\b/gi)) {
        const base = m[2]!.toLowerCase().replace(/s$/, '');
        pushUnique(fixes, {
          from: `${m[1]} ${m[2]}`,
          to: `${m[1]} is ${toGerund(base)}`,
          why: 'Use Present Continuous ("is + -ing") for an action in progress right now (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bbefore\s+([A-Z][a-z]+|I|we|he|she|they)\s+had\s+(opened|retired|arrived|started|left)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `Before ${m[1]} ${m[2]}`,
          why: 'Use Past Simple after "before" for the later event, and Past Perfect ("had + V3") for the earlier one (Rule A).',
          rule: 'A',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Weave past layers ("was sorting… when", "had kept") with present progress ("have scanned", "am typing") and future plans ("When… starts, I am going to…").',
      needBothRules: 'Include BOTH Rule A (Past Cont./Simple/Perfect) AND Rule B (Present Perfect / Present Cont. / Future + time clause).',
      needVocab: 'Use two words from Vocabulary, like "album", "heirloom", "reunion", "caption", "relative", "archive", "faded", "keepsake", or "pass down".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} bridging your story across past, present, and future.`,
      praise: 'Seamless tense weaving! Your story moves smoothly across past background, present progress, and future plans.',
    },
  },

  'day-65': {
    vocab: [
      /\brerout(?:e|es|ed|ing)\b/i,
      /\bvouchers?\b/i,
      /\bpiers?\b/i,
      /\bminibus(?:es)?\b/i,
      /\bstandby\b/i,
      /\btransfers?\b/i,
      /\bfares?\b/i,
      /\bcrews?\b/i,
      /\bstranded\b/i,
      /\bdisruptions?\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:could\s+you\s+tell\s+me|do\s+you\s+know)\s+(?:where|when|what|which|if|whether)\s+(?!is\b|are\b|do\b|does\b|did\b|stops\b)[a-z]{2,}|would\s+you\s+mind\s+[a-z]{3,}ing|(?:if|unless|in\s+case)\s+(?:(?:the|this)\s+[a-z]+(?:\s+[a-z]+)?|I|you|we|they|he|she|it)\s+(?!will\b|don['’]t\b|doesn['’]t\b)[a-z]{2,}|(?:don['’]t\s+have\s+to|doesn['’]t\s+have\s+to|have\s+to|should|shouldn['’]t|might)\s+[a-z]{2,})\b/gi,
    ruleARx:
      /\b(?:(?:could\s+you\s+tell\s+me|do\s+you\s+know)\s+(?:where|when|what|which|if|whether)\s+(?!is\b|are\b|do\b|does\b|did\b|stops\b)[a-z]{2,}|would\s+you\s+mind\s+[a-z]{3,}ing)\b/i,
    ruleBRx:
      /\b(?:(?:if|unless|in\s+case)\s+(?:(?:the|this)\s+[a-z]+(?:\s+[a-z]+)?|I|you|we|they|he|she|it)\s+(?!will\b|don['’]t\b|doesn['’]t\b)[a-z]{2,}|(?:don['’]t\s+have\s+to|doesn['’]t\s+have\s+to|have\s+to|should|shouldn['’]t|might)\s+[a-z]{2,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(
        /\b(could\s+you\s+tell\s+me|do\s+you\s+know)\s+(where|when|what\s+time)\s+(is|are)\s+(the\s+[a-z]+(?:\s+[a-z]+)?|my\s+[a-z]+|it)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${m[4]} ${m[3]}`,
          why: 'Keep statement word order (subject before verb) in polite indirect questions (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(could\s+you\s+tell\s+me|do\s+you\s+know)\s+(where|when|what\s+time)\s+(does|do)\s+(the\s+[a-z]+(?:\s+[a-z]+)?|my\s+[a-z]+|it)\s+([a-z]{2,})\b/gi,
      )) {
        const v = m[3]!.toLowerCase() === 'does' ? thirdPersonVerb(m[5]!) : m[5]!;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${m[4]} ${v}`,
          why: `Drop "${m[3]}" and keep statement order in indirect questions (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(do\s+you\s+know|could\s+you\s+tell\s+me)\s+(does|do)\s+((?:my|the)\s+[a-z]+(?:\s+[a-z]+)?)\s+(still\s+)?([a-z]{2,})\b/gi)) {
        const v = m[2]!.toLowerCase() === 'does' ? thirdPersonVerb(m[5]!) : m[5]!;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} if ${m[3]} ${m[4] ?? ''}${v}`.replace(/\s+/g, ' '),
          why: 'Use "if" or "whether" plus statement order for Yes/No indirect questions (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bwould\s+you\s+mind\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `would you mind ${ing}`,
          why: `Use verb-ing after "would you mind": "would you mind ${ing}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(if|in\s+case)\s+(the\s+[a-z]+(?:\s+[a-z]+)?|ferry|you|we|it)\s+will\s+([a-z]{2,})\b/gi)) {
        const v = conjugatePresent(m[2]!, m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${v}`,
          why: `Use Present Simple (never "will") right after "${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bunless\s+(the\s+[a-z]+|it|you|we)\s+(doesn['’]t|don['’]t)\s+([a-z]{2,})\b/gi)) {
        const v = m[2]!.toLowerCase().startsWith('does') ? thirdPersonVerb(m[3]!) : m[3]!;
        pushUnique(fixes, {
          from: m[0],
          to: `unless ${m[1]} ${v}`,
          why: '"Unless" already means "if…not" — follow it with a positive verb (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(you|riders|passengers)\s+mustn['’]t\s+pay\s+((?:a\s+)?(?:new|second|extra)\s+fare)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} don't have to pay ${m[2]}`,
          why: 'When something is free or unnecessary, use "don’t have to" (not "mustn’t" = forbidden) (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Combine polite counter requests ("Could you tell me where…", "Would you mind checking…") with backup clauses ("if / unless / in case") and modals ("don’t have to / should").',
      needBothRules: 'Include BOTH Rule A (polite indirect questions / Would you mind + -ing) AND Rule B (if / unless / in case + travel modals).',
      needVocab: 'Use two words from Vocabulary, like "reroute", "voucher", "pier", "minibus", "standby", "transfer", "fare", "stranded", or "disruption".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} calmly resolving your travel reroute.`,
      praise: 'Travel-ready B1 fluency! Calm indirect questions, Would you mind + -ing, and accurate backup conditionals.',
    },
  },

  'day-66': {
    vocab: [
      /\bprototypes?\b/i,
      /\bapprentices?\b/i,
      /\bshowcases?\b/i,
      /\bdrafts?\b/i,
      /\bassembl(?:e|es|ed|ing)\b/i,
      /\bflowcharts?\b/i,
      /\bcalibrat(?:e|es|ed|ing)\b/i,
      /\bhandoffs?\b/i,
      /\bbenchmarks?\b/i,
      /\btroubleshoot(?:s|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:(?:have|has|['’]ve|['’]s)\s+been\s+[a-z]{3,}ing|(?:is|are)\s+being\s+[a-z]{3,}ed|(?:has|have)\s+(?:already\s+)?been\s+[a-z]{3,}ed|(?:must|should|can|will|has\s+to|have\s+to)\s+be\s+[a-z]{3,}ed|(?:did|do|does|doing)\s+(?:a\s+)?(?:[a-z]+\s+){0,2}(?:test|research|work)|(?:made|make|makes|making)\s+(?:two\s+|some\s+|a\s+)?(?:[a-z]+\s+)?(?:edits?|changes?|adjustments?|progress|flowcharts?|plans?)|(?:by|until)\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|five|six|seven|eight|\d))\b/gi,
    ruleARx:
      /\b(?:(?:have|has|['’]ve|['’]s)\s+been\s+[a-z]{3,}ing|(?:is|are)\s+being\s+[a-z]{3,}ed|(?:has|have)\s+(?:already\s+)?been\s+[a-z]{3,}ed|(?:must|should|can|will|has\s+to|have\s+to)\s+be\s+[a-z]{3,}ed)\b/i,
    ruleBRx:
      /\b(?:(?:did|do|does|doing)\s+(?:a\s+)?(?:[a-z]+\s+){0,2}(?:test|research|work)|(?:made|make|makes|making)\s+(?:two\s+|some\s+|a\s+)?(?:[a-z]+\s+)?(?:edits?|changes?|adjustments?|progress|flowcharts?|plans?)|(?:by|until)\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|five|six|seven|eight|\d))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(
        /\b(we|they|our\s+[a-z]+|[A-Z][a-z]+)\s+(?:(are|is)\s+(assembling|calibrating|building|testing)|(calibrates?|assembles?|builds?))\b[^.!?]{0,35}\bsince\b/gi,
      )) {
        const subj = m[1]!;
        const aux = isPluralOrFirstSecondSubject(subj) ? 'have' : 'has';
        const ing = m[3] ? m[3] : toGerund(m[4]!.replace(/s$/i, ''));
        const badChunk = m[2] ? `${subj} ${m[2]} ${m[3]}` : `${subj} ${m[4]}`;
        pushUnique(fixes, {
          from: badChunk,
          to: `${subj} ${aux} been ${ing}`,
          why: `Use Present Perfect Continuous ("${aux} been ${ing}") for work continuing since an earlier point (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(has|have)\s+(already\s+)?(checked|approved|calibrated|tested|assembled|submitted|painted)\s+by\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2] ?? ''}been ${m[3]} by`.replace(/\s+/g, ' '),
          why: `Include "been" in Present Perfect Passive: "${m[1]} ${m[2] ?? ''}been ${m[3]}" (Rule A).`,
          rule: 'A',
        });
      }
      const v3Map: Record<string, string> = {
        assemble: 'assembled',
        calibrate: 'calibrated',
        submit: 'submitted',
        approve: 'approved',
        check: 'checked',
        test: 'tested',
        paint: 'painted',
      };
      for (const m of text.matchAll(/\b(must|should|will)\s+(assemble|calibrate|submit|approve|check|test)\s+(before|by)\b/gi)) {
        const v3 = v3Map[m[2]!.toLowerCase()] ?? `${m[2]}ed`;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} be ${v3} ${m[3]}`,
          why: `Use modal passive ("${m[1]} be ${v3}") when the object receives the action (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(the\s+(?:chart|flowchart|prototype|draft|frame))\s+is\s+(painting|assembling|calibrating|testing)\b/gi)) {
        const base = fromGerund(m[2]!);
        const v3 = v3Map[base] ?? `${base}ed`;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} is being ${v3}`,
          why: `Use passive continuous ("is being ${v3}") because "${m[1]}" receives the action (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(made|make|makes)\s+((?:a\s+)?(?:careful\s+|quick\s+)?)(research|test)\b/gi)) {
        const d = m[1]!.toLowerCase() === 'made' ? 'did' : m[1]!.toLowerCase() === 'makes' ? 'does' : 'do';
        pushUnique(fixes, {
          from: m[0],
          to: `${d} ${m[2]}${m[3]}`.replace(/\s+/g, ' '),
          why: `Use "${d}" (not "${m[1]}") with "${m[3]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(did|do|does)\s+((?:two\s+|some\s+|a\s+)?(?:small\s+)?)(edits?|changes?|adjustments?|plans?)\b/gi)) {
        const mk = m[1]!.toLowerCase() === 'did' ? 'made' : m[1]!.toLowerCase() === 'does' ? 'makes' : 'make';
        pushUnique(fixes, {
          from: m[0],
          to: `${mk} ${m[2]}${m[3]}`.replace(/\s+/g, ' '),
          why: `Use "${mk}" (not "${m[1]}") when creating "${m[3]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(submit|finish|handed\s+in)\s+((?:the\s+[a-z]+\s+)?(?:[a-z]+\s+)?)until\s+(monday|tuesday|wednesday|thursday|friday|noon)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}by ${m[3]}`.replace(/\s+/g, ' '),
          why: 'Use "by" (not "until") for a submission deadline (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(stays?\s+open)\s+by\s+(five|six|seven|eight|nine|ten|midnight|\d)/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} until ${m[2]}`,
          why: 'Use "until" (not "by") when a workshop stays open continuously up to a closing time (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Combine ongoing project updates ("has been assembling") and passive steps ("has been checked", "must be calibrated") with "did a test / made edits" and "by / until".',
      needBothRules: 'Include BOTH Rule A (Present Perfect Continuous / Passive Voice) AND Rule B (make vs. do + by vs. until).',
      needVocab: 'Use two words from Vocabulary, like "prototype", "apprentice", "showcase", "draft", "assemble", "flowchart", "calibrate", or "handoff".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} giving a clear project status update.`,
      praise: 'Clear workplace communication! Clean Present Perfect Continuous, passive voice, make/do, and by/until.',
    },
  },

  'day-67': {
    vocab: [
      /\bhydrat(?:e|es|ed|ing)\b/i,
      /\bnutrition\b/i,
      /\bmobility\b/i,
      /\bstiffness\b/i,
      /\brecover(?:s|ed|ing)?\b/i,
      /\bburnout\b/i,
      /\bwholesome\b/i,
      /\bunplug(?:s|ged|ging)?\b/i,
      /\b(?:wind|winds|wound|winding)\s+down\b/i,
      /\bwell-being\b/i,
    ],
    allGrammarRx:
      /\b(?:should(?:n['’]t)?\s+(?!to\b)[a-z]{2,}|(?:don['’]t|doesn['’]t|do\s+not)\s+have\s+to\s+[a-z]{2,}|(?:had|['’]d)\s+better\s+(?:not\s+)?(?!to\b)[a-z]{2,}|(?:am|is|are|['’]m|['’]s|['’]re|get|gets|got|getting)\s+(?:completely\s+|finally\s+)?used\s+to\s+[a-z]{3,}ing|(?:avoid(?:s|ed)?|keep(?:s)?|enjoy(?:s|ed)?)\s+[a-z]{3,}ing|(?:decide(?:s|d)?|remember(?:s|ed)?|plan(?:s|ned)?)\s+to\s+[a-z]{2,})\b/gi,
    ruleARx:
      /\b(?:should(?:n['’]t)?\s+(?!to\b)[a-z]{2,}|(?:don['’]t|doesn['’]t|do\s+not)\s+have\s+to\s+[a-z]{2,}|(?:had|['’]d)\s+better\s+(?:not\s+)?(?!to\b)[a-z]{2,})\b/i,
    ruleBRx:
      /\b(?:(?:am|is|are|['’]m|['’]s|['’]re|get|gets|got|getting)\s+(?:completely\s+|finally\s+)?used\s+to\s+[a-z]{3,}ing|(?:avoid(?:s|ed)?|keep(?:s)?|enjoy(?:s|ed)?)\s+[a-z]{3,}ing|(?:decide(?:s|d)?|remember(?:s|ed)?|plan(?:s|ned)?)\s+to\s+[a-z]{2,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(had|['’]d)\s+better\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} better ${m[2]}`,
          why: 'Never put "to" after "had better" — use the base verb directly (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bhadn['’]t\s+better(?:\s+to)?\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'had better not',
          why: 'Put "not" AFTER "better": "had better not + base verb" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(should|shouldn['’]t)\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}`,
          why: `Drop "to" after "${m[1]}" — use the base verb directly (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\b(am|is|are|['’]m|['’]s|['’]re|get|gets|got|getting)\s+(completely\s+)?used\s+to\s+(unplug|prep|hydrate|stretch|walk|sleep|cook|drink|sit|wake|eat|run)\b/gi,
      )) {
        const ing = toGerund(m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2] ?? ''}used to ${ing}`.replace(/\s+/g, ' '),
          why: `Use verb-ing after "be/get used to": "used to ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(avoid(?:s|ed)?|keep(?:s)?|enjoy(?:s|ed)?)\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${ing}`,
          why: `Use verb-ing after "${m[1]}": "${m[1]} ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(decide(?:s|d)?)\s+(winding|unplugging|stretching|hydrating|walking|sleeping|cooking|eating)\b/gi)) {
        const base = fromGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} to ${base}`,
          why: `Follow "decide" with "to + base verb": "${m[1]} to ${base}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Give wellness advice ("don’t have to", "should", "had better not") alongside habit patterns ("am used to unplugging", "avoid checking", "remember to hydrate").',
      needBothRules: 'Include BOTH Rule A (should / don’t have to / had better not) AND Rule B (be/get used to + -ing or avoid -ing / remember to).',
      needVocab: 'Use two words from Vocabulary, like "hydrate", "nutrition", "mobility", "stiffness", "recover", "burnout", "wholesome", "unplug", "wind down", or "well-being".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} sharing sustainable everyday wellness habits.`,
      praise: 'Supportive, natural health advice! Clean bare verbs after modals/had better and accurate -ing / to patterns.',
    },
  },

  'day-68': {
    vocab: [
      /\bcinematography\b/i,
      /\bsculptures?\b/i,
      /\bstanzas?\b/i,
      /\bsoundtracks?\b/i,
      /\bplotlines?\b/i,
      /\bgripping\b/i,
      /\bunderstated\b/i,
      /\bcritiques?\b/i,
      /\bprotagonists?\b/i,
      /\bthought-provoking\b/i,
    ],
    allGrammarRx:
      /\b(?:so\s+(?!a\b|an\b)[a-z-]{3,}\s+that|such\s+(?:an?\s+)?[a-z-]{3,}\s+[a-z]{3,}\s+that|(?:felt|feel|looked|look|was|were|am|is|are)\s+(?:completely\s+|genuinely\s+|really\s+|very\s+)?(?:captivated|thrilled|moved|amazed|fascinated|gripped|inspired|bored|confused)|whose\s+[a-z]{2,}|(?:theater|space|place|gallery|museum|hall|cafe|studio)\s+where\s+[a-z]{2,}|to\s+be\s+fair|in\s+my\s+view|overall)\b|,\s*(?:which|who)\s+[a-z]{2,}/gi,
    ruleARx:
      /\b(?:so\s+(?!a\b|an\b)[a-z-]{3,}\s+that|such\s+(?:an?\s+)?[a-z-]{3,}\s+[a-z]{3,}\s+that|(?:felt|feel|looked|look|was|were|am|is|are)\s+(?:completely\s+|genuinely\s+|really\s+|very\s+)?(?:captivated|thrilled|moved|amazed|fascinated|gripped|inspired|bored|confused))\b/i,
    ruleBRx:
      /,\s*(?:which|who)\s+[a-z]{2,}|\b(?:whose\s+[a-z]{2,}|(?:theater|space|place|gallery|museum|hall|cafe|studio)\s+where\s+[a-z]{2,}|to\s+be\s+fair|in\s+my\s+view|overall)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bso\s+(a|an)\s+([a-z-]{3,})\s+([a-z]{3,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `such ${m[1]} ${m[2]} ${m[3]}`,
          why: `Use "such ${m[1]} + adjective + noun" when a noun follows (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bsuch\s+a\s+([a-z]+\s+)?(warmth|music|clarity|beauty|patience|energy)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `such ${m[1] ?? ''}${m[2]}`.replace(/\s+/g, ' '),
          why: `Drop "a" before uncountable "${m[2]}": "such ${m[1] ?? ''}${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      const edMap: Record<string, string> = {
        gripping: 'gripped',
        thrilling: 'thrilled',
        moving: 'moved',
        boring: 'bored',
        confusing: 'confused',
      };
      for (const m of text.matchAll(/\b(felt|feel|looked|look|was|were)\s+(very\s+|genuinely\s+|really\s+)?(gripping|thrilling|moving|boring|confusing)\s+by\b/gi)) {
        const fixed = edMap[m[3]!.toLowerCase()] ?? m[3]!;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2] ?? ''}${fixed} by`.replace(/\s+/g, ' '),
          why: `Use "-ed" ("${fixed}") to describe how viewers or guests feel (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/,\s*that\s+(used|played|won|is|was|are|were|had|made|felt|stood|I\s+loved)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `, which ${m[1]}`,
          why: 'Never use "that" after a comma in a non-defining relative clause — use ", which" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(
        /\b(director|sculptor|poet|author|writer|artist|protagonist)\s+who\s+(film|bronze\s+statue|statue|book|poem|soundtrack|novel|work|choices)\b/gi,
      )) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} whose ${m[2]}`,
          why: `Use possessive "whose" before a noun: "${m[1]} whose ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(place|theater|space|gallery|museum)\s+which\s+(indie\s+directors|a\s+bronze\s+sculpture|artists|poets|people|we)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} where ${m[2]}`,
          why: `Use "where" (not "which") to say what happens inside a "${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Combine vivid reactions ("felt captivated", "such a gripping plotline that…", "so thought-provoking that…") with relative clauses ("whose…", ", which…") and balanced review frames ("To be fair", "overall").',
      needBothRules: 'Include BOTH Rule A (-ed/-ing reactions & so/such … that) AND Rule B (relative clauses with whose/where/, which & balanced opinion frames).',
      needVocab: 'Use two words from Vocabulary, like "cinematography", "sculpture", "stanza", "soundtrack", "plotline", "gripping", "understated", "critique", "protagonist", or "thought-provoking".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} giving a balanced critique of the piece.`,
      praise: 'Rich, articulate cultural review! Expressive so/such emphasis, exact -ed/-ing reactions, and polished relative clauses.',
    },
  },

  'day-69': {
    vocab: [
      /\bself-correct(?:s|ed|ing)?\b/i,
      /\brephras(?:e|es|ed|ing)\b/i,
      /\bcollocations?\b/i,
      /\bslip-ups?\b/i,
      /\bidiomatic\b/i,
      /\baudit(?:s|ed|ing)?\b/i,
      /\btune-ups?\b/i,
      /\bparaphras(?:e|es|ed|ing)\b/i,
      /\bblind\s+spots?\b/i,
      /\bautomatic\b/i,
    ],
    allGrammarRx:
      /\b(?:explain(?:s|ed|ing)?\s+(?:to\s+(?:me|you|him|her|us|them)|[^.!?]{2,35}\s+to\s+(?:me|you|him|her|us|them))|depend(?:s|ed|ing)?\s+on|listen(?:s|ed|ing)?\s+to|married\s+to|suggest(?:s|ed|ing)?\s+[a-z]{3,}ing|some\s+(?:[a-z]+\s+)?(?:advice|information)|(?:have|has|['’]ve|['’]s)\s+[a-z]{3,}ed\b[^.!?]{0,40}\b(?:for|since)\b|for\s+the\s+past\s+[a-z0-9]+\s+(?:days?|weeks?|months?|years?)|despite(?!\s+of\b)\s+(?:a\s+|the\s+|my\s+|our\s+)?[a-z]{3,}|(?:when|as\s+soon\s+as)\s+(?:I|you|we|they|he|she|it)\s+(?!will\b)[a-z]{2,}|(?:am|is|are|get|gets|got|getting)\s+used\s+to\s+[a-z-]{3,}ing)\b/gi,
    ruleARx:
      /\b(?:explain(?:s|ed|ing)?\s+(?:to\s+(?:me|you|him|her|us|them)|[^.!?]{2,35}\s+to\s+(?:me|you|him|her|us|them))|depend(?:s|ed|ing)?\s+on|listen(?:s|ed|ing)?\s+to|married\s+to|suggest(?:s|ed|ing)?\s+[a-z]{3,}ing|some\s+(?:[a-z]+\s+)?(?:advice|information))\b/i,
    ruleBRx:
      /\b(?:(?:have|has|['’]ve|['’]s)\s+[a-z]{3,}ed\b[^.!?]{0,40}\b(?:for|since)\b|for\s+the\s+past\s+[a-z0-9]+\s+(?:days?|weeks?|months?|years?)|despite(?!\s+of\b)\s+(?:a\s+|the\s+|my\s+|our\s+)?[a-z]{3,}|(?:when|as\s+soon\s+as)\s+(?:I|you|we|they|he|she|it)\s+(?!will\b)[a-z]{2,}|(?:am|is|are|get|gets|got|getting)\s+used\s+to\s+[a-z-]{3,}ing)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      // Ignore explicitly quoted metalinguistic error mentions such as: saying "depends of" instead of "depends on"
      const scanText = text.replace(/\b(?:saying|writing|mistaking|avoiding|not)\s+["“][^"”]+["”](?:\s+or\s+["“][^"”]+["”])?/gi, ' ');

      for (const m of scanText.matchAll(/\b(explain(?:s|ed)?)\s+(me|him|her|us|them)\s+(why|how|what)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} to ${m[2]} ${m[3]}`,
          why: `Include "to" before the person after "explain": "${m[1]} to ${m[2]} ${m[3]}…" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of scanText.matchAll(/\b(explain(?:s|ed)?)\s+(me|him|her|us|them)\s+(?!to\b|why\b|how\b|what\b)((?:this|that|the|a)\s+[a-z-]+)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[3]} to ${m[2]}`,
          why: `Say "${m[1]} ${m[3]} to ${m[2]}" — never put a person directly after "explain" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of scanText.matchAll(/\b(depend(?:s|ed|ing)?)\s+of\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} on`,
          why: `Always pair "${m[1]}" with "on" (never "of") (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of scanText.matchAll(/\b(suggest(?:s|ed)?)\s+(me|him|her|us|them|you)\s+to\s+([a-z]{2,})\b/gi)) {
        const ing = toGerund(m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${ing}`,
          why: `Use "suggest + -ing" ("${m[1]} ${ing}"), never "suggest + person + to" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of scanText.matchAll(/\b(?:an?\s+(?:[a-z]+\s+)?(advice|information)|(advices|informations))\b/gi)) {
        const base = (m[1] ?? m[2]!.replace(/s$/i, '')).toLowerCase();
        pushUnique(fixes, {
          from: m[0],
          to: `some ${base}`,
          why: `"${base}" is uncountable — use "some ${base}", never "a/an" or plural "-s" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of scanText.matchAll(/\bmarried\s+with\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'married to',
          why: 'Always say "married to" (never "married with") (Rule A).',
          rule: 'A',
        });
      }
      for (const m of scanText.matchAll(/\bdespite\s+of\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'despite',
          why: 'Never write "despite of" — use "despite" alone OR "in spite of" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of scanText.matchAll(
        /\b(I|we|they|[A-Z][a-z]+)\s+(live|lives|work|works|host|hosts|study|studies)\b([^.!?]{0,30})\bsince\s+(two|three|four|five|six|\d+)\s+(days|weeks|months|years)\b/gi,
      )) {
        const subj = m[1]!;
        const aux = isPluralOrFirstSecondSubject(subj) ? 'have' : 'has';
        const base = m[2]!.toLowerCase().replace(/ies$/, 'y').replace(/s$/, '');
        const v3 = base === 'study' ? 'studied' : base.endsWith('e') ? `${base}d` : `${base}ed`;
        pushUnique(fixes, {
          from: m[0],
          to: `${subj} ${aux} ${v3}${m[3]}for ${m[4]} ${m[5]}`,
          why: `Use Present Perfect + "for" with a length of time: "${subj} ${aux} ${v3} … for ${m[4]} ${m[5]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of scanText.matchAll(/\b(when|as\s+soon\s+as)\s+(I|you|we|they|he|she)\s+will\s+([a-z]{2,})\b/gi)) {
        const v = conjugatePresent(m[2]!, m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${v}`,
          why: `Use Present Simple (never "will") inside a "${m[1]}" future time clause (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of scanText.matchAll(/\b(am|is|are|get|gets|got|getting)\s+used\s+to\s+(speak|self-correct|record|practice|listen)\b/gi)) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} used to ${ing}`,
          why: `Use verb-ing after "be/get used to": "${m[1]} used to ${ing}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Show clean Detox accuracy across Rule A ("depends on", "explained … to me", "suggest + -ing", "some advice") and Rule B ("despite", "for … years", "when + present", "get used to + -ing").',
      needBothRules: 'Include BOTH Rule A (verb/prep/uncountable detox) AND Rule B (for/since, despite, when + present, or be/get used to + -ing).',
      needVocab: 'Use two words from Vocabulary, like "self-correct", "rephrase", "collocation", "slip-up", "idiomatic", "audit", "tune-up", "blind spot", or "automatic".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} explaining how you catch and self-correct fossil habits.`,
      praise: 'Fossil-error detox complete! Clean prepositions, uncountable nouns, linkers, and tense accuracy.',
    },
  },

  'day-70': {
    vocab: [
      /\bcommencement\b/i,
      /\bcertificates?\b/i,
      /\btributes?\b/i,
      /\boutlooks?\b/i,
      /\bmomentum\b/i,
      /\bbreakthroughs?\b/i,
      /\barticulate\b/i,
      /\bstepping-stones?\b/i,
      /\bpledges?\b|\bpledg(?:ed|ing)\b/i,
      /\bembrac(?:e|es|ed|ing)\b/i,
    ],
    allGrammarRx:
      /\b(?:used\s+to\s+(?!dreading\b|[a-z]{3,}ing\b)[a-z]{2,}|(?:had|['’]d)\s+(?:rarely\s+|never\s+|already\s+)?(?:spoken|practiced|built|tried|studied|learned|written|made|done|[a-z]{3,}ed)|(?:have|has|['’]ve|['’]s)\s+(?:been\s+[a-z]{3,}ing|built|completed|learned|gained|grown|made|practiced|reached|[a-z]{3,}ed)|(?:am|is|are|['’]m|['’]s|['’]re)\s+used\s+to\s+[a-z]{3,}ing|(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}|(?:once|as\s+soon\s+as|when)\s+(?:[a-z]+\s+){1,3}(?!will\b)[a-z]{2,}s?|if\s+(?:I|you|we|they|he|she|graduates)\s+(?!will\b)[a-z]{2,}[^.!?]{0,45}\b(?:will|['’]ll)\s+[a-z]{2,})\b/gi,
    ruleARx:
      /\b(?:used\s+to\s+(?!dreading\b|[a-z]{3,}ing\b)[a-z]{2,}|(?:had|['’]d)\s+(?:rarely\s+|never\s+|already\s+)?(?:spoken|practiced|built|tried|studied|learned|written|made|done|[a-z]{3,}ed)|(?:have|has|['’]ve|['’]s)\s+(?:been\s+[a-z]{3,}ing|built|completed|learned|gained|grown|made|practiced|reached|[a-z]{3,}ed)|(?:am|is|are|['’]m|['’]s|['’]re)\s+used\s+to\s+[a-z]{3,}ing)\b/i,
    ruleBRx:
      /\b(?:(?:am|is|are|['’]m|['’]s|['’]re)\s+going\s+to\s+[a-z]{2,}|(?:once|as\s+soon\s+as|when)\s+(?:[a-z]+\s+){1,3}(?!will\b)[a-z]{2,}s?|if\s+(?:I|you|we|they|he|she|graduates)\s+(?!will\b)[a-z]{2,}[^.!?]{0,45}\b(?:will|['’]ll)\s+[a-z]{2,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(
        /(?<!\b(?:am|is|are|was|were|get|gets|got|getting)\s)\bused\s+to\s+(dreading|speaking|freezing|studying|working|avoiding|hiding)\b/gi,
      )) {
        const base = fromGerund(m[1]!);
        pushUnique(fixes, {
          from: m[0],
          to: `used to ${base}`,
          why: `For an old past habit, follow "used to" with the base verb: "used to ${base}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(am|is|are|['’]m|['’]s|['’]re)\s+used\s+to\s+(speak|express|practice|share|talk|present|write|lead)\b/gi)) {
        const ing = toGerund(m[2]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} used to ${ing}`,
          why: `Use verb-ing after "be used to": "${m[1]} used to ${ing}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(
        /\bsince\s+day\s+1\s*,?\s*([A-Z][a-z-]+(?:['’]s\s+[a-z]+)?|I|we|they|our\s+[a-z]+)\s+(completed|built|finished|practiced|learned|reached)\b/gi,
      )) {
        const aux = isPluralOrFirstSecondSubject(m[1]!) ? 'have' : 'has';
        pushUnique(fixes, {
          from: `${m[1]} ${m[2]}`,
          to: `${m[1]} ${aux} ${m[2]}`,
          why: `With "Since Day 1", use Present Perfect ("${m[1]} ${aux} ${m[2]}") for growth up to today (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(once|as\s+soon\s+as|if)\s+(the\s+[a-z]+|I|you|we|they|he|she|graduates|ceremony|[A-Z][a-z]+)\s+will\s+([a-z]{2,})\b/gi)) {
        const verb = conjugatePresent(m[2]!, m[3]!);
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${verb}`,
          why: `Use Present Simple (never "will") right after "${m[1]}": "${m[1]} ${m[2]} ${verb}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Trace your journey with past/present forms ("used to", "had practiced", "have built", "am used to expressing") and future plans ("Once… wraps up", "am going to", "if I keep…, … will be").',
      needBothRules: 'Include BOTH Rule A (Looking Back: used to / Past Perfect / Present Perfect / be used to + -ing) AND Rule B (Looking Ahead: going to / once + Present / 1st Conditional).',
      needVocab: 'Use two words from Vocabulary, like "commencement", "certificate", "tribute", "outlook", "momentum", "breakthrough", "articulate", "stepping-stone", "pledge", or "embrace".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} celebrating your 10-week B1 graduation arc.`,
      praise: 'Congratulations on completing all 70 days! You wove past growth, present confidence, and future goals into clear, natural B1 English.',
    },
  },
};

export function isW710LessonId(id: LessonId): id is W710LessonId {
  return id in W710_SPECS;
}

export function checkW710LessonWriting(lessonId: W710LessonId, text: string): WritingCheck {
  const spec = W710_SPECS[lessonId];
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  const found = (text.match(spec.allGrammarRx) ?? [])
    .map((w) => w.toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const forms = [...new Set(found)];
  const vocabularyCount = spec.vocab.filter((rx) => rx.test(text)).length;
  const fixes = spec.detectFixes(text);

  const hasA = spec.ruleARx.test(text);
  const hasB = spec.ruleBRx.test(text);
  let nextTip: string;
  if (forms.length < 3) nextTip = spec.tips.needMoreForms;
  else if (!hasA || !hasB) nextTip = spec.tips.needBothRules;
  else if (vocabularyCount < 2) nextTip = spec.tips.needVocab;
  else if (sentences < 5) nextTip = spec.tips.needSentences(5 - sentences);
  else nextTip = spec.tips.praise;

  return { sentences, grammarMatches: forms, frequencyWords: forms, vocabularyCount, fixes, nextTip };
}
