import { useMemo, useState } from "react";
import Header from "../../components/Header/Header.jsx";
import MovieCarousel from "../../components/MovieCarousel/MovieCarousel.jsx";
import GenreFilterBar from "../../components/GenreFilterBar/GenreFilterBar.jsx";
import MovieCard from "../../components/MovieCard/MovieCard.jsx";
import movies, { GENRES } from "../../data/movies.js";
import "./index.css";

export default function Home() {
  const [activeGenre, setActiveGenre] = useState("All");

  const trendingNow = useMemo(
    () =>
      [...movies].sort((a, b) => Number(b.rating) - Number(a.rating)).slice(0, 16),
    []
  );

  const freshReleases = useMemo(
    () => movies.filter((movie) => movie.year >= 2015).slice(0, 16),
    []
  );

  const filteredMovies = useMemo(() => {
    if (activeGenre === "All") return movies;
    return movies.filter((movie) => movie.genre === activeGenre);
  }, [activeGenre]);

  return (
    <div className="page-shell">
      <Header />

      <main className="nx-home">
        <section className="nx-hero">
          <div className="container">
            <h1 className="nx-hero__title">Discover your next favourite</h1>
            <p className="nx-hero__subtitle">
              Browse {movies.length} handpicked titles across eight genres,
              and save the ones you don't want to forget to Watch Later.
            </p>
          </div>
        </section>

        <MovieCarousel title="Trending Now" movies={trendingNow} direction="left" />
        <MovieCarousel title="Fresh Releases" movies={freshReleases} direction="right" />

        <section className="container nx-catalog">
          <h2 className="nx-catalog__title">Browse the Catalog</h2>

          <GenreFilterBar
            genres={GENRES}
            activeGenre={activeGenre}
            onSelect={setActiveGenre}
          />

          {filteredMovies.length === 0 ? (
            <p className="nx-catalog__empty">No movies found for this genre.</p>
          ) : (
            <div className="nx-catalog__grid">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
