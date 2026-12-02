# DEXTRO 2.0 — Learn. Play. Grow. Earn.

DEXTRO is an interactive, multi-page educational gamification web application built for students in **Classes 1–12** across three age-band learning experiences:

- **Foundation (`Classes 1–7`)**: Playful, story-driven Cosmic Worlds, picture/match/order/fill interactions, mascot companions, and Web Speech read-aloud support.
- **Explorer (`Classes 8–10`)**: Structured chapter journeys, concept notes, multi-mode Practice Arena drills, daily/weekly/bonus quests, and same-band cohort leaderboards.
- **Achiever (`Classes 11–12`)**: Senior-secondary stream support (**Science PCM**, **Science PCB**, **Commerce**, and **Humanities**), dark-friendly study ergonomics, and detailed mastery analytics.

> [!NOTE]
> **Frontend Freeze & Collaboration Status:** This repository holds the frozen **frontend-only v1 prototype** prepared for team collaboration and backend integration. All workflows currently run client-side using curated local datasets and per-account `localStorage` persistence (`v3` schema).

---

## Technology Stack

| Layer | Package / Tool | Version (in `package.json`) | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Library** | `react`, `react-dom` | `^19.3.1` | Component UI & concurrent rendering |
| **Build Tool** | `vite`, `@vitejs/plugin-react` | `^8.4.0`, `^6.3.0` | Local dev server, HMR & production bundling |
| **Routing** | `react-router-dom` | `^7.18.7` | Client-side public & protected routes |
| **Styling** | `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` | Utility styling + CSS token themes (`tokens.css`, `global.css`) |
| **Animation** | `framer-motion` | `^14.14.0` | Band-tuned transitions & `MotionConfig` reduced-motion support |
| **Charts** | `recharts` | `^3.11.1` | Learner XP trends, study time & subject mastery charts |
| **Icons** | `lucide-react` | `^1.82.0` | Accessible UI & subject iconography |
| **Linting** | `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | `^10.15.0` | Flat ESLint rules for React 19 & Vite Fast Refresh |

---

## Prerequisites & Dependency Review

- **Node.js**: **`>=20.19.0`** (Node `20.19+`, `22.13+`, or `24+`, verified against `vite@8.4.0` and `eslint@10.15.0` engine constraints; verified locally on Node `v20.20.0`).
- **npm**: **`10.x+`** (verified locally on npm `10.8.2`) with committed [`package-lock.json`](./package-lock.json) (`lockfileVersion: 3`).
- **Dependency Health Check**: All dependencies in `package.json` install cleanly with zero extra build plugins required. [`vite.config.js`](./vite.config.js) intentionally sets `devtools: false` to avoid Windows `ENOTEMPTY`/`EPERM` file-lock issues during local development.
- **No Global Packages Required**: Vite and ESLint run directly via local project npm scripts.

---

## Getting Started (Clone & Run)

Follow these steps to clone and run DEXTRO locally on a new developer machine:

1. **Clone the repository and enter the project folder**

   ```bash
   git clone https://github.com/Sharan-code-sys/Dextro.git
   cd Dextro
   ```

2. **Install dependencies cleanly from the lockfile**

   ```bash
   npm ci
   ```

   *(Use `npm ci` for deterministic installs matching `package-lock.json`. Use `npm install` only when intentionally adding or updating packages.)*

3. **Optional: Create a local `.env` from the template**

   ```bash
   # macOS / Linux / Git Bash
   cp .env.example .env

   # Windows PowerShell
   Copy-Item .env.example .env
   ```

   *(No `.env` variables or API keys are required to run or build the frozen frontend prototype; `.env` is ignored by Git.)*

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite (default: `http://localhost:5173`).

5. **Lint, build, and preview production output**

   ```bash
   npm run lint      # Runs ESLint across all JS/JSX files
   npm run build     # Outputs optimized bundle into dist/
   npm run preview   # Serves dist/ locally (default: http://localhost:4173)
   ```

---

## Environment Variables

Environment variables are documented in [`.env.example`](./.env.example).

