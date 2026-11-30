# DEXTRO — Design System & Visual Identity Specification

**Document Version:** 2.0  
**Core Palette:** Indigo · Teal · Yellow · Off-White  
**Adaptive Environments:** Foundation (Classes 1–7) · Explorer (Classes 8–10) · Achiever (Classes 11–12)

---

## 1. Visual Identity & Design Philosophy

DEXTRO's visual system unifies all 20 planned pages across Indian Classes 1–12 under one unmistakable visual signature—**Indigo, Teal, Yellow, and Off-White**—while adapting surface geometry, typography, density, and motion for each age band.

### Design Pillars
1. **Warm Paper Comfort (`Off-White` Canvas)**: Primary screens sit on `#FAF9F6` rather than harsh pure `#FFFFFF`, minimizing eye fatigue during extended reading and quiz sessions.
2. **Functional Color Semantics**:
   - **Indigo** conveys academic trust, navigation structure, and primary actions.
   - **Teal** signals concept clarity, mastery progress, AI Tutor responses, and verified success.
   - **Yellow** highlights energy, XP, DEXTRO Coins, streaks, and unlocked badges—used deliberately so it delights without distracting.
3. **Age-Appropriate Progression**: A Class 4 student experiences tactile friendliness; a Class 9 student experiences modern structured clarity; a Class 12 student experiences calm, distraction-light scholarly precision.
4. **Accessible by Default**: All components enforce WCAG 2.1 AA contrast, keyboard navigation, and responsive ergonomics across phones, tablets, and desktops.

---

## 2. Color System & Contrast Rules

### 2.1 Core Brand Palette Tokens

| Family | Token | Hex | Primary Usage |
| :--- | :--- | :--- | :--- |
| **Indigo** | `--dx-indigo-50` | `#EEF2FF` | Selected nav item, formula callout fill, info notice surface |
| **Indigo** | `--dx-indigo-100` | `#E0E7FF` | Achiever environment pills, secondary tags, subtle borders |
| **Indigo** | `--dx-indigo-500` | `#6366F1` | Focus rings, secondary chart accents, active toggles |
| **Indigo** | `--dx-indigo-600` | `#4F46E5` | **Primary Brand** — primary buttons, links, active tabs, student AI bubbles |
| **Indigo** | `--dx-indigo-700` | `#4338CA` | Primary hover/pressed states, tactile button bottom edge |
| **Indigo** | `--dx-indigo-900` | `#312E81` | Achiever header accents, high-emphasis labels |
| **Indigo** | `--dx-indigo-950` | `#1E1B4B` | Primary display/heading text on Off-White and White |
| **Teal** | `--dx-teal-50` | `#F0FDFA` | AI Tutor message background, real-world tip callout fill |
| **Teal** | `--dx-teal-100` | `#CCFBF1` | Explorer environment badge fill, mastery track background |
| **Teal** | `--dx-teal-500` | `#14B8A6` | Progress fills, streak heatmap medium/high cells |
| **Teal** | `--dx-teal-600` | `#0D9488` | **Secondary Brand** — AI Tutor accent, completion rings, icons |
| **Teal** | `--dx-teal-700` | `#0F766E` | White-text Teal CTA buttons (`> 5.4:1` contrast) & readable Teal links |
| **Teal** | `--dx-teal-900` | `#134E4A` | Deep text on `#CCFBF1` / `#F0FDFA` badges |
| **Yellow** | `--dx-yellow-50` | `#FEFCE8` | Subtle reward highlight card, exam caution callout surface |
| **Yellow** | `--dx-yellow-100` | `#FEF9C3` | Foundation environment pill, DEXTRO Coin pill fill, streak badge |
| **Yellow** | `--dx-yellow-400` | `#FACC15` | **Accent Brand** — DEXTRO Coin fill, XP star icons, unlocked badge glow |
| **Amber** | `--dx-amber-500` | `#F59E0B` | Coin rim, streak flame core, marked-for-review indicator |
| **Amber** | `--dx-amber-700` | `#B45309` | High-contrast gold label ink on `#FEFCE8` / `#FEF9C3` |
| **Amber** | `--dx-amber-950` | `#422006` | **Mandatory Dark Ink** for text rendered on Yellow (`#FACC15`) fills |
| **Off-White** | `--dx-bg-canvas` | `#FAF9F6` | Global application page canvas |
| **Off-White** | `--dx-bg-muted` | `#F3F1EA` | Sidebar surface, table header fill, locked badge fill, formula code blocks |
| **Surface** | `--dx-bg-surface` | `#FFFFFF` | Elevated cards, modals, quiz panels, pricing cards |
| **Border** | `--dx-border-subtle` | `#E5E3DA` | Warm subtle card borders and dividers |
| **Border** | `--dx-border-strong` | `#CBD5E1` | Form input borders and outline button strokes |
| **Neutral** | `--dx-text-body` | `#334155` | Standard reading body copy (`~10.3:1` on `#FAF9F6`) |
| **Neutral** | `--dx-text-muted` | `#64748B` | Captions, timestamps, helper labels (`> 4.6:1` on `#FFFFFF`) |

