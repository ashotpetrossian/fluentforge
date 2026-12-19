import { useState } from 'react';
import type { Lab, Mistake } from '@fluentforge/curriculum';
import { speakText } from '../lib/tts';
import { sfx } from '../audio/procedural-sfx';
import { IconCheck, IconVolumeOn } from '../components/Icons';

type GrammarTool = 'timeline' | 'magnet' | 'spotlight';

interface TimelinePoint {
  label: string;
  position: number; // -1..1
  example: string;
}

const DEFAULT_TIMELINE: TimelinePoint[] = [
  { label: 'Past Simple (finished)', position: -0.85, example: 'Last autumn, we took a night train across Portugal.' },
  { label: 'Present Perfect (since / so far)', position: -0.3, example: 'I have lived in this neighborhood since 2022.' },
  { label: 'Present Simple (routine)', position: 0, example: 'Every morning, I brew black coffee and walk through the park.' },
  { label: 'Present Continuous (now)', position: 0.2, example: 'This week, I am taking an evening photography class.' },
  { label: 'Future (going to / will)', position: 0.75, example: 'Next summer, I am going to hike in the Scottish Highlands.' },
  { label: 'Hypothetical (would + verb)', position: 0.95, example: 'If I lived by the ocean, I would swim every morning.' },
];

interface VerbPair {
  verb: string;
  pattern: 'ing' | 'to';
  sample: string;
}

const VERB_PAIRS: readonly VerbPair[] = [
  { verb: 'like', pattern: 'ing', sample: 'In my free time, I like reading mystery novels.' },
  { verb: 'enjoy', pattern: 'ing', sample: 'I enjoy visiting quiet cafés on Sunday mornings.' },
  { verb: 'mind', pattern: 'ing', sample: 'Would you mind opening the window a little?' },
  { verb: 'finish', pattern: 'ing', sample: 'She finished editing the short film before dinner.' },
  { verb: 'look forward to', pattern: 'ing', sample: 'I look forward to seeing you in Lisbon next month.' },
  { verb: 'want', pattern: 'to', sample: 'I want to speak English naturally when I travel.' },
  { verb: 'choose', pattern: 'to', sample: 'I would choose to live near the mountains.' },
  { verb: 'plan', pattern: 'to', sample: 'We plan to visit three museums this weekend.' },
  { verb: 'decide', pattern: 'to', sample: 'He decided to learn acoustic guitar this winter.' },
  { verb: 'would like', pattern: 'to', sample: 'I would like to order a cappuccino and a croissant.' },
];

const QUICK_RULES = [
  {
    title: 'Talking about your job: “work as a …”',
    wrong: 'I work at graphic designer.',
    right: 'I work as a graphic designer.',
    rule: 'Use “work as a + job”, and “work for / at + company or studio”.',
  },
  {
    title: 'Everyday places without “a” or “the”',
    wrong: 'I watch a TV and go to the work.',
    right: 'I watch TV and go to work.',
    rule: 'Skip “a/the” in common phrases: watch TV, go to work, at home, have dinner.',
  },
  {
    title: 'Time & place: in / on / at',
    wrong: 'We met in Monday at Lisbon on 2024.',
    right: 'We met on Monday in Lisbon in 2024.',
    rule: 'in + months, years, cities · on + days, dates · at + clock times.',
  },
  {
    title: 'Natural questions: Are you vs Do you',
    wrong: 'Do you are ready to leave?',
    right: 'Are you ready to leave?',
    rule: 'Use Are/Is with adjectives and places; use Do/Does with action verbs.',
  },
];

function initialTool(lab?: Lab): GrammarTool {
  if (lab?.tool === 'timeline' || lab?.tool === 'magnet' || lab?.tool === 'spotlight') return lab.tool;
  return 'timeline';
}

