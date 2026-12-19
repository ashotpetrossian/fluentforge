import type { Lens } from '@fluentforge/curriculum';
import { ConceptScene } from './scenes';
import { XRayText } from './XRayText';
import { speakText } from '../lib/tts';

export function ConceptLensCard({ lens, compact = false }: { lens: Lens; compact?: boolean }) {
  return (
    <article className="ff-card ff-stack-sm" data-testid={`lens-card-${lens.id}`}>
      {!compact && (
        <div className="ff-scene-frame">
          <ConceptScene scene={lens.scene} title={lens.title} />
        </div>
      )}

      <div className="ff-row-between">
        <div className="ff-row" style={{ gap: 8 }}>
          <h3>{lens.title}</h3>
          <span className="ff-badge ff-badge-indigo">{lens.category.replace('_', ' ')}</span>
          {lens.ipa && <span className="ff-mono ff-muted">{lens.ipa}</span>}
        </div>
        <button type="button" className="ff-btn ff-btn-sm" onClick={() => void speakText(`${lens.repair}. ${lens.example}`)}>
          Listen
        </button>
      </div>

      <p style={{ fontSize: '0.94rem', color: 'var(--ff-ink)' }}>{lens.rule}</p>

      <div className="ff-contrast-box">
        <div className="ff-contrast-wrong">
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--ff-coral)', marginBottom: 3, letterSpacing: '0.05em' }}>
            COMMON SLIP
          </div>
          <XRayText text={lens.fossil} />
        </div>
        <div className="ff-contrast-right">
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--ff-emerald)', marginBottom: 3, letterSpacing: '0.05em' }}>
            NATURAL ENGLISH
          </div>
          <span style={{ fontWeight: 600 }}>{lens.repair}</span>
        </div>
      </div>

      <p className="ff-muted" style={{ fontSize: '0.88rem', borderTop: '1px solid var(--ff-border)', paddingTop: 8 }}>
        <strong>In context:</strong> {lens.example}
      </p>
    </article>
  );
}
