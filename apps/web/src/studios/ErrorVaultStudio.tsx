import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { CardSource, Rating, VaultCardDTO } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/Modal';
import { XRayText } from '../components/XRayText';
import { isDue, relativeDue } from '../lib/format';
import { speakText } from '../lib/tts';
import { sfx } from '../audio/procedural-sfx';
import { IconCards, IconCheck, IconPlus, IconSpark, IconVolumeOn } from '../components/Icons';

const RATINGS: readonly { rating: Rating; label: string; hint: string; btnClass: string }[] = [
  { rating: 1, label: 'Again', hint: '1', btnClass: 'ff-btn ff-btn-danger' },
  { rating: 2, label: 'Hard', hint: '2', btnClass: 'ff-btn' },
  { rating: 3, label: 'Good', hint: '3', btnClass: 'ff-btn ff-btn-emerald' },
  { rating: 4, label: 'Easy', hint: '4', btnClass: 'ff-btn ff-btn-cobalt' },
];

const SOURCE_LABELS: Record<'all' | 'due' | CardSource, string> = {
  all: 'All Cards',
  due: 'Ready Now',
  seed: 'Starter Patterns',
  diagnostic: 'Placement',
  game: 'Arcade',
  studio: 'Studio',
  reading: 'Reading',
  writing: 'Writing',
  speaking: 'Speaking',
  manual: 'My Cards',
};

