import { useMemo, useState } from 'react';
import {
  preflight,
  type CoachIssue,
  type EvaluationResult,
  type Intent,
} from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { diffWords } from '../lib/diff';
import { countSentences, countWords } from '../lib/format';
import { sfx } from '../audio/procedural-sfx';
import { AiCoachingWarningBanner } from '../components/ApiKeyGuide';
import { IconCheck, IconLightbulb, IconPen, IconSpark } from '../components/Icons';

export interface WritingMechanicsWorkshopProps {
  prompt?: string;
  intent?: Intent;
  minSentences?: number;
  checklist?: string[];
  model?: string;
  day?: number;
  onEvaluated?: (result: EvaluationResult) => void;
}

const DEFAULT_PROMPT =
  'Introduce yourself to a new friend in 4 sentences: your name and city, what you do, one daily habit, and a favorite hobby.';
const DEFAULT_CHECKLIST = [
  'Capitalize “I”, city names, and the first word of each sentence.',
  'Use “work as a …” (or “study …”) when talking about what you do.',
  'Use verb + -ing after like/enjoy, or to + verb after want/plan.',
];

export function WritingMechanicsWorkshop({
  prompt = DEFAULT_PROMPT,
  intent = 'self_intro',
  minSentences = 3,
  checklist = DEFAULT_CHECKLIST,
  model,
  day,
  onEvaluated,
}: WritingMechanicsWorkshopProps) {
  const { quota, refreshQuota, refreshVault } = useApp();
  const isOffline = quota?.aiMode !== 'online';
  const [text, setText] = useState('');
  const [submittedText, setSubmittedText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showTips, setShowTips] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [savedCorrections, setSavedCorrections] = useState<string[]>([]);

  const preflightIssues = useMemo(() => preflight(text), [text]);
  const words = useMemo(() => countWords(text), [text]);
  const sentences = useMemo(() => countSentences(text), [text]);

  const applySingleFix = (issue: CoachIssue) => {
    if (typeof issue.start === 'number' && typeof issue.end === 'number' && issue.end >= issue.start) {
      const updated = text.slice(0, issue.start) + issue.suggestion + text.slice(issue.end);
      setText(updated);
      sfx.click();
      return;
    }
    if (issue.original && text.includes(issue.original)) {
      setText(text.replace(issue.original, issue.suggestion));
      sfx.click();
    }
  };

  const applyAllFixes = () => {
    const withSpans = preflightIssues
      .filter((i): i is CoachIssue & { start: number; end: number } => typeof i.start === 'number' && typeof i.end === 'number')
      .sort((a, b) => b.start - a.start);
    let next = text;
    if (withSpans.length > 0) {
      for (const issue of withSpans) {
        next = next.slice(0, issue.start) + issue.suggestion + next.slice(issue.end);
      }
    } else {
      for (const issue of preflightIssues) {
        if (issue.original && next.includes(issue.original)) {
          next = next.replace(issue.original, issue.suggestion);
        }
      }
    }
    if (next !== text) {
      setText(next);
      sfx.correct();
    }
  };

  const handleEvaluate = async () => {
    setSubmitting(true);
    setError(null);
    const snapshot = text;
    try {
      const res = await api.evaluate({
        kind: 'writing',
        prompt,
        intent,
        text: snapshot,
        day,
      });
      setSubmittedText(snapshot);
      setResult(res);
      sfx.correct();
      await refreshQuota();
      if (day) {
        await api
          .attempt({
            source: 'writing',
            day,
            correct: res.score >= 70 ? 1 : 0,
            total: 1,
            score: res.score,
            mistakes: res.corrections.slice(0, 10).map((c) => ({
              wrong: c.original,
              right: c.corrected,
              note: c.explanation,
            })),
          })
          .catch(() => {});
        await refreshVault();
      }
      onEvaluated?.(res);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const saveToVault = async (original: string, corrected: string, explanation: string) => {
    const key = `${original}→${corrected}`;
    if (savedCorrections.includes(key)) return;
    try {
      await api.capture({ wrong: original, right: corrected, note: explanation, source: 'writing' });
      setSavedCorrections((prev) => [...prev, key]);
      sfx.correct();
      await refreshVault();
    } catch {
      /* ignore */
    }
  };

  const diffOps = useMemo(() => {
    if (!result) return [];
    return diffWords(submittedText, result.improvedVersion);
  }, [result, submittedText]);

  return (
    <section className="ff-card ff-stack" style={{ padding: '26px 28px' }} data-testid="writing-studio">
      {/* Clean Task Header */}
      <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
        <div style={{ maxWidth: '64ch' }}>
          <span className="ff-kicker">
            <IconPen size={14} />
            <span>Writing Practice</span>
          </span>
          <h3 style={{ fontSize: '1.18rem', lineHeight: 1.4, fontWeight: 700 }}>{prompt}</h3>
        </div>
        <div className="ff-row" style={{ gap: 6 }}>
          <span className="ff-badge ff-mono">{words} words</span>
          <span className={`ff-badge ff-mono ${sentences >= minSentences ? 'ff-badge-emerald' : ''}`}>
            {sentences}/{minSentences} sentences
          </span>
        </div>
      </div>

      {isOffline && <AiCoachingWarningBanner context="writing" />}

      {/* Clean Distraction-Free Writing Box */}
      <div>
        <label htmlFor="ff-writing-input" className="ff-sr-only">
          Write your English answer
        </label>
        <textarea
          id="ff-writing-input"
          className="ff-textarea"
          rows={5}
          style={{ fontSize: '1rem', padding: '14px 16px' }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your answer in English here…"
          data-testid="writing-input"
        />
      </div>

      {/* Helpful Inline Self-Repair Tips (only visible when something can be tidied) */}
      {preflightIssues.length > 0 && (
        <div className="ff-banner ff-banner-warn ff-stack-sm" data-testid="preflight-banner">
          <div className="ff-row-between">
            <strong style={{ fontSize: '0.88rem' }}>
              Quick spelling &amp; mechanics tips ({preflightIssues.length})
            </strong>
            <button type="button" className="ff-btn ff-btn-sm" onClick={applyAllFixes} data-testid="preflight-fix-all">
              Fix All
            </button>
          </div>
          <div className="ff-stack-sm" style={{ gap: 6 }}>
            {preflightIssues.slice(0, 5).map((issue, idx) => (
              <div key={`${issue.category}-${idx}`} className="ff-row-between" style={{ fontSize: '0.85rem' }}>
                <div>
                  <span className="ff-mono" style={{ textDecoration: 'line-through', color: 'var(--ff-coral)' }}>
                    {issue.original}
                  </span>{' '}
                  →{' '}
                  <strong className="ff-mono" style={{ color: 'var(--ff-emerald)' }}>
                    {issue.suggestion}
                  </strong>{' '}
                  <span className="ff-muted">({issue.message})</span>
                </div>
                <button
                  type="button"
                  className="ff-btn ff-btn-sm"
                  onClick={() => applySingleFix(issue)}
                  data-testid="preflight-fix-btn"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && <div className="ff-banner ff-banner-error">{error}</div>}

      {/* One Clear Primary Action + Optional Helpers */}
      <div className="ff-row-between">
        <button
          type="button"
          className="ff-btn ff-btn-primary ff-btn-lg"
          onClick={() => void handleEvaluate()}
          disabled={submitting}
          data-testid="writing-submit"
        >
          <IconSpark size={16} />
          <span>{submitting ? 'Checking your English…' : 'Check My Writing'}</span>
        </button>

        <div className="ff-row" style={{ gap: 8 }}>
          {checklist.length > 0 && (
            <button
              type="button"
              className="ff-btn ff-btn-ghost ff-btn-sm"
              onClick={() => setShowTips((s) => !s)}
            >
              <IconLightbulb size={15} />
              <span>{showTips ? 'Hide Tips' : 'Writing Tips'}</span>
            </button>
          )}
          {model && (
            <button
              type="button"
              className="ff-btn ff-btn-ghost ff-btn-sm"
              onClick={() => setShowModel((m) => !m)}
            >
              {showModel ? 'Hide Example' : 'Show Example'}
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Optional Helpers (hidden by default for zero clutter!) */}
      {showTips && checklist.length > 0 && (
        <div className="ff-card-subtle ff-stack-sm" style={{ fontSize: '0.88rem' }}>
          <strong>Helpful things to include:</strong>
          <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--ff-muted)' }}>
            {checklist.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {showModel && model && (
        <div className="ff-card-subtle ff-stack-sm" style={{ fontSize: '0.92rem' }}>
          <span className="ff-kicker" style={{ marginBottom: 0 }}>
            Example Answer
          </span>
          <p>{model}</p>
        </div>
      )}

      {/* Clean, Encouraging Feedback Card */}
      {result && (
        <div className="ff-card-subtle ff-stack" style={{ padding: '20px 22px' }} data-testid="writing-eval-result">
          <div className="ff-row-between">
            <div className="ff-row">
              <strong style={{ fontSize: '1.15rem' }}>Score: {result.score}/100</strong>
              <span className={`ff-badge ${result.source === 'ai' ? 'ff-badge-emerald' : 'ff-badge-indigo'}`}>
                {result.source === 'ai' ? `AI Coach (${result.model || 'Gemini'})` : 'Instant Coach'}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '0.95rem' }}>{result.summary}</p>

          <div>
            <div className="ff-label">Suggested Polish</div>
            <div className="ff-diff-box" data-testid="writing-diff">
              {diffOps.map((op, i) => {
                if (op.type === 'del') {
                  return (
                    <span key={i} className="ff-diff-del">
                      {op.text}
                    </span>
                  );
                }
                if (op.type === 'add') {
                  return (
                    <span key={i} className="ff-diff-add">
                      {op.text}
                    </span>
                  );
                }
                return <span key={i}>{op.text}</span>;
              })}
            </div>
          </div>

          {result.corrections.length > 0 && (
            <div className="ff-stack-sm">
              <span className="ff-label" style={{ marginBottom: 0 }}>
                Natural Upgrades ({result.corrections.length})
              </span>
              {result.corrections.map((c, idx) => {
                const key = `${c.original}→${c.corrected}`;
                const saved = savedCorrections.includes(key);
                return (
                  <div key={idx} className="ff-card ff-row-between" style={{ padding: '12px 16px' }}>
                    <div style={{ fontSize: '0.9rem' }}>
                      <span className="ff-mono" style={{ color: 'var(--ff-coral)', textDecoration: 'line-through' }}>
                        {c.original}
                      </span>{' '}
                      →{' '}
                      <strong className="ff-mono" style={{ color: 'var(--ff-emerald)' }}>
                        {c.corrected}
                      </strong>
                      <div className="ff-muted" style={{ fontSize: '0.84rem', marginTop: 2 }}>
                        {c.explanation}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="ff-btn ff-btn-sm"
                      disabled={saved}
                      onClick={() => void saveToVault(c.original, c.corrected, c.explanation)}
                    >
                      {saved ? (
                        <>
                          <IconCheck size={14} /> Saved
                        </>
                      ) : (
                        '+ Review Deck'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
