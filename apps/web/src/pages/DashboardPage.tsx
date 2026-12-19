import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { LessonStateResponse } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { useApp } from '../context/AppContext';
import { LESSONS, SECTION_COUNT } from '../lessons';
import { IconArrowRight, IconCheck, IconClock, IconSettings, IconShield, IconSpark } from '../components/Icons';

export function DashboardPage() {
  const { profile, quota, recap, refreshRecap, dismissRecapPrompt } = useApp();
  const navigate = useNavigate();
  const interests = profile?.interests ?? [];
  const aiOnline = quota?.aiMode === 'online';
  const [savedLessons, setSavedLessons] = useState<LessonStateResponse[]>([]);

  useEffect(() => {
    let active = true;
    api
      .lessonStates()
      .then((res) => {
        if (active) setSavedLessons(res.lessons);
      })
      .catch(() => {});
    void refreshRecap();
    return () => {
      active = false;
    };
  }, [refreshRecap]);

  const byId = new Map(savedLessons.map((l) => [l.lessonId, l]));
  const totalDone = savedLessons.reduce((sum, l) => sum + l.sectionsDone.length, 0);
  const totalSections = LESSONS.length * SECTION_COUNT;

  return (
    <div className="ff-course-sheet" data-testid="dashboard-page">
      <aside className="ff-course-aside">
        <div className="ff-stack-sm" style={{ gap: 6 }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ff-cloth)' }}>Active Course</div>
          <h2 style={{ fontSize: '1.22rem', letterSpacing: '-0.02em' }}>Pre-Intermediate → Intermediate</h2>
          <p className="ff-muted" style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
            CEFR A2 to B1 · American English · About 40 minutes a day.
          </p>
        </div>

        <div className="ff-setup-section" style={{ paddingTop: 18 }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ff-ink)' }}>Your Progress</div>
          <div className="ff-muted" style={{ fontSize: '0.86rem' }}>
            <strong style={{ color: 'var(--ff-ink)' }}>
              {totalDone} / {totalSections}
            </strong>{' '}
            sections finished across {LESSONS.length} lessons
          </div>
          <div className="ff-bar-track" style={{ height: 7 }}>
            <div className="ff-bar-fill" style={{ width: `${Math.round((totalDone / totalSections) * 100)}%` }} />
          </div>
          <div>
            <Link to="/profile" className="ff-btn ff-btn-sm" data-testid="dashboard-profile-link">
              <span>View Profile &amp; Charts</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="ff-setup-section" style={{ paddingTop: 18 }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ff-ink)' }}>Your Topics of Enjoyment</div>
          {interests.length > 0 ? (
            <div className="ff-row" style={{ gap: 7 }} data-testid="dashboard-topics">
              {interests.map((topic) => (
                <span key={topic} className="ff-topic-tag">
                  {topic}
                </span>
              ))}
            </div>
          ) : (
            <p className="ff-muted" style={{ fontSize: '0.84rem' }}>
              No topics yet. Add some in Settings so your AI coach uses examples you enjoy.
            </p>
          )}
          <div>
            <Link to="/settings" className="ff-btn ff-btn-sm">
              <IconSettings size={14} />
              <span>Edit Profile &amp; Topics</span>
            </Link>
          </div>
        </div>

        <div className="ff-setup-section" style={{ paddingTop: 18, marginTop: 'auto' }}>
          <ul className="ff-launch-checklist">
            <li>
              <IconShield size={16} />
              <span>Your answers save automatically on this laptop as you work.</span>
            </li>
            <li>
              <IconSpark size={16} />
              <span>{aiOnline ? 'Your free AI coach is connected.' : 'Add your free Gemini key in Settings to turn on the AI coach.'}</span>
            </li>
          </ul>
        </div>
      </aside>

      <section className="ff-course-body">
        <div className="ff-stack-sm" style={{ gap: 8 }}>
          <h1 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)' }}>Good to see you, {profile?.displayName ?? 'Learner'}</h1>
          <p className="ff-muted" style={{ fontSize: '0.98rem', maxWidth: '58ch', lineHeight: 1.6 }}>
            {totalDone === totalSections
              ? 'You finished every available lesson. Review any day or open your Profile to see your charts.'
              : totalDone > 0
                ? 'Pick up exactly where you stopped, or start the next lesson below.'
                : 'Your Cambridge-style lessons are ready below.'}
          </p>
        </div>

        {/* Once-per-day Daily Recap warm-up suggestion when earlier missed exercises exist */}
        {recap?.shouldSuggestToday && recap.dueCount > 0 && (
          <div className="ff-recap-prompt" data-testid="daily-recap-suggestion">
            <div className="ff-stack-sm" style={{ gap: 4 }}>
              <div style={{ fontWeight: 800, fontSize: '1.08rem', color: 'var(--ff-cloth)' }}>
                Start with a quick Daily Recap?
              </div>
              <p className="ff-muted" style={{ fontSize: '0.92rem', maxWidth: '58ch', lineHeight: 1.55 }}>
                You have <strong style={{ color: 'var(--ff-ink)' }}>{recap.dueCount}</strong>{' '}
                exercise{recap.dueCount === 1 ? '' : 's'} from earlier lessons waiting to review. Answer one correctly and it
                clears off your list right away.
              </p>
            </div>
            <div className="ff-row" style={{ gap: 10 }}>
              <button
                type="button"
                className="ff-btn ff-btn-primary"
                onClick={() => {
                  void dismissRecapPrompt();
                  navigate('/recap');
                }}
                data-testid="daily-recap-start"
              >
                <span>Start Daily Recap ({recap.dueCount})</span>
                <IconArrowRight size={15} />
              </button>
              <button
                type="button"
                className="ff-btn"
                onClick={() => void dismissRecapPrompt()}
                data-testid="daily-recap-skip"
              >
                Skip for today
              </button>
            </div>
          </div>
        )}

        <div className="ff-stack-lg">
          {LESSONS.map((lesson) => {
            const state = byId.get(lesson.id);
            const done = new Set(state?.sectionsDone ?? []);
            const started = Boolean(state?.updatedAt);
            const finished = done.size === SECTION_COUNT;
            const current = state?.currentSection ?? 1;
            const buttonLabel = finished
              ? `Review Day ${lesson.day}`
              : started
                ? `Continue Day ${lesson.day} · ${lesson.sections[current - 1]}`
                : `Start Day ${lesson.day}`;

            return (
              <div key={lesson.id} className="ff-blank-band" data-testid={`day${lesson.day}-card`}>
                <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ff-cloth)' }}>Day {lesson.day}</div>
                    <h2 style={{ fontSize: '1.3rem', letterSpacing: '-0.02em' }}>{lesson.title}</h2>
                    <p className="ff-muted" style={{ fontSize: '0.92rem', marginTop: 2 }}>
                      {lesson.cardSubtitle}
                    </p>
                  </div>
                  <span className="ff-muted ff-row" style={{ gap: 6, fontSize: '0.86rem', fontWeight: 600 }}>
                    <IconClock size={15} /> About {lesson.minutes} min
                  </span>
                </div>

                <ol
                  style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}
                  data-testid={`day${lesson.day}-sections`}
                >
                  {lesson.sections.map((name, i) => {
                    const n = i + 1;
                    const isDone = done.has(n);
                    return (
                      <li
                        key={name}
                        className="ff-row"
                        style={{
                          gap: 7,
                          padding: '6px 12px',
                          borderRadius: 999,
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          background: isDone ? 'var(--ff-emerald-soft)' : 'var(--ff-card)',
                          color: isDone ? 'var(--ff-emerald)' : 'var(--ff-ink)',
                          border: `1px solid ${isDone ? 'var(--ff-emerald-border)' : 'var(--ff-border)'}`,
                        }}
                      >
                        {isDone ? <IconCheck size={13} /> : <span style={{ color: 'var(--ff-muted)' }}>{n}</span>}
                        {name}
                      </li>
                    );
                  })}
                </ol>

                <div className="ff-row" style={{ gap: 12, paddingTop: 4 }}>
                  <Link
                    to={`/day/${lesson.day}`}
                    className={`ff-btn ${!finished ? 'ff-btn-primary' : ''} ff-btn-lg`}
                    onClick={() => {
                      if (recap?.shouldSuggestToday) void dismissRecapPrompt();
                    }}
                    data-testid={`open-day-${lesson.day}`}
                  >
                    <span>{buttonLabel}</span>
                    <IconArrowRight size={16} />
                  </Link>
                  <span className="ff-muted" style={{ fontSize: '0.86rem' }}>
                    {done.size} of {SECTION_COUNT} sections done
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
