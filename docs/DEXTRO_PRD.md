# DEXTRO — Product Requirements Document (PRD)

**Document Version:** 2.0  
**Platform Category:** Educational Gamification Platform for Indian K–12 Students (Classes 1–12)  
**Version Scope:** v1 Frontend-Only Interactive Prototype (Sample Data Mode)  
**Target Stack:** React 19 + Vite 8 (Client-Side Application)

---

## 1. Executive Summary & Vision

### 1.1 What is DEXTRO?
**DEXTRO** is an age-adaptive **educational gamification platform** built for Indian students in **Classes 1 to 12**. It combines curriculum-aligned lessons and quizzes with game-inspired progression (**XP**, **DEXTRO Coins**, **Badges**, **Streaks**, and **Rewards**), a context-aware **AI Tutor**, and dedicated **Parent** and **Admin** oversight dashboards.

### 1.2 Core Thesis: Three Age-Appropriate Learning Environments
Indian students span a massive developmental range from age 6 (Class 1) to age 18 (Class 12). DEXTRO automatically tailors its tone, cognitive density, visual style, and gamification intensity across three environments:

1. **Foundation (Classes 1–7)**: Joyful discovery, story-driven micro-lessons, warm encouragement, playful XP/badge feedback, and visual clarity.
2. **Explorer (Classes 8–10)**: Structured concept mastery, streak discipline, Socratic AI hints, and Class 10 board readiness.
3. **Achiever (Classes 11–12)**: Stream specialization (**Science PCM / PCB**, **Commerce**, **Humanities**), timed practice tests, deep analytical results, and calm, distraction-light scholarly focus.

### 1.3 Core Engagement Loop
`Select Grade & Stream` → `Study Interactive Lessons` → `Solve Quizzes & Review Results` → `Ask AI Tutor` → `Earn XP, Streaks, Badges & DEXTRO Coins` → `Redeem Simulated Rewards (with Parent Visibility)`

---

## 2. v1 Prototype Scope & Explicit Non-Goals

> [!IMPORTANT]
> **v1 Frontend-Only Prototype Boundary:** This initial release is strictly a **frontend-only prototype powered by structured sample data** and browser `localStorage` persistence (`dextro_prototype_v1`). It is designed to demonstrate complete user flows, design differentiation, and UX polish without backend infrastructure.

| Domain | Included in v1 Prototype | Explicitly Excluded (Do Not Implement in v1) |
| :--- | :--- | :--- |
| **Authentication** | Simulated **Login**, **Signup**, **Grade Selection**, and an instant **Demo Role Switcher** (Student / Parent / Admin) stored in local state. | Real authentication, OTP/SMS verification, password hashing, OAuth, JWT tokens, or session servers. |
| **Payments** | Transparent Indian Rupee (`₹`) **Pricing** page, billing toggle, and **Simulated Plan Preview Modal** updating demo tier badges locally. | Real payment gateways (Razorpay, UPI, Stripe, NetBanking), card processing, GST billing, or webhooks. |
| **Gift Cards & Rewards** | Age-curated **Rewards** catalog displaying digital unlocks and simulated gift-card/voucher items with local balance deduction and mock statuses. | Real **gift card distribution**, vendor coupon APIs, inventory management, or physical shipping fulfilment. |
| **Backend & Database** | Curated local JavaScript/JSON sample datasets (`Classes 1–12`), React Contexts, and `localStorage` persistence with a one-click **Reset Sample Data** button. | Backend APIs, REST/GraphQL servers, cloud databases, real-time analytics pipelines, or server-side RBAC. |
| **AI Tutor** | Interactive **AI Tutor** interface with subject/chapter binding, prompt chips, simulated typing indicator, and deterministic/template-based educational replies. | Live external AI API calls (Gemini, OpenAI, Anthropic), real-time RAG indexing, or voice streaming APIs. |

---

## 3. Target Personas & Role Switching

### 3.1 Student Personas
- **Foundation Student — Aarav Sharma (Class 5, CBSE)**: Needs bite-sized lessons, bright encouragement, visual checks, and fun avatar/badge goals.
- **Explorer Student — Diya Nair (Class 9, CBSE)**: Needs structured Mathematics & Science clarity, daily streak motivation, and detailed step-by-step quiz explanations.
- **Achiever Student — Kabir Verma (Class 12 Science — PCM)**: Needs timed mock tests, question palettes, formula callouts, accuracy breakdowns, and low-clutter focus.
- **Achiever Student — Ananya Iyer (Class 11 Commerce)**: Needs Accountancy, Business Studies, and Economics modules with worked numericals and case-study questions.

