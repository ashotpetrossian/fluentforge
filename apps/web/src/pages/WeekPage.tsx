import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { QUIZ_MASTERY_PCT, type LessonStateResponse, type QuizStateResponse } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { CourseSidebar } from '../components/CourseSidebar';
import { IconArrowLeft, IconArrowRight, IconCheck, IconClock } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { SECTION_COUNT } from '../lessons';
import { countAnswered, getAllQuizQuestions } from '../lib/quizCheck';
import { COURSE_WEEKS, getCourseWeek } from '../lib/weeks';

export function WeekPage() {
  const { week: weekParam } = useParams();
  const weekNumber = Number.parseInt(weekParam ?? '', 10);
  const courseWeek = Number.isInteger(weekNumber) ? getCourseWeek(weekNumber) : null;

  const { recap, refreshRecap, dismissRecapPrompt } = useApp();
  const [savedLessons, setSavedLessons] = useState<LessonStateResponse[]>([]);
  const [savedQuizzes, setSavedQuizzes] = useState<QuizStateResponse[]>([]);
  const [statesLoaded, setStatesLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.lessonStates().catch(() => ({ lessons: [] as LessonStateResponse[] })),
      api.quizStates().catch(() => ({ quizzes: [] as QuizStateResponse[] })),
    ]).then(([lessonRes, quizRes]) => {
      if (!active) return;
      setSavedLessons(lessonRes.lessons);
      setSavedQuizzes(quizRes.quizzes);
      setStatesLoaded(true);
    });
    void refreshRecap();
    return () => {
      active = false;
    };
  }, [refreshRecap, weekNumber]);

  if (!courseWeek) {
    return <Navigate to="/" replace />;
  }

  const byId = new Map(savedLessons.map((l) => [l.lessonId, l]));
  const quizById = new Map(savedQuizzes.map((q) => [q.quizId, q]));
  const totalDone = savedLessons.reduce((sum, l) => sum + l.sectionsDone.length, 0);

  const weekDaysDone = courseWeek.lessons.filter(
    (l) => (byId.get(l.id)?.sectionsDone.length ?? 0) === SECTION_COUNT,
  ).length;
  const weekSectionsDone = courseWeek.lessons.reduce(
    (sum, l) => sum + (byId.get(l.id)?.sectionsDone.length ?? 0),
    0,
  );
  const weekSectionsTotal = courseWeek.lessons.length * SECTION_COUNT;
  const weekPct = weekSectionsTotal > 0 ? Math.round((weekSectionsDone / weekSectionsTotal) * 100) : 0;

  const qDef = courseWeek.quiz;
  const qState = qDef ? quizById.get(qDef.id) : undefined;
  const qTotal = qDef ? getAllQuizQuestions(qDef).length : 0;
  const qAnswered = qDef && qState ? countAnswered(qDef, qState.answers) : 0;
  const qPassed = qState?.passed ?? false;
  const qInProgress = qState?.status === 'in_progress' && qAnswered > 0;
  const qSubmitted = qState?.status === 'submitted';
  const weekReady = weekDaysDone === courseWeek.lessons.length;

  const quizBtnLabel = qInProgress
    ? `Continue Week ${courseWeek.week} Quiz (${qAnswered}/${qTotal})`
    : qSubmitted
      ? `View Results or Retake Week ${courseWeek.week} Quiz`
      : `Start Week ${courseWeek.week} Quiz`;

  const prevWeek = getCourseWeek(courseWeek.week - 1);
  const nextWeek = getCourseWeek(courseWeek.week + 1);

  return (
    <div className="ff-course-sheet" data-testid="week-page" data-week={courseWeek.week}>
      <CourseSidebar totalDone={totalDone} ready={statesLoaded} />

      <section className="ff-course-body">
        {/* Top breadcrumb + compact Week Switcher */}
        <div className="ff-week-topbar">
          <Link to="/" className="ff-btn ff-btn-sm" data-testid="week-back-all">
            <IconArrowLeft size={14} />
            <span>All Weeks</span>
          </Link>

          <nav className="ff-week-switcher" aria-label="Switch week">
            {COURSE_WEEKS.map((w) => {
              const active = w.week === courseWeek.week;
              return (
                <Link
                  key={w.week}
                  to={`/week/${w.week}`}
                  className={`ff-week-switch-pill${active ? ' active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  data-testid={`switch-week-${w.week}`}
                >
                  Week {w.week}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Week Chapter Header */}
        <div className="ff-week-banner">
          <div className="ff-week-card-head">
            <div className="ff-stack-sm" style={{ gap: 5 }}>
              <div className="ff-row" style={{ gap: 8 }}>
                <span className="ff-week-eyebrow">
                  Week {courseWeek.week} · Days {courseWeek.dayStart}–{courseWeek.dayEnd}
                </span>
                <span className="ff-week-stage-pill">{courseWeek.stage}</span>
              </div>
              <h1 style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.05rem)' }}>
                Week {courseWeek.week}: {courseWeek.title}
              </h1>
              <p className="ff-muted" style={{ fontSize: '0.95rem', maxWidth: '62ch', lineHeight: 1.58 }}>
                {courseWeek.focus}
              </p>
            </div>
            <div className="ff-muted" style={{ fontSize: '0.86rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {weekDaysDone} of {courseWeek.lessons.length} lessons finished
            </div>
          </div>

          <div className="ff-bar-track" style={{ height: 6 }}>
            {statesLoaded && (
              <div
                className="ff-bar-fill"
                style={{
                  width: `${weekPct}%`,
                  background: weekReady && qPassed ? 'var(--ff-emerald)' : undefined,
                }}
              />
            )}
          </div>
        </div>

        {/* This week's 7 Lessons + 1 Checkpoint Quiz */}
        {statesLoaded && (
        <div className="ff-week-group" data-testid={`week-${courseWeek.week}-group`}>
          {courseWeek.lessons.map((lesson) => {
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

          {qDef && (
            <div
              className={`ff-quiz-card${qPassed ? ' passed' : ''}`}
              data-testid={`week-${courseWeek.week}-quiz-card`}
            >
              <div className="ff-row-between" style={{ alignItems: 'flex-start', gap: 12 }}>
                <div>
                  <div
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: qPassed ? 'var(--ff-emerald)' : 'var(--ff-cloth)',
                    }}
                  >
                    Week {courseWeek.week} Checkpoint · After Days {qDef.dayRange[0]}–{qDef.dayRange[1]}
                  </div>
                  <h2 style={{ fontSize: '1.3rem', letterSpacing: '-0.02em', marginTop: 2 }}>{qDef.title}</h2>
                  <p className="ff-muted" style={{ fontSize: '0.92rem', marginTop: 3 }}>
                    {qDef.subtitle}
                  </p>
                </div>
                <span className="ff-muted ff-row" style={{ gap: 6, fontSize: '0.86rem', fontWeight: 600 }}>
                  <IconClock size={15} /> About {qDef.minutes} min
                </span>
              </div>

              <div className="ff-row" style={{ gap: 8 }}>
                <span className="ff-topic-tag">
                  {qTotal} mixed questions · 4 parts
                </span>
                <span className="ff-topic-tag">
                  {weekReady
                    ? `All ${courseWeek.lessons.length} days complete · Ready`
                    : `Recommended after Days ${qDef.dayRange[0]}–${qDef.dayRange[1]} (${weekDaysDone}/${courseWeek.lessons.length} done) · Open anytime`}
                </span>
                {qState?.bestPct !== null && qState?.bestPct !== undefined && (
                  <span
                    className={`ffq-band-pill ${
                      qState.bestPct >= QUIZ_MASTERY_PCT ? 'mastered' : qPassed ? 'passed' : 'review'
                    }`}
                    data-testid={`week-${courseWeek.week}-quiz-best`}
                  >
                    Best: {qState.bestPct}% ({qState.bestScore}/{qTotal})
                  </span>
                )}
              </div>

              <div className="ff-row" style={{ gap: 12, paddingTop: 2 }}>
                <Link
                  to={`/quiz/${courseWeek.week}`}
                  className={`ff-btn ${!qPassed ? 'ff-btn-primary' : ''} ff-btn-lg`}
                  onClick={() => {
                    if (recap?.shouldSuggestToday) void dismissRecapPrompt();
                  }}
                  data-testid={`open-week-${courseWeek.week}-quiz`}
                >
                  <span>{quizBtnLabel}</span>
                  <IconArrowRight size={16} />
                </Link>
                <span className="ff-muted" style={{ fontSize: '0.86rem' }}>
                  All missed questions automatically transfer to Daily Recap.
                </span>
              </div>
            </div>
          )}
        </div>
        )}

        {/* Bottom Prev / Next Week Footer */}
        <div className="ff-week-footer">
          <div>
            {prevWeek ? (
              <Link to={`/week/${prevWeek.week}`} className="ff-btn ff-btn-sm" data-testid={`footer-prev-week-${prevWeek.week}`}>
                <IconArrowLeft size={14} />
                <span>Week {prevWeek.week}: {prevWeek.title}</span>
              </Link>
            ) : (
              <Link to="/" className="ff-btn ff-btn-sm">
                <IconArrowLeft size={14} />
                <span>All Weeks</span>
              </Link>
            )}
          </div>
          {nextWeek && (
            <Link to={`/week/${nextWeek.week}`} className="ff-btn ff-btn-sm" data-testid={`footer-next-week-${nextWeek.week}`}>
              <span>Week {nextWeek.week}: {nextWeek.title}</span>
              <IconArrowRight size={14} />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