- **Current frontend usage**: Only Vite's built-in `import.meta.env.DEV` flag is read at runtime (inside [`src/components/common/ErrorBoundary.jsx`](./src/components/common/ErrorBoundary.jsx) to show stack details only in dev mode). No secrets or live API credentials exist in the codebase.
- **Planned backend integration variables** (defined in `.env.example`):
  - `VITE_APP_NAME` / `VITE_APP_ENV`: Public build identifier.
  - `VITE_API_BASE_URL` / `VITE_API_TIMEOUT_MS`: Future REST/JSON API endpoint and request timeout.
  - `VITE_ENABLE_MOCK_AUTH`, `VITE_ENABLE_SIMULATED_AI`, `VITE_ENABLE_PAYMENTS`: Feature toggles for phased migration off local sample state.

> [!CAUTION]
> Vite exposes every `VITE_*` environment variable to the browser bundle. **Never** add private API keys, database URLs, JWT secrets, or payment webhook secrets to `.env` with a `VITE_` prefix—store secrets strictly on the backend server.

---

## Project Folder Structure

```text
DEXTRO/
├── .env.example                       # Safe public environment variable template
├── .gitignore                         # Excludes node_modules, dist, logs, .env*, keys & IDE state
├── eslint.config.js                   # ESLint 10 flat configuration for React 19 + Hooks
├── index.html                         # Root HTML template, meta tags & Google Fonts links
├── package.json                       # Project dependencies & npm scripts (dev, build, lint, preview)
├── package-lock.json                  # Exact locked dependency tree (lockfileVersion 3)
├── vite.config.js                     # Vite 8 + React + Tailwind v4 plugin setup (devtools: false)
├── docs/                              # Architecture & product specification docs (v1 planning)
│   ├── DESIGN_SYSTEM.md
│   ├── DEVELOPMENT_ROADMAP.md
│   └── DEXTRO_PRD.md
├── public/                            # Static root assets served directly
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx                       # React 19 root mount with BrowserRouter
    ├── App.jsx                        # Route table, MotionConfig, global modals, drawer & toast portal
    ├── index.css                      # Base CSS & font setup
    ├── styles/
    │   ├── tokens.css                 # Band & theme CSS custom properties
    │   └── global.css                 # Global utilities, Light/Dark overrides, High Contrast & focus styles
    ├── context/
    │   ├── AuthContext.jsx / useAuth.js   # Demo account session, login/signup & account isolation
    │   └── GameContext.jsx / useGame.js   # XP, Coins, streaks, quests, store, parent controls & persistence
    ├── hooks/
    │   ├── useDialogA11y.js           # Accessible modal Escape key, initial focus & focus restoration
    │   ├── useGame.js / useStreak.js / useReducedMotion.js / useSound.js
    ├── layouts/
    │   ├── PublicLayout.jsx           # Marketing navbar/footer shell
    │   └── AppLayout.jsx              # Authenticated workspace shell, collapsible sidebar & mobile bottom nav
    ├── data/
    │   ├── worlds.js                  # 6 cosmic learning worlds & 54 Journey node definitions
    │   ├── curriculumWorlds1To3.js    # Full authored questions & concept notes for Worlds 1–3
    │   ├── curriculumWorlds4To6.js    # Full authored questions & concept notes for Worlds 4–6
    │   ├── subjectModules.js          # 15 multi-subject K–12 modules (Maths, Science, English, Social Science, CS, Streams)
    │   ├── lessons.js / questions.js  # Node/lesson lookup (`getLessonById`, `ALL_PLAYABLE_NODES`)
    │   ├── practiceBank.js            # Band-specific questions for all 5 Practice Arena modes
    │   ├── levels.js                  # XP level curve, reward table, DAILY_COIN_CAP (50), AI_DAILY_CREDITS (5)
    │   ├── quests.js                  # 7 daily, weekly & bonus quest definitions
    │   ├── rewards.js                 # 12 store items incl. consumable Streak Freeze Shields & themes
    │   ├── achievements.js            # 10 milestone badges across learning consistency & mastery
    │   ├── demoUsers.js / landingData.js / platformData.js / animals.js / quotes.js
    ├── pages/
    │   ├── LandingPage.jsx            # `/` — Hero, environment switcher & interactive demo quiz
    │   ├── PricingPage.jsx            # `/pricing` — INR tiers & plan comparison
    │   ├── LoginPage.jsx              # `/login` — Demo credential login & one-click demo personas
    │   ├── SignupPage.jsx             # `/signup` — Class 1–12 & Classes 11–12 stream registration
    │   ├── DashboardPage.jsx          # `/dashboard` — Continue journey hero, stats, streak & buddy art
    │   ├── JourneyPage.jsx            # `/journey` — 6-World Cosmic Map + K–12 Subject & Chapter Explorer
    │   ├── LessonPage.jsx             # `/lesson/:lessonId` — Interactive lesson player, Concept Briefing & Read Aloud
    │   ├── PracticePage.jsx           # `/practice` — 5-mode Practice Arena, 24h cycle cooldown & Warmup mode
    │   ├── QuestsPage.jsx             # `/quests` — Daily, weekly & bonus quest tracker and claiming
    │   ├── StorePage.jsx              # `/store` — Coin marketplace, consumable Freeze Shields & equipment
    │   ├── LeaderboardPage.jsx        # `/leaderboard` — Same-band peer leaderboard, honors & recommended activities
    │   ├── ProfilePage.jsx            # `/profile` — Achievement badge cabinet, analytics charts & equipped items
    │   ├── FriendsPage.jsx            # `/friends` — Study friends, high-fives & duel invites
    │   ├── NotificationsPage.jsx      # `/notifications` — Consolidated streak alerts & challenge invites
    │   ├── SettingsPage.jsx           # `/settings` — Profile, theme, accessibility switches & reset controls
    │   ├── AiTutorPage.jsx            # `/ai-tutor` — Simulated Ask Dex tutor with 5 daily credits
    │   ├── ParentDashboardPage.jsx    # `/parent` — PIN-gated parent controls, flagged AI review & progress metrics
    │   ├── NotFoundPage.jsx           # `*` — Recovery fallback view
    │   └── (Legacy unrouted v1 pages: AchievementsPage, CompanionPage, StatisticsPage, StudentDashboardPage)
    ├── components/
    │   ├── common/                    # Modals, ErrorBoundary, ProtectedRoute, RouteLoader, StreakTrackerCard, buttons
    │   ├── charts/ProgressCharts.jsx  # Recharts analytics visualizations (empty states & Light/Dark safe)
    │   ├── interactive/AskDexDrawer.jsx
    │   ├── journey/, lessons/, landing/, navigation/, rewards/, mascot/, foundation/
    └── utils/
        ├── storage.js                 # Per-user v3 localStorage serialization & safe legacy migration
        ├── scoring.js                 # Lesson star thresholds & duplicate-reward-safe calculations
        ├── xp.js / analytics.js / dates.js / soundEffects.js / lazyWithRetry.js
```

