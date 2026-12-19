/**
 * Appendix A Verbatim Baseline Diagnostic Regression Suite (SPEC.md Appendix A, Gate 2).
 * Runs LocalDeterministicCoach against all 10 verbatim baseline diagnostic prompts & answers.
 */
import { describe, expect, it } from 'vitest';
import {
  BASELINE_RESPONSES,
  DIAGNOSTIC_PROMPTS,
  LocalDeterministicCoach,
  type CoachReport,
} from '@fluentforge/curriculum';

describe('Appendix A Baseline Diagnostic Regression (Q1–Q10)', () => {
  const coach = new LocalDeterministicCoach();

  function runBaseline(id: `Q${number}`): CoachReport {
    const item = DIAGNOSTIC_PROMPTS.find((p) => p.id === id);
    if (!item) throw new Error(`Missing diagnostic prompt ${id}`);
    const response = BASELINE_RESPONSES[id];
    if (response === undefined) throw new Error(`Missing baseline response ${id}`);
    return coach.analyze(response, { intent: item.intent, prompt: item.prompt });
  }

  it('Q1: Personal introduction — menager→manager, mu→my, i→I, like read→like reading', () => {
    const report = runBaseline('Q1');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'spelling', original: 'menager', suggestion: 'manager', fossilId: 'F01' }),
        expect.objectContaining({ category: 'spelling', original: 'mu', suggestion: 'my' }),
        expect.objectContaining({ category: 'capitalization', original: 'i', suggestion: 'I', fossilId: 'F10' }),
        expect.objectContaining({ category: 'verb_pattern', original: 'like read', suggestion: 'like reading', fossilId: 'F11' }),
      ]),
    );
    expect(report.corrected).toContain('Lisbon');
    expect(report.corrected).toContain('manager');
    expect(report.corrected).toContain('In my free time I like reading books.');
    expect(report.score).toBeGreaterThan(0);
    expect(report.score).toBeLessThan(100);
  });

  it('Q2: Free-time activities — CapsLock burst (iN MY), i→I, whatch→watch, watch a TV→watch TV', () => {
    const report = runBaseline('Q2');
    expect(report.skipped).toBe(false);
    expect(report.issues.some((i) => i.category === 'capslock' && i.original.includes('iN MY'))).toBe(true);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'capitalization', original: 'i', suggestion: 'I', fossilId: 'F10' }),
        expect.objectContaining({ category: 'spelling', original: 'whatch', suggestion: 'watch', fossilId: 'F04' }),
        expect.objectContaining({ category: 'article', suggestion: 'watch TV', fossilId: 'F14' }),
      ]),
    );
    expect(report.corrected).toBe('In my free time I watch TV');
  });

  it('Q3: Typical day (skipped) — triggers Anti-Skip 3-Icon Idea Spark (present_routine)', () => {
    const report = runBaseline('Q3');
    expect(report.skipped).toBe(true);
    expect(report.score).toBe(0);
    expect(report.issues).toEqual(expect.arrayContaining([expect.objectContaining({ category: 'empty' })]));
    expect(report.ideaSpark).toBeDefined();
    expect(report.ideaSpark?.intent).toBe('present_routine');
    expect(report.ideaSpark?.cues).toHaveLength(3);
    expect(report.ideaSpark?.cues.map((c) => c.label)).toEqual(['Morning', 'Office', 'Evening']);
  });

  it('Q4: Interesting place visited (skipped) — triggers Anti-Skip 3-Icon Idea Spark (past_story)', () => {
    const report = runBaseline('Q4');
    expect(report.skipped).toBe(true);
    expect(report.score).toBe(0);
    expect(report.issues).toEqual(expect.arrayContaining([expect.objectContaining({ category: 'empty' })]));
    expect(report.ideaSpark).toBeDefined();
    expect(report.ideaSpark?.intent).toBe('past_story');
    expect(report.ideaSpark?.cues).toHaveLength(3);
  });

  it('Q5: Goals for next five years — a am→I am, working at→working as a, marcetplace, menager, Time-Frame Drift', () => {
    const report = runBaseline('Q5');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'pronoun', original: 'a am', suggestion: 'I am' }),
        expect.objectContaining({ category: 'preposition', original: 'working at', suggestion: 'working as a', fossilId: 'F15' }),
        expect.objectContaining({ category: 'spelling', original: 'marcetplace', suggestion: 'marketplace', fossilId: 'F02' }),
        expect.objectContaining({ category: 'spelling', original: 'menager', suggestion: 'manager', fossilId: 'F01' }),
        expect.objectContaining({ category: 'timeframe' }),
      ]),
    );
    expect(report.corrected).toBe('I am working as a marketplace manager');
  });

  it('Q6: Importance of English — yes→Yes, becouse, taime, mor, importatnt, in this taime it was→nowadays it is', () => {
    const report = runBaseline('Q6');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'capitalization', original: 'yes', suggestion: 'Yes' }),
        expect.objectContaining({ category: 'spelling', original: 'becouse', suggestion: 'because', fossilId: 'F03' }),
        expect.objectContaining({ category: 'spelling', original: 'taime', suggestion: 'time', fossilId: 'F06' }),
        expect.objectContaining({ category: 'spelling', original: 'mor', suggestion: 'more' }),
        expect.objectContaining({ category: 'spelling', original: 'importatnt', suggestion: 'important' }),
      ]),
    );
    expect(
      report.issues.some(
        (i) =>
          (i.category === 'tense' || i.category === 'idiom') &&
          i.original === 'in this taime it was' &&
          i.suggestion === 'nowadays it is',
      ),
    ).toBe(true);
    expect(report.corrected).toContain('Yes because nowadays it is more important');
  });

  it('Q7: Wrong order at restaurant — excuse→Excuse, cheange→change, natural politeness upgrade', () => {
    const report = runBaseline('Q7');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'capitalization', original: 'excuse', suggestion: 'Excuse' }),
        expect.objectContaining({ category: 'spelling', original: 'cheange', suggestion: 'change', fossilId: 'F07' }),
        expect.objectContaining({ category: 'politeness', suggestion: 'Could you change it, please?' }),
      ]),
    );
    expect(report.corrected).toContain('Excuse me');
    expect(report.corrected).toContain('Could you change it, please?');
  });

  it('Q8: Job interview — becouse, wannt, worc, oure→your, i→I, perspective our→your company', () => {
    const report = runBaseline('Q8');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'spelling', original: 'becouse', suggestion: 'because', fossilId: 'F03' }),
        expect.objectContaining({ category: 'capitalization', original: 'i', suggestion: 'I', fossilId: 'F10' }),
        expect.objectContaining({ category: 'spelling', original: 'wannt', suggestion: 'want' }),
        expect.objectContaining({ category: 'spelling', original: 'worc', suggestion: 'work', fossilId: 'F08' }),
        expect.objectContaining({ category: 'spelling', original: 'oure', suggestion: 'your' }),
        expect.objectContaining({ category: 'perspective', suggestion: 'your company' }),
      ]),
    );
    expect(report.corrected).toBe('Because I want to work at your company');
  });

  it('Q9: Choosing a country — a→I, chosse, Kanada, becouse, choose live→choose to live, hypothetical modal', () => {
    const report = runBaseline('Q9');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'pronoun', original: 'a', suggestion: 'I' }),
        expect.objectContaining({ category: 'spelling', original: 'chosse', suggestion: 'choose' }),
        expect.objectContaining({ category: 'spelling', original: 'Kanada', suggestion: 'Canada', fossilId: 'F09' }),
        expect.objectContaining({ category: 'spelling', original: 'becouse', suggestion: 'because', fossilId: 'F03' }),
        expect.objectContaining({ category: 'verb_pattern', suggestion: 'choose to live', fossilId: 'F12' }),
        expect.objectContaining({ category: 'modal', suggestion: 'I would choose' }),
      ]),
    );
    expect(report.corrected).toContain('I would choose to live in Canada, because');
  });

  it('Q10: Something to change — i→I, whant→want, want change→want to change, PREP expansion cue', () => {
    const report = runBaseline('Q10');
    expect(report.skipped).toBe(false);
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ category: 'capitalization', original: 'i', suggestion: 'I', fossilId: 'F10' }),
        expect.objectContaining({ category: 'spelling', original: 'whant', suggestion: 'want', fossilId: 'F05' }),
        expect.objectContaining({ category: 'verb_pattern', suggestion: 'want to change', fossilId: 'F13' }),
        expect.objectContaining({ category: 'expansion' }),
      ]),
    );
    expect(report.expansionCue?.framework).toBe('PREP');
    expect(report.expansionCue?.steps).toHaveLength(4);
    expect(report.corrected).toContain('I want to change my education');
  });
});
