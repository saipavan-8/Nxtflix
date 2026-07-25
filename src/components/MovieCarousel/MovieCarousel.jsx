import { Link } from "react-router-dom";
import "./index.css";

export default function MovieCarousel({ title, movies, direction = "left" }) {
  if (!movies || movies.length === 0) return null;

  // Duplicate the list so the track can loop seamlessly.
  const track = [...movies, ...movies];

  return (
    <section className="nx-carousel">
      <h2 className="nx-carousel__title">{title}</h2>
      <div className="nx-carousel__viewport">
        <div
          className={`nx-carousel__track nx-carousel__track--${direction}`}
          style={{ "--nx-item-count": movies.length }}
        >
          {track.map((movie, index) => (
            <Link
              to={`/movies/${movie.id}`}
              className="nx-carousel__item"
              key={`${movie.id}-${index}`}
            >
              <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                loading="lazy"
              />
              <div className="nx-carousel__item-overlay">
                <p className="nx-carousel__item-title">{movie.title}</p>
                <p className="nx-carousel__item-meta">
                  {movie.genre} · {movie.rating}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
