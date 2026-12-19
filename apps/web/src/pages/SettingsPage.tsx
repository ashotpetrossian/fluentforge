import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { ApiKeyTestResponse, SettingsResponse, Track } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/Modal';
import { ApiKeySetupGuide } from '../components/ApiKeyGuide';
import { IconArrowRight, IconCheck, IconSpark } from '../components/Icons';
import { ENJOYMENT_TOPICS } from './OnboardingPage';

export function SettingsPage() {
  const { profile, refreshAll, refreshQuota, logout, deleteProfile } = useApp();

  // Settings / API key state
  const [settings, setSettings] = useState<SettingsResponse | null>(null);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [keyBusy, setKeyBusy] = useState(false);
  const [keyMsg, setKeyMsg] = useState<string | null>(null);
  const [keyErr, setKeyErr] = useState<string | null>(null);

  // Live 1-click AI connection test state
  const [testingAi, setTestingAi] = useState(false);
  const [testResult, setTestResult] = useState<ApiKeyTestResponse | null>(null);

  // Profile edit state
  const [displayName, setDisplayName] = useState(profile?.displayName ?? 'Learner');
  const [city, setCity] = useState(profile?.city ?? '');
  const [jobTitle, setJobTitle] = useState(profile?.jobTitle ?? '');
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [customInterest, setCustomInterest] = useState('');
  const [track, setTrack] = useState<Track>(profile?.track ?? 'flagship');
  const [passphrase, setPassphrase] = useState('');
  const [removePassphrase, setRemovePassphrase] = useState(false);
  const [profileBusy, setProfileBusy] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [profileErr, setProfileErr] = useState<string | null>(null);

  // Backup Export / Import state
  const [backupBusy, setBackupBusy] = useState(false);
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  const [backupErr, setBackupErr] = useState<string | null>(null);

  // In-app confirmation modal (zero native alert/confirm)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    let active = true;
    void api
      .settings()
      .then((res) => {
        if (active) setSettings(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!profile) return;
    setDisplayName(profile.displayName);
    setCity(profile.city);
    setJobTitle(profile.jobTitle);
    setInterests(profile.interests);
    setTrack(profile.track);
  }, [profile]);

  const handleSaveApiKey = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = apiKeyInput.trim();
    if (!cleaned) {
      setKeyErr('Paste a valid Gemini API key from Google AI Studio.');
      return;
    }
    setKeyBusy(true);
    setKeyErr(null);
    setKeyMsg(null);
    setTestResult(null);
    try {
      const updated = await api.saveApiKey(cleaned);
      setSettings(updated);
      setApiKeyInput('');
      setKeyMsg('API key saved securely on this computer. Click "Test AI Connection" to verify live coaching right now!');
      await refreshQuota();
    } catch (err) {
      setKeyErr(errorMessage(err));
    } finally {
      setKeyBusy(false);
    }
  };

  const handleTestApiKey = async () => {
    setTestingAi(true);
    setKeyErr(null);
    setTestResult(null);
    try {
      const res = await api.testApiKey();
      setTestResult(res);
      await refreshQuota();
    } catch (err) {
      setTestResult({ ok: false, message: errorMessage(err) });
    } finally {
      setTestingAi(false);
    }
  };

  const handleDeleteApiKey = async () => {
    setKeyBusy(true);
    setKeyErr(null);
    setKeyMsg(null);
    setTestResult(null);
    try {
      const updated = await api.deleteApiKey();
      setSettings(updated);
      setKeyMsg('Stored API key removed. Paste a free Gemini key to re-enable AI coaching.');
      await refreshQuota();
    } catch (err) {
      setKeyErr(errorMessage(err));
    } finally {
      setKeyBusy(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setProfileBusy(true);
    setProfileErr(null);
    setProfileMsg(null);
    try {
      await api.updateProfile({
        displayName: displayName.trim() || 'Learner',
        city: city.trim(),
        jobTitle: jobTitle.trim(),
        interests,
        track,
        ...(removePassphrase ? { passphrase: '' } : passphrase.length > 0 ? { passphrase } : {}),
      });
      setPassphrase('');
      setRemovePassphrase(false);
      await refreshAll();
      setProfileMsg('Profile saved.');
    } catch (err) {
      setProfileErr(errorMessage(err));
    } finally {
      setProfileBusy(false);
    }
  };

  const handleExportBackup = async () => {
    setBackupBusy(true);
    setBackupErr(null);
    setBackupStatus(null);
    try {
      const data = await api.exportBackup();
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `fluentforge-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      const lessonCount = Array.isArray(data.lessonStates) ? data.lessonStates.length : 0;
      const recapCount = Array.isArray(data.recapItems) ? data.recapItems.length : 0;
      setBackupStatus(
        `Backup exported (${lessonCount} lessons, ${data.fsrsCards.length} saved words, ${recapCount} recap items). API keys and sessions are never exported.`,
      );
    } catch (err) {
      setBackupErr(errorMessage(err));
    } finally {
      setBackupBusy(false);
    }
  };

  const handleImportBackup = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBackupBusy(true);
    setBackupErr(null);
    setBackupStatus(null);
    try {
      const rawText = await file.text();
      const parsed: unknown = JSON.parse(rawText);
      const res = await api.importBackup(parsed);
      await refreshAll();
      const importedLessons = res.imported.lessons ?? 0;
      setBackupStatus(
        `Imported ${importedLessons} lesson(s), ${res.imported.cards} saved word(s), and ${res.imported.days} day record(s).`,
      );
    } catch (err) {
      setBackupErr(errorMessage(err));
    } finally {
      setBackupBusy(false);
    }
  };

  const confirmDeleteProfile = async () => {
    setDeleteBusy(true);
    try {
      await deleteProfile();
      setDeleteModalOpen(false);
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div className="ff-stack-lg" data-testid="settings-page">
      <div className="ff-page-header">
        <div>
          <h1>Settings</h1>
          <p className="ff-muted" style={{ marginTop: 4 }}>
            Connect your free Gemini API key, update your learner profile, or manage your saved data.
          </p>
        </div>
      </div>

      {/* 1. Gemini Free-Tier API Key & 1-Click Connection Test */}
      <section className="ff-card ff-stack">
        <div className="ff-row-between">
          <div>
            <h2>Free Gemini API Key</h2>
            <p className="ff-muted" style={{ fontSize: '0.88rem', marginTop: 2 }}>
              Saved securely and privately on this computer — never shared with third parties.
            </p>
          </div>
          <span className={`ff-badge ${settings?.aiMode === 'online' ? 'ff-badge-emerald' : 'ff-badge-amber'}`}>
            {settings?.aiMode === 'online'
              ? `Key Saved · ${settings.maskedKey ?? 'Ready'}`
              : 'AI Coaching Off (No Key)'}
          </span>
        </div>

        {settings && settings.aiMode !== 'online' && !settings.keyNeedsReentry && (
          <div className="ff-banner ff-banner-warn" role="alert" data-testid="settings-no-key-warning">
            <strong>AI Coaching Disabled:</strong> No Gemini API key is configured yet. AI coaching (
            <span className="ff-mono">gemini-4-hydrogen</span>, neural voice, and speech transcription) will not run
            until you paste a free Google AI Studio key below.
          </div>
        )}

        {settings?.keyNeedsReentry && (
          <div className="ff-banner ff-banner-warn" data-testid="key-reentry-banner">
            <strong>Please re-enter API key:</strong> Your previously saved key needs to be pasted once more on this computer.
          </div>
        )}

        <form className="ff-row" onSubmit={(e) => void handleSaveApiKey(e)}>
          <label htmlFor="ff-api-key" className="ff-sr-only">
            Gemini API Key
          </label>
          <input
            id="ff-api-key"
            type={showKeyInput ? 'text' : 'password'}
            className="ff-input"
            style={{ flex: 1, minWidth: 260 }}
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            placeholder={
              settings?.maskedKey
                ? `Saved key: ${settings.maskedKey} — paste a new key to replace`
                : 'Paste your free Google AI Studio key (e.g. AIza… or AQ.…)'
            }
            autoComplete="off"
            data-testid="api-key-input"
          />
          <button
            type="button"
            className="ff-btn ff-btn-sm"
            onClick={() => setShowKeyInput((prev) => !prev)}
            aria-label={showKeyInput ? 'Hide API key' : 'Show API key'}
          >
            {showKeyInput ? 'Hide' : 'Show'}
          </button>
          <button type="submit" className="ff-btn ff-btn-primary" disabled={keyBusy} data-testid="api-key-save">
            Save Key
          </button>
          {settings?.hasApiKey && settings.keySource === 'stored' && (
            <button
              type="button"
              className="ff-btn ff-btn-danger"
              disabled={keyBusy || testingAi}
              onClick={() => void handleDeleteApiKey()}
              data-testid="api-key-delete"
            >
              Remove Key
            </button>
          )}
        </form>

        {keyErr && <div className="ff-banner ff-banner-error">{keyErr}</div>}
        {keyMsg && <div className="ff-banner ff-banner-success">{keyMsg}</div>}

        {/* Always-visible Live AI Coach Tester */}
        <div
          className="ff-card-subtle ff-stack-sm"
          style={{
            padding: '16px 18px',
            border: settings?.hasApiKey ? '1.5px solid var(--ff-emerald-border)' : '1.5px dashed var(--ff-border-strong)',
            background: settings?.hasApiKey ? 'var(--ff-emerald-soft)' : 'var(--ff-paper)',
          }}
          data-testid="ai-coach-tester-panel"
        >
          <div className="ff-row-between">
            <div>
              <strong style={{ fontSize: '0.98rem', color: 'var(--ff-ink)' }}>Verify Live AI Coach</strong>
              <p className="ff-muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                {settings?.hasApiKey
                  ? 'Your saved key works for every learner profile on this laptop. Send a quick greeting to test live Gemini responses right now.'
                  : 'Paste and save your free Gemini API key above, then click Test AI Coach Live to confirm it connects.'}
              </p>
            </div>
            <button
              type="button"
              className="ff-btn ff-btn-emerald"
              disabled={testingAi || keyBusy || !settings?.hasApiKey}
              onClick={() => void handleTestApiKey()}
              data-testid="api-key-test"
            >
              <IconSpark size={15} />
              <span>{testingAi ? 'Testing AI Coach…' : 'Test AI Coach Live'}</span>
            </button>
          </div>

          {testResult && (
            <div
              className={`ff-banner ${testResult.ok ? 'ff-banner-success' : 'ff-banner-error'} ff-stack-sm`}
              style={{ gap: 8 }}
              data-testid="api-key-test-result"
            >
              <div className="ff-row-between">
                <div className="ff-row" style={{ gap: 8 }}>
                  {testResult.ok && <IconCheck size={17} />}
                  <strong>{testResult.message}</strong>
                </div>
                {testResult.ok && (
                  <Link to="/" className="ff-btn ff-btn-sm ff-btn-primary">
                    <span>Back to Course</span>
                    <IconArrowRight size={14} />
                  </Link>
                )}
              </div>
              {testResult.ok && testResult.reply && (
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 'var(--ff-radius-sm)',
                    background: 'var(--ff-surface)',
                    border: '1px solid var(--ff-emerald-border)',
                    color: 'var(--ff-ink)',
                    fontSize: '0.92rem',
                  }}
                >
                  <strong>AI Tutor says:</strong> &ldquo;{testResult.reply}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>

        <ApiKeySetupGuide />

        <div className="ff-card-subtle ff-stack-sm" style={{ fontSize: '0.86rem' }}>
          <strong>Offline Mode &amp; Zero-Cost Guarantee</strong>
          <p className="ff-muted">
            FluentForge runs 100% locally on your laptop with zero paid fees. When you add a free Google AI Studio key,
            FluentForge defaults to <span className="ff-mono">gemini-4-hydrogen</span> and restricts requests strictly to
            the 7 free-tier Gemini models with automatic fallback and a 250-request daily safe budget.
          </p>
        </div>
      </section>

      {/* 2. Backup Export & Import (Optional laptop-to-laptop transfer) */}
      <section className="ff-card ff-stack">
        <div>
          <h2>Move Progress to Another Computer (Optional)</h2>
          <p className="ff-muted" style={{ fontSize: '0.88rem', marginTop: 2 }}>
            Your progress already saves automatically on this laptop — you do <strong>not</strong> need to export anything for
            daily study. Use this only if you buy a new computer, reinstall Windows, or want a safety copy of your study
            progress and Review Deck cards (your API key is never included).
          </p>
        </div>

        <div className="ff-row">
          <button
            type="button"
            className="ff-btn ff-btn-primary"
            disabled={backupBusy}
            onClick={() => void handleExportBackup()}
            data-testid="backup-export"
          >
            Export Backup JSON
          </button>

          <label className="ff-btn" style={{ cursor: 'pointer' }}>
            <span>Import Backup JSON</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportBackup(e)}
              disabled={backupBusy}
              className="ff-sr-only"
              data-testid="backup-import"
            />
          </label>
        </div>

        {backupErr && <div className="ff-banner ff-banner-error">{backupErr}</div>}
        {backupStatus && (
          <div className="ff-banner ff-banner-success" data-testid="backup-import-status">
            {backupStatus}
          </div>
        )}
      </section>

      {/* 3. Profile Details */}
      <form className="ff-card ff-stack" onSubmit={(e) => void handleSaveProfile(e)}>
        <h2>Learner Profile</h2>
        <div className="ff-grid-3">
          <div>
            <label className="ff-label" htmlFor="ff-set-name">
              Display Name
            </label>
            <input
              id="ff-set-name"
              className="ff-input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={60}
            />
          </div>
          <div>
            <label className="ff-label" htmlFor="ff-set-city">
              City
            </label>
            <input
              id="ff-set-city"
              className="ff-input"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              maxLength={80}
            />
          </div>
          <div>
            <label className="ff-label" htmlFor="ff-set-job">
              Role or Goal
            </label>
            <input
              id="ff-set-job"
              className="ff-input"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              maxLength={80}
            />
          </div>
        </div>

        <div className="ff-grid-2">
          <div>
            <span className="ff-label">Learning Level</span>
            <div className="ff-card-subtle" style={{ padding: '10px 14px', fontSize: '0.9rem' }}>
              <strong>Pre-Intermediate → Intermediate</strong>{' '}
              <span className="ff-muted">(A2 → B1)</span>
            </div>
          </div>
          <div>
            <label className="ff-label" htmlFor="ff-set-pass">
              Optional Profile Lock Password (leave blank to keep current)
            </label>
            <input
              id="ff-set-pass"
              type="password"
              className="ff-input"
              value={passphrase}
              disabled={removePassphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              placeholder={profile?.hasPassphrase ? 'Password set' : 'No password (1-click resume)'}
              autoComplete="new-password"
            />
            {profile?.hasPassphrase && (
              <label className="ff-row" style={{ gap: 6, marginTop: 6, fontSize: '0.84rem', color: 'var(--ff-muted)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={removePassphrase}
                  onChange={(e) => {
                    setRemovePassphrase(e.target.checked);
                    if (e.target.checked) setPassphrase('');
                  }}
                  data-testid="remove-passphrase-checkbox"
                />
                <span>Remove existing lock password on save</span>
              </label>
            )}
          </div>
        </div>

        <div className="ff-stack-sm">
          <span className="ff-label" style={{ marginBottom: 0 }}>
            Topics You Enjoy ({interests.length} selected — used by your AI Tutor)
          </span>
          <div className="ff-row" style={{ gap: 8 }} data-testid="settings-topics">
            {[...ENJOYMENT_TOPICS, ...interests.filter((t) => !ENJOYMENT_TOPICS.includes(t))].map((topic) => {
              const active = interests.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  className={`ff-topic-chip${active ? ' active' : ''}`}
                  onClick={() =>
                    setInterests((prev) =>
                      prev.includes(topic) ? prev.filter((x) => x !== topic) : prev.length < 20 ? [...prev, topic] : prev,
                    )
                  }
                >
                  {active && <IconCheck size={13} />}
                  <span>{topic}</span>
                </button>
              );
            })}
          </div>
          <div className="ff-row" style={{ gap: 8, marginTop: 4 }}>
            <input
              type="text"
              className="ff-input"
              style={{ maxWidth: 300 }}
              maxLength={40}
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const clean = customInterest.trim().slice(0, 40);
                  if (clean && !interests.includes(clean) && interests.length < 20) {
                    setInterests((prev) => [...prev, clean]);
                  }
                  setCustomInterest('');
                }
              }}
              placeholder="Add your own topic (e.g. Chess, Cycling)"
              aria-label="Add custom topic in Settings"
              data-testid="settings-custom-topic"
            />
            <button
              type="button"
              className="ff-btn ff-btn-sm"
              disabled={!customInterest.trim() || interests.length >= 20}
              onClick={() => {
                const clean = customInterest.trim().slice(0, 40);
                if (clean && !interests.includes(clean) && interests.length < 20) {
                  setInterests((prev) => [...prev, clean]);
                }
                setCustomInterest('');
              }}
              data-testid="settings-add-topic"
            >
              Add Topic
            </button>
          </div>
        </div>

        {profileErr && <div className="ff-banner ff-banner-error">{profileErr}</div>}
        {profileMsg && <div className="ff-banner ff-banner-success">{profileMsg}</div>}

        <div>
          <button type="submit" className="ff-btn ff-btn-primary" disabled={profileBusy}>
            Save Profile
          </button>
        </div>
      </form>

      {/* 4. Session & Account Danger Zone */}
      <section className="ff-card ff-stack">
        <h2>Session &amp; Local Data</h2>
        <div className="ff-row">
          <button type="button" className="ff-btn" onClick={() => void logout()} data-testid="logout-btn">
            {profile?.hasPassphrase ? 'Lock Workspace' : 'Return to Welcome Screen'}
          </button>
          <button
            type="button"
            className="ff-btn ff-btn-danger"
            onClick={() => setDeleteModalOpen(true)}
            data-testid="delete-profile-btn"
          >
            Delete Profile &amp; Local Data
          </button>
        </div>
      </section>

      <Modal open={deleteModalOpen} title="Delete Local Profile?" onClose={() => setDeleteModalOpen(false)}>
        <p>
          This permanently deletes your local FluentForge profile, study progress, Review Deck cards, and stored API key from
          this computer. Consider exporting a JSON backup first.
        </p>
        <div className="ff-row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="ff-btn" onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </button>
          <button
            type="button"
            className="ff-btn ff-btn-danger"
            disabled={deleteBusy}
            onClick={() => void confirmDeleteProfile()}
            data-testid="confirm-delete-profile"
          >
            {deleteBusy ? 'Deleting…' : 'Yes, Delete Everything'}
          </button>
        </div>
      </Modal>
    </div>
  );
}
