import { Link } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import MovieCard from "../../components/MovieCard/MovieCard.jsx";
import { useWatchLater } from "../../context/WatchLaterContext.jsx";
import "./index.css";

export default function WatchLater() {
  const { watchLater } = useWatchLater();

  return (
    <div className="page-shell">
      <Header />

      <main className="container nx-watchlater">
        <h1 className="nx-watchlater__title">Watch Later</h1>

        {watchLater.length === 0 ? (
          <div className="nx-watchlater__empty">
            <p>Your Watch Later list is empty.</p>
            <Link to="/" className="nx-watchlater__browse">
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="nx-watchlater__grid">
            {watchLater.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