### 3.2 Parent & Admin Personas
- **Parent — Meera Sharma**: Monitors linked children (e.g., Aarav in Class 5 and Diya in Class 9), checks weekly study consistency, views AI Tutor topic summaries, and approves/declines simulated reward requests.
- **Admin — Rohan Deshmukh**: Reviews platform engagement metrics across environments, previews and edits sample curriculum/quizzes in local state, views the user directory, and manages the rewards catalog and simulated fulfilment queue.

---

## 4. Three-Environment Curriculum & Experience Matrix

| Feature Area | Foundation (Classes 1–7) | Explorer (Classes 8–10) | Achiever (Classes 11–12) |
| :--- | :--- | :--- | :--- |
| **Indian Grade Coverage** | Classes 1, 2, 3, 4, 5, 6, 7 | Classes 8, 9, 10 | Classes 11, 12 (Streams: **Science PCM**, **Science PCB**, **Commerce**, **Humanities**) |
| **Core Sample Subjects** | Maths, English, Hindi, EVS (1–5) / Science (6–7), Social Studies (3–7), Logic & GK | Mathematics, Science (Physics/Chem/Bio), Social Science, English, Coding & AI Foundations | Stream-specific: Physics, Chemistry, Maths, Biology, CS, Accountancy, Business Studies, Economics, History, Political Science, English Core |
| **Dashboard Focus** | Daily Quest card, Continue Adventure, large Subject cards, Streak & Coin hero strip | Today's Study Plan, Subject Mastery bars, Streak Shield status, Quick AI Doubt Ask | Focus Target & Exam Prep tracker, Stream Subject matrix, Speed & Accuracy KPIs, Timed Test launcher |
| **Quiz Format** | Friendly untimed checks, encouraging messages, immediate step hints | Topic & Chapter tests, optional timer, full solution breakdowns | Board + Competitive-style timed mocks, question status palette, Assertion–Reason & Numerical inputs |
| **Gamification Tone** | Playful ranks (*Curious Spark* → *Wonder Captain*), stickers & cheerful animations | Balanced achievement ranks (*Concept Seeker* → *Trailblazer*), study packs | Scholarly focus (*Focused Aspirant* → *Ranker Elite*), optional **Focus Mode** hiding non-essential badges during tests |
| **AI Tutor Style** | Warm, simple analogies, kid-friendly encouragement | Socratic step hints guiding independent thinking | Formal derivations, formulas, marking-scheme tips, common exam traps |

---

## 5. Complete Sitemap & All 20 Planned Pages

DEXTRO organizes its full product surface across **20 planned pages** spanning Public/Onboarding, Student Core Learning, Student Gamification & AI, Parent Oversight, and Admin Operations.

### 5.1 Navigation Map Summary

