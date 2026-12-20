import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { LessonId, RecapExerciseKind, RecapItemDTO } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { IconArrowRight, IconCheck } from '../components/Icons';
import { QuizAudioPlayer } from '../components/QuizAudioPlayer';
import { useApp } from '../context/AppContext';
import { getLessonById, LESSONS, type LessonDefinition } from '../lessons';
import { localTodayIso } from '../lib/date';
import { matchesAny } from '../lib/lessonCheck';
import { findQuizQuestion } from '../quizzes';

const KIND_LABELS: Record<RecapExerciseKind, string> = {
  match: 'Vocabulary · Match',
  tf: 'Listen & Read · True / False',
  mc: 'Listen & Read · Choice',
  notice: 'Grammar · Spot the Rule',
  pick: 'Exercises · Pick the Sentence',
  rw: 'Exercises · Rewrite',
  vf: 'Exercises · Verb / Form',
  q: 'Exercises · Questions',
  e2: 'Exercises · Word Bank',
  order: 'Exercises · Word Order',
  interview: 'AI Coach · Natural English',
  quiz: 'Weekly Quiz · Review',
};

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildMatchChoices(lesson: LessonDefinition, targetWord: string): { word: string; meaning: string }[] {
  const target = lesson.vocab.find((v) => v.word.toLowerCase() === targetWord.toLowerCase());
  if (!target) return [];
  const distractors = lesson.vocab
    .filter((v) => v.word !== target.word)
    .sort((a, b) => stableHash(`${target.word}:${a.word}`) - stableHash(`${target.word}:${b.word}`))
    .slice(0, 3);
  return [target, ...distractors]
    .map((v) => ({ word: v.word, meaning: v.meaning }))
    .sort((a, b) => stableHash(`${target.word}:ord:${a.word}`) - stableHash(`${target.word}:ord:${b.word}`));
}

interface CardProps {
  item: RecapItemDTO;
  lesson: LessonDefinition;
  isDue: boolean;
  onCleared: (item: RecapItemDTO) => void;
}

