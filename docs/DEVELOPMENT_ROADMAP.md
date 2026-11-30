# DEXTRO — Engineering Architecture & Development Roadmap

**Document Version:** 2.0  
**Repository Baseline:** Initialized Vite 8 + React 19 Starter (Unmodified)  
**Delivery Scope:** v1 Frontend-Only Interactive Prototype (Sample Data Mode)

---

## 1. Verified Project Baseline

Inspection of the initialized project root (`C:\Users\Sharan Nagilla\Downloads\Assigmnet\DEXTRO`) confirms the exact existing baseline:

- **`package.json`**:
  - `"name": "dextro"`, `"type": "module"`
  - Scripts: `"dev": "vite"`, `"build": "vite build"`, `"lint": "eslint ."`, `"preview": "vite preview"`
  - Dependencies: `"react": "^19.3.1"`, `"react-dom": "^19.3.1"`
  - DevDependencies: `"vite": "^8.4.0"`, `"@vitejs/plugin-react": "^6.3.0"`, `"@vitejs/devtools": "^0.8.3"`, `"eslint": "^10.15.0"`, `"eslint-plugin-react-hooks": "^7.1.1"`, `"eslint-plugin-react-refresh": "^0.5.8"`, `"globals": "^17.14.0"`
- **Root Config & Starter Files**:
  - `vite.config.js` (`@vitejs/plugin-react` + `devtools: { apply: 'serve' }`)
  - `eslint.config.js` (Flat ESLint config for `**/*.{js,jsx}`)
  - `index.html`, `README.md`, `public/favicon.svg`, `public/icons.svg`
  - `src/main.jsx`, `src/App.jsx`, `src/App.css`, `src/index.css`, `src/assets/` (`hero.png`, `react.svg`, `vite.svg`)

> **Zero-Modification Rule:** None of the existing React source files or configurations are altered during documentation. Refactoring starter files begins only in **Phase 1**.

---

## 2. Prototype Technical Decisions & Non-Integration Rules

### 2.1 Frontend Stack for Implementation (Phase 1+)
- **Routing (`react-router-dom`)**: Recommended for clean client-side navigation across all 20 planned pages (`/`, `/about`, `/how-it-works`, `/pricing`, `/login`, `/signup`, `/grade-selection`, `/app/*`, `/parent/*`, `/admin/*`).
- **Icons (`lucide-react`)**: Crisp, accessible SVG icon library allowing age-appropriate stroke adjustment across Foundation, Explorer, and Achiever.
- **Styling**: Modular CSS + CSS Custom Properties (`tokens.css` with `[data-env="foundation" | "explorer" | "achiever"]`), extending the existing Vite CSS setup directly with zero extra styling build dependencies.

### 2.2 Strict v1 Prototype Boundaries
In v1, the engineering implementation **must not** introduce:
- Real authentication backends, password validation APIs, or JWT/OAuth flows
- Payment SDKs (Razorpay, Stripe, UPI links)
- Real gift card distribution APIs or physical fulfilment services
- Backend servers, REST/GraphQL endpoints, or databases
- Live external AI APIs or secret API keys in client code

All dynamic interactions run locally in React Context hydrated from sample data modules and saved to `localStorage` under `dextro_prototype_v1`, with a one-click **Reset Sample Data** control.

---

## 3. Target `src/` Directory Architecture

