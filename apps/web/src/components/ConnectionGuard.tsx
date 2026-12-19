import { useCallback, useEffect, useRef, useState } from 'react';
import { getLastSavedAt, registerConnectionChecker, setOnline } from '../lib/connection';

const PING_EVERY_MS = 4000;
const PING_TIMEOUT_MS = 2500;

/**
 * Pings the local FluentForge server. If it stops (Ctrl + C, crash, laptop sleep),
 * a full-page notice covers the app so no one keeps working on answers that cannot be saved.
 */
export function ConnectionGuard() {
  const [down, setDown] = useState(false);
  const [checking, setChecking] = useState(false);
  const busy = useRef(false);

  const ping = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const ctrl = new AbortController();
    const t = window.setTimeout(() => ctrl.abort(), PING_TIMEOUT_MS);
    try {
      const res = await fetch('/api/health', { cache: 'no-store', signal: ctrl.signal });
      const ok = res.ok || res.status === 429;
      setDown(!ok);
      setOnline(ok);
    } catch {
      setDown(true);
      setOnline(false);
    } finally {
      window.clearTimeout(t);
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    registerConnectionChecker(() => void ping());
    const id = window.setInterval(() => void ping(), PING_EVERY_MS);
    return () => {
      window.clearInterval(id);
      registerConnectionChecker(null);
    };
  }, [ping]);

  if (!down) return null;

  const saved = getLastSavedAt();
  const retry = async () => {
    setChecking(true);
    await ping();
    setChecking(false);
  };

  return (
    <div className="ff-conn-overlay" role="alertdialog" aria-modal="true" aria-labelledby="ff-conn-title" data-testid="connection-lost">
      <div className="ff-conn-card">
        <h2 id="ff-conn-title">FluentForge has stopped</h2>
        <p>
          {saved
            ? `Everything up to your last saved answer (${saved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}) is safe on this laptop.`
            : 'Your saved progress is safe on this laptop.'}{' '}
          Nothing new can be saved until FluentForge is running again.
        </p>
        <ol>
          <li>Open a terminal in the FluentForge folder.</li>
          <li>
            Run <code>npm start</code> (or <code>npm.cmd start</code> in Windows PowerShell).
          </li>
          <li>Press Retry. You will continue exactly where you stopped.</li>
        </ol>
        <button type="button" className="ff-btn ff-btn-primary" onClick={() => void retry()} disabled={checking} data-testid="connection-retry">
          {checking ? 'Checking…' : 'Retry'}
        </button>
      </div>
    </div>
  );
}
