/** Question Radar: find the time/intent signal inside a prompt and describe the matching frame. */
import type { Intent } from '@fluentforge/curriculum';

const SIGNALS: RegExp[] = [
  /\bin (?:the next )?(?:two|three|five|ten|\d+) years\b/i,
  /\bnext (?:year|month|week|quarter)\b/i,
  /\bin the future\b/i,
  /\bif you (?:could|were|had|lived)\b/i,
  /\bwould you\b/i,
  /\bhave you ever\b/i,
  /\bso far\b/i,
  /\bsince\b/i,
  /\brecently\b/i,
  /\byesterday\b/i,
  /\blast (?:week|weekend|month|year|summer|quarter|time)\b/i,
  /\b\w+ ago\b/i,
  /\bvisited\b/i,
  /\btell me about a time\b/i,
  /\bnowadays\b/i,
  /\bthese days\b/i,
  /\bright now\b/i,
  /\bat the moment\b/i,
  /\busually\b/i,
  /\btypical\b/i,
  /\bevery (?:day|morning|week|evening)\b/i,
  /\bfree time\b/i,
  /\bour company\b/i,
  /\bdo you think\b/i,
  /\bcould you\b/i,
  /\bcompare\b/i,
  /\bhow (?:does|do|is)\b/i,
  /\bwhy\b/i,
  /\bgoals?\b/i,
  /\bwant to change\b/i,
];

export interface SignalSpan {
  start: number;
  end: number;
  text: string;
}

/** Earliest signal phrase in the prompt (longest when tied). */
export function findSignal(prompt: string): SignalSpan | null {
  let best: SignalSpan | null = null;
  for (const re of SIGNALS) {
    const m = re.exec(prompt);
    if (!m) continue;
    const span = { start: m.index, end: m.index + m[0].length, text: m[0] };
    if (!best || span.start < best.start || (span.start === best.start && span.end > best.end)) best = span;
  }
  return best;
}

export interface IntentFrame {
  tense: string;
  starter: string;
  tip: string;
}

export const INTENT_FRAMES: Record<Intent, IntentFrame> = {
  self_intro: { tense: 'Present Simple', starter: 'My name is… I work as a…', tip: 'Name, city, role (as a + job), one detail about free time.' },
  present_routine: { tense: 'Present Simple', starter: 'In the morning, I usually…', tip: 'Habits: usually / every day + verb (-s for he/she).' },
  present_now: { tense: 'Present Continuous', starter: 'These days, I am working on…', tip: 'am / is / are + verb-ing for now and these days.' },
  past_story: { tense: 'Past Simple', starter: 'Last year, I visited…', tip: 'Finished time: visited, went, saw. Add when, who and how it felt.' },
  experience: { tense: 'Present Perfect', starter: 'I have worked on… since…', tip: 'have / has + V3 with ever, never, since, for.' },
  future_goal: { tense: 'Future: going to / will / would like to', starter: 'In five years, I am going to…', tip: 'Do not answer a future question with the present tense.' },
  hypothetical: { tense: 'Second Conditional', starter: 'If I could…, I would choose…', tip: 'If + past, I would + verb. Use would, not will.' },
  opinion: { tense: 'Present Simple + reasons', starter: 'I think … because…', tip: 'Point → Reason → Example → Point (PREP).' },
  polite_request: { tense: 'Polite modals', starter: 'Excuse me, could you…, please?', tip: 'Could you / Would you mind + -ing… Soften with please.' },
  comparison: { tense: 'Comparatives', starter: 'Compared with…, … is much more…', tip: '-er than / more … than / not as … as.' },
  process: { tense: 'Sequence + passive', starter: 'First, the order is checked. Then…', tip: 'First → then → after that → finally.' },
  interview: { tense: 'STAR story', starter: 'I want to work for your company because…', tip: 'Say "your company" to the interviewer — not "our company".' },
};
