# FluentForge — Local Cambridge-Style English Coursebook (CEFR A2 → B1)

FluentForge is a privacy-first, self-hosted localhost (`127.0.0.1`) American English coursebook web application designed for adult learners progressing from **Pre-Intermediate (A2) to Intermediate (B1)**.

Every learner profile, exact paused lesson step, personal Word Notebook, Daily Recap queue, and encrypted Gemini API key stays **100% private on your own computer** in local SQLite (`node:sqlite`, zero external database or cloud accounts).

---

## Coursebook Curriculum (Week 1 · Days 1–7)

Each lesson follows a calm, textbook-inspired 5-section Cambridge flow (**Vocabulary → Listen & Read → Visual Grammar → Exercises A–F → Spoken AI Coach Interview**), taking ~38–39 minutes with **zero grammar or vocabulary overlap** across days (96 unique taught & glossed words, 98 pre-recorded American English neural audio clips):

| Day | Title & Topic | Grammar Focus | Time Frame / Function |
| :---: | :--- | :--- | :--- |
| **1** | *Early Bird or Night Owl?* (Daily routines & sleep) | **Present Simple & Frequency Adverbs** (`always…never`) | Habitual present |
| **2** | *A Trip That Changed Plans* (Travel mishaps) | **Past Simple** (regular `-ed`, irregular `V2`, `did / didn't`) | Completed past |
| **3** | *A Fresh Start Next Month* (Moving & goals) | **`be going to` vs. Present Continuous** | Upcoming future plans & arrangements |
| **4** | *City Buzz or Quiet Coast?* (Comparing places) | **Comparatives & Superlatives** (`-er / more…than`, `the -est / the most`) | Present-day comparisons |
| **5** | *Have You Ever Tried That?* (Trying new things) | **Present Perfect (`have / has + V3`, `ever / never`) vs. Past Simple** | Life-to-now experiences |
| **6** | *Good Advice or Strict Rules?* (Desk health & bike safety) | **Modals of Advice & Obligation** (`should` vs. `have to / don't have to / must`) | Advice, rules & choice |
| **7** | *Hobbies That Stick* (Creative hobbies & skills) | **Verb Patterns** (`verb + -ing` vs. `verb + to`-infinitive) | Preferences, plans & learning |

### Highlights
- **Studio-Quality American English Audio:** 98 pre-recorded neural MP3/WAV clips with **5 playback speeds (`0.5×`, `0.85×`, `1×`, `1.2×`, `1.5×`)**, click-to-seek scrubber, paragraph highlighting, and hidden/toggleable transcript.
- **Custom Visual Grammar Diagrams:** Frequency Scale (Day 1), Past Simple Timeline + Irregulars (Day 2), Future Plans Comparison (Day 3), Comparison Ladder (Day 4), Experience Bridge + V3 Grid (Day 5), Modal Strength Scale (Day 6), and Two-Column Verb Patterns Organizer (Day 7).
- **Goal-Driven Spoken AI Coach Interview (Section 5):** Focused 3–5 turn spoken or typed conversations personalized with each learner's saved interests, real-time grammar & vocabulary goal metrics, high-accuracy **Gemini speech transcription (`gemini-3.5-transcribe`)**, gentle meaning-focused corrections (ignoring capitalization/punctuation nitpicks), and clean closing wrap-up.
- **Daily Recap (`/recap`):** Automatically collects real exercise and interview mistakes per learner (ignoring case/punctuation-only slips), suggests a quick review once per next calendar day, and clears each item immediately when answered correctly.
- **Learner Profile & Analytics (`/profile`):** Live mastery ring, 5-Skill Competency Radar, grouped 7-Day Lesson Skill Breakdown chart, clickable CEFR A2 → B1 Learning Journey roadmap, and a clean **Personal Word Notebook** (starts empty for every new learner).
- **Multi-Learner Profiles & Autosave:** Supports multiple learners on one laptop with instant autosave, optional per-profile passphrase lock, and portable JSON Backup/Restore (excluding API keys and sessions).

---

## Quick Start

### Prerequisite (One-Time Setup)
Install **[Node.js 22 LTS or newer](https://nodejs.org/)** (`node -v` >= `22.0.0`). SQLite (`node:sqlite`) and `scrypt` password hashing are built directly into Node 22 — zero native C++ compilation required.

### Run in Production Mode (Recommended for Daily Study)

```bash
npm install
npm run build
npm start
```

*(Windows PowerShell tip: if PowerShell execution policy blocks `npm.ps1`, use `npm.cmd` — e.g., `npm.cmd install`, `npm.cmd run build`, `npm.cmd start`.)*

Open **http://127.0.0.1:4321** in your browser. Press **`Ctrl + C`** in the terminal to stop the server cleanly.

### Run in Development Mode (Hot Reload)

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
npm run test:qa          # Exhaustive Playwright QA suite across all 7 days & 98 audio clips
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
