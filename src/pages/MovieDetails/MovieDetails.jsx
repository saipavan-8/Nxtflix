import { Navigate, useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import movies from "../../data/movies.js";
import { useWatchLater } from "../../context/WatchLaterContext.jsx";
import "./index.css";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWatchLater, toggleWatchLater } = useWatchLater();

  const movie = movies.find((m) => String(m.id) === String(id));

  if (!movie) {
    return <Navigate to="/not-found" replace />;
  }

  const saved = isInWatchLater(movie.id);

  return (
    <div className="page-shell">
      <Header />

      <main className="nx-details">
        <div
          className="nx-details__backdrop"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        >
          <div className="nx-details__backdrop-fade" />
        </div>

        <div className="container nx-details__content">
          <button
            type="button"
            className="nx-details__back"
            onClick={() => navigate(-1)}
          >
            ← Go Back
          </button>

          <div className="nx-details__body">
            <img
              className="nx-details__poster"
              src={movie.poster}
              alt={`${movie.title} poster`}
            />

            <div className="nx-details__info">
              <span className="nx-details__genre-tag">{movie.genre}</span>
              <h1 className="nx-details__title">{movie.title}</h1>

              <div className="nx-details__meta">
                <span>{movie.year}</span>
                <span className="nx-details__dot">·</span>
                <span>{movie.duration}</span>
                <span className="nx-details__dot">·</span>
                <span className="nx-details__rating">
                  <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z"
                    />
                  </svg>
                  {movie.rating}
                </span>
              </div>

              <p className="nx-details__overview">{movie.overview}</p>

              <button
                type="button"
                className={`nx-details__wl-btn${saved ? " nx-details__wl-btn--active" : ""}`}
                onClick={() => toggleWatchLater(movie)}
              >
                {saved ? "✓ Added to Watch Later" : "+ Watch Later"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