| # | Planned Page | Route | Access Role | Primary Purpose |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Landing Page** | `/` | Public | Product overview, live 3-environment switcher preview, gamification & AI highlights, CTAs |
| 2 | **About** | `/about` | Public | Mission for Indian Classes 1–12 learners, pedagogical philosophy, prototype transparency |
| 3 | **How It Works** | `/how-it-works` | Public | Visual walkthrough of onboarding, lessons, quizzes, XP/Coins/Badges/Streaks, Rewards & AI Tutor |
| 4 | **Pricing** | `/pricing` | Public | Indian Rupee (`₹`) plans, monthly/annual toggle, feature matrix, FAQs, simulated checkout modal |
| 5 | **Login** | `/login` | Public | Simulated sign-in form + 1-click Demo Persona launcher (no real auth) |
| 6 | **Signup** | `/signup` | Public | Simulated registration form (Student/Parent) routing into Grade Selection (local state only) |
| 7 | **Grade Selection** | `/grade-selection` | Public / Onboarding | Interactive Class 1–12 & Stream selector mapping straight into Foundation, Explorer, or Achiever |
| 8 | **Student Dashboard** | `/app/dashboard` | Student | Age-adapted daily mission, continue learning, streak/XP/coin summary & subject snapshot |
| 9 | **Subjects** | `/app/subjects` & `/app/subjects/:subjectId` | Student | Class/stream-filtered subject cards, chapter accordions, topic completion & mastery |
| 10 | **Lessons** | `/app/lessons/:lessonId` | Student | Interactive multi-step lesson player with visual blocks, worked examples & micro-check |
| 11 | **Quizzes** | `/app/quizzes` & `/app/quizzes/:quizId` | Student | Quiz catalog & interactive quiz runner (MCQ, Numerical, Assertion–Reason, optional/mock timer) |
| 12 | **Results** | `/app/results` & `/app/quizzes/:quizId/results` | Student | Post-quiz detailed score breakdown, solutions review, XP/Coin payout & historical attempts log |
| 13 | **XP** | `/app/xp` | Student | XP breakdown, level curve, environment rank badges & sample peer/class milestone progression |
| 14 | **DEXTRO Coins** | `/app/coins` | Student | Coin wallet balance, earning/spending guide, anti-farming rules & full transaction ledger |
| 15 | **Badges** | `/app/badges` | Student | Achievement badge gallery (unlocked vs. locked with progress bars across 4 categories) |
| 16 | **Streaks** | `/app/streaks` | Student | Daily study streak counter, activity calendar heatmap, milestones & Streak Shield mechanics |
| 17 | **Rewards** | `/app/rewards` | Student | Age-filtered Rewards Store (digital items + simulated gift card previews) & redemption tracker |
| 18 | **AI Tutor** | `/app/tutor` (+ contextual drawer) | Student | Context-aware simulated AI study assistant with age-tuned tone & prompt chips |
| 19 | **Parent Dashboard** | `/parent/dashboard` (+ `/parent/progress`, `/parent/controls`) | Parent | Linked child switcher, weekly study analytics, AI topic insights & reward approval controls |
| 20 | **Admin Dashboard** | `/admin/dashboard` (+ `/admin/curriculum`, `/admin/users`, `/admin/rewards`, `/admin/settings`) | Admin | Sample KPIs, local curriculum/quiz editor, user directory, simulated reward queue & guardrails |

---

## 6. Detailed Page & Feature Specifications

### 6.1 Public & Onboarding Pages

#### 1. Landing Page (`/`)
- **Top Bar**: DEXTRO brand mark, links (`About`, `How It Works`, `Pricing`), secondary `Login`, primary `Get Started` / `Try Demo`.
- **Hero Section**: Headline tailored to Classes 1–12 Indian students & parents, prototype notice badge (*v1 Interactive Prototype — Sample Data*), and an interactive **Environment Switcher Preview** toggling live card styling between **Foundation (1–7)**, **Explorer (8–10)**, and **Achiever (11–12)**.
- **Three Environments Showcase**: Side-by-side summary cards with direct *"Preview Class 5"*, *"Preview Class 9"*, and *"Preview Class 12"* jump buttons.
- **Gamification & AI Pillars**: Highlights XP, DEXTRO Coins, Streaks, Badges, Rewards, and age-adapted AI Tutor.
- **Parent Reassurance & Pricing CTA**: Summarizes healthy study tracking and links to `/pricing` and `/signup`.

#### 2. About (`/about`)
- Explains DEXTRO's purpose: making daily K–12 studying motivating without turning learning into mindless gaming.
- Details why age segmentation (Foundation, Explorer, Achiever) matters for Indian school learners.
- Includes a clear **v1 Prototype Transparency Section** stating that sample data is used and no real backend/AI/payment services are connected.

#### 3. How It Works (`/how-it-works`)
- Step-by-step visual journey:
  1. **Pick Your Class & Stream** (Grade Selection → auto-loads Foundation, Explorer, or Achiever).
  2. **Learn Through Interactive Lessons** (concept cards + micro-checks).
  3. **Test Yourself & Inspect Results** (instant solutions and weak-topic insights).
  4. **Grow XP, Streaks, Badges & DEXTRO Coins** (consistent effort rewards).
  5. **Ask DEXTRO AI Tutor Anytime** (hints tailored to your grade).
  6. **Redeem Parent-Approved Rewards** (simulated in v1).

