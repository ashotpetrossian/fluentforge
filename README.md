# FluentForge — Local Cambridge-Style English Coursebook (CEFR A2 → B1)

FluentForge is a privacy-first, self-hosted localhost (`127.0.0.1`) American English coursebook web application designed for adult learners progressing from **Pre-Intermediate (A2) to Intermediate (B1)** across **10 structured weeks (70 daily lessons, 10 Weekly Checkpoint Quizzes, and a 50-question Final 10-Week B1 Graduation Exam)**.

Every learner profile, exact paused lesson step, personal Word Notebook, Daily Recap queue, quiz history, and encrypted Gemini API key stays **100% private on your own computer** in local SQLite (`node:sqlite`, zero external database or cloud accounts).

---

## Complete 10-Week A2 → B1 Curriculum

Each lesson follows a calm, textbook-inspired 5-section Cambridge flow (**Vocabulary → Listen & Read → Visual Grammar → Exercises A–F → Spoken AI Coach Interview**), taking ~38 minutes with **zero grammar or vocabulary overlap** across all 70 days (see [docs/grammar-syllabus.md](docs/grammar-syllabus.md) for the complete day-by-day map):

| Week | Days | Level Stage | Focus | Checkpoint |
| :---: | :---: | :---: | :--- | :--- |
| **1** | 1–7 | `A2 Core` | Present Simple, Past Simple, Future Plans, Comparatives, Present Perfect, Modals, Verb Patterns | Week 1 Quiz (24 items) |
| **2** | 8–14 | `A2+ Bridge` | Past Continuous, First Conditional, `for/since/yet`, Quantifiers, Defining Relative Clauses, `used to`, Deduction | Week 2 Quiz (24 items) |
| **3** | 15–21 | `B1 Core` | State vs. Action Verbs, Articles, Passive Voice, Second Conditional, Connectors, Polite Questions, Question Tags | Week 3 Quiz (24 items) |
| **4** | 22–28 | `B1 Fluency` | Past Perfect, Reported Speech, Present Perfect Continuous, Phrasal Verbs, `-ed/-ing`, Ability Across Time, Narrative Lab | Week 4 Quiz (24 items) |
| **5** | 29–35 | `B1 Precision` | Past Modals & Regrets, Third Conditional, Wishes, Non-Defining Relatives, Causative, Meaning-Changing Verbs, Future Continuous/Perfect | Week 5 Quiz (24 items) |
| **6** | 36–42 | `B1 Upper` | `despite/unless/in case`, `be/get used to`, `so/such`, Double Comparatives, `had better/would rather`, Extended Passive, Clefts | Week 6 Quiz (24 items) |
| **7** | 43–49 | `B1 Essentials` | Future Time Clauses, Indefinite Pronouns, `both/either/neither`, Time Prepositions, Adverbs, Zero Conditional, Reference Words | Week 7 Quiz (24 items) |
| **8** | 50–56 | `B1 Natural` | `make` vs. `do`, Adjective/Verb/Place/Movement Prepositions, Tricky Verb Objects, Whole-Group Determiners, Polite Requests | Week 8 Quiz (24 items) |
| **9** | 57–63 | `B1 Discourse` | Purpose/Result Linkers, Softened Opinions, Weighing Options, Numbers & Trends, Clarifying Problems, Social Phrasals, Discourse Markers | Week 9 Quiz (24 items) |
| **10** | 64–70 | `B1 Graduation` | Tense Mixing Lab, Travel/Work/Health/Culture Scenarios, Top-12 Fossil-Error Detox Clinic, B1 Graduation Capstone | Week 10 Quiz (24 items) |
| **FINAL** | 1–70 | `A2 → B1 Capstone` | **Final 10-Week B1 Graduation Exam** — 50 fresh questions (**5 per week across Weeks 1–10**) + 10-Week Diagnostic Breakdown | `/exam` (50 items) |

### Highlights
- **991 Pure American English Neural Recordings:** Every vocabulary word, story track, coach opening, weekly quiz story, and the final exam graduation story is pre-recorded with pure `en-US` neural voices, **5 playback speeds (`0.5×`, `0.85×`, `1×`, `1.2×`, `1.5×`)**, click-to-seek scrubber, paragraph highlighting, and toggleable transcript.
- **70 Bespoke Visual Grammar Diagrams:** Dedicated Clothbound Blue SVG charts, timelines, scales, and contrast cards tailored to every single day's grammar topic.
- **Goal-Driven Spoken AI Coach Interview (Section 5):** Focused 3–5 turn spoken or typed conversations personalized with each learner's saved interests, auto-send after voice stop, high-accuracy **Gemini speech transcription (`gemini-3.5-transcribe`)**, meaning-focused corrections (ignoring capitalization/punctuation nitpicks), and clear goal completion.
- **Daily Recap (`/recap`):** Automatically collects real mistakes from lessons, weekly quizzes, the Final 10-Week Exam, and AI Coach chats per learner, suggests a quick review once per next calendar day, and clears each item immediately when answered correctly.
- **Learner Profile & Analytics (`/profile`):** Live mastery ring, 5-Skill Competency Radar, grouped Lesson Skill Breakdown chart, clickable 10-Week CEFR A2 → B1 Learning Journey roadmap, Weekly Quiz & Final Exam scorecards, and a personal **Word Notebook**.

