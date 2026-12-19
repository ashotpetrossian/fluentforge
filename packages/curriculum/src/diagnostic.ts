/**
 * Day-0 placement diagnostic — the 10 prompts of the Appendix A baseline, plus the verbatim
 * baseline answers used by apps/server/test/baseline-regression.test.ts.
 */
import type { Intent } from './schemas';

export interface DiagnosticPrompt {
  id: `Q${number}`;
  label: string; // short label from Appendix A
  prompt: string; // full question shown to the learner
  intent: Intent;
  /** Recommended answer length for the UI hint. */
  targetSentences: number;
}

export const DIAGNOSTIC_PROMPTS: readonly DiagnosticPrompt[] = [
  { id: 'Q1', label: 'Personal introduction', prompt: 'Please introduce yourself: your name, where you live, your job and your free time.', intent: 'self_intro', targetSentences: 4 },
  { id: 'Q2', label: 'Free-time activities', prompt: 'What do you usually do in your free time?', intent: 'present_routine', targetSentences: 3 },
  { id: 'Q3', label: 'Typical day', prompt: 'Describe a typical day in your life, from morning to evening.', intent: 'present_routine', targetSentences: 4 },
  { id: 'Q4', label: 'Interesting place visited', prompt: 'Tell me about an interesting place you visited. What did you do there?', intent: 'past_story', targetSentences: 4 },
  { id: 'Q5', label: 'Goals for the next five years', prompt: 'What are your goals for the next five years?', intent: 'future_goal', targetSentences: 3 },
  { id: 'Q6', label: 'Importance of English', prompt: 'Do you think English is important nowadays? Why?', intent: 'opinion', targetSentences: 3 },
  { id: 'Q7', label: 'Wrong order at a restaurant', prompt: 'The waiter brings you the wrong order in a restaurant. What do you say?', intent: 'polite_request', targetSentences: 2 },
  { id: 'Q8', label: 'Job interview: Why this company?', prompt: 'Job interview question: Why do you want to work for our company?', intent: 'interview', targetSentences: 3 },
  { id: 'Q9', label: 'Choosing a country to live in', prompt: 'If you could live in any country, which country would you choose and why?', intent: 'hypothetical', targetSentences: 3 },
  { id: 'Q10', label: 'Something to change in life', prompt: 'What is one thing you want to change in your life, and why?', intent: 'future_goal', targetSentences: 3 },
] as const;

/** Synthetic baseline diagnostic responses used by regression tests (do not "fix" the intentional learner errors). */
export const BASELINE_RESPONSES: Readonly<Record<string, string>> = {
  Q1: 'My name is Maya. I live in Lisbon. I am a menager. In mu free time i like read books.',
  Q2: 'iN MY FREE TIME i whatch a TV',
  Q3: '',
  Q4: '',
  Q5: 'a am working at marcetplace menager',
  Q6: 'yes becouse in this taime it was mor importatnt',
  Q7: 'excuse me it is not my order, can you cheange please',
  Q8: 'becouse i wannt to worc at oure company',
  Q9: 'a chosse live in Kanada, becouse the nature is very good for me',
  Q10: 'i whant change my education, nothing',
};