### 2.2 Semantic Feedback Tokens

| Semantic State | Surface Fill | Border | Text / Icon Ink |
| :--- | :--- | :--- | :--- |
| **Success** (Lesson Done / Correct) | `#ECFDF5` | `#6EE7B7` | `#065F46` (icon `#059669`) |
| **Warning** (Pending Approval / Streak Risk) | `#FFFBEB` | `#FCD34D` | `#92400E` (icon `#D97706`) |
| **Error** (Wrong Answer / Validation) | `#FEF2F2` | `#FCA5A5` | `#991B1B` (icon `#DC2626`) |
| **Info** (Prototype Disclaimer / Tip) | `#EEF2FF` | `#A5B4FC` | `#3730A3` (icon `#4F46E5`) |

### 2.3 Strict Contrast Guardrails
- **Rule 1**: Never render `#FACC15` Yellow text on `#FAF9F6` Off-White or `#FFFFFF` White. Always use `#B45309` (on `#FEFCE8`) or `#422006` (on `#FACC15`).
- **Rule 2**: Solid white-text Teal buttons must use `#0F766E` (`--dx-teal-700`) or darker; `#14B8A6` is reserved for fills paired with dark ink or non-text progress indicators.
- **Rule 3**: Never rely on color alone for quiz states or status badges—always pair color with icons (`CheckCircle`, `XCircle`, `Bookmark`, `Flame`) and explicit text labels.

---

## 3. Age-Appropriate Visual Differences Across Environments

Switching `data-env="foundation" | "explorer" | "achiever"` on the student workspace (and in Landing / Grade Selection previews) transforms the interface across 8 visual axes:

| Visual Dimension | **Foundation** (Classes 1–7) | **Explorer** (Classes 8–10) | **Achiever** (Classes 11–12) |
| :--- | :--- | :--- | :--- |
| **Color Balance** | Off-White `55%`, Vibrant Indigo `20%`, Bright Teal `15%`, Warm Yellow `10%` | Off-White `62%`, Indigo `20%`, Teal `13%`, Yellow `5%` | Off-White `70%`, Deep Indigo `18%`, Muted Teal `10%`, Yellow `2%` |
| **Display Typography** | Rounded friendly (`Nunito` 800) | Clean geometric (`Plus Jakarta Sans` 700) | Sharp editorial (`Plus Jakarta Sans` 700 + `JetBrains Mono` data) |
| **Body Font & Line Height** | `17px–18px`, line-height `1.65` | `15.5px–16px`, line-height `1.6` | `14.5px–15px`, line-height `1.55` |
| **Card Corner Radius** | `22px` (`--dx-radius-card`) — soft, approachable | `14px` — modern, structured | `10px` — crisp, space-efficient |
| **Button Styling** | Chunky `14px` radius, `48px` min-height, `3px` tactile bottom press edge | `10px` radius, `44px` min-height, subtle lift hover | `8px` radius, `40px` desktop / `44px` mobile, crisp flat border |
| **Borders & Shadows** | `2px solid #E5E3DA` + warm Indigo lift shadow | `1px solid #E5E3DA` + soft Indigo shadow | `1px solid #DDDAD0` + minimal `1px` structural shadow |
| **Information Density** | **Low**: max 2-column grid, generous `24px` padding, large visual icons | **Balanced Bento**: 2–3 columns, `20px` padding, clear mastery rings | **High Analytical**: 3–4 columns, `16px` padding, compact tables & palettes |
| **Gamification Prominence** | Hero XP/Coin buddy bar, sticker visuals, playful celebration bursts | Integrated top-bar XP/Coins + chapter progress bars | Compact numeric XP/Coin strip + optional **Exam Focus Mode** toggle |
| **Motion & Timing** | `260ms` gentle spring (`cubic-bezier(0.34, 1.56, 0.64, 1)`) | `200ms` smooth `ease-out` | `140ms` crisp functional transitions (no bounce during timed tests) |

