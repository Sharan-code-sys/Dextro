# DEXTRO — Learn. Play. Grow. Earn.

DEXTRO is an interactive, multi-page educational adventure platform for Indian students in Classes 1–12 across three grade-band experiences:

- **Foundation (Classes 1–7)**: Visual, encouraging lessons, picture/match/order activities, Web Speech read-aloud, and cosmic story worlds.
- **Explorer (Classes 8–10)**: Progression paths, assertion–reason & numerical drills, same-band cohort leaderboards, and Board bridge units.
- **Achiever (Classes 11–12)**: Formula focus, dark-theme ergonomics, timed practice options, and precision mastery analytics.

## Getting Started

```bash
npm install
npm run dev
```

Build and lint verification:

```bash
npm run lint
npm run build
```

## Prototype Scope & Server-Side Production Architecture Note

This v1 repository runs as an interactive frontend prototype persisted in `localStorage` (`dextro_state_v3`) with sample demo curriculum and demo accounts (`StarFoxAarav`, `CometDiya`, `QuantumKabir`, plus `/parent` gate PIN `1234`):

- **No live backend authentication, payments, or gift card fulfillment** are active in this prototype.
- **Simulated AI Tutor**: `/ai-tutor` and Ask Dex use curriculum-aligned response templates (10 daily demo credits) instead of live LLM API keys.
- **Planned Production Stack (`Node/Express + MongoDB`)**: In production, all XP awards, DEX Coin balances, daily coin caps (50/day), quest claim eligibility, store purchases, leaderboard updates, and AI tutor requests **must be validated server-side** using authenticated sessions and atomic database transactions before committing rewards.
