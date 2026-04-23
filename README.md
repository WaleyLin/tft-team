# 🎮 TFT Optimizer

A web app that helps Teamfight Tactics players decide which team composition to run based on the champions they currently have on their board or bench. Select your units and instantly see the best matching comps ranked by how well your current champions fit into them.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat&logo=tailwindcss&logoColor=white)

---

## What It Does

In TFT, you're constantly making decisions about which team comp to commit to based on what champions you've been able to pick up. This tool takes the guesswork out of it — select the champions you have, and it scores every comp in the database based on how much value your current units bring to each one.

Each champion in a comp has a **value weight** (e.g. Twisted Fate = 2.0, Briar = 0.5). The app calculates what percentage of a comp's total value you already have, sorts by that score, and surfaces the top 5 recommendations with difficulty ratings and tier labels.

---

## Features

- **Champion selector** — grid of all available champions, click to toggle selected/unselected
- **Live search** — filter champions by name or trait in real time
- **Smart comp scoring** — matches are ranked by weighted value, not just unit count
- **Tier labels** — comps are marked S / A / B tier with color coding
- **Difficulty ratings** — Easy / Medium / Hard so you know what you're committing to
- **Core unit highlights** — owned units glow in each comp card so you can see at a glance what you're missing
- **Value tooltips** — hover any unit in a comp to see its individual weight
- **Animated UI** — smooth transitions powered by Framer Motion
- **19 comps in the database** across S, A, and B tiers

---

## Tech Stack

| Technology | Usage |
|---|---|
| React 19 | UI and component state |
| TypeScript | Type-safe champion and comp data |
| Vite | Dev server and build tool |
| Tailwind CSS v4 | Styling and layout |
| shadcn/ui + Radix UI | Component primitives (cards, badges, scroll areas, etc.) |
| Framer Motion | Comp card animations |
| lucide-react | Icons |

---

## Project Structure

```
src/
├── components/
│   ├── team-builder.tsx     # Main app logic — champion selection + comp scoring
│   ├── champion-card.tsx    # Individual champion tile component
│   └── ui/                  # shadcn/ui component library
├── lib/
│   ├── tft-data.ts          # All champion and comp data (the "database")
│   └── utils.ts             # Utility helpers
├── pages/
│   └── home.tsx             # Page layout and header
└── main.tsx                 # App entry point
```

The core logic lives entirely in `tft-data.ts` (champion/comp definitions) and `team-builder.tsx` (the scoring algorithm).

---

## How the Scoring Works

Every comp has a list of champions, each assigned a `value` weight based on how important they are to the comp:

```ts
{ id: 'twistedfate', value: 2 },   // Core carry — high value
{ id: 'briar',       value: 0.5 }, // Flex pick — low value
```

When you select champions, the app:
1. Sums the value of your selected units that appear in each comp (`currentValue`)
2. Divides by the comp's total possible value to get a match `score`
3. Filters out comps with zero overlap
4. Sorts by `currentValue` descending, then by tier (S > A > B) as a tiebreaker
5. Returns the top 5

---

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:5000` in your browser.

---

## What I Learned

- Building a weighted scoring/recommendation algorithm in React with `useMemo`
- Managing multi-select state with a `Set` for O(1) lookups
- Structuring a TypeScript data layer with strict types for game data
- Using `framer-motion` for `AnimatePresence` list animations
- Composing UI with shadcn/ui and Radix UI primitives
- Filtering and searching across a dataset in real time without performance issues
