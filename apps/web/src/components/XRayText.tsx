import type { WordCard } from '@fluentforge/curriculum';
import { parseStress, parseStrike } from '../lib/xray';
import { speakText } from '../lib/tts';

/** Renders combining strikethrough text (e.g. "w̶h̶atch → watch") cleanly in coral monospace. */
export function XRayText({ text, className }: { text: string; className?: string }) {
  const runs = parseStrike(text);
  return (
    <span className={`ff-mono ${className ?? ''}`.trim()}>
      {runs.map((run, idx) =>
        run.struck ? (
          <span key={idx} className="ff-xray-struck">
            {run.text}
          </span>
        ) : (
          <span key={idx}>{run.text}</span>
        ),
      )}
    </span>
  );
}

/** Renders a single word card with General American IPA, syllable blocks, and stress weight dots. */
export function WordStressRow({
  card,
  activeSyllableIndex = -1,
}: {
  card: WordCard;
  activeSyllableIndex?: number;
}) {
  const stressed = parseStress(card.stress);
  return (
    <div className="ff-card-subtle ff-row-between">
      <div className="ff-stack-sm" style={{ gap: 6 }}>
        <div className="ff-row">
          <strong style={{ fontSize: '1.05rem' }}>{card.word}</strong>
          <span className="ff-mono ff-muted" style={{ fontSize: '0.88rem' }}>
            {card.ipa}
          </span>
          <span className="ff-mono" style={{ color: 'var(--ff-indigo)', fontSize: '0.9rem' }}>
            {card.stress}
          </span>
        </div>
        <div className="ff-row" style={{ gap: 6 }}>
          {card.syllables.map((syl, i) => {
            const isStressed = stressed[i] ?? false;
            const isActive = activeSyllableIndex === i;
            return (
              <span
                key={`${card.word}-${i}`}
                className={`ff-stress-pill${isStressed ? ' stressed' : ''}${isActive ? ' active-beat' : ''}`}
              >
                <span style={{ fontSize: '0.78rem', color: isStressed ? 'var(--ff-indigo)' : 'var(--ff-muted)' }}>
                  {isStressed ? '●' : '·'}
                </span>
                <span className="ff-mono" style={{ fontSize: '0.86rem' }}>
                  {isStressed ? syl.toUpperCase() : syl}
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <button type="button" className="ff-btn ff-btn-sm" onClick={() => void speakText(card.word)}>
        Listen
      </button>
    </div>
  );
}
