/**
 * Registry of all 8 canonical FluentForge playable arcade games.
 * Consumed by the Day Player and the Arcade Hub.
 */
import { FossilHunterGame } from './FossilHunterGame';
import { LogicLinkerTowersGame } from './LogicLinkerTowersGame';
import { MarketplaceBossGame } from './MarketplaceBossGame';
import { MinimalPairDuelGame } from './MinimalPairDuelGame';
import { PrepositionBridgeGame } from './PrepositionBridgeGame';
import { PromptRadarGame } from './PromptRadarGame';
import { SpellXrayGame } from './SpellXrayGame';
import { VerbMagnetGame } from './VerbMagnetGame';
import { GAME_META } from './meta';
import type { GameComponentMap } from './types';

export { GAME_META };

export const GAME_COMPONENTS: GameComponentMap = {
  fossil_hunter: FossilHunterGame,
  verb_magnet: VerbMagnetGame,
  spell_xray: SpellXrayGame,
  prompt_radar: PromptRadarGame,
  preposition_bridge: PrepositionBridgeGame,
  minimal_pair_duel: MinimalPairDuelGame,
  logic_linker_towers: LogicLinkerTowersGame,
  marketplace_boss: MarketplaceBossGame,
};
