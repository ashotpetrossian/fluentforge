import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QUIZ_MASTERY_PCT, type LessonStateResponse, type QuizStateResponse } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { CourseSidebar } from '../components/CourseSidebar';
import { IconArrowRight, IconCheck } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { LESSONS, SECTION_COUNT } from '../lessons';
import { countAnswered, getAllQuizQuestions } from '../lib/quizCheck';
import { COURSE_WEEKS } from '../lib/weeks';

export function DashboardPage() {
  const { profile, recap, refreshRecap, dismissRecapPrompt } = useApp();
  const navigate = useNavigate();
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
  }, [refreshRecap]);

  const byId = new Map(savedLessons.map((l) => [l.lessonId, l]));
  const quizById = new Map(savedQuizzes.map((q) => [q.quizId, q]));
  const totalDone = savedLessons.reduce((sum, l) => sum + l.sectionsDone.length, 0);
  const totalSections = LESSONS.length * SECTION_COUNT;

  return (
    <div className="ff-course-sheet" data-testid="dashboard-page">
      <CourseSidebar totalDone={totalDone} ready={statesLoaded} />

      <section className="ff-course-body">
        <div className="ff-stack-sm" style={{ gap: 8 }}>
          <h1 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)' }}>Good to see you, {profile?.displayName ?? 'Learner'}</h1>
          <p className="ff-muted" style={{ fontSize: '0.98rem', maxWidth: '60ch', lineHeight: 1.6 }}>
            {totalDone === totalSections
              ? 'You finished every available week. Open any week to review its lessons and quiz, or open your Profile to see your charts.'
              : totalDone > 0
                ? 'Choose a week below to pick up where you stopped. Each week combines 7 lessons and 1 checkpoint quiz.'
                : 'Choose a week below to begin. Each week combines 7 guided lessons and 1 Weekly Checkpoint Quiz.'}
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

        {/* Main page shows ONLY the Weeks (each Week opens its 7 lessons + 1 quiz) */}
        {statesLoaded && (
        <div className="ff-stack" data-testid="weeks-list">
          {COURSE_WEEKS.map((w) => {
            const weekDaysDone = w.lessons.filter(
              (l) => (byId.get(l.id)?.sectionsDone.length ?? 0) === SECTION_COUNT,
            ).length;
            const weekSectionsDone = w.lessons.reduce(
              (sum, l) => sum + (byId.get(l.id)?.sectionsDone.length ?? 0),
              0,
            );
            const weekSectionsTotal = w.lessons.length * SECTION_COUNT;
            const weekPct = weekSectionsTotal > 0 ? Math.round((weekSectionsDone / weekSectionsTotal) * 100) : 0;

            const qDef = w.quiz;
            const qState = qDef ? quizById.get(qDef.id) : undefined;
            const qTotal = qDef ? getAllQuizQuestions(qDef).length : 0;
            const qAnswered = qDef && qState ? countAnswered(qDef, qState.answers) : 0;
            const qPassed = qState?.passed ?? false;
            const qInProgress = qState?.status === 'in_progress' && qAnswered > 0;
            const qBestPct = qState?.bestPct ?? null;

            const anyStarted =
              weekSectionsDone > 0 ||
              w.lessons.some((l) => Boolean(byId.get(l.id)?.updatedAt)) ||
              qAnswered > 0 ||
              qBestPct !== null;
            const allLessonsDone = weekDaysDone === w.lessons.length;
            const weekComplete = allLessonsDone && (!qDef || qPassed);

            const nextLesson = w.lessons.find(
              (l) => (byId.get(l.id)?.sectionsDone.length ?? 0) < SECTION_COUNT,
            );

            const btnLabel = weekComplete
              ? `Review Week ${w.week}`
              : anyStarted
                ? `Continue Week ${w.week}`
                : `Open Week ${w.week}`;

            const statusLabel = weekComplete
              ? 'Week Complete'
              : allLessonsDone && qDef
                ? 'Ready for Quiz'
                : anyStarted
                  ? 'In Progress'
                  : `${w.lessons.length} Lessons · ${qDef ? '1 Quiz' : 'No Quiz'}`;

            const statusTone = weekComplete
              ? 'complete'
              : anyStarted
                ? 'active'
                : 'ready';

            const helperNote = weekComplete
              ? `All ${w.lessons.length} lessons complete · Quiz passed (${qBestPct}%)`
              : allLessonsDone && qDef
                ? qInProgress
                  ? `All ${w.lessons.length} lessons done · Quiz in progress (${qAnswered}/${qTotal})`
                  : qBestPct !== null
                    ? `All ${w.lessons.length} lessons done · Quiz best ${qBestPct}%`
                    : `All ${w.lessons.length} lessons done · Ready for Week ${w.week} Quiz`
                : nextLesson && anyStarted
                  ? `Next up: Day ${nextLesson.day} — ${nextLesson.title}`
                  : `${w.lessons.length} lessons + ${qDef ? '1 Weekly Checkpoint Quiz' : 'practice'}`;

            return (
              <article
                key={w.week}
                className={`ff-week-card${weekComplete ? ' complete' : ''}`}
                data-testid={`week-${w.week}-card`}
              >
                <div className="ff-week-card-head">
                  <div className="ff-stack-sm" style={{ gap: 4 }}>
                    <div className="ff-row" style={{ gap: 8 }}>
                      <span className="ff-week-eyebrow">
                        Week {w.week} · Days {w.dayStart}–{w.dayEnd}
                      </span>
                      <span className="ff-week-stage-pill">{w.stage}</span>
                    </div>
                    <h2 style={{ fontSize: '1.38rem', letterSpacing: '-0.02em' }}>
                      Week {w.week}: {w.title}
                    </h2>
                    <p className="ff-muted" style={{ fontSize: '0.92rem', maxWidth: '62ch', lineHeight: 1.55 }}>
                      {w.focus}
                    </p>
                  </div>

                  <span className={`ff-week-status-pill ${statusTone}`}>{statusLabel}</span>
                </div>

                {/* Compact 7-day + 1-quiz visual progress strip */}
                <div className="ff-week-mini-strip" aria-label={`Week ${w.week} progress overview`}>
                  {w.lessons.map((lesson) => {
                    const st = byId.get(lesson.id);
                    const secDone = st?.sectionsDone.length ?? 0;
                    const isDone = secDone === SECTION_COUNT;
                    const isStarted = !isDone && (secDone > 0 || Boolean(st?.updatedAt));
                    return (
                      <span
                        key={lesson.id}
                        className={`ff-week-mini-slot${isDone ? ' done' : isStarted ? ' started' : ''}`}
                        title={`Day ${lesson.day}: ${lesson.title} (${secDone}/${SECTION_COUNT} sections)`}
                      >
                        {isDone && <IconCheck size={12} />}
                        <span>Day {lesson.day}</span>
                      </span>
                    );
                  })}
                  {qDef && (
                    <span
                      className={`ff-week-mini-slot quiz${
                        qPassed ? ' done' : qInProgress || qBestPct !== null ? ' started' : ''
                      }`}
                      title={
                        qBestPct !== null
                          ? `Week ${w.week} Quiz — Best: ${qBestPct}%`
                          : qInProgress
                            ? `Week ${w.week} Quiz — ${qAnswered}/${qTotal} answered`
                            : `Week ${w.week} Checkpoint Quiz (${qTotal} questions)`
                      }
                      data-testid={`week-${w.week}-card-quiz-pill`}
                    >
                      {qPassed && <IconCheck size={12} />}
                      <span>
                        {qBestPct !== null
                          ? `Quiz ${qBestPct}%`
                          : qInProgress
                            ? `Quiz ${qAnswered}/${qTotal}`
                            : 'Quiz'}
                      </span>
                    </span>
                  )}
                </div>

                {/* Week progress bar + summary */}
                <div className="ff-stack-sm" style={{ gap: 7 }}>
                  <div className="ff-row-between" style={{ fontSize: '0.84rem' }}>
                    <span className="ff-muted" style={{ fontWeight: 600 }}>
                      <strong style={{ color: 'var(--ff-ink)' }}>
                        {weekDaysDone} of {w.lessons.length}
                      </strong>{' '}
                      lessons finished · {weekSectionsDone}/{weekSectionsTotal} sections
                    </span>
                    {qBestPct !== null && (
                      <span
                        className={`ffq-band-pill ${
                          qBestPct >= QUIZ_MASTERY_PCT ? 'mastered' : qPassed ? 'passed' : 'review'
                        }`}
                        data-testid={`week-${w.week}-card-quiz-best`}
                      >
                        Quiz Best: {qBestPct}%
                      </span>
                    )}
                  </div>
                  <div className="ff-bar-track" style={{ height: 6 }}>
                    <div
                      className="ff-bar-fill"
                      style={{
                        width: `${weekPct}%`,
                        background: weekComplete ? 'var(--ff-emerald)' : undefined,
                      }}
                    />
                  </div>
                </div>

                {/* Primary CTA */}
                <div className="ff-row" style={{ gap: 14, paddingTop: 2 }}>
                  <Link
                    to={`/week/${w.week}`}
                    className={`ff-btn ${!weekComplete ? 'ff-btn-primary' : ''} ff-btn-lg`}
                    data-testid={`open-week-${w.week}`}
                  >
                    <span>{btnLabel}</span>
                    <IconArrowRight size={16} />
                  </Link>
                  <span className="ff-muted" style={{ fontSize: '0.86rem' }}>
                    {helperNote}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
        )}
      </section>
    </div>
  );
}
