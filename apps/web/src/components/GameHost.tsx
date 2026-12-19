import type { GameBlock } from '@fluentforge/curriculum';
import { GAME_COMPONENTS } from '../games/registry';
import type { GameResult } from '../games/types';

/**
 * Type-safe host that dispatches a discriminated GameBlock union to its exact GameComponent
 * without unsafe casts.
 */
export function GameHost({
  block,
  mode,
  timeLimitSec,
  onComplete,
  onExit,
}: {
  block: GameBlock;
  mode: 'lesson' | 'arcade';
  timeLimitSec?: number;
  onComplete: (result: GameResult) => void;
  onExit?: () => void;
}) {
  switch (block.gameId) {
    case 'fossil_hunter': {
      const C = GAME_COMPONENTS.fossil_hunter;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'verb_magnet': {
      const C = GAME_COMPONENTS.verb_magnet;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'spell_xray': {
      const C = GAME_COMPONENTS.spell_xray;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'prompt_radar': {
      const C = GAME_COMPONENTS.prompt_radar;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'preposition_bridge': {
      const C = GAME_COMPONENTS.preposition_bridge;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'minimal_pair_duel': {
      const C = GAME_COMPONENTS.minimal_pair_duel;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'logic_linker_towers': {
      const C = GAME_COMPONENTS.logic_linker_towers;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
    case 'marketplace_boss': {
      const C = GAME_COMPONENTS.marketplace_boss;
      return <C items={block.items} mode={mode} timeLimitSec={timeLimitSec} onComplete={onComplete} onExit={onExit} />;
    }
  }
}