function RecapExerciseCard({ item, lesson, isDue, onCleared }: CardProps) {
  const [typed, setTyped] = useState('');
  const [builtOrder, setBuiltOrder] = useState<string[]>([]);
  const [wrongIdx, setWrongIdx] = useState<number | string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showQuizPassage, setShowQuizPassage] = useState(false);
  const [resolving, setResolving] = useState(false);

  const resolveNow = useCallback(async () => {
    if (resolving) return;
    setResolving(true);
    setFeedback(null);
    setWrongIdx(null);
    try {
      await api.resolveRecap(item.itemKey);
      onCleared(item);
    } catch (err) {
      setFeedback(errorMessage(err));
      setResolving(false);
    }
  }, [item, onCleared, resolving]);

  const idx = Number.parseInt(item.refId, 10);
  const ex = lesson.exercises;

  const renderExercise = () => {
    if (item.kind === 'match') {
      const choices = buildMatchChoices(lesson, item.refId);
      const target = lesson.vocab.find((v) => v.word.toLowerCase() === item.refId.toLowerCase());
      if (!target || choices.length === 0) return null;
      return (
        <div className="ffl-stack">
          <div style={{ fontSize: '1.04rem' }}>
            Choose the meaning of <strong style={{ color: 'var(--ff-cloth)' }}>{target.word}</strong>:
          </div>
          <div className="ffl-stack">
            {choices.map((c, ci) => (
              <button
                key={c.word}
                type="button"
                className={`ffl-opt${wrongIdx === ci ? ' wrong' : ''}`}
                disabled={resolving}
                onClick={() => {
                  if (c.word === target.word) {
                    void resolveNow();
                  } else {
                    setWrongIdx(ci);
                    setFeedback('Not quite — try another meaning.');
                  }
                }}
                data-testid={`recap-opt-${ci}`}
              >
                {c.meaning}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (item.kind === 'tf') {
      const tf = lesson.trueFalse[idx];
      if (!tf) return null;
      return (
        <div className="ffl-stack">
          <div style={{ fontSize: '1rem', fontWeight: 600 }}>{tf.statement}</div>
          <div className="ffl-row">
            {[true, false].map((val) => (
              <button
                key={String(val)}
                type="button"
                className={`ffl-opt${wrongIdx === String(val) ? ' wrong' : ''}`}
                style={{ width: 'auto', padding: '7px 18px' }}
                disabled={resolving}
                onClick={() => {
                  if (val === tf.answer) {
                    void resolveNow();
                  } else {
                    setWrongIdx(String(val));
                    setFeedback('Not quite — think back to the story and try again.');
                  }
                }}
                data-testid={`recap-tf-${val ? 'true' : 'false'}`}
              >
                {val ? 'True' : 'False'}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (item.kind === 'mc') {
      const mc = lesson.choice[idx];
      if (!mc) return null;
      return (
        <div className="ffl-stack">
          <div style={{ fontSize: '1rem', fontWeight: 600 }}>{mc.question}</div>
          <div className="ffl-stack">
            {mc.options.map((opt, oi) => (
              <button
                key={opt}
                type="button"
                className={`ffl-opt${wrongIdx === oi ? ' wrong' : ''}`}
                disabled={resolving}
                onClick={() => {
                  if (oi === mc.answer) {
                    void resolveNow();
                  } else {
                    setWrongIdx(oi);
                    setFeedback('Not quite — try another choice.');
                  }
                }}
                data-testid={`recap-opt-${oi}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (item.kind === 'notice') {
      const notice = lesson.grammar.notice[idx];
      if (!notice) return null;
      return (
        <div className="ffl-stack">
          <div style={{ fontSize: '1rem', fontWeight: 600 }}>{notice.sentence}</div>
          <p className="ffl-meta" style={{ fontWeight: 400 }}>
            {lesson.grammar.noticePrompt}
          </p>
          <div className="ffl-stack">
            {(['A', 'B'] as const).map((r) => (
              <button
                key={r}
                type="button"
                className={`ffl-opt${wrongIdx === r ? ' wrong' : ''}`}
                disabled={resolving}
                onClick={() => {
                  if (r === notice.rule) {
                    void resolveNow();
                  } else {
                    setWrongIdx(r);
                    setFeedback(lesson.grammar.rules[notice.rule].noticeWrongHint);
                  }
                }}
                data-testid={`recap-rule-${r}`}
              >
                <strong>Rule {r}:</strong> {lesson.grammar.rules[r].title}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (item.kind === 'pick') {
      const pick = ex.pickSentence[idx];
      if (!pick) return null;
      return (
        <div className="ffl-stack">
          <div className="ffl-meta">Which sentence is correct?</div>
          <div className="ffl-stack">
            {pick.options.map((opt, oi) => (
              <button
                key={opt}
                type="button"
                className={`ffl-opt${wrongIdx === oi ? ' wrong' : ''}`}
                disabled={resolving}
                onClick={() => {
                  if (oi === pick.answer) {
                    void resolveNow();
                  } else {
                    setWrongIdx(oi);
                    setFeedback(lesson.grammar.rules[pick.rule].wrongHint);
                  }
                }}
                data-testid={`recap-opt-${oi}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (item.kind === 'rw') {
      const rw = ex.rewrite[idx];
      if (!rw) return null;
      const checkRw = () => {
        if (!typed.trim()) return;
        if (matchesAny(typed, rw.answers)) {
          void resolveNow();
        } else {
          setFeedback(lesson.grammar.rules[rw.rule].wrongHint);
        }
      };
      return (
        <div className="ffl-stack">
          <div className="ffl-meta">{ex.rewriteHint}</div>
          <div style={{ fontSize: '1rem' }}>
            {rw.sentence} <strong style={{ color: 'var(--ff-cloth)' }}>({rw.word})</strong>
          </div>
          <div className="ffl-row">
            <input
              className={`ffl-inp full${feedback ? ' wrong' : ''}`}
              value={typed}
              disabled={resolving}
              onChange={(e) => {
                setTyped(e.target.value);
                if (feedback) setFeedback(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  checkRw();
                }
              }}
              placeholder="Type your answer…"
              aria-label="Recap rewrite answer"
              autoComplete="off"
              spellCheck={false}
              data-testid="recap-input"
            />
          </div>
          <div className="ffl-row">
            <button type="button" className="ff-btn ff-btn-primary ff-btn-sm" disabled={resolving || !typed.trim()} onClick={checkRw} data-testid="recap-check">
              Check Answer
            </button>
            <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShowHint((v) => !v)}>
              {showHint ? 'Hide answer' : 'Show answer'}
            </button>
          </div>
          {showHint && (
            <div className="ffl-meta" style={{ fontWeight: 500 }}>
              Answer: <strong style={{ color: 'var(--ff-ink)' }}>{rw.answers[0]}</strong>
            </div>
          )}
        </div>
      );
    }

    if (item.kind === 'vf' || item.kind === 'q' || item.kind === 'e2') {
      const list = item.kind === 'vf' ? ex.verbForm : item.kind === 'q' ? ex.questions : ex.vocabGaps;
      const g = list[idx];
      if (!g) return null;
      const hintText =
        item.kind === 'vf'
          ? ex.verbFormHint
          : item.kind === 'q'
            ? ex.questionsHint
            : 'Choose the right word or phrase from today’s word bank.';
      const wrongMsg = g.rule
        ? lesson.grammar.rules[g.rule].wrongHint
        : item.kind === 'q'
          ? ex.questionsWrongHint
          : 'Not quite — check the word bank and try again.';
      const checkGap = () => {
        if (!typed.trim()) return;
        if (matchesAny(typed, g.answers)) {
          void resolveNow();
        } else {
          setFeedback(wrongMsg);
        }
      };
      return (
        <div className="ffl-stack">
          <div className="ffl-meta">{hintText}</div>
          {item.kind === 'e2' && (
            <div className="ffl-row">
              {ex.wordBank.map((w) => (
                <span key={w} className="ffl-chip" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
                  {w}
                </span>
              ))}
            </div>
          )}
          <div className="ffl-row" style={{ fontSize: '1rem' }}>
            {g.before && <span>{g.before}</span>}
            <input
              className={`ffl-inp${feedback ? ' wrong' : ''}`}
              style={{ width: item.kind === 'q' ? 210 : 185 }}
              value={typed}
              disabled={resolving}
              onChange={(e) => {
                setTyped(e.target.value);
                if (feedback) setFeedback(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  checkGap();
                }
              }}
              placeholder="Your answer…"
              aria-label="Recap gap answer"
              autoComplete="off"
              spellCheck={false}
              data-testid="recap-input"
            />
            {g.hint && <span className="ffl-meta">({g.hint})</span>}
            <span>{g.after}</span>
          </div>
          {g.answerLine && (
            <div className="ffl-meta" style={{ fontWeight: 400 }}>
              Answer: <em>{g.answerLine}</em>
            </div>
          )}
          <div className="ffl-row">
            <button type="button" className="ff-btn ff-btn-primary ff-btn-sm" disabled={resolving || !typed.trim()} onClick={checkGap} data-testid="recap-check">
              Check Answer
            </button>
            <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShowHint((v) => !v)}>
              {showHint ? 'Hide answer' : 'Show answer'}
            </button>
          </div>
          {showHint && (
            <div className="ffl-meta" style={{ fontWeight: 500 }}>
              Answer: <strong style={{ color: 'var(--ff-ink)' }}>{g.answers[0]}</strong>
            </div>
          )}
        </div>
      );
    }

    if (item.kind === 'order') {
      const ord = ex.order[idx];
      if (!ord) return null;
      return (
        <div className="ffl-stack">
          <div className="ffl-meta">Tap the words in the right order to build the sentence.</div>
          <div className="ffl-order-box" data-testid="recap-order-box">
            {builtOrder.length === 0 && (
              <span className="ffl-meta" style={{ fontWeight: 400 }}>
                Your sentence appears here…
              </span>
            )}
            {builtOrder.map((w, k) => (
              <button
                key={`${w}-${k}`}
                type="button"
                className="ffl-chip on"
                disabled={resolving}
                onClick={() => {
                  setBuiltOrder((prev) => prev.filter((_, i) => i !== k));
                  setFeedback(null);
                }}
              >
                {w}
              </button>
            ))}
            {builtOrder.length === ord.words.length && <strong>{ord.end}</strong>}
          </div>
          <div className="ffl-row">
            {(() => {
              const remaining = new Map<string, number>();
              for (const bw of builtOrder) remaining.set(bw, (remaining.get(bw) ?? 0) + 1);
              return ord.words.map((w, wi) => {
                const usedCount = remaining.get(w) ?? 0;
                const isUsed = usedCount > 0;
                if (isUsed) remaining.set(w, usedCount - 1);
                return (
                  <button
                    key={`${w}-${wi}`}
                    type="button"
                    className={`ffl-chip${isUsed ? ' used' : ''}`}
                    disabled={isUsed || resolving}
                    onClick={() => {
                      if (isUsed) return;
                      const next = [...builtOrder, w];
                      setBuiltOrder(next);
                      if (next.length === ord.words.length) {
                        if (next.join('|') === ord.answer.join('|')) {
                          void resolveNow();
                        } else {
                          setFeedback('Not quite — tap a word above to remove it and try again.');
                        }
                      }
                    }}
                    data-testid={`recap-order-${w}`}
                  >
                    {w}
                  </button>
                );
              });
            })()}
          </div>
        </div>
      );
    }

    if (item.kind === 'interview' && item.payload) {
      const { original, natural, reason } = item.payload;
      const checkInterview = () => {
        if (!typed.trim()) return;
        if (matchesAny(typed, [natural])) {
          void resolveNow();
        } else {
          setFeedback(`Close! ${reason}`);
        }
      };
      return (
        <div className="ffl-stack">
          <div className="ffl-meta">Fix this phrase from your AI Coach conversation:</div>
          <div className="ffl-band" style={{ padding: '12px 14px', fontSize: '0.96rem' }}>
            <div style={{ color: '#8f261b', fontWeight: 600 }}>“{original}”</div>
            <div className="ffl-meta" style={{ fontWeight: 400, marginTop: 4 }}>
              Tip: {reason}
            </div>
          </div>
          <input
            className={`ffl-inp full${feedback ? ' wrong' : ''}`}
            value={typed}
            disabled={resolving}
            onChange={(e) => {
              setTyped(e.target.value);
              if (feedback) setFeedback(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                checkInterview();
              }
            }}
            placeholder="Type the natural English phrasing…"
            aria-label="Natural English correction"
            autoComplete="off"
            spellCheck={false}
            data-testid="recap-input"
          />
          <div className="ffl-row">
            <button type="button" className="ff-btn ff-btn-primary ff-btn-sm" disabled={resolving || !typed.trim()} onClick={checkInterview} data-testid="recap-check">
              Check Answer
            </button>
            <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShowHint((v) => !v)}>
              {showHint ? 'Hide natural version' : 'Show natural version'}
            </button>
          </div>
          {showHint && (
            <div className="ffl-meta" style={{ fontWeight: 500 }}>
              Natural phrasing: <strong style={{ color: 'var(--ff-emerald)' }}>{natural}</strong>
            </div>
          )}
        </div>
      );
    }

    if (item.kind === 'quiz') {
      const found = findQuizQuestion(item.refId);
      if (!found) return null;
      const { quiz, question } = found;
      const quizLabel = quiz.isFinalExam ? 'Final 10-Week Exam' : `Week ${quiz.week} Quiz`;

      const passageToggle =
        question.skill === 'reading' ? (
          <div className="ffl-stack">
            <div>
              <button
                type="button"
                className="ff-btn ff-btn-sm"
                onClick={() => setShowQuizPassage((v) => !v)}
                data-testid="recap-quiz-passage-toggle"
              >
                {showQuizPassage ? 'Hide story & audio' : `Open "${quiz.readingPassage.title}" story & audio`}
              </button>
            </div>
            {showQuizPassage && (
              <div className="ffl-stack">
                <QuizAudioPlayer src={quiz.readingPassage.audio} label={quiz.readingPassage.title} testId="recap-quiz-audio" />
                <div className="ffl-band" style={{ fontSize: '0.94rem', lineHeight: 1.65 }}>
                  {quiz.readingPassage.text}
                </div>
              </div>
            )}
          </div>
        ) : null;

      if (question.kind === 'mc') {
        return (
          <div className="ffl-stack">
            <div className="ffl-meta" style={{ color: 'var(--ff-cloth)' }}>
              {quizLabel} · {question.ruleLabel}
            </div>
            {passageToggle}
            <div style={{ fontSize: '1.02rem', fontWeight: 600 }}>{question.prompt}</div>
            {item.lastWrong && (
              <div className="ffl-meta" style={{ fontWeight: 500 }}>
                Previous answer: <span style={{ color: 'var(--ff-coral)' }}>{item.lastWrong}</span>
              </div>
            )}
            <div className="ffl-stack">
              {question.options.map((opt, oi) => (
                <button
                  key={opt}
                  type="button"
                  className={`ffl-opt${wrongIdx === oi ? ' wrong' : ''}`}
                  disabled={resolving}
                  onClick={() => {
                    if (oi === question.answer) {
                      void resolveNow();
                    } else {
                      setWrongIdx(oi);
                      setFeedback(`Not quite. ${question.explanation}`);
                    }
                  }}
                  data-testid={`recap-opt-${oi}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      }

      if (question.kind === 'tf') {
        return (
          <div className="ffl-stack">
            <div className="ffl-meta" style={{ color: 'var(--ff-cloth)' }}>
              {quizLabel} · {question.ruleLabel}
            </div>
            {passageToggle}
            <div style={{ fontSize: '1.02rem', fontWeight: 600 }}>{question.prompt}</div>
            <div className="ffl-row">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  className={`ffl-opt${wrongIdx === String(val) ? ' wrong' : ''}`}
                  style={{ width: 'auto', padding: '7px 18px' }}
                  disabled={resolving}
                  onClick={() => {
                    if (val === question.answer) {
                      void resolveNow();
                    } else {
                      setWrongIdx(String(val));
                      setFeedback(`Not quite. ${question.explanation}`);
                    }
                  }}
                  data-testid={`recap-tf-${val ? 'true' : 'false'}`}
                >
                  {val ? 'True' : 'False'}
                </button>
              ))}
            </div>
          </div>
        );
      }

      const checkQuizGap = () => {
        if (matchesAny(typed, question.answers)) {
          void resolveNow();
        } else {
          setFeedback(`Not quite yet. ${question.explanation}`);
        }
      };

      return (
        <div className="ffl-stack">
          <div className="ffl-meta" style={{ color: 'var(--ff-cloth)' }}>
            {quizLabel} · {question.ruleLabel}
          </div>
          <div className="ffq-gap-line">
            <span>{question.before}</span>
            <input
              type="text"
              className={`ffl-inp ffq-gap-input${feedback ? ' wrong' : ''}`}
              value={typed}
              disabled={resolving}
              onChange={(e) => {
                setTyped(e.target.value);
                if (feedback) setFeedback(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && typed.trim()) {
                  e.preventDefault();
                  checkQuizGap();
                }
              }}
              placeholder={question.hint}
              aria-label={`Recap quiz form: ${question.before} (${question.hint}) ${question.after}`}
              autoComplete="off"
              spellCheck={false}
              data-testid="recap-input"
            />
            <span className="ffq-hint-tag">({question.hint})</span>
            <span>{question.after}</span>
          </div>
          {item.lastWrong && (
            <div className="ffl-meta" style={{ fontWeight: 500 }}>
              Previous answer: <span style={{ color: 'var(--ff-coral)' }}>{item.lastWrong}</span>
            </div>
          )}
          <div className="ffl-row">
            <button
              type="button"
              className="ff-btn ff-btn-primary ff-btn-sm"
              disabled={resolving || !typed.trim()}
              onClick={checkQuizGap}
              data-testid="recap-check"
            >
              Check Answer
            </button>
            <button type="button" className="ff-btn ff-btn-sm" onClick={() => setShowHint((v) => !v)}>
              {showHint ? 'Hide answer' : 'Show answer'}
            </button>
          </div>
          {showHint && (
            <div className="ffl-meta" style={{ fontWeight: 500 }}>
              Expected form: <strong style={{ color: 'var(--ff-emerald)' }}>{question.answers[0]}</strong>
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  const body = renderExercise();
  if (!body) return null;

  return (
    <article className="ffr-card" data-testid="recap-card" data-item-key={item.itemKey}>
      <div className="ffr-card-head">
        <div className="ffl-row" style={{ gap: 8 }}>
          <span className="ff-badge ff-badge-indigo">Day {lesson.day}</span>
          <span className="ffl-meta">
            {item.kind === 'quiz' && item.refId.startsWith('final-exam:') ? 'Final Exam · Review' : KIND_LABELS[item.kind]}
          </span>
          {isDue ? (
            <span className="ff-vermilion-tag">Ready to recap</span>
          ) : (
            <span className="ff-badge">Collected today</span>
          )}
        </div>
        <Link to={`/day/${lesson.day}`} className="ffl-meta" style={{ textDecoration: 'none', color: 'var(--ff-cloth)' }}>
          Open Day {lesson.day} →
        </Link>
      </div>

      {body}

      {feedback && (
        <div className="ffl-fb no" data-testid="recap-feedback">
          {feedback}
        </div>
      )}
    </article>
  );
}

export function RecapPage() {
  const { recap, refreshRecap, dismissRecapPrompt } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') === 'quiz' ? 'quiz' : 'all';
  const [loading, setLoading] = useState(recap === null);
  const [dayFilter, setDayFilter] = useState<'all' | 'quiz' | LessonId>(initialFilter);
  const [clearedCount, setClearedCount] = useState(0);
  const [clearedNotice, setClearedNotice] = useState<string | null>(null);
  const today = useMemo(() => localTodayIso(), []);

  useEffect(() => {
    let active = true;
    void refreshRecap().finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [refreshRecap]);

  // Opening Recap directly counts as today's recap session so Course Home won't re-suggest later today
  useEffect(() => {
    if (recap?.shouldSuggestToday) {
      void dismissRecapPrompt();
    }
  }, [recap?.shouldSuggestToday, dismissRecapPrompt]);

  const items = useMemo(() => recap?.items ?? [], [recap]);
  const quizItemsCount = useMemo(() => items.filter((i) => i.kind === 'quiz').length, [items]);
  const lessonDaysPresent = useMemo(() => {
    const ids = new Set(items.map((i) => i.lessonId));
    return LESSONS.filter((l) => ids.has(l.id));
  }, [items]);

  // If the user cleared the last quiz item while on the Weekly Quiz filter, fall back cleanly to All
  useEffect(() => {
    if (dayFilter === 'quiz' && quizItemsCount === 0 && items.length > 0) {
      setDayFilter('all');
      if (searchParams.get('filter') === 'quiz') setSearchParams({}, { replace: true });
    }
  }, [dayFilter, items.length, quizItemsCount, searchParams, setSearchParams]);

  const filtered = useMemo(() => {
    if (dayFilter === 'all') return items;
    if (dayFilter === 'quiz') return items.filter((i) => i.kind === 'quiz');
    return items.filter((i) => i.lessonId === dayFilter);
  }, [dayFilter, items]);

  const dueItems = useMemo(() => filtered.filter((i) => i.missedDate < today), [filtered, today]);
  const todayItems = useMemo(() => filtered.filter((i) => i.missedDate >= today), [filtered, today]);

  const handleCleared = useCallback(
    (cleared: RecapItemDTO) => {
      setClearedCount((c) => c + 1);
      setClearedNotice(`Cleared from Day ${cleared.lessonId.replace('day-', '')} — nice work!`);
      void refreshRecap();
    },
    [refreshRecap],
  );

  if (loading) {
    return (
      <div className="ffr-wrap" data-testid="recap-page">
        <div className="ff-muted">Loading your Daily Recap…</div>
      </div>
    );
  }

  return (
    <div className="ffr-wrap" data-testid="recap-page">
      <div className="ff-page-header">
        <div>
          <h1>Daily Recap</h1>
          <p className="ff-muted" style={{ marginTop: 4, maxWidth: '64ch' }}>
            Practice the real exercises you missed in earlier lessons (uppercase and punctuation differences are never added).
            Answer one correctly and it clears right off your list.
          </p>
        </div>
        <Link to="/" className="ff-btn ff-btn-sm">
          <span>Back to Course</span>
          <IconArrowRight size={14} />
        </Link>
      </div>

      {/* Compact 3-metric summary strip */}
      <div className="ffp-metrics" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="ffp-metric">
          <div className="ffp-metric-val" data-testid="recap-due-count">
            {recap?.dueCount ?? 0}
          </div>
          <div className="ffp-metric-label">Ready from earlier days</div>
        </div>
        <div className="ffp-metric">
          <div className="ffp-metric-val" data-testid="recap-total-count">
            {items.length}
          </div>
          <div className="ffp-metric-label">Total waiting</div>
        </div>
        <div className="ffp-metric">
          <div className="ffp-metric-val" style={{ color: 'var(--ff-emerald)' }} data-testid="recap-cleared-count">
            {clearedCount}
          </div>
          <div className="ffp-metric-label">Cleared this session</div>
        </div>
      </div>

      {clearedNotice && (
        <div className="ff-banner ff-banner-success ffl-row" data-testid="recap-cleared-banner">
          <IconCheck size={16} />
          <span>{clearedNotice}</span>
        </div>
      )}

      {(lessonDaysPresent.length > 1 || quizItemsCount > 0) && (
        <div className="ffl-row" role="group" aria-label="Filter recap by day or quiz" style={{ gap: 0 }}>
          <button
            type="button"
            className={`ffl-speed${dayFilter === 'all' ? ' on' : ''}`}
            onClick={() => {
              setDayFilter('all');
              if (searchParams.get('filter')) setSearchParams({}, { replace: true });
            }}
            data-testid="recap-filter-all"
          >
            All ({items.length})
          </button>
          {quizItemsCount > 0 && (
            <button
              type="button"
              className={`ffl-speed${dayFilter === 'quiz' ? ' on' : ''}`}
              onClick={() => {
                setDayFilter('quiz');
                setSearchParams({ filter: 'quiz' }, { replace: true });
              }}
              data-testid="recap-filter-quiz"
            >
              Quizzes &amp; Exam ({quizItemsCount})
            </button>
          )}
          {lessonDaysPresent.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`ffl-speed${dayFilter === l.id ? ' on' : ''}`}
              onClick={() => {
                setDayFilter(l.id);
                if (searchParams.get('filter')) setSearchParams({}, { replace: true });
              }}
              data-testid={`recap-filter-${l.id}`}
            >
              Day {l.day}
            </button>
          ))}
        </div>
      )}

      {items.length === 0 ? (
        <div className="ffl-done-banner" data-testid="recap-empty">
          <div style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--ff-emerald)' }}>
            All clear — nothing waiting to recap
          </div>
          <p className="ff-muted" style={{ marginTop: 4 }}>
            {clearedCount > 0
              ? `You cleared ${clearedCount} exercise${clearedCount === 1 ? '' : 's'} in this session. You're ready for your next lesson.`
              : 'When you miss an exercise in a lesson, weekly checkpoint quiz, final exam, or AI coach chat, it will show up here so you can practice and clear it.'}
          </p>
          <div style={{ marginTop: 14 }}>
            <Link to="/" className="ff-btn ff-btn-primary ff-btn-sm">
              <span>Go to Course Home</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="ff-stack-lg">
          {dueItems.length > 0 && (
            <section className="ff-stack" data-testid="recap-due-section">
              <div className="ffr-section-head">
                <h2>Ready for Today’s Recap ({dueItems.length})</h2>
                <p className="ff-muted" style={{ fontSize: '0.88rem' }}>
                  Exercises from earlier days — give the right answer to clear each one.
                </p>
              </div>
              <div className="ff-stack">
                {dueItems.map((item) => {
                  const lesson = getLessonById(item.lessonId);
                  if (!lesson) return null;
                  return (
                    <RecapExerciseCard key={item.itemKey} item={item} lesson={lesson} isDue onCleared={handleCleared} />
                  );
                })}
              </div>
            </section>
          )}

          {todayItems.length > 0 && (
            <section className="ff-stack" data-testid="recap-today-section">
              <div className="ffr-section-head">
                <h2>Collected Today ({todayItems.length})</h2>
                <p className="ff-muted" style={{ fontSize: '0.88rem' }}>
                  We’ll suggest these automatically tomorrow when you start learning — or you can practice and clear them right now.
                </p>
              </div>
              <div className="ff-stack">
                {todayItems.map((item) => {
                  const lesson = getLessonById(item.lessonId);
                  if (!lesson) return null;
                  return (
                    <RecapExerciseCard key={item.itemKey} item={item} lesson={lesson} isDue={false} onCleared={handleCleared} />
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