export function ErrorVaultStudio({
  compact = false,
  focusLensIds,
  onReviewed,
}: {
  compact?: boolean;
  focusLensIds?: string[];
  onReviewed?: (cardId: string, rating: Rating) => void;
}) {
  const { vault, refreshVault } = useApp();
  const [revealed, setRevealed] = useState(false);
  const [practiceAhead, setPracticeAhead] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [filterSource, setFilterSource] = useState<'all' | 'due' | CardSource>('all');
  const [search, setSearch] = useState('');

  // Manual add & cleanup state
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newNote, setNewNote] = useState('');
  const [addError, setAddError] = useState<string | null>(null);
  const [addOk, setAddOk] = useState<string | null>(null);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [clearBusy, setClearBusy] = useState(false);

  useEffect(() => {
    if (!vault) void refreshVault();
  }, [vault, refreshVault]);

  const allCards = useMemo(() => vault?.cards ?? [], [vault]);

  const dueQueue = useMemo(() => {
    const due = allCards.filter((c) => isDue(c.due));
    if (focusLensIds && focusLensIds.length > 0) {
      const focused = due.filter((c) => c.lensId && focusLensIds.includes(c.lensId));
      if (focused.length > 0) return focused;
    }
    if (due.length > 0) return due;
    return practiceAhead ? allCards : [];
  }, [allCards, focusLensIds, practiceAhead]);

  const activeCard: VaultCardDTO | undefined = dueQueue[0];

  const handleRate = useCallback(
    async (rating: Rating) => {
      if (!activeCard || submitting) return;
      setSubmitting(true);
      try {
        await api.reviewCard({ cardId: activeCard.id, rating });
        if (rating === 1) sfx.wrong();
        else sfx.correct();
        setRevealed(false);
        setReviewedCount((n) => n + 1);
        await refreshVault();
        onReviewed?.(activeCard.id, rating);
      } catch {
        /* ignore */
      } finally {
        setSubmitting(false);
      }
    },
    [activeCard, submitting, refreshVault, onReviewed],
  );

  // Keyboard shortcuts for fast review
  useEffect(() => {
    if (!activeCard) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        void handleRate(Number(e.key) as Rating);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCard, revealed, handleRate]);

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCards.filter((card) => {
      if (filterSource === 'due' && !isDue(card.due)) return false;
      if (filterSource !== 'all' && filterSource !== 'due' && card.source !== filterSource) return false;
      if (q) {
        const hay = `${card.front} ${card.back} ${card.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allCards, filterSource, search]);

  const handleManualAdd = async (e: FormEvent) => {
    e.preventDefault();
    setAddError(null);
    setAddOk(null);
    if (!newFront.trim() || !newBack.trim()) {
      setAddError('Enter both the practice cue and the natural English version.');
      return;
    }
    try {
      const res = await api.capture({
        wrong: newFront.trim(),
        right: newBack.trim(),
        note: newNote.trim() || undefined,
        source: 'manual',
      });
      setNewFront('');
      setNewBack('');
      setNewNote('');
      setAddOk(res.created ? 'Card saved to your Review Deck!' : 'This card is already in your Review Deck.');
      sfx.correct();
      await refreshVault();
    } catch (err) {
      setAddError(errorMessage(err));
    }
  };

  const handleRemoveCard = async (cardId: string) => {
    try {
      await api.deleteVaultCards({ cardId });
      setRevealed(false);
      await refreshVault();
    } catch {
      /* ignore */
    }
  };

  const handleClearDeck = async () => {
    setClearBusy(true);
    try {
      await api.deleteVaultCards({ clearAll: true });
      setRevealed(false);
      setClearModalOpen(false);
      await refreshVault();
    } finally {
      setClearBusy(false);
    }
  };

  const masteredCount = allCards.filter((c) => c.state === 'Review' && c.reps >= 2).length;
  const hasSeedCards = allCards.some((c) => c.source === 'seed');

  return (
    <section className="ff-stack-lg" data-testid="error-vault-studio">
      {!compact && (
        <div className="ff-grid-4">
          <div className="ff-stat-tile">
            <div className="ff-stat-value" data-testid="vault-total-count">
              {allCards.length}
            </div>
            <div className="ff-stat-label">Total Recap Cards</div>
          </div>
          <div className="ff-stat-tile">
            <div className="ff-stat-value" style={{ color: 'var(--ff-indigo)' }} data-testid="vault-due-count">
              {vault?.dueCount ?? 0}
            </div>
            <div className="ff-stat-label">Ready to Recap</div>
          </div>
          <div className="ff-stat-tile">
            <div className="ff-stat-value" style={{ color: 'var(--ff-emerald)' }}>
              {masteredCount}
            </div>
            <div className="ff-stat-label">Long-Term Memory</div>
          </div>
          <div className="ff-stat-tile">
            <div className="ff-stat-value">{Math.round((vault?.targetRetention ?? 0.9) * 100)}%</div>
            <div className="ff-stat-label">Recall Goal</div>
          </div>
        </div>
      )}

      {/* Interactive Flashcard Stage */}
      <div className="ff-flashcard ff-stack" data-testid="vault-review-deck">
        <div className="ff-row-between">
          <div>
            <span className="ff-kicker">
              <IconCards size={14} />
              <span>Smart Recap Session</span>
            </span>
            <h2>
              {activeCard
                ? `Practice Card (${dueQueue.length} remaining)`
                : allCards.length === 0
                  ? 'Your Review Deck is empty'
                  : 'All caught up for now!'}
            </h2>
          </div>
          <div className="ff-row">
            {reviewedCount > 0 && (
              <span className="ff-badge ff-badge-emerald">
                <IconCheck size={13} /> {reviewedCount} practiced today
              </span>
            )}
            {!activeCard && allCards.length > 0 && (
              <button type="button" className="ff-btn ff-btn-sm" onClick={() => setPracticeAhead(true)}>
                <IconSpark size={14} />
                <span>Practice Extra Cards</span>
              </button>
            )}
          </div>
        </div>

        {activeCard ? (
          <div className="ff-card-subtle ff-stack" style={{ padding: 24, background: 'var(--ff-paper)' }}>
            <div className="ff-row-between">
              <span className="ff-badge ff-badge-amber">RECAP CUE · HOW WOULD YOU SAY THIS NATURALLY?</span>
              <div className="ff-row">
                <span className="ff-badge">{SOURCE_LABELS[activeCard.source] ?? activeCard.source}</span>
                <span className="ff-badge ff-badge-indigo">{activeCard.state}</span>
              </div>
            </div>

            <div className="ff-flashcard-prompt" data-testid="vault-active-front">
              <XRayText text={activeCard.front} />
            </div>

            {!revealed ? (
              <div className="ff-row" style={{ paddingTop: 6 }}>
                <button
                  type="button"
                  className="ff-btn ff-btn-primary ff-btn-lg"
                  onClick={() => setRevealed(true)}
                  data-testid="vault-reveal-btn"
                >
                  Show Natural English (Space)
                </button>
              </div>
            ) : (
              <div className="ff-stack">
                <div className="ff-contrast-right ff-row-between" style={{ padding: '16px 18px' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--ff-emerald)', letterSpacing: '0.06em' }}>
                      NATURAL ENGLISH
                    </div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: 3 }} data-testid="vault-active-back">
                      {activeCard.back}
                    </div>
                    {activeCard.note && (
                      <p className="ff-muted" style={{ fontSize: '0.9rem', marginTop: 6 }}>
                        {activeCard.note}
                      </p>
                    )}
                  </div>
                  <button type="button" className="ff-btn ff-btn-sm" onClick={() => void speakText(activeCard.back)}>
                    <IconVolumeOn size={15} />
                    <span>Listen</span>
                  </button>
                </div>

                <div className="ff-stack-sm" style={{ gap: 6 }}>
                  <span className="ff-muted" style={{ fontSize: '0.82rem' }}>
                    How easily did you recall this? (Keys 1–4)
                  </span>
                  <div className="ff-grid-4">
                    {RATINGS.map((r) => (
                      <button
                        key={r.rating}
                        type="button"
                        className={r.btnClass}
                        disabled={submitting}
                        onClick={() => void handleRate(r.rating)}
                        data-testid={`vault-rate-${r.rating}`}
                        style={{ flexDirection: 'column', gap: 3, padding: '12px 10px' }}
                      >
                        <span>{r.label}</span>
                        <span className="ff-mono" style={{ fontSize: '0.76rem', opacity: 0.9 }}>
                          {activeCard.previews[r.rating]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : allCards.length === 0 ? (
          <div className="ff-card-subtle ff-stack-sm" style={{ padding: '20px 22px' }} data-testid="vault-empty-state">
            <strong style={{ fontSize: '1rem' }}>Start fresh — zero cards right now</strong>
            <p className="ff-muted" style={{ margin: 0, fontSize: '0.92rem' }}>
              As you read stories, play games, or chat with your AI Tutor, any phrases you save or want to practice will appear here automatically. You can also add your own study card below anytime.
            </p>
          </div>
        ) : (
          <div className="ff-banner ff-banner-success">
            Your Review Deck is all caught up! Useful phrases from readings, games, and writing feedback are added here automatically for quick future recap.
          </div>
        )}
      </div>

      {!compact && (
        <>
          {/* Filterable Card Collection */}
          <div className="ff-card ff-stack">
            <div className="ff-row-between">
              <h3>Your Recap Cards ({filteredCards.length})</h3>
              <div className="ff-row" style={{ gap: 8 }}>
                <input
                  type="search"
                  className="ff-input"
                  style={{ maxWidth: 260 }}
                  placeholder="Search phrases or tips..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search Review Deck cards"
                />
                {allCards.length > 0 && (
                  <button
                    type="button"
                    className="ff-btn ff-btn-sm ff-btn-danger"
                    onClick={() => setClearModalOpen(true)}
                    data-testid="vault-clear-all-btn"
                  >
                    Clear Deck
                  </button>
                )}
              </div>
            </div>

            <div className="ff-row">
              {(['all', 'due', ...(hasSeedCards ? (['seed'] as const) : []), 'game', 'reading', 'writing', 'studio', 'manual'] as const).map((src) => (
                <button
                  key={src}
                  type="button"
                  className={`ff-chip${filterSource === src ? ' active' : ''}`}
                  onClick={() => setFilterSource(src)}
                >
                  {SOURCE_LABELS[src]}
                </button>
              ))}
            </div>

            <div className="ff-stack-sm" data-testid="vault-card-list">
              {filteredCards.map((card) => (
                <div key={card.id} className="ff-card-subtle ff-row-between" data-testid="vault-card">
                  <div className="ff-stack-sm" style={{ gap: 4 }}>
                    <div className="ff-row" style={{ gap: 10 }}>
                      <span className="ff-mono" style={{ color: 'var(--ff-amber)', fontWeight: 500 }}>
                        {card.front}
                      </span>
                      <span className="ff-muted">→</span>
                      <strong className="ff-mono" style={{ color: 'var(--ff-emerald)' }}>
                        {card.back}
                      </strong>
                    </div>
                    {card.note && (
                      <span className="ff-muted" style={{ fontSize: '0.85rem' }}>
                        {card.note}
                      </span>
                    )}
                  </div>
                  <div className="ff-row" style={{ gap: 8 }}>
                    <span className="ff-badge">{SOURCE_LABELS[card.source] ?? card.source}</span>
                    <span className="ff-badge ff-badge-indigo">{card.state}</span>
                    <span className="ff-mono ff-muted" style={{ fontSize: '0.8rem' }}>
                      {relativeDue(card.due)}
                    </span>
                    <button
                      type="button"
                      className="ff-btn ff-btn-sm"
                      style={{ padding: '4px 9px', fontSize: '0.78rem' }}
                      onClick={() => void handleRemoveCard(card.id)}
                      aria-label={`Remove ${card.front}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              {filteredCards.length === 0 && (
                <p className="ff-muted">
                  {allCards.length === 0 ? 'No cards in your Review Deck yet.' : 'No cards match this filter yet.'}
                </p>
              )}
            </div>
          </div>

          {/* Add Custom Study Card */}
          <form className="ff-card ff-stack" onSubmit={(e) => void handleManualAdd(e)}>
            <div>
              <h3>Add a Personal Study Card</h3>
              <p className="ff-muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                Save any tricky expression, preposition, or pronunciation pattern you want to remember.
              </p>
            </div>
            <div className="ff-grid-3">
              <div>
                <label className="ff-label" htmlFor="ff-vault-front">
                  Cue / Common Slip
                </label>
                <input
                  id="ff-vault-front"
                  className="ff-input"
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  placeholder="e.g. depend of"
                />
              </div>
              <div>
                <label className="ff-label" htmlFor="ff-vault-back">
                  Natural English
                </label>
                <input
                  id="ff-vault-back"
                  className="ff-input"
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  placeholder="e.g. depend on"
                />
              </div>
              <div>
                <label className="ff-label" htmlFor="ff-vault-note">
                  Memory Tip / Note (optional)
                </label>
                <input
                  id="ff-vault-note"
                  className="ff-input"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="e.g. depend + on + noun"
                />
              </div>
            </div>
            {addError && <div className="ff-banner ff-banner-error">{addError}</div>}
            {addOk && <div className="ff-banner ff-banner-success">{addOk}</div>}
            <div>
              <button type="submit" className="ff-btn ff-btn-primary">
                <IconPlus size={16} />
                <span>Add to Review Deck</span>
              </button>
            </div>
          </form>

          <Modal open={clearModalOpen} title="Clear Your Review Deck?" onClose={() => setClearModalOpen(false)}>
            <p>
              This removes all {allCards.length} flashcards from your personal Review Deck so you can start completely fresh.
            </p>
            <div className="ff-row" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="ff-btn" onClick={() => setClearModalOpen(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="ff-btn ff-btn-danger"
                disabled={clearBusy}
                onClick={() => void handleClearDeck()}
                data-testid="confirm-clear-vault"
              >
                {clearBusy ? 'Clearing…' : 'Yes, Empty Deck'}
              </button>
            </div>
          </Modal>
        </>
      )}
    </section>
  );
}