#### 4. Pricing (`/pricing`)
- Displays transparent **Indian Rupee (`₹`)** pricing with a **Monthly / Annual (Save 25%)** toggle:
  - **Starter (`₹0`)**: 2 sample subjects per class, core lessons, starter quizzes, 10 simulated AI prompts/day, XP & Badges.
  - **DEXTRO Plus (`₹499/mo` or `₹4,490/yr`)**: Full Foundation & Explorer curriculum, unlimited quizzes, full AI Tutor mode, full Rewards Store catalog, Parent Dashboard.
  - **Achiever Pro (`₹799/mo` or `₹7,190/yr`)**: Full Class 11–12 Stream modules (PCM/PCB/Commerce/Humanities), timed Board/JEE/NEET/CUET mock tests, deep Results analytics, priority AI Tutor.
  - **Family Bundle (`₹1,099/mo` or `₹9,890/yr`)**: Up to 3 student profiles across Classes 1–12 + unified Parent Controls.
- **Simulated Checkout Modal**: Clicking any plan opens a simulated preview modal showing INR breakdown and a notice: *"Prototype Only — No real payment, UPI, or card processing occurs."* Confirming updates the active demo account's tier label locally.

#### 5. Login (`/login`)
- Clean simulated sign-in screen with Email/Phone input UI + password field (non-validating demo UI) **plus** quick **1-Click Demo Role Cards** (*Foundation Student*, *Explorer Student*, *Achiever Student*, *Parent*, *Admin*).
- Explicit inline banner: *"Prototype Demo Login — No real authentication backend is used."*

#### 6. Signup (`/signup`)
- Simulated onboarding form capturing Display Name, Role (*Student* or *Parent*), and optional Email/Phone preview.
- Submitting as a Student routes directly to `/grade-selection`; submitting as a Parent routes to `/parent/dashboard` (with sample linked children).

#### 7. Grade Selection (`/grade-selection`)
- Visual grid for **Classes 1 to 12** grouped clearly under:
  - **Foundation** (Classes 1–7)
  - **Explorer** (Classes 8–10)
  - **Achiever** (Classes 11–12)
- Selecting **Class 11 or 12** reveals a required **Stream Picker**: **Science (PCM)**, **Science (PCB)**, **Commerce**, or **Humanities**.
- Shows a live preview panel explaining how the UI, subjects, AI Tutor tone, and gamification adapt before launching `/app/dashboard`.

---

### 6.2 Student Core Learning Pages

#### 8. Student Dashboard (`/app/dashboard`)
- **Top Context Strip**: Student name, Class & Stream pill, Environment badge, active **Streak**, **XP & Level**, and **DEXTRO Coins** balance (each clickable to its dedicated page).
- **Daily Mission Card**: 3 daily tasks (*Finish 1 Lesson*, *Complete 1 Quiz*, *Ask AI Tutor 1 Question*) with completion progress and bonus XP/Coins.
- **Continue Learning**: Direct launch card for the most recent incomplete chapter/lesson.
- **Subject Grid**: Quick mastery cards for the student's active class/stream.
- **Recent Badges & Quick AI Ask**: Fast access to `/app/badges` and `/app/tutor`.

#### 9. Subjects (`/app/subjects` & `/app/subjects/:subjectId`)
- Lists all NCERT-aligned subjects for the student's current class/stream with completion %, chapter count, and next topic.
- Clicking a subject opens `/app/subjects/:subjectId`, showing expandable **Chapters**, **Lesson** status pills (*Completed / In Progress / Not Started*), and **Chapter Quizzes**.

#### 10. Lessons (`/app/lessons/:lessonId`)
- Structured 5-part interactive player:
  1. **Concept Hook & Objectives** (Indian everyday context)
  2. **Visual Concept Explainer** (clear definitions, highlighted formulas, structured diagrams)
  3. **Worked Examples** (collapsible step-by-step walkthroughs)
  4. **Quick Micro-Check** (inline 1–2 question check awarding `+15 XP` on first pass)
  5. **Key Summary & Actions** (*Mark Lesson Complete* → `+50 XP` & `+15 DEXTRO Coins`, *Launch Chapter Quiz*, *Ask AI Tutor*)
- Includes an embedded **AI Tutor Side Drawer** pre-bound to the current lesson.

