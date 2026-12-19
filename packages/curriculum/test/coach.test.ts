import { describe, expect, it } from 'vitest';
import {
  analyzeText,
  ApiKeySchema,
  BASELINE_RESPONSES,
  computeTrackPlan,
  DIAGNOSTIC_PROMPTS,
  LocalDeterministicCoach,
  preflight,
} from '../src';

describe('LocalDeterministicCoach', () => {
  const coach = new LocalDeterministicCoach();

  it('gives a clean score of 100 on fluent B1+ text with zero issues', () => {
    const clean =
      'My name is Maya, and I live in Lisbon. I work as a product manager at a growing company. In my free time, I enjoy reading books and hiking in the mountains.';
    const report = coach.analyze(clean, { intent: 'self_intro' });
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual([]);
    expect(report.score).toBe(100);
    expect(report.corrected).toBe(clean);
  });

  it('detects all Appendix A Q1–Q10 baseline issues cleanly', () => {
    const reports = DIAGNOSTIC_PROMPTS.map((p) => ({
      id: p.id,
      report: analyzeText(BASELINE_RESPONSES[p.id] ?? '', { intent: p.intent, prompt: p.prompt }),
    }));
    const byId = new Map(reports.map((r) => [r.id, r.report]));

    // Q1
    const q1 = byId.get('Q1')!;
    expect(q1.issues.some((i) => i.category === 'spelling' && i.original === 'menager' && i.suggestion === 'manager')).toBe(true);
    expect(q1.issues.some((i) => i.category === 'spelling' && i.original === 'mu' && i.suggestion === 'my')).toBe(true);
    expect(q1.issues.some((i) => i.category === 'capitalization' && i.original === 'i' && i.suggestion === 'I')).toBe(true);
    expect(q1.issues.some((i) => i.category === 'verb_pattern' && i.suggestion === 'like reading')).toBe(true);

    // Q2
    const q2 = byId.get('Q2')!;
    expect(q2.issues.some((i) => i.category === 'capslock' && i.original.includes('iN MY'))).toBe(true);
    expect(q2.issues.some((i) => i.category === 'capitalization' && i.original === 'i')).toBe(true);
    expect(q2.issues.some((i) => i.category === 'spelling' && i.original === 'whatch' && i.suggestion === 'watch')).toBe(true);
    expect(q2.issues.some((i) => i.category === 'article' && i.suggestion === 'watch TV')).toBe(true);

    // Q3 & Q4 skipped → Idea Spark
    const q3 = byId.get('Q3')!;
    expect(q3.skipped).toBe(true);
    expect(q3.ideaSpark?.intent).toBe('present_routine');
    expect(q3.ideaSpark?.cues).toHaveLength(3);

    const q4 = byId.get('Q4')!;
    expect(q4.skipped).toBe(true);
    expect(q4.ideaSpark?.intent).toBe('past_story');
    expect(q4.ideaSpark?.cues).toHaveLength(3);

    // Q5
    const q5 = byId.get('Q5')!;
    expect(q5.issues.some((i) => i.category === 'pronoun' && i.suggestion === 'I am')).toBe(true);
    expect(q5.issues.some((i) => i.category === 'preposition' && i.suggestion === 'working as a')).toBe(true);
    expect(q5.issues.some((i) => i.category === 'spelling' && i.suggestion === 'marketplace')).toBe(true);
    expect(q5.issues.some((i) => i.category === 'spelling' && i.suggestion === 'manager')).toBe(true);
    expect(q5.issues.some((i) => i.category === 'timeframe')).toBe(true);

    // Q6
    const q6 = byId.get('Q6')!;
    expect(q6.issues.some((i) => i.category === 'capitalization' && i.original === 'yes' && i.suggestion === 'Yes')).toBe(true);
    expect(q6.issues.some((i) => i.category === 'spelling' && i.suggestion === 'because')).toBe(true);
    expect(q6.issues.some((i) => i.category === 'spelling' && i.suggestion === 'time')).toBe(true);
    expect(q6.issues.some((i) => i.category === 'spelling' && i.suggestion === 'more')).toBe(true);
    expect(q6.issues.some((i) => i.category === 'spelling' && i.suggestion === 'important')).toBe(true);
    expect(q6.issues.some((i) => (i.category === 'tense' || i.category === 'idiom') && i.suggestion === 'nowadays it is')).toBe(true);

    // Q7
    const q7 = byId.get('Q7')!;
    expect(q7.issues.some((i) => i.category === 'capitalization' && i.original === 'excuse' && i.suggestion === 'Excuse')).toBe(true);
    expect(q7.issues.some((i) => i.category === 'spelling' && i.suggestion === 'change')).toBe(true);
    expect(q7.issues.some((i) => i.category === 'politeness' && i.suggestion === 'Could you change it, please?')).toBe(true);

    // Q8
    const q8 = byId.get('Q8')!;
    expect(q8.issues.some((i) => i.category === 'spelling' && i.suggestion === 'because')).toBe(true);
    expect(q8.issues.some((i) => i.category === 'spelling' && i.suggestion === 'want')).toBe(true);
    expect(q8.issues.some((i) => i.category === 'spelling' && i.suggestion === 'work')).toBe(true);
    expect(q8.issues.some((i) => i.category === 'spelling' && i.original === 'oure' && i.suggestion === 'your')).toBe(true);
    expect(q8.issues.some((i) => i.category === 'perspective' && i.suggestion === 'your company')).toBe(true);
    expect(q8.issues.some((i) => i.category === 'capitalization' && i.original === 'i')).toBe(true);

    // Q9
    const q9 = byId.get('Q9')!;
    expect(q9.issues.some((i) => i.category === 'pronoun' && i.original === 'a' && i.suggestion === 'I')).toBe(true);
    expect(q9.issues.some((i) => i.category === 'spelling' && i.suggestion === 'choose')).toBe(true);
    expect(q9.issues.some((i) => i.category === 'spelling' && i.suggestion === 'Canada')).toBe(true);
    expect(q9.issues.some((i) => i.category === 'spelling' && i.suggestion === 'because')).toBe(true);
    expect(q9.issues.some((i) => i.category === 'verb_pattern' && i.suggestion === 'choose to live')).toBe(true);
    expect(q9.issues.some((i) => i.category === 'modal' && i.suggestion === 'I would choose')).toBe(true);

    // Q10
    const q10 = byId.get('Q10')!;
    expect(q10.issues.some((i) => i.category === 'capitalization' && i.original === 'i')).toBe(true);
    expect(q10.issues.some((i) => i.category === 'spelling' && i.suggestion === 'want')).toBe(true);
    expect(q10.issues.some((i) => i.category === 'verb_pattern' && i.suggestion === 'want to change')).toBe(true);
    expect(q10.issues.some((i) => i.category === 'expansion')).toBe(true);
    expect(q10.expansionCue?.framework).toBe('PREP');
  });

  it('preflight flags instant mechanics and personal fossils without network calls', () => {
    const issues = preflight('iN MY office i whatch a TV as a menager');
    expect(issues.some((i) => i.category === 'capslock')).toBe(true);
    expect(issues.some((i) => i.category === 'capitalization' && i.original === 'i')).toBe(true);
    expect(issues.some((i) => i.category === 'spelling' && i.original === 'whatch')).toBe(true);
    expect(issues.some((i) => i.category === 'spelling' && i.original === 'menager')).toBe(true);
    expect(issues.some((i) => i.category === 'article' && i.suggestion === 'watch TV')).toBe(true);
    expect(coach.analyze('I often stay up late to watch a TV series.', { intent: 'present_routine' }).issues).toEqual([]);
  });
});

