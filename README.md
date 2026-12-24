# MovieWorld

A movie browsing app powered by the [TMDB API](https://www.themoviedb.org/documentation/api). Browse popular movies, TV series and action movies, search by title, and view details with cast, crew, keywords, budget and revenue.

**Live demo:** https://adimchin-movie-recommender-app.vercel.app/

## Features

- Hero spotlight with carousels for Popular Movies, TV Series and Action Movies
- Category pages and title search with loading skeletons and empty/error states
- Movie details page with cast, crew, keywords and financials
- Fully typed TMDB responses — no `any` in the codebase

## Tech stack

React 19, TypeScript, Vite, React Router, Tailwind CSS, Axios, keen-slider, lucide-react. Supabase auth is in the codebase but hidden while it is finished.

## Run locally

```bash
git clone https://github.com/Adimchin/movie-recommender-app.git
cd movie-recommender-app
npm install
cp .env.example .env.local
npm run dev
```

Environment variables (`.env.local`):

- `VITE_TMDB_TOKEN` — required, TMDB API read access token
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` — only needed for auth

`VITE_` variables are baked into the browser bundle at build time, so never put a real secret in one. Production build: `npm run build`.

## Deployment

Deployed on Vercel as a static Vite SPA (build command `npm run build`, output `dist`, `VITE_TMDB_TOKEN` set in the host's environment before deploying).

## Author

Built by [Adimchin](https://github.com/Adimchin).
