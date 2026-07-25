import "./index.css";

export default function GenreFilterBar({ genres, activeGenre, onSelect }) {
  return (
    <div className="nx-genrebar" role="tablist" aria-label="Filter movies by genre">
      {["All", ...genres].map((genre) => {
        const isActive = genre === activeGenre;
        return (
          <button
            key={genre}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`nx-genrebar__chip${isActive ? " nx-genrebar__chip--active" : ""}`}
            onClick={() => onSelect(genre)}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
