# INFLXO — Creator Operating System (Mobile)

A mobile-first web app built from the user's Google Stitch design
("INFLXO: Creator Operating System", stitch.google.com project
6457178859677253955). It recreates the core Stitch flow as a working
interactive prototype: onboarding with Jev (the AI creator agent), a daily
briefing, trend discovery, a content studio, growth analytics, and brand-deal
money management — sample creator: Raj Sharma.

> Prototype note: all data is sample data from the design. There is no
> backend, real authentication, or live social-account connection yet —
> sign-in, persona generation, analytics and deals are simulated in-app so
> the full flow can be demoed end to end.

## Design system

- Warm pearl background `#FAF6F2`, white cards (16–24px radius)
- Primary violet `#7C43F5`, accent pink `#F34F7E`, secondary text `#6D6B77`
- Space Grotesk headings + Inter body, Lucide icons
- Dark theme (Profile → Appearance): bg `#111117`, surface `#1C1B25`
- Mobile shell: max-width 430px, centered, full height, 5-tab bottom nav

## Screens

- **Auth:** Welcome ("Create with direction."), Sign In, Create Account, Forgot Password
- **Onboarding:** Goals → Niches → Creator Style → Find Your Rhythm → Connect Accounts → Generating Persona → Persona Preview (editable)
- **Today:** Jev's first briefing, recommended idea (Outdoor Mic & 5G Drain Test, ₹25k brand potential), rhythm rows
- **Discover:** Trend radar with search, category chips, sparklines, save/bookmark + toasts, Daily Top 10, Idea Detail with accordions
- **Studio:** Workspace, resume banner, Drafts/Ready/Planned/Published tabs, New content bottom sheet, Script Editor (Hook/Main/CTA, Refine with Jev), weekly Calendar
- **Grow:** 1.42M views, SVG line chart, Jev insight, format comparison bars, top performing posts
- **Business:** Dark money card (₹1,42,500 / ₹65,000 awaiting / ₹28,000 overdue), deliverables, expandable Nothing/boAt/OnePlus deal cards, Add Deal with live GST 18% / TDS 10% net-payout calculation
- **Profile/Settings:** Persona, Light/Dark appearance toggle, notifications, INFLXO Pro ₹799/month

## Run locally

```bash
npm install
npm run dev      # local development
npm run build    # production build (TypeScript + Vite)
npm run preview  # preview the production build
```

## Deploy

Static Vite build — deploy the `dist/` output anywhere. `vercel.json`
includes an SPA rewrite so deep links resolve to `index.html` on Vercel.

## Tech

React 18 + TypeScript + Vite, lucide-react icons, in-app state routing
(no router dependency), inline SVG charts/sparklines.
