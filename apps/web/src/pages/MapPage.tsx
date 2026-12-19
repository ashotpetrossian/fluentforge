import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CurriculumOverviewResponse, DaySummary, StepKey } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { GAME_META } from '../games/registry';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconGamepad,
  IconSpark,
  IconTrophy,
} from '../components/Icons';

const PHASE_META: Record<1 | 2 | 3, { label: string; level: string; weeksRange: string; tagline: string }> = {
  1: {
    label: 'Phase 1 · Foundations',
    level: 'A2+',
    weeksRange: 'Weeks 1–4',
    tagline: 'Daily routines, verb patterns, past stories & future goals',
  },
  2: {
    label: 'Phase 2 · Expansion',
    level: 'B1',
    weeksRange: 'Weeks 5–8',
    tagline: 'Workplace diplomacy, trends, hypotheticals & clear explanations',
  },
  3: {
    label: 'Phase 3 · Fluency',
    level: 'B1+',
    weeksRange: 'Weeks 9–12',
    tagline: 'Persuasion, operations, STAR stories & natural spontaneous speech',
  },
};

const STEP_LABELS: Record<StepKey, string> = {
  warmup: 'Warmup',
  reading: 'Reading',
  lab: 'Lab',
  game: 'Games',
  output: 'Writing & Speaking',
  review: 'Review',
  arena: 'Arena',
  boss: 'Weekly Boss',
  consolidation: 'Review Sweep',
  exam: 'Milestone Exam',
};

function cleanEditorialText(text: string): string {
  return text.replace(/\s*\(fixes[^)]*\)/gi, '').trim();
}

function dayKindBadge(kind: DaySummary['kind']): { label: string; cls: string } {
  switch (kind) {
    case 'core':
      return { label: 'Core Lesson', cls: 'ff-badge' };
    case 'arena':
      return { label: 'Game Arena', cls: 'ff-badge ff-badge-cobalt' };
    case 'boss':
      return { label: 'Weekly Checkpoint', cls: 'ff-badge ff-badge-indigo' };
    case 'consolidation':
      return { label: 'Review Sweep', cls: 'ff-badge ff-badge-emerald' };
    case 'milestone_exam':
      return { label: 'CEFR Milestone Exam', cls: 'ff-badge ff-badge-amber' };
  }
}

