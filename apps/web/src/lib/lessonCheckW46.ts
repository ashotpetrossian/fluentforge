/**
 * Dedicated deterministic offline writing checkers for Weeks 4–6 (Days 22–42).
 * Each day checks target grammar usage, detects real B1/B1+ grammar mistakes
 * without flagging capitalization/punctuation, counts lesson vocabulary, and returns
 * a tailored next-step tip matching the lesson's Rule A + Rule B rubric.
 */
import type { LessonId } from '@fluentforge/curriculum';
import type { WordOrderFix, WritingCheck } from './lessonCheck';

export type W46LessonId =
  | 'day-22'
  | 'day-23'
  | 'day-24'
  | 'day-25'
  | 'day-26'
  | 'day-27'
  | 'day-28'
  | 'day-29'
  | 'day-30'
  | 'day-31'
  | 'day-32'
  | 'day-33'
  | 'day-34'
  | 'day-35'
  | 'day-36'
  | 'day-37'
  | 'day-38'
  | 'day-39'
  | 'day-40'
  | 'day-41'
  | 'day-42';

interface W46DayCheckSpec {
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

const BAD_V3: Readonly<Record<string, string>> = {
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
  build: 'built',
  finish: 'finished',
  approve: 'approved',
  upgrade: 'upgraded',
  inspect: 'inspected',
  announce: 'announced',
  construct: 'constructed',
  repair: 'repaired',
  fix: 'fixed',
  clean: 'cleaned',
  paint: 'painted',
  alter: 'altered',
  install: 'installed',
};

const BAD_V3_LIST = Object.keys(BAD_V3).join('|');

function pushUnique(fixes: WordOrderFix[], fix: WordOrderFix): void {
  if (!fixes.some((f) => f.from.toLowerCase() === fix.from.toLowerCase() && f.to.toLowerCase() === fix.to.toLowerCase())) {
    fixes.push(fix);
  }
}

const W46_SPECS: Record<W46LessonId, W46DayCheckSpec> = {
  'day-22': {
    vocab: [
      /\brealiz(?:e|es|ed|ing)\b/i,
      /\bluggage\b/i,
      /\bsuitcases?\b/i,
      /\bpanic(?:s|ked|king)?\b/i,
      /\bvanish(?:es|ed|ing)?\b/i,
      /\bboarding\b/i,
      /\bhurr(?:y|ies|ied|ying)\b/i,
      /\bprevious\b/i,
      /\bcheck(?:s|ed|ing)?\s+in\b/i,
      /\brelief\b/i,
    ],
    allGrammarRx:
      /\b(?:hadn['’]t|had\s+not|had|['’]d)\s+(?:already\s+|just\s+|never\s+)?(?:left|gone|arrived|checked|packed|booked|missed|vanished|realized|taken|seen|eaten|written|given|found|locked|closed|boarded|finished|started|forgotten|moved|called|[a-z]{3,}ed)\b|\b(?:by\s+the\s+time|before|after)\s+(?:I|we|he|she|they|the\s+[a-z]+)\s+[a-z]{2,}(?:ed|arrived|got|reached|realized|checked|saw|found|left)\b/gi,
    ruleARx: /\b(?:hadn['’]t|had\s+not|had|['’]d)\s+(?:already\s+|just\s+|never\s+)?(?:left|gone|arrived|checked|packed|booked|missed|vanished|realized|taken|seen|eaten|written|given|found|locked|closed|boarded|finished|started|forgotten|moved|called|[a-z]{3,}ed)\b/i,
    ruleBRx: /\b(?:by\s+the\s+time|before|when|after)\b[^.!?]{2,50}\b(?:arrived|realized|reached|checked|found|saw|got|hurried|panicked|discovered|called|opened)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const hadBadV3 = new RegExp(`\\b(hadn['’]t|had\\s+not|had)\\s+(already\\s+|just\\s+|never\\s+)?(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of text.matchAll(hadBadV3)) {
        const fixed = BAD_V3[m[3]!.toLowerCase()];
        if (fixed) {
          pushUnique(fixes, {
            from: m[0],
            to: `${m[1]} ${m[2] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(),
            why: `After "had", use the past participle (V3) "${fixed}", not "${m[3]}" (Rule A).`,
            rule: 'A',
          });
        }
      }
      const hadDidnt = /\bhad\s+didn['’]t\b|\bdidn['’]t\s+had\b/gi;
      for (const m of text.matchAll(hadDidnt)) {
        pushUnique(fixes, {
          from: m[0],
          to: "hadn't",
          why: 'Form the negative Past Perfect directly as "hadn’t + V3" (Rule A).',
          rule: 'A',
        });
      }
      const byTheTimeHad = /\b(by\s+the\s+time)\s+(I|we|he|she|they)\s+had\s+(arrived|reached|got)\b/gi;
      for (const m of text.matchAll(byTheTimeHad)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${m[3]}`,
          why: 'Use Past Simple after "by the time" for the later event, and Past Perfect for the earlier one (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more Past Perfect ("had already left", "hadn’t checked in") paired with Past Simple ("by the time we arrived").',
      needBothRules: 'Combine BOTH Rule A (earlier past: "had + V3") AND Rule B (later past moment: "by the time / when + Past Simple").',
      needVocab: 'Use two words from Vocabulary, like "realize", "luggage", "suitcase", "panic", "vanish", "boarding", or "relief".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} explaining what had happened before you arrived.`,
      praise: 'Crystal-clear past timeline! Earlier past = had + V3; later past event = Past Simple.',
    },
  },

  'day-23': {
    vocab: [
      /\bmention(?:s|ed|ing)?\b/i,
      /\bpromis(?:e|es|ed|ing)\b/i,
      /\bwarn(?:s|ed|ing)?\b/i,
      /\brepl(?:y|ies|ied|ying)\b/i,
      /\bwhisper(?:s|ed|ing)?\b/i,
      /\bannouncements?\b/i,
      /\brumors?\b/i,
      /\bmessages?\b/i,
      /\bclarif(?:y|ies|ied|ying)\b/i,
      /\brepeat(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:said|mentioned|replied|promised|warned|whispered|clarified)\s+(?:that\s+)?(?:I|he|she|we|they|it|the\s+[a-z]+)\s+(?:was|were|had|would|could|worked|lived|needed|wanted|[a-z]{3,}ed)\b|\btold\s+(?:me|us|him|her|them|[A-Z][a-z]+)\s+(?:that\s+)?(?:I|he|she|we|they|it|to\s+[a-z]+|not\s+to\s+[a-z]+)\b|\basked\s+(?:me|us|him|her|them|[A-Z][a-z]+\s+)?(?:if|whether|where|when|what|why|how|to\s+[a-z]+|not\s+to\s+[a-z]+)\b/gi,
    ruleARx: /\b(?:said|mentioned|replied|promised|warned|clarified)\s+(?:that\s+)?|\btold\s+(?:me|us|him|her|them|[A-Z][a-z]+)\s+(?:that\s+)?(?:I|he|she|we|they|it)\b/i,
    ruleBRx: /\b(?:asked\s+(?:me|us|him|her|them\s+)?(?:if|whether|where|when|what|why|how|to|not\s+to)|(?:told|warned|reminded)\s+(?:me|us|him|her|them)\s+(?:not\s+)?to)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bsaid\s+(me|us|him|her|them)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `told ${m[1]}`,
          why: `Use "told ${m[1]}" directly with a person, or "said to ${m[1]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\btold\s+that\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'said that',
          why: '"Told" needs a person right after it ("told me that…"); otherwise use "said that…" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(asked(?:\s+(?:me|us|him|her|them))?)\s+(where|when|what|why)\s+(was|were|is|are|did)\s+(the\s+[a-z]+|I|we|he|she|they|it)\b/gi)) {
        const cleanVerb = m[3]!.toLowerCase() === 'did' ? '' : ` ${m[3]}`;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${m[4]}${cleanVerb}`.trim(),
          why: 'Use calm statement order (subject before verb) in reported questions (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(told|asked|warned)\s+(me|us|him|her|them)\s+that\s+to\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} to`,
          why: `Drop "that" before an infinitive request: "${m[1]} ${m[2]} to…" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Report more messages using "said (that)…", "told me (that)…", "asked if/where…", and "told me to…".',
      needBothRules: 'Include BOTH Rule A (a reported statement with backshift) AND Rule B (a reported question or request with "asked if/where" or "told me to").',
      needVocab: 'Use two words from Vocabulary, like "mention", "promise", "warn", "reply", "announcement", "message", or "clarify".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} reporting what people told or asked you.`,
      praise: 'Accurate reported speech! Clean tense backshift, "told + person", and calm statement word order.',
    },
  },

  'day-24': {
    vocab: [
      /\bprogress\b/i,
      /\befforts?\b/i,
      /\bmessy\b/i,
      /\baccomplish(?:es|ed|ing)?\b/i,
      /\bdedicat(?:e|es|ed|ing)\b/i,
      /\bsteady\b/i,
      /\bsketch(?:es|ed|ing)?\b/i,
      /\bvisible\b/i,
      /\bnonstop\b/i,
      /\bachievements?\b/i,
    ],
    allGrammarRx:
      /\b(?:have|has|['’]ve|['’]s|haven['’]t|hasn['’]t)\s+been\s+(?!knowing|believing|owning|understanding|loving|wanting|preferring)[a-z]{3,}ing\b|\b(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:finished|completed|accomplished|painted|bound|sketched|written|read|built|made|saved|learned|completed|done|sent|fixed)\b/gi,
    ruleARx: /\b(?:have|has|['’]ve|['’]s|haven['’]t|hasn['’]t)\s+been\s+(?!knowing|believing|owning|understanding|loving|wanting|preferring)[a-z]{3,}ing\b/i,
    ruleBRx: /\b(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:finished|completed|accomplished|painted|bound|sketched|written|read|built|made|saved|learned|done|sent|fixed|known|owned)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(have|has|['’]ve|['’]s)\s+been\s+(knowing|believing|owning|understanding|loving|wanting|preferring)\b/gi)) {
        const map: Record<string, string> = {
          knowing: 'known',
          believing: 'believed',
          owning: 'owned',
          understanding: 'understood',
          loving: 'loved',
          wanting: 'wanted',
          preferring: 'preferred',
        };
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${map[m[2]!.toLowerCase()] ?? m[2]}`,
          why: `State verbs like "${m[2]}" stay in Present Perfect Simple, not Continuous (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(have|has|['’]ve|['’]s)\s+been\s+(painting|writing|reading|making|building|sketching|binding|finishing)\s+(two|three|four|five|six|ten|\d+)\s+[a-z]+/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} finished ${m[3]} ...`,
          why: 'When you count HOW MANY finished items, switch to Present Perfect Simple ("have + V3") (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(I|we|they|you|he|she)\s+am\s+working\s+(?:on\s+[^.!?]{0,30})?(?:for|since)\b|\b(I|we|they|you)\s+been\s+([a-z]{3,}ing)\b/gi)) {
        if (m[2]) {
          pushUnique(fixes, {
            from: m[0],
            to: `${m[2]} have been ${m[3]}`,
            why: 'Include "have" before "been + -ing" in Present Perfect Continuous (Rule A).',
            rule: 'A',
          });
        }
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Mix ongoing work ("I’ve been practicing / painting all week") with finished counts ("I’ve finished three chapters").',
      needBothRules: 'Include BOTH Rule A (Present Perfect Continuous: "have/has been + -ing") AND Rule B (Present Perfect Simple: finished result/count).',
      needVocab: 'Use two words from Vocabulary, like "progress", "effort", "messy", "accomplish", "steady", "sketch", or "achievement".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about what you’ve been working on and what you’ve accomplished.`,
      praise: 'Great balance of process and results! Use have been + -ing for effort/duration, and have + V3 for finished counts.',
    },
  },

  'day-25': {
    vocab: [
      /\bfigur(?:e|es|ed|ing)\s+(?:[a-z]+\s+)?out\b/i,
      /\bput(?:s|ting)?\s+(?:[a-z]+\s+)?off\b/i,
      /\bpick(?:s|ed|ing)?\s+(?:[a-z]+\s+)?up\b/i,
      /\bturn(?:s|ed|ing)?\s+(?:[a-z]+\s+)?down\b/i,
      /\b(?:run|runs|ran|running)\s+out\s+of\b/i,
      /\b(?:come|comes|came|coming)\s+up\s+with\b/i,
      /\blook(?:s|ed|ing)?\s+after\b/i,
      /\b(?:run|runs|ran|running)\s+into\b/i,
      /\bcarr(?:y|ies|ied|ying)\s+on\b/i,
      /\b(?:give|gives|gave|giving)\s+(?:[a-z]+\s+)?up\b/i,
    ],
    allGrammarRx:
      /\b(?:pick(?:s|ed|ing)?|put(?:s|ting)?|figur(?:e|es|ed|ing)|turn(?:s|ed|ing)?|giv(?:e|es|ing)|gave)\s+(?:it|them|him|her|me|us|the\s+[a-z]+|[a-z]+)\s+(?:up|off|out|down)\b|\b(?:pick(?:s|ed|ing)?\s+up|put(?:s|ting)?\s+off|figur(?:e|es|ed|ing)\s+out|turn(?:s|ed|ing)?\s+down|giv(?:e|es|ing)\s+up|gave\s+up)\s+(?!it\b|them\b|him\b|her\b)(?:the\s+|a\s+|my\s+|our\s+|this\s+|that\s+)?[a-z]{3,}\b|\b(?:run|runs|ran|running)\s+(?:into|out\s+of)\b|\b(?:come|comes|came|coming)\s+up\s+with\b|\blook(?:s|ed|ing)?\s+after\b|\bcarr(?:y|ies|ied|ying)\s+on\b/gi,
    ruleARx: /\b(?:pick(?:s|ed|ing)?|put(?:s|ting)?|figur(?:e|es|ed|ing)|turn(?:s|ed|ing)?|giv(?:e|es|ing)|gave)\s+(?:it|them|him|her)\s+(?:up|off|out|down)\b/i,
    ruleBRx: /\b(?:(?:run|runs|ran|running)\s+(?:into|out\s+of)|(?:come|comes|came|coming)\s+up\s+with|look(?:s|ed|ing)?\s+after|carr(?:y|ies|ied|ying)\s+on)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const badPronounOrder =
        /\b(pick(?:s|ed|ing)?)\s+(up)\s+(it|them|him|her)\b|\b(put(?:s|ting)?)\s+(off)\s+(it|them)\b|\b(figur(?:e|es|ed|ing))\s+(out)\s+(it|them)\b|\b(turn(?:s|ed|ing)?)\s+(down|off)\s+(it|them)\b|\b(giv(?:e|es|ing)|gave)\s+(up)\s+(it|them)\b/gi;
      for (const m of text.matchAll(badPronounOrder)) {
        const v = m[1] ?? m[4] ?? m[7] ?? m[10] ?? m[13]!;
        const p = m[2] ?? m[5] ?? m[8] ?? m[11] ?? m[14]!;
        const pron = m[3] ?? m[6] ?? m[9] ?? m[12] ?? m[15]!;
        pushUnique(fixes, {
          from: m[0],
          to: `${v} ${pron} ${p}`,
          why: `With a pronoun ("${pron}"), ALWAYS split a separable phrasal verb: "${v} ${pron} ${p}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(look(?:s|ed|ing)?)\s+(it|them|him|her)\s+(after)\b|\b(run|runs|ran|running)\s+(it|them|him|her)\s+(into)\b/gi)) {
        const v = m[1] ?? m[4]!;
        const pron = m[2] ?? m[5]!;
        const p = m[3] ?? m[6]!;
        pushUnique(fixes, {
          from: m[0],
          to: `${v} ${p} ${pron}`,
          why: `"${v} ${p}" is inseparable — keep it together before "${pron}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Use more everyday phrasal verbs like "pick it up", "put it off", "figure it out", "run into", and "come up with".',
      needBothRules: 'Use BOTH Rule A (a separable phrasal verb split by a pronoun: "pick it up / put it off") AND Rule B (an inseparable/3-word verb like "run into" or "come up with").',
      needVocab: 'Include at least 2 phrasal verbs from today’s Vocabulary list.',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} describing your daily errands or projects.`,
      praise: 'Natural American phrasal verbs! Pronouns go inside separable verbs, while inseparable & 3-word verbs stay together.',
    },
  },

  'day-26': {
    vocab: [
      /\bfascinating\b/i,
      /\bamazed\b/i,
      /\bconfusing\b/i,
      /\bfrustrated\b/i,
      /\bthrilling\b/i,
      /\binspiring\b/i,
      /\bboring\b/i,
      /\bsurprised\b/i,
      /\bfreezing\b/i,
      /\bdelighted\b/i,
    ],
    allGrammarRx:
      /\b(?:absolutely|completely|totally)\s+(?:amazed|fascinating|thrilling|freezing|delighted|exhausted|amazing)\b|\b(?:pretty|quite|really|very|a\s+bit)\s+(?:confusing|frustrated|inspiring|boring|surprised|tired|cold|interesting|excited)\b|\b(?:fascinating|amazed|confusing|frustrated|thrilling|inspiring|boring|surprised|freezing|delighted|bored|confused|amazed|thrilled|inspired|frustrating)\b/gi,
    ruleARx: /\b(?:amazed|frustrated|surprised|delighted|bored|confused|thrilled|inspired)\b.*\b(?:fascinating|confusing|thrilling|inspiring|boring|surprising|amazing|frustrating)\b|\b(?:fascinating|confusing|thrilling|inspiring|boring|surprising|amazing|frustrating)\b.*\b(?:amazed|frustrated|surprised|delighted|bored|confused|thrilled|inspired)\b/i,
    ruleBRx: /\b(?:absolutely|completely|totally)\s+(?:amazed|fascinating|thrilling|freezing|delighted|amazing)|\b(?:pretty|quite|a\s+bit)\s+(?:confusing|frustrated|inspiring|boring|surprised|cold|interesting)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(very|a\s+bit)\s+(freezing|amazed|fascinating|thrilling|delighted)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `absolutely ${m[2]}`,
          why: `"${m[2]}" is an extreme adjective — pair it with "absolutely" or "completely", not "${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(I|we|he|she|they)\s+(?:am|is|are|was|were|felt|feel)\s+(?:really\s+|very\s+|pretty\s+|so\s+)?(boring|confusing|frustrating|tiring|surprising)\b(?!\s+(?:people|everyone|him|her|us|the))/gi)) {
        const edMap: Record<string, string> = {
          boring: 'bored',
          confusing: 'confused',
          frustrating: 'frustrated',
          tiring: 'tired',
          surprising: 'surprised',
        };
        const fixed = edMap[m[2]!.toLowerCase()];
        if (fixed) {
          pushUnique(fixes, {
            from: m[0],
            to: m[0].replace(new RegExp(`${m[2]}$`, 'i'), fixed),
            why: `Use "-ed" ("${fixed}") to describe how a person feels; "-ing" describes what causes the feeling (Rule A).`,
            rule: 'A',
          });
        }
      }
      for (const m of text.matchAll(/\b(the\s+(?:movie|film|book|trip|story|plot|documentary|hike|glacier)|it)\s+(?:is|was)\s+(?:really\s+|very\s+|so\s+)?(amazed|bored|frustrated|surprised|delighted|confused)\b/gi)) {
        const ingMap: Record<string, string> = {
          amazed: 'amazing',
          bored: 'boring',
          frustrated: 'frustrating',
          surprised: 'surprising',
          delighted: 'delightful',
          confused: 'confusing',
        };
        const fixed = ingMap[m[2]!.toLowerCase()];
        if (fixed) {
          pushUnique(fixes, {
            from: m[0],
            to: m[0].replace(new RegExp(`${m[2]}$`, 'i'), fixed),
            why: `Use "-ing" ("${fixed}") for the thing or experience that causes the feeling (Rule A).`,
            rule: 'A',
          });
        }
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Describe both how you felt (-ed: amazed, surprised, delighted) and what caused it (-ing: fascinating, thrilling, confusing).',
      needBothRules: 'Include BOTH Rule A (-ed + -ing contrast) AND Rule B (a gradable/extreme modifier like "pretty confusing" or "absolutely freezing / amazed").',
      needVocab: 'Use two words from Vocabulary, like "fascinating", "amazed", "confusing", "frustrated", "thrilling", "freezing", or "delighted".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} sharing your reaction to a movie or trip.`,
      praise: 'Vivid descriptions! Clean -ed/-ing contrast and spot-on extreme modifiers.',
    },
  },

  'day-27': {
    vocab: [
      /\bsucceed(?:s|ed|ing)?\b/i,
      /\battempts?\b|\battempt(?:ed|ing)\b/i,
      /\bpermits?\b|\bpermit(?:ted|ting)\b/i,
      /\bstruggl(?:e|es|ed|ing)\b/i,
      /\boverc(?:ome|omes|ame|oming)\b/i,
      /\bconfident\b/i,
      /\blicenses?\b/i,
      /\bmilestones?\b/i,
      /\bchallenges?\b/i,
      /\bgradually\b/i,
    ],
    allGrammarRx:
      /\b(?:managed\s+to\s+[a-z]{2,}|(?:was|were|wasn['’]t|weren['’]t)\s+able\s+to\s+[a-z]{2,}|(?:will|won['’]t|['’]ll)\s+be\s+able\s+to\s+[a-z]{2,}|(?:have|has|haven['’]t|hasn['’]t|['’]ve)\s+been\s+able\s+to\s+[a-z]{2,}|(?:am|is|are|was|were|will\s+be)\s+(?:not\s+)?allowed\s+to\s+[a-z]{2,}|could(?:n['’]t)?\s+(?!to\b)[a-z]{2,})\b/gi,
    ruleARx: /\b(?:managed\s+to\s+[a-z]{2,}|(?:was|were)\s+able\s+to\s+[a-z]{2,})\b/i,
    ruleBRx: /\b(?:(?:will|won['’]t|['’]ll)\s+be\s+able\s+to|(?:have|has|['’]ve)\s+been\s+able\s+to|(?:am|is|are|was|were|will\s+be)\s+(?:not\s+)?allowed\s+to)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(can|could|couldn['’]t)\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}`,
          why: `Never put "to" after "${m[1]}" — use the base verb directly (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bwill\s+can\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: 'will be able to',
          why: '"Can" has no future form — use "will be able to" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(have|has)\s+could\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} been able to`,
          why: 'Use "have/has been able to" in Present Perfect, never "have could" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(finally|eventually|last\s+(?:week|month|year|summer)|yesterday)\s*,?\s*(I|we|he|she|they)\s+could\s+(pass|finish|land|swim|reach|win|complete|overcome|get|earn|succeed)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} managed to ${m[3]}`,
          why: 'For ONE specific past achievement, use "managed to" or "was able to" instead of "could" (Rule A).',
          rule: 'A',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Mix past ability ("could", "managed to", "was able to") with future/perfect ability or permission ("will be able to", "be allowed to").',
      needBothRules: 'Include BOTH Rule A ("managed to / was able to" for a specific past success) AND Rule B ("will be able to / have been able to / be allowed to").',
      needVocab: 'Use two words from Vocabulary, like "succeed", "attempt", "struggle", "overcome", "confident", "milestone", or "gradually".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about a skill you overcame and what you’ll be able to do next.`,
      praise: 'Strong control of ability across time! Specific past success = managed to / was able to; future = will be able to.',
    },
  },

  'day-28': {
    vocab: [
      /\bepisodes?\b/i,
      /\bhighlights?\b/i,
      /\bmemorable\b/i,
      /\breflect(?:s|ed|ing)?\b/i,
      /\bsummar(?:y|ies)\b/i,
      /\bturning\s+points?\b/i,
      /\bappreciat(?:e|es|ed|ing)\b/i,
      /\bperspectives?\b/i,
      /\bcombin(?:e|es|ed|ing)\b/i,
      /\bjourneys?\b/i,
    ],
    allGrammarRx:
      /\b(?:had\s+(?:already\s+)?[a-z]{3,}(?:ed|en|ne|ft)|(?:was|were)\s+[a-z]{3,}ing|managed\s+to\s+[a-z]{2,}|(?:said|told\s+(?:me|us|him|her|them))\s+(?:that\s+)?|(?:asked\s+(?:me|us|if|where))|(?:figure|pick|put|turn)(?:ed|ing)?\s+(?:it|them)\s+(?:out|up|off|down)|(?:absolutely|completely)\s+(?:amazed|thrilling|delighted|fascinating))\b/gi,
    ruleARx: /\b(?:had\s+(?:already\s+)?[a-z]{3,}(?:ed|en|ne|ft)|(?:was|were)\s+[a-z]{3,}ing|managed\s+to\s+[a-z]{2,})\b/i,
    ruleBRx: /\b(?:said\s+(?:that\s+)?|told\s+(?:me|us|him|her|them)|asked\s+(?:me|us|if|where)|(?:pick|put|figure|turn)(?:ed)?\s+(?:it|them)\s+(?:up|off|out|down)|amazed|thrilled|inspiring|memorable)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bsaid\s+(me|us|him|her|them)\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `told ${m[1]}`, why: `Use "told ${m[1]}" directly before a person (Rule B).`, rule: 'B' });
      }
      for (const m of text.matchAll(/\b(figure|pick|put)(?:ed)?\s+(out|up|off)\s+(it|them)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[0].split(/\s+/)[0]} ${m[3]} ${m[2]}`,
          why: `Put the pronoun "${m[3]}" in the middle of a separable phrasal verb (Rule B).`,
          rule: 'B',
        });
      }
      const hadBad = new RegExp(`\\b(had)\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of text.matchAll(hadBad)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) {
          pushUnique(fixes, { from: m[0], to: `had ${fixed}`, why: `Use Past Perfect "had + V3" ("had ${fixed}") for the earlier event (Rule A).`, rule: 'A' });
        }
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Layer at least 3 Week 4 structures: Past Perfect ("had prepared"), Past Continuous ("was working"), "managed to", reported speech, or phrasal verbs.',
      needBothRules: 'Combine BOTH Rule A (layered past tenses / managed to) AND Rule B (reported speech, phrasal verbs, or vivid -ed/-ing reactions).',
      needVocab: 'Use two words from Vocabulary, like "episode", "highlight", "memorable", "turning point", "appreciate", "perspective", or "journey".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} reflecting on your turning point.`,
      praise: 'Week 4 mastery unlocked! You layered past tenses, reported speech, and vivid reactions like a natural storyteller.',
    },
  },

  'day-29': {
    vocab: [
      /\bregrets?\b|\bregret(?:ted|ting)\b/i,
      /\bhindsight\b/i,
      /\bassum(?:e|es|ed|ing)\b/i,
      /\bmisplac(?:e|es|ed|ing)\b/i,
      /\bdouble-check(?:s|ed|ing)?\b/i,
      /\bobvious\b/i,
      /\bfaults?\b/i,
      /\bcareless\b/i,
      /\bprevent(?:s|ed|ing)?\b/i,
      /\badmit(?:s|ted|ting)?\b/i,
    ],
    allGrammarRx:
      /\b(?:must|might|may|could|can['’]t|cannot|couldn['’]t|should|shouldn['’]t|should\s+not)\s+have\s+(?:left|forgotten|misplaced|dropped|taken|checked|packed|assumed|been|gone|seen|heard|lost|missed|brought|charged|called|[a-z-]{3,}ed)\b/gi,
    ruleARx: /\b(?:must|might|may|could|can['’]t|cannot|couldn['’]t)\s+have\s+[a-z]{3,}\b/i,
    ruleBRx: /\b(?:should|shouldn['’]t|should\s+not)\s+have\s+[a-z]{3,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bmustn['’]t\s+have\b/gi)) {
        pushUnique(fixes, { from: m[0], to: "can't have", why: 'For strong negative past deduction ("impossible"), use "can’t have + V3", not "mustn’t have" (Rule A).', rule: 'A' });
      }
      for (const m of text.matchAll(/\b(should|shouldn['’]t|must|might|could)\s+of\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `${m[1]} have`, why: `Write "${m[1]} have" (never "${m[1]} of") (Rule ${m[1]!.toLowerCase().startsWith('should') ? 'B' : 'A'}).`, rule: m[1]!.toLowerCase().startsWith('should') ? 'B' : 'A' });
      }
      for (const m of text.matchAll(/\b(must|might|could|can['’]t|should|shouldn['’]t)\s+had\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `${m[1]} have`, why: `Always use base "have" after a modal: "${m[1]} have + V3" (Rule A).`, rule: 'A' });
      }
      const badV3 = new RegExp(`\\b(must|might|could|can['’]t|should|shouldn['’]t)\\s+have\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of text.matchAll(badV3)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) pushUnique(fixes, { from: m[0], to: `${m[1]} have ${fixed}`, why: `Use V3 ("${fixed}") after "${m[1]} have" (Rule A).`, rule: 'A' });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Use more past modals: "must have left", "might have dropped", "can’t have gone", and "should have double-checked".',
      needBothRules: 'Include BOTH Rule A (past deduction: "must/might/can’t have + V3") AND Rule B (past regret: "should/shouldn’t have + V3").',
      needVocab: 'Use two words from Vocabulary, like "regret", "hindsight", "assume", "misplace", "double-check", "obvious", or "careless".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} solving the mystery and reflecting in hindsight.`,
      praise: 'Sharp past modals! Clean deduction with must/might/can’t have + V3 and honest hindsight with should have + V3.',
    },
  },

  'day-30': {
    vocab: [
      /\balter(?:s|ed|ing)?\b/i,
      /\bconsequences?\b/i,
      /\bchances?\b/i,
      /\bfortunate\b/i,
      /\botherwise\b/i,
      /\brefunds?\b|\brefund(?:ed|ing)\b/i,
      /\brebook(?:s|ed|ing)?\b/i,
      /\bupset\b/i,
      /\bthankful\b/i,
      /\bwisely\b/i,
    ],
    allGrammarRx:
      /\bif\s+(?:I|you|we|they|he|she|it|[A-Z][a-z]+)\s+(?:hadn['’]t|had\s+not|had|['’]d)\s+[a-z]{3,}\b|\b(?:would|wouldn['’]t|would\s+not|could|couldn['’]t|might)\s+have\s+[a-z]{3,}\b/gi,
    ruleARx: /\bif\s+(?:I|you|we|they|he|she|it|[A-Z][a-z]+)\s+(?:hadn['’]t|had\s+not|had|['’]d)\s+[a-z]{3,}\b/i,
    ruleBRx: /\b(?:would|wouldn['’]t|would\s+not|could|couldn['’]t|might)\s+have\s+[a-z]{3,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bif\s+(I|you|we|they|he|she|it)\s+(would|wouldn['’]t)\s+have\s+([a-z]{3,})\b/gi)) {
        const aux = m[2]!.toLowerCase().includes('n') ? "hadn't" : 'had';
        pushUnique(fixes, {
          from: m[0],
          to: `if ${m[1]} ${aux} ${m[3]}`,
          why: 'Never put "would have" inside an if-clause — use Past Perfect ("if + had/hadn’t + V3") (Rule A).',
          rule: 'A',
        });
      }
      const badV3 = new RegExp(`\\b(would|wouldn['’]t|could)\\s+have\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of text.matchAll(badV3)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) pushUnique(fixes, { from: m[0], to: `${m[1]} have ${fixed}`, why: `Use the past participle "${fixed}" after "${m[1]} have" (Rule B).`, rule: 'B' });
      }
      for (const m of text.matchAll(/\b(would|wouldn['’]t|could)\s+of\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `${m[1]} have`, why: `Write "${m[1]} have", never "${m[1]} of" (Rule B).`, rule: 'B' });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more Third Conditional clauses ("If I had known…", "we wouldn’t have missed…", "I could have rebooked…").',
      needBothRules: 'Combine BOTH Rule A (If + had/hadn’t + V3) AND Rule B (would/wouldn’t/could have + V3).',
      needVocab: 'Use two words from Vocabulary, like "alter", "consequence", "fortunate", "otherwise", "refund", "rebook", or "wisely".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} imagining how a past moment could have turned out differently.`,
      praise: 'Excellent Third Conditional! If + Past Perfect for the unreal past, and would/could have + V3 for the imagined outcome.',
    },
  },

  'day-31': {
    vocab: [
      /\bdesires?\b|\bdesir(?:ed|ing)\b/i,
      /\bschedules?\b|\bschedul(?:ed|ing)\b/i,
      /\bprioritiz(?:e|es|ed|ing)\b/i,
      /\bspontaneous\b/i,
      /\bquietly\b/i,
      /\blonging\b/i,
      /\bcommit(?:s|ted|ting)?\b/i,
      /\bdiscipline\b/i,
      /\bflexibility\b/i,
      /\bambitions?\b/i,
    ],
    allGrammarRx:
      /\b(?:wish(?:es)?|if\s+only)\s+(?:I|you|we|they|he|she|it|my\s+[a-z]+)\s+(?:hadn['’]t|had\s+not|had|['’]d|were|weren['’]t|could|couldn['’]t|lived|knew|spoke|didn['’]t|worked)\b/gi,
    ruleARx: /\b(?:wish(?:es)?|if\s+only)\s+(?:I|you|we|they|he|she|it|my\s+[a-z]+)\s+(?:were|weren['’]t|could|couldn['’]t|lived|knew|spoke|didn['’]t|had\s+(?!already|just|never|studied|started|practiced|committed|scheduled|saved|kept|learned|taken|gone|seen|been|done|written|given))\b/i,
    ruleBRx: /\b(?:wish(?:es)?|if\s+only)\s+(?:I|you|we|they|he|she|it)\s+(?:hadn['’]t|had\s+not|had|['’]d)\s+(?:already\s+|never\s+)?(?:studied|started|practiced|committed|scheduled|saved|kept|learned|taken|gone|seen|been|done|written|given|prioritized|stayed|waited|[a-z]{3,}ed)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(wish|if\s+only)\s+(I|we|he|she|they)\s+(have|can|am|is|are|don['’]t)\b/gi)) {
        const back: Record<string, string> = { have: 'had', can: 'could', am: 'were', is: 'were', are: 'were', "don't": "didn't" };
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} ${back[m[3]!.toLowerCase().replace(/\u2019/g, "'")] ?? m[3]}`,
          why: 'Step one tense back after "wish / if only": use Past Simple or "could" for present wishes (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\b(wish|if\s+only)\s+(I|we)\s+would\s+have\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]} had`,
          why: 'Never use "would have" after "wish" — use Past Perfect ("wish I had + V3") for past regrets (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Share more wishes using "I wish I had / could…" (for now) and "I wish I had / hadn’t + V3" (for the past).',
      needBothRules: 'Include BOTH Rule A (a wish about NOW: "I wish I had / could / were…") AND Rule B (a regret about the PAST: "I wish I had + V3").',
      needVocab: 'Use two words from Vocabulary, like "schedule", "prioritize", "spontaneous", "commit", "discipline", "flexibility", or "ambition".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} balancing present wishes and past lessons.`,
      praise: 'Thoughtful wishes! Present wish = Past Simple/could; past regret = had/hadn’t + V3.',
    },
  },

  'day-32': {
    vocab: [
      /\bheritage\b/i,
      /\bcentur(?:y|ies)\b/i,
      /\bfounders?\b/i,
      /\bfeatures?\b/i,
      /\brenovat(?:e|es|ed|ing)\b/i,
      /\bresidents?\b/i,
      /\bpreserv(?:e|es|ed|ing)\b/i,
      /\borigins?\b/i,
      /\bcraftsmanship\b/i,
      /\bmonuments?\b/i,
    ],
    allGrammarRx: /,\s*(?:who|which|where)\s+[a-z][^,.!?]{2,60}|\bwhose\s+[a-z]{2,}\b/gi,
    ruleARx: /,\s*(?:who|which|where)\s+[a-z][^,.!?]{2,60}/i,
    ruleBRx: /\bwhose\s+[a-z]{2,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/,\s*that\s+(is|was|are|were|has|have|had|opened|built|stands|lives|works|preserves|features)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `, which ${m[1]}`,
          why: 'Never use "that" after a comma in a non-defining relative clause — use "which" (or "who" for people) (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bwho['’]s\s+(shop|studio|craftsmanship|heritage|founder|grandmother|grandfather|family|clock|work|design|house|building|name)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `whose ${m[1]}`,
          why: `Use possessive "whose" (not "who’s" = who is) before a noun like "${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add extra detail between commas (", who…," / ", which…,") and possessive "whose + noun".',
      needBothRules: 'Include BOTH Rule A (a non-defining clause after a comma with "who" or "which") AND Rule B (possessive "whose + noun").',
      needVocab: 'Use two words from Vocabulary, like "heritage", "century", "founder", "preserve", "renovate", "craftsmanship", or "monument".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} describing a historic place or skilled local maker.`,
      praise: 'Polished relative clauses! Crisp commas with who/which (never "that") and clean possessive "whose".',
    },
  },

  'day-33': {
    vocab: [
      /\bhir(?:e|es|ed|ing)\b/i,
      /\bspecialists?\b/i,
      /\btailors?\b/i,
      /\balterations?\b/i,
      /\bappliances?\b/i,
      /\bplumbers?\b/i,
      /\binstall(?:s|ed|ing)?\b/i,
      /\bmaintain(?:s|ed|ing)?\b/i,
      /\bestimates?\b|\bestimat(?:ed|ing)\b/i,
      /\bindependently\b/i,
    ],
    allGrammarRx:
      /\b(?:have|has|had|having|get|gets|got|getting)\s+(?:my|our|your|his|her|their|the|a)\s+[a-z]+(?:\s+[a-z]+)?\s+(?:fixed|repaired|altered|installed|cleaned|painted|checked|replaced|hemmed|tuned|maintained|tested|cut|trimmed|inspected|restored)\b|\b(?:by\s+)?(?:myself|yourself|himself|herself|ourselves|themselves)\b/gi,
    ruleARx: /\b(?:have|has|had|having|get|gets|got|getting)\s+(?:my|our|your|his|her|their|the|a)\s+[a-z]+(?:\s+[a-z]+)?\s+(?:fixed|repaired|altered|installed|cleaned|painted|checked|replaced|hemmed|tuned|maintained|tested|cut|trimmed|inspected|restored)\b/i,
    ruleBRx: /\b(?:by\s+)?(?:myself|yourself|himself|herself|ourselves|themselves)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(had|got|have|get)\s+(fixed|repaired|altered|installed|cleaned|painted|checked|cut)\s+(my|our|the)\s+([a-z]+)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[3]} ${m[4]} ${m[2]}`,
          why: `Put the object BEFORE the past participle in a causative: "${m[1]} ${m[3]} ${m[4]} ${m[2]}" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bby\s+(my|your|our|his|her|their)\s+own\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `on ${m[1]} own`,
          why: 'Say "on my own" OR "by myself" — never mix them as "by my own" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\b(hisself|theirselves|ourself)\b/gi)) {
        const map: Record<string, string> = { hisself: 'himself', theirselves: 'themselves', ourself: 'ourselves' };
        pushUnique(fixes, { from: m[0], to: map[m[1]!.toLowerCase()] ?? 'himself', why: 'Use standard reflexive forms: himself, ourselves, themselves (Rule B).', rule: 'B' });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Contrast hiring a specialist ("had the roof fixed", "got my coat altered") with DIY tasks ("painted it myself", "by ourselves").',
      needBothRules: 'Include BOTH Rule A (causative: "have/get + object + V3") AND Rule B (reflexive: "by myself / ourselves").',
      needVocab: 'Use two words from Vocabulary, like "hire", "specialist", "tailor", "alteration", "appliance", "plumber", "install", or "independently".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} comparing tasks you hire out vs. do yourself.`,
      praise: 'Clean causative & reflexives! Object comes before V3 when hiring a pro, and "by myself / ourselves" for DIY.',
    },
  },

  'day-34': {
    vocab: [
      /\bexperiments?\b|\bexperiment(?:s|ed|ing)\b/i,
      /\bmethods?\b/i,
      /\brecall(?:s|ed|ing)?\b/i,
      /\bpaus(?:e|es|ed|ing)\b/i,
      /\bstriv(?:e|es|ed|ing)|strove\b/i,
      /\bdistractions?\b/i,
      /\brituals?\b/i,
      /\beffective\b/i,
      /\bquit(?:s|ting)?\b/i,
      /\bintend(?:s|ed|ing)?\b/i,
    ],
    allGrammarRx:
      /\b(?:remember(?:s|ed)?|forget(?:s)?|forgot|stop(?:s|ped)?|tr(?:y|ies|ied))\s+(?:to\s+[a-z]{2,}|[a-z]{3,}ing)\b/gi,
    ruleARx: /\b(?:remember(?:s|ed)?|forget(?:s)?|forgot|stop(?:s|ped)?)\s+(?:to\s+[a-z]{2,}|[a-z]{3,}ing)\b/i,
    ruleBRx: /\btr(?:y|ies|ied)\s+(?:to\s+[a-z]{2,}|[a-z]{3,}ing)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bdon['’]t\s+forget\s+([a-z]{3,}ing)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `don't forget to ${m[1]!.replace(/ing$/i, '')}`,
          why: 'For a future task you need to remember to do, use "don’t forget + to-infinitive" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bI['’]ll\s+never\s+forget\s+to\s+(see|visit|climb|hear|meet|watch)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `I'll never forget ${m[1]}ing`,
          why: 'For a vivid past memory, use "never forget + -ing" (Rule A).',
          rule: 'A',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Use more meaning-changing patterns: "stopped checking", "stopped to breathe", "remember to pack", "tried drinking herbal tea", "tried to focus".',
      needBothRules: 'Include BOTH Rule A (remember / forget / stop + -ing or to) AND Rule B (try + -ing experiment or try + to effort).',
      needVocab: 'Use two words from Vocabulary, like "experiment", "method", "recall", "pause", "distraction", "ritual", "effective", or "quit".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about habits you changed and methods you tried.`,
      praise: 'Exact verb-pattern precision! -ing looks back or experiments; to-infinitive points to a task, purpose, or effort.',
    },
  },

  'day-35': {
    vocab: [
      /\bhorizons?\b/i,
      /\btargets?\b/i,
      /\bexpand(?:s|ed|ing)?\b/i,
      /\blaunch(?:es|ed|ing)?\b/i,
      /\bcomplet(?:e|es|ed|ing)\b/i,
      /\bachiev(?:e|es|ed|ing)\b/i,
      /\bdecades?\b/i,
      /\bprojections?\b/i,
      /\btransform(?:s|ed|ing)?\b/i,
      /\bphases?\b/i,
    ],
    allGrammarRx:
      /\b(?:will|won['’]t|will\s+not|['’]ll)\s+be\s+[a-z]{3,}ing\b|\b(?:will|won['’]t|will\s+not|['’]ll)\s+have\s+(?:already\s+)?(?:completed|achieved|launched|expanded|transformed|finished|saved|built|installed|learned|read|written|traveled|reached|visited|run|done|made|[a-z]{3,}ed)\b/gi,
    ruleARx: /\b(?:will|won['’]t|will\s+not|['’]ll)\s+be\s+[a-z]{3,}ing\b/i,
    ruleBRx: /\b(?:will|won['’]t|will\s+not|['’]ll)\s+have\s+(?:already\s+)?[a-z]{3,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(will|['’]ll)\s+be\s+(work|fly|study|travel|live|dive|build|launch|expand|complete|write)\b/gi)) {
        const base = m[2]!.toLowerCase();
        const ing = base.endsWith('e') && base !== 'be' ? `${base.slice(0, -1)}ing` : `${base}ing`;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} be ${ing}`,
          why: `Future Continuous needs verb-ing after "will be": "${m[1]} be ${ing}" (Rule A).`,
          rule: 'A',
        });
      }
      const badV3 = new RegExp(`\\b(will|won['’]t|['’]ll)\\s+have\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of text.matchAll(badV3)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) pushUnique(fixes, { from: m[0], to: `${m[1]} have ${fixed}`, why: `Future Perfect needs V3 ("${fixed}") after "${m[1]} have" (Rule B).`, rule: 'B' });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Combine Future Continuous ("At 8 PM I’ll be…") with Future Perfect ("By next year I will have completed…").',
      needBothRules: 'Include BOTH Rule A (Future Continuous: "will be + -ing") AND Rule B (Future Perfect: "will have + V3" with "by…").',
      needVocab: 'Use two words from Vocabulary, like "horizon", "target", "expand", "launch", "complete", "achieve", "decade", or "phase".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} looking ahead at next year’s milestones.`,
      praise: 'Week 5 mastered! Future Continuous captures a moment in progress; Future Perfect marks what will already be done by a deadline.',
    },
  },

  'day-36': {
    vocab: [
      /\bprecautions?\b/i,
      /\bspare\b/i,
      /\bponchos?\b/i,
      /\btides?\b/i,
      /\bmuddy\b/i,
      /\bdependable\b/i,
      /\bpostpon(?:e|es|ed|ing)\b/i,
      /\bproceed(?:s|ed|ing)?\b/i,
      /\bcompact\b/i,
      /\bessentials\b/i,
    ],
    allGrammarRx:
      /\b(?:despite(?!\s+of\b)\s+(?:the\s+|my\s+|our\s+|heavy\s+|muddy\s+|high\s+|cold\s+)?[a-z]{3,}|in\s+spite\s+of\s+(?:the\s+|my\s+|our\s+)?[a-z]{3,}|unless\s+(?:I|you|we|they|he|she|it|the\s+[a-z]+)\s+(?!don['’]t\b|doesn['’]t\b|won['’]t\b)[a-z]{2,}|in\s+case\s+(?:I|you|we|they|he|she|it|the\s+[a-z]+)\s+(?!will\b)[a-z]{2,})\b/gi,
    ruleARx: /\b(?:despite(?!\s+of\b)|in\s+spite\s+of)\s+[a-z]{2,}/i,
    ruleBRx: /\b(?:unless|in\s+case)\s+[a-z]{2,}/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bdespite\s+of\b/gi)) {
        pushUnique(fixes, { from: m[0], to: 'despite', why: 'Never write "despite of" — use "despite" alone OR "in spite of" (Rule A).', rule: 'A' });
      }
      for (const m of text.matchAll(/\b(despite|in\s+spite\s+of)\s+(it|the\s+weather|the\s+rain|we|they)\s+(was|were|rained|is|are|felt)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `although ${m[2]} ${m[3]}`,
          why: `Use "although" before a subject + verb, or "${m[1]}" before a noun / -ing (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bunless\s+(I|you|we|they|he|she|it)\s+(don['’]t|doesn['’]t|won['’]t)\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `unless ${m[1]} ${m[3]}`,
          why: '"Unless" already means "if…not" — follow it with a positive verb (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bin\s+case\s+(it|the\s+weather|the\s+tide|we|you)\s+will\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `in case ${m[1]} ${m[2]}s`,
          why: 'Use Present Simple (never "will") after "in case" for future precautions (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more linkers: "despite the rain", "in spite of feeling tired", "unless the tide rises", and "in case it gets muddy".',
      needBothRules: 'Include BOTH Rule A ("despite / in spite of + noun/-ing") AND Rule B ("unless" or "in case" + Present Simple).',
      needVocab: 'Use two words from Vocabulary, like "precaution", "spare", "poncho", "tide", "muddy", "postpone", "proceed", or "essentials".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} explaining how you prepare for outdoor plans.`,
      praise: 'Precision linkers! Clean despite + noun/-ing, positive verbs after unless, and Present Simple after in case.',
    },
  },

  'day-37': {
    vocab: [
      /\badjust(?:s|ed|ing)?\b/i,
      /\bunfamiliar\b/i,
      /\bcustoms?\b/i,
      /\bpaces?\b/i,
      /\bclimates?\b/i,
      /\baccents?\b/i,
      /\bshifts?\b/i,
      /\bcomfort\b/i,
      /\bgradual\b/i,
      /\bnorms?\b/i,
    ],
    allGrammarRx:
      /\b(?:am|is|are|was|were|['’]m|['’]re|['’]s|isn['’]t|aren['’]t|get|gets|got|getting|becoming)\s+used\s+to\s+(?:the\s+|a\s+|my\s+|our\s+|this\s+|cold\s+|early\s+|fast\s+|unfamiliar\s+)?(?:[a-z]{3,}ing|[a-z]{3,})\b|\b(?<!am\s|is\s|are\s|was\s|were\s|get\s|got\s|getting\s)(?:didn['’]t\s+use\s+to|used\s+to)\s+(?!the\b|a\b|my\b|[a-z]{3,}ing\b)[a-z]{2,}\b/gi,
    ruleARx: /\b(?:am|is|are|was|were|['’]m|['’]re|['’]s|get|gets|got|getting)\s+used\s+to\s+[a-z]{2,}/i,
    ruleBRx: /\b(?<!am\s|is\s|are\s|was\s|were\s|get\s|got\s|getting\s)(?:didn['’]t\s+use\s+to|used\s+to)\s+(?!the\b|a\b|my\b|[a-z]{3,}ing\b)[a-z]{2,}\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(am|is|are|was|were|['’]m|['’]re|get|gets|got|getting)\s+used\s+to\s+(wake|work|live|drive|commute|ride|speak|hear|eat|walk|sleep|adjust|cycle)\b/gi)) {
        const base = m[2]!.toLowerCase();
        const ing = base.endsWith('e') ? `${base.slice(0, -1)}ing` : `${base}ing`;
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} used to ${ing}`,
          why: `After "be/get used to", "to" is a preposition — use verb-ing ("${ing}") or a noun (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/(?<!\b(?:am|is|are|was|were|get|gets|got|getting)\s)\bused\s+to\s+(waking|working|living|driving|commuting|riding|speaking|walking)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `am used to ${m[1]}`,
          why: 'Add "be" or "get" before "used to + -ing" — or use "used to + base verb" for an old past habit (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Compare what feels normal now ("I’m used to commuting"), what you’re adjusting to ("getting used to the climate"), and past habits ("I used to live…").',
      needBothRules: 'Include BOTH Rule A ("be/get used to + noun/-ing") AND Rule B (past habit "used to + base verb").',
      needVocab: 'Use two words from Vocabulary, like "adjust", "unfamiliar", "custom", "pace", "climate", "accent", "shift", or "gradual".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about adapting to a new place or schedule.`,
      praise: 'You nailed the three "used to" forms! be/get used to + noun/-ing vs. past habit used to + base verb.',
    },
  },

  'day-38': {
    vocab: [
      /\bremarkable\b/i,
      /\bvivid\b/i,
      /\bcrowds?\b/i,
      /\bapplause\b/i,
      /\bcaptivating\b/i,
      /\bintense\b/i,
      /\baromas?\b/i,
      /\bhearty\b/i,
      /\bpacked\b/i,
      /\btalents?\b/i,
    ],
    allGrammarRx:
      /\bso\s+(?!a\b|an\b)[a-z]{3,}(?:\s+that)?\b|\bsuch\s+(?:an?\s+)?[a-z]{3,}\s+[a-z]{3,}|\btoo\s+[a-z]{3,}\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,}|\b[a-z]{3,}\s+enough\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,}/gi,
    ruleARx: /\b(?:so\s+(?!a\b|an\b)[a-z]{3,}\s+that|such\s+(?:an?\s+)?[a-z]{3,}\s+[a-z]{3,})\b/i,
    ruleBRx: /\b(?:too\s+[a-z]{3,}\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,}|[a-z]{3,}\s+enough\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,})\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bso\s+(a|an)\s+([a-z]{3,})\s+([a-z]{3,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `such ${m[1]} ${m[2]} ${m[3]}`,
          why: `Use "such ${m[1]} + adjective + noun" when a noun follows (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bsuch\s+(remarkable|vivid|captivating|intense|hearty|packed|loud|fast|amazing|good)\s+that\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `so ${m[1]} that`,
          why: `With an adjective alone (no noun), use "so ${m[1]} that" (Rule A).`,
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\benough\s+(warm|bright|loud|clear|close|big|hearty|vivid|quiet)\s+to\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} enough to`,
          why: `Put "enough" AFTER the adjective: "${m[1]} enough to…" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add more emphasis clauses: "so vivid that…", "such a captivating show that…", "too packed to sit", and "clear enough to hear".',
      needBothRules: 'Include BOTH Rule A ("so + adj + that" or "such + a/an + adj + noun + that") AND Rule B ("too … to" or "… enough to").',
      needVocab: 'Use two words from Vocabulary, like "remarkable", "vivid", "crowd", "applause", "captivating", "aroma", "hearty", or "talent".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} reviewing a live performance or memorable meal.`,
      praise: 'Expressive B1+ emphasis! Clean so/such distinction and smooth too/enough + to-infinitive phrasing.',
    },
  },

  'day-39': {
    vocab: [
      /\bfluency\b/i,
      /\brhythms?\b/i,
      /\bbalance\b/i,
      /\bprecision\b/i,
      /\bpatience\b/i,
      /\bstamina\b/i,
      /\btechniques?\b/i,
      /\bconsistent\b/i,
      /\beffortless\b/i,
      /\bnoticeable\b/i,
    ],
    allGrammarRx:
      /\bthe\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer|sooner|earlier|higher)\b[^.!?]{0,45},\s*the\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer|higher)\b|\b(?:not\s+|just\s+|almost\s+)?as\s+[a-z]{3,}\s+as\b|\b(?:far|much|a\s+lot)\s+(?:easier|faster|smoother|steadier|stronger|better|more\s+[a-z]{3,})\b/gi,
    ruleARx: /\bthe\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer|sooner|earlier)\b[^.!?]{0,45},\s*the\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer)\b/i,
    ruleBRx: /\b(?:(?:not\s+|just\s+|almost\s+)?as\s+[a-z]{3,}\s+as|(?:far|much|a\s+lot)\s+(?:easier|faster|smoother|steadier|stronger|better|more\s+[a-z]{3,}))\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\bvery\s+(easier|faster|smoother|better|harder|stronger|steadier|more\s+[a-z]{3,})\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `much ${m[1]}`,
          why: `Use "much" or "far" (never "very") before a comparative like "${m[1]}" (Rule B).`,
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bas\s+(easier|faster|smoother|better|harder|stronger)\s+as\b/gi)) {
        const baseMap: Record<string, string> = { easier: 'easy', faster: 'fast', smoother: 'smooth', better: 'good', harder: 'hard', stronger: 'strong' };
        pushUnique(fixes, {
          from: m[0],
          to: `as ${baseMap[m[1]!.toLowerCase()] ?? m[1]} as`,
          why: 'Keep the BASE adjective/adverb between "as … as" (Rule B).',
          rule: 'B',
        });
      }
      for (const m of text.matchAll(/\bmore\s+(easier|faster|smoother|harder|stronger|steadier)\b/gi)) {
        pushUnique(fixes, { from: m[0], to: m[1]!, why: `Do not combine "more" with an "-er" comparative — just say "${m[1]}" (Rule A).`, rule: 'A' });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Add a double comparative ("The more you practice, the easier it gets") plus "as … as" or "much / far + comparative".',
      needBothRules: 'Include BOTH Rule A ("The + comparative…, the + comparative…") AND Rule B ("(not) as … as" or "much/far + comparative").',
      needVocab: 'Use two words from Vocabulary, like "fluency", "rhythm", "balance", "precision", "stamina", "technique", "consistent", or "effortless".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} about how practice builds skill over time.`,
      praise: 'Smooth scaling comparisons! Crisp "The more…, the easier…" clauses and accurate "as … as" / "much + comparative" modifiers.',
    },
  },

  'day-40': {
    vocab: [
      /\burgent\b/i,
      /\bcaution\b/i,
      /\bshortcuts?\b/i,
      /\bscenic\b/i,
      /\bitinerar(?:y|ies)\b/i,
      /\bflexible\b/i,
      /\boptions?\b/i,
      /\brisks?\b/i,
      /\bsensible\b/i,
      /\bwise\b/i,
    ],
    allGrammarRx:
      /\b(?:had|['’]d)\s+better\s+(?:not\s+)?(?!to\b)[a-z]{2,}\b|\b(?:would|['’]d)\s+rather\s+(?:not\s+)?(?!to\b)[a-z]{2,}\b|\bprefer(?:s|red)?\s+[a-z]{3,}ing\s+to\s+[a-z]{3,}ing\b/gi,
    ruleARx: /\b(?:had|['’]d)\s+better\s+(?:not\s+)?(?!to\b)[a-z]{2,}\b/i,
    ruleBRx: /\b(?:(?:would|['’]d)\s+rather\s+(?:not\s+)?(?!to\b)[a-z]{2,}|prefer(?:s|red)?\s+[a-z]{3,}ing\s+to\s+[a-z]{3,}ing)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(had|['’]d)\s+better\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `${m[1]} better ${m[2]}`, why: 'Never put "to" after "had better" — use the base verb directly (Rule A).', rule: 'A' });
      }
      for (const m of text.matchAll(/\bhadn['’]t\s+better\b/gi)) {
        pushUnique(fixes, { from: m[0], to: 'had better not', why: 'Put "not" AFTER "better": "had better not + base verb" (Rule A).', rule: 'A' });
      }
      for (const m of text.matchAll(/\b(would|['’]d)\s+rather\s+to\s+([a-z]{2,})\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `${m[1]} rather ${m[2]}`, why: 'Never put "to" after "would rather" — use the base verb directly (Rule B).', rule: 'B' });
      }
      for (const m of text.matchAll(/\bprefer(?:s)?\s+([a-z]{3,}ing)\s+than\s+([a-z]{3,}ing)\b/gi)) {
        pushUnique(fixes, { from: m[0], to: `prefer ${m[1]} to ${m[2]}`, why: 'With "prefer + -ing", compare with "to" (not "than") (Rule B).', rule: 'B' });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Give urgent advice with "had better / ’d better not" and express choices with "would rather … than" or "prefer -ing to -ing".',
      needBothRules: 'Include BOTH Rule A ("had better / ’d better not + base verb") AND Rule B ("would rather … than" or "prefer -ing to -ing").',
      needVocab: 'Use two words from Vocabulary, like "urgent", "caution", "shortcut", "scenic", "itinerary", "flexible", "sensible", or "wise".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} comparing travel choices and safety tips.`,
      praise: 'Natural advice & preferences! Bare verbs after had better / would rather, and "to" with prefer -ing.',
    },
  },

  'day-41': {
    vocab: [
      /\bupgrad(?:e|es|ed|ing)\b/i,
      /\bmoderniz(?:e|es|ed|ing)\b/i,
      /\bconstruct(?:s|ed|ing)?\b/i,
      /\bannounc(?:e|es|ed|ing)\b/i,
      /\bfund(?:s|ed|ing)?\b/i,
      /\bapprov(?:e|es|ed|ing)\b/i,
      /\baccessible\b/i,
      /\bsustain(?:s|ed|ing)?\b/i,
      /\bimpacts?\b/i,
      /\bfacilit(?:y|ies)\b/i,
    ],
    allGrammarRx:
      /\b(?:is|are|was|were)\s+being\s+(?:built|upgraded|modernized|constructed|repaired|tested|installed|restored|painted|redesigned|expanded|[a-z]{3,}ed)\b|\b(?:has|have)\s+(?:already\s+|just\s+)?been\s+(?:built|upgraded|modernized|constructed|announced|funded|approved|completed|tested|installed|opened|[a-z]{3,}ed)\b|\b(?:must|should|can|could|will|might)\s+be\s+(?:built|upgraded|modernized|constructed|funded|approved|protected|sustained|maintained|tested|checked|[a-z]{3,}ed)\b/gi,
    ruleARx: /\b(?:(?:is|are|was|were)\s+being|(?:has|have)\s+(?:already\s+|just\s+)?been)\s+(?:built|upgraded|modernized|constructed|announced|funded|approved|completed|tested|installed|repaired|opened|[a-z]{3,}ed)\b/i,
    ruleBRx: /\b(?:must|should|can|could|will|might)\s+be\s+(?:built|upgraded|modernized|constructed|funded|approved|protected|sustained|maintained|tested|checked|[a-z]{3,}ed)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      const badPass = new RegExp(`\\b(is\\s+being|are\\s+being|has\\s+been|have\\s+been|must\\s+be|should\\s+be|can\\s+be|will\\s+be)\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of text.matchAll(badPass)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) {
          pushUnique(fixes, {
            from: m[0],
            to: `${m[1]} ${fixed}`,
            why: `Passive voice always needs the past participle (V3): "${m[1]} ${fixed}" (Rule ${/being|been/i.test(m[1]!) ? 'A' : 'B'}).`,
            rule: /being|been/i.test(m[1]!) ? 'A' : 'B',
          });
        }
      }
      for (const m of text.matchAll(/\b(must|should|can|will)\s+(upgraded|modernized|constructed|funded|approved|built|tested)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} be ${m[2]}`,
          why: `Include "be" in modal passive: "${m[1]} be ${m[2]}" (Rule B).`,
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Mix ongoing passive ("is being upgraded"), completed news ("has been approved"), and modal passive ("should be funded").',
      needBothRules: 'Include BOTH Rule A (Continuous/Perfect passive: "is being / has been + V3") AND Rule B (Modal passive: "must / should / will be + V3").',
      needVocab: 'Use two words from Vocabulary, like "upgrade", "modernize", "construct", "announce", "fund", "approve", "accessible", or "facility".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} describing public upgrades in your city.`,
      praise: 'Crisp extended passive voice! Accurate being/been + V3 and modal + be + V3.',
    },
  },

  'day-42': {
    vocab: [
      /\bemphasis\b/i,
      /\b(?:stand|stands|stood|standing)\s+out\b/i,
      /\bmatter(?:s|ed|ing)?\b/i,
      /\binspir(?:e|es|ed|ing)\b/i,
      /\bgenuine\b/i,
      /\bcore\b/i,
      /\bclarity\b/i,
      /\bsparks?\b|\bspark(?:ed|ing)\b/i,
      /\bbonds?\b/i,
      /\bfulfilling\b/i,
    ],
    allGrammarRx:
      /\bwhat\s+(?:I|we|he|she|they|really|truly|most)\b[^.!?]{2,45}\b(?:is|was)\b|\bit(?:\s+(?:is|was)|['’]s)\s+(?:the\s+|my\s+|our\s+|a\s+)?[a-z][a-z\s'-]{1,35}\b(?:who|that)\b/gi,
    ruleARx: /\bwhat\s+(?:I|we|he|she|they|really|truly|most)\b[^.!?]{2,45}\b(?:is|was)\b/i,
    ruleBRx: /\bit(?:\s+(?:is|was)|['’]s)\s+(?:the\s+|my\s+|our\s+|a\s+)?[a-z][a-z\s'-]{1,35}\b(?:who|that)\b/i,
    detectFixes(text) {
      const fixes: WordOrderFix[] = [];
      for (const m of text.matchAll(/\b(what\s+(?:I|we)\s+(?:love|enjoy|need|remember|appreciate|miss)(?:\s+most)?)\s+it\s+(is|was)\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `${m[1]} ${m[2]}`,
          why: 'Do not add an extra "it" after a What-clause — go straight to "is / was" (Rule A).',
          rule: 'A',
        });
      }
      for (const m of text.matchAll(/\bit\s+(is|was)\s+(the\s+[a-z]+|my\s+[a-z]+|our\s+[a-z]+)\s+what\b/gi)) {
        pushUnique(fixes, {
          from: m[0],
          to: `It ${m[1]} ${m[2]} that`,
          why: 'In an It-cleft, link with "that" (or "who" for people), not "what" (Rule B).',
          rule: 'B',
        });
      }
      return fixes;
    },
    tips: {
      needMoreForms: 'Spotlight your ideas with What-clefts ("What really matters is…") and It-clefts ("It was a genuine bond that…").',
      needBothRules: 'Include BOTH Rule A (a What-cleft: "What … is/was …") AND Rule B (an It-cleft: "It is/was … who/that …").',
      needVocab: 'Use two words from Vocabulary, like "emphasis", "stand out", "matter", "inspire", "genuine", "clarity", "bond", or "fulfilling".',
      needSentences: (n) => `Add ${n} more sentence${n > 1 ? 's' : ''} highlighting what truly stands out to you.`,
      praise: 'Week 6 & B2-bridge mastery complete! Crisp What-clefts and It-clefts put natural emphasis right where you want it.',
    },
  },
};

export function isW46LessonId(id: LessonId): id is W46LessonId {
  return id in W46_SPECS;
}

export function checkW46LessonWriting(lessonId: W46LessonId, text: string): WritingCheck {
  const spec = W46_SPECS[lessonId];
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