```text
src/
├── main.jsx                         # React root, BrowserRouter & Context providers
├── App.jsx                          # All 20+ routes & environment wrapper [data-env]
├── styles/
│   ├── tokens.css                   # Indigo, Teal, Yellow, Off-White & [data-env] variables
│   ├── global.css                   # Typography, accessible focus rings, skip links, reduced motion
│   └── components.css               # Shared buttons, cards, badges, tables, modals, callouts
├── data/
│   ├── environments.js              # Foundation (1–7), Explorer (8–10), Achiever (11–12) config
│   ├── curriculum.js                # Class 1–12 & Stream subjects, chapters, interactive lessons
│   ├── quizzes.js                   # Topic quizzes, chapter tests, Achiever timed mocks & solutions
│   ├── gamification.js              # XP curve, rank titles, Badges catalog, Streak rules, Rewards store
│   ├── pricing.js                   # INR (₹) pricing plans, comparison matrix & FAQs
│   ├── tutorKnowledge.js            # Subject/chapter Q&A patterns & age-toned fallback templates
│   └── seedUsers.js                 # Sample Student, Parent & Admin profiles + initial state
├── context/
│   ├── SessionContext.jsx           # Active role, simulated login/signup, grade/stream, demo switcher
│   ├── LearningContext.jsx          # Subjects, lessons, quizzes, results history & local admin CRUD
│   ├── EconomyContext.jsx           # XP, levels, Streaks, Badges, DEXTRO Coins ledger & Rewards
│   └── TutorContext.jsx             # AI Tutor chat threads & simulated contextual responder
├── layouts/
│   ├── PublicLayout.jsx             # Public header, prototype notice & footer
│   ├── StudentLayout.jsx            # Environment-aware sidebar, mobile bottom nav & XP/Coin bar
│   ├── ParentLayout.jsx             # Child switcher header & parent navigation
│   └── AdminLayout.jsx              # Admin operations sidebar & header
├── components/
│   ├── common/                      # DemoRoleSwitcher, PrototypeBanner, Modal, Toast, DataTable
│   ├── gamification/              # XPPill, CoinWalletBadge, StreakHeatmap, BadgeCard, RewardCard
│   ├── learning/                  # SubjectCard, ChapterList, LessonPlayerSteps, QuizQuestion, QuestionPalette
│   └── tutor/                       # TutorDrawer, TutorBubble, PromptChips
├── pages/
│   ├── public/
│   │   ├── LandingPage.jsx          # /
│   │   ├── AboutPage.jsx            # /about
│   │   ├── HowItWorksPage.jsx       # /how-it-works
│   │   ├── PricingPage.jsx          # /pricing (INR ₹ + simulated checkout modal)
│   │   ├── LoginPage.jsx            # /login (simulated login + 1-click demo personas)
│   │   ├── SignupPage.jsx           # /signup (simulated signup -> grade selection)
│   │   └── GradeSelectionPage.jsx   # /grade-selection (Classes 1–12 & Streams)
│   ├── student/
│   │   ├── StudentDashboardPage.jsx # /app/dashboard
│   │   ├── SubjectsPage.jsx         # /app/subjects & /app/subjects/:subjectId
│   │   ├── LessonPlayerPage.jsx     # /app/lessons/:lessonId
│   │   ├── QuizzesPage.jsx          # /app/quizzes & /app/quizzes/:quizId
│   │   ├── ResultsPage.jsx          # /app/results & /app/quizzes/:quizId/results
│   │   ├── XpPage.jsx               # /app/xp
│   │   ├── CoinsPage.jsx            # /app/coins
│   │   ├── BadgesPage.jsx           # /app/badges
│   │   ├── StreaksPage.jsx          # /app/streaks
│   │   ├── RewardsPage.jsx          # /app/rewards
│   │   └── TutorPage.jsx            # /app/tutor
│   ├── parent/
│   │   ├── ParentDashboardPage.jsx  # /parent/dashboard (+ progress & approval controls)
│   └── admin/
│       └── AdminDashboardPage.jsx   # /admin/dashboard (+ curriculum, users, rewards & settings)
└── utils/
    ├── formatters.js                # Indian INR (₹) formatter, Class labels, dates
    ├── xpCalculator.js              # Level progression, coin payout & anti-farming checks
    └── storage.js                   # localStorage read/write/reset (dextro_prototype_v1)
```

---

## 4. Phased Development Roadmap (Phases 0–8)

### Phase 0: Documentation Approval & Baseline Verification *(Current Milestone)*
- **Deliverables**: `docs/DEXTRO_PRD.md`, `docs/DESIGN_SYSTEM.md`, `docs/DEVELOPMENT_ROADMAP.md`.
- **Implementation Entry Check**: Run `npm run lint` and `npm run build` on the existing baseline before modifying `src/`.