#### 11. Quizzes (`/app/quizzes` & `/app/quizzes/:quizId`)
- **Quiz Hub (`/app/quizzes`)**: Filterable by Subject and Mode (*Concept Check*, *Chapter Test*, *Timed Mock Test*).
- **Quiz Runner (`/app/quizzes/:quizId`)**:
  - Supports **Single-Choice MCQ**, **Assertion–Reason** (Explorer/Achiever), and **Numerical Input**.
  - **Foundation**: Untimed, gentle visual indicators, optional hint toggle.
  - **Explorer**: Optional timer, progress bar, mark-for-review toggle.
  - **Achiever**: Countdown timer, **Question Palette** (`Answered` Teal, `Marked` Yellow, `Unvisited` Off-White), and optional **Focus Mode** hiding non-essential gamification pills during the exam.
- Submitting navigates cleanly to **Results** (`/app/quizzes/:quizId/results`).

#### 12. Results (`/app/results` & `/app/quizzes/:quizId/results`)
- **Post-Quiz Results View (`/app/quizzes/:quizId/results`)**:
  - Score %, Correct/Incorrect/Skipped breakdown, Time Taken, Accuracy rating, and animated XP & DEXTRO Coins earned card.
  - Question-by-question solution breakdown comparing selected answer vs. correct answer with step-by-step explanations and a 1-click **"Ask AI Tutor about this question"** trigger.
- **Historical Results Center (`/app/results`)**:
  - Chronological table/cards of all completed quizzes, score trends across subjects, and quick retake or review links.

---

### 6.3 Student Gamification & AI Tutor Pages

#### 13. XP (`/app/xp`)
- Displays Total XP, Current Level, XP progress to next level, and Environment Rank title (*e.g., Wonder Captain / Trailblazer / Ranker Elite*).
- Shows **XP Earning Breakdown** by source (Lessons, Micro-Checks, Quizzes, Daily Missions, Streaks) and a sample **Class Milestone Ladder** (simulated peer cohort milestones, opt-in friendly).

#### 14. DEXTRO Coins (`/app/coins`)
- Displays Spendable DEXTRO Coin Balance, Lifetime Coins Earned, and Total Spent.
- Explains fair **Earn & Anti-Farming Rules** (lessons grant coins once; quiz retries only award incremental improvement bonuses).
- **Transaction Ledger Table**: Date, activity description, category (`Lesson`, `Quiz`, `Streak`, `Badge`, `Reward Redemption`, `Parent Refund`), credit/debit delta, and resulting balance.

#### 15. Badges (`/app/badges`)
- Categorized achievement gallery:
  - **Consistency & Streaks** (*First Spark*, *3-Day Streak*, *7-Day Habit Hero*)
  - **Lesson Mastery** (*Chapter Finisher*, *Subject Explorer*)
  - **Quiz Excellence** (*100% Sharp Shooter*, *Timed Test Finisher*)
  - **AI Curiosity** (*Curious Mind*, *Concept Seeker*)
- Each badge shows Unlocked timestamp (with Yellow/Teal celebration frame) or Locked progress bar (`e.g., 2 / 3 lessons`).

#### 16. Streaks (`/app/streaks`)
- Hero Streak Counter (`Active Days`), Best Streak record, and **Monthly Activity Calendar Heatmap** (Teal intensity squares on Off-White).
- **Streak Milestones** (3-Day, 7-Day, 14-Day, 30-Day bonus XP & Coin milestones).
- **Streak Shield (Simulated)**: Explains and demos 1-time streak protection redeemable in Rewards Store.

#### 17. Rewards (`/app/rewards`)
- Age-filtered catalog tailored to the student's active environment:
  - **Foundation**: Avatar frames, sticker packs, playful dashboard themes, simulated *Activity Workbook / Junior Kit* vouchers.
  - **Explorer**: Profile banners, Streak Shield, formula cheat-sheets, simulated *Bookstore Gift Card* preview.
  - **Achiever**: Focus theme packs, Mock Test bundles, Ranker frames, simulated *Study Voucher / Gift Card* preview.
- **Redemption Flow & Prototype Disclaimer**: Clicking **Redeem** validates coin balance, opens a confirmation dialog clearly stating *"Prototype Simulation — No real gift card distribution or physical delivery occurs"*, deducts coins locally, logs to `/app/coins`, and creates a redemption record visible in **Rewards History**, **Parent Controls**, and **Admin Fulfilment Queue**.

