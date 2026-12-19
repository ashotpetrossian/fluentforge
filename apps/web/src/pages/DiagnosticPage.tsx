import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DIAGNOSTIC_PROMPTS, type DiagnosticResult } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { QuestionRadar } from '../components/QuestionRadar';
import { countSentences, countWords } from '../lib/format';
import { sfx } from '../audio/procedural-sfx';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0?: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function DiagnosticPage() {
  const { refreshAll, quota } = useApp();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [useAi, setUseAi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);

  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const hasSpeechRec = useMemo(() => getSpeechRecognitionCtor() !== null, []);
  const current = DIAGNOSTIC_PROMPTS[index]!;
  const currentText = answers[current.id] ?? '';

  const toggleDictation = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    try {
      const rec = new Ctor();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.continuous = false;
      rec.onresult = (ev) => {
        let spoken = '';
        for (let i = 0; i < ev.results.length; i++) {
          const piece = ev.results[i]?.[0]?.transcript ?? '';
          if (piece) spoken += (spoken ? ' ' : '') + piece;
        }
        if (spoken) {
          setAnswers((prev) => ({
            ...prev,
            [current.id]: prev[current.id] ? `${prev[current.id]} ${spoken}` : spoken,
          }));
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      recRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const payload = DIAGNOSTIC_PROMPTS.map((p) => ({
        id: p.id,
        text: answers[p.id] ?? '',
      }));
      const res = await api.diagnostic({ answers: payload, useAi });
      setResult(res);
      sfx.levelUp();
      await refreshAll();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="ff-stack-lg" data-testid="diagnostic-results">
        <div className="ff-page-header">
          <div>
            <span className="ff-kicker">Day-0 Placement Complete</span>
            <h1>Your Personalized 90-Day Track Plan</h1>
          </div>
          <div className="ff-row">
            <Link to="/day/1" className="ff-btn ff-btn-primary">
              Start Day 1
            </Link>
            <Link to="/map" className="ff-btn">
              Open Weekly Plan
            </Link>
          </div>
        </div>

        <div className="ff-grid-4">
          <div className="ff-stat-tile">
            <div className="ff-stat-value" style={{ textTransform: 'capitalize' }}>
              {result.plan.vocabEmphasis}
            </div>
            <div className="ff-stat-label">Vocabulary Emphasis</div>
          </div>
          <div className="ff-stat-tile">
            <div className="ff-stat-value">{result.seededCards}</div>
            <div className="ff-stat-label">Vault Cards Seeded</div>
          </div>
          <div className="ff-stat-tile">
            <div className="ff-stat-value">
              {result.plan.priorityWeeks.slice(0, 3).map((w) => `W${w}`).join(', ') || 'Balanced'}
            </div>
            <div className="ff-stat-label">Top Priority Weeks</div>
          </div>
          <div className="ff-stat-tile">
            <div className="ff-stat-value">{result.aiUsed ? 'AI + Local' : 'Local Coach'}</div>
            <div className="ff-stat-label">Diagnostic Engine</div>
          </div>
        </div>

        <div className="ff-card ff-stack">
          <h2>12-Week Diagnostic Weighting</h2>
          <div className="ff-grid-4">
            {result.plan.weekWeights.map((weight, idx) => {
              const weekNum = idx + 1;
              const isPriority = result.plan.priorityWeeks.slice(0, 4).includes(weekNum);
              return (
                <div key={weekNum} className="ff-card-subtle ff-row-between">
                  <strong>Week {weekNum}</strong>
                  <span className={`ff-badge ${isPriority ? 'ff-badge-coral' : 'ff-badge-indigo'}`}>
                    ×{weight.toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>
          {result.plan.focusOrder.length > 0 && (
            <div className="ff-row">
              <span className="ff-muted" style={{ fontSize: '0.86rem' }}>
                Priority skill order:
              </span>
              {result.plan.focusOrder.slice(0, 6).map((cat) => (
                <span key={cat} className="ff-badge ff-badge-amber">
                  {cat.replace('_', ' ')}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="ff-card ff-stack">
          <h2>Prompt-by-Prompt Breakdown</h2>
          {result.reports.map(({ id, report }) => {
            const promptDef = DIAGNOSTIC_PROMPTS.find((p) => p.id === id);
            return (
              <div key={id} className="ff-card-subtle ff-stack-sm">
                <div className="ff-row-between">
                  <strong>
                    {id}: {promptDef?.label}
                  </strong>
                  <span className={`ff-badge ${report.skipped ? 'ff-badge-amber' : 'ff-badge-indigo'}`}>
                    {report.skipped ? 'Skipped — Idea Spark ready' : `Score ${report.score}/100`}
                  </span>
                </div>
                {report.skipped && report.ideaSpark ? (
                  <div className="ff-row">
                    {report.ideaSpark.cues.map((c) => (
                      <span key={c.label} className="ff-badge ff-badge-emerald">
                        {c.label}: {c.starter}
                      </span>
                    ))}
                  </div>
                ) : (
                  <>
                    <p style={{ fontSize: '0.9rem' }}>
                      <strong className="ff-muted">Repaired:</strong> {report.corrected}
                    </p>
                    {report.issues.length > 0 && (
                      <div className="ff-row">
                        {report.issues.slice(0, 5).map((iss, idx) => (
                          <span key={idx} className="ff-badge ff-badge-coral">
                            {iss.category}: {iss.original || iss.message}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="ff-stack-lg" data-testid="diagnostic-page">
      <div className="ff-page-header">
        <div>
          <span className="ff-kicker">Day-0 Placement Diagnostic · 10 Prompts</span>
          <h1>Map Your Exact Starting Profile</h1>
        </div>
        <Link to="/" className="ff-btn">
          Back to Today
        </Link>
      </div>

      <div className="ff-row" style={{ gap: 6 }}>
        {DIAGNOSTIC_PROMPTS.map((p, idx) => {
          const filled = (answers[p.id] ?? '').trim().length > 0;
          return (
            <button
              key={p.id}
              type="button"
              className={`ff-tab${idx === index ? ' active' : filled ? ' done' : ''}`}
              onClick={() => setIndex(idx)}
            >
              {p.id}
            </button>
          );
        })}
      </div>

      <div className="ff-card ff-stack">
        <div className="ff-row-between">
          <span className="ff-badge ff-badge-indigo">
            Prompt {index + 1} of {DIAGNOSTIC_PROMPTS.length} · {current.label}
          </span>
          <span className="ff-muted" style={{ fontSize: '0.84rem' }}>
            Target: ~{current.targetSentences} sentences · {countWords(currentText)} words ({countSentences(currentText)} sentences)
          </span>
        </div>

        <QuestionRadar prompt={current.prompt} intent={current.intent} />

        <div>
          <label className="ff-label" htmlFor="ff-diag-input">
            Your English Answer (or leave blank to skip if unsure)
          </label>
          <textarea
            id="ff-diag-input"
            className="ff-textarea"
            rows={5}
            value={currentText}
            onChange={(e) => setAnswers((prev) => ({ ...prev, [current.id]: e.target.value }))}
            placeholder="Type your answer naturally — no dictionary needed..."
            data-testid="diagnostic-input"
          />
        </div>

        <div className="ff-row-between">
          <div className="ff-row">
            {hasSpeechRec && (
              <button
                type="button"
                className={`ff-btn ff-btn-sm${listening ? ' ff-btn-danger' : ''}`}
                onClick={toggleDictation}
              >
                {listening ? 'Stop Dictation' : 'Voice Dictate (Optional)'}
              </button>
            )}
            <button
              type="button"
              className="ff-btn ff-btn-sm"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              Previous
            </button>
            {index < DIAGNOSTIC_PROMPTS.length - 1 && (
              <button
                type="button"
                className="ff-btn ff-btn-sm ff-btn-primary"
                onClick={() => setIndex((i) => Math.min(DIAGNOSTIC_PROMPTS.length - 1, i + 1))}
              >
                Next Prompt
              </button>
            )}
          </div>

          <label className="ff-row" style={{ fontSize: '0.85rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={useAi}
              disabled={quota?.aiMode !== 'online'}
              onChange={(e) => setUseAi(e.target.checked)}
            />
            <span>Use 1 optional AI call ({quota?.aiMode === 'online' ? 'available' : 'offline'})</span>
          </label>
        </div>

        {error && <div className="ff-banner ff-banner-error">{error}</div>}

        <div className="ff-row-between" style={{ borderTop: '1px solid var(--ff-border)', paddingTop: 14 }}>
          <span className="ff-muted" style={{ fontSize: '0.85rem' }}>
            Answered {Object.values(answers).filter((t) => t.trim().length > 0).length} / 10 prompts. Skipped prompts receive
            Idea Spark scaffolds.
          </span>
          <button
            type="button"
            className="ff-btn ff-btn-emerald"
            disabled={submitting}
            onClick={() => void handleSubmit()}
            data-testid="diagnostic-submit"
          >
            {submitting ? 'Computing Track Plan…' : 'Finish & Build My Track Plan'}
          </button>
        </div>
      </div>
    </div>
  );
}
