# Harita Onboard — New Employee Learning Platform

An onboarding platform for **Harita Nickel** (PT Trimegah Bangun Persada Tbk)
new hires: a guided pre-learning journey with checkpoint quizzes, tailored
feedback, role-based development plans, and an HR dashboard for tracking every
hire. Built as a pilot; content is grounded in Harita Nickel's public
communications (see `research/`).

> *Dari Obi, untuk Indonesia — Satu Harita, Satu Cerita.*

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

**First run** shows Workspace Setup:
- **Create the HR administrator** — then add every hire from the HR dashboard, or
- **Load the sample workspace** — three ready accounts (`dewi` = HR, `rizky`,
  `nadia`; password `obi2026`) plus a sample cohort for a guided walkthrough.

## What's inside

**For employees**
- Real accounts: HR creates each hire with a temporary password; the hire sets
  their own password at first sign-in.
- **3 sets × 3 modules** of learning content — branded SVG diagrams (HPAL flow,
  laterite profile, Obi map, hierarchy of controls…), tap-to-flip cards, inline
  practice checks, steppers and accordions; grounded in public Harita facts.
- **15-question checkpoint quiz per set** (pass 80%), score + coached feedback,
  and **tailored review material** built from the topics missed.
- After the journey: a **role-specific development plan** — training catalog,
  events, and a skill matrix with current vs required levels.

**For HR**
- **Add / remove hires** (auto username, generated temp password, copyable
  credentials).
- Cohort dashboard: KPIs, onboarding funnel, cohort health, searchable table,
  per-hire drawer with checkpoint scores, flagged weak topics and suggested
  actions. Sample cohort can be toggled off.
- Programs view with real enrollment counts.

## Notes

- **No backend**: accounts and progress live in the browser's localStorage.
  Passwords are stored as salted SHA-256 hashes — but treat this as a pilot,
  not a production auth system. A future step is swapping `src/lib/users.ts` +
  `src/lib/store.tsx` persistence for a real API.
- Stack: Vite · React 18 · TypeScript (strict) · Tailwind. Content is typed
  block data in `src/content/` (modules, quizzes, catalog, skill matrices).
- Brand: palette/type sampled from Harita Nickel's public sites and social
  templates; chart colors validated for color-vision safety.
