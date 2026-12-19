import { useState } from 'react';
import { Link } from 'react-router-dom';

export function ApiKeySetupGuide() {
  return (
    <div className="ff-card-subtle ff-stack-sm" style={{ fontSize: '0.86rem' }} data-testid="api-key-guide">
      <strong>How to Get Your Free Gemini API Key (2 Minutes)</strong>
      <p className="ff-muted">
        No paid plan or mobile app is required. Any regular Google account works on the free tier:
      </p>
      <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <li>
          Open{' '}
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--ff-indigo)', fontWeight: 600 }}
          >
            Google AI Studio (aistudio.google.com/apikey)
          </a>
          .
        </li>
        <li>Sign in with your Google account and click <strong>Create API key</strong>.</li>
        <li>
          Copy the key value (usually starts with <span className="ff-mono">AIza…</span> or{' '}
          <span className="ff-mono">AQ.…</span>).
        </li>
        <li>
          Paste it in <strong>Settings</strong>, click <strong>Save Key</strong>, then click{' '}
          <strong>Test AI Coach Live</strong>.
        </li>
      </ol>
    </div>
  );
}

export interface AiCoachingWarningBannerProps {
  context: 'writing' | 'speaking' | 'live';
}

export function AiCoachingWarningBanner({ context }: AiCoachingWarningBannerProps) {
  const [showGuide, setShowGuide] = useState(false);

  const detail =
    context === 'live'
      ? 'Live voice chat requires a free Google AI Studio key in Settings.'
      : context === 'speaking'
        ? 'Offline mode active — add a free Gemini key in Settings for live speech transcription & AI feedback.'
        : 'Offline mode active — instant grammar tips work now; add a free Gemini key in Settings for full AI coaching.';

  return (
    <div className="ff-banner ff-banner-info ff-stack-sm" role="status" data-testid="ai-key-warning">
      <div className="ff-row-between" style={{ gap: 10 }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--ff-muted)' }}>{detail}</span>
        <div className="ff-row" style={{ flexShrink: 0, gap: 6 }}>
          <button
            type="button"
            className="ff-btn ff-btn-ghost ff-btn-sm"
            onClick={() => setShowGuide((prev) => !prev)}
            data-testid="ai-key-guide-toggle"
          >
            {showGuide ? 'Hide Steps' : 'How?'}
          </button>
          <Link to="/settings" className="ff-btn ff-btn-sm" data-testid="ai-key-settings-link">
            Add Free Key
          </Link>
        </div>
      </div>
      {showGuide && <ApiKeySetupGuide />}
    </div>
  );
}
