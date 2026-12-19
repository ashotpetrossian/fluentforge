# FluentForge Curriculum Authoring Guide

The machine contract is [`src/schemas.ts`](src/schemas.ts) (Zod) + [`src/validator.ts`](src/validator.ts).
This guide adds the human conventions. Read SPEC.md §1.2, §2 and §3.3 first.

## Files you own (by phase)

| Phase | Weeks | Days | Files |
|---|---|---|---|
| 1 — A2+ Core | 1–4 | 1–30 | `data/lenses/lenses-phase1.json`, `data/weeks/week-01.json` … `week-04.json` |
| 2 — B1 Expansion | 5–8 | 31–60 | `data/lenses/lenses-phase2.json`, `data/weeks/week-05.json` … `week-08.json` |
| 3 — B1+ Fluency | 9–12 | 61–90 | `data/lenses/lenses-phase3.json`, `data/weeks/week-09.json` … `week-12.json` |

Never edit another phase's files. Days may only reference lenses from **their own phase** (`p1-…`, `p2-…`, `p3-…`).

Validate your slice: `npm run curriculum:validate -- --phase 1` (exits 0 when your phase is clean).

## Week shape

- Standard week (7 days): dayOfWeek 1–5 `core`, 6 `arena`, 7 `boss`.
- Milestone week 4/8/12 (9 days): 1–5 `core`, 6 `arena`, 7 `boss`, 8 `consolidation`, 9 `milestone_exam`
  (Day 30 A2+ Mastery, Day 60 B1 Mid-Term, Day 90 B1+ Exit Showcase).
- `featuredGame` must match the SPEC §2.2 table and appear in ≥2 days (always on the arena day).
- Day 1 must contain both a `fossil_hunter` and a `verb_magnet` block.

## Required per day kind

| kind | reading | lab | games | extra |
|---|---|---|---|---|
| core | ✅ 180–450 words (aim 220–330) | ✅ ≥4 items | 1–2 blocks, 4–8 items each | – |
| arena | – | – | 2–3 blocks, ≥6 items each | `miniProject` |
| boss | – | – | 1–2 blocks (weeks 6/8/11: `marketplace_boss`) | `checkpoint` (8–12 questions) |
| consolidation | – | – | 2–3 blocks mixing the phase's games | – |
| milestone_exam | – | – | 1 block | `exam` (reading 180–450 words, ≥5 reading Qs, ≥10 grammar, ≥5 spelling, writing, speaking) |

Every day also needs `warmup` (3–6 items), `output` (writing + speaking with PREP + exactly 3 Idea Spark chips),
`review` (focus lens ids) and 1–8 `contrastiveLensIds`.

**Game item budget:** ≥200 items per phase (≥600 total). ~7 items/day on average is comfortable; arena days carry more.

## IDs

Lowercase kebab-case, globally unique. Prefix with week+day: `w01d1-fh-01` (fossil_hunter), `w01d1-vm-01`,
`w01d1-sx-01`, `w01d1-pr-01`, `w01d1-pb-01`, `w01d1-mp-01`, `w01d1-ll-01`, `w01d1-mb-01`; quiz `w01d1-rq-1`,
warm-up `w01d1-wu-1`, lab `w01d1-lab-1`, checkpoint `w01d7-cp-1`, exam `w04d9-ex-g1` / `-r1` / `-s1`.

## Content rules (enforced)

- 100 % English. **Zero** translations; zero Armenian/Cyrillic/Arabic/CJK characters. IPA symbols, accents (café) and ● · → Ø ✅ ❌ are fine.
- Never write the words TODO, TBD, placeholder, "coming soon" or "lorem ipsum" anywhere (not even inside a story).
- Lens `rule` ≤ 15 words, A2-clear. Lens `scene` must be one of `SCENE_KEYS`.
- Reading `collocations` must appear verbatim (case-insensitive) in the text; `pattern.examples` must be exact (case-sensitive) substrings.
- Pairwise Jaccard word-set similarity between ANY two readings (including exam readings) must stay < 0.40 —
  give every reading a distinct topic, setting, cast and genre; never reuse intros or boilerplate paragraphs.
