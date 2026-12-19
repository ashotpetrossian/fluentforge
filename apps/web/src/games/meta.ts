/** Metadata for all 8 FluentForge practice games (pure data, browser & Node safe). */
import type { GameId } from '@fluentforge/curriculum';
import type { GameMeta } from './types';

export const GAME_META: Record<GameId, GameMeta> = {
  fossil_hunter: {
    title: 'Spot the Mistake',
    tagline: 'Tap the word that needs fixing, then pick the natural English version.',
    accent: 'var(--ff-coral, #E15241)',
    controls: 'Step 1: Click the mistake in the sentence. Step 2: Click the right fix (or press 1–3).',
  },
  verb_magnet: {
    title: 'Verb Match (-ing or to)',
    tagline: 'Choose whether each verb takes -ing or to + verb, then complete a real sentence.',
    accent: 'var(--ff-emerald, #15803D)',
    controls: 'Step 1: Click "-ing" or "to + verb". Step 2: Pick the best word to finish the sentence.',
  },
  spell_xray: {
    title: 'Listen & Spell',
    tagline: 'Hear an everyday English word, see its tricky letters briefly, then type it cleanly.',
    accent: 'var(--ff-indigo, #3B4CCA)',
    controls: 'Listen to the word, type the spelling, and press Enter. Click Replay anytime.',
  },
  prompt_radar: {
    title: 'Build the Reply',
    tagline: 'Notice what the question asks (past, routine, or future), then build a smooth answer.',
    accent: 'var(--ff-cobalt, #1D4ED8)',
    controls: 'Pick the matching time/topic first, then tap the phrase chips in order.',
  },
  preposition_bridge: {
    title: 'Fill the Gap',
    tagline: 'Pick the exact small word (in, on, at, as a, or no word) that makes the sentence sound natural.',
    accent: 'var(--ff-amber, #D97706)',
    controls: 'Click the right word tile (or press keys 1–4) to complete the sentence.',
  },
  minimal_pair_duel: {
    title: 'Sound Duel',
    tagline: 'Listen closely and choose which of two similar-sounding words you heard.',
    accent: 'var(--ff-indigo, #3B4CCA)',
    controls: 'Click the word you heard (or press 1 / 2). Press Space to replay the sound.',
  },
  logic_linker_towers: {
    title: 'Connect the Ideas',
    tagline: 'Pick the natural connector (but, although, because, so) that joins two thoughts cleanly.',
    accent: 'var(--ff-emerald, #15803D)',
    controls: 'Read both halves of the sentence and click the best linking word (or press 1–4).',
  },
  marketplace_boss: {
    title: 'Real-Life Dialogues',
    tagline: 'Respond naturally in everyday conversations while keeping your tone clear and friendly.',
    accent: 'var(--ff-coral, #E15241)',
    controls: 'Read what the other person says and click the most natural reply (or press 1–3).',
  },
};
