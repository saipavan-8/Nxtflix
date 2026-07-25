# Nxtflix

A movie streaming discovery app — browse, filter, and save movies to a
Watch Later list. Built from scratch with React 19, React Router 7, and Vite 7.

## Features

- **Authentication** against a live API (`POST /api/auth/signin`), with the
  JWT stored in a `jwt_token` cookie (7-day expiry) via `js-cookie`.
- **Protected routes** (`/`, `/movies/:id`, `/watch-later`) that redirect to
  `/login` when no token is present.
- **Home page** with two auto-scrolling carousels (Trending Now, Fresh
  Releases), a genre filter bar, and a responsive movie grid.
- **Movie details page** with backdrop, poster, meta info, overview, and a
  Watch Later toggle.
- **Watch Later** list persisted in `localStorage` under
  `nxtflix_watch_later`, storing full movie objects.
- **404 handling** for unknown routes and unknown movie ids.

## Tech stack

| Tech             | Notes                                  |
| ---------------- | --------------------------------------- |
| React            | 19                                      |
| React Router DOM  | 7                                       |
| Vite              | 7, dev server on port 3000, build → `build/` |
| js-cookie         | Cookie management for `jwt_token`       |
| Plain CSS         | Per-component `index.css` + global tokens in `src/index.css` |

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # outputs to ./build
npm run preview   # preview the production build
```

## Test credentials

| Field    | Value              |
| -------- | ------------------- |
| Email    | admin@example.com   |
| Password | admin123             |

## Project structure

```
src/
  api/auth.js                     signIn(email, password) API call
  data/movies.js                  static catalog (50 movies) + GENRES
  context/WatchLaterContext.jsx   Watch Later state + localStorage sync
  components/
    ProtectedRoute/                auth-gated route wrapper
    Header/                        sticky nav (Home, Watch Later, Logout)
    MovieCard/                     grid/list movie card
    MovieCarousel/                 auto-scrolling poster carousel
    GenreFilterBar/                genre filter chips
  pages/
    Login/                         split-layout sign in page
    Home/                          hero, carousels, genre filters, grid
    MovieDetails/                  backdrop + poster + Watch Later toggle
    WatchLater/                    saved movies grid / empty state
    NotFound/                      404 page (no header)
```

## Notes

- Movie data is fully static (`src/data/movies.js`) — no API or key is
  required for it.
- Filtering is an exact, case-sensitive match on `movie.genre`.
- Removing a movie from Watch Later is only done from the movie's details
  page, by toggling the button off.