### Phase 1: Design Tokens, Environment Themes & App Shells
- **Scope**:
  - Install `react-router-dom` and `lucide-react`.
  - Add Google Fonts (`Nunito`, `Plus Jakarta Sans`, `JetBrains Mono`) and update `index.html` title/metadata.
  - Create `src/styles/tokens.css`, `global.css`, `components.css` implementing Indigo, Teal, Yellow, Off-White, WCAG focus rings, and `[data-env]` overrides.
  - Implement `PublicLayout`, `StudentLayout` (desktop sidebar + mobile bottom bar), `ParentLayout`, `AdminLayout`, `PrototypeBanner`, and global `DemoRoleSwitcher`.
- **Definition of Done**: Switching `data-env` updates typography, card radii, spacing, and color ratios cleanly across desktop and mobile viewports.

### Phase 2: Sample Data Engine & Client Persistence
- **Scope**:
  - Author Indian K–12 sample datasets for **Foundation (1–7)**, **Explorer (8–10)**, and **Achiever (11–12: PCM, PCB, Commerce, Humanities)**.
  - Author flagship interactive Lessons, Quizzes (MCQ, Assertion–Reason, Numerical), XP rules, Coin ledger entries, Badges, Streak history, Rewards (with simulated gift cards), INR Pricing tiers, and AI Tutor topic maps.
  - Implement `SessionContext`, `LearningContext`, `EconomyContext`, and `TutorContext` synced to `localStorage` (`dextro_prototype_v1`) with **Reset Sample Data**.
- **Definition of Done**: Refreshing the browser preserves completed lessons, quiz results, XP, coins, badges, streaks, and simulated redemptions; resetting restores initial seed data.

### Phase 3: Public & Onboarding Pages (Pages 1–7)
- **Scope**:
  - Build **Landing Page** (`/`) with interactive 3-environment hero preview.
  - Build **About** (`/about`) and **How It Works** (`/how-it-works`).
  - Build **Pricing** (`/pricing`) in `₹` INR with monthly/annual toggle and simulated upgrade modal.
  - Build **Login** (`/login`), **Signup** (`/signup`), and **Grade Selection** (`/grade-selection`) linking Classes 1–12 & Streams into the Student Workspace.
- **Definition of Done**: Full public navigation works on mobile/desktop; simulated Signup → Grade Selection smoothly launches Foundation, Explorer, or Achiever dashboards.

### Phase 4: Student Core Learning Loop (Pages 8–12)
- **Scope**:
  - Build **Student Dashboard** (`/app/dashboard`) with adaptive widgets per environment.
  - Build **Subjects** (`/app/subjects` & `:subjectId`) and **Lessons** (`/app/lessons/:lessonId`) with 5-step interactive player, micro-check, and completion XP/Coin awards.
  - Build **Quizzes** (`/app/quizzes` & `:quizId`) supporting untimed checks, timed Achiever mock mode, and Question Palette.
  - Build **Results** (`/app/results` & `/app/quizzes/:quizId/results`) with accuracy analytics, step-by-step solutions, and historical attempt tracking.
- **Definition of Done**: Completing lessons and quizzes accurately updates subject mastery, results history, XP, and DEXTRO Coins without duplicate coin farming.

### Phase 5: Gamification Suite (Pages 13–17)
- **Scope**:
  - Build **XP** (`/app/xp`) with level meter and rank ladder.
  - Build **DEXTRO Coins** (`/app/coins`) with wallet summary and filterable transaction ledger.
  - Build **Badges** (`/app/badges`) with unlocked/locked progress states and auto-unlock triggers.
  - Build **Streaks** (`/app/streaks`) with calendar heatmap, milestones, and Streak Shield preview.
  - Build **Rewards** (`/app/rewards`) with age-filtered digital items and simulated gift card previews, redemption modal, and mock status history.
