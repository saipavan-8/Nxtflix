import { Link } from "react-router-dom";
import "./index.css";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="nx-card">
      <div className="nx-card__poster-wrap">
        <img
          className="nx-card__poster"
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
        />
        <span className="nx-card__rating">
          <svg viewBox="0 0 20 20" width="12" height="12" aria-hidden="true">
            <path
              fill="currentColor"
              d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z"
            />
          </svg>
          {movie.rating}
        </span>
        <div className="nx-card__overlay">
          <span className="nx-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path fill="currentColor" d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
      </div>

      <h3 className="nx-card__title">{movie.title}</h3>
      <p className="nx-card__meta">
        {movie.genre} · {movie.year} · {movie.duration}
      </p>
    </Link>
  );
}