---

## 4. Typography & Numeric Standards

### 4.1 Font Stack
- `--dx-font-display`: `'Nunito', 'Plus Jakarta Sans', system-ui, sans-serif` (Foundation uses `Nunito`; Explorer & Achiever use `Plus Jakarta Sans`)
- `--dx-font-sans`: `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `--dx-font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace`

### 4.2 Responsive Type Scale

| Level | Desktop | Mobile (`< 640px`) | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `48px` | `32px` | `800` | `1.12` | Landing Page Hero |
| **H1** | `32px` | `24px` | `700` | `1.2` | Page Titles & Dashboard Greeting |
| **H2** | `24px` | `20px` | `700` | `1.28` | Section Headers, Lesson Titles |
| **H3** | `18px` | `16px` | `600` | `1.35` | Card Headings, Subject Titles |
| **Body LG** | `17px` | `16px` | `400–500` | `1.65` | Foundation UI & Lesson Reading Prose |
| **Body** | `15.5px` | `15px` | `400–500` | `1.6` | Explorer/Achiever UI, Forms, Descriptions |
| **Small / Meta** | `13.5px` | `13px` | `500` | `1.45` | Subtitles, Breadcrumbs, Table Metadata |
| **Badge / Pill** | `12px` | `12px` | `600` | `1.3` | Status Chips, XP/Coin Pills, Tags |

- **Tabular Numerals (`font-variant-numeric: tabular-nums`)**: Mandatory on XP counts, DEXTRO Coins, Streak counters, Quiz countdown timers, Results percentages, and `₹` INR prices.

---

## 5. Layout, Grid & Responsive Design Architecture

### 5.1 Spacing System (Base-4)
`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `48px`, `64px`.

### 5.2 Breakpoints & Viewport Behaviors

| Breakpoint | Range | Layout Behavior |
| :--- | :--- | :--- |
| **Mobile** | `360px – 639px` | Single-column stack (`16px` horizontal gutters); sticky compact top bar (`56px`); Student workspace uses a fixed **5-item Bottom Navigation Bar** (`Home`, `Subjects`, `Quizzes`, `AI Tutor`, `Rewards`) with `More` drawer for `XP`, `Coins`, `Badges`, `Streaks`, `Results`; horizontal scroll wrappers on wide tables. |
| **Tablet** | `640px – 1023px` | 2-column Bento grids (`20px` gutters); collapsible slide-over sidebar drawer (`260px`) triggered from header hamburger button. |
| **Desktop** | `1024px – 1279px` | Persistent left sidebar (`232px` for Student/Parent/Admin); public marketing container `max-width: 1120px`; 2–3 column grids. |
| **Wide Desktop** | `≥ 1280px` | Persistent left sidebar (`248px`); fluid workspace canvas (`max-width: 1320px`); Achiever Quiz Runner displays question panel + sticky `280px` Question Palette side-by-side. |

### 5.3 Long-Form Reading Width
- Lesson reader prose columns cap at `760px` (`~65–75ch`) centered inside the workspace to maintain optimal reading speed and prevent wide-screen line fatigue.

---

## 6. Component Specifications (Covering All 20 Planned Pages)

