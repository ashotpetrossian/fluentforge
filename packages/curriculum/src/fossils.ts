/**
 * Appendix A — the 15 pre-seeded FSRS Error Vault fossils (Flagship Track).
 * Used by the server to seed fsrs_cards and by the LocalDeterministicCoach to tag matches.
 */
import type { LensCategory } from './schemas';

export interface SeedFossil {
  id: string;
  wrong: string;
  right: string;
  note: string;
  category: LensCategory;
}

export const SEED_FOSSILS: readonly SeedFossil[] = [
  { id: 'F01', wrong: 'menager', right: 'manager', note: '/ˈmænɪdʒər/ — wide jaw /æ/, spelled with a', category: 'spelling' },
  { id: 'F02', wrong: 'marcetplace', right: 'marketplace', note: 'k before e: mar·ket·place', category: 'spelling' },
  { id: 'F03', wrong: 'becouse', right: 'because', note: '/bɪˈkɔːz/ — the sound /ɔː/ is spelled au', category: 'spelling' },
  { id: 'F04', wrong: 'whatch', right: 'watch', note: 'no h after w: w̶h̶atch → watch', category: 'spelling' },
  { id: 'F05', wrong: 'whant', right: 'want', note: 'no h after w: w̶h̶ant → want', category: 'spelling' },
  { id: 'F06', wrong: 'taime', right: 'time', note: 'silent -e makes the diphthong /aɪ/: time', category: 'spelling' },
  { id: 'F07', wrong: 'cheange', right: 'change', note: '/tʃeɪndʒ/ — a + silent e pattern, no extra e', category: 'spelling' },
  { id: 'F08', wrong: 'worc', right: 'work', note: 'the /k/ sound after r is spelled -rk', category: 'spelling' },
  { id: 'F09', wrong: 'Kanada', right: 'Canada', note: 'c before a/o/u: Canada, company', category: 'spelling' },
  { id: 'F10', wrong: 'i / a am', right: 'I / I am', note: 'The pronoun I is always a capital letter', category: 'capitalization' },
  { id: 'F11', wrong: 'like read books', right: 'like reading books', note: 'like / enjoy / love + verb-ing', category: 'verb_pattern' },
  { id: 'F12', wrong: 'choose live', right: 'choose to live', note: 'choose / decide / plan + to + verb', category: 'verb_pattern' },
  { id: 'F13', wrong: 'want change', right: 'want to change', note: 'want / need / would like + to + verb', category: 'verb_pattern' },
  { id: 'F14', wrong: 'watch a TV', right: 'watch TV', note: 'zero article for the medium: watch TV, go to work', category: 'article' },
  {
    id: 'F15',
    wrong: 'working at marketplace manager',
    right: 'working as a marketplace manager',
    note: 'as a + [role]: I work as a manager',
    category: 'preposition',
  },
] as const;
