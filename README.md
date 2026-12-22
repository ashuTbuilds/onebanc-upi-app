# OneBanc UPI — Interactive Day-to-Night Mobile Banking Prototype

A fully interactive React + TypeScript + Tailwind CSS v4 prototype for **OneBanc** (`#DemandMore`), covering **126 connected routes across 16 complete user flows** — built with real client-side state, continuity across the day cycle, and crisp `@2x` screenshots.

## Approach & Retention Strategy

A banking home should answer a different question as the day moves:

- **9 AM — Plan (`home-9am`):** *"What can I spend today?"* — Safe daily spend cap (`₹1,240`), rent readiness protection (`₹18,000`), and an interactive morning checklist.
- **2 PM — Pulse (`home-2pm`):** *"Am I on pace?"* — Hourly spend trend, pending lunch split (`Chaayos ₹1,200`), and time-bound CyberHub cashback timer.
- **5 PM — Golden-Hour Wrap (`home-5pm`):** *"Where did it go, and what can I save?"* — Realistic December **Gurugram golden-hour sunset (5:30 PM)**, spend breakdown, and one-swipe round-up into the Goa Trip goal.
- **8 PM — Night Recap (`home-8pm`):** Dedicated deep-indigo night mode with full moon and twinkling stars (kept separate from the 5 PM sunset state).

The curved **Day Arc** makes time progression visible at a glance, **Scan & Pay** stays anchored for muscle memory, and **People & Explore** adapt contextually to each part of the day. Aligned with OneBanc's **`#DemandMore`** and **Piggy Bank** philosophy (*"why idle money never grew"*), spare change automatically sweeps into earning vaults (`6.5% p.a.`) and goals instead of sitting still.

### Assumptions
Designed for a salaried professional in **Gurugram** with an upcoming rent AutoPay, active savings goals, and daily UPI transactions. Each check-in offers one timely decision rather than just a static balance, turning morning planning → lunch pacing → evening saving into a useful daily habit.

## Key Highlights & Reviewer Fixes
- **100% live state continuity:** Changing the daily spend limit at 9 AM reflects immediately across 2 PM, 5 PM, and 8 PM. Dynamic balances update live across UPI payments, retries, Piggy Bank (`+₹100/₹250/₹500`), UPI Lite (`+₹200/₹500/₹1,000`), Gold/Silver Buy & Sell (`In ₹` / `In Grams`), Wealth Hub total, Rewards, Travel bookings, and Metro QR passes.
- **Accessibility & polish:** Consistent `44px` status bar across all screens and `>= 44px` interactive touch targets across the app UI.
- **Clean presentation:** Outside-the-app `Demo` drawer and desktop `Compare Figma` toggle sit strictly outside the phone frame.
- **Zero dead routes:** All 126 `RouteId`s are mapped and reachable through interactive UI flows.

## Screenshots (`app-screenshots/`)
All **126** live app screens (`844×1784` `@2x` PNGs, organized into 16 flow folders) are indexed in [app-screenshots/manifest.json](app-screenshots/manifest.json):
- `02-home-daily-check-ins/009-home-9am.png` — 9 AM Morning Plan
- `02-home-daily-check-ins/010-home-2pm.png` — 2 PM Midday Pulse
- `02-home-daily-check-ins/011-home-5pm.png` — 5 PM Gurugram Golden-Hour Sunset
- `02-home-daily-check-ins/012-home-8pm.png` — 8 PM Night Recap

## Run Locally

```bash
npm install
npm run dev
```

Build check:

```bash
npm run build
```

## Tech Stack
React 19 · TypeScript 5.9 · Vite 7 · Tailwind CSS v4 · Framer Motion 12 · Lucide React
