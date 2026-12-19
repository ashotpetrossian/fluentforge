import { useState } from 'react';
import { GAME_IDS, type GameBlock, type GameId } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { useApp } from '../context/AppContext';
import { GAME_META } from '../games/registry';
import type { GameResult } from '../games/types';
import { GameHost } from '../components/GameHost';
import { sanitizeMistakes, shuffle } from '../lib/format';
import { sfx } from '../audio/procedural-sfx';
import { IconArrowRight, IconGamepad } from '../components/Icons';

async function loadArcadeBlock(gameId: GameId): Promise<GameBlock> {
  const title = GAME_META[gameId].title;
  switch (gameId) {
    case 'fossil_hunter':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 12) };
    case 'verb_magnet':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 12) };
    case 'spell_xray':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 10) };
    case 'prompt_radar':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 10) };
    case 'preposition_bridge':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 12) };
    case 'minimal_pair_duel':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 12) };
    case 'logic_linker_towers':
      return { gameId, title, items: shuffle((await api.gameItems(gameId, 90)).items).slice(0, 10) };
    case 'marketplace_boss':
      return { gameId, title, items: (await api.gameItems(gameId, 90)).items.slice(0, 8) };
  }
}

export function ArcadePage() {
  const { refreshVault, refreshProgress } = useApp();
  const [activeBlock, setActiveBlock] = useState<GameBlock | null>(null);
  const [loadingGame, setLoadingGame] = useState<GameId | null>(null);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const launchGame = async (gameId: GameId) => {
    setLoadingGame(gameId);
    setError(null);
    setLastResult(null);
    try {
      const block = await loadArcadeBlock(gameId);
      if (block.items.length === 0) {
        setError('No items available for this game yet.');
      } else {
        setActiveBlock(block);
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoadingGame(null);
    }
  };

  const handleComplete = async (result: GameResult) => {
    setLastResult(result);
    setActiveBlock(null);
    sfx.levelUp();
    try {
      await api.attempt({
        source: 'game',
        gameId: result.gameId,
        correct: result.correct,
        total: result.total,
        score: result.score,
        durationMs: result.durationMs,
        mistakes: sanitizeMistakes(result.mistakes),
      });
      await Promise.all([refreshVault(), refreshProgress()]);
    } catch {
      /* non-fatal */
    }
  };

  return (
    <div className="ff-stack-lg" data-testid="arcade-page">
      <div className="ff-page-header">
        <div>
          <span className="ff-kicker">Eight Playable Skill Games</span>
          <h1>FluentForge Arcade</h1>
          <p className="ff-muted" style={{ marginTop: 4 }}>
            Fast, tactile mini-games that sharpen grammar instincts, pronunciation, and natural phrasing.
          </p>
        </div>
        {activeBlock && (
          <button type="button" className="ff-btn" onClick={() => setActiveBlock(null)}>
            Back to Arcade Lobby
          </button>
        )}
      </div>

      {error && <div className="ff-banner ff-banner-error">{error}</div>}

      {lastResult && !activeBlock && (
        <div className="ff-banner ff-banner-success ff-row-between">
          <div>
            <strong>{GAME_META[lastResult.gameId].title} complete!</strong> Score {lastResult.score} ·{' '}
            {lastResult.correct}/{lastResult.total} correct · Max streak {lastResult.maxStreak}
            {lastResult.mistakes.length > 0 && ` · ${lastResult.mistakes.length} recap card(s) saved to your Review Deck`}
          </div>
          <button type="button" className="ff-btn ff-btn-sm" onClick={() => void launchGame(lastResult.gameId)}>
            Play Again
          </button>
        </div>
      )}

      {activeBlock ? (
        <GameHost
          block={activeBlock}
          mode="arcade"
          onComplete={(r) => void handleComplete(r)}
          onExit={() => setActiveBlock(null)}
        />
      ) : (
        <div className="ff-grid-2">
          {GAME_IDS.map((gameId, idx) => {
            const meta = GAME_META[gameId];
            return (
              <article
                key={gameId}
                className="ff-feature-card"
                style={{ borderTop: `4px solid ${meta.accent}` }}
              >
                <div className="ff-row-between">
                  <div className="ff-row" style={{ gap: 10 }}>
                    <span
                      className="ff-icon-medallion"
                      style={{ background: 'var(--ff-paper)', color: meta.accent, border: '1px solid var(--ff-border)' }}
                    >
                      <IconGamepad size={19} />
                    </span>
                    <div>
                      <span className="ff-mono ff-muted" style={{ fontSize: '0.72rem' }}>
                        GAME 0{idx + 1}
                      </span>
                      <h3 style={{ fontSize: '1.1rem' }}>{meta.title}</h3>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.93rem', color: 'var(--ff-ink)' }}>{meta.tagline}</p>
                <p className="ff-muted" style={{ fontSize: '0.82rem' }}>
                  <strong>Controls:</strong> {meta.controls}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  <button
                    type="button"
                    className="ff-btn ff-btn-primary ff-btn-sm"
                    disabled={loadingGame !== null}
                    onClick={() => void launchGame(gameId)}
                    data-testid={`arcade-play-${gameId}`}
                  >
                    <span>{loadingGame === gameId ? 'Loading round…' : `Play ${meta.title}`}</span>
                    <IconArrowRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
