import type { Intent, LessonId } from '@fluentforge/curriculum';

export type Rule = 'A' | 'B';

export interface VocabItem {
  word: string;
  meaning: string;
  example: string;
  audio: string | null;
}

export interface TextPart {
  heading: string | null;
  text: string;
  audio: string | null;
}

export interface HelpfulWord {
  word: string;
  meaning: string;
}

export interface TrueFalseItem {
  statement: string;
  answer: boolean;
  why: string;
}

export interface ChoiceItem {
  question: string;
  options: string[];
  answer: number;
  why: string;
}

export interface NoticeItem {
  sentence: string;
  rule: Rule;
}

export interface PickSentenceItem {
  options: [string, string];
  answer: 0 | 1;
  rule: Rule;
}

export interface RewriteItem {
  sentence: string;
  word: string;
  answers: string[];
  rule: Rule;
}

export interface GapItem {
  before: string;
  hint?: string;
  after: string;
  answers: string[];
  rule?: Rule;
  answerLine?: string;
}

export interface OrderItem {
  words: string[];
  answer: string[];
  end: '.' | '?';
  rule: Rule;
}

export interface GrammarRuleBox {
  title: string;
  formula: string;
  examples: string[];
  wrongHint: string;
  noticeWrongHint: string;
}

export interface LessonGrammar {
  heading: string;
  subtitle: string;
  visual:
    | { kind: 'frequency_scale'; words: readonly string[] }
    | {
        kind: 'past_timeline';
        markers: readonly string[];
        irregulars: readonly [string, string][];
      }
    | {
        kind: 'future_compare';
        markers: readonly string[];
        goingToExample: string;
        arrangementExample: string;
      }
    | {
        kind: 'compare_ladder';
        rows: readonly {
          label: string;
          base: string;
          comparative: string;
          superlative: string;
        }[];
      }
    | {
        kind: 'experience_bridge';
        participles: readonly [string, string, string][];
      }
    | {
        kind: 'modal_scale';
        rows: readonly {
          tag: string;
          forms: string;
          meaning: string;
          example: string;
          tone: 'blue' | 'green' | 'teal' | 'red';
        }[];
      }
    | {
        kind: 'verb_patterns';
        ingVerbs: readonly string[];
        toVerbs: readonly string[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'past_interruption';
        backgroundExample: string;
        eventExample: string;
        whileExample: string;
        whenExample: string;
      }
    | {
        kind: 'first_conditional';
        conditionExample: string;
        resultExample: string;
        flippedExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'present_perfect_time';
        forItems: readonly string[];
        sinceItems: readonly string[];
        statusRows: readonly {
          tag: string;
          placement: string;
          example: string;
          tone: 'blue' | 'green' | 'amber';
        }[];
      }
    | {
        kind: 'quantifiers_scale';
        countableExamples: readonly string[];
        uncountableExamples: readonly string[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'relative_clauses';
        cards: readonly {
          tag: string;
          connector: string;
          example: string;
          note: string;
          tone: 'blue' | 'green' | 'amber';
        }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'past_habits';
        pastExamples: readonly string[];
        presentExample: string;
        singlePastExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'possibility_deduction';
        levels: readonly {
          pct: string;
          tag: string;
          forms: string;
          example: string;
          note: string;
          tone: 'red' | 'blue' | 'green';
        }[];
        watchOut: readonly { bad: string; good: string }[];
      };
  rules: Record<Rule, GrammarRuleBox>;
  notes: readonly { lead: string; body: string }[];
  highlightButton: string;
  highlightRegex: RegExp;
  noticePrompt: string;
  notice: readonly NoticeItem[];
}

export interface LessonExercises {
  rewriteTitle: string;
  rewriteHint: string;
  rewrite: readonly RewriteItem[];
  verbFormTitle: string;
  verbFormHint: string;
  verbForm: readonly GapItem[];
  questionsTitle: string;
  questionsHint: string;
  questionsWrongHint: string;
  questions: readonly GapItem[];
  wordBank: readonly string[];
  vocabGaps: readonly GapItem[];
  pickSentence: readonly PickSentenceItem[];
  order: readonly OrderItem[];
}

export interface LessonAiTask {
  heading: string;
  topicTitle: string;
  goalSummary: string;
  openingMessage: string;
  openingAudio: string;
  prompt: string;
  intent: Intent;
  placeholder: string;
  grammarRequirement: string;
  vocabRequirement: string;
  grammarGoalLabel: string;
  vocabGoalLabel: string;
  turnsTarget: number;
  maxTurns: number;
  targetCountLabel: string;
  ideas: readonly string[];
  example: string;
}

export interface LessonDefinition {
  id: LessonId;
  day: number;
  title: string;
  cardSubtitle: string;
  grammarTopic: string;
  vocabLead: string;
  minutes: number;
  sections: readonly [string, string, string, string, string];
  sectionMinutes: readonly [number, number, number, number, number];
  vocab: readonly VocabItem[];
  match: readonly string[];
  matchMeaningOrder: readonly string[];
  text: readonly TextPart[];
  helpfulWords: readonly HelpfulWord[];
  trueFalse: readonly TrueFalseItem[];
  choice: readonly ChoiceItem[];
  grammar: LessonGrammar;
  exercises: LessonExercises;
  aiTask: LessonAiTask;
}
