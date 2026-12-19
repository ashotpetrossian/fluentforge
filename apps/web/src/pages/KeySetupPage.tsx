import { useState, type FormEvent } from 'react';
import type { ApiKeyTestResponse } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { IconArrowRight, IconBook, IconCheck, IconShield } from '../components/Icons';

/**
 * First-start gate (KEY-01): FluentForge needs a free Gemini key for the AI coach and lesson voices.
 * Shown until a key is saved and passes a live test. The key is shared by every learner on this laptop,
 * so this screen appears only once per laptop.
 */
export function KeySetupPage() {
  const { profile, refreshQuota } = useApp();
  const [key, setKey] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [test, setTest] = useState<ApiKeyTestResponse | null>(null);
  const [continuing, setContinuing] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = key.trim();
    if (!cleaned) {
      setError('Paste your key from Google AI Studio first.');
      return;
    }
    setBusy(true);
    setError(null);
    setTest(null);
    try {
      await api.saveApiKey(cleaned);
      const result = await api.testApiKey().catch((err: unknown) => ({ ok: false, message: errorMessage(err) }) as ApiKeyTestResponse);
      if (!result.ok) {
        // Never leave an unverified/broken key persisted (prevents refresh from bypassing KEY-01)
        await api.deleteApiKey().catch(() => {});
      } else {
        setKey('');
      }
      setTest(result);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const continueToCourse = async () => {
    setContinuing(true);
    await refreshQuota();
    setContinuing(false);
  };

  return (
    <div className="ff-auth-wrap" data-testid="key-setup-page">
      <header className="ff-cloth-masthead">
        <div className="ff-cloth-masthead-inner">
          <div className="ff-cloth-brand">
            <span className="ff-cloth-mark" aria-hidden="true">
              <IconBook size={18} />
            </span>
            <div>
              <div className="ff-cloth-title">FluentForge</div>
              <div className="ff-cloth-sub">One-time setup</div>
            </div>
          </div>
        </div>
      </header>

      <div className="ffk-wrap">
        <h1 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.1rem)', letterSpacing: '-0.03em' }}>
          {profile?.displayName ? `${profile.displayName}, connect your free AI coach` : 'Connect your free AI coach'}
        </h1>
        <p className="ff-muted" style={{ marginTop: 6, maxWidth: '62ch', lineHeight: 1.6 }}>
          FluentForge uses Google’s free Gemini AI to read your writing, give you feedback, and voice the lessons. You need a free key. It takes about 2
          minutes, costs nothing, and you only do it once for this laptop.
        </p>

        <ol className="ffk-steps" style={{ marginTop: 24 }}>
          <li className="ffk-step">
            <span className="ffk-step-num">1</span>
            <div>
              <strong>Open Google AI Studio</strong>
              <div className="ff-muted">
                Go to{' '}
                <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ff-cloth)', fontWeight: 600 }}>
                  aistudio.google.com/apikey
                </a>{' '}
                in your browser. You don’t need the Gemini app or a credit card.
              </div>
            </div>
          </li>
          <li className="ffk-step">
            <span className="ffk-step-num">2</span>
            <div>
              <strong>Sign in and create a key</strong>
              <div className="ff-muted">
                Sign in with any Google account and click <strong>Create API key</strong>. If it asks, choose or create a free project.
              </div>
            </div>
          </li>
          <li className="ffk-step">
            <span className="ffk-step-num">3</span>
            <div>
              <strong>Copy the key</strong>
              <div className="ff-muted">
                It is a long code that usually starts with <span className="ff-mono">AIza</span> or <span className="ff-mono">AQ.</span> Keep it private.
              </div>
            </div>
          </li>
          <li className="ffk-step" style={{ borderBottom: 'none' }}>
            <span className="ffk-step-num">4</span>
            <div style={{ minWidth: 0 }}>
              <strong>Paste it here</strong>
              <form onSubmit={(e) => void submit(e)} className="ffl-row" style={{ marginTop: 10 }}>
                <label htmlFor="ffk-key" className="ff-sr-only">
                  Gemini API key
                </label>
                <input
                  id="ffk-key"
                  type={show ? 'text' : 'password'}
                  className="ff-input"
                  style={{ flex: '1 1 280px' }}
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder="Paste your Gemini API key"
                  autoComplete="off"
                  spellCheck={false}
                  data-testid="key-setup-input"
                />
                <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShow((v) => !v)}>
                  {show ? 'Hide' : 'Show'}
                </button>
                <button type="submit" className="ff-btn ff-btn-primary" disabled={busy || !key.trim()} data-testid="key-setup-save">
                  {busy ? 'Saving and testing…' : 'Save and test'}
                </button>
              </form>
              <div className="ff-muted ffl-row" style={{ fontSize: '0.84rem', marginTop: 8, gap: 6 }}>
                <IconShield size={14} /> Your key is saved encrypted on this laptop only and is shared by every learner here.
              </div>
            </div>
          </li>
        </ol>

        {error && (
          <div className="ff-banner ff-banner-error" style={{ marginTop: 12 }} data-testid="key-setup-error">
            {error}
          </div>
        )}

        {test && test.ok && (
          <div className="ff-banner ff-banner-success ff-stack-sm" style={{ marginTop: 12 }} data-testid="key-setup-success">
            <div className="ffl-row" style={{ gap: 8 }}>
              <IconCheck size={17} />
              <strong>Your AI coach is connected.</strong>
            </div>
            {test.reply && <div>Your coach says: “{test.reply}”</div>}
            <div>
              <button type="button" className="ff-btn ff-btn-primary" onClick={() => void continueToCourse()} disabled={continuing} data-testid="key-setup-continue">
                <span>Continue to my course</span>
                <IconArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {test && !test.ok && (
          <div className="ff-banner ff-banner-warn ff-stack-sm" style={{ marginTop: 12 }} data-testid="key-setup-test-failed">
            <strong>That key did not pass the live test, so it was not saved.</strong>
            <div>{test.message}</div>
            <div>Check that you copied the whole key from Google AI Studio, then paste it again and press Save and test.</div>
          </div>
        )}
      </div>
    </div>
  );
}
