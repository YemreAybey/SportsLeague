# Sporty — Sports Leagues SPA

A single-page application that lists sports leagues from [TheSportsDB](https://www.thesportsdb.com/) API, with search, sport filter, and a modal that shows a season badge for each league.

---

## Technologies Used

| Area                      | Technology                |
| ------------------------- | ------------------------- |
| **Framework**             | React 19                  |
| **Language**              | TypeScript                |
| **Build tool**            | Vite 7                    |
| **Styling**               | Tailwind CSS 4            |
| **Data fetching & cache** | TanStack React Query (v5) |
| **HTTP client**           | Axios                     |
| **Routing / URL state**   | React Router DOM v7       |
| **Icons**                 | react-icons (Feather)     |

---

## Prerequisites

- **Node.js** 22 (recommended; use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm) to switch versions)

---

## How to Install

1. **Clone or open the project** and go to the project root (the folder that contains `package.json`):

   ```bash
   cd SportsLeague
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the app** — from the project root, use the commands below.

---

## How to Run

From the **project root** (where `package.json` is):

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start dev server (e.g. http://localhost:5173) |
| `npm run build`   | Type-check and build for production           |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Run ESLint                                    |

---

## Project Structure (high level)

```
src/
├── api/           # API calls (leagueApi.ts — leagues, season badge)
├── assets/        # Static assets (e.g. react.svg)
├── components/    # UI (AppHeader, LeaguesContent, LeagueModal, LeagueCard,
│                  #     SearchBar, SportFilter, EmptyState, ErrorMessage, LoadingSpinner)
├── data/          # Static data (sports.ts — sports list)
├── hooks/         # useLeagues, useFilterParams, useSeasonBadge, useDebounce
├── types/         # TypeScript types (league.ts)
├── App.tsx        # Root layout + wiring
├── main.tsx       # Entry (React, Router, React Query)
└── index.css      # Global + Tailwind
```

---

## API Used

- **All Leagues:** `https://www.thesportsdb.com/api/v1/json/3/all_leagues.php`
- **Season badge:** `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=<leagueId>`
- Docs: [TheSportsDB Free Sports API](https://www.thesportsdb.com/free_sports_api)