- **Definition of Done**: Gamification state stays 100% synchronized across header pills, dedicated pages, and post-lesson/post-quiz payouts.

### Phase 6: AI Tutor Prototype (Page 18)
- **Scope**:
  - Build **AI Tutor** (`/app/tutor`) and contextual **Lesson/Quiz AI Tutor Drawer**.
  - Implement age-tuned responses (playful analogies for Foundation, Socratic hints for Explorer, rigorous derivations/exam tips for Achiever), prompt chips, simulated typing delay, and prototype disclaimer.
- **Definition of Done**: Launching AI Tutor from a lesson or mistake preloads context and returns helpful curriculum-aligned simulated replies.

### Phase 7: Parent & Admin Dashboards (Pages 19–20)
- **Scope**:
  - Build **Parent Dashboard** (`/parent/dashboard`, child progress, AI topic summary, study goal slider, and simulated reward/gift-card approval/decline controls).
  - Build **Admin Dashboard** (`/admin/dashboard`, KPI overview, local-state curriculum/lesson manager, sample user directory, simulated reward fulfilment queue, and pricing/AI guardrails panel).
- **Definition of Done**: Parent reward approval/decline updates child redemption records (and refunds coins on decline); Admin curriculum edits reflect dynamically in Student views.

### Phase 8: Responsive, Accessibility & Build QA
- **Scope**:
  - Remove unused starter Vite template boilerplate (`src/App.css`, `src/assets/hero.png`, etc.).
  - Test responsive layouts at `375px`, `768px`, `1024px`, and `1440px`.
  - Verify WCAG 2.1 AA contrast, full keyboard tabbing, `aria-live` feedback, `prefers-reduced-motion`, and minimum touch target sizes.
  - Run `npm run lint` (zero errors/warnings) and `npm run build` + `npm run preview`.

---

## 5. Verification Matrix

| Flow / Dimension | Verification Scenario |
| :--- | :--- |
| **Public & Onboarding** | Navigate Landing → About → How It Works → Pricing (test INR modal) → Signup → Grade Selection (test Class 4, Class 9, Class 12 PCM). |
| **Foundation (1–7)** | Verify rounded cards, warm Yellow highlights, complete a lesson & quiz, verify `+XP`/`+Coins`, redeem sticker/avatar reward. |
| **Explorer (8–10)** | Verify balanced Bento layout, pass quiz, verify Results solutions & AI Tutor Socratic hint, confirm anti-farming blocks repeat lesson coin payout. |
| **Achiever (11–12)** | Switch PCM vs Commerce stream, run timed mock quiz with Question Palette & Focus Mode, review Results analytics. |
| **Gamification Consistency** | Verify XP, Coins, Badges, and Streaks pages stay consistent after completing tasks and redeeming a simulated gift card. |
| **Parent & Admin Sync** | Decline a pending simulated reward as Parent → verify Coin refund in Student Wallet; edit/add a lesson as Admin → verify visibility in Student Subjects. |
| **Responsive & A11y** | Verify zero horizontal overflow at `375px`, mobile bottom nav clearance, keyboard-only navigation through Quiz & Modals, and `npm run lint && npm run build`. |

---

## 6. Post-v1 Production Evolution Path

When transitioning beyond the v1 frontend prototype:
1. **v2 — Backend & Real Authentication**: Replace `SessionContext` and `storage.js` with Node/Python API + PostgreSQL + Phone OTP / JWT auth and Parent–Child invite linking.
2. **v3 — Live Content CMS & Analytics**: Serve full NCERT/ICSE/State Board multimedia courses from a headless CMS + CDN with server-validated quiz grading and XP/Coin ledger integrity.
3. **v4 — Real Payments & Fulfilment**: Integrate Razorpay/Cashfree (UPI/Cards/GST invoicing) on `/pricing` and partner voucher/logistics APIs behind `/app/rewards` (enabling genuine gift card distribution).
4. **v5 — Production AI Tutor**: Connect server-side LLM orchestration grounded with curriculum RAG, image/doubt OCR, and strict child-safety moderation.