### 6.1 Public, Auth & Onboarding Components
- **Public Header & Footer**: Off-White translucent bar (`rgba(250, 249, 246, 0.92)` + subtle `#E5E3DA` border), single-row desktop links (`About`, `How It Works`, `Pricing`), mobile hamburger drawer, and footer prototype disclaimer.
- **Auth Cards (`/login`, `/signup`)**: Centered `#FFFFFF` card (`max-width: 440px`) on `#FAF9F6`, paired with a side-by-side or stacked **1-Click Demo Role Selector** card so evaluators can skip typing.
- **Grade Selection Matrix (`/grade-selection`)**: Interactive tiles grouped into **Foundation (1–7)**, **Explorer (8–10)**, and **Achiever (11–12)** plus animated Stream selector cards for Classes 11–12 and a live theme-preview card.
- **Pricing Cards (`/pricing`)**: 4-column desktop / 1-column mobile cards with INR `₹` tabular pricing, `"Most Popular"` Yellow pill on recommended tier, and Simulated Checkout Modal with `#EEF2FF` prototype disclaimer banner.

### 6.2 Student Shell & Navigation
- **Demo Role & Environment Bar**: Compact sticky indicator showing `[Role · Class X · Environment]` + Switch Role dropdown + `Reset Sample Data`.
- **Workspace Sidebar / Bottom Nav**:
  - Primary group: `Dashboard`, `Subjects`, `Quizzes`, `Results`, `AI Tutor`
  - Gamification group: `XP`, `DEXTRO Coins`, `Badges`, `Streaks`, `Rewards`

### 6.3 Learning, Quiz & Results Components
- **Subject Card**: `#FFFFFF` card, subject icon tile, chapter count, Teal progress bar, mastery %, and primary/outline action button.
- **Lesson Stepper & Callouts**:
  - *Formula / Definition Callout*: `#EEF2FF` fill, `4px solid #4F46E5` left border.
  - *Tip / Real-World Example*: `#F0FDFA` fill, `4px solid #0D9488` left border.
  - *Exam Caution / Remember*: `#FEFCE8` fill, `4px solid #F59E0B` left border.
- **Quiz Option Cards**: Minimum `52px` height, key badge (`A`–`D`), clear Indigo selected state, semantic Success/Error feedback with icon + text.
- **Results Breakdown Card**: Circular or segmented accuracy summary, XP + Coin gain pills, and expandable per-question solution rows.

### 6.4 Gamification & AI Tutor Components
- **XP Level Bar**: Gradient fill (`#4F46E5` → `#0D9488`), current level pill, rank title, XP delta text.
- **DEXTRO Coin Pill**: `#FEF9C3` background, `1.5px solid #FACC15` border, circular `D` gold coin emblem, `#422006` bold tabular numeral.
- **Streak Heatmap**: `7 × N` grid of Off-White (`#F3F1EA`) to deep Teal (`#0D9488`) squares with accessible tooltips (`"Nov 24: 25 mins, 1 Quiz"`).
- **Badge Card**: Circular Indigo/Teal/Yellow emblem for unlocked badges with date; dashed `#E5E3DA` border + progress bar for locked badges.
- **Reward / Simulated Gift Card Tile**: Clear `"Prototype Preview — No Real Distribution"` tag on voucher/gift-card items, coin price pill, and balance-aware Redeem button.
- **AI Tutor Chat Interface**: Student messages in `#4F46E5` Indigo (`#FFFFFF` text); Tutor messages in `#FFFFFF` with `1.5px solid #CCFBF1` border and Teal `DEXTRO AI` badge; scrollable prompt chips above input.

### 6.5 Parent & Admin Components
- **Parent Summary Cards & Approval Rows**: Clean Off-White/White cards, Teal mastery bars, Approve (`#0F766E`) / Decline (`#DC2626`) action buttons for simulated reward requests.
- **Admin Data Tables & Form Modals**: `#F3F1EA` sticky headers, status pills, search/filter bar, inline edit modals for local curriculum/reward updates.

---

## 7. CSS Custom Properties Implementation (`tokens.css`)

