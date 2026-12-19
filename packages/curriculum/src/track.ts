/**
 * Deterministic Track Customizer (Day-0 diagnostic → TrackPlan).
 * Pure function: same inputs always produce the exact same 12-week weighting plan.
 */
import { ISSUE_CATEGORIES, type CoachReport, type IssueCategory, type TrackPlan, type VocabEmphasis } from './api';

export interface TrackProfileInput {
  jobTitle: string;
  interests: string[];
}

/** Maps each diagnostic issue category to the 1-indexed weeks that remediate it (SPEC §2.2). */
const CATEGORY_WEEK_MAP: Readonly<Record<IssueCategory, readonly { week: number; boost: number }[]>> = {
  empty: [
    { week: 1, boost: 0.25 },
    { week: 3, boost: 0.3 },
    { week: 12, boost: 0.2 },
  ],
  spelling: [
    { week: 1, boost: 0.1 },
    { week: 2, boost: 0.1 },
    { week: 4, boost: 0.08 },
    { week: 7, boost: 0.12 },
  ],
  capitalization: [{ week: 1, boost: 0.15 }],
  capslock: [{ week: 1, boost: 0.2 }],
  article: [
    { week: 1, boost: 0.25 },
    { week: 3, boost: 0.15 },
  ],
  preposition: [
    { week: 1, boost: 0.2 },
    { week: 3, boost: 0.25 },
    { week: 9, boost: 0.15 },
  ],
  verb_pattern: [
    { week: 2, boost: 0.3 },
    { week: 10, boost: 0.2 },
  ],
  pronoun: [
    { week: 1, boost: 0.2 },
    { week: 8, boost: 0.15 },
  ],
  tense: [
    { week: 3, boost: 0.2 },
    { week: 4, boost: 0.25 },
    { week: 5, boost: 0.2 },
  ],
  timeframe: [
    { week: 4, boost: 0.4 },
    { week: 12, boost: 0.15 },
  ],
  idiom: [
    { week: 4, boost: 0.2 },
    { week: 10, boost: 0.15 },
  ],
  politeness: [{ week: 6, boost: 0.4 }],
  perspective: [
    { week: 8, boost: 0.25 },
    { week: 11, boost: 0.35 },
  ],
  modal: [{ week: 8, boost: 0.35 }],
  expansion: [
    { week: 10, boost: 0.2 },
    { week: 11, boost: 0.15 },
    { week: 12, boost: 0.25 },
  ],
};

const CAREER_KEYWORDS = new Set([
  'manager',
  'marketplace',
  'ecommerce',
  'e-commerce',
  'commerce',
  'business',
  'operations',
  'marketing',
  'sales',
  'product',
  'engineer',
  'developer',
  'analyst',
  'consultant',
  'director',
  'lead',
  'leader',
  'leadership',
  'executive',
  'founder',
  'finance',
  'accounting',
  'vendor',
  'kpi',
  'career',
  'interview',
  'corporate',
  'startup',
  'project',
  'strategy',
]);

const EVERYDAY_KEYWORDS = new Set([
  'travel',
  'books',
  'reading',
  'cafe',
  'cafes',
  'coffee',
  'cooking',
  'food',
  'nature',
  'hiking',
  'mountains',
  'music',
  'movies',
  'film',
  'films',
  'cinema',
  'art',
  'photography',
  'fitness',
  'yoga',
  'sports',
  'family',
  'friends',
  'gardening',
  'pets',
  'podcasts',
  'documentaries',
]);

function clampWeight(value: number): number {
  const clamped = Math.max(0.5, Math.min(2.0, value));
  return Math.round(clamped * 100) / 100;
}

function resolveVocabEmphasis(profile: TrackProfileInput): VocabEmphasis {
  const jobWords = profile.jobTitle
    .toLowerCase()
    .split(/[^a-z-]+/)
    .filter(Boolean);
  const interestWords = profile.interests
    .join(' ')
    .toLowerCase()
    .split(/[^a-z-]+/)
    .filter(Boolean);

  let careerScore = jobWords.length > 0 ? 1 : 0;
  let everydayScore = 0;

  for (const w of jobWords) {
    if (CAREER_KEYWORDS.has(w)) careerScore += 2;
  }
  for (const w of interestWords) {
    if (CAREER_KEYWORDS.has(w)) careerScore += 1;
    if (EVERYDAY_KEYWORDS.has(w)) everydayScore += 1;
  }

  if (careerScore >= everydayScore + 2) return 'career';
  if (everydayScore >= careerScore + 2) return 'everyday';
  return 'balanced';
}

export function computeTrackPlan(reports: CoachReport[], profile: TrackProfileInput): TrackPlan {
  const counts = new Map<IssueCategory, number>();
  const rawWeights = Array.from({ length: 12 }, () => 1.0);

  for (const report of reports) {
    for (const issue of report.issues) {
      counts.set(issue.category, (counts.get(issue.category) ?? 0) + 1);
      const targets = CATEGORY_WEEK_MAP[issue.category];
      for (const { week, boost } of targets) {
        rawWeights[week - 1] += boost;
      }
    }
  }

  // Slightly lighten weeks with zero issues when other weeks need heavy focus, while staying in [0.5, 2.0]
  const totalIssues = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
  const weekWeights = rawWeights.map((w) => {
    if (totalIssues >= 8 && w === 1.0) {
      return clampWeight(0.85);
    }
    return clampWeight(w);
  });

  const categoryIndex = new Map<IssueCategory, number>(ISSUE_CATEGORIES.map((c, idx) => [c, idx]));
  const focusOrder = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || (categoryIndex.get(a[0]) ?? 0) - (categoryIndex.get(b[0]) ?? 0))
    .map(([category]) => category);

  const priorityWeeks = weekWeights
    .map((weight, idx) => ({ week: idx + 1, weight }))
    .filter((entry) => entry.weight > 1.0)
    .sort((a, b) => b.weight - a.weight || a.week - b.week)
    .slice(0, 6)
    .map((entry) => entry.week);

  return {
    weekWeights,
    vocabEmphasis: resolveVocabEmphasis(profile),
    focusOrder,
    priorityWeeks,
  };
}