- `fossil_hunter.fossil` must be an exact substring of `sentence`; `fix` ∈ `options` (use `"Ø"` for "delete").
- `preposition_bridge.sentence` has exactly one `___`; `answer` ∈ `options` (`"Ø"` = no word).
- `verb_magnet.sentence`, `spell_xray.context`, exam `spelling.context` contain `___`.
- `prompt_radar.signal` is a substring of `question` (case-insensitive).
- `marketplace_boss`: each scene has exactly one `best: true` choice; clarity/politeness are −2…2.
- IPA is General American, wrapped in slashes: `/ˈmænɪdʒər/`. Stress dots: one per syllable, `"● · ·"`.

## Pedagogy & voice

- Adult, mature, editorial tone. Themes: marketplace & e-commerce leadership (vendor onboarding, KPI reviews,
  escalations, stakeholder updates, interviews) and modern adult life (specialty cafés, travel & nature,
  book/documentary clubs, continuing education). No childish cartoons, no "Bob and his cat".
- A2-clear English in rules/explanations; readings may stretch to B1/B1+ in later phases.
- Every core day targets the week's grammar + pronunciation focus from SPEC §2.2 and recycles the Appendix A
  fossils (menager, marcetplace, becouse, w̶h̶atch, w̶h̶ant, taime, cheange, worc, Kanada, lowercase i,
  like read, choose live, want change, watch a TV, working at … manager) where natural.
- Diverse names and places (Yerevan, Lisbon, Toronto, Seoul, Nairobi, Valencia…); the learner may be anyone.
- Anti-Fossil contrasts read like: fossil `"I work at marketplace manager"` → repair `"I work as a marketplace manager"`.

## Compact example (one core day — abbreviated text)

```json
{
  "day": 1, "week": 1, "dayOfWeek": 1, "phase": 1, "kind": "core",
  "title": "Who I Am at Work",
  "summary": "Describe your role with be + as a, and start using Present Simple for routines.",
  "objectives": ["Say your job with 'I work as a…'", "Use capital I and capital city names"],
  "estimatedMinutes": 38,
  "contrastiveLensIds": ["p1-work-as-a-role", "p1-capital-i"],
  "warmup": { "title": "Fossil Warm-up", "items": [
    { "id": "w01d1-wu-1", "broken": "i am a menager in Erevan.", "fixed": "I am a manager in Yerevan.", "focus": "capital I · man·a·ger · Yerevan", "lensId": "p1-capital-i" }
  ]},
  "reading": { "title": "…", "genre": "magazine", "text": "… 180–450 words …",
    "collocations": ["work as a", "team meeting", "daily report"],
    "pattern": { "label": "Present Simple for routines", "examples": ["She checks", "they start"] },
    "questions": [ { "id": "w01d1-rq-1", "prompt": "…", "options": ["…","…","…"], "answerIndex": 0, "explanation": "…", "skill": "comprehension" } ] },
  "lab": { "kind": "pronunciation", "title": "/æ/ vs /e/", "explanation": "…", "tool": "mouth_mirror", "contrast": "ae_e",
    "words": [ { "word": "manager", "ipa": "/ˈmænɪdʒər/", "syllables": ["man","a","ger"], "stress": "● · ·" } ],
    "items": [ { "id": "w01d1-lab-1", "prompt": "Which word has the open /æ/ sound?", "options": ["men","man"], "answer": "man", "explanation": "…" } ] },
  "games": [
    { "gameId": "fossil_hunter", "title": "Profile Inspector", "items": [
      { "id": "w01d1-fh-01", "sentence": "I work at marketplace manager in a big company.", "fossil": "at marketplace manager", "fix": "as a marketplace manager", "options": ["as a marketplace manager","at the marketplace manager","as marketplace manager"], "explanation": "Use as a + role.", "lensId": "p1-work-as-a-role" } ] },
    { "gameId": "verb_magnet", "title": "Magnet Warm-up", "items": [
      { "id": "w01d1-vm-01", "verb": "enjoy", "magnet": "ing", "sentence": "I enjoy ___ (plan) new vendor launches.", "answer": "planning" } ] }
  ],
  "output": {
    "writing": { "prompt": "Write a 5-sentence professional bio.", "minSentences": 5, "checklist": ["Capital I", "as a + role"], "model": "…" },
    "speaking": { "prompt": "Describe your typical workday in 60 seconds.", "intent": "present_routine", "seconds": 60,
      "prep": { "point": "…", "reason": "…", "example": "…", "pointAgain": "…" }, "ideaSpark": ["Morning", "Office", "Evening"] }
  },
  "review": { "focusLensIds": ["p1-work-as-a-role"], "note": "…" }
}
```
