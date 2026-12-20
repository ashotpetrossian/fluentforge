import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { QUIZ_PASS_PCT } from '@fluentforge/curriculum';
import { errorMessage } from '../api/client';
import { IconArrowLeft, IconArrowRight, IconBook, IconCheck, IconClock } from '../components/Icons';
import { QuizAudioPlayer } from '../components/QuizAudioPlayer';
import { useApp } from '../context/AppContext';
import { getLessonByDay } from '../lessons';
import { localTodayIso } from '../lib/date';
import { countAnswered, getAllQuizQuestions, gradeWeeklyQuiz, type GradedWeeklyQuiz, type QuizBand } from '../lib/quizCheck';
import { useQuizState } from '../lib/useQuizState';
import { getCourseWeek } from '../lib/weeks';
import { FINAL_EXAM, getQuizByWeek, type QuizQuestion, type WeeklyQuizDefinition } from '../quizzes';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function bandMeta(band: QuizBand, quiz: WeeklyQuizDefinition): { label: string; headline: string; note: string; toneClass: string } {
  if (quiz.isFinalExam) {
    if (band === 'mastered') {
      return {
        label: 'Mastered',
        headline: 'You graduated the 10-week A2 → B1 course!',
        note: 'Outstanding command across all 10 weeks (Days 1–70) — mixed vocabulary, cumulative grammar, active production, and listening.',
        toneClass: 'mastered',
      };
    }
    if (band === 'passed') {
      return {
        label: 'Passed',
        headline: 'Solid 10-Week Graduation Exam!',
        note: 'You passed the full A2 → B1 graduation bar. Review any weaker weeks below or clear missed items in Daily Recap to lock in every rule.',
        toneClass: 'passed',
      };
    }
    return {
      label: 'Review Suggested',
      headline: 'Valuable 10-week diagnostic check-in',
      note: 'Your 10-Week Diagnostic below pinpoints exactly which weeks need a quick refresh. Every mistake was sent to Daily Recap under its exact Day, and you can retake anytime.',
      toneClass: 'review',
    };
  }
  if (band === 'mastered') {
    return {
      label: 'Mastered',
      headline: `Strong grasp of Week ${quiz.week}!`,
      note: 'You handled mixed grammar, vocabulary, and listening across all seven days with confidence.',
      toneClass: 'mastered',
    };
  }
  if (band === 'passed') {
    return {
      label: 'Passed',
      headline: `Solid Week ${quiz.week} checkpoint!`,
      note: `You passed the Week ${quiz.week} bar. Take a quick look at any missed items below or in Daily Recap to lock them in.`,
      toneClass: 'passed',
    };
  }
  return {
    label: 'Review Suggested',
    headline: 'Good diagnostic check-in',
    note: 'You now know exactly which days need a 5-minute brush-up. Every mistake was sent to Daily Recap, and you can retake anytime.',
    toneClass: 'review',
  };
}

function ScoreRing({ score, total, pct, band }: { score: number; total: number; pct: number; band: QuizBand }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = circ * (pct / 100);
  const stroke = band === 'mastered' ? '#157A4B' : band === 'passed' ? '#183B7E' : '#9A5B06';
  return (
    <svg viewBox="0 0 132 132" width="124" height="124" role="img" aria-label={`Quiz score ${score} of ${total} (${pct}%)`}>
      <g transform="rotate(-90 66 66)">
        <circle cx="66" cy="66" r={r} fill="none" stroke="#DCE5F2" strokeWidth="10" />
        <circle
          cx="66"
          cy="66"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
        />
      </g>
      <text x="66" y="61" textAnchor="middle" fill="#141B29" fontSize="24" fontWeight="800" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {pct}%
      </text>
      <text x="66" y="81" textAnchor="middle" fill="#4E5B70" fontSize="12" fontWeight="700" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {score} / {total}
      </text>
    </svg>
  );
}