---

## Quick Start (Windows — 1-Click, No Git or `winget` Needed)

### 1. Prerequisite (One-Time Setup)
Install **[Node.js 22 LTS or newer](https://nodejs.org/)** (`node -v` >= `22.0.0`). SQLite (`node:sqlite`) and `scrypt` password hashing are built directly into Node 22 — zero native C++ compilation required.

### 2. Daily Study (Double-Click!)
Double-click **`Start-FluentForge.bat`** in your FluentForge folder.
- On first run, it automatically installs packages and builds the app.
- It starts the local server on **http://127.0.0.1:4321** and opens your browser automatically.
- Keep the black terminal window open while studying; close it (or press `Ctrl + C`) when you finish.

### 3. Updating to New Versions (Double-Click — No Git or `winget` Needed!)
1. Close any open FluentForge terminal window first.
2. Double-click **`Update-FluentForge.bat`** (or run `npm.cmd run update`).
3. It automatically backs up `apps/server/.data/`, downloads the latest release from GitHub, updates all lessons/quizzes/audio **without touching your saved profiles, progress, or Gemini API key**, installs packages, and rebuilds the app.

---

## Terminal Start (macOS / Linux / PowerShell)

```bash
npm install
npm run build
npm start
```

*(Windows PowerShell tip: if PowerShell execution policy blocks `npm.ps1`, use `npm.cmd` — e.g., `npm.cmd install`, `npm.cmd run build`, `npm.cmd start`, `npm.cmd run update`.)*

Open **http://127.0.0.1:4321** in your browser. Press **`Ctrl + C`** in the terminal to stop the server cleanly.

### Development Mode (Hot Reload)

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:5173** (Vite proxies `/api` and `/ws` same-origin to Fastify on `127.0.0.1:4321`).

---

## Free Google AI Studio API Key Setup

FluentForge prompts once per computer for a free Google AI Studio key (shared across learners on the same laptop) to power the AI Coach, neural TTS, and Gemini speech transcription:

1. Open [Google AI Studio (aistudio.google.com/apikey)](https://aistudio.google.com/apikey) and sign in with any Google account (no paid billing required).
2. Click **Create API key** and copy it (`AIza...` or `AQ....`).
3. Paste it during first-time setup or in **Settings** and click **Save Key** → **Test AI Coach Live**.

### Free-Tier Safety Guardrails
- **Strict 7-Model Allowlist (`assertFreeTierModel`):** Only `gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-3.5-transcribe`, `gemini-3.8-flash-lite-tts`, and `gemini-3.8-live` can ever be called.
- **Automatic 429 Cascade & Local Fallback:** Rate-limited requests cascade across free-tier text models and fall back cleanly to the built-in `LocalDeterministicCoach` so lessons never stall.
- **Encrypted at Rest:** API keys are AES-256-GCM encrypted inside `apps/server/.data/fluentforge.db`, masked in the UI, never stored in browser storage, and never included in backup exports.

---

## Verification & Test Suites

```bash
npm run build            # Typecheck + build curriculum, server, and web client
npm test                 # Unit & integration tests (Vitest)
npm run security:check   # Security tests + ESLint (--max-warnings=0) + client secret/storage scan
npm run test:e2e         # Core Playwright Chromium E2E suite
npm run test:qa          # Exhaustive Playwright QA suite
```

---

## Security & Local Privacy Architecture

- **Strict `127.0.0.1` Binding:** Fastify and Vite bind exclusively to loopback (`HOST=0.0.0.0` throws on startup).
- **Session & CSRF Protection:** `HttpOnly; SameSite=Strict; Path=/` session cookies (`ff_session`), Synchronizer `X-CSRF-Token` validation on every `POST`, `@fastify/rate-limit`, and strict `GET`/`POST` HTTP method allow-list (`405` on all other methods).
- **Hardened Headers & CSP:** Strict `@fastify/helmet` Content-Security-Policy (self-hosted fonts & assets, zero external CDNs), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Permissions-Policy: microphone=(self), camera=(), geolocation=()`, and `Cache-Control: no-store` on `/api/*`.
- **Upload & Backup Guards:** 4 MB audio cap with strict magic-byte checks (WebM/RIFF+WAVE/Ogg), 2 MB Zod-validated backup imports, and zero `localStorage`/`sessionStorage` or `innerHTML` usage.

---

## License

MIT — see [LICENSE](LICENSE).