---

## Existing Frontend Features

- **Public Marketing & Demo Onboarding**: Landing experience (`/`), interactive sample quiz (`LiveGamificationDemo`), pricing comparison (`/pricing`), registration across Classes 1–12 with optional Classes 11–12 streams (`/signup`), and login (`/login`) featuring three seeded demo accounts (`StarFoxAarav`, `CometDiya`, `QuantumKabir`, demo password `demo1234`).
- **Complete K–12 Curriculum Coverage**: All **54 Cosmic Journey nodes** (`w1-n1`–`w6-n9` across 6 worlds) contain bespoke multi-format questions (MCQ, True/False, Picture, Match Pairs, Order Steps, Fill-in-Blank) and Concept Briefing notes with zero template fallbacks, complemented by **15 multi-subject K–12 modules** searchable via the Subject & Chapter Explorer on `/journey`.
- **Interactive Lesson Player (`/lesson/:lessonId`)**: Concept Briefing cards, inline SVG topic visuals, deterministic right-column matching with unpair toggles, Pause/Resume combo & mistake tracking, Replay reward protection, cross-band Web Speech Read Aloud, and graceful handling for invalid lesson URLs.
- **Practice Arena (`/practice`)**: 5 interactive drill modes (`Quick Quiz`, `Memory Match`, `Word Puzzle`, `Logic Puzzle`, `Optional Sprint`) backed by band-specific multi-subject question banks, first-try accuracy scoring, zero-correct guardrails, 24-hour cycle cooldown timers, and unrewarded Free Practice Warmup mode.
- **Gamification Economy & Store (`/quests`, `/store`, `/profile`, `/leaderboard`, `/friends`, `/notifications`)**:
  - Level progression (`LEVEL_CONFIG`), daily coin earning cap (`DAILY_COIN_CAP = 50`), streak XP boost multipliers (`+10%` to `+50%`), consumable Streak Freeze Shields, 7 quests, 10 unlockable achievements, and 12 store cosmetics/themes/collectibles.
  - Strictly silent navigation and general UI interaction; celebratory Web Audio chimes trigger only on explicit reward/unlock events when sound is enabled.
