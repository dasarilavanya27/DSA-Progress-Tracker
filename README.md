# DSA Progress Tracker

A clean, minimal tracker to help you complete **NeetCode 150 in 45 days** while preparing for interviews.

- Tracks your problem progress, daily study consistency and focus time
- 45-day challenge view with required pace + projected finish
- Notes section for patterns, tips and revision
- Works fully offline — all data is stored in `localStorage`
- Dark mode by default, fully responsive

## Tech

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3 (custom design tokens)
- React Router 6
- `lucide-react` icons

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/      # Reusable UI (Layout, Sidebar, Header, StatCard, …)
  lib/             # Types, dates, storage helpers, NeetCode 150 data
  pages/           # One file per route
  store/           # AppStore context + derived selectors
  index.css        # Tailwind base + design tokens
  main.tsx         # Entry point
```

## Data storage

Every part of your progress is persisted to `localStorage` under the
`dsa.*` keys (see `src/lib/storage.ts`). Clearing site data resets the
app to the seeded NeetCode 150 set.
