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
      }
    | {
        kind: 'state_action';
        routineExample: string;
        tempExample: string;
        stateVerbs: readonly string[];
        stateExample: string;
        dualPairs: readonly { state: string; action: string }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'articles_map';
        cards: readonly {
          tag: string;
          forms: string;
          example: string;
          note: string;
          tone: 'blue' | 'green' | 'amber';
        }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'passive_voice';
        activeExample: string;
        passiveExample: string;
        presentFormula: string;
        presentExample: string;
        pastFormula: string;
        pastExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'second_conditional';
        firstExample: string;
        secondExample: string;
        wereExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'connectors_flow';
        contrastExample: string;
        howeverExample: string;
        reasonExample: string;
        resultExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'indirect_questions';
        directWh: string;
        indirectWh: string;
        whFormula: string;
        yesNoFormula: string;
        yesNoExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'question_tags';
        posTagExample: string;
        negTagExample: string;
        specialTags: string;
        soExample: string;
        neitherExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'past_perfect_timeline';
        earlierLabel: string;
        earlierExample: string;
        laterLabel: string;
        laterExample: string;
        markers: readonly string[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'reported_speech_shift';
        shifts: readonly { direct: string; reported: string }[];
        questionExample: string;
        requestExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'perf_cont_vs_simple';
        contLabel: string;
        contFormula: string;
        contExample: string;
        simpleLabel: string;
        simpleFormula: string;
        simpleExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'phrasal_verbs_split';
        separableExamples: readonly string[];
        inseparableExamples: readonly string[];
        pronounRule: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'ed_ing_modifiers';
        pairs: readonly [string, string][];
        gradableNote: string;
        extremeNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'ability_time_matrix';
        rows: readonly { time: string; general: string; specific: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'b1_narrative_layers';
        layers: readonly { step: string; tense: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'past_modals_scale';
        deductionRows: readonly { pct: string; form: string; example: string; tone: 'green' | 'blue' | 'red' }[];
        regretExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'third_conditional_bridge';
        ifPart: string;
        resultPart: string;
        fullExample: string;
        contrastSecond: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'wish_timeline_map';
        presentWish: string;
        couldWish: string;
        pastWish: string;
        pastNegWish: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'non_defining_relatives';
        commaWhoExample: string;
        commaWhichExample: string;
        whoseExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'causative_vs_reflexive';
        proFormula: string;
        proExample: string;
        diyFormula: string;
        diyExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'verb_meaning_split';
        rows: readonly { verb: string; ingMeaning: string; toMeaning: string }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'future_cont_vs_perf';
        contTime: string;
        contExample: string;
        perfTime: string;
        perfExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'despite_unless_incase';
        despiteExample: string;
        althoughExample: string;
        unlessExample: string;
        inCaseExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'used_to_trio';
        cards: readonly { tag: string; formula: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'so_such_result';
        soFormula: string;
        soExample: string;
        suchFormula: string;
        suchExample: string;
        tooEnoughExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'double_comparatives';
        doubleExample: string;
        asAsExample: string;
        modifierExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'had_better_would_rather';
        betterExample: string;
        betterNegExample: string;
        ratherExample: string;
        preferExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'extended_passive_map';
        rows: readonly { label: string; formula: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'cleft_emphasis_map';
        whatFormula: string;
        whatExample: string;
        itFormula: string;
        itExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'future_time_clauses';
        markers: readonly string[];
        timeClauseExample: string;
        mainClauseExample: string;
        fullExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'indefinite_pronouns_grid';
        rows: readonly { prefix: string; person: string; thing: string; place: string; tone: 'blue' | 'green' | 'amber' }[];
        singularNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'both_either_neither';
        cards: readonly { pair: string; meaning: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'time_prepositions_map';
        groups: readonly { label: string; forms: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'adverbs_tricky_pairs';
        pairs: readonly { adj: string; adv: string; note: string }[];
        positionExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'zero_vs_first_cond';
        zeroFormula: string;
        zeroExample: string;
        firstFormula: string;
        firstExample: string;
        whenVsIfNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'reference_words_map';
        oneExample: string;
        onesExample: string;
        anotherExample: string;
        otherExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'make_vs_do_collocations';
        makeItems: readonly string[];
        doItems: readonly string[];
        extraNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'adj_preposition_map';
        groups: readonly { prep: string; examples: readonly string[]; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'verb_preposition_map';
        pairs: readonly { verbPrep: string; example: string }[];
        ingNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'place_movement_preps';
        staticRows: readonly { prep: string; rule: string; example: string }[];
        movementArrows: readonly { prep: string; cue: string }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'tricky_verb_objects';
        toVerbsExample: string;
        suggestExample: string;
        pairContrasts: readonly { left: string; right: string }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'whole_group_determiners';
        cards: readonly { tag: string; pattern: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'polite_requests_scale';
        levels: readonly { toneLabel: string; frame: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'purpose_result_linkers';
        rows: readonly { role: string; linkers: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'opinions_softening_map';
        shareFrames: readonly string[];
        disagreeFrames: readonly string[];
        softenerNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'weighing_options_scale';
        leftSide: string;
        rightSide: string;
        worthExample: string;
        insteadExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'numbers_trends_chart';
        multiplierExample: string;
        approxExample: string;
        trendExample: string;
        freqExample: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'clarifying_problems_flow';
        steps: readonly { label: string; frame: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'social_phrasal_verbs';
        pairs: readonly { verb: string; meaning: string; example: string }[];
        ingNote: string;
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'storytelling_discourse_markers';
        markers: readonly { phrase: string; job: string; example: string }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'tense_mixing_lab';
        lanes: readonly { time: string; tense: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'travel_scenario_toolkit';
        cards: readonly { situation: string; grammar: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'work_study_toolkit';
        cards: readonly { step: string; grammar: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'health_habits_toolkit';
        cards: readonly { goal: string; grammar: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'culture_reviews_toolkit';
        cards: readonly { angle: string; grammar: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'b1_detox_clinic';
        clusters: readonly { area: string; traps: readonly string[]; tone: 'blue' | 'green' | 'amber' }[];
        watchOut: readonly { bad: string; good: string }[];
      }
    | {
        kind: 'b1_graduation_arc';
        chapters: readonly { stage: string; tenses: string; example: string; tone: 'blue' | 'green' | 'amber' }[];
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
