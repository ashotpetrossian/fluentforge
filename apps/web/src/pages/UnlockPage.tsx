import { useState, type FormEvent } from 'react';
import { errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';

export function UnlockPage({ onSwitchLearner }: { onSwitchLearner?: () => void } = {}) {
  const { unlock } = useApp();
  const [passphrase, setPassphrase] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!passphrase.trim()) {
      setError('Enter your passphrase to unlock FluentForge.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await unlock(passphrase);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ff-auth-wrap">
      <form className="ff-card ff-stack" style={{ width: '100%', maxWidth: 440 }} onSubmit={(e) => void handleSubmit(e)}>
        <div className="ff-row" style={{ gap: 10 }}>
          <span className="ff-brand-mark" aria-hidden="true">
            FF
          </span>
          <div>
            <span className="ff-kicker" style={{ marginBottom: 0 }}>
              Localhost Session Locked
            </span>
            <h1>Unlock FluentForge</h1>
          </div>
        </div>

        <p className="ff-muted">
          Enter your profile passphrase to unlock your local session and resume your FluentForge coursebook.
        </p>

        <div>
          <label className="ff-label" htmlFor="ff-unlock-passphrase">
            Passphrase
          </label>
          <input
            id="ff-unlock-passphrase"
            type="password"
            className="ff-input"
            autoComplete="current-password"
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            placeholder="Enter passphrase"
            data-testid="unlock-passphrase"
          />
        </div>

        {error && <div className="ff-banner ff-banner-error">{error}</div>}

        <div className="ff-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <button type="submit" className="ff-btn ff-btn-primary" disabled={submitting} data-testid="unlock-submit">
            {submitting ? 'Unlocking…' : 'Unlock Workspace'}
          </button>
          {onSwitchLearner && (
            <button
              type="button"
              className="ff-btn"
              onClick={onSwitchLearner}
              data-testid="unlock-switch-learner"
            >
              Switch Learner
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
