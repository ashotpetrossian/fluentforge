import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { AiChatCorrection, AiChatMessage } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { speakText, stopSpeech } from '../lib/tts';
import { sfx } from '../audio/procedural-sfx';
import {
  IconArrowRight,
  IconCheck,
  IconMic,
  IconPlus,
  IconSpark,
  IconStop,
  IconVolumeOn,
} from '../components/Icons';

type SpeedMode = 'slow' | 'normal' | 'fast';
const SPEED_RATE: Record<SpeedMode, number> = {
  slow: 0.84,
  normal: 1.0,
  fast: 1.2,
};

interface ScenarioDef {
  id: string;
  title: string;
  subtitle: string;
  goal: string;
  opening: string;
  starterReplies: [string, string];
}

const SCENARIOS: readonly ScenarioDef[] = [
  {
    id: 'cafe',
    title: 'Ordering at a Café',
    subtitle: 'Food & drinks · Everyday A2',
    goal: 'Order a drink and a small snack politely and ask one quick question.',
    opening: 'Hi there! Welcome to Sunny Corner Café. What can I get for you today?',
    starterReplies: [
      'Hi! Could I have a medium coffee and a warm sandwich, please?',
      'Hello! What kind of tea do you have today?',
    ],
  },
  {
    id: 'weekend',
    title: 'Weekend Plans',
    subtitle: 'Friends & hobbies · Everyday A2',
    goal: 'Share what you plan to do this weekend and ask your friend about theirs.',
    opening: 'Hey! The weekend is almost here. Do you have any fun plans for Saturday?',
    starterReplies: [
      'I want to visit the park and meet my friends for lunch.',
      'Not yet! I might watch a good movie at home. What about you?',
    ],
  },
  {
    id: 'directions',
    title: 'Asking for Directions',
    subtitle: 'Travel & city · Everyday A2',
    goal: 'Ask how to get to the train station or museum and check how long it takes.',
    opening: 'Hello! You look like you are searching for something. Can I help you find a place nearby?',
    starterReplies: [
      'Yes, please! Could you tell me how to walk to the train station?',
      'Excuse me, is the city museum far from here?',
    ],
  },
  {
    id: 'movie',
    title: 'Favorite Movie or Book',
    subtitle: 'Stories & opinions · Everyday A2',
    goal: 'Describe a movie, show, or book you enjoyed and say why you liked it.',
    opening: 'I am looking for something fun to watch or read tonight. What is a movie or book you really liked?',
    starterReplies: [
      'I recently watched a great adventure movie. The story was very exciting.',
      'I enjoyed a short mystery book because the characters felt very real.',
    ],
  },
  {
    id: 'hotel',
    title: 'Hotel Check-In',
    subtitle: 'Travel · Everyday A2',
    goal: 'Check in at the front desk, ask about breakfast hours, and ask for Wi-Fi.',
    opening: 'Good afternoon! Welcome to Riverview Hotel. Do you have a reservation with us?',
    starterReplies: [
      'Yes, I booked a room for two nights under my name.',
      'Hello! Yes, I have a reservation. What time is breakfast served?',
    ],
  },
  {
    id: 'free-chat',
    title: 'Free Chat About Your Day',
    subtitle: 'Open practice · Everyday A2',
    goal: 'Talk naturally about your morning, your hobbies, or something new you learned.',
    opening: 'Hi! How is your day going so far? Tell me one small thing you did today.',
    starterReplies: [
      'My day is going well! This morning I had coffee and went for a short walk.',
      'I have been busy today, so now I am taking a break to practice English.',
    ],
  },
];

interface ChatEntry {
  id: string;
  role: 'user' | 'tutor';
  text: string;
  followUp?: string;
  model?: string;
  source?: 'ai' | 'local';
  correction?: AiChatCorrection | null;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function createSpeechRecognition(): BrowserSpeechRecognition | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  const Ctor = win.SpeechRecognition ?? win.webkitSpeechRecognition;
  if (!Ctor) return null;
  try {
    return new Ctor();
  } catch {
    return null;
  }
}

