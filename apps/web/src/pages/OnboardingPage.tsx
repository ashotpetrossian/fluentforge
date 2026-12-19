import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ProfileSummary } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { DAY1 } from '../lessons/day1';
import {
  IconArrowRight,
  IconBook,
  IconCheck,
  IconPlus,
  IconShield,
  IconSpark,
  IconStar,
  IconUsers,
} from '../components/Icons';

/**
 * Extended everyday enjoyment topics (REQ-01).
 * Selected topics are stored on the learner profile and injected into every AI Tutor prompt.
 */
export const ENJOYMENT_TOPICS: readonly string[] = [
  'Travel & Cities',
  'Movies & TV Series',
  'Books & Reading',
  'Food & Cooking',
  'Cafés & Restaurants',
  'Music & Concerts',
  'Technology & Gadgets',
  'Science & Space',
  'Nature & Hiking',
  'Sports & Fitness',
  'Photography & Art',
  'History & Culture',
  'Gaming & Board Games',
  'Architecture & Design',
  'Health & Lifestyle',
  'Podcasts & Documentaries',
  'Career & Learning',
  'Friends & Everyday Life',
] as const;

const LESSON_SECTION_NAMES: readonly string[] = DAY1.sections;

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'L';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

export function OnboardingPage() {
  const { profile, quota, refreshAll, confirmSession } = useApp();
  const navigate = useNavigate();

  const [savedProfiles, setSavedProfiles] = useState<ProfileSummary[]>([]);
  const [profilesLoaded, setProfilesLoaded] = useState(false);
  const [profilesError, setProfilesError] = useState<string | null>(null);
  const [view, setView] = useState<'returning' | 'setup'>('setup');

  // Returning profile unlock (only shown if a saved profile has a lock password)
  const [selectedExistingId, setSelectedExistingId] = useState<string | null>(null);
  const [switchPassphrase, setSwitchPassphrase] = useState('');
  const [switchBusy, setSwitchBusy] = useState(false);
  const [switchErr, setSwitchErr] = useState<string | null>(null);

  // New Learner Registration form state
  const [displayName, setDisplayName] = useState('');
  const [city, setCity] = useState('');
  const [goal, setGoal] = useState('');
  const [interests, setInterests] = useState<string[]>(['Travel & Cities', 'Movies & TV Series']);
  const [customInterest, setCustomInterest] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProfiles = () => {
    setProfilesError(null);
    return api
      .listProfiles()
      .then((res) => {
        setSavedProfiles(res.profiles);
        setView(res.profiles.length > 0 ? 'returning' : 'setup');
        setProfilesLoaded(true);
      })
      .catch((err) => {
        setProfilesError(errorMessage(err));
        setProfilesLoaded(true);
      });
  };

  useEffect(() => {
    let active = true;
    void api
      .listProfiles()
      .then((res) => {
        if (!active) return;
        setSavedProfiles(res.profiles);
        setView(res.profiles.length > 0 ? 'returning' : 'setup');
        setProfilesLoaded(true);
      })
      .catch((err) => {
        if (!active) return;
        setProfilesError(errorMessage(err));
        setProfilesLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const hasSavedProfiles = savedProfiles.length > 0;
  const isAddingAnother = Boolean(profile?.onboarded) || hasSavedProfiles;

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : prev.length < 20 ? [...prev, item] : prev,
    );
  };

  const addCustomInterest = () => {
    const clean = customInterest.trim().slice(0, 40);
    if (!clean) return;
    if (!interests.includes(clean) && interests.length < 20) {
      setInterests((prev) => [...prev, clean]);
    }
    setCustomInterest('');
  };

  const handleSelectExisting = async (target: ProfileSummary, pass?: string) => {
    if (target.hasPassphrase && !pass) {
      setSelectedExistingId(target.id);
      setSwitchPassphrase('');
      setSwitchErr(null);
      return;
    }
    setSwitchBusy(true);
    setSwitchErr(null);
    try {
      await api.selectProfile(target.id, pass);
      await refreshAll();
      confirmSession();
      navigate('/');
    } catch (err) {
      setSwitchErr(errorMessage(err));
    } finally {
      setSwitchBusy(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = displayName.trim();
    if (!cleanName) {
      setError('Please enter your name to create your learner profile.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        displayName: cleanName,
        city: city.trim(),
        jobTitle: goal.trim(),
        interests,
        track: 'flagship' as const,
        completeOnboarding: true,
      };
      if (isAddingAnother) {
        await api.createProfile(payload);
      } else {
        await api.updateProfile(payload);
      }
      await refreshAll();
      confirmSession();
      navigate('/');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const aiReady = quota?.aiMode === 'online';

  // Custom topics added beyond the curated 18 so users can see & toggle them cleanly
  const customSelectedTopics = interests.filter((t) => !ENJOYMENT_TOPICS.includes(t));

  return (
    <div className="ff-auth-wrap" data-testid="onboarding-form">
      {/* Committed Oxford-Cloth Masthead */}
      <header className="ff-cloth-masthead">
        <div className="ff-cloth-masthead-inner">
          <div className="ff-cloth-brand">
            <span className="ff-cloth-mark" aria-hidden="true">
              <IconBook size={18} />
            </span>
            <div>
              <div className="ff-cloth-title">FluentForge</div>
              <div className="ff-cloth-sub">
                {view === 'returning' ? 'Personal English Coursebook' : 'New Learner Registration'}
              </div>
            </div>
          </div>

          {view === 'setup' && hasSavedProfiles ? (
            <button
              type="button"
              className="ff-cloth-btn"
              onClick={() => setView('returning')}
              data-testid="toggle-create-learner"
            >
              <IconUsers size={15} />
              <span>Back to Saved Learners</span>
            </button>
          ) : (
            <div className="ff-row" style={{ gap: 7, fontSize: '0.82rem', color: 'var(--ff-cloth-muted)' }}>
              <IconShield size={15} />
              <span>Saved privately on this computer</span>
            </div>
          )}
        </div>
      </header>

      {/* Transient error state: never pretend saved profiles vanished */}
      {profilesLoaded && profilesError && (
        <main className="ff-setup-wrap">
          <div className="ff-blank-band">
            <h2>Could not load saved profiles</h2>
            <p className="ff-muted">{profilesError}</p>
            <div className="ff-row">
              <button type="button" className="ff-btn ff-btn-primary" onClick={() => void loadProfiles()}>
                Retry
              </button>
            </div>
          </div>
        </main>
      )}

      {/* PAGE 1: RETURNING LAUNCH ("Who's learning today?") */}
      {profilesLoaded && !profilesError && view === 'returning' && hasSavedProfiles && (
        <main className="ff-launch-shell" data-testid="saved-profiles-section">
          {/* Left Edition Band (Ice-Slate, Zero Nested Cards) */}
          <aside className="ff-launch-aside">
            <div className="ff-stack">
              <h1 style={{ fontSize: '1.65rem', lineHeight: 1.2 }}>Who&apos;s learning today?</h1>
              <p className="ff-muted" style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                Choose your profile to jump straight back to the exact lesson where you paused, or register a new learner.
              </p>

              <ul className="ff-launch-checklist" style={{ paddingTop: 6 }}>
                <li>
                  <IconCheck size={16} />
                  <span>Structured Cambridge-style English lessons with real grammar, listening, reading, and speaking.</span>
                </li>
                <li>
                  <IconCheck size={16} />
                  <span>Every learner keeps their own progress, exact resume spot, and personal Word Notebook.</span>
                </li>
                <li>
                  <IconCheck size={16} />
                  <span>A free Gemini AI coach, set up once and shared by every learner on this laptop.</span>
                </li>
              </ul>
            </div>

            <div
              className="ff-row-between"
              style={{ paddingTop: 16, borderTop: '1px solid var(--ff-border)', fontSize: '0.82rem' }}
            >
              <span className="ff-muted">AI Tutor</span>
              <span
                className="ff-row"
                style={{
                  gap: 6,
                  fontWeight: 600,
                  color: aiReady ? 'var(--ff-emerald)' : 'var(--ff-muted)',
                }}
              >
                <IconSpark size={14} />
                <span>{aiReady ? 'gemini-4-hydrogen ready' : 'Offline · Add free key in Settings'}</span>
              </span>
            </div>
          </aside>

          {/* Right Architectural Profile Directory */}
          <section className="ff-launch-main">
            <div className="ff-stack">
              <div className="ff-launch-dir-head">
                <div className="ff-row" style={{ gap: 10 }}>
                  <h2 style={{ fontSize: '1.05rem' }}>Saved Learners</h2>
                  <span
                    className="ff-mono"
                    style={{
                      padding: '2px 9px',
                      borderRadius: 6,
                      background: 'var(--ff-band)',
                      color: 'var(--ff-cloth)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                    }}
                  >
                    {savedProfiles.length}
                  </span>
                </div>

                <button
                  type="button"
                  className="ff-btn ff-btn-sm"
                  onClick={() => setView('setup')}
                  data-testid="toggle-create-learner"
                >
                  <IconPlus size={15} />
                  <span>Add New Learner</span>
                </button>
              </div>

              <div className="ff-learner-list">
                {savedProfiles.map((p, idx) => {
                  const isLastActive = (profile?.onboarded && profile.id === p.id) || (!profile?.onboarded && idx === 0);
                  const askingPass = selectedExistingId === p.id;
                  return (
                    <div key={p.id} className="ff-learner-row" data-testid="saved-profile-card">
                      <div className="ff-row" style={{ gap: 16, alignItems: 'flex-start', flex: 1, minWidth: 240 }}>
                        <span
                          className={`ff-learner-avatar ${isLastActive ? 'primary' : 'secondary'}`}
                          aria-hidden="true"
                        >
                          {initialsOf(p.displayName)}
                        </span>
                        <div className="ff-stack-sm" style={{ gap: 4, flex: 1 }}>
                          <div className="ff-row" style={{ gap: 8 }}>
                            <strong style={{ fontSize: '1.06rem', color: 'var(--ff-ink)' }}>{p.displayName}</strong>
                            {isLastActive && <span className="ff-vermilion-tag">Last used</span>}
                            {p.hasPassphrase && <span className="ff-badge ff-badge-amber">Locked</span>}
                          </div>
                          <div className="ff-muted" style={{ fontSize: '0.84rem' }}>
                            Pre-Intermediate → Intermediate{p.city ? ` · ${p.city}` : ''}
                          </div>
                          <div className="ff-row" style={{ gap: 14, fontSize: '0.82rem', paddingTop: 2 }}>
                            <span data-testid="saved-profile-progress">
                              {p.lesson ? (
                                <>
                                  <strong>Day {p.lesson.lessonId.replace('day-', '')}</strong> ·{' '}
                                  {p.lesson.sectionsDone === 5
                                    ? 'Finished'
                                    : `Paused at ${LESSON_SECTION_NAMES[p.lesson.currentSection - 1] ?? 'Vocabulary'}`}
                                </>
                              ) : (
                                'Day 1 not started yet'
                              )}
                            </span>
                            <span className="ff-mono ff-muted">{p.lesson?.sectionsDone ?? 0}/5 sections</span>
                          </div>
                          <div className="ff-bar-track" style={{ maxWidth: 220, height: 6, marginTop: 4 }}>
                            <div className="ff-bar-fill" style={{ width: `${Math.round(((p.lesson?.sectionsDone ?? 0) / 5) * 100)}%` }} />
                          </div>

                          {askingPass && (
                            <div className="ff-row" style={{ marginTop: 10 }}>
                              <input
                                type="password"
                                className="ff-input"
                                style={{ maxWidth: 220 }}
                                value={switchPassphrase}
                                onChange={(e) => setSwitchPassphrase(e.target.value)}
                                placeholder={`Password for ${p.displayName}`}
                                autoComplete="current-password"
                                data-testid="switch-passphrase-input"
                              />
                              <button
                                type="button"
                                className="ff-btn ff-btn-sm ff-btn-primary"
                                disabled={switchBusy || !switchPassphrase}
                                onClick={() => void handleSelectExisting(p, switchPassphrase)}
                                data-testid="switch-passphrase-submit"
                              >
                                Unlock
                              </button>
                              <button
                                type="button"
                                className="ff-btn ff-btn-sm"
                                onClick={() => {
                                  setSelectedExistingId(null);
                                  setSwitchErr(null);
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`ff-btn ${isLastActive ? 'ff-btn-primary' : ''}`}
                        disabled={switchBusy}
                        onClick={() => void handleSelectExisting(p)}
                        data-testid="select-saved-profile"
                      >
                        <span>Continue as {p.displayName}</span>
                        <IconArrowRight size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>

              {switchErr && <div className="ff-banner ff-banner-error">{switchErr}</div>}
            </div>

            <div
              className="ff-row-between"
              style={{ paddingTop: 18, borderTop: '1px solid var(--ff-border)', fontSize: '0.82rem' }}
            >
              <span className="ff-muted">
                Courses: <strong style={{ color: 'var(--ff-ink)' }}>Pre-Intermediate → Intermediate (A2 → B1)</strong>{' '}
                · Kids Learning Path (planned next)
              </span>
              <button
                type="button"
                className="ff-btn ff-btn-ghost ff-btn-sm"
                style={{ color: 'var(--ff-cloth)', textDecoration: 'underline' }}
                onClick={() => setView('setup')}
                data-testid="add-learner-tile"
              >
                Create a separate profile
              </button>
            </div>
          </section>
        </main>
      )}

      {/* PAGE 2: NEW LEARNER SETUP (Centered Clean Bookplate Registration) */}
      {profilesLoaded && !profilesError && view === 'setup' && (
        <main className="ff-setup-wrap">
          <form className="ff-stack-lg" onSubmit={(e) => void handleSubmit(e)}>
            <div style={{ paddingBottom: 16, borderBottom: '1px solid var(--ff-border)' }}>
              <h1 style={{ fontSize: '1.7rem' }}>Set up your English coursebook</h1>
              <p className="ff-muted" style={{ fontSize: '0.94rem', marginTop: 6 }}>
                Your progress, resume point, and empty Word Notebook are stored privately on this laptop.
              </p>
            </div>

            {/* 1. Choose Your Course (2 Clean Architectural Options) */}
            <div className="ff-stack-sm">
              <h2 style={{ fontSize: '0.98rem' }}>1. Choose your course</h2>
              <div className="ff-grid-2">
                <div className="ff-course-choice selected" data-testid="level-card-pre-int-to-int">
                  <div className="ff-row-between">
                    <span
                      className="ff-cloth-mark"
                      style={{ background: 'var(--ff-cloth)', color: '#ffffff' }}
                      aria-hidden="true"
                    >
                      <IconBook size={17} />
                    </span>
                    <span className="ff-badge ff-badge-emerald">
                      <IconCheck size={13} /> Selected · Ready Now
                    </span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.05rem', display: 'block', color: 'var(--ff-ink)' }}>
                      Pre-Intermediate → Intermediate
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--ff-cloth)', fontWeight: 600 }}>
                      CEFR A2 → B1 · Structured English Course
                    </span>
                  </div>
                  <p className="ff-muted" style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
                    Structured units with clear grammar, listening &amp; reading practice, guided writing, and your personal AI Tutor.
                  </p>
                </div>

                <div className="ff-course-choice planned" data-testid="level-card-kids">
                  <div className="ff-row-between">
                    <span
                      className="ff-cloth-mark"
                      style={{
                        background: 'var(--ff-card)',
                        color: 'var(--ff-muted)',
                        border: '1px solid var(--ff-border)',
                      }}
                      aria-hidden="true"
                    >
                      <IconStar size={17} />
                    </span>
                    <span className="ff-badge">Planned Next</span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '1.05rem', display: 'block', color: 'var(--ff-ink)' }}>
                      Kids Learning Path
                    </strong>
                    <span className="ff-muted" style={{ fontSize: '0.82rem' }}>
                      Reserved slot · Separate young-learner track
                    </span>
                  </div>
                  <p className="ff-muted" style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
                    Dedicated space for a playful, picture-first kids course we will design together once our main course is ready.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Learner Details */}
            <div className="ff-setup-section">
              <h2 style={{ fontSize: '0.98rem' }}>2. Your details</h2>
              <div className="ff-grid-3">
                <div>
                  <label className="ff-label" htmlFor="ff-ob-name">
                    Your Name *
                  </label>
                  <input
                    id="ff-ob-name"
                    className="ff-input"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    maxLength={60}
                    data-testid="onboarding-name"
                  />
                </div>
                <div>
                  <label className="ff-label" htmlFor="ff-ob-city">
                    City (optional)
                  </label>
                  <input
                    id="ff-ob-city"
                    className="ff-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lisbon, Berlin, Toronto"
                    maxLength={80}
                    data-testid="onboarding-city"
                  />
                </div>
                <div>
                  <label className="ff-label" htmlFor="ff-ob-job">
                    Learning Goal (optional)
                  </label>
                  <input
                    id="ff-ob-job"
                    className="ff-input"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g. Travel & fluent speaking"
                    maxLength={80}
                    data-testid="onboarding-job"
                  />
                </div>
              </div>
            </div>

            {/* 3. Extended Topics of Enjoyment (REQ-01: actively passed into every AI prompt!) */}
            <div className="ff-setup-section">
              <div className="ff-row-between">
                <div>
                  <h2 style={{ fontSize: '0.98rem' }}>
                    3. Topics you enjoy{' '}
                    <span className="ff-muted" style={{ fontWeight: 500, fontSize: '0.84rem' }}>
                      ({interests.length} selected)
                    </span>
                  </h2>
                  <p className="ff-muted" style={{ fontSize: '0.84rem', marginTop: 3 }}>
                    Your AI Tutor uses these topics in conversations, follow-up questions, and grammar examples.
                  </p>
                </div>
              </div>

              <div className="ff-row" style={{ gap: 8 }} data-testid="onboarding-topics">
                {ENJOYMENT_TOPICS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`ff-topic-chip${interests.includes(item) ? ' active' : ''}`}
                    onClick={() => toggleInterest(item)}
                  >
                    {interests.includes(item) && <IconCheck size={13} />}
                    <span>{item}</span>
                  </button>
                ))}
                {customSelectedTopics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="ff-topic-chip active"
                    onClick={() => toggleInterest(item)}
                  >
                    <IconCheck size={13} />
                    <span>{item}</span>
                  </button>
                ))}
              </div>

              <div className="ff-row" style={{ marginTop: 4 }}>
                <input
                  className="ff-input"
                  style={{ maxWidth: 340 }}
                  value={customInterest}
                  onChange={(e) => setCustomInterest(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomInterest();
                    }
                  }}
                  placeholder="Add your own topic (e.g. Chess, Sailing)..."
                  maxLength={40}
                  data-testid="onboarding-custom-topic"
                />
                <button type="button" className="ff-btn ff-btn-sm" onClick={addCustomInterest}>
                  <IconPlus size={14} />
                  <span>Add Topic</span>
                </button>
              </div>
            </div>

            {error && <div className="ff-banner ff-banner-error">{error}</div>}

            <div
              className="ff-row-between"
              style={{ paddingTop: 20, borderTop: '1px solid var(--ff-border)' }}
            >
              <span className="ff-muted" style={{ fontSize: '0.84rem' }}>
                Starts with an empty Review Deck / Word Notebook (0 cards).
              </span>
              <button
                type="submit"
                className="ff-btn ff-btn-primary ff-btn-lg"
                disabled={submitting}
                data-testid="onboarding-submit"
              >
                <span>{submitting ? 'Creating profile…' : 'Create Profile & Open Coursebook'}</span>
                <IconArrowRight size={16} />
              </button>
            </div>
          </form>
        </main>
      )}
    </div>
  );
}