```css
:root {
  /* Brand Palette */
  --dx-indigo-50: #eef2ff;
  --dx-indigo-100: #e0e7ff;
  --dx-indigo-500: #6366f1;
  --dx-indigo-600: #4f46e5;
  --dx-indigo-700: #4338ca;
  --dx-indigo-900: #312e81;
  --dx-indigo-950: #1e1b4b;

  --dx-teal-50: #f0fdfa;
  --dx-teal-100: #ccfbf1;
  --dx-teal-500: #14b8a6;
  --dx-teal-600: #0d9488;
  --dx-teal-700: #0f766e;
  --dx-teal-900: #134e4a;

  --dx-yellow-50: #fefce8;
  --dx-yellow-100: #fef9c3;
  --dx-yellow-400: #facc15;
  --dx-amber-500: #f59e0b;
  --dx-amber-700: #b45309;
  --dx-amber-950: #422006;

  /* Off-White & Neutral Surfaces */
  --dx-bg-canvas: #faf9f6;
  --dx-bg-muted: #f3f1ea;
  --dx-bg-surface: #ffffff;
  --dx-border-subtle: #e5e3da;
  --dx-border-strong: #cbd5e1;

  --dx-text-primary: #1e1b4b;
  --dx-text-body: #334155;
  --dx-text-muted: #64748b;

  /* Typography */
  --dx-font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
  --dx-font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  --dx-font-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* Explorer Default Environment Tokens */
  --dx-radius-card: 14px;
  --dx-radius-btn: 10px;
  --dx-radius-pill: 9999px;
  --dx-card-padding: 20px;
  --dx-body-size: 15.5px;
  --dx-line-height: 1.6;
  --dx-shadow-card: 0 4px 16px -4px rgba(30, 27, 75, 0.06);
  --dx-transition-ms: 200ms;
}

[data-env='foundation'] {
  --dx-font-display: 'Nunito', 'Plus Jakarta Sans', system-ui, sans-serif;
  --dx-radius-card: 22px;
  --dx-radius-btn: 14px;
  --dx-card-padding: 24px;
  --dx-body-size: 17px;
  --dx-line-height: 1.65;
  --dx-shadow-card: 0 8px 24px -6px rgba(79, 70, 229, 0.1);
  --dx-transition-ms: 260ms;
}

[data-env='explorer'] {
  --dx-radius-card: 14px;
  --dx-radius-btn: 10px;
  --dx-card-padding: 20px;
  --dx-body-size: 15.5px;
  --dx-line-height: 1.6;
  --dx-transition-ms: 200ms;
}

[data-env='achiever'] {
  --dx-radius-card: 10px;
  --dx-radius-btn: 8px;
  --dx-card-padding: 16px;
  --dx-body-size: 14.5px;
  --dx-line-height: 1.55;
  --dx-shadow-card: 0 1px 3px rgba(30, 27, 75, 0.05);
  --dx-transition-ms: 140ms;
}
```

---

## 8. Accessibility Verification Checklist

1. **Focus Visibility**: Global `:focus-visible { outline: 3px solid rgba(79, 70, 229, 0.45); outline-offset: 2px; }` — never suppress focus outlines.
2. **Skip Navigation**: Include a hidden-until-focused `"Skip to main content"` anchor at the top of every layout shell.
3. **Landmark & Heading Hierarchy**: Exactly one `<h1>` per page; logical `<h2>` → `<h3>` nesting; labeled `<nav aria-label="...">` regions.
4. **Live Feedback**: Use `aria-live="polite"` regions for quiz answer feedback, XP/Coin toast notifications, and AI Tutor simulated message arrival.
5. **Modals & Drawers**: Trap keyboard focus while open, restore focus to trigger element on close, and support `Escape` dismissal.
6. **Reduced Motion**: Apply `@media (prefers-reduced-motion: reduce)` to disable spring bounces, transitions, and celebratory confetti.
7. **Touch Targets**: All clickable buttons, nav items, quiz options, and filter chips maintain at least `44px × 44px` interactive bounds on touch viewports.