- **Parent Oversight & Simulated AI Tutor (`/parent`, `/ai-tutor`)**:
  - PIN-gated Parent Dashboard (default demo PIN `1234`, editable per account), safety/social toggles (Leaderboard, Friends, AI Tutor enable/disable, Store spend cap), flagged AI answer review (`Mark Reviewed`), and analytics across weekly activity and subject mastery.
  - Simulated Ask Dex AI tutor enforced to **5 daily credits** (`AI_DAILY_CREDITS = 5`) with 24-hour reset timers, rapid double-submit protection, and parent pause gating.
- **Accessibility & Theme Parity**: Light/Dark theme modes, High Contrast mode (`.dx-high-contrast`), Reduced Motion (`MotionConfig`), Larger Text, Dyslexia-friendly typography, accessible dialog focus/Escape handling, skip links, and labeled `switch` / `progressbar` ARIA semantics.

---

## Current Limitations (Frontend-Only Prototype)

These intentional prototype boundaries guide upcoming backend & API integration:

1. **Client-Side Persistence Only (`localStorage`)**: User progress, wallets, inventory, quest claims, notifications, and settings persist per account in browser `localStorage` (`dextro_demo_auth_v3`, `dextro_demo_accounts_v3`, `dextro_state_v3_<userId>`). Clearing browser data or switching devices resets local progress.
2. **Non-Production Authentication & Parent PIN**: `AuthContext.jsx` stores demo credentials client-side (`demo1234` for seeded accounts) and `ParentDashboardPage.jsx` validates PINs (`1234` default) locally. Production requires server-side password hashing, secure HTTP-only cookies/JWT tokens, verified parent consent workflows, and RBAC.
3. **Client-Side Economy & Validation**: XP payouts, DEX Coin balances, `DAILY_COIN_CAP`, shield consumption, quest eligibility, and store purchases are computed locally in `GameContext.jsx` and `scoring.js`. All economic state and anti-farming checks must be validated server-side with atomic database transactions.
4. **Simulated AI Tutor**: `/ai-tutor` and `AskDexDrawer` return deterministic local template responses (`platformData.js`) and track the `5`-credit daily cap via browser timestamps. Production requires a backend LLM proxy enforcing per-user quotas and content moderation.
5. **Mocked Social, Leaderboard & Store Fulfillment**: Cohort rankings, friends lists, and challenge invites use seeded local data (`demoUsers.js`), and `/pricing` / `/store` gift card teasers have no connected payment gateway (UPI/Razorpay/Stripe) or digital voucher fulfillment APIs.
6. **Legacy Unrouted Files Preserved**: Unused v1 prototype files (`src/pages/{AchievementsPage,CompanionPage,StatisticsPage,StudentDashboardPage}.jsx`, `src/components/dashboard/*`, `src/components/interactive/{LessonModal,QuizModal,RewardsModal}.jsx`, `src/App.css`, `src/assets/{hero.png,react.svg,vite.svg}`) remain unrouted in the tree pending cleanup or archival during backend repository restructuring.
