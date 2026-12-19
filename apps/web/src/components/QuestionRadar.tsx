import type { Intent } from '@fluentforge/curriculum';
import { INTENT_LABELS } from '../lib/format';
import { findSignal, INTENT_FRAMES } from '../lib/radar';

export function QuestionRadar({
  prompt,
  intent,
  showFrame = true,
}: {
  prompt: string;
  intent: Intent;
  showFrame?: boolean;
}) {
  const signal = findSignal(prompt);
  const frame = INTENT_FRAMES[intent];

  return (
    <div className="ff-radar-box ff-stack-sm" data-testid="question-radar">
      <div className="ff-row-between">
        <span className="ff-kicker" style={{ marginBottom: 0 }}>
          Question Radar
        </span>
        <span className="ff-badge ff-badge-indigo">{INTENT_LABELS[intent]}</span>
      </div>

      <p style={{ fontSize: '1.03rem', fontWeight: 600, color: 'var(--ff-ink)' }}>
        {signal ? (
          <>
            {prompt.slice(0, signal.start)}
            <mark className="ff-radar-signal">{prompt.slice(signal.start, signal.end)}</mark>
            {prompt.slice(signal.end)}
          </>
        ) : (
          prompt
        )}
      </p>

      {showFrame && (
        <div className="ff-row" style={{ fontSize: '0.84rem', color: 'var(--ff-muted)', gap: '6px 14px' }}>
          <span>
            <strong style={{ color: 'var(--ff-ink)' }}>Target frame:</strong> {frame.tense}
          </span>
          <span>
            <strong style={{ color: 'var(--ff-ink)' }}>Starter:</strong>{' '}
            <span className="ff-mono" style={{ color: 'var(--ff-indigo)' }}>
              {frame.starter}
            </span>
          </span>
          <span>{frame.tip}</span>
        </div>
      )}
    </div>
  );
}