export function VisualGrammarStudio({
  lab,
  day,
  onDrillProgress,
}: {
  lab?: Lab;
  day?: number;
  onDrillProgress?: (correct: number, total: number, mistakes: Mistake[]) => void;
}) {
  const [tool, setTool] = useState<GrammarTool>(() => initialTool(lab));
  const timelinePoints = lab?.timeline && lab.timeline.length > 0 ? lab.timeline : DEFAULT_TIMELINE;
  const [scrubPos, setScrubPos] = useState<number>(timelinePoints[0]?.position ?? 0);

  // Verb pattern sandbox state
  const [selectedVerb, setSelectedVerb] = useState<VerbPair>(VERB_PAIRS[0]!);
  const [sortedVerbs, setSortedVerbs] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [verbFeedback, setVerbFeedback] = useState<string>('Pick a verb above, then choose whether it takes -ing or to + verb.');

  // Practice check answers
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const closestPoint = timelinePoints.reduce((best, p) =>
    Math.abs(p.position - scrubPos) < Math.abs(best.position - scrubPos) ? p : best,
  );

  const checkVerbPattern = (target: 'ing' | 'to') => {
    const ok = selectedVerb.pattern === target;
    if (ok) {
      sfx.correct();
      setSortedVerbs((prev) => ({ ...prev, [selectedVerb.verb]: 'correct' }));
      setVerbFeedback(`Spot on! "${selectedVerb.verb}" takes ${target === 'ing' ? 'verb + -ing' : 'to + verb'}: ${selectedVerb.sample}`);
    } else {
      sfx.wrong();
      setSortedVerbs((prev) => ({ ...prev, [selectedVerb.verb]: 'wrong' }));
      setVerbFeedback(
        `Try the other side: "${selectedVerb.verb}" uses ${selectedVerb.pattern === 'ing' ? 'verb + -ing' : 'to + verb'} (${selectedVerb.sample})`,
      );
    }
  };

  const selectDrillOption = (itemId: string, opt: string) => {
    if (!lab) return;
    const next = { ...answers, [itemId]: opt };
    setAnswers(next);

    const item = lab.items.find((x) => x.id === itemId);
    if (item) {
      if (opt === item.answer) sfx.correct();
      else sfx.wrong();
    }

    const answered = lab.items.filter((x) => next[x.id] !== undefined);
    const correct = answered.filter((x) => next[x.id] === x.answer).length;
    const mistakes: Mistake[] = answered
      .filter((x) => next[x.id] !== x.answer)
      .map((x) => ({
        wrong: x.prompt.replace('___', next[x.id] ?? ''),
        right: x.prompt.replace('___', x.answer),
        note: x.explanation,
      }));
    onDrillProgress?.(correct, lab.items.length, mistakes);
  };

  return (
    <section className="ff-stack-lg" data-testid="visual-grammar-studio">
      <div className="ff-card ff-stack">
        <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="ff-kicker">Grammar Practice {day ? `· Day ${day}` : ''}</span>
            <h2>{lab?.title ?? 'Visual Grammar Guide'}</h2>
            {lab?.explanation && (
              <p className="ff-muted" style={{ marginTop: 4, maxWidth: '66ch' }}>
                {lab.explanation}
              </p>
            )}
          </div>

          {/* Only show multi-tool switcher when opened standalone in Studios */}
          {!lab && (
            <div className="ff-row">
              <button type="button" className={`ff-tab${tool === 'timeline' ? ' active' : ''}`} onClick={() => setTool('timeline')}>
                Time &amp; Tenses
              </button>
              <button type="button" className={`ff-tab${tool === 'magnet' ? ' active' : ''}`} onClick={() => setTool('magnet')}>
                -ing vs to
              </button>
              <button type="button" className={`ff-tab${tool === 'spotlight' ? ' active' : ''}`} onClick={() => setTool('spotlight')}>
                Quick Rules
              </button>
            </div>
          )}
        </div>

        {tool === 'timeline' && (
          <div className="ff-card-subtle ff-stack">
            <div className="ff-row">
              {timelinePoints.map((pt) => (
                <button
                  key={pt.label}
                  type="button"
                  className={`ff-chip${closestPoint.label === pt.label ? ' active' : ''}`}
                  onClick={() => setScrubPos(pt.position)}
                >
                  {pt.label}
                </button>
              ))}
            </div>

            <div className="ff-card ff-row-between">
              <div className="ff-stack-sm" style={{ gap: 4 }}>
                <span className="ff-badge ff-badge-indigo" style={{ width: 'fit-content' }}>
                  {closestPoint.label}
                </span>
                <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>{closestPoint.example}</p>
              </div>
              <button type="button" className="ff-btn ff-btn-sm" onClick={() => void speakText(closestPoint.example)}>
                <IconVolumeOn size={15} />
                <span>Listen</span>
              </button>
            </div>
          </div>
        )}

        {tool === 'magnet' && (
          <div className="ff-stack">
            <div className="ff-row">
              {VERB_PAIRS.map((v) => {
                const status = sortedVerbs[v.verb];
                return (
                  <button
                    key={v.verb}
                    type="button"
                    className={`ff-chip${selectedVerb.verb === v.verb ? ' active' : ''}`}
                    style={
                      status === 'correct'
                        ? { borderColor: 'var(--ff-emerald)', color: selectedVerb.verb === v.verb ? '#fff' : 'var(--ff-emerald)' }
                        : undefined
                    }
                    onClick={() => setSelectedVerb(v)}
                  >
                    {v.verb}
                    {status === 'correct' && <IconCheck size={14} />}
                  </button>
                );
              })}
            </div>

            <div className="ff-grid-2">
              <button
                type="button"
                className="ff-card ff-stack-sm"
                style={{ borderColor: 'var(--ff-emerald)', background: 'var(--ff-emerald-soft)', textAlign: 'left' }}
                onClick={() => checkVerbPattern('ing')}
              >
                <strong style={{ color: 'var(--ff-emerald)', fontSize: '1.1rem' }}>verb + -ing</strong>
                <span className="ff-muted" style={{ fontSize: '0.86rem' }}>
                  Example: “{selectedVerb.verb} reading / walking”
                </span>
              </button>

              <button
                type="button"
                className="ff-card ff-stack-sm"
                style={{ borderColor: 'var(--ff-cobalt)', background: 'var(--ff-cobalt-soft)', textAlign: 'left' }}
                onClick={() => checkVerbPattern('to')}
              >
                <strong style={{ color: 'var(--ff-cobalt)', fontSize: '1.1rem' }}>to + verb</strong>
                <span className="ff-muted" style={{ fontSize: '0.86rem' }}>
                  Example: “{selectedVerb.verb} to travel / to learn”
                </span>
              </button>
            </div>

            <div className="ff-banner ff-banner-info">{verbFeedback}</div>
          </div>
        )}

        {tool === 'spotlight' && (
          <div className="ff-grid-2">
            {QUICK_RULES.map((card) => (
              <div key={card.title} className="ff-card-subtle ff-stack-sm">
                <strong>{card.title}</strong>
                <div className="ff-contrast-wrong">{card.wrong}</div>
                <div className="ff-contrast-right">{card.right}</div>
                <p className="ff-muted" style={{ fontSize: '0.85rem' }}>
                  {card.rule}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Practice Questions */}
      {lab && lab.items.length > 0 && (
        <div className="ff-card ff-stack">
          <div className="ff-row-between">
            <div>
              <span className="ff-kicker" style={{ marginBottom: 2 }}>
                Quick Check
              </span>
              <h3>Try It Yourself</h3>
            </div>
            <span className="ff-badge ff-badge-indigo ff-mono">
              {Object.keys(answers).length}/{lab.items.length} answered
            </span>
          </div>

          <div className="ff-stack">
            {lab.items.map((item, idx) => {
              const chosen = answers[item.id];
              const isCorrect = chosen === item.answer;
              return (
                <div key={item.id} className="ff-card-subtle ff-stack-sm">
                  <p style={{ fontWeight: 600, fontSize: '0.97rem' }}>
                    {idx + 1}. {item.prompt}
                  </p>
                  <div className="ff-row">
                    {item.options.map((opt) => {
                      const isPicked = chosen === opt;
                      const cls = chosen
                        ? opt === item.answer
                          ? 'ff-option-btn correct'
                          : isPicked
                            ? 'ff-option-btn wrong'
                            : 'ff-option-btn'
                        : 'ff-option-btn';
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          style={{ width: 'auto', minWidth: 120 }}
                          onClick={() => selectDrillOption(item.id, opt)}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && (
                    <p className="ff-muted ff-row" style={{ fontSize: '0.86rem', gap: 6 }}>
                      {isCorrect && <IconCheck size={15} style={{ color: 'var(--ff-emerald)' }} />}
                      <span>
                        <strong style={{ color: isCorrect ? 'var(--ff-emerald)' : 'var(--ff-coral)' }}>
                          {isCorrect ? 'Correct!' : `Natural choice: ${item.answer} —`}
                        </strong>{' '}
                        {item.explanation}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