export function MapPage() {
  const { progress } = useApp();
  const [overview, setOverview] = useState<CurriculumOverviewResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedWeekNum, setSelectedWeekNum] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    void api
      .overview()
      .then((res) => {
        if (active) setOverview(res);
      })
      .catch((err) => {
        if (active) setError(errorMessage(err));
      });
    return () => {
      active = false;
    };
  }, []);

  const completedSet = new Set(progress?.days.filter((d) => d.completed).map((d) => d.day) ?? []);
  const currentDay = progress?.currentDay ?? 1;
  const resumeDay = progress?.lastDay ?? currentDay;
  const resumeStep = progress?.lastStep ?? 'warmup';
  const totalCompleted = completedSet.size;
  const totalPct = Math.round((totalCompleted / 90) * 100);

  // Default to the week containing the learner's current/paused day
  const defaultWeekNum =
    overview?.weeks.find((w) => w.days.some((d) => d.day === resumeDay))?.week ?? 1;
  const activeWeekNum = selectedWeekNum ?? defaultWeekNum;
  const activeWeek = overview?.weeks.find((w) => w.week === activeWeekNum) ?? overview?.weeks[0] ?? null;
  const activePhase: 1 | 2 | 3 = activeWeek?.phase ?? 1;
  const phaseWeeks = overview?.weeks.filter((w) => w.phase === activePhase) ?? [];

  const selectPhase = (phase: 1 | 2 | 3) => {
    if (!overview) return;
    const weeksInPhase = overview.weeks.filter((w) => w.phase === phase);
    const firstIncomplete = weeksInPhase.find((w) => w.days.some((d) => !completedSet.has(d.day)));
    setSelectedWeekNum((firstIncomplete ?? weeksInPhase[0])?.week ?? 1);
  };

  const weekDoneCount = activeWeek ? activeWeek.days.filter((d) => completedSet.has(d.day)).length : 0;
  const weekPct = activeWeek ? Math.round((weekDoneCount / activeWeek.days.length) * 100) : 0;
  const featuredGame = activeWeek ? GAME_META[activeWeek.featuredGame] : null;

  return (
    <div className="ff-stack-lg" data-testid="map-page">
      {/* Calm Header */}
      <div className="ff-page-header">
        <div>
          <span className="ff-kicker">12-Week Guided Syllabus · One Week at a Time</span>
          <h1>Weekly Study Plan</h1>
          <p className="ff-muted" style={{ marginTop: 4 }}>
            Focus on one clear 7-day plan at a time. Switch weeks or phases anytime to preview or jump ahead.
          </p>
        </div>
        <div className="ff-row">
          <span className="ff-badge ff-badge-indigo ff-mono">
            {totalCompleted}/90 days · {totalPct}%
          </span>
          <Link to={`/day/${resumeDay}`} className="ff-btn ff-btn-primary">
            <span>Jump to Day {resumeDay}</span>
            <IconArrowRight size={16} />
          </Link>
        </div>
      </div>

      {error && <div className="ff-banner ff-banner-error">{error}</div>}
      {!overview && !error && <div className="ff-card ff-muted">Loading your weekly study plan…</div>}

      {overview && activeWeek && (
        <>
          {/* Step 1: 3-Phase Selector */}
          <div className="ff-phase-bar" role="tablist" aria-label="Course phases">
            {([1, 2, 3] as const).map((phase) => {
              const meta = PHASE_META[phase];
              const weeksInPhase = overview.weeks.filter((w) => w.phase === phase);
              const totalInPhase = weeksInPhase.reduce((acc, w) => acc + w.days.length, 0);
              const doneInPhase = weeksInPhase.reduce(
                (acc, w) => acc + w.days.filter((d) => completedSet.has(d.day)).length,
                0,
              );
              const isSelected = activePhase === phase;
              return (
                <button
                  key={phase}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ff-phase-btn${isSelected ? ' active' : ''}`}
                  onClick={() => selectPhase(phase)}
                  data-testid={`phase-tab-${phase}`}
                >
                  <div className="ff-row-between" style={{ width: '100%' }}>
                    <span className="ff-badge ff-badge-indigo">{meta.level}</span>
                    <span className="ff-mono ff-muted" style={{ fontSize: '0.78rem' }}>
                      {doneInPhase}/{totalInPhase} days
                    </span>
                  </div>
                  <strong style={{ fontSize: '1.02rem', marginTop: 4 }}>{meta.label}</strong>
                  <span className="ff-muted" style={{ fontSize: '0.82rem' }}>
                    {meta.weeksRange} · {meta.tagline}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step 2: 4-Week Selector Strip for the Active Phase */}
          <div className="ff-week-strip" role="tablist" aria-label={`Phase ${activePhase} weeks`}>
            {phaseWeeks.map((week) => {
              const done = week.days.filter((d) => completedSet.has(d.day)).length;
              const pctW = Math.round((done / week.days.length) * 100);
              const isSelected = week.week === activeWeek.week;
              const containsResume = week.days.some((d) => d.day === resumeDay);
              return (
                <button
                  key={week.week}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ff-week-pill${isSelected ? ' active' : ''}`}
                  onClick={() => setSelectedWeekNum(week.week)}
                  data-testid={`week-tab-${week.week}`}
                >
                  <div className="ff-row-between" style={{ width: '100%' }}>
                    <span className="ff-mono" style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ff-indigo)' }}>
                      Week {week.week}
                    </span>
                    {containsResume ? (
                      <span className="ff-badge ff-badge-emerald" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                        Current
                      </span>
                    ) : (
                      <span className="ff-mono ff-muted" style={{ fontSize: '0.76rem' }}>
                        {done}/{week.days.length}
                      </span>
                    )}
                  </div>
                  <strong style={{ fontSize: '0.92rem', lineHeight: 1.35, color: 'var(--ff-ink)' }}>
                    {cleanEditorialText(week.theme)}
                  </strong>
                  <div className="ff-bar-track" style={{ height: 6, marginTop: 'auto' }}>
                    <div
                      className={`ff-bar-fill${done === week.days.length ? ' emerald' : ''}`}
                      style={{ width: `${pctW}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step 3: ONE Big, Spacious Active Week Card + Clear Day-by-Day Plan */}
          <section className="ff-stack" data-testid={`active-week-${activeWeek.week}`}>
            <div className="ff-hero-card ff-stack">
              <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
                <div style={{ maxWidth: 680 }}>
                  <span className="ff-kicker">
                    Phase {activeWeek.phase} · Week {activeWeek.week} of 12 · Days {activeWeek.days[0]?.day}–
                    {activeWeek.days[activeWeek.days.length - 1]?.day}
                  </span>
                  <h2 style={{ fontSize: '1.55rem' }}>{cleanEditorialText(activeWeek.theme)}</h2>
                </div>
                <div className="ff-row">
                  {featuredGame && (
                    <span className="ff-badge ff-badge-amber">
                      <IconGamepad size={14} />
                      <span>Featured: {featuredGame.title}</span>
                    </span>
                  )}
                  <span className="ff-badge ff-badge-emerald ff-mono">
                    {weekDoneCount}/{activeWeek.days.length} done ({weekPct}%)
                  </span>
                </div>
              </div>

              <div className="ff-bar-track" style={{ height: 10 }}>
                <div
                  className={`ff-bar-fill${weekDoneCount === activeWeek.days.length ? ' emerald' : ''}`}
                  style={{ width: `${weekPct}%` }}
                />
              </div>

              <div className="ff-grid-3" style={{ fontSize: '0.88rem' }}>
                <div className="ff-card" style={{ padding: '14px 16px' }}>
                  <span className="ff-kicker" style={{ marginBottom: 4 }}>
                    Grammar Focus
                  </span>
                  <p style={{ color: 'var(--ff-ink)', fontWeight: 500 }}>{activeWeek.grammarFocus}</p>
                </div>
                <div className="ff-card" style={{ padding: '14px 16px' }}>
                  <span className="ff-kicker" style={{ marginBottom: 4 }}>
                    Speech &amp; Spelling
                  </span>
                  <p style={{ color: 'var(--ff-ink)', fontWeight: 500 }}>{activeWeek.pronunciationFocus}</p>
                </div>
                <div className="ff-card" style={{ padding: '14px 16px' }}>
                  <span className="ff-kicker" style={{ marginBottom: 4 }}>
                    Weekly Outcome
                  </span>
                  <p style={{ color: 'var(--ff-ink)', fontWeight: 500 }}>
                    {cleanEditorialText(activeWeek.outputDeliverable)}
                  </p>
                </div>
              </div>
            </div>

            {/* Big, Un-Truncated Day-by-Day Schedule */}
            <div className="ff-stack-sm">
              <div className="ff-row-between">
                <h3 style={{ fontSize: '1.12rem' }}>
                  Week {activeWeek.week} Schedule ({activeWeek.days.length} Days)
                </h3>
                <span className="ff-muted" style={{ fontSize: '0.84rem' }}>
                  Click any day to open or review its lesson
                </span>
              </div>

              <div className="ff-day-agenda">
                {activeWeek.days.map((d, idx) => {
                  const isDone = completedSet.has(d.day);
                  const isPausedHere = d.day === resumeDay;
                  const isExam = d.kind === 'milestone_exam';
                  const kind = dayKindBadge(d.kind);
                  const rowCls = `ff-day-row${isDone ? ' done' : isExam ? ' milestone' : isPausedHere ? ' current' : ''}`;

                  return (
                    <Link key={d.day} to={`/day/${d.day}`} className={rowCls} data-testid={`map-day-${d.day}`}>
                      <div className="ff-day-index">
                        <span className="ff-day-num">Day {d.day}</span>
                        <span className="ff-day-weekday">
                          Day {idx + 1} of {activeWeek.days.length}
                        </span>
                      </div>

                      <div className="ff-stack-sm" style={{ gap: 7, minWidth: 0 }}>
                        <div className="ff-day-title">{d.title}</div>
                        <div className="ff-row" style={{ gap: 8 }}>
                          <span className={kind.cls}>
                            {isExam && <IconTrophy size={13} />}
                            {kind.label}
                          </span>
                          <span className="ff-muted ff-row" style={{ fontSize: '0.82rem', gap: 5 }}>
                            <IconClock size={14} />
                            <span>~{d.estimatedMinutes} min</span>
                          </span>
                        </div>
                      </div>

                      <div className="ff-row" style={{ gap: 10, justifyContent: 'flex-end' }}>
                        {isDone ? (
                          <span className="ff-badge ff-badge-emerald">
                            <IconCheck size={13} /> Completed
                          </span>
                        ) : isPausedHere ? (
                          <span className="ff-badge ff-badge-indigo">
                            <IconSpark size={13} /> Paused · {STEP_LABELS[resumeStep]}
                          </span>
                        ) : null}

                        <span className={`ff-btn ff-btn-sm ${isPausedHere && !isDone ? 'ff-btn-primary' : ''}`}>
                          <span>{isDone ? 'Review' : isPausedHere ? 'Resume' : 'Start'}</span>
                          <IconArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Effortless Week-to-Week Navigation */}
            <div className="ff-row-between" style={{ paddingTop: 6 }}>
              <button
                type="button"
                className="ff-btn"
                disabled={activeWeek.week <= 1}
                onClick={() => setSelectedWeekNum(Math.max(1, activeWeek.week - 1))}
              >
                <IconArrowLeft size={16} />
                <span>Previous Week</span>
              </button>
              <span className="ff-mono ff-muted" style={{ fontSize: '0.85rem' }}>
                Week {activeWeek.week} of {overview.weeks.length}
              </span>
              <button
                type="button"
                className="ff-btn"
                disabled={activeWeek.week >= overview.weeks.length}
                onClick={() => setSelectedWeekNum(Math.min(overview.weeks.length, activeWeek.week + 1))}
              >
                <span>Next Week</span>
                <IconArrowRight size={16} />
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