function QuizQuestionBlock({
  question,
  displayNumber,
  value,
  onChange,
}: {
  question: QuizQuestion;
  displayNumber: number;
  value: string;
  onChange: (val: string) => void;
}) {
  if (question.kind === 'mc') {
    const stackOptions = question.options.length !== 4 || question.options.some((o) => o.length > 26);
    return (
      <div className="ffq-q" id={`quiz-q-${question.id}`} data-testid={`quiz-q-${question.id}`}>
        <div className="ffq-q-head">
          <span className="ffq-q-num">{displayNumber}.</span>
          <span className="ffq-q-prompt">{question.prompt}</span>
        </div>
        <div className={`ffq-options${stackOptions ? ' stack' : ''}`}>
          {question.options.map((opt, idx) => {
            const picked = value === String(idx);
            return (
              <button
                key={opt}
                type="button"
                className={`ffl-opt ffq-opt${picked ? ' picked' : ''}`}
                aria-pressed={picked}
                onClick={() => onChange(String(idx))}
                data-testid={`quiz-${question.id}-opt-${idx}`}
              >
                <span className="ffq-opt-letter" aria-hidden="true">
                  {OPTION_LETTERS[idx] ?? idx + 1}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.kind === 'tf') {
    return (
      <div className="ffq-q" id={`quiz-q-${question.id}`} data-testid={`quiz-q-${question.id}`}>
        <div className="ffq-q-head">
          <span className="ffq-q-num">{displayNumber}.</span>
          <span className="ffq-q-prompt">{question.prompt}</span>
        </div>
        <div className="ffl-row" style={{ gap: 10 }}>
          {(['true', 'false'] as const).map((val) => {
            const picked = value === val;
            return (
              <button
                key={val}
                type="button"
                className={`ffl-opt ffq-tf-btn${picked ? ' picked' : ''}`}
                aria-pressed={picked}
                onClick={() => onChange(val)}
                data-testid={`quiz-${question.id}-${val}`}
              >
                {val === 'true' ? 'True' : 'False'}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="ffq-q" id={`quiz-q-${question.id}`} data-testid={`quiz-q-${question.id}`}>
      <div className="ffq-gap-line">
        <span className="ffq-q-num">{displayNumber}.</span>
        <span>{question.before}</span>
        <input
          type="text"
          className="ffl-inp ffq-gap-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.hint}
          aria-label={`Question ${displayNumber}: ${question.before} (${question.hint}) ${question.after}`}
          autoComplete="off"
          spellCheck={false}
          data-testid={`quiz-${question.id}-input`}
        />
        <span className="ffq-hint-tag">({question.hint})</span>
        <span>{question.after}</span>
      </div>
    </div>
  );
}

function QuizResultsView({
  quiz,
  graded,
  bestScore,
  bestPct,
  attemptsCount,
  recapNotice,
  onRetake,
  retaking,
}: {
  quiz: WeeklyQuizDefinition;
  graded: GradedWeeklyQuiz;
  bestScore: number | null;
  bestPct: number | null;
  attemptsCount: number;
  recapNotice: { added: number; resolved: number } | null;
  onRetake: () => void;
  retaking: boolean;
}) {
  const [filter, setFilter] = useState<'all' | 'missed'>('all');
  const isFinal = Boolean(quiz.isFinalExam);
  const meta = bandMeta(graded.band, quiz);
  const missedCount = graded.missedForRecap.length;
  const visibleResults = filter === 'missed' ? graded.results.filter((r) => !r.correct) : graded.results;
  const numberById = useMemo(() => {
    const map = new Map<string, number>();
    getAllQuizQuestions(quiz).forEach((q, idx) => map.set(q.id, idx + 1));
    return map;
  }, [quiz]);

  return (
    <div className="ffq-results" data-testid="quiz-results">
      {/* Score & Mastery Hero */}
      <section className={`ffq-score-hero ${meta.toneClass}`}>
        <ScoreRing score={graded.score} total={graded.total} pct={graded.pct} band={graded.band} />
        <div className="ff-stack-sm" style={{ gap: 8, flex: 1, minWidth: 240 }}>
          <div className="ffl-row" style={{ gap: 10 }}>
            <span className={`ffq-band-pill ${meta.toneClass}`} data-testid="quiz-band-badge">
              {meta.label}
            </span>
            <span className="ffl-meta">
              Attempt #{Math.max(1, attemptsCount)}
              {bestPct !== null ? ` · Best: ${bestPct}% (${bestScore}/${graded.total})` : ''}
            </span>
          </div>
          <h2 style={{ fontSize: '1.5rem', letterSpacing: '-0.02em' }}>{meta.headline}</h2>
          <p className="ff-muted" style={{ fontSize: '0.94rem', lineHeight: 1.55, maxWidth: '60ch' }}>
            {meta.note}
          </p>

          {/* Daily Recap transfer confirmation */}
          <div className={`ffq-recap-banner ${missedCount > 0 ? 'has-misses' : 'clean'}`} data-testid="quiz-recap-transfer-banner">
            {missedCount > 0 ? (
              <span>
                <strong>
                  {recapNotice ? recapNotice.added : missedCount} missed question{(recapNotice ? recapNotice.added : missedCount) === 1 ? '' : 's'}
                </strong>{' '}
                {missedCount === 1 ? 'was' : 'were'} transferred to your <strong>Daily Recap</strong> under the exact Day so you can review and clear{' '}
                {missedCount === 1 ? 'it' : 'them'}.
                {recapNotice && recapNotice.resolved > 0
                  ? ` (${recapNotice.resolved} earlier quiz mistake${recapNotice.resolved === 1 ? '' : 's'} cleared!)`
                  : ''}
              </span>
            ) : (
              <span>
                <strong>Zero mistakes!</strong> Nothing to add to Daily Recap.
                {recapNotice && recapNotice.resolved > 0
                  ? ` Cleared ${recapNotice.resolved} earlier quiz item${recapNotice.resolved === 1 ? '' : 's'} from Daily Recap.`
                  : ''}
              </span>
            )}
          </div>

          <div className="ffl-row" style={{ gap: 10, paddingTop: 4 }}>
            {missedCount > 0 && (
              <Link to="/recap?filter=quiz" className="ff-btn ff-btn-primary" data-testid="quiz-open-recap-btn">
                <span>Review Mistakes in Daily Recap ({missedCount})</span>
                <IconArrowRight size={15} />
              </Link>
            )}
            {quiz.week === 10 && (
              <Link
                to="/exam"
                className={`ff-btn${missedCount === 0 ? ' ff-btn-primary' : ''}`}
                data-testid="open-final-exam-from-w10"
              >
                <span>Take Final 10-Week Exam</span>
                <IconArrowRight size={15} />
              </Link>
            )}
            <button
              type="button"
              className={`ff-btn${missedCount === 0 && quiz.week !== 10 ? ' ff-btn-primary' : ''}`}
              onClick={onRetake}
              disabled={retaking}
              data-testid="quiz-retake-btn"
            >
              <span>{retaking ? 'Starting fresh attempt…' : isFinal ? 'Retake Final 10-Week Exam' : `Retake Week ${quiz.week} Quiz`}</span>
            </button>
            <Link to="/profile" className="ff-btn">
              <span>View Profile Charts</span>
            </Link>
            {!isFinal && (
              <Link to={`/week/${quiz.week}`} className="ff-btn" data-testid="quiz-results-back-week">
                <IconArrowLeft size={14} />
                <span>Week {quiz.week}</span>
              </Link>
            )}
            <Link to="/" className="ff-btn">
              <IconBook size={14} />
              <span>All Weeks</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Diagnostic Breakdown (10-Week Breakdown for Final Exam, 7-Day Breakdown for Weekly Quiz) */}
      <section className="ffq-block" data-testid="quiz-day-breakdown">
        {isFinal ? (
          <>
            <div className="ff-stack-sm" style={{ gap: 4, marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.18rem' }}>10-Week Diagnostic Breakdown</h3>
              <p className="ff-muted" style={{ fontSize: '0.88rem' }}>
                See how each week (Weeks 1–10) held up across all 50 mixed questions. Click any week to revisit its lessons or checkpoint quiz.
              </p>
            </div>
            <div className="ffq-week-grid" data-testid="exam-week-breakdown">
              {graded.perWeek.map((w) => {
                const weekInfo = getCourseWeek(w.week);
                const allRight = w.total > 0 && w.correct === w.total;
                const pct = w.total > 0 ? Math.round((w.correct / w.total) * 100) : 0;
                return (
                  <Link
                    key={w.week}
                    to={`/week/${w.week}`}
                    className={`ffq-day-tile${allRight ? ' ok' : ' needs-review'}`}
                    data-testid={`exam-breakdown-week-${w.week}`}
                  >
                    <div className="ff-row-between">
                      <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--ff-cloth)' }}>Week {w.week}</span>
                      <span className={`ffq-day-score${allRight ? ' ok' : ' miss'}`}>
                        {w.correct}/{w.total}
                      </span>
                    </div>
                    <div className="ffq-day-topic">
                      {weekInfo ? `${weekInfo.stage} · ${weekInfo.title}` : `Week ${w.week}`}
                    </div>
                    <div className="ff-bar-track" style={{ height: 5 }}>
                      <div
                        className="ff-bar-fill"
                        style={{
                          width: `${pct}%`,
                          background: allRight ? 'var(--ff-emerald)' : pct >= 60 ? 'var(--ff-cloth)' : 'var(--ff-coral)',
                        }}
                      />
                    </div>
                    <div className="ffq-day-cta">{allRight ? 'Solid' : `Review Week ${w.week} →`}</div>
                  </Link>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="ff-stack-sm" style={{ gap: 4, marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.18rem' }}>Day-by-Day Diagnostic</h3>
              <p className="ff-muted" style={{ fontSize: '0.88rem' }}>
                See how each lesson held up when mixed together. Click any day to review its rules or vocabulary.
              </p>
            </div>
            <div className="ffq-day-grid">
              {graded.perDay.map((d) => {
                const lesson = getLessonByDay(d.day);
                const allRight = d.total > 0 && d.correct === d.total;
                const pct = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
                return (
                  <Link
                    key={d.day}
                    to={`/day/${d.day}`}
                    className={`ffq-day-tile${allRight ? ' ok' : ' needs-review'}`}
                    data-testid={`quiz-breakdown-day-${d.day}`}
                  >
                    <div className="ff-row-between">
                      <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--ff-cloth)' }}>Day {d.day}</span>
                      <span className={`ffq-day-score${allRight ? ' ok' : ' miss'}`}>
                        {d.correct}/{d.total}
                      </span>
                    </div>
                    <div className="ffq-day-topic">{lesson?.grammarTopic ?? `Day ${d.day}`}</div>
                    <div className="ff-bar-track" style={{ height: 5 }}>
                      <div
                        className="ff-bar-fill"
                        style={{
                          width: `${pct}%`,
                          background: allRight ? 'var(--ff-emerald)' : pct >= 50 ? 'var(--ff-cloth)' : 'var(--ff-coral)',
                        }}
                      />
                    </div>
                    <div className="ffq-day-cta">{allRight ? 'Solid' : 'Review Day →'}</div>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Full Answer Review */}
      <section className="ffq-block" data-testid="quiz-answer-review">
        <div className="ff-row-between" style={{ marginBottom: 14, gap: 12 }}>
          <div>
            <h3 style={{ fontSize: '1.18rem' }}>Answer Review</h3>
            <p className="ff-muted" style={{ fontSize: '0.88rem' }}>
              Every answer with its rule explanation and direct link to the originating lesson.
            </p>
          </div>
          <div className="ffl-row" role="tablist" aria-label="Filter reviewed answers">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`ff-btn ff-btn-sm${filter === 'all' ? ' ff-btn-primary' : ''}`}
              onClick={() => setFilter('all')}
              data-testid="review-filter-all"
            >
              All ({graded.total})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'missed'}
              className={`ff-btn ff-btn-sm${filter === 'missed' ? ' ff-btn-primary' : ''}`}
              onClick={() => setFilter('missed')}
              disabled={missedCount === 0}
              data-testid="review-filter-missed"
            >
              Missed ({missedCount})
            </button>
          </div>
        </div>

        <div className="ffq-review-list">
          {visibleResults.map((r) => {
            const q = r.question;
            const num = numberById.get(q.id) ?? 0;
            const promptText = q.kind === 'gap' ? `${q.before} ___ ${q.after}` : q.prompt;
            return (
              <div
                key={q.id}
                className={`ffq-review-item ${r.correct ? 'ok' : 'no'}`}
                data-testid={`quiz-review-${q.id}`}
              >
                <div className="ff-row-between" style={{ gap: 10 }}>
                  <div className="ffl-row" style={{ gap: 8 }}>
                    <span className={`ffq-result-dot ${r.correct ? 'ok' : 'no'}`} aria-hidden="true">
                      {r.correct ? <IconCheck size={12} /> : '✕'}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--ff-cloth)' }}>
                      Q{num} · {q.ruleLabel}
                    </span>
                  </div>
                  <Link
                    to={`/day/${q.sourceDay}`}
                    className="ffq-review-link"
                    data-testid={`quiz-review-link-${q.id}`}
                  >
                    Review Day {q.sourceDay} →
                  </Link>
                </div>

                <div style={{ fontSize: '0.98rem', fontWeight: 600, marginTop: 6 }}>{promptText}</div>

                <div className="ffl-row" style={{ gap: 14, marginTop: 8, fontSize: '0.9rem' }}>
                  <span>
                    Your answer:{' '}
                    <strong style={{ color: r.correct ? 'var(--ff-emerald)' : 'var(--ff-coral)' }}>
                      {r.userDisplay}
                    </strong>
                  </span>
                  {!r.correct && (
                    <span>
                      Correct answer:{' '}
                      <strong style={{ color: 'var(--ff-emerald)' }}>{r.correctDisplay}</strong>
                    </span>
                  )}
                </div>

                <p className="ff-muted" style={{ fontSize: '0.88rem', marginTop: 6, lineHeight: 1.5 }}>
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function QuizRunner({ quiz }: { quiz: WeeklyQuizDefinition }) {
  const { refreshRecap } = useApp();
  const { data, status, savedAt, loadError, submitting, setAnswer, setCurrentPart, submit, retake } = useQuizState(quiz.id);
  const [confirmIncomplete, setConfirmIncomplete] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [recapNotice, setRecapNotice] = useState<{ added: number; resolved: number } | null>(null);
  const [showPassage, setShowPassage] = useState(true);
  const [retaking, setRetaking] = useState(false);

  const allQuestions = useMemo(() => getAllQuizQuestions(quiz), [quiz]);

  const questionOffsets = useMemo(() => {
    const offsets: number[] = [];
    let running = 1;
    for (const p of quiz.parts) {
      offsets.push(running);
      running += p.questions.length;
    }
    return offsets;
  }, [quiz]);

  const isFinal = Boolean(quiz.isFinalExam);

  if (loadError) {
    return (
      <div className="ffl" style={{ paddingTop: 32 }}>
        <div className="ffl-band">
          <h2>Could not open {isFinal ? 'Final 10-Week Exam' : `Week ${quiz.week} Quiz`}</h2>
          <p className="ff-muted" style={{ marginTop: 6 }}>
            {loadError}
          </p>
          <div style={{ marginTop: 14 }}>
            <Link to="/" className="ff-btn ff-btn-primary">
              Back to Course Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="ffl" style={{ paddingTop: 36 }}>
        <div className="ff-muted">
          {isFinal ? 'Loading Final 10-Week B1 Graduation Exam…' : `Loading Week ${quiz.week} Checkpoint Quiz…`}
        </div>
      </div>
    );
  }

  const answers = data.answers;
  const answeredCount = countAnswered(quiz, answers);
  const totalCount = allQuestions.length;
  const isSubmitted = data.status === 'submitted';

  const unansweredNums: number[] = [];
  allQuestions.forEach((q, idx) => {
    if (!(answers[q.id] ?? '').trim()) unansweredNums.push(idx + 1);
  });

  const graded = isSubmitted ? gradeWeeklyQuiz(quiz, answers) : null;

  const doSubmit = async () => {
    setSubmitError(null);
    setConfirmIncomplete(false);
    const result = gradeWeeklyQuiz(quiz, answers);
    try {
      const res = await submit({
        quizId: quiz.id,
        answers,
        score: result.score,
        total: result.total,
        perDay: result.perDay,
        missedItems: result.missedForRecap,
        correctItems: result.correctForRecap,
        date: localTodayIso(),
      });
      setRecapNotice({ added: res.recapAdded, resolved: res.recapResolved });
      void refreshRecap();
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      setSubmitError(errorMessage(err));
    }
  };

  const handleSubmitClick = () => {
    if (unansweredNums.length > 0 && !confirmIncomplete) {
      setConfirmIncomplete(true);
      return;
    }
    void doSubmit();
  };

  const handleRetake = async () => {
    setRetaking(true);
    setSubmitError(null);
    setConfirmIncomplete(false);
    setRecapNotice(null);
    try {
      await retake();
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      setSubmitError(errorMessage(err));
    } finally {
      setRetaking(false);
    }
  };

  const jumpToPart = (partNum: number) => {
    setCurrentPart(partNum);
    const el = document.getElementById(`quiz-part-${partNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const saveLabel =
    status === 'saving'
      ? 'Saving…'
      : status === 'error'
        ? 'Offline — will save on reconnect'
        : savedAt
          ? 'Saved on this laptop'
          : 'Autosave ready';

  return (
    <div data-testid="quiz-player-page">
      {/* Sticky Coursebook Quiz Masthead */}
      <div className="ffl-head">
        <div className="ffl-head-inner">
          <div className="ff-row-between" style={{ gap: 12 }}>
            <div className="ffl-row" style={{ gap: 12 }}>
              <Link to={isFinal ? '/' : `/week/${quiz.week}`} className="ff-btn ff-btn-sm" data-testid="quiz-back-home">
                <IconArrowLeft size={14} />
                <span>{isFinal ? 'All Weeks' : `Week ${quiz.week}`}</span>
              </Link>
              <span className="ffl-meta">
                {isFinal
                  ? `All 10 Weeks · Days ${quiz.dayRange[0]}–${quiz.dayRange[1]} · About ${quiz.minutes} min`
                  : `Week ${quiz.week} · Days ${quiz.dayRange[0]}–${quiz.dayRange[1]} · About ${quiz.minutes} min`}
              </span>
            </div>
            <div className="ffl-row" style={{ gap: 14 }}>
              {data.bestPct !== null && (
                <span className="ffq-best-pill" data-testid="quiz-best-pill">
                  Best: {data.bestPct}%
                </span>
              )}
              <span className="ffl-meta" style={{ fontVariantNumeric: 'tabular-nums' }} data-testid="quiz-answered-counter">
                {answeredCount} / {totalCount} answered
              </span>
              <span className={`ffl-saved ${status === 'saving' ? 'saving' : status === 'error' ? 'error' : ''}`} data-testid="quiz-save-status">
                <IconCheck size={13} />
                <span>{saveLabel}</span>
              </span>
            </div>
          </div>

          <h1 className="ffl-title" style={{ marginTop: 8 }}>
            {quiz.title}
          </h1>

          {!isSubmitted && (
            <nav className="ffl-nav" aria-label="Quiz parts">
              {quiz.parts.map((part) => {
                const partAnswered = part.questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;
                const partDone = partAnswered === part.questions.length;
                return (
                  <button
                    key={part.number}
                    type="button"
                    className={`ffl-nav-item${data.currentPart === part.number ? ' current' : ''}${partDone ? ' done' : ''}`}
                    onClick={() => jumpToPart(part.number)}
                    data-testid={`quiz-nav-part-${part.number}`}
                  >
                    <span className="ffl-dot">{partDone ? <IconCheck size={11} /> : part.number}</span>
                    <span>
                      {part.shortTitle} ({partAnswered}/{part.questions.length})
                    </span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      <div className="ffl">
        {isSubmitted && graded ? (
          <QuizResultsView
            quiz={quiz}
            graded={graded}
            bestScore={data.bestScore}
            bestPct={data.bestPct}
            attemptsCount={data.attempts.length}
            recapNotice={recapNotice}
            onRetake={() => void handleRetake()}
            retaking={retaking}
          />
        ) : (
          <>
            <div className="ffq-intro-band">
              <div className="ffl-row" style={{ gap: 8, fontWeight: 700, color: 'var(--ff-cloth)' }}>
                <IconClock size={15} />
                <span>
                  {isFinal
                    ? 'Cambridge A2 → B1 Graduation Capstone · No countdown timer'
                    : 'Calm Cambridge Progress Check · No countdown timer'}
                </span>
              </div>
              <p className="ff-muted" style={{ fontSize: '0.92rem', marginTop: 4, lineHeight: 1.55 }}>
                {isFinal ? (
                  <>
                    Answer all {totalCount} questions across four parts at your own pace (5 fresh questions from every week, Weeks 1–10).
                    Your answers save automatically on this laptop. When you submit, you’ll get your graduation score (pass bar:{' '}
                    {QUIZ_PASS_PCT}%), a 10-Week Diagnostic Breakdown, and any mistakes will be sent straight to{' '}
                    <strong>Daily Recap</strong> under their exact source Day.
                  </>
                ) : (
                  <>
                    Answer all four parts at your own pace. Your answers save automatically on this laptop. When you submit, you’ll get
                    your score (pass bar: {QUIZ_PASS_PCT}%), a Day {quiz.dayRange[0]}–{quiz.dayRange[1]} diagnostic, and any mistakes will
                    be sent straight to <strong>Daily Recap</strong> so you can clear them later.
                  </>
                )}
              </p>
            </div>

            {quiz.parts.map((part, pIdx) => {
              const startNum = questionOffsets[pIdx] ?? 1;
              return (
                <section
                  key={part.number}
                  className="ffl-sec"
                  id={`quiz-part-${part.number}`}
                  data-testid={`quiz-part-${part.number}`}
                >
                  <div className="ffl-num">{part.number}</div>
                  <div className="ffl-body">
                    <div>
                      <h2 className="ffl-h2">{part.title}</h2>
                      <p className="ffl-lead">{part.instructions}</p>
                    </div>

                    {part.number === 4 && (
                      <div className="ffl-stack">
                        <QuizAudioPlayer src={quiz.readingPassage.audio} label={quiz.readingPassage.title} />
                        <div className="ffq-passage-card">
                          <div className="ff-row-between" style={{ marginBottom: 8 }}>
                            <strong style={{ fontSize: '1.05rem', color: 'var(--ff-cloth)' }}>
                              {quiz.readingPassage.title}
                            </strong>
                            <button
                              type="button"
                              className="ff-btn ff-btn-sm"
                              onClick={() => setShowPassage((v) => !v)}
                              data-testid="quiz-toggle-passage"
                            >
                              {showPassage ? 'Hide text (listening only)' : 'Show passage text'}
                            </button>
                          </div>
                          {showPassage ? (
                            <p className="ffq-passage-text" data-testid="quiz-passage-text">
                              {quiz.readingPassage.text}
                            </p>
                          ) : (
                            <p className="ff-muted" style={{ fontSize: '0.88rem' }}>
                              Passage hidden for listening practice. Click <strong>Show passage text</strong> anytime.
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="ffl-stack-lg">
                      {part.questions.map((q, qIdx) => (
                        <QuizQuestionBlock
                          key={q.id}
                          question={q}
                          displayNumber={startNum + qIdx}
                          value={answers[q.id] ?? ''}
                          onChange={(val) => {
                            setConfirmIncomplete(false);
                            setAnswer(q.id, val, part.number);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}

            {/* Submit Bar */}
            <section className="ffq-submit-bar" data-testid="quiz-submit-bar">
              <div className="ff-row-between" style={{ gap: 14, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                    {isFinal ? 'Ready to check your Final 10-Week Exam?' : `Ready to check your Week ${quiz.week} Quiz?`}
                  </div>
                  <div className="ff-muted" style={{ fontSize: '0.9rem', marginTop: 2 }}>
                    {unansweredNums.length === 0
                      ? isFinal
                        ? `All ${totalCount} questions answered. Submit to see your graduation score and 10-week breakdown.`
                        : `All ${totalCount} questions answered. Submit to see your score and 7-day breakdown.`
                      : `${answeredCount} of ${totalCount} answered (${unansweredNums.length} left: Q${unansweredNums.slice(0, 6).join(', Q')}${unansweredNums.length > 6 ? '…' : ''}).`}
                  </div>
                </div>
                <button
                  type="button"
                  className="ff-btn ff-btn-primary ff-btn-lg"
                  onClick={handleSubmitClick}
                  disabled={submitting}
                  data-testid="quiz-submit-btn"
                >
                  <span>
                    {submitting ? 'Grading…' : isFinal ? 'Submit Final 10-Week Exam' : `Submit Week ${quiz.week} Quiz`}
                  </span>
                  <IconArrowRight size={16} />
                </button>
              </div>

              {confirmIncomplete && unansweredNums.length > 0 && (
                <div className="ffq-incomplete-warn" role="status" data-testid="quiz-incomplete-confirm">
                  <p style={{ fontSize: '0.92rem' }}>
                    You still have <strong>{unansweredNums.length} unanswered question{unansweredNums.length === 1 ? '' : 's'}</strong>{' '}
                    (Q{unansweredNums.join(', Q')}). Unanswered items count as missed and will be added to your Daily Recap.
                  </p>
                  <div className="ffl-row" style={{ gap: 10, marginTop: 10 }}>
                    <button
                      type="button"
                      className="ff-btn ff-btn-sm"
                      onClick={() => {
                        const firstMissing = allQuestions[unansweredNums[0]! - 1];
                        setConfirmIncomplete(false);
                        if (firstMissing) {
                          document.getElementById(`quiz-q-${firstMissing.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      data-testid="quiz-jump-missing-btn"
                    >
                      Jump to Q{unansweredNums[0]}
                    </button>
                    <button
                      type="button"
                      className="ff-btn ff-btn-primary ff-btn-sm"
                      onClick={() => void doSubmit()}
                      disabled={submitting}
                      data-testid="quiz-submit-anyway-btn"
                    >
                      Submit anyway
                    </button>
                  </div>
                </div>
              )}

              {submitError && (
                <div className="ffl-fb no" role="alert" style={{ marginTop: 10 }}>
                  {submitError}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export function QuizPlayerPage({ isFinalExam = false }: { isFinalExam?: boolean }) {
  const { week } = useParams();
  if (isFinalExam) return <QuizRunner key={FINAL_EXAM.id} quiz={FINAL_EXAM} />;
  const num = Number.parseInt(week ?? '', 10);
  const quiz = Number.isInteger(num) ? getQuizByWeek(num) : null;
  if (quiz) return <QuizRunner key={quiz.id} quiz={quiz} />;
  return <Navigate to="/" replace />;
}