export function AiTutorChatStudio() {
  const { quota, refreshQuota, refreshVault } = useApp();
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0]!.id);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]!;

  const [entries, setEntries] = useState<ChatEntry[]>([
    {
      id: 'opening-0',
      role: 'tutor',
      text: SCENARIOS[0]!.opening,
    },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>([...SCENARIOS[0]!.starterReplies]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speed, setSpeed] = useState<SpeedMode>('normal');
  const [savedCorrections, setSavedCorrections] = useState<Record<string, boolean>>({});
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
        (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
          .webkitSpeechRecognition,
    );

  useEffect(() => {
    return () => {
      stopSpeech();
      recognitionRef.current?.stop();
    };
  }, []);

  const switchScenario = (next: ScenarioDef) => {
    stopSpeech();
    recognitionRef.current?.stop();
    setListening(false);
    setScenarioId(next.id);
    setEntries([{ id: `opening-${next.id}`, role: 'tutor', text: next.opening }]);
    setSuggestions([...next.starterReplies]);
    setDraft('');
    setError(null);
    setSavedCorrections({});
  };

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || sending) return;

    const userEntry: ChatEntry = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean,
    };
    const nextEntries = [...entries, userEntry];
    setEntries(nextEntries);
    setDraft('');
    setError(null);
    setSending(true);

    const history: AiChatMessage[] = entries.slice(-8).map((item) => ({
      role: item.role,
      text: item.followUp ? `${item.text} ${item.followUp}` : item.text,
    }));

    try {
      const res = await api.aiChat({
        scenario: scenario.title,
        scenarioPrompt: scenario.goal,
        message: clean,
        history,
      });

      const tutorEntry: ChatEntry = {
        id: `tutor-${Date.now()}`,
        role: 'tutor',
        text: res.reply,
        followUp: res.followUpQuestion,
        model: res.model,
        source: res.source,
        correction: res.correction,
      };
      setEntries((prev) => [...prev, tutorEntry]);
      if (res.suggestedReplies.length > 0) {
        setSuggestions(res.suggestedReplies);
      }
      sfx.correct();
      await refreshQuota();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(draft);
  };

  const handleToggleMic = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const rec = createSpeechRecognition();
    if (!rec) return;
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (ev) => {
      const spoken = ev.results[0]?.[0]?.transcript?.trim();
      if (spoken) {
        setDraft((prev) => (prev.trim() ? `${prev.trim()} ${spoken}` : spoken));
      }
    };
    rec.onerror = () => {
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
    };
    recognitionRef.current = rec;
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const handleSaveCorrection = async (entryId: string, corr: AiChatCorrection) => {
    try {
      await api.capture({
        wrong: corr.original,
        right: corr.corrected,
        note: corr.tip,
        source: 'studio',
      });
      setSavedCorrections((prev) => ({ ...prev, [entryId]: true }));
      sfx.correct();
      await refreshVault();
    } catch {
      /* ignore */
    }
  };

  const isOnline = quota?.aiMode === 'online';

  return (
    <section className="ff-stack-lg" data-testid="ai-tutor-chat-studio">
      {/* Header & Speed Control */}
      <div className="ff-card ff-stack">
        <div className="ff-row-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="ff-kicker">
              <IconSpark size={14} />
              <span>Interactive English Conversation</span>
            </span>
            <h2>Chat &amp; Speak with Your AI Tutor</h2>
            <p className="ff-muted" style={{ fontSize: '0.9rem', marginTop: 4 }}>
              Pick an everyday situation, type or speak your reply, listen to the tutor&apos;s answer, and get gentle English tips as you go.
            </p>
          </div>
          <div className="ff-row" style={{ gap: 8 }}>
            <span className={`ff-badge ${isOnline ? 'ff-badge-emerald' : 'ff-badge-amber'}`}>
              {isOnline ? 'Live AI Tutor Active' : 'Offline Practice Mode'}
            </span>
            {!isOnline && (
              <Link to="/settings" className="ff-btn ff-btn-sm ff-btn-primary">
                Add Free Key
              </Link>
            )}
          </div>
        </div>

        {/* Scenario Picker */}
        <div className="ff-stack-sm" style={{ gap: 8 }}>
          <span className="ff-label" style={{ marginBottom: 0 }}>
            1. Choose a conversation topic
          </span>
          <div className="ff-grid-3">
            {SCENARIOS.map((item) => {
              const active = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ff-level-card ff-stack-sm${active ? ' selected' : ''}`}
                  style={{
                    textAlign: 'left',
                    padding: '14px 16px',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                  onClick={() => switchScenario(item)}
                  data-testid={`ai-chat-scenario-${item.id}`}
                >
                  <div className="ff-row-between">
                    <strong style={{ fontSize: '0.96rem', color: 'var(--ff-ink)' }}>{item.title}</strong>
                    {active && <IconCheck size={15} style={{ color: 'var(--ff-indigo)' }} />}
                  </div>
                  <span className="ff-muted" style={{ fontSize: '0.8rem' }}>
                    {item.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Conversation Panel */}
      <div className="ff-card ff-stack">
        <div className="ff-row-between" style={{ paddingBottom: 12, borderBottom: '1px solid var(--ff-border)' }}>
          <div>
            <strong style={{ fontSize: '1.02rem' }}>{scenario.title}</strong>
            <p className="ff-muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
              Goal: {scenario.goal}
            </p>
          </div>

          <div className="ff-row" style={{ gap: 6 }}>
            <span className="ff-muted" style={{ fontSize: '0.8rem' }}>
              Voice speed:
            </span>
            {(['slow', 'normal', 'fast'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`ff-chip${speed === mode ? ' active' : ''}`}
                style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                onClick={() => setSpeed(mode)}
                data-testid={`ai-chat-speed-${mode}`}
              >
                {mode === 'slow' ? '0.85× Slow' : mode === 'normal' ? '1× Normal' : '1.2× Fast'}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="ff-stack" style={{ gap: 14 }} data-testid="ai-chat-messages">
          {entries.map((entry) => {
            const isTutor = entry.role === 'tutor';
            const fullSpeech = entry.followUp ? `${entry.text} ${entry.followUp}` : entry.text;
            const isSaved = Boolean(savedCorrections[entry.id]);
            return (
              <div
                key={entry.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isTutor ? 'flex-start' : 'flex-end',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    maxWidth: '82%',
                    padding: '14px 18px',
                    borderRadius: isTutor ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                    background: isTutor ? 'var(--ff-paper)' : 'var(--ff-indigo)',
                    color: isTutor ? 'var(--ff-ink)' : '#FFFFFF',
                    border: isTutor ? '1px solid var(--ff-border)' : 'none',
                  }}
                >
                  <div className="ff-row-between" style={{ gap: 12, marginBottom: 6 }}>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        opacity: isTutor ? 0.72 : 0.85,
                      }}
                    >
                      {isTutor ? 'AI English Tutor' : 'You'}
                    </span>
                    <div className="ff-row" style={{ gap: 6 }}>
                      {isTutor && entry.source === 'ai' && entry.model && (
                        <span className="ff-badge ff-badge-emerald" style={{ fontSize: '0.7rem' }}>
                          {entry.model}
                        </span>
                      )}
                      {isTutor && entry.source === 'local' && (
                        <span className="ff-badge ff-badge-amber" style={{ fontSize: '0.7rem' }}>
                          Offline Coach
                        </span>
                      )}
                      {isTutor && (
                        <button
                          type="button"
                          className="ff-btn ff-btn-sm"
                          style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                          onClick={() => void speakText(fullSpeech, { rate: SPEED_RATE[speed] })}
                        >
                          <IconVolumeOn size={13} />
                          <span>Listen</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p style={{ margin: 0, lineHeight: 1.6, fontSize: '0.98rem' }}>{entry.text}</p>
                  {entry.followUp && (
                    <p
                      style={{
                        margin: '8px 0 0',
                        lineHeight: 1.55,
                        fontSize: '0.96rem',
                        fontWeight: 600,
                        color: 'var(--ff-indigo)',
                      }}
                    >
                      {entry.followUp}
                    </p>
                  )}
                </div>

                {/* Gentle Correction Card */}
                {isTutor && entry.correction && (
                  <div
                    className="ff-card-subtle ff-row-between"
                    style={{
                      maxWidth: '82%',
                      padding: '10px 14px',
                      borderLeft: '3px solid var(--ff-emerald)',
                      gap: 12,
                    }}
                    data-testid="ai-chat-correction"
                  >
                    <div className="ff-stack-sm" style={{ gap: 3 }}>
                      <div style={{ fontSize: '0.86rem' }}>
                        <strong style={{ color: 'var(--ff-emerald)' }}>Quick Tip: </strong>
                        <span style={{ textDecoration: 'line-through', color: 'var(--ff-muted)' }}>
                          {entry.correction.original}
                        </span>{' '}
                        → <strong>{entry.correction.corrected}</strong>
                      </div>
                      <span className="ff-muted" style={{ fontSize: '0.82rem' }}>
                        {entry.correction.tip}
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`ff-btn ff-btn-sm ${isSaved ? 'ff-btn-emerald' : ''}`}
                      disabled={isSaved}
                      onClick={() => void handleSaveCorrection(entry.id, entry.correction!)}
                    >
                      {isSaved ? (
                        <>
                          <IconCheck size={13} />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <IconPlus size={13} />
                          <span>Save to Deck</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {sending && (
            <div className="ff-muted" style={{ fontSize: '0.88rem', fontStyle: 'italic' }}>
              Your AI Tutor is thinking…
            </div>
          )}
        </div>

        {/* Helpful Starter / Next Reply Suggestions */}
        {suggestions.length > 0 && (
          <div className="ff-stack-sm" style={{ gap: 6, paddingTop: 6 }}>
            <span className="ff-muted" style={{ fontSize: '0.8rem' }}>
              Need an idea? Click a sample reply to use or edit it:
            </span>
            <div className="ff-row" style={{ gap: 8 }}>
              {suggestions.map((text, idx) => (
                <button
                  key={`${idx}-${text}`}
                  type="button"
                  className="ff-chip"
                  onClick={() => setDraft(text)}
                  data-testid={`ai-chat-suggestion-${idx}`}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && <div className="ff-banner ff-banner-error">{error}</div>}

        {/* Reply Composer (Type or Speak) */}
        <form className="ff-row" style={{ gap: 10, paddingTop: 4 }} onSubmit={handleSubmit}>
          <label htmlFor="ff-ai-chat-input" className="ff-sr-only">
            Type or speak your English reply
          </label>
          <input
            id="ff-ai-chat-input"
            className="ff-input"
            style={{ flex: 1, minWidth: 220 }}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type your English reply here — or click Speak to dictate…"
            disabled={sending}
            data-testid="ai-chat-input"
          />
          {speechSupported && (
            <button
              type="button"
              className={`ff-btn ${listening ? 'ff-btn-danger' : ''}`}
              onClick={handleToggleMic}
              disabled={sending}
              title="Speak your reply using your microphone"
              data-testid="ai-chat-mic"
            >
              {listening ? <IconStop size={15} /> : <IconMic size={15} />}
              <span>{listening ? 'Stop Mic' : 'Speak'}</span>
            </button>
          )}
          <button
            type="submit"
            className="ff-btn ff-btn-primary"
            disabled={sending || !draft.trim()}
            data-testid="ai-chat-send"
          >
            <span>{sending ? 'Sending…' : 'Send'}</span>
            <IconArrowRight size={15} />
          </button>
        </form>
      </div>

      {/* Gentle pointer to Live Voice & Pronunciation Speaking Studio */}
      <div className="ff-card-subtle ff-row-between" style={{ padding: '14px 18px' }}>
        <div>
          <strong>Want real-time voice-only conversation or pronunciation scoring?</strong>
          <p className="ff-muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
            Switch to <strong>Speaking &amp; Voice</strong> above to record your voice for AI clarity/pace scores or start a Live Voice conversation.
          </p>
        </div>
        <Link to="/studios?tab=speaking" className="ff-btn ff-btn-sm">
          <span>Open Voice Studio</span>
          <IconArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