#### 18. AI Tutor (`/app/tutor` + Contextual Drawer)
- Subject & Chapter context selector + active environment badge.
- Quick prompt chips (*"Explain simply"*, *"Give me a hint"*, *"Show worked steps"*, *"Quiz me on this"*).
- Deterministic topic-matched sample responder with simulated typing latency (`~700ms`) and explicit prototype disclaimer banner (*"Simulated AI Tutor using local sample responses — no live AI API connected"*).

---

### 6.4 Parent & Admin Dashboards

#### 19. Parent Dashboard (`/parent/dashboard`, `/parent/progress`, `/parent/controls`)
- **Child Switcher**: Toggle across linked sample children (*Aarav — Class 5 Foundation*, *Diya — Class 9 Explorer*).
- **Overview (`/parent/dashboard`)**: Weekly study minutes vs. target, active streak, lessons completed, average quiz accuracy, XP & Coin summary.
- **Progress & AI Insights (`/parent/progress`)**: Subject mastery bars (highlighting strengths and weak topics), quiz results history, and high-level AI Tutor topic summary.
- **Controls & Reward Approvals (`/parent/controls`)**: Approve or decline pending simulated reward/gift-card requests (declining refunds coins to the child's balance in local state), set daily study time targets (`15–120 mins`), and toggle "Hint-First AI Tutor Mode".

#### 20. Admin Dashboard (`/admin/dashboard`, `/admin/curriculum`, `/admin/users`, `/admin/rewards`, `/admin/settings`)
- **Overview (`/admin/dashboard`)**: Sample metrics across Foundation, Explorer, and Achiever learners, lesson completion stats, coin economy summary, and simulated plan mix.
- **Curriculum Manager (`/admin/curriculum`)**: Filter Classes 1–12 & Streams; create, edit, or toggle publish state on sample Subjects, Lessons, and Quizzes in client state.
- **User Directory (`/admin/users`)**: Search/filter sample student and parent accounts by role, class, environment, and plan tier.
- **Rewards & Simulated Fulfilment (`/admin/rewards`)**: Edit catalog items/coin costs and advance simulated redemption statuses (`Requested` → `Parent Approved` → `Demo Fulfilled`).
- **Settings (`/admin/settings`)**: Preview INR pricing tiers and toggle prototype AI Tutor safety rules.

---

## 7. Responsive Design & Accessibility Functional Requirements

### 7.1 Responsive Requirements
- **Mobile (`360px–639px`)**: Single-column fluid layouts, sticky compact top bar, bottom navigation bar for core Student views (`Dashboard`, `Subjects`, `Quizzes`, `Tutor`, `Rewards`), scrollable table wrappers, and `44px × 44px` minimum touch targets (`48px` in Foundation).
- **Tablet (`640px–1023px`)**: 2-column cards, collapsible slide-out navigation drawer, readable lesson/quiz split layouts.
- **Desktop (`≥ 1024px`)**: Persistent sidebar navigation (`240px`), centered readable lesson columns (`max-width: 760px` prose), and multi-panel quiz runner with right-hand question palette for Achiever.

### 7.2 Accessibility Requirements (WCAG 2.1 AA)
- **Color Contrast**: Minimum `4.5:1` for normal text and `3:1` for large text/UI boundaries across Indigo, Teal, Yellow, and Off-White combinations.
- **Keyboard Accessibility**: Full `Tab` / `Shift+Tab` / `Enter` / `Space` / `Escape` support across menus, quiz options, drawers, and modals with high-visibility `:focus-visible` Indigo rings.
- **Screen-Reader Semantics**: Proper landmark structure (`<header>`, `<nav>`, `<main>`, `<aside>`), explicit `<label>` associations, `aria-live="polite"` announcements for quiz validation, coin/XP gains, and simulated AI replies.
- **Motion Sensitivity**: Respect `@media (prefers-reduced-motion: reduce)` across all streak/badge/coin celebration effects.

---

## 8. Sample Data & Persistence Model

- All v1 state persists locally in `localStorage` under `dextro_prototype_v1`.
- Entities: `activeSession`, `users`, `subjects`, `chapters`, `lessons`, `quizzes`, `quizResults`, `xpLedger`, `coinLedger`, `badges`, `streakHistory`, `rewardsCatalog`, `redemptions`, `tutorThreads`, `pricingPlans`, `parentControls`.
- Global **"Reset Sample Data"** button clears mutated local state and restores clean initial seed data for repeatable demos.