describe('computeTrackPlan', () => {
  it('deterministically computes 12 bounded weekWeights, vocabEmphasis, focusOrder, and priorityWeeks', () => {
    const reports = DIAGNOSTIC_PROMPTS.map((p) =>
      analyzeText(BASELINE_RESPONSES[p.id] ?? '', { intent: p.intent, prompt: p.prompt }),
    );
    const profile = { jobTitle: 'Marketplace Manager', interests: ['ecommerce', 'books', 'travel'] };
    const planA = computeTrackPlan(reports, profile);
    const planB = computeTrackPlan(reports, profile);

    expect(planA).toEqual(planB);
    expect(planA.weekWeights).toHaveLength(12);
    for (const w of planA.weekWeights) {
      expect(w).toBeGreaterThanOrEqual(0.5);
      expect(w).toBeLessThanOrEqual(2.0);
    }
    expect(planA.vocabEmphasis).toBe('career');
    expect(planA.focusOrder.length).toBeGreaterThan(0);
    expect(planA.priorityWeeks.length).toBeGreaterThan(0);
    expect(planA.priorityWeeks).toContain(1);
  });
});

describe('ApiKeySchema', () => {
  it('accepts classic AIza keys, modern AQ. dot-format keys, and quoted env snippets, while rejecting spaces', () => {
    const classicFormatSample = ['AIza', 'SyD1234567890abcdefghijk_LMNOP-123'].join('');
    expect(ApiKeySchema.safeParse({ apiKey: classicFormatSample }).success).toBe(true);
    expect(ApiKeySchema.safeParse({ apiKey: 'AQ.Ab8RN6K1234567890abcdefghijklmnop' }).success).toBe(true);
    const cleaned = ApiKeySchema.parse({ apiKey: '  GEMINI_API_KEY="AQ.Ab8RN6K1234567890abcdef"  ' });
    expect(cleaned.apiKey).toBe('AQ.Ab8RN6K1234567890abcdef');
    expect(ApiKeySchema.safeParse({ apiKey: 'My API Key With Spaces' }).success).toBe(false);
    expect(ApiKeySchema.safeParse({ apiKey: 'short' }).success).toBe(false);
  });
});
