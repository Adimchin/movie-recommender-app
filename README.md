# MovieWorld — Movie Recommender App

A React movie browsing app powered by the [TMDB API](https://www.themoviedb.org/documentation/api). Browse popular movies, top-rated TV series and action movies, search by title, and open a details page with cast, crew, keywords, budget and revenue.

**Live demo:** https://adimchin-movie-recommender-app.vercel.app/

![MovieWorld screenshot](public/Screenshot%202026-02-14%20094721.jpg)

## Features

- Home page with a hero spotlight and carousels for Popular Movies, TV Series and Action Movies
- Category pages ("See More") with a category switcher
- Search with results grid, loading skeletons, and empty/error states
- Movie details: overview, tagline, cast, crew, keywords, budget/revenue, and more movies
- Loading skeletons that mirror the final layout, so pages don't jump while data loads
- Fully typed TMDB responses — no `any` in the codebase
- Supabase auth (sign-up) is built but currently hidden while it is finished; see `src/pages/SignUpLoginPage`

## Tech stack

- React 19 + TypeScript + Vite
- React Router 7
- Tailwind CSS 4
- Axios for TMDB requests, keen-slider for carousels, lucide-react for icons
- Supabase Auth (hidden for now)

## Getting started

```bash
git clone https://github.com/Adimchin/movie-recommender-app.git
cd movie-recommender-app
npm install
cp .env.example .env.local   # then fill in your TMDB token
npm run dev
```

Open http://localhost:5173.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_TMDB_TOKEN` | Yes | TMDB API read access token (themoviedb.org → Settings → API) |
| `VITE_SUPABASE_URL` | Only for auth | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Only for auth | Supabase publishable/anon key |

Never commit `.env.local`. Note that `VITE_` variables are embedded in the browser bundle, so the TMDB token is visible to visitors — that is expected for a frontend-only TMDB app, but do not put real secrets in `VITE_` variables.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  api/          Axios instance for TMDB
  service/      TMDB fetch functions + response types (types live here, no types folder)
  components/   Header, Footer, MoviesCarousel, loading Skeletons
  context/      Supabase AuthContext (hidden for now)
  pages/        HomePage, MovieDetailsPage, SearchPage, SeeMorePage, SignUpLoginPage
  utils/        Currency/language helpers
```

## Deployment

Deployed on **Vercel**: https://adimchin-movie-recommender-app.vercel.app/

This is a static Vite SPA. To deploy your own copy:

1. Import the repo into Vercel (framework preset: Vite)
2. Build command: `npm run build`, output directory: `dist`
3. Set `VITE_TMDB_TOKEN` in the host's environment settings **before** the first deploy — Vite bakes `VITE_` variables into the bundle at build time, so adding one later requires a redeploy
4. Add a SPA fallback/rewrite so deep links work: rewrite all routes to `/index.html` (Vercel handles this for Vite SPAs; on Netlify add a `_redirects` file with `/* /index.html 200` if refreshes 404)

## Roadmap

- [ ] Real recommendations using TMDB `/movie/{id}/recommendations`
- [ ] Finish auth: merge duplicated Small/Large forms, wire sign-in/sign-out, show session in header
- [ ] Pagination / infinite scroll on category and search pages
- [ ] Watchlist

## Author

Built by [Clifford (Adimchin)](https://github.com/Adimchin).
