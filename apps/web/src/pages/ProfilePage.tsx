import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { LessonStateResponse, QuizStateResponse } from '@fluentforge/curriculum';
import { api } from '../api/client';
import { useApp } from '../context/AppContext';
import { LESSONS, SECTION_COUNT } from '../lessons';
import {
  computeProfileAnalytics,
  computeQuizAnalytics,
  type LessonAnalytics,
  type QuizAnalytics,
  type SkillMetric,
} from '../lib/profileAnalytics';
import { ALL_ASSESSMENTS, QUIZZES } from '../quizzes';
import { IconArrowRight, IconBook, IconCheck, IconClock, IconSettings, IconSpark } from '../components/Icons';

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'L';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Not started yet';
  try {
    return new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Saved';
  }
}

// ---------------------------------------------------------------------------
// 1. SVG Double-Ring Mastery Gauge (Course Completion + Accuracy)
// ---------------------------------------------------------------------------

function MasteryRingGauge({ completionPct, accuracyPct }: { completionPct: number; accuracyPct: number | null }) {
  const outerR = 62;
  const innerR = 47;
  const outerC = 2 * Math.PI * outerR;
  const innerC = 2 * Math.PI * innerR;
  const outerDash = outerC * (completionPct / 100);
  const innerDash = innerC * ((accuracyPct ?? 0) / 100);

  return (
    <div className="ffp-gauge-wrap" data-testid="profile-mastery-ring">
      <svg viewBox="0 0 160 160" width="152" height="152" role="img" aria-label={`Course completion ${completionPct}% and answer accuracy ${accuracyPct ?? 0}%`}>
        <g transform="rotate(-90 80 80)">
          {/* Outer track: completion */}
          <circle cx="80" cy="80" r={outerR} fill="none" stroke="#DCE5F2" strokeWidth="10" />
          {completionPct > 0 && (
            <circle
              cx="80"
              cy="80"
              r={outerR}
              fill="none"
              stroke="#183B7E"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${outerDash} ${outerC}`}
              style={{ transition: 'stroke-dasharray 500ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            />
          )}
          {/* Inner track: accuracy */}
          <circle cx="80" cy="80" r={innerR} fill="none" stroke="#E0EFE8" strokeWidth="8" />
          {accuracyPct !== null && (
            <circle
              cx="80"
              cy="80"
              r={innerR}
              fill="none"
              stroke="#157A4B"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${innerDash} ${innerC}`}
              style={{ transition: 'stroke-dasharray 500ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            />
          )}
        </g>
        <text x="80" y="75" textAnchor="middle" fill="#141B29" fontSize="24" fontWeight="800" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {completionPct}%
        </text>
        <text x="80" y="95" textAnchor="middle" fill="#4E5B70" fontSize="11" fontWeight="600">
          Course Done
        </text>
      </svg>

      <div className="ffp-gauge-legend">
        <div className="ffp-legend-row">
          <span className="ffp-swatch" style={{ background: '#183B7E' }} />
          <span>Course Progress</span>
          <strong>{completionPct}%</strong>
        </div>
        <div className="ffp-legend-row">
          <span className="ffp-swatch" style={{ background: '#157A4B' }} />
          <span>Answer Accuracy</span>
          <strong>{accuracyPct !== null ? `${accuracyPct}%` : '—'}</strong>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Interactive 5-Pillar English Competency Radar Diagram (SVG Pentagon)
// ---------------------------------------------------------------------------

function SkillRadarDiagram({
  skills,
  selected,
  onSelect,
}: {
  skills: readonly SkillMetric[];
  selected: SkillMetric['key'];
  onSelect: (k: SkillMetric['key']) => void;
}) {
  const cx = 170;
  const cy = 148;
  const maxR = 96;
  const rings = [25, 50, 75, 100];

  const point = (index: number, pctValue: number): [number, number] => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / skills.length;
    const r = (pctValue / 100) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const ringPath = (pctValue: number) =>
    skills
      .map((_, i) => point(i, pctValue))
      .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
      .join(' ');

  // Keep a small visible core (6%) even at 0% so the radar geometry stays crisp
  const dataPath = skills
    .map((s, i) => point(i, Math.max(6, s.pct)))
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

  const activeSkill = skills.find((s) => s.key === selected) ?? skills[0]!;

  return (
    <div className="ffp-viz-card" data-testid="profile-radar-chart">
      <div className="ffp-viz-head">
        <div>
          <h3>5-Skill Competency Radar</h3>
          <p className="ff-muted">Click any skill point to inspect your live score across Cambridge pillars.</p>
        </div>
      </div>

      <svg viewBox="0 0 340 296" style={{ width: '100%', height: 'auto', maxWidth: 360, margin: '0 auto', display: 'block' }} role="img" aria-label="Five-pillar English skill radar chart">
        {/* Concentric pentagon grid */}
        <g pointerEvents="none">
          {rings.map((r) => (
            <polygon
              key={r}
              points={ringPath(r)}
              fill={r === 100 ? '#FAFBF9' : 'none'}
              stroke="#D7DFEC"
              strokeWidth={r === 100 ? '1.4' : '1'}
              strokeDasharray={r === 100 ? undefined : '3 3'}
            />
          ))}
          {/* Percentage scale ticks along top vertical axis */}
          {[50, 100].map((r) => (
            <text key={r} x={cx + 6} y={cy - (r / 100) * maxR + 4} fill="#7B8798" fontSize="9.5" fontWeight="600">
              {r}%
            </text>
          ))}

          {/* Axis spokes */}
          {skills.map((s, i) => {
            const [x, y] = point(i, 100);
            return <line key={s.key} x1={cx} y1={cy} x2={x} y2={y} stroke="#D7DFEC" strokeWidth="1" />;
          })}

          {/* Learner data polygon */}
          <polygon points={dataPath} fill="rgba(24, 59, 126, 0.16)" stroke="#183B7E" strokeWidth="2.5" strokeLinejoin="round" />
        </g>

        {/* Interactive skill vertices + labels */}
        {skills.map((s, i) => {
          const [vx, vy] = point(i, Math.max(6, s.pct));
          const [lx, ly] = point(i, 124);
          const isSel = s.key === selected;
          const anchor = Math.abs(lx - cx) < 12 ? 'middle' : lx < cx ? 'end' : 'start';
          const rx1 = Math.min(vx - 10, anchor === 'middle' ? lx - 28 : anchor === 'end' ? lx - 56 : lx - 4);
          const rx2 = Math.max(vx + 10, anchor === 'middle' ? lx + 28 : anchor === 'end' ? lx + 4 : lx + 56);
          const ry1 = Math.min(vy - 10, ly - 14);
          const ry2 = Math.max(vy + 10, ly + 16);
          return (
            <g key={s.key} style={{ cursor: 'pointer' }} onClick={() => onSelect(s.key)} onMouseEnter={() => onSelect(s.key)}>
              <rect x={rx1} y={ry1} width={rx2 - rx1} height={ry2 - ry1} rx="8" fill="transparent" />
              <circle cx={vx} cy={vy} r={isSel ? 13 : 9} fill={isSel ? 'rgba(201, 59, 43, 0.14)' : 'transparent'} />
              <circle
                cx={vx}
                cy={vy}
                r={isSel ? 6 : 4.5}
                fill={isSel ? '#C93B2B' : '#183B7E'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={lx}
                y={ly - 2}
                textAnchor={anchor}
                fill={isSel ? '#183B7E' : '#141B29'}
                fontSize="11.5"
                fontWeight={isSel ? '800' : '600'}
              >
                {s.shortLabel}
              </text>
              <text
                x={lx}
                y={ly + 12}
                textAnchor={anchor}
                fill={isSel ? '#C93B2B' : '#4E5B70'}
                fontSize="11"
                fontWeight="700"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {s.pct}%
              </text>
            </g>
          );
        })}
      </svg>

      <div className="ffp-radar-detail" data-testid="radar-detail">
        <div className="ff-row-between">
          <strong>{activeSkill.label}</strong>
          <span className="ff-mono" style={{ color: 'var(--ff-cloth)', fontWeight: 700 }}>
            {activeSkill.pct}%
          </span>
        </div>
        <p className="ff-muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
          {activeSkill.detail}
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Interactive Lesson Skill Comparison Bar Chart (SVG)
// ---------------------------------------------------------------------------

function LessonComparisonChart({ lessons }: { lessons: readonly LessonAnalytics[] }) {
  const [filter, setFilter] = useState<'all' | LessonAnalytics['lessonId']>('all');
  const pillars: { key: keyof LessonAnalytics['pillarPcts']; label: string }[] = [
    { key: 'vocabulary', label: 'Vocab' },
    { key: 'reading', label: 'Read' },
    { key: 'grammar', label: 'Grammar' },
    { key: 'exercises', label: 'Practice' },
    { key: 'writing', label: 'AI Coach' },
  ];

  const visible = filter === 'all' ? lessons : lessons.filter((l) => l.lessonId === filter);
  const colors = [
    '#183B7E', '#157A4B', '#C93B2B', '#9A5B06', '#0E7490', '#6D28D9', '#BE185D',
    '#0F766E', '#4F46E5', '#0284C7', '#D97706', '#65A30D', '#9333EA', '#0369A1',
    '#1D4ED8', '#047857', '#B91C1C', '#B45309', '#0891B2', '#7C3AED', '#DB2777',
  ];

  const chartH = 166;
  const topPad = 20;
  const leftPad = 36;
  const groupW = 76;

  return (
    <div className="ffp-viz-card" data-testid="profile-bar-chart">
      <div className="ffp-viz-head">
        <div>
          <h3>Lesson Skill Breakdown</h3>
          <p className="ff-muted">Compare your scores across all 5 Cambridge sections.</p>
        </div>
        <div
          className="ffl-row"
          role="group"
          aria-label="Filter chart by day"
          style={{ gap: 2, maxHeight: 92, overflowY: 'auto', paddingRight: 4 }}
        >
          {(
            [
              ['all', 'All'],
              ...lessons.map((l) => [l.lessonId, `Day ${l.day}`] as const),
            ] as readonly (readonly [typeof filter, string])[]
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={`ffl-speed${filter === val ? ' on' : ''}`}
              onClick={() => setFilter(val)}
              data-testid={`chart-filter-${val}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 430 226" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Grouped bar chart of lesson scores by skill">
        {/* Horizontal gridlines */}
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = topPad + chartH - (tick / 100) * chartH;
          return (
            <g key={tick}>
              <line x1={leftPad} y1={y} x2="418" y2={y} stroke="#E4EAF4" strokeWidth="1" />
              <text x={leftPad - 6} y={y + 4} textAnchor="end" fill="#7B8798" fontSize="10" fontWeight="600">
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Pillar groups */}
        {pillars.map((p, gi) => {
          const gx = leftPad + 16 + gi * groupW;
          const gap =
            visible.length >= 43
              ? 0.2
              : visible.length >= 22
                ? 0.4
                : visible.length >= 8
                  ? 1.2
                  : visible.length >= 6
                    ? 1.5
                    : visible.length === 5
                      ? 2
                      : visible.length === 4
                        ? 3
                        : visible.length === 3
                          ? 4
                          : 6;
          const barW =
            visible.length === 1
              ? 34
              : visible.length === 2
                ? 20
                : visible.length === 3
                  ? 14
                  : visible.length === 4
                    ? 11
                    : visible.length === 5
                      ? 9
                      : visible.length === 6
                        ? 7.5
                        : visible.length === 7
                          ? 6.5
                          : Math.max(0.7, Number(((64 - (visible.length - 1) * gap) / visible.length).toFixed(2)));
          const groupSpan = visible.length * barW + Math.max(0, visible.length - 1) * gap;
          const startX = gx + (52 - groupSpan) / 2;
          return (
            <g key={p.key}>
              {visible.map((lesson, bi) => {
                const v = lesson.pillarPcts[p.key];
                const h = Math.max(4, (v / 100) * chartH);
                const x = startX + bi * (barW + gap);
                const y = topPad + chartH - h;
                const fill = colors[(lesson.day - 1) % colors.length]!;
                return (
                  <g key={lesson.lessonId}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx="4"
                      fill={fill}
                      fillOpacity={v === 0 ? 0.22 : 0.92}
                      style={{ transition: 'height 350ms ease, y 350ms ease' }}
                    >
                      <title>{`Day ${lesson.day} · ${p.label}: ${v}%`}</title>
                    </rect>
                    {visible.length <= 3 && (
                      <text
                        x={x + barW / 2}
                        y={y - 5}
                        textAnchor="middle"
                        fill="#4E5B70"
                        fontSize={visible.length === 3 ? '8.5' : '9.5'}
                        fontWeight="700"
                      >
                        {v > 0 ? `${v}` : ''}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={gx + 26} y={topPad + chartH + 20} textAnchor="middle" fill="#141B29" fontSize="11.5" fontWeight="600">
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="ff-row"
        style={{ gap: '8px 14px', fontSize: '0.82rem', paddingTop: 6, maxHeight: 112, overflowY: 'auto', paddingRight: 6 }}
      >
        {visible.map((l) => (
          <span key={l.lessonId} className="ff-row" style={{ gap: 7, color: 'var(--ff-muted)', fontWeight: 600 }}>
            <span className="ffp-swatch" style={{ background: colors[(l.day - 1) % colors.length] }} />
            Day {l.day}: {l.title}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. CEFR A2 -> B1 Architectural Journey Roadmap Diagram (SVG)
// ---------------------------------------------------------------------------

function LearningJourneyDiagram({
  lessons,
  quizzes,
  onOpen,
}: {
  lessons: readonly LessonAnalytics[];
  quizzes: readonly QuizAnalytics[];
  onOpen: (path: string) => void;
}) {
  const daySub = (day: number): string => {
    const map: Record<number, string> = {
      1: 'Routines',
      2: 'Past Stories',
      3: 'Future Plans',
      4: 'Comparisons',
      5: 'Experiences',
      6: 'Advice & Rules',
      7: 'Verb Patterns',
      8: 'Past Cont.',
      9: '1st Cond.',
      10: 'For/Since',
      11: 'Quantifiers',
      12: 'Rel. Clauses',
      13: 'Past Habits',
      14: 'Possibility',
      15: 'State/Action',
      16: 'Articles',
      17: 'Passive',
      18: '2nd Cond.',
      19: 'Connectors',
      20: 'Polite Qs',
      21: 'Q Tags',
      22: 'Past Perf.',
      23: 'Reported',
      24: 'P.P. Cont.',
      25: 'Phrasals',
      26: '-ed / -ing',
      27: 'Ability',
      28: 'B1 Story',
      29: 'Past Modals',
      30: '3rd Cond.',
      31: 'Wishes',
      32: 'Whose / ,',
      33: 'Causative',
      34: 'Stop -ing/to',
      35: 'Fut. Perf.',
      36: 'Despite',
      37: 'Be Used To',
      38: 'So / Such',
      39: 'The More…',
      40: 'Had Better',
      41: 'Ext. Pass.',
      42: 'Clefts',
      43: 'Time Cl.',
      44: 'Indef. Pr.',
      45: 'Both/Neith.',
      46: 'By / Until',
      47: 'Adverbs',
      48: '0 vs. 1st',
      49: 'One / Other',
      50: 'Make / Do',
      51: 'Adj + Prep',
      52: 'Verb + Prep',
      53: 'Place/Move',
      54: 'Explain To',
      55: 'All / Every',
      56: 'Polite Req.',
      57: 'So That',
      58: 'Opinions',
      59: 'Weighing',
      60: 'Trends',
      61: 'Clarifying',
      62: 'Social Phr.',
      63: 'Markers',
      64: 'Tense Mix',
      65: 'Travel Lab',
      66: 'Work Lab',
      67: 'Health Lab',
      68: 'Reviews',
      69: 'B1 Detox',
      70: 'Capstone',
    };
    return map[day] ?? `Day ${day}`;
  };

  const weekMeta = (week: number): { title: string; sub: string } => {
    if (week === 1) return { title: 'Week 1', sub: 'A2 Core' };
    if (week === 2) return { title: 'Week 2', sub: 'A2+ Bridge' };
    if (week === 3) return { title: 'Week 3', sub: 'B1 Core' };
    if (week === 4) return { title: 'Week 4', sub: 'B1 Fluency' };
    if (week === 5) return { title: 'Week 5', sub: 'B1 Precision' };
    if (week === 6) return { title: 'Week 6', sub: 'B1 Upper' };
    if (week === 7) return { title: 'Week 7', sub: 'B1 Essentials' };
    if (week === 8) return { title: 'Week 8', sub: 'B1 Natural' };
    if (week === 9) return { title: 'Week 9', sub: 'B1 Discourse' };
    if (week === 10) return { title: 'Week 10', sub: 'B1 Graduation' };
    return { title: `Week ${week}`, sub: 'B1 Mastery' };
  };

  type JourneyNode = {
    id: string;
    label: string;
    sub: string;
    state: 'done' | 'active' | 'ready' | 'upcoming';
    to?: string;
    isQuiz?: boolean;
  };

  const quizByWeek = new Map(quizzes.map((q) => [q.week, q]));
  const maxDay = lessons.reduce((m, l) => Math.max(m, l.day), 1);
  const weekCount = Math.max(1, Math.ceil(maxDay / 7));

  const rows: { week: number; title: string; sub: string; nodes: JourneyNode[] }[] = [];
  for (let w = 1; w <= weekCount; w++) {
    const startDay = (w - 1) * 7 + 1;
    const endDay = w * 7;
    const weekLessons = lessons.filter((l) => l.day >= startDay && l.day <= endDay);
    const nodes: JourneyNode[] = weekLessons.map((l) => ({
      id: l.lessonId,
      label: `Day ${l.day}`,
      sub: daySub(l.day),
      state: l.finished ? 'done' : l.started ? 'active' : 'ready',
      to: `/day/${l.day}`,
    }));

    const wq = quizByWeek.get(w);
    if (wq) {
      nodes.push({
        id: wq.quizId,
        label: `Week ${wq.week} Quiz`,
        sub: wq.bestPct !== null ? `Best ${wq.bestPct}%` : '24-Item Check',
        state: wq.passed ? 'done' : wq.status !== 'not_started' || wq.attemptsCount > 0 ? 'active' : 'ready',
        to: `/quiz/${wq.week}`,
        isQuiz: true,
      });
    } else if (w === weekCount) {
      nodes.push({
        id: `upcoming-w${w}`,
        label: 'B1 Goal',
        sub: 'Coming next',
        state: 'upcoming',
      });
    }

    const meta = weekMeta(w);
    rows.push({ week: w, title: meta.title, sub: meta.sub, nodes });
  }

  const rowH = 104;
  const topPad = 14;
  const svgH = topPad + rows.length * rowH + 8;
  const firstNodeX = 158;
  const stepX = 104; // 8 slots cleanly across 960px viewBox (last x = 158 + 7*104 = 886)

  return (
    <div className="ffp-viz-card" data-testid="profile-journey-diagram">
      <div className="ffp-viz-head">
        <div>
          <h3>CEFR A2 → B1 Learning Journey</h3>
          <p className="ff-muted">Your coursebook lessons and weekly checkpoints organized by week along the Pre-Intermediate to Intermediate path.</p>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 960 ${svgH}`}
          style={{ width: '100%', height: 'auto', minWidth: 720, display: 'block' }}
          role="img"
          aria-label="CEFR A2 to B1 multi-week learning journey roadmap"
        >
          {rows.map((row, ri) => {
            const cy = topPad + ri * rowH + 38;
            const positioned = row.nodes.map((n, ni) => ({ ...n, x: firstNodeX + ni * stepX }));
            const trackStartX = positioned[0]?.x ?? firstNodeX;
            const trackEndX = positioned[positioned.length - 1]?.x ?? firstNodeX;
            let activeX = trackStartX;
            let anyStarted = false;
            for (const n of positioned) {
              if (n.state === 'done' || n.state === 'active') {
                activeX = n.x;
                anyStarted = true;
              }
            }
            const allDone = positioned.length > 0 && positioned.every((n) => n.state === 'done');

            return (
              <g key={row.week}>
                {/* Subtle row divider */}
                {ri > 0 && <line x1="12" y1={topPad + ri * rowH - 2} x2="948" y2={topPad + ri * rowH - 2} stroke="#EDF2F8" strokeWidth="1" />}

                {/* Week badge on the left */}
                <rect
                  x="12"
                  y={cy - 22}
                  width="92"
                  height="44"
                  rx="10"
                  fill={allDone ? '#EBF6F0' : '#EEF3FA'}
                  stroke={allDone ? '#B7DFCA' : '#C6D5EE'}
                  strokeWidth="1.2"
                />
                <text x="58" y={cy - 4} textAnchor="middle" fill={allDone ? '#157A4B' : '#183B7E'} fontSize="12" fontWeight="800">
                  {row.title}
                </text>
                <text x="58" y={cy + 13} textAnchor="middle" fill="#4E5B70" fontSize="10" fontWeight="600">
                  {row.sub}
                </text>

                {/* Row track */}
                {positioned.length > 1 && (
                  <>
                    <line x1={trackStartX} y1={cy} x2={trackEndX} y2={cy} stroke="#D7DFEC" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="5 5" />
                    {anyStarted && (
                      <line x1={trackStartX} y1={cy} x2={activeX} y2={cy} stroke="#183B7E" strokeWidth="4" strokeLinecap="round" />
                    )}
                  </>
                )}

                {positioned.map((n) => {
                  const fill =
                    n.state === 'done'
                      ? '#157A4B'
                      : n.state === 'active'
                        ? '#183B7E'
                        : n.state === 'ready'
                          ? '#FFFFFF'
                          : '#EEF3FA';
                  const stroke =
                    n.state === 'done'
                      ? '#157A4B'
                      : n.state === 'active' || n.state === 'ready'
                        ? n.isQuiz
                          ? '#9A5B06'
                          : '#183B7E'
                        : '#B5C4DC';
                  const inner = (
                    <g>
                      {n.state === 'active' && (
                        <circle cx={n.x} cy={cy} r="19" fill="none" stroke="#183B7E" strokeOpacity="0.24" strokeWidth="3" />
                      )}
                      {n.isQuiz ? (
                        <rect
                          x={n.x - 13}
                          y={cy - 13}
                          width="26"
                          height="26"
                          rx="7"
                          fill={fill}
                          stroke={stroke}
                          strokeWidth="2.4"
                        />
                      ) : (
                        <circle cx={n.x} cy={cy} r="13" fill={fill} stroke={stroke} strokeWidth="2.4" />
                      )}
                      {n.state === 'done' && (
                        <polyline
                          points={`${n.x - 5},${cy} ${n.x - 1},${cy + 4} ${n.x + 6},${cy - 4}`}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                      {n.state === 'active' && <circle cx={n.x} cy={cy} r="4.5" fill="#FFFFFF" />}
                      {n.state === 'ready' && <circle cx={n.x} cy={cy} r="4" fill={n.isQuiz ? '#9A5B06' : '#183B7E'} />}
                      <text
                        x={n.x}
                        y={cy + 31}
                        textAnchor="middle"
                        fill={n.state === 'upcoming' ? '#7B8798' : '#141B29'}
                        fontSize="12"
                        fontWeight="700"
                      >
                        {n.label}
                      </text>
                      <text x={n.x} y={cy + 47} textAnchor="middle" fill="#4E5B70" fontSize="10.4" fontWeight="500">
                        {n.sub}
                      </text>
                    </g>
                  );
                  return n.to ? (
                    <g
                      key={n.id}
                      role="link"
                      tabIndex={0}
                      style={{ cursor: 'pointer' }}
                      aria-label={`Open ${n.label}`}
                      onClick={() => onOpen(n.to!)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onOpen(n.to!);
                        }
                      }}
                    >
                      <rect x={n.x - 46} y={cy - 22} width="92" height="78" fill="transparent" pointerEvents="all" />
                      {inner}
                    </g>
                  ) : (
                    <g key={n.id}>{inner}</g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Profile Page
// ---------------------------------------------------------------------------

export function ProfilePage() {
  const { profile, quota, vault } = useApp();
  const navigate = useNavigate();
  const [savedList, setSavedList] = useState<LessonStateResponse[]>([]);
  const [savedQuizzes, setSavedQuizzes] = useState<QuizStateResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState<SkillMetric['key']>('grammar');

  useEffect(() => {
    let active = true;
    Promise.allSettled([api.lessonStates(), api.quizStates()])
      .then(([lessonRes, quizRes]) => {
        if (!active) return;
        if (lessonRes.status === 'fulfilled') setSavedList(lessonRes.value.lessons);
        if (quizRes.status === 'fulfilled') setSavedQuizzes(quizRes.value.quizzes);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const analytics = useMemo(() => computeProfileAnalytics(LESSONS, savedList), [savedList]);
  const weeklyQuizAnalytics = useMemo(() => computeQuizAnalytics(QUIZZES, savedQuizzes), [savedQuizzes]);
  const allAssessmentAnalytics = useMemo(() => computeQuizAnalytics(ALL_ASSESSMENTS, savedQuizzes), [savedQuizzes]);
  const words = vault?.cards ?? [];
  const topics = profile?.interests ?? [];

  // Choose the next lesson to continue
  const nextLesson =
    analytics.lessons.find((l) => !l.finished) ?? analytics.lessons[analytics.lessons.length - 1] ?? analytics.lessons[0];

  return (
    <div className="ffp-wrap" data-testid="profile-page">
      {/* Top Identity & Mastery Overview Band */}
      <section className="ffp-hero">
        <div className="ffp-identity">
          <span className="ffp-big-avatar" aria-hidden="true">
            {initialsOf(profile?.displayName ?? 'Learner')}
          </span>
          <div className="ff-stack-sm" style={{ gap: 6, minWidth: 0 }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
              {profile?.displayName ?? 'Learner'}
            </h1>
            <div className="ff-muted" style={{ fontSize: '0.94rem' }}>
              Pre-Intermediate → Intermediate (CEFR A2 → B1)
              {profile?.city ? ` · ${profile.city}` : ''}
              {profile?.jobTitle ? ` · ${profile.jobTitle}` : ''}
            </div>
            {topics.length > 0 && (
              <div className="ff-row" style={{ gap: 7, paddingTop: 4 }} data-testid="profile-topics">
                {topics.map((t) => (
                  <span key={t} className="ff-topic-tag">
                    {t}
                  </span>
                ))}
              </div>
            )}
            <div className="ff-row" style={{ gap: 10, paddingTop: 8 }}>
              {nextLesson && (
                <Link to={`/day/${nextLesson.day}`} className="ff-btn ff-btn-primary ff-btn-sm" data-testid="profile-continue-btn">
                  <span>
                    {nextLesson.finished
                      ? `Review Day ${nextLesson.day}`
                      : nextLesson.started
                        ? `Continue Day ${nextLesson.day}`
                        : `Open Day ${nextLesson.day}`}
                  </span>
                  <IconArrowRight size={14} />
                </Link>
              )}
              <Link to="/settings" className="ff-btn ff-btn-sm">
                <IconSettings size={14} />
                <span>Edit Profile &amp; Topics</span>
              </Link>
              {quota?.aiMode === 'online' && (
                <span className="ff-row" style={{ gap: 6, fontSize: '0.84rem', fontWeight: 600, color: 'var(--ff-emerald)' }}>
                  <IconSpark size={14} /> AI Coach Ready
                </span>
              )}
            </div>
          </div>
        </div>

        <MasteryRingGauge completionPct={analytics.overallCompletionPct} accuracyPct={analytics.overallAccuracyPct} />
      </section>

      {/* Key Metric Strip */}
      <section className="ffp-metrics" aria-label="Progress summary">
        <div className="ffp-metric">
          <div className="ffp-metric-val" data-testid="metric-sections">
            {analytics.totalSectionsDone} / {analytics.totalSectionsAvailable}
          </div>
          <div className="ffp-metric-label">Sections Finished</div>
        </div>
        <div className="ffp-metric">
          <div className="ffp-metric-val" style={{ color: 'var(--ff-emerald)' }} data-testid="metric-accuracy">
            {analytics.overallAccuracyPct !== null ? `${analytics.overallAccuracyPct}%` : '—'}
          </div>
          <div className="ffp-metric-label">Answer Accuracy</div>
        </div>
        <div className="ffp-metric">
          <div className="ffp-metric-val" data-testid="metric-answered">
            {analytics.totalAnswered}
          </div>
          <div className="ffp-metric-label">Questions Checked</div>
        </div>
        <div className="ffp-metric">
          <div className="ffp-metric-val" data-testid="metric-words">
            {words.length}
          </div>
          <div className="ffp-metric-label">Word Notebook</div>
        </div>
      </section>

      {loading ? (
        <div className="ff-muted" style={{ padding: '24px 0' }}>
          Loading your progress charts…
        </div>
      ) : (
        <>
          {/* 2-Column Rich SVG Charts */}
          <section className="ffp-viz-grid">
            <SkillRadarDiagram skills={analytics.skills} selected={selectedSkill} onSelect={setSelectedSkill} />
            <LessonComparisonChart lessons={analytics.lessons} />
          </section>

          {/* Architectural CEFR Journey Diagram */}
          <section>
            <LearningJourneyDiagram lessons={analytics.lessons} quizzes={weeklyQuizAnalytics} onOpen={(path) => navigate(path)} />
          </section>

          {/* Weekly Checkpoint Quizzes & Final 10-Week Exam Scorecard */}
          <section className="ffp-section" data-testid="profile-weekly-quizzes">
            <div className="ff-row-between" style={{ marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>Weekly Quizzes &amp; Final 10-Week Exam</h2>
                <p className="ff-muted" style={{ fontSize: '0.9rem' }}>
                  Mixed 7-day checkpoints plus the 50-question Final 10-Week B1 Graduation Exam. Pass bar is 70%, mastery is 85%, and missed items flow straight to Daily Recap.
                </p>
              </div>
            </div>

            <div className="ffp-lesson-list">
              {allAssessmentAnalytics.map((q) => {
                const isFinal = q.quizId === 'final-exam';
                const toPath = isFinal ? '/exam' : `/quiz/${q.week}`;
                const bandLabel =
                  q.band === 'mastered'
                    ? 'Mastered'
                    : q.band === 'passed'
                      ? 'Passed'
                      : q.band === 'review'
                        ? 'Review Suggested'
                        : q.status === 'in_progress'
                          ? `In Progress (${q.answeredCount}/${q.totalQuestions})`
                          : 'Not Started';
                const btnLabel =
                  q.status === 'in_progress'
                    ? isFinal
                      ? 'Continue Final Exam'
                      : `Continue Week ${q.week} Quiz`
                    : q.status === 'submitted'
                      ? 'View Results or Retake'
                      : isFinal
                        ? 'Start Final Exam'
                        : `Start Week ${q.week} Quiz`;
                return (
                  <div
                    key={q.quizId}
                    className={`ffp-lesson-row${isFinal ? ' ffp-exam-row' : ''}`}
                    data-testid={`profile-quiz-${q.quizId}`}
                  >
                    <div className="ff-stack-sm" style={{ gap: 6, flex: 1, minWidth: 260 }}>
                      <div className="ff-row" style={{ gap: 10 }}>
                        <strong style={{ fontSize: '1.06rem' }}>{q.title}</strong>
                        <span className="ff-muted" style={{ fontSize: '0.84rem' }}>
                          {isFinal ? `All 10 Weeks · Days ${q.dayRange[0]}–${q.dayRange[1]}` : `Days ${q.dayRange[0]}–${q.dayRange[1]}`}
                        </span>
                        {q.band && (
                          <span className={`ffq-band-pill ${q.band}`}>{bandLabel}</span>
                        )}
                      </div>
                      <div className="ff-row" style={{ gap: 14, fontSize: '0.84rem', color: 'var(--ff-muted)' }}>
                        <span>
                          Best score:{' '}
                          <strong style={{ color: q.passed ? 'var(--ff-emerald)' : 'var(--ff-ink)' }}>
                            {q.bestPct !== null ? `${q.bestPct}% (${q.bestScore}/${q.totalQuestions})` : '—'}
                          </strong>
                        </span>
                        <span>
                          Attempts: <strong style={{ color: 'var(--ff-ink)' }}>{q.attemptsCount}</strong>
                        </span>
                        <span className="ff-row" style={{ gap: 5 }}>
                          <IconClock size={13} /> {formatDate(q.updatedAt)}
                        </span>
                      </div>
                    </div>
                    <Link to={toPath} className={`ff-btn ${!q.passed ? 'ff-btn-primary' : ''} ff-btn-sm`}>
                      <span>{btnLabel}</span>
                      <IconArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Detailed Lesson-by-Lesson Progress */}
          <section className="ffp-section">
            <div className="ff-row-between" style={{ marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>Lesson Progress</h2>
                <p className="ff-muted" style={{ fontSize: '0.9rem' }}>
                  Every answer and draft is saved automatically on this laptop.
                </p>
              </div>
              <Link to="/" className="ff-btn ff-btn-sm">
                <IconBook size={14} />
                <span>Course Home</span>
              </Link>
            </div>

            <div className="ffp-lesson-list">
              {analytics.lessons.map((l) => {
                const def = LESSONS.find((x) => x.id === l.lessonId)!;
                const doneSet = new Set(l.sectionsDone);
                const btnLabel = l.finished
                  ? `Review Day ${l.day}`
                  : l.started
                    ? `Continue Day ${l.day}`
                    : `Start Day ${l.day}`;
                return (
                  <div key={l.lessonId} className="ffp-lesson-row" data-testid={`profile-lesson-${l.lessonId}`}>
                    <div className="ff-stack-sm" style={{ gap: 6, flex: 1, minWidth: 260 }}>
                      <div className="ff-row" style={{ gap: 10 }}>
                        <strong style={{ fontSize: '1.06rem' }}>
                          Day {l.day}: {l.title}
                        </strong>
                        <span className="ff-muted" style={{ fontSize: '0.84rem' }}>
                          {l.grammarTopic}
                        </span>
                      </div>
                      <div className="ff-row" style={{ gap: 14, fontSize: '0.84rem', color: 'var(--ff-muted)' }}>
                        <span>
                          <strong style={{ color: 'var(--ff-ink)' }}>
                            {l.sectionsDone.length}/{SECTION_COUNT}
                          </strong>{' '}
                          sections done
                        </span>
                        <span>
                          Accuracy:{' '}
                          <strong style={{ color: l.accuracyPct !== null ? 'var(--ff-emerald)' : 'var(--ff-muted)' }}>
                            {l.accuracyPct !== null ? `${l.accuracyPct}%` : '—'}
                          </strong>
                        </span>
                        <span className="ff-row" style={{ gap: 5 }}>
                          <IconClock size={13} /> {formatDate(l.updatedAt)}
                        </span>
                      </div>
                      <div className="ff-row" style={{ gap: 6, paddingTop: 2 }}>
                        {def.sections.map((secName, idx) => {
                          const num = idx + 1;
                          const isDone = doneSet.has(num);
                          return (
                            <span key={secName} className={`ffp-sec-pill${isDone ? ' done' : ''}`}>
                              {isDone ? <IconCheck size={12} /> : <span>{num}</span>}
                              {secName}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <Link to={`/day/${l.day}`} className={`ff-btn ${!l.finished ? 'ff-btn-primary' : ''} ff-btn-sm`}>
                      <span>{btnLabel}</span>
                      <IconArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Personal Word Notebook */}
          <section className="ffp-section" data-testid="profile-word-notebook">
            <div className="ff-row-between" style={{ marginBottom: 12 }}>
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>Personal Word Notebook</h2>
                <p className="ff-muted" style={{ fontSize: '0.9rem' }}>
                  Words and phrases you chose to save while studying. Starts empty for every new learner.
                </p>
              </div>
              <span className="ff-mono" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ff-cloth)' }}>
                {words.length} saved
              </span>
            </div>

            {words.length === 0 ? (
              <div className="ff-blank-band" style={{ padding: '20px 22px' }}>
                <p className="ff-muted" style={{ fontSize: '0.92rem' }}>
                  Your Word Notebook is empty right now. Click <strong>+ Word Notebook</strong> next to any word in any lesson to save it here.
                </p>
              </div>
            ) : (
              <div className="ffp-word-grid">
                {words.map((card) => (
                  <div key={card.id} className="ffp-word-item">
                    <strong>{card.front}</strong>
                    <div className="ff-muted" style={{ fontSize: '0.88rem' }}>
                      {card.back}
                    </div>
                    {card.note && (
                      <div className="ff-muted" style={{ fontSize: '0.82rem', fontStyle: 'italic', marginTop: 2 }}>
                        {card.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
