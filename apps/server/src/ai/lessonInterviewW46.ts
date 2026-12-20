/**
 * Section 5 Goal-Driven Spoken AI Coach Interview specs, deterministic evaluators,
 * real-mistake detectors, and personalized offline follow-ups for Weeks 4–6 (Days 22–42).
 */
import type {
  EvaluationResult,
  LessonId,
  LessonInterviewCorrection,
  LessonInterviewResponse,
} from '@fluentforge/curriculum';
import type { EvaluatedProgress, LessonInterviewConfig } from './lessonInterview';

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

interface W46VocabRule {
  readonly label: string;
  readonly rx: RegExp;
}

interface W46InterviewSpec {
  readonly config: LessonInterviewConfig;
  readonly vocabRules: readonly W46VocabRule[];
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

const SPECS: Record<W46LessonId, W46InterviewSpec> = {
  'day-22': {
    config: {
      lessonId: 'day-22',
      day: 22,
      topicTitle: 'A Surprising Arrival — What Had Happened Before?',
      goalDescription:
        'Have a focused 3–5 turn story chat about arriving somewhere after something had already happened, using at least 3 Past Perfect / timeline forms — including BOTH Rule A ("had + V3" earlier past) AND Rule B ("by the time / before / when + Past Simple") — plus 2 Day 22 vocabulary words.',
      grammarLabel: 'Past Perfect (had + V3) & Past Simple timeline markers',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (earlier past: "had / hadn’t + V3") AND Rule B (later past event with Past Simple).',
      vocabTarget: 2,
      vocabHints: ['realize', 'luggage', 'suitcase', 'panic', 'vanish', 'boarding', 'hurry', 'previous', 'check in', 'relief'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Great storytelling today! See you in Day 23!',
    },
    vocabRules: [
      { label: 'realize', rx: /\brealiz(?:e|es|ed|ing)\b/i },
      { label: 'luggage', rx: /\bluggage\b/i },
      { label: 'suitcase', rx: /\bsuitcases?\b/i },
      { label: 'panic', rx: /\bpanic(?:s|ked|king)?\b/i },
      { label: 'vanish', rx: /\bvanish(?:es|ed|ing)?\b/i },
      { label: 'boarding', rx: /\bboarding\b/i },
      { label: 'hurry', rx: /\bhurr(?:y|ies|ied|ying)\b/i },
      { label: 'previous', rx: /\bprevious\b/i },
      { label: 'check in', rx: /\bcheck(?:s|ed|ing)?\s+in\b/i },
      { label: 'relief', rx: /\brelief\b/i },
    ],
    allGrammarRx:
      /\b(?:hadn['’]t|had\s+not|had|['’]d)\s+(?:already\s+|just\s+|never\s+)?(?:left|gone|arrived|checked|packed|booked|missed|vanished|realized|taken|seen|eaten|written|given|found|locked|closed|boarded|finished|started|forgotten|moved|called|[a-z]{3,}ed)\b|\b(?:by\s+the\s+time|before|after)\s+(?:I|we|he|she|they|the\s+[a-z]+)\s+[a-z]{2,}(?:ed|arrived|got|reached|realized|checked|saw|found|left)\b/gi,
    ruleARx: /\b(?:hadn['’]t|had\s+not|had|['’]d)\s+(?:already\s+|just\s+|never\s+)?(?:left|gone|arrived|checked|packed|booked|missed|vanished|realized|taken|seen|eaten|written|given|found|locked|closed|boarded|finished|started|forgotten|moved|called|[a-z]{3,}ed)\b/i,
    ruleBRx: /\b(?:by\s+the\s+time|before|when|after)\b[^.!?]{2,50}\b(?:arrived|realized|reached|checked|found|saw|got|hurried|panicked|discovered|called|opened)\b/i,
    summaryUnit: 'Past Perfect timeline form',
    completionSuggestion: '"By the time we hurried to the boarding gate, the previous train had already left—what a relief when we found our luggage!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "had already + V3" and "by the time / when" — what had happened before you arrived?',
    shortReplySuggestion: 'Try: "By the time I reached the station, the train had already departed, so I panicked for a moment."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Now connect the earlier and later moments cleanly—maybe on a trip related to ${interest}: what had already happened by the time you arrived?`
          : 'Now pair both tenses in one clear sentence: what had already happened by the time you reached the gate or checked in?',
        tip: 'Try: "By the time we hurried to the desk, someone had already found my suitcase."',
      }),
      needVocab: () => ({
        q: 'Did you panic at first when you realized what had vanished, or did you feel instant relief once someone helped?',
        tip: 'Try: "I panicked when I realized my luggage had vanished, then felt huge relief when the clerk found it."',
      }),
      wrapUpNext: () => ({
        q: 'Looking back, what small check-in habit do you always do now so you never have to hurry like that again?',
        tip: 'Try: "Now I double-check my carry-on before boarding so I never panic again."',
      }),
    },
    detectMistakes(reply, push) {
      const hadBadV3 = new RegExp(`\\b(hadn['’]t|had\\s+not|had)\\s+(already\\s+|just\\s+|never\\s+)?(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of reply.matchAll(hadBadV3)) {
        const fixed = BAD_V3[m[3]!.toLowerCase()];
        if (fixed) push(m[0], `${m[1]} ${m[2] ?? ''}${fixed}`.replace(/\s+/g, ' ').trim(), `After "had", use the past participle (V3) "${fixed}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\bhad\s+didn['’]t\b|\bdidn['’]t\s+had\b/gi)) {
        push(m[0], "hadn't", 'Form negative Past Perfect directly as "hadn’t + V3" (Rule A).');
      }
    },
  },

  'day-23': {
    config: {
      lessonId: 'day-23',
      day: 23,
      topicTitle: 'Passing Along an Important Message',
      goalDescription:
        'Have a 3–5 turn chat reporting what someone told or asked you, using at least 3 Reported Speech forms — including BOTH Rule A (reported statements with backshift) AND Rule B (reported questions or requests: asked if/where, told me to) — plus 2 Day 23 vocabulary words.',
      grammarLabel: 'Reported Speech (statements, questions & requests)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (a reported statement with "said / told me") AND Rule B (a reported question or request with "asked if/where" or "told me to").',
      vocabTarget: 2,
      vocabHints: ['mention', 'promise', 'warn', 'reply', 'whisper', 'announcement', 'rumor', 'message', 'clarify', 'repeat'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Clear reporting today! See you in Day 24!',
    },
    vocabRules: [
      { label: 'mention', rx: /\bmention(?:s|ed|ing)?\b/i },
      { label: 'promise', rx: /\bpromis(?:e|es|ed|ing)\b/i },
      { label: 'warn', rx: /\bwarn(?:s|ed|ing)?\b/i },
      { label: 'reply', rx: /\brepl(?:y|ies|ied|ying)\b/i },
      { label: 'whisper', rx: /\bwhisper(?:s|ed|ing)?\b/i },
      { label: 'announcement', rx: /\bannouncements?\b/i },
      { label: 'rumor', rx: /\brumors?\b/i },
      { label: 'message', rx: /\bmessages?\b/i },
      { label: 'clarify', rx: /\bclarif(?:y|ies|ied|ying)\b/i },
      { label: 'repeat', rx: /\brepeat(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx:
      /\b(?:said|mentioned|replied|promised|warned|whispered|clarified)\s+(?:that\s+)?(?:I|he|she|we|they|it|the\s+[a-z]+)\s+(?:was|were|had|would|could|worked|lived|needed|wanted|[a-z]{3,}ed)\b|\btold\s+(?:me|us|him|her|them|[A-Z][a-z]+)\s+(?:that\s+)?(?:I|he|she|we|they|it|to\s+[a-z]+|not\s+to\s+[a-z]+)\b|\basked\s+(?:me|us|him|her|them|[A-Z][a-z]+\s+)?(?:if|whether|where|when|what|why|how|to\s+[a-z]+|not\s+to\s+[a-z]+)\b/gi,
    ruleARx: /\b(?:said|mentioned|replied|promised|warned|clarified)\s+(?:that\s+)?|\btold\s+(?:me|us|him|her|them)\s+(?:that\s+)?(?:I|he|she|we|they|it)\b/i,
    ruleBRx: /\b(?:asked\s+(?:me|us|him|her|them\s+)?(?:if|whether|where|when|what|why|how|to|not\s+to)|(?:told|warned|reminded)\s+(?:me|us|him|her|them)\s+(?:not\s+)?to)\b/i,
    summaryUnit: 'reported speech structure',
    completionSuggestion: '"She told me the event was starting early, warned us not to trust rumors, and asked if I could clarify the message."',
    shortReplyPrompt: 'Good start! Report what someone told you in a full sentence using "said (that)…" or "told me (that)…".',
    shortReplySuggestion: 'Try: "My friend told me that the show was starting at seven and asked me to arrive early."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Did anyone ask you a question or give you an instruction about ${interest}? Report it with "asked if / where…" or "told me to…"!`
          : 'Now report a question or polite request someone gave you—use "asked me if / where…" or "told me to…".',
        tip: 'Try: "The host asked me if I had heard the announcement and told me to wait by the door."',
      }),
      needVocab: () => ({
        q: 'When a rumor spreads in a group, do you prefer to clarify the message yourself or wait for an official announcement?',
        tip: 'Try: "I always clarify the message right away and repeat the official announcement clearly."',
      }),
      wrapUpNext: () => ({
        q: 'What did someone recently promise you that made your week brighter?',
        tip: 'Try: "My neighbor promised that she would bring homemade soup after my long shift."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bsaid\s+(me|us|him|her|them)\b/gi)) {
        push(m[0], `told ${m[1]}`, `Use "told ${m[1]}" directly with a person, or "said to ${m[1]}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\btold\s+that\b/gi)) {
        push(m[0], 'said that', '"Told" needs a person right after it ("told me that…"); otherwise use "said that…" (Rule A).');
      }
      for (const m of reply.matchAll(/\b(asked(?:\s+(?:me|us|him|her|them))?)\s+(where|when|what|why)\s+(was|were|is|are|did)\s+(the\s+[a-z]+|I|we|he|she|they|it)\b/gi)) {
        const cleanVerb = m[3]!.toLowerCase() === 'did' ? '' : ` ${m[3]}`;
        push(m[0], `${m[1]} ${m[2]} ${m[4]}${cleanVerb}`.trim(), 'Keep statement word order (subject before verb) inside reported questions (Rule B).');
      }
    },
  },

  'day-24': {
    config: {
      lessonId: 'day-24',
      day: 24,
      topicTitle: 'Ongoing Projects & Visible Progress',
      goalDescription:
        'Have a 3–5 turn chat about a project you have been working on, using at least 3 forms — including BOTH Rule A (Present Perfect Continuous: "have/has been + -ing") AND Rule B (Present Perfect Simple: finished results/counts) — plus 2 Day 24 vocabulary words.',
      grammarLabel: 'Present Perfect Continuous & Present Perfect Simple',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("have/has been + -ing" for ongoing effort) AND Rule B ("have/has + V3" for a completed count or result).',
      vocabTarget: 2,
      vocabHints: ['progress', 'effort', 'messy', 'accomplish', 'dedicate', 'steady', 'sketch', 'visible', 'nonstop', 'achievement'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Awesome progress today! See you in Day 25!',
    },
    vocabRules: [
      { label: 'progress', rx: /\bprogress\b/i },
      { label: 'effort', rx: /\befforts?\b/i },
      { label: 'messy', rx: /\bmessy\b/i },
      { label: 'accomplish', rx: /\baccomplish(?:es|ed|ing)?\b/i },
      { label: 'dedicate', rx: /\bdedicat(?:e|es|ed|ing)\b/i },
      { label: 'steady', rx: /\bsteady\b/i },
      { label: 'sketch', rx: /\bsketch(?:es|ed|ing)?\b/i },
      { label: 'visible', rx: /\bvisible\b/i },
      { label: 'nonstop', rx: /\bnonstop\b/i },
      { label: 'achievement', rx: /\bachievements?\b/i },
    ],
    allGrammarRx:
      /\b(?:have|has|['’]ve|['’]s|haven['’]t|hasn['’]t)\s+been\s+(?!knowing|believing|owning|understanding|loving|wanting|preferring)[a-z]{3,}ing\b|\b(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:finished|completed|accomplished|painted|bound|sketched|written|read|built|made|saved|learned|done|sent|fixed)\b/gi,
    ruleARx: /\b(?:have|has|['’]ve|['’]s|haven['’]t|hasn['’]t)\s+been\s+(?!knowing|believing|owning|understanding|loving|wanting|preferring)[a-z]{3,}ing\b/i,
    ruleBRx: /\b(?:have|has|['’]ve|['’]s)\s+(?:already\s+)?(?:finished|completed|accomplished|painted|bound|sketched|written|read|built|made|saved|learned|done|sent|fixed|known|owned)\b/i,
    summaryUnit: 'Present Perfect Continuous / Simple form',
    completionSuggestion: '"I’ve been practicing steadily all month, and I’ve already finished three full chapters—seeing visible progress feels great!"',
    shortReplyPrompt: 'Good start! Tell me in a full sentence what you’ve been working on ("I’ve been …ing") and how much you’ve finished.',
    shortReplySuggestion: 'Try: "I’ve been practicing English every morning for three weeks, and I’ve finished twenty-four lessons."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice effort! Specifically around ${interest}, how many pieces, sessions, or chapters have you already finished so far?`
          : 'Nice effort! Now share a concrete result with Present Perfect Simple—how many parts or milestones have you accomplished so far?',
        tip: 'Try: "I’ve been dedicating an hour each evening, and I’ve already finished four big sections."',
      }),
      needVocab: () => ({
        q: 'Does your desk get messy when you’re working nonstop, or do you prefer steady daily effort so progress stays visible?',
        tip: 'Try: "My desk gets a bit messy, yet steady daily effort creates visible progress and real achievement."',
      }),
      wrapUpNext: () => ({
        q: 'What is the next small achievement you hope to finish by the end of this week?',
        tip: 'Try: "I’ve been sketching out my notes all week, and I’ve almost completed the whole plan."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(have|has|['’]ve|['’]s)\s+been\s+(knowing|believing|owning|understanding|loving|wanting|preferring)\b/gi)) {
        const map: Record<string, string> = { knowing: 'known', believing: 'believed', owning: 'owned', understanding: 'understood', loving: 'loved', wanting: 'wanted', preferring: 'preferred' };
        push(m[0], `${m[1]} ${map[m[2]!.toLowerCase()] ?? m[2]}`, `State verbs like "${m[2]}" stay in Present Perfect Simple, not Continuous (Rule B).`);
      }
      for (const m of reply.matchAll(/\b(I|we|they|you)\s+been\s+([a-z]{3,}ing)\b/gi)) {
        push(m[0], `${m[1]} have been ${m[2]}`, 'Include "have" before "been + -ing" in Present Perfect Continuous (Rule A).');
      }
    },
  },

  'day-25': {
    config: {
      lessonId: 'day-25',
      day: 25,
      topicTitle: 'Everyday Errands & Problem-Solving Phrasal Verbs',
      goalDescription:
        'Have a 3–5 turn chat about daily errands and solving small problems, using at least 3 phrasal verbs — including BOTH Rule A (separable pronoun split: "pick it up / figure it out / put it off") AND Rule B (inseparable/3-word: "run into / come up with / run out of / look after") — plus 2 Day 25 vocabulary items.',
      grammarLabel: 'Separable & Inseparable Phrasal Verbs',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (a separable phrasal verb with a pronoun in the middle, e.g. "pick it up / figure it out") AND Rule B (an inseparable/3-word verb like "run into" or "come up with").',
      vocabTarget: 2,
      vocabHints: ['figure out', 'put off', 'pick up', 'turn down', 'run out of', 'come up with', 'look after', 'run into', 'carry on', 'give up'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You figured it all out cleanly! See you in Day 26!',
    },
    vocabRules: [
      { label: 'figure out', rx: /\bfigur(?:e|es|ed|ing)\s+(?:[a-z]+\s+)?out\b/i },
      { label: 'put off', rx: /\bput(?:s|ting)?\s+(?:[a-z]+\s+)?off\b/i },
      { label: 'pick up', rx: /\bpick(?:s|ed|ing)?\s+(?:[a-z]+\s+)?up\b/i },
      { label: 'turn down', rx: /\bturn(?:s|ed|ing)?\s+(?:[a-z]+\s+)?down\b/i },
      { label: 'run out of', rx: /\b(?:run|runs|ran|running)\s+out\s+of\b/i },
      { label: 'come up with', rx: /\b(?:come|comes|came|coming)\s+up\s+with\b/i },
      { label: 'look after', rx: /\blook(?:s|ed|ing)?\s+after\b/i },
      { label: 'run into', rx: /\b(?:run|runs|ran|running)\s+into\b/i },
      { label: 'carry on', rx: /\bcarr(?:y|ies|ied|ying)\s+on\b/i },
      { label: 'give up', rx: /\b(?:give|gives|gave|giving)\s+(?:[a-z]+\s+)?up\b/i },
    ],
    allGrammarRx:
      /\b(?:pick(?:s|ed|ing)?|put(?:s|ting)?|figur(?:e|es|ed|ing)|turn(?:s|ed|ing)?|giv(?:e|es|ing)|gave)\s+(?:it|them|him|her|me|us|the\s+[a-z]+|[a-z]+)\s+(?:up|off|out|down)\b|\b(?:pick(?:s|ed|ing)?\s+up|put(?:s|ting)?\s+off|figur(?:e|es|ed|ing)\s+out|turn(?:s|ed|ing)?\s+down|giv(?:e|es|ing)\s+up|gave\s+up)\s+(?!it\b|them\b|him\b|her\b)(?:the\s+|a\s+|my\s+|our\s+|this\s+|that\s+)?[a-z]{3,}\b|\b(?:run|runs|ran|running)\s+(?:into|out\s+of)\b|\b(?:come|comes|came|coming)\s+up\s+with\b|\blook(?:s|ed|ing)?\s+after\b|\bcarr(?:y|ies|ied|ying)\s+on\b/gi,
    ruleARx: /\b(?:pick(?:s|ed|ing)?|put(?:s|ting)?|figur(?:e|es|ed|ing)|turn(?:s|ed|ing)?|giv(?:e|es|ing)|gave)\s+(?:it|them|him|her)\s+(?:up|off|out|down)\b/i,
    ruleBRx: /\b(?:(?:run|runs|ran|running)\s+(?:into|out\s+of)|(?:come|comes|came|coming)\s+up\s+with|look(?:s|ed|ing)?\s+after|carr(?:y|ies|ied|ying)\s+on)\b/i,
    summaryUnit: 'phrasal verb',
    completionSuggestion: '"When I run out of time for a tricky task, I don’t put it off—I come up with a plan and figure it out!"',
    shortReplyPrompt: 'Good start! Try a full sentence using a phrasal verb with a pronoun like "put it off", "pick it up", or "run into".',
    shortReplySuggestion: 'Try: "I used to put boring errands off, but now I pick them up right after work."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Think about a weekend plan around ${interest}—if you run out of supplies or run into an old friend, how do you come up with a plan and figure it out?`
          : 'Now try splitting a separable verb with "it" or "them" (like "figure it out" or "pick it up") alongside an inseparable verb like "run into" or "come up with"!',
        tip: 'Try: "If I run out of coffee, I pick it up on my way home and carry on with my morning."',
      }),
      needVocab: () => ({
        q: 'Who do you ask to look after your plants or home when you travel, and do you ever turn down extra errands when you’re busy?',
        tip: 'Try: "My neighbor looks after my plants, and I politely turn down extra errands on busy weeks."',
      }),
      wrapUpNext: () => ({
        q: 'When a tough skill makes you want to give up, what helps you carry on and figure it out?',
        tip: 'Try: "I take a short break instead of giving it up, then come up with a fresh angle and carry on."',
      }),
    },
    detectMistakes(reply, push) {
      const badSplit =
        /\b(pick(?:s|ed|ing)?)\s+(up)\s+(it|them|him|her)\b|\b(put(?:s|ting)?)\s+(off)\s+(it|them)\b|\b(figur(?:e|es|ed|ing))\s+(out)\s+(it|them)\b|\b(turn(?:s|ed|ing)?)\s+(down|off)\s+(it|them)\b|\b(giv(?:e|es|ing)|gave)\s+(up)\s+(it|them)\b/gi;
      for (const m of reply.matchAll(badSplit)) {
        const v = m[1] ?? m[4] ?? m[7] ?? m[10] ?? m[13]!;
        const p = m[2] ?? m[5] ?? m[8] ?? m[11] ?? m[14]!;
        const pron = m[3] ?? m[6] ?? m[9] ?? m[12] ?? m[15]!;
        push(m[0], `${v} ${pron} ${p}`, `Put the pronoun "${pron}" in the middle of a separable phrasal verb: "${v} ${pron} ${p}" (Rule A).`);
      }
    },
  },

  'day-26': {
    config: {
      lessonId: 'day-26',
      day: 26,
      topicTitle: 'Movies, Trips & Vivid Reactions',
      goalDescription:
        'Have a 3–5 turn chat reviewing a movie, show, or trip, using at least 3 Day 26 forms — including BOTH Rule A (-ed feelings vs. -ing causes) AND Rule B (gradable/extreme modifiers: pretty/quite/a bit vs. absolutely/completely) — plus 2 Day 26 vocabulary words.',
      grammarLabel: '-ed/-ing adjectives & modifiers',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (an -ed feeling + an -ing cause) AND Rule B (a modifier like "pretty confusing" or "absolutely amazed / freezing").',
      vocabTarget: 2,
      vocabHints: ['fascinating', 'amazed', 'confusing', 'frustrated', 'thrilling', 'inspiring', 'boring', 'surprised', 'freezing', 'delighted'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Absolutely fantastic descriptions today! See you in Day 27!',
    },
    vocabRules: [
      { label: 'fascinating', rx: /\bfascinating\b/i },
      { label: 'amazed', rx: /\bamazed\b/i },
      { label: 'confusing', rx: /\bconfusing\b/i },
      { label: 'frustrated', rx: /\bfrustrated\b/i },
      { label: 'thrilling', rx: /\bthrilling\b/i },
      { label: 'inspiring', rx: /\binspiring\b/i },
      { label: 'boring', rx: /\bboring\b/i },
      { label: 'surprised', rx: /\bsurprised\b/i },
      { label: 'freezing', rx: /\bfreezing\b/i },
      { label: 'delighted', rx: /\bdelighted\b/i },
    ],
    allGrammarRx:
      /\b(?:absolutely|completely|totally)\s+(?:amazed|fascinating|thrilling|freezing|delighted|amazing)\b|\b(?:pretty|quite|really|very|a\s+bit)\s+(?:confusing|frustrated|inspiring|boring|surprised|tired|cold|interesting)\b|\b(?:fascinating|amazed|confusing|frustrated|thrilling|inspiring|boring|surprised|freezing|delighted|bored|confused|thrilled|inspired|frustrating)\b/gi,
    ruleARx: /\b(?:amazed|frustrated|surprised|delighted|bored|confused|thrilled|inspired)\b[\s\S]*\b(?:fascinating|confusing|thrilling|inspiring|boring|surprising|amazing|frustrating)\b|\b(?:fascinating|confusing|thrilling|inspiring|boring|surprising|amazing|frustrating)\b[\s\S]*\b(?:amazed|frustrated|surprised|delighted|bored|confused|thrilled|inspired)\b/i,
    ruleBRx: /\b(?:absolutely|completely|totally)\s+(?:amazed|fascinating|thrilling|freezing|delighted|amazing)|\b(?:pretty|quite|a\s+bit)\s+(?:confusing|frustrated|inspiring|boring|surprised|cold|interesting)\b/i,
    summaryUnit: '-ed/-ing adjective or modifier',
    completionSuggestion: '"The documentary was absolutely fascinating, and even though the opening felt a bit confusing, I left completely delighted!"',
    shortReplyPrompt: 'Good start! Share how you felt (-ed) and what made it feel that way (-ing), plus a modifier like "pretty" or "absolutely".',
    shortReplySuggestion: 'Try: "The ending was thrilling, so I was absolutely amazed and delighted by the whole movie."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Think of an unforgettable moment in ${interest}—pair an "-ed" feeling with an "-ing" cause, and add a modifier like "pretty" or "absolutely"!`
          : 'Try pairing BOTH an "-ed" feeling and an "-ing" cause with an extreme modifier like "absolutely amazed" or "pretty confusing"!',
        tip: 'Try: "The plot was pretty confusing at first, yet the finale was so thrilling that I felt absolutely amazed."',
      }),
      needVocab: () => ({
        q: 'Have you ever felt frustrated by a boring movie, or completely delighted on a freezing outdoor adventure?',
        tip: 'Try: "Even though the wind was absolutely freezing, the mountain view was inspiring and I felt delighted."',
      }),
      wrapUpNext: () => ({
        q: 'What is one inspiring film or trip you’d recommend to a friend who wants something thrilling?',
        tip: 'Try: "I’d recommend that nature documentary—it’s absolutely fascinating and never boring."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(very|a\s+bit)\s+(freezing|amazed|fascinating|thrilling|delighted)\b/gi)) {
        push(m[0], `absolutely ${m[2]}`, `"${m[2]}" is an extreme adjective — pair it with "absolutely" or "completely", not "${m[1]}" (Rule B).`);
      }
      for (const m of reply.matchAll(/\b(I|we|he|she|they)\s+(?:am|is|are|was|were|felt|feel)\s+(?:really\s+|very\s+|pretty\s+|so\s+)?(boring|confusing|frustrating|tiring|surprising)\b(?!\s+(?:people|everyone|him|her|us|the))/gi)) {
        const edMap: Record<string, string> = { boring: 'bored', confusing: 'confused', frustrating: 'frustrated', tiring: 'tired', surprising: 'surprised' };
        const fixed = edMap[m[2]!.toLowerCase()];
        if (fixed) push(m[0], m[0].replace(new RegExp(`${m[2]}$`, 'i'), fixed), `Use "-ed" ("${fixed}") for how a person feels (Rule A).`);
      }
    },
  },

  'day-27': {
    config: {
      lessonId: 'day-27',
      day: 27,
      topicTitle: 'Overcoming a Challenge & Earning a Milestone',
      goalDescription:
        'Have a 3–5 turn chat about learning a skill or earning permission, using at least 3 Day 27 forms — including BOTH Rule A ("managed to / was able to" for a specific past success) AND Rule B ("will be able to / have been able to / be allowed to") — plus 2 Day 27 vocabulary words.',
      grammarLabel: 'Ability & Permission forms across time',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("managed to / was able to" for a specific past success) AND Rule B ("will be able to / have been able to / be allowed to").',
      vocabTarget: 2,
      vocabHints: ['succeed', 'attempt', 'permit', 'struggle', 'overcome', 'confident', 'license', 'milestone', 'challenge', 'gradually'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You managed to nail every form today! See you in Day 28!',
    },
    vocabRules: [
      { label: 'succeed', rx: /\bsucceed(?:s|ed|ing)?\b/i },
      { label: 'attempt', rx: /\battempts?\b|\battempt(?:ed|ing)\b/i },
      { label: 'permit', rx: /\bpermits?\b|\bpermit(?:ted|ting)\b/i },
      { label: 'struggle', rx: /\bstruggl(?:e|es|ed|ing)\b/i },
      { label: 'overcome', rx: /\boverc(?:ome|omes|ame|oming)\b/i },
      { label: 'confident', rx: /\bconfident\b/i },
      { label: 'license', rx: /\blicenses?\b/i },
      { label: 'milestone', rx: /\bmilestones?\b/i },
      { label: 'challenge', rx: /\bchallenges?\b/i },
      { label: 'gradually', rx: /\bgradually\b/i },
    ],
    allGrammarRx:
      /\b(?:managed\s+to\s+[a-z]{2,}|(?:was|were|wasn['’]t|weren['’]t)\s+able\s+to\s+[a-z]{2,}|(?:will|won['’]t|['’]ll)\s+be\s+able\s+to\s+[a-z]{2,}|(?:have|has|haven['’]t|hasn['’]t|['’]ve)\s+been\s+able\s+to\s+[a-z]{2,}|(?:am|is|are|was|were|will\s+be)\s+(?:not\s+)?allowed\s+to\s+[a-z]{2,}|could(?:n['’]t)?\s+(?!to\b)[a-z]{2,})\b/gi,
    ruleARx: /\b(?:managed\s+to\s+[a-z]{2,}|(?:was|were)\s+able\s+to\s+[a-z]{2,})\b/i,
    ruleBRx: /\b(?:(?:will|won['’]t|['’]ll)\s+be\s+able\s+to|(?:have|has|['’]ve)\s+been\s+able\s+to|(?:am|is|are|was|were|will\s+be)\s+(?:not\s+)?allowed\s+to)\b/i,
    summaryUnit: 'ability/permission expression',
    completionSuggestion: '"At first I couldn’t stay calm during my first attempt, but I finally managed to succeed—soon I’ll be able to reach the next milestone!"',
    shortReplyPrompt: 'Good start! Share a full sentence using "managed to / was able to" or "will be able to" about a skill you learned.',
    shortReplySuggestion: 'Try: "After several attempts, I finally managed to overcome the challenge and felt confident."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Awesome persistence! Looking ahead with ${interest}, what will you be able to do next—or what are beginners allowed to try first?`
          : 'Great! Now look ahead using "will be able to", "have been able to", or "be allowed to"—what new milestone opens up next?',
        tip: 'Try: "Once I earn my license, I’ll be allowed to go solo and will be able to travel farther."',
      }),
      needVocab: () => ({
        q: 'Did you struggle on your first attempt before gradually becoming confident enough to overcome that challenge?',
        tip: 'Try: "I struggled on my first attempt, but I gradually overcame the challenge and succeeded."',
      }),
      wrapUpNext: () => ({
        q: 'What advice would you give someone facing the same milestone for the very first time?',
        tip: 'Try: "Keep practicing gradually—you’ll be able to succeed even if the first attempt feels hard."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(can|could|couldn['’]t)\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `${m[1]} ${m[2]}`, `Never put "to" after "${m[1]}" — use the base verb directly (Rule A).`);
      }
      for (const m of reply.matchAll(/\bwill\s+can\b/gi)) {
        push(m[0], 'will be able to', '"Can" has no future form — use "will be able to" (Rule B).');
      }
      for (const m of reply.matchAll(/\b(have|has)\s+could\b/gi)) {
        push(m[0], `${m[1]} been able to`, 'Use "have/has been able to" in Present Perfect, never "have could" (Rule B).');
      }
    },
  },

  'day-28': {
    config: {
      lessonId: 'day-28',
      day: 28,
      topicTitle: 'Your Turning-Point Story (Week 4 Capstone)',
      goalDescription:
        'Have a rich 3–5 turn capstone story chat combining Week 4 skills — at least 3 forms across BOTH Rule A (layered past tenses: had + V3 / was -ing / managed to) AND Rule B (reported speech, phrasal verbs, or -ed/-ing reactions) — plus 2 Day 28 vocabulary words.',
      grammarLabel: 'Upper-B1 layered narrative forms',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Combine BOTH Rule A (layered past tenses / managed to) AND Rule B (reported speech, separable phrasal verbs, or -ed/-ing reactions).',
      vocabTarget: 2,
      vocabHints: ['episode', 'highlight', 'memorable', 'reflect', 'summary', 'turning point', 'appreciate', 'perspective', 'combine', 'journey'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Brilliant work finishing Week 4! See you in the Week 4 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'episode', rx: /\bepisodes?\b/i },
      { label: 'highlight', rx: /\bhighlights?\b/i },
      { label: 'memorable', rx: /\bmemorable\b/i },
      { label: 'reflect', rx: /\breflect(?:s|ed|ing)?\b/i },
      { label: 'summary', rx: /\bsummar(?:y|ies)\b/i },
      { label: 'turning point', rx: /\bturning\s+points?\b/i },
      { label: 'appreciate', rx: /\bappreciat(?:e|es|ed|ing)\b/i },
      { label: 'perspective', rx: /\bperspectives?\b/i },
      { label: 'combine', rx: /\bcombin(?:e|es|ed|ing)\b/i },
      { label: 'journey', rx: /\bjourneys?\b/i },
    ],
    allGrammarRx:
      /\b(?:had\s+(?:already\s+)?[a-z]{3,}(?:ed|en|ne|ft)|(?:was|were)\s+[a-z]{3,}ing|managed\s+to\s+[a-z]{2,}|(?:said|told\s+(?:me|us|him|her|them))\s+(?:that\s+)?|(?:asked\s+(?:me|us|if|where))|(?:figure|pick|put|turn)(?:ed|ing)?\s+(?:it|them)\s+(?:out|up|off|down)|(?:absolutely|completely)\s+(?:amazed|thrilling|delighted|fascinating))\b/gi,
    ruleARx: /\b(?:had\s+(?:already\s+)?[a-z]{3,}(?:ed|en|ne|ft)|(?:was|were)\s+[a-z]{3,}ing|managed\s+to\s+[a-z]{2,})\b/i,
    ruleBRx: /\b(?:said\s+(?:that\s+)?|told\s+(?:me|us|him|her|them)|asked\s+(?:me|us|if|where)|(?:pick|put|figure|turn)(?:ed)?\s+(?:it|them)\s+(?:up|off|out|down)|amazed|thrilled|inspiring|memorable)\b/i,
    summaryUnit: 'Upper-B1 narrative structure',
    completionSuggestion: '"I had planned a quiet trip, and while we were setting up, a friend told me not to give it up—we managed to make a memorable highlight!"',
    shortReplyPrompt: 'Good start! Combine a past layer ("had + V3" or "was …ing") with what someone told you or how you felt!',
    shortReplySuggestion: 'Try: "I had prepared for weeks, and when my mentor told me to trust the process, I managed to figure it out."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Great setup! Now add what someone told you or how you reacted during that ${interest} turning point—use reported speech or a phrasal verb like "figure it out"!`
          : 'Great setup! Now add another voice or reaction: what did someone tell you, or how did you figure it out?',
        tip: 'Try: "My friend told me the night was still young, so we figured it out and felt totally delighted."',
      }),
      needVocab: () => ({
        q: 'When you reflect on that memorable journey now, what highlight or new perspective do you appreciate most?',
        tip: 'Try: "Looking back on that journey, I really appreciate the perspective that turning point gave me."',
      }),
      wrapUpNext: () => ({
        q: 'If your story were a short podcast episode, what one-sentence summary would you give it?',
        tip: 'Try: "This episode combines hard preparation with an unexpected turning point that became my favorite highlight."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bsaid\s+(me|us|him|her|them)\b/gi)) {
        push(m[0], `told ${m[1]}`, `Use "told ${m[1]}" directly with a person (Rule B).`);
      }
      for (const m of reply.matchAll(/\b(figure|pick|put)(?:ed)?\s+(out|up|off)\s+(it|them)\b/gi)) {
        push(m[0], `${m[0].split(/\s+/)[0]} ${m[3]} ${m[2]}`, `Split separable phrasal verbs around pronouns like "${m[3]}" (Rule B).`);
      }
    },
  },

  'day-29': {
    config: {
      lessonId: 'day-29',
      day: 29,
      topicTitle: 'Solving a Past Mystery & Hindsight',
      goalDescription:
        'Have a 3–5 turn chat guessing what happened to a missing item and sharing hindsight, using at least 3 past modals — including BOTH Rule A (past deduction: "must / might / can’t have + V3") AND Rule B (regret: "should / shouldn’t have + V3") — plus 2 Day 29 vocabulary words.',
      grammarLabel: 'Past Deduction & Regret Modals',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (past deduction: "must/might/can’t have + V3") AND Rule B (hindsight: "should/shouldn’t have + V3").',
      vocabTarget: 2,
      vocabHints: ['regret', 'hindsight', 'assume', 'misplace', 'double-check', 'obvious', 'fault', 'careless', 'prevent', 'admit'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Brilliant detective work today! See you in Day 30!',
    },
    vocabRules: [
      { label: 'regret', rx: /\bregrets?\b|\bregret(?:ted|ting)\b/i },
      { label: 'hindsight', rx: /\bhindsight\b/i },
      { label: 'assume', rx: /\bassum(?:e|es|ed|ing)\b/i },
      { label: 'misplace', rx: /\bmisplac(?:e|es|ed|ing)\b/i },
      { label: 'double-check', rx: /\bdouble-check(?:s|ed|ing)?\b/i },
      { label: 'obvious', rx: /\bobvious\b/i },
      { label: 'fault', rx: /\bfaults?\b/i },
      { label: 'careless', rx: /\bcareless\b/i },
      { label: 'prevent', rx: /\bprevent(?:s|ed|ing)?\b/i },
      { label: 'admit', rx: /\badmit(?:s|ted|ting)?\b/i },
    ],
    allGrammarRx:
      /\b(?:must|might|may|could|can['’]t|cannot|couldn['’]t|should|shouldn['’]t|should\s+not)\s+have\s+(?:left|forgotten|misplaced|dropped|taken|checked|packed|assumed|been|gone|seen|heard|lost|missed|brought|charged|called|[a-z-]{3,}ed)\b/gi,
    ruleARx: /\b(?:must|might|may|could|can['’]t|cannot|couldn['’]t)\s+have\s+[a-z]{3,}\b/i,
    ruleBRx: /\b(?:should|shouldn['’]t|should\s+not)\s+have\s+[a-z]{3,}\b/i,
    summaryUnit: 'past modal form',
    completionSuggestion: '"I must have left my charger at the café, and it can’t have vanished—in hindsight, I should have double-checked my bag!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "must have / might have + V3" or "should have + V3".',
    shortReplySuggestion: 'Try: "I must have misplaced my keys in the lobby, and I should have double-checked my pocket."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Good clue! In hindsight—maybe on a day involving ${interest}—what should you have done differently, or what can’t have happened?`
          : 'Good clue! Now add hindsight with "should have / shouldn’t have + V3" (or a deduction with "must / can’t have + V3")!',
        tip: 'Try: "I admit I shouldn’t have assumed my bag was zipped—I should have double-checked it."',
      }),
      needVocab: () => ({
        q: 'In hindsight, was it a careless mistake you can prevent next time once you admit what went wrong?',
        tip: 'Try: "I admit I was a bit careless, and double-checking my seat will prevent that regret next time."',
      }),
      wrapUpNext: () => ({
        q: 'What obvious habit helps you make sure you never misplace important items when traveling?',
        tip: 'Try: "I always do one obvious pocket check—that simple habit prevents careless mistakes."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bmustn['’]t\s+have\b/gi)) {
        push(m[0], "can't have", 'For "impossible in the past", use "can’t have + V3", never "mustn’t have" (Rule A).');
      }
      for (const m of reply.matchAll(/\b(should|shouldn['’]t|must|might|could)\s+of\b/gi)) {
        push(m[0], `${m[1]} have`, `Write "${m[1]} have", never "${m[1]} of".`);
      }
      for (const m of reply.matchAll(/\b(must|might|could|can['’]t|should|shouldn['’]t)\s+had\b/gi)) {
        push(m[0], `${m[1]} have`, `Always use base "have" after a modal: "${m[1]} have + V3".`);
      }
    },
  },

  'day-30': {
    config: {
      lessonId: 'day-30',
      day: 30,
      topicTitle: 'If Things Had Gone Differently',
      goalDescription:
        'Have a 3–5 turn chat imagining how a past moment could have turned out differently, using at least 3 Third Conditional clauses — including BOTH Rule A ("If + had/hadn’t + V3") AND Rule B ("would/wouldn’t/could have + V3") — plus 2 Day 30 vocabulary words.',
      grammarLabel: 'Third Conditional clauses',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("If + had / hadn’t + V3") AND Rule B ("would / wouldn’t / could have + V3").',
      vocabTarget: 2,
      vocabHints: ['alter', 'consequence', 'chance', 'fortunate', 'otherwise', 'refund', 'rebook', 'upset', 'thankful', 'wisely'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Superb Third Conditional fluency today! See you in Day 31!',
    },
    vocabRules: [
      { label: 'alter', rx: /\balter(?:s|ed|ing)?\b/i },
      { label: 'consequence', rx: /\bconsequences?\b/i },
      { label: 'chance', rx: /\bchances?\b/i },
      { label: 'fortunate', rx: /\bfortunate\b/i },
      { label: 'otherwise', rx: /\botherwise\b/i },
      { label: 'refund', rx: /\brefunds?\b|\brefund(?:ed|ing)\b/i },
      { label: 'rebook', rx: /\brebook(?:s|ed|ing)?\b/i },
      { label: 'upset', rx: /\bupset\b/i },
      { label: 'thankful', rx: /\bthankful\b/i },
      { label: 'wisely', rx: /\bwisely\b/i },
    ],
    allGrammarRx:
      /\bif\s+(?:I|you|we|they|he|she|it|[A-Z][a-z]+)\s+(?:hadn['’]t|had\s+not|had|['’]d)\s+[a-z]{3,}\b|\b(?:would|wouldn['’]t|would\s+not|could|couldn['’]t|might)\s+have\s+[a-z]{3,}\b/gi,
    ruleARx: /\bif\s+(?:I|you|we|they|he|she|it|[A-Z][a-z]+)\s+(?:hadn['’]t|had\s+not|had|['’]d)\s+[a-z]{3,}\b/i,
    ruleBRx: /\b(?:would|wouldn['’]t|would\s+not|could|couldn['’]t|might)\s+have\s+[a-z]{3,}\b/i,
    summaryUnit: 'Third Conditional clause',
    completionSuggestion: '"If I had checked the timetable earlier, I wouldn’t have had to rebook—still, I’m thankful it turned out wisely!"',
    shortReplyPrompt: 'Good start! Try a full Third Conditional sentence: "If I had …, I would / wouldn’t have …".',
    shortReplySuggestion: 'Try: "If I had left ten minutes earlier, I wouldn’t have missed the bus and felt upset."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Think of a lucky moment connected to ${interest}—if you hadn’t taken that chance, what would have happened instead?`
          : 'Now build a full "If + had/hadn’t + V3, would/could have + V3" sentence about a lucky twist in your past!',
        tip: 'Try: "If I hadn’t taken that chance, I wouldn’t have met such fortunate friends."',
      }),
      needVocab: () => ({
        q: 'Were you upset at first about the consequence, or did you end up feeling thankful that things altered your plans?',
        tip: 'Try: "I felt upset at first, yet I’m thankful because that consequence led me to choose more wisely."',
      }),
      wrapUpNext: () => ({
        q: 'If you had been able to refund or rebook that day, would you actually have changed it—or kept the memory?',
        tip: 'Try: "Even if I could have rebooked, I wouldn’t have altered it—I feel fortunate for that lesson."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bif\s+(I|you|we|they|he|she|it)\s+(would|wouldn['’]t)\s+have\s+([a-z]{3,})\b/gi)) {
        const aux = m[2]!.toLowerCase().includes('n') ? "hadn't" : 'had';
        push(m[0], `if ${m[1]} ${aux} ${m[3]}`, 'Never use "would have" inside an if-clause — use Past Perfect ("if + had/hadn’t + V3") (Rule A).');
      }
      for (const m of reply.matchAll(/\b(would|wouldn['’]t|could)\s+of\b/gi)) {
        push(m[0], `${m[1]} have`, `Write "${m[1]} have", never "${m[1]} of" (Rule B).`);
      }
    },
  },

  'day-31': {
    config: {
      lessonId: 'day-31',
      day: 31,
      topicTitle: 'Wishes for Now & Lessons from the Past',
      goalDescription:
        'Have a 3–5 turn reflective chat using at least 3 wish / if only forms — including BOTH Rule A (present wish: "wish + Past Simple / could / were") AND Rule B (past regret: "wish + had/hadn’t + V3") — plus 2 Day 31 vocabulary words.',
      grammarLabel: 'wish / if only forms (present & past)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (a wish about NOW: "I wish I had / could / were…") AND Rule B (a regret about the PAST: "I wish I had/hadn’t + V3").',
      vocabTarget: 2,
      vocabHints: ['desire', 'schedule', 'prioritize', 'spontaneous', 'quietly', 'longing', 'commit', 'discipline', 'flexibility', 'ambition'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Thoughtful wishes and crisp grammar today! See you in Day 32!',
    },
    vocabRules: [
      { label: 'desire', rx: /\bdesires?\b|\bdesir(?:ed|ing)\b/i },
      { label: 'schedule', rx: /\bschedules?\b|\bschedul(?:ed|ing)\b/i },
      { label: 'prioritize', rx: /\bprioritiz(?:e|es|ed|ing)\b/i },
      { label: 'spontaneous', rx: /\bspontaneous\b/i },
      { label: 'quietly', rx: /\bquietly\b/i },
      { label: 'longing', rx: /\blonging\b/i },
      { label: 'commit', rx: /\bcommit(?:s|ted|ting)?\b/i },
      { label: 'discipline', rx: /\bdiscipline\b/i },
      { label: 'flexibility', rx: /\bflexibility\b/i },
      { label: 'ambition', rx: /\bambitions?\b/i },
    ],
    allGrammarRx:
      /\b(?:wish(?:es)?|if\s+only)\s+(?:I|you|we|they|he|she|it|my\s+[a-z]+)\s+(?:hadn['’]t|had\s+not|had|['’]d|were|weren['’]t|could|couldn['’]t|lived|knew|spoke|didn['’]t|worked)\b/gi,
    ruleARx: /\b(?:wish(?:es)?|if\s+only)\s+(?:I|you|we|they|he|she|it|my\s+[a-z]+)\s+(?:were|weren['’]t|could|couldn['’]t|lived|knew|spoke|didn['’]t|had\s+(?!already|just|never|studied|started|practiced|committed|scheduled|saved|kept|learned|taken|gone|seen|been|done|written|given))\b/i,
    ruleBRx: /\b(?:wish(?:es)?|if\s+only)\s+(?:I|you|we|they|he|she|it)\s+(?:hadn['’]t|had\s+not|had|['’]d)\s+(?:already\s+|never\s+)?(?:studied|started|practiced|committed|scheduled|saved|kept|learned|taken|gone|seen|been|done|written|given|prioritized|stayed|waited|[a-z]{3,}ed)\b/i,
    summaryUnit: 'wish / if only form',
    completionSuggestion: '"I wish I had more flexibility in my schedule now, and I wish I had started practicing English quietly years ago!"',
    shortReplyPrompt: 'Good start! Share one wish about now ("I wish I had / could…") or one past wish ("I wish I had + V3").',
    shortReplySuggestion: 'Try: "I wish I could be more spontaneous, and I wish I had learned piano earlier."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice! Thinking about ${interest}, is there something you wish you had started earlier ("wish + had + V3")—or something you wish you could do right now?`
          : 'Now switch time frames: add a past wish with "I wish I had / hadn’t + V3" (or a present wish with "I wish I had / could…")!',
        tip: 'Try: "I wish I had committed to daily discipline sooner, and if only I had more flexibility today!"',
      }),
      needVocab: () => ({
        q: 'How do you balance discipline and a busy schedule with the desire for a bit of spontaneous flexibility?',
        tip: 'Try: "I prioritize my core ambition first, then leave room in my schedule for spontaneous breaks."',
      }),
      wrapUpNext: () => ({
        q: 'What is one ambition you’re turning from a quiet wish into a real plan this year?',
        tip: 'Try: "I wish I had started sooner, so this year I’m committing quietly to daily practice."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(wish|if\s+only)\s+(I|we|he|she|they)\s+(have|can|am|is|are|don['’]t)\b/gi)) {
        const back: Record<string, string> = { have: 'had', can: 'could', am: 'were', is: 'were', are: 'were', "don't": "didn't" };
        push(m[0], `${m[1]} ${m[2]} ${back[m[3]!.toLowerCase().replace(/\u2019/g, "'")] ?? m[3]}`, 'Step one tense back after "wish / if only" for present wishes (Rule A).');
      }
      for (const m of reply.matchAll(/\b(wish|if\s+only)\s+(I|we)\s+would\s+have\b/gi)) {
        push(m[0], `${m[1]} ${m[2]} had`, 'Use Past Perfect ("wish I had + V3") for past regrets, never "would have" (Rule B).');
      }
    },
  },

  'day-32': {
    config: {
      lessonId: 'day-32',
      day: 32,
      topicTitle: 'Historic Places & Local Craftspeople',
      goalDescription:
        'Have a 3–5 turn chat describing a historic place or skilled local maker, using at least 3 Day 32 forms — including BOTH Rule A (non-defining clauses between commas: ", who…," / ", which…,") AND Rule B (possessive "whose + noun") — plus 2 Day 32 vocabulary words.',
      grammarLabel: 'Non-Defining Relative Clauses & whose',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (extra detail after a comma with ", who…" or ", which…") AND Rule B (possessive "whose + noun").',
      vocabTarget: 2,
      vocabHints: ['heritage', 'century', 'founder', 'feature', 'renovate', 'resident', 'preserve', 'origin', 'craftsmanship', 'monument'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Wonderful storytelling and crisp clauses today! See you in Day 33!',
    },
    vocabRules: [
      { label: 'heritage', rx: /\bheritage\b/i },
      { label: 'century', rx: /\bcentur(?:y|ies)\b/i },
      { label: 'founder', rx: /\bfounders?\b/i },
      { label: 'feature', rx: /\bfeatures?\b/i },
      { label: 'renovate', rx: /\brenovat(?:e|es|ed|ing)\b/i },
      { label: 'resident', rx: /\bresidents?\b/i },
      { label: 'preserve', rx: /\bpreserv(?:e|es|ed|ing)\b/i },
      { label: 'origin', rx: /\borigins?\b/i },
      { label: 'craftsmanship', rx: /\bcraftsmanship\b/i },
      { label: 'monument', rx: /\bmonuments?\b/i },
    ],
    allGrammarRx: /,\s*(?:who|which|where)\s+[a-z][^,.!?]{2,60}|\bwhose\s+[a-z]{2,}\b/gi,
    ruleARx: /,\s*(?:who|which|where)\s+[a-z][^,.!?]{2,60}/i,
    ruleBRx: /\bwhose\s+[a-z]{2,}\b/i,
    summaryUnit: 'non-defining / whose clause',
    completionSuggestion: '"Old Town Hall, which was built a century ago, honors a founder whose craftsmanship residents still preserve today."',
    shortReplyPrompt: 'Good start! Add extra detail with ", who…" or ", which…", and try possessive "whose + noun".',
    shortReplySuggestion: 'Try: "Our central library, which opened last century, celebrates an architect whose design still inspires residents."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Great detail! Can you name a person or place connected to ${interest} using "whose + noun" (or extra info after a comma with ", who / , which")?`
          : 'Great detail! Now try adding possessive "whose + noun" (for example, "a maker whose craftsmanship…") or a comma clause (", which…")!',
        tip: 'Try: "We visited a clockmaker whose grandfather opened the shop, which still features handmade pendulums."',
      }),
      needVocab: () => ({
        q: 'Why do local residents work so hard to preserve century-old heritage and renovate old monuments carefully?',
        tip: 'Try: "Residents preserve local heritage, which reminds everyone of our city’s origin and fine craftsmanship."',
      }),
      wrapUpNext: () => ({
        q: 'What one architectural feature or monument in your hometown deserves a plaque telling its origin story?',
        tip: 'Try: "The stone fountain, which stands in our old square, honors a founder whose generosity shaped the town."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/,\s*that\s+(is|was|are|were|has|have|had|opened|built|stands|lives|works|preserves|features)\b/gi)) {
        push(m[0], `, which ${m[1]}`, 'Never use "that" after a comma in a non-defining clause — use "which" or "who" (Rule A).');
      }
      for (const m of reply.matchAll(/\bwho['’]s\s+(shop|studio|craftsmanship|heritage|founder|grandmother|grandfather|family|clock|work|design|house|building)\b/gi)) {
        push(m[0], `whose ${m[1]}`, `Use possessive "whose" (not "who’s") before "${m[1]}" (Rule B).`);
      }
    },
  },

  'day-33': {
    config: {
      lessonId: 'day-33',
      day: 33,
      topicTitle: 'Hiring a Specialist vs. Doing It Yourself',
      goalDescription:
        'Have a 3–5 turn chat comparing services you arrange with pros vs. DIY projects, using at least 3 Day 33 forms — including BOTH Rule A (causative: "have/get + object + V3") AND Rule B (reflexives: "by myself / ourselves") — plus 2 Day 33 vocabulary words.',
      grammarLabel: 'Causative (have/get + object + V3) & Reflexives',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (causative: "had/got + object + V3") AND Rule B (reflexive: "myself / yourself / ourselves").',
      vocabTarget: 2,
      vocabHints: ['hire', 'specialist', 'tailor', 'alteration', 'appliance', 'plumber', 'install', 'maintain', 'estimate', 'independently'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You handled every causative and reflexive yourself! See you in Day 34!',
    },
    vocabRules: [
      { label: 'hire', rx: /\bhir(?:e|es|ed|ing)\b/i },
      { label: 'specialist', rx: /\bspecialists?\b/i },
      { label: 'tailor', rx: /\btailors?\b/i },
      { label: 'alteration', rx: /\balterations?\b/i },
      { label: 'appliance', rx: /\bappliances?\b/i },
      { label: 'plumber', rx: /\bplumbers?\b/i },
      { label: 'install', rx: /\binstall(?:s|ed|ing)?\b/i },
      { label: 'maintain', rx: /\bmaintain(?:s|ed|ing)?\b/i },
      { label: 'estimate', rx: /\bestimates?\b|\bestimat(?:ed|ing)\b/i },
      { label: 'independently', rx: /\bindependently\b/i },
    ],
    allGrammarRx:
      /\b(?:have|has|had|having|get|gets|got|getting)\s+(?:my|our|your|his|her|their|the|a)\s+[a-z]+(?:\s+[a-z]+)?\s+(?:fixed|repaired|altered|installed|cleaned|painted|checked|replaced|hemmed|tuned|maintained|tested|cut|trimmed|inspected|restored)\b|\b(?:by\s+)?(?:myself|yourself|himself|herself|ourselves|themselves)\b/gi,
    ruleARx: /\b(?:have|has|had|having|get|gets|got|getting)\s+(?:my|our|your|his|her|their|the|a)\s+[a-z]+(?:\s+[a-z]+)?\s+(?:fixed|repaired|altered|installed|cleaned|painted|checked|replaced|hemmed|tuned|maintained|tested|cut|trimmed|inspected|restored)\b/i,
    ruleBRx: /\b(?:by\s+)?(?:myself|yourself|himself|herself|ourselves|themselves)\b/i,
    summaryUnit: 'causative / reflexive form',
    completionSuggestion: '"We had our kitchen appliance installed by a specialist after getting an estimate, but we painted the hallway by ourselves!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "had/got + object + V3" or "by myself / ourselves".',
    shortReplySuggestion: 'Try: "I had my coat altered by a local tailor, and I fixed my squeaky chair by myself."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice! What gear or home task—maybe tied to ${interest}—do you prefer to handle by yourself, and what do you have fixed by a specialist?`
          : 'Now contrast both sides: name one thing you get done by a pro ("have/get + object + V3") and one thing you do by yourself!',
        tip: 'Try: "I get my bike tuned by a specialist, though I clean the chain independently by myself."',
      }),
      needVocab: () => ({
        q: 'Before you hire a plumber or tailor for an alteration, do you always ask for a clear estimate first?',
        tip: 'Try: "Yes, I always ask a specialist for an estimate before I have an appliance installed or a coat altered."',
      }),
      wrapUpNext: () => ({
        q: 'What small household skill are you proud of maintaining independently by yourself?',
        tip: 'Try: "I maintain my own shelves independently, and I hire a plumber only for big leaks."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(had|got|have|get)\s+(fixed|repaired|altered|installed|cleaned|painted|checked|cut)\s+(my|our|the)\s+([a-z]+)\b/gi)) {
        push(m[0], `${m[1]} ${m[3]} ${m[4]} ${m[2]}`, `Put the object BEFORE the V3 participle: "${m[1]} ${m[3]} ${m[4]} ${m[2]}" (Rule A).`);
      }
      for (const m of reply.matchAll(/\bby\s+(my|your|our|his|her|their)\s+own\b/gi)) {
        push(m[0], `on ${m[1]} own`, 'Say "on my own" OR "by myself" — never "by my own" (Rule B).');
      }
    },
  },

  'day-34': {
    config: {
      lessonId: 'day-34',
      day: 34,
      topicTitle: 'Smarter Habits & Experiments That Work',
      goalDescription:
        'Have a 3–5 turn chat about changing habits and testing methods, using at least 3 meaning-changing verb patterns — including BOTH Rule A (remember / forget / stop + -ing or to) AND Rule B (try + -ing vs. try + to) — plus 2 Day 34 vocabulary words.',
      grammarLabel: 'Meaning-changing verb patterns (-ing vs. to)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (remember / forget / stop + -ing or to) AND Rule B (try + -ing experiment or try + to effort).',
      vocabTarget: 2,
      vocabHints: ['experiment', 'method', 'recall', 'pause', 'strive', 'distraction', 'ritual', 'effective', 'quit', 'intend'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Remember to celebrate your progress! See you in Day 35!',
    },
    vocabRules: [
      { label: 'experiment', rx: /\bexperiments?\b|\bexperiment(?:s|ed|ing)\b/i },
      { label: 'method', rx: /\bmethods?\b/i },
      { label: 'recall', rx: /\brecall(?:s|ed|ing)?\b/i },
      { label: 'pause', rx: /\bpaus(?:e|es|ed|ing)\b/i },
      { label: 'strive', rx: /\bstriv(?:e|es|ed|ing)|strove\b/i },
      { label: 'distraction', rx: /\bdistractions?\b/i },
      { label: 'ritual', rx: /\brituals?\b/i },
      { label: 'effective', rx: /\beffective\b/i },
      { label: 'quit', rx: /\bquit(?:s|ting)?\b/i },
      { label: 'intend', rx: /\bintend(?:s|ed|ing)?\b/i },
    ],
    allGrammarRx: /\b(?:remember(?:s|ed)?|forget(?:s)?|forgot|stop(?:s|ped)?|tr(?:y|ies|ied))\s+(?:to\s+[a-z]{2,}|[a-z]{3,}ing)\b/gi,
    ruleARx: /\b(?:remember(?:s|ed)?|forget(?:s)?|forgot|stop(?:s|ped)?)\s+(?:to\s+[a-z]{2,}|[a-z]{3,}ing)\b/i,
    ruleBRx: /\btr(?:y|ies|ied)\s+(?:to\s+[a-z]{2,}|[a-z]{3,}ing)\b/i,
    summaryUnit: 'meaning-changing verb pattern',
    completionSuggestion: '"I stopped checking phone distractions at night, tried reading a chapter before bed, and always remember to pause for breath!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "stopped …ing", "remember to …", or "tried …ing" about a habit.',
    shortReplySuggestion: 'Try: "I tried switching to herbal tea at night and stopped scrolling in bed—that ritual was super effective!"',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice! If you want to get better at ${interest}, what new experiment have you tried doing ("try + -ing")—or what hard skill do you try to master ("try + to")?`
          : 'Great! Now use "try + -ing" (an experiment) or "try + to" (a real effort), alongside "stop / remember / forget"!',
        tip: 'Try: "I tried keeping a short checklist as an experiment, and I always remember to pause when distractions pop up."',
      }),
      needVocab: () => ({
        q: 'Which simple evening ritual turned out to be the most effective method for cutting distractions?',
        tip: 'Try: "Leaving my phone in another room was an effective method—I quit checking alerts and recalled details better."',
      }),
      wrapUpNext: () => ({
        q: 'What is one old memory you’ll never forget experiencing, and one daily habit you intend never to forget to do?',
        tip: 'Try: "I’ll never forget watching sunrise on a trail, and I intend never to forget to stretch before walking."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bdon['’]t\s+forget\s+([a-z]{3,}ing)\b/gi)) {
        push(m[0], `don't forget to ${m[1]!.replace(/ing$/i, '')}`, 'For a task you need to remember to do, use "don’t forget + to-infinitive" (Rule A).');
      }
      for (const m of reply.matchAll(/\bI['’]ll\s+never\s+forget\s+to\s+(see|visit|climb|hear|meet|watch)\b/gi)) {
        push(m[0], `I'll never forget ${m[1]}ing`, 'For a vivid past memory, use "never forget + -ing" (Rule A).');
      }
    },
  },

  'day-35': {
    config: {
      lessonId: 'day-35',
      day: 35,
      topicTitle: 'Looking Ahead — Next Year’s Milestones',
      goalDescription:
        'Have a 3–5 turn chat imagining your life next year, using at least 3 future forms — including BOTH Rule A (Future Continuous: "will be + -ing") AND Rule B (Future Perfect: "will have + V3" with "by…") — plus 2 Day 35 vocabulary words.',
      grammarLabel: 'Future Continuous & Future Perfect forms',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (Future Continuous: "will be + -ing") AND Rule B (Future Perfect: "will have + V3" before a future deadline).',
      vocabTarget: 2,
      vocabHints: ['horizon', 'target', 'expand', 'launch', 'complete', 'achieve', 'decade', 'projection', 'transform', 'phase'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Brilliant finish to Week 5! See you in the Week 5 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'horizon', rx: /\bhorizons?\b/i },
      { label: 'target', rx: /\btargets?\b/i },
      { label: 'expand', rx: /\bexpand(?:s|ed|ing)?\b/i },
      { label: 'launch', rx: /\blaunch(?:es|ed|ing)?\b/i },
      { label: 'complete', rx: /\bcomplet(?:e|es|ed|ing)\b/i },
      { label: 'achieve', rx: /\bachiev(?:e|es|ed|ing)\b/i },
      { label: 'decade', rx: /\bdecades?\b/i },
      { label: 'projection', rx: /\bprojections?\b/i },
      { label: 'transform', rx: /\btransform(?:s|ed|ing)?\b/i },
      { label: 'phase', rx: /\bphases?\b/i },
    ],
    allGrammarRx:
      /\b(?:will|won['’]t|will\s+not|['’]ll)\s+be\s+[a-z]{3,}ing\b|\b(?:will|won['’]t|will\s+not|['’]ll)\s+have\s+(?:already\s+)?(?:completed|achieved|launched|expanded|transformed|finished|saved|built|installed|learned|read|written|traveled|reached|visited|run|done|made|[a-z]{3,}ed)\b/gi,
    ruleARx: /\b(?:will|won['’]t|will\s+not|['’]ll)\s+be\s+[a-z]{3,}ing\b/i,
    ruleBRx: /\b(?:will|won['’]t|will\s+not|['’]ll)\s+have\s+(?:already\s+)?[a-z]{3,}\b/i,
    summaryUnit: 'Future Continuous / Perfect form',
    completionSuggestion: '"By this time next year, I’ll have completed my big target and I’ll be launching an exciting new phase!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "will be …ing" (in progress) or "by …, I will have + V3" (completed).',
    shortReplySuggestion: 'Try: "This time next Saturday I’ll be hiking outdoors, and by December I’ll have completed my target."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Exciting vision! Looking ahead at ${interest}, what milestone will you have already completed by next December ("will have + V3")—or what will you be doing this time next weekend?`
          : 'Great! Now pair the other future form: tell me what you will have completed BY a deadline ("will have + V3") or what you’ll be doing at a specific moment ("will be + -ing")!',
        tip: 'Try: "By next spring, I will have achieved my language target and I’ll be expanding my vocabulary effortlessly."',
      }),
      needVocab: () => ({
        q: 'Which new phase on your horizon do you hope will transform your skills over the next decade?',
        tip: 'Try: "By the end of the decade, I’ll have launched a new phase that transforms how I work and travel."',
      }),
      wrapUpNext: () => ({
        q: 'Picture yourself one year from tonight—what will you be celebrating, and what target will you have already achieved?',
        tip: 'Try: "One year from tonight I’ll be celebrating with friends because I’ll have completed every week!"',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(will|['’]ll)\s+be\s+(work|fly|study|travel|live|dive|build|launch|expand|complete|write)\b/gi)) {
        const base = m[2]!.toLowerCase();
        const ing = base.endsWith('e') ? `${base.slice(0, -1)}ing` : `${base}ing`;
        push(m[0], `${m[1]} be ${ing}`, `Future Continuous requires verb-ing after "will be": "${m[1]} be ${ing}" (Rule A).`);
      }
      const badV3 = new RegExp(`\\b(will|won['’]t|['’]ll)\\s+have\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of reply.matchAll(badV3)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) push(m[0], `${m[1]} have ${fixed}`, `Future Perfect needs V3 ("${fixed}") after "${m[1]} have" (Rule B).`);
      }
    },
  },

  'day-36': {
    config: {
      lessonId: 'day-36',
      day: 36,
      topicTitle: 'Outdoor Plans, Precautions & Plan B',
      goalDescription:
        'Have a 3–5 turn chat about preparing for an outdoor event or trip, using at least 3 Day 36 linkers — including BOTH Rule A ("despite / in spite of + noun/-ing") AND Rule B ("unless" or "in case" + Present Simple) — plus 2 Day 36 vocabulary words.',
      grammarLabel: 'despite / in spite of, unless & in case',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("despite / in spite of + noun/-ing") AND Rule B ("unless" or "in case" + Present Simple).',
      vocabTarget: 2,
      vocabHints: ['precaution', 'spare', 'poncho', 'tide', 'muddy', 'dependable', 'postpone', 'proceed', 'compact', 'essentials'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Ready for any weather! See you in Day 37!',
    },
    vocabRules: [
      { label: 'precaution', rx: /\bprecautions?\b/i },
      { label: 'spare', rx: /\bspare\b/i },
      { label: 'poncho', rx: /\bponchos?\b/i },
      { label: 'tide', rx: /\btides?\b/i },
      { label: 'muddy', rx: /\bmuddy\b/i },
      { label: 'dependable', rx: /\bdependable\b/i },
      { label: 'postpone', rx: /\bpostpon(?:e|es|ed|ing)\b/i },
      { label: 'proceed', rx: /\bproceed(?:s|ed|ing)?\b/i },
      { label: 'compact', rx: /\bcompact\b/i },
      { label: 'essentials', rx: /\bessentials\b/i },
    ],
    allGrammarRx:
      /\b(?:despite(?!\s+of\b)\s+(?:the\s+|my\s+|our\s+|heavy\s+|muddy\s+|high\s+|cold\s+)?[a-z]{3,}|in\s+spite\s+of\s+(?:the\s+|my\s+|our\s+)?[a-z]{3,}|unless\s+(?:I|you|we|they|he|she|it|(?:the|a|an|my|our)\s+[a-z]+)\s+(?!don['’]t\b|doesn['’]t\b|won['’]t\b)[a-z]{2,}|in\s+case\s+(?:I|you|we|they|he|she|it|(?:the|a|an|my|our)\s+[a-z]+)\s+(?!will\b)[a-z]{2,})\b/gi,
    ruleARx: /\b(?:despite(?!\s+of\b)|in\s+spite\s+of)\s+[a-z]{2,}/i,
    ruleBRx: /\b(?:unless|in\s+case)\s+[a-z]{2,}/i,
    summaryUnit: 'advanced contrast / condition linker',
    completionSuggestion: '"Despite the muddy trail, we’ll proceed unless a storm arrives—and I always pack a spare poncho in case it rains!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "despite / in spite of + noun/-ing" and "unless" or "in case".',
    shortReplySuggestion: 'Try: "Despite the cool breeze, we proceed with our hike and pack a spare jacket in case it rains."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Smart plan! When you head out for ${interest}, what precaution do you pack "in case…" something changes—and what would make you postpone "unless…"?`
          : 'Now use "unless" (with a positive verb) or "in case" (with Present Simple) alongside "despite / in spite of"!',
        tip: 'Try: "We won’t postpone unless the tide rises, and I pack compact essentials in case the ground gets muddy."',
      }),
      needVocab: () => ({
        q: 'Which compact essentials—like a spare poncho or dependable shoes—are always your top precaution before proceeding?',
        tip: 'Try: "A compact poncho and dependable boots are my top essentials so we can proceed despite muddy paths."',
      }),
      wrapUpNext: () => ({
        q: 'Tell me one outdoor day that turned out wonderfully in spite of a muddy or windy start!',
        tip: 'Try: "In spite of the muddy grass, everyone laughed and proceeded with the picnic."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bdespite\s+of\b/gi)) {
        push(m[0], 'despite', 'Never say "despite of" — use "despite" alone OR "in spite of" (Rule A).');
      }
      for (const m of reply.matchAll(/\bunless\s+(I|you|we|they|he|she|it)\s+(don['’]t|doesn['’]t|won['’]t)\s+([a-z]{2,})\b/gi)) {
        push(m[0], `unless ${m[1]} ${m[3]}`, '"Unless" already means "if…not" — follow it with a positive verb (Rule B).');
      }
      for (const m of reply.matchAll(/\bin\s+case\s+(it|the\s+weather|the\s+tide|we|you)\s+will\s+([a-z]{2,})\b/gi)) {
        push(m[0], `in case ${m[1]} ${m[2]}s`, 'Use Present Simple (never "will") after "in case" (Rule B).');
      }
    },
  },

  'day-37': {
    config: {
      lessonId: 'day-37',
      day: 37,
      topicTitle: 'Adjusting to a New City, Climate or Schedule',
      goalDescription:
        'Have a 3–5 turn chat about adapting to a new rhythm, using at least 3 forms — including BOTH Rule A ("be/get used to + noun/-ing") AND Rule B (past habit "used to + base verb") — plus 2 Day 37 vocabulary words.',
      grammarLabel: 'be used to / get used to vs. used to',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("be / get used to + noun or -ing") AND Rule B (past habit "used to + base verb").',
      vocabTarget: 2,
      vocabHints: ['adjust', 'unfamiliar', 'custom', 'pace', 'climate', 'accent', 'shift', 'comfort', 'gradual', 'norm'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'You’re totally used to these forms now! See you in Day 38!',
    },
    vocabRules: [
      { label: 'adjust', rx: /\badjust(?:s|ed|ing)?\b/i },
      { label: 'unfamiliar', rx: /\bunfamiliar\b/i },
      { label: 'custom', rx: /\bcustoms?\b/i },
      { label: 'pace', rx: /\bpaces?\b/i },
      { label: 'climate', rx: /\bclimates?\b/i },
      { label: 'accent', rx: /\baccents?\b/i },
      { label: 'shift', rx: /\bshifts?\b/i },
      { label: 'comfort', rx: /\bcomfort\b/i },
      { label: 'gradual', rx: /\bgradual\b/i },
      { label: 'norm', rx: /\bnorms?\b/i },
    ],
    allGrammarRx:
      /\b(?:am|is|are|was|were|['’]m|['’]re|['’]s|isn['’]t|aren['’]t|get|gets|got|getting|becoming)\s+used\s+to\s+(?:the\s+|a\s+|my\s+|our\s+|this\s+|cold\s+|early\s+|fast\s+|unfamiliar\s+)?(?:[a-z]{3,}ing|[a-z]{3,})\b|\b(?<!am\s|is\s|are\s|was\s|were\s|get\s|got\s|getting\s)(?:didn['’]t\s+use\s+to|used\s+to)\s+(?!the\b|a\b|my\b|[a-z]{3,}ing\b)[a-z]{2,}\b/gi,
    ruleARx: /\b(?:am|is|are|was|were|['’]m|['’]re|['’]s|get|gets|got|getting)\s+used\s+to\s+[a-z]{2,}/i,
    ruleBRx: /\b(?<!am\s|is\s|are\s|was\s|were\s|get\s|got\s|getting\s)(?:didn['’]t\s+use\s+to|used\s+to)\s+(?!the\b|a\b|my\b|[a-z]{3,}ing\b)[a-z]{2,}\b/i,
    summaryUnit: '"used to" structure',
    completionSuggestion: '"I used to live in a warm climate, so I’m still getting used to cycling in winter—now early shifts are my norm!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "I’m used to + -ing/noun", "getting used to", or past "I used to + base verb".',
    shortReplySuggestion: 'Try: "I used to wake up late, but now I’m used to starting my morning shift early."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Interesting! Contrast that with the past—how did you "used to" enjoy ${interest} before, and what are you "getting used to" doing now?`
          : 'Now contrast both rules: tell me one old habit with "I used to + base verb", and one thing you’re "used to / getting used to + -ing"!',
        tip: 'Try: "I used to drive everywhere, and now I’m getting used to walking at a calmer pace."',
      }),
      needVocab: () => ({
        q: 'Was adjusting to an unfamiliar climate, local custom, or faster pace a gradual shift until it felt like the norm?',
        tip: 'Try: "Yes, adjusting to the unfamiliar climate and accent was a gradual shift, and now it feels like the norm."',
      }),
      wrapUpNext: () => ({
        q: 'What small comfort helped you feel at home fastest during a big life shift?',
        tip: 'Try: "A cozy neighborhood café gave me comfort while I was getting used to a new pace."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(am|is|are|was|were|['’]m|['’]re|get|gets|got|getting)\s+used\s+to\s+(wake|work|live|drive|commute|ride|speak|hear|eat|walk|sleep|adjust|cycle)\b/gi)) {
        const base = m[2]!.toLowerCase();
        const ing = base.endsWith('e') ? `${base.slice(0, -1)}ing` : `${base}ing`;
        push(m[0], `${m[1]} used to ${ing}`, `After "be/get used to", use verb-ing ("${ing}") or a noun (Rule A).`);
      }
    },
  },

  'day-38': {
    config: {
      lessonId: 'day-38',
      day: 38,
      topicTitle: 'Reviewing a Live Show or Unforgettable Meal',
      goalDescription:
        'Have a 3–5 turn review chat using at least 3 emphasis/result forms — including BOTH Rule A ("so + adj + that" or "such + a/an + adj + noun + that") AND Rule B ("too + adj + to" or "adj + enough + to") — plus 2 Day 38 vocabulary words.',
      grammarLabel: 'so/such … that & too/enough … to forms',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("so + adj + that" or "such + a/an + noun + that") AND Rule B ("too … to" or "… enough to").',
      vocabTarget: 2,
      vocabHints: ['remarkable', 'vivid', 'crowd', 'applause', 'captivating', 'intense', 'aroma', 'hearty', 'packed', 'talent'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Such a remarkable review today! See you in Day 39!',
    },
    vocabRules: [
      { label: 'remarkable', rx: /\bremarkable\b/i },
      { label: 'vivid', rx: /\bvivid\b/i },
      { label: 'crowd', rx: /\bcrowds?\b/i },
      { label: 'applause', rx: /\bapplause\b/i },
      { label: 'captivating', rx: /\bcaptivating\b/i },
      { label: 'intense', rx: /\bintense\b/i },
      { label: 'aroma', rx: /\baromas?\b/i },
      { label: 'hearty', rx: /\bhearty\b/i },
      { label: 'packed', rx: /\bpacked\b/i },
      { label: 'talent', rx: /\btalents?\b/i },
    ],
    allGrammarRx:
      /\bso\s+(?!a\b|an\b)[a-z]{3,}(?:\s+that)?\b|\bsuch\s+(?:an?\s+)?[a-z]{3,}\s+[a-z]{3,}|\btoo\s+[a-z]{3,}\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,}|\b[a-z]{3,}\s+enough\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,}/gi,
    ruleARx: /\b(?:so\s+(?!a\b|an\b)[a-z]{3,}\s+that|such\s+(?:an?\s+)?[a-z]{3,}\s+[a-z]{3,})\b/i,
    ruleBRx: /\b(?:too\s+[a-z]{3,}\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,}|[a-z]{3,}\s+enough\s+(?:for\s+[a-z]+\s+)?to\s+[a-z]{2,})\b/i,
    summaryUnit: 'emphasis / result clause',
    completionSuggestion: '"It was such a captivating show that the crowd erupted in applause, and the hall was intimate enough to hear every note!"',
    shortReplyPrompt: 'Good start! Try a full sentence using "so + adj + that", "such a + adj + noun", or "too / enough + to".',
    shortReplySuggestion: 'Try: "The aroma was so intense that the café stayed packed, and the soup was hearty enough to share."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Love that energy! Thinking about ${interest}, add a "too … to" or "… enough to" detail—was anything too crowded to enter or clear enough to enjoy right away?`
          : 'Now add a Rule B phrase using "too + adj + to" or "adj + enough + to" (or a "such a + noun + that" sentence)!',
        tip: 'Try: "The street was too packed to park, yet the theater was close enough to walk to easily."',
      }),
      needVocab: () => ({
        q: 'What stood out more—the remarkable talent and applause on stage, or a vivid aroma and hearty meal afterward?',
        tip: 'Try: "The singers had such remarkable talent that the applause lasted for minutes, and the hearty meal afterward had a vivid aroma!"',
      }),
      wrapUpNext: () => ({
        q: 'What makes a live event captivating enough to stay vivid in your memory for years?',
        tip: 'Try: "Genuine talent and warm crowd energy make a night so captivating that you never forget it."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bso\s+(a|an)\s+([a-z]{3,})\s+([a-z]{3,})\b/gi)) {
        push(m[0], `such ${m[1]} ${m[2]} ${m[3]}`, `Use "such ${m[1]} + adjective + noun" when a noun follows (Rule A).`);
      }
      for (const m of reply.matchAll(/\bsuch\s+(remarkable|vivid|captivating|intense|hearty|packed|loud|fast|amazing|good)\s+that\b/gi)) {
        push(m[0], `so ${m[1]} that`, `With an adjective alone (no noun), use "so ${m[1]} that" (Rule A).`);
      }
      for (const m of reply.matchAll(/\benough\s+(warm|bright|loud|clear|close|big|hearty|vivid|quiet)\s+to\b/gi)) {
        push(m[0], `${m[1]} enough to`, `Put "enough" AFTER the adjective: "${m[1]} enough to…" (Rule B).`);
      }
    },
  },

  'day-39': {
    config: {
      lessonId: 'day-39',
      day: 39,
      topicTitle: 'How Consistent Practice Builds Mastery',
      goalDescription:
        'Have a 3–5 turn chat about building a skill over time, using at least 3 Day 39 forms — including BOTH Rule A (double comparative: "The + comparative…, the + comparative…") AND Rule B ("(not) as … as" or "much/far + comparative") — plus 2 Day 39 vocabulary words.',
      grammarLabel: 'Double Comparatives & Equal Comparisons',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("The more/harder…, the easier/better…") AND Rule B ("(not) as … as" or "much/far + comparative").',
      vocabTarget: 2,
      vocabHints: ['fluency', 'rhythm', 'balance', 'precision', 'patience', 'stamina', 'technique', 'consistent', 'effortless', 'noticeable'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'The more you speak, the smoother your fluency gets! See you in Day 40!',
    },
    vocabRules: [
      { label: 'fluency', rx: /\bfluency\b/i },
      { label: 'rhythm', rx: /\brhythms?\b/i },
      { label: 'balance', rx: /\bbalance\b/i },
      { label: 'precision', rx: /\bprecision\b/i },
      { label: 'patience', rx: /\bpatience\b/i },
      { label: 'stamina', rx: /\bstamina\b/i },
      { label: 'technique', rx: /\btechniques?\b/i },
      { label: 'consistent', rx: /\bconsistent\b/i },
      { label: 'effortless', rx: /\beffortless\b/i },
      { label: 'noticeable', rx: /\bnoticeable\b/i },
    ],
    allGrammarRx:
      /\bthe\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer|sooner|earlier|higher)\b[^.!?]{0,45},\s*the\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer|higher)\b|\b(?:not\s+|just\s+|almost\s+)?as\s+[a-z]{3,}\s+as\b|\b(?:far|much|a\s+lot)\s+(?:easier|faster|smoother|steadier|stronger|better|more\s+[a-z]{3,})\b/gi,
    ruleARx: /\bthe\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer|sooner|earlier)\b[^.!?]{0,45},\s*the\s+(?:more|less|harder|easier|faster|slower|steadier|stronger|calmer|smoother|better|longer)\b/i,
    ruleBRx: /\b(?:(?:not\s+|just\s+|almost\s+)?as\s+[a-z]{3,}\s+as|(?:far|much|a\s+lot)\s+(?:easier|faster|smoother|steadier|stronger|better|more\s+[a-z]{3,}))\b/i,
    summaryUnit: 'advanced comparison',
    completionSuggestion: '"The more consistent my rhythm is, the more effortless my fluency feels—patience is just as important as technique!"',
    shortReplyPrompt: 'Good start! Try a full sentence with "The more…, the easier…" or "(not) as … as".',
    shortReplySuggestion: 'Try: "The more I practice with patience, the smoother my fluency becomes—it’s far easier now than in Week 1."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `True! In ${interest}, compare two qualities using "just as … as" or "much / far + comparative"—or add a "The more…, the better…" rule!`
          : 'Now pair the other comparison style: use "(not) as … as" or "much / far + comparative" alongside "The more…, the easier…"!',
        tip: 'Try: "Patience is just as important as technique, and steady daily sessions are far better than cramming."',
      }),
      needVocab: () => ({
        q: 'In your own learning, when did your balance, precision, or stamina start producing noticeable results?',
        tip: 'Try: "Once I kept a consistent rhythm, the improvement in fluency and stamina became much more noticeable."',
      }),
      wrapUpNext: () => ({
        q: 'What makes a hard skill finally start to feel almost effortless?',
        tip: 'Try: "The steadier your technique gets, the more effortless the whole rhythm feels."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\bvery\s+(easier|faster|smoother|better|harder|stronger|steadier|more\s+[a-z]{3,})\b/gi)) {
        push(m[0], `much ${m[1]}`, `Use "much" or "far" (never "very") before a comparative like "${m[1]}" (Rule B).`);
      }
      for (const m of reply.matchAll(/\bas\s+(easier|faster|smoother|better|harder|stronger)\s+as\b/gi)) {
        const baseMap: Record<string, string> = { easier: 'easy', faster: 'fast', smoother: 'smooth', better: 'good', harder: 'hard', stronger: 'strong' };
        push(m[0], `as ${baseMap[m[1]!.toLowerCase()] ?? m[1]} as`, 'Keep the BASE form between "as … as" (Rule B).');
      }
    },
  },

  'day-40': {
    config: {
      lessonId: 'day-40',
      day: 40,
      topicTitle: 'Smart Travel Warnings & Weekend Preferences',
      goalDescription:
        'Have a 3–5 turn trip-planning chat using at least 3 Day 40 forms — including BOTH Rule A ("had better / ’d better not + base verb") AND Rule B ("would rather … than" or "prefer -ing to -ing") — plus 2 Day 40 vocabulary words.',
      grammarLabel: 'had better & would rather / prefer forms',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A ("had better / ’d better not + base verb") AND Rule B ("would rather … than" or "prefer -ing to -ing").',
      vocabTarget: 2,
      vocabHints: ['urgent', 'caution', 'shortcut', 'scenic', 'itinerary', 'flexible', 'option', 'risk', 'sensible', 'wise'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Sensible choices and crisp phrasing today! See you in Day 41!',
    },
    vocabRules: [
      { label: 'urgent', rx: /\burgent\b/i },
      { label: 'caution', rx: /\bcaution\b/i },
      { label: 'shortcut', rx: /\bshortcuts?\b/i },
      { label: 'scenic', rx: /\bscenic\b/i },
      { label: 'itinerary', rx: /\bitinerar(?:y|ies)\b/i },
      { label: 'flexible', rx: /\bflexible\b/i },
      { label: 'option', rx: /\boptions?\b/i },
      { label: 'risk', rx: /\brisks?\b/i },
      { label: 'sensible', rx: /\bsensible\b/i },
      { label: 'wise', rx: /\bwise\b/i },
    ],
    allGrammarRx:
      /\b(?:had|['’]d)\s+better\s+(?:not\s+)?(?!to\b)[a-z]{2,}\b|\b(?:would|['’]d)\s+rather\s+(?:not\s+)?(?!to\b)[a-z]{2,}\b|\bprefer(?:s|red)?\s+[a-z]{3,}ing(?:\s+[a-z\s'-]{1,28})?\s+to\s+[a-z]{3,}ing\b/gi,
    ruleARx: /\b(?:had|['’]d)\s+better\s+(?:not\s+)?(?!to\b)[a-z]{2,}\b/i,
    ruleBRx: /\b(?:(?:would|['’]d)\s+rather\s+(?:not\s+)?(?!to\b)[a-z]{2,}|prefer(?:s|red)?\s+[a-z]{3,}ing(?:\s+[a-z\s'-]{1,28})?\s+to\s+[a-z]{3,}ing)\b/i,
    summaryUnit: 'had better / would rather expression',
    completionSuggestion: '"We’d better not take a risky shortcut after dark—I’d rather keep a flexible scenic itinerary and travel sensibly!"',
    shortReplyPrompt: 'Good start! Try a full sentence using "had better / ’d better not" or "I’d rather … than …".',
    shortReplySuggestion: 'Try: "We’d better check the forecast first, and I’d rather take the scenic road than rush."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice! For a weekend trip built around ${interest}, give one urgent tip with "You’d better…" or "You’d better not…", and share your preference with "I’d rather…"!`
          : 'Now include BOTH a practical warning ("You’d better / ’d better not…") AND a personal preference ("I’d rather … than …" or "prefer -ing to -ing")!',
        tip: 'Try: "You’d better pack extra water, and I’d rather keep a flexible itinerary than cram too many stops."',
      }),
      needVocab: () => ({
        q: 'When picking between a fast shortcut with some risk and a wise, scenic option, which feels more sensible to you?',
        tip: 'Try: "I prefer taking a sensible scenic option to risking a shortcut—we’d better show caution on unfamiliar roads."',
      }),
      wrapUpNext: () => ({
        q: 'What is one wise rule you’d better never skip before heading out on a weekend trip?',
        tip: 'Try: "I’d better check my headlamp and water first, and I’d rather start early than hurry at sunset."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(had|['’]d)\s+better\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `${m[1]} better ${m[2]}`, 'Never put "to" after "had better" — use the base verb directly (Rule A).');
      }
      for (const m of reply.matchAll(/\bhadn['’]t\s+better\b/gi)) {
        push(m[0], 'had better not', 'Put "not" AFTER "better": "had better not + base verb" (Rule A).');
      }
      for (const m of reply.matchAll(/\b(would|['’]d)\s+rather\s+to\s+([a-z]{2,})\b/gi)) {
        push(m[0], `${m[1]} rather ${m[2]}`, 'Never put "to" after "would rather" — use the base verb directly (Rule B).');
      }
    },
  },

  'day-41': {
    config: {
      lessonId: 'day-41',
      day: 41,
      topicTitle: 'City Upgrades & Public Projects',
      goalDescription:
        'Have a 3–5 turn chat about civic upgrades and public facilities, using at least 3 Extended Passive forms — including BOTH Rule A (Continuous/Perfect passive: "is/are being + V3" or "has/have been + V3") AND Rule B (Modal passive: "must / should / can / will be + V3") — plus 2 Day 41 vocabulary words.',
      grammarLabel: 'Extended Passive forms (being / been / modal + be + V3)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (Continuous/Perfect passive: "is being / has been + V3") AND Rule B (Modal passive: "must / should / will be + V3").',
      vocabTarget: 2,
      vocabHints: ['upgrade', 'modernize', 'construct', 'announce', 'fund', 'approve', 'accessible', 'sustain', 'impact', 'facility'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Crisp civic reporting today! See you in Day 42—our Week 6 finale!',
    },
    vocabRules: [
      { label: 'upgrade', rx: /\bupgrad(?:e|es|ed|ing)\b/i },
      { label: 'modernize', rx: /\bmoderniz(?:e|es|ed|ing)\b/i },
      { label: 'construct', rx: /\bconstruct(?:s|ed|ing)?\b/i },
      { label: 'announce', rx: /\bannounc(?:e|es|ed|ing)\b/i },
      { label: 'fund', rx: /\bfund(?:s|ed|ing)?\b/i },
      { label: 'approve', rx: /\bapprov(?:e|es|ed|ing)\b/i },
      { label: 'accessible', rx: /\baccessible\b/i },
      { label: 'sustain', rx: /\bsustain(?:s|ed|ing)?\b/i },
      { label: 'impact', rx: /\bimpacts?\b/i },
      { label: 'facility', rx: /\bfacilit(?:y|ies)\b/i },
    ],
    allGrammarRx:
      /\b(?:is|are|was|were)\s+being\s+(?:built|upgraded|modernized|constructed|repaired|tested|installed|restored|painted|redesigned|expanded|[a-z]{3,}ed)\b|\b(?:has|have)\s+(?:already\s+|just\s+)?been\s+(?:built|upgraded|modernized|constructed|announced|funded|approved|completed|tested|installed|opened|[a-z]{3,}ed)\b|\b(?:must|should|can|could|will|might)\s+be\s+(?:built|upgraded|modernized|constructed|funded|approved|protected|sustained|maintained|tested|checked|[a-z]{3,}ed)\b/gi,
    ruleARx: /\b(?:(?:is|are|was|were)\s+being|(?:has|have)\s+(?:already\s+|just\s+)?been)\s+(?:built|upgraded|modernized|constructed|announced|funded|approved|completed|tested|installed|repaired|opened|[a-z]{3,}ed)\b/i,
    ruleBRx: /\b(?:must|should|can|could|will|might)\s+be\s+(?:built|upgraded|modernized|constructed|funded|approved|protected|sustained|maintained|tested|checked|[a-z]{3,}ed)\b/i,
    summaryUnit: 'extended passive structure',
    completionSuggestion: '"Our downtown station is being modernized right now, new funding has been approved, and every facility should be kept accessible!"',
    shortReplyPrompt: 'Good start! Try a full passive sentence with "is being + V3", "has been + V3", or "should / will be + V3".',
    shortReplySuggestion: 'Try: "Our local library is being upgraded this year, and new accessible ramps should be built soon."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Nice update! Thinking about public spaces for ${interest}, what do you think "should be funded" or "must be improved" next (Modal Passive)?`
          : 'Great! Now add a Modal Passive ("should / must / will be + V3")—or a Continuous/Perfect passive ("is being / has been + V3")!',
        tip: 'Try: "Community parks should be funded consistently, and old tram lines are being upgraded right now."',
      }),
      needVocab: () => ({
        q: 'Once a new transit facility or library upgrade has been approved and constructed, what positive impact does it sustain for residents?',
        tip: 'Try: "When an accessible facility has been constructed and funded properly, its positive impact can be sustained for decades."',
      }),
      wrapUpNext: () => ({
        q: 'What is one neighborhood facility you hope will be modernized next in your city?',
        tip: 'Try: "I hope our riverside footbridge will be modernized soon so it stays safe and accessible for everyone."',
      }),
    },
    detectMistakes(reply, push) {
      const badPass = new RegExp(`\\b(is\\s+being|are\\s+being|has\\s+been|have\\s+been|must\\s+be|should\\s+be|can\\s+be|will\\s+be)\\s+(${BAD_V3_LIST})\\b`, 'gi');
      for (const m of reply.matchAll(badPass)) {
        const fixed = BAD_V3[m[2]!.toLowerCase()];
        if (fixed) push(m[0], `${m[1]} ${fixed}`, `Passive voice needs the past participle (V3): "${m[1]} ${fixed}".`);
      }
      for (const m of reply.matchAll(/\b(must|should|can|will)\s+(upgraded|modernized|constructed|funded|approved|built|tested)\b/gi)) {
        push(m[0], `${m[1]} be ${m[2]}`, `Include "be" in modal passive: "${m[1]} be ${m[2]}" (Rule B).`);
      }
    },
  },

  'day-42': {
    config: {
      lessonId: 'day-42',
      day: 42,
      topicTitle: 'What Truly Matters & Stands Out Most (Week 6 Finale)',
      goalDescription:
        'Have an expressive 3–5 turn Week 6 finale chat highlighting what matters most in learning and life, using at least 3 Cleft Sentences — including BOTH Rule A ("What … is/was …") AND Rule B ("It is/was … who/that …") — plus 2 Day 42 vocabulary words.',
      grammarLabel: 'Cleft Sentences (What-clefts & It-clefts)',
      grammarTarget: 3,
      grammarExtraRequired: true,
      grammarExtraHint: 'Use BOTH Rule A (a What-cleft: "What I love/really matters is…") AND Rule B (an It-cleft: "It is/was … who/that …").',
      vocabTarget: 2,
      vocabHints: ['emphasis', 'stand out', 'matter', 'inspire', 'genuine', 'core', 'clarity', 'spark', 'bond', 'fulfilling'],
      turnsTarget: 3,
      maxTurns: 5,
      closingSignOff: 'Outstanding job completing Week 6! See you in the Week 6 Checkpoint Quiz!',
    },
    vocabRules: [
      { label: 'emphasis', rx: /\bemphasis\b/i },
      { label: 'stand out', rx: /\b(?:stand|stands|stood|standing)\s+out\b/i },
      { label: 'matter', rx: /\bmatter(?:s|ed|ing)?\b/i },
      { label: 'inspire', rx: /\binspir(?:e|es|ed|ing)\b/i },
      { label: 'genuine', rx: /\bgenuine\b/i },
      { label: 'core', rx: /\bcore\b/i },
      { label: 'clarity', rx: /\bclarity\b/i },
      { label: 'spark', rx: /\bsparks?\b|\bspark(?:ed|ing)\b/i },
      { label: 'bond', rx: /\bbonds?\b/i },
      { label: 'fulfilling', rx: /\bfulfilling\b/i },
    ],
    allGrammarRx:
      /\bwhat\s+(?:I|we|he|she|they|really|truly|most|stands|matters|inspires|makes|helps|helped|counts|keeps|changed|surprised)\b(?![^.!?,]{0,25}\bit\s+(?:is|was)\b)[^.!?,]{2,45}?\b(?:is|was)\b|\bit(?:\s+(?:is|was)|['’]s)\s+(?:the\s+|my\s+|our\s+|a\s+)?[a-z][a-z\s'-]{1,35}?\b(?:who|that)\b/gi,
    ruleARx: /\bwhat\s+(?:I|we|he|she|they|really|truly|most|stands|matters|inspires|makes|helps|helped|counts|keeps|changed|surprised)\b(?![^.!?,]{0,25}\bit\s+(?:is|was)\b)[^.!?,]{2,45}?\b(?:is|was)\b/i,
    ruleBRx: /\bit(?:\s+(?:is|was)|['’]s)\s+(?:the\s+|my\s+|our\s+|a\s+)?[a-z][a-z\s'-]{1,35}?\b(?:who|that)\b/i,
    summaryUnit: 'cleft emphasis sentence',
    completionSuggestion: '"What truly matters to me is genuine clarity, and it was a daily habit that made this whole six-week journey so fulfilling!"',
    shortReplyPrompt: 'Good start! Try spotlighting your point with "What really matters is…" or "It was … that/who …".',
    shortReplySuggestion: 'Try: "What stands out most to me is genuine connection, and it is daily practice that builds clarity."',
    followUps: {
      needExtra: (interest) => ({
        q: interest
          ? `Beautiful emphasis! Now spotlight a person or moment linked to ${interest} using an It-cleft ("It was … who/that …")—or a What-cleft ("What inspires me most is…")!`
          : 'Great! Now pair the other cleft form: use "It was … who/that …" to spotlight a person/moment, or "What really helps is…"!',
        tip: 'Try: "It was a kind mentor who first sparked my curiosity, and what keeps me going is genuine progress."',
      }),
      needVocab: () => ({
        q: 'At its core, what gives a conversation or learning routine a genuine spark and makes it truly fulfilling?',
        tip: 'Try: "What makes practice fulfilling at its core is genuine clarity and the bond you share with people."',
      }),
      wrapUpNext: () => ({
        q: 'Looking back across all six weeks, what stands out as the biggest spark in your English confidence?',
        tip: 'Try: "What stands out most is how natural speaking feels now—it is steady daily focus that really matters."',
      }),
    },
    detectMistakes(reply, push) {
      for (const m of reply.matchAll(/\b(what\s+(?:I|we)\s+(?:love|enjoy|need|remember|appreciate|miss)(?:\s+most)?)\s+it\s+(is|was)\b/gi)) {
        push(m[0], `${m[1]} ${m[2]}`, 'Do not add an extra "it" after a What-clause — go straight to "is / was" (Rule A).');
      }
      for (const m of reply.matchAll(/\bit\s+(is|was)\s+(the\s+[a-z]+|my\s+[a-z]+|our\s+[a-z]+)\s+what\b/gi)) {
        push(m[0], `It ${m[1]} ${m[2]} that`, 'In an It-cleft, link with "that" (or "who" for people), not "what" (Rule B).');
      }
    },
  },
};

export const W46_INTERVIEW_CONFIGS: Record<W46LessonId, LessonInterviewConfig> = Object.fromEntries(
  (Object.keys(SPECS) as W46LessonId[]).map((id) => [id, SPECS[id].config]),
) as Record<W46LessonId, LessonInterviewConfig>;

export function isW46LessonId(id: LessonId): id is W46LessonId {
  return id in SPECS;
}

export function evaluateW46InterviewMetrics(
  lessonId: W46LessonId,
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

export function detectW46LocalMistakes(
  lessonId: W46LessonId,
  latestReply: string,
  push: (original: string, natural: string, reason: string) => void,
): void {
  SPECS[lessonId].detectMistakes(latestReply, push);
}

export function buildW46OfflineInterviewResponse(params: {
  lessonId: W46LessonId;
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
