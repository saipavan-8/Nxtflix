import { useMemo, useState } from "react";
import Cookies from "js-cookie";
import { Navigate, useNavigate } from "react-router-dom";
import { signIn } from "../../api/auth.js";
import movies from "../../data/movies.js";
import "./index.css";

// Four columns of posters for the ambient background wall.
// Each column duplicates its slice so the vertical scroll loops seamlessly.
function buildPosterColumns() {
  const columns = [[], [], [], []];
  movies.forEach((movie, index) => {
    columns[index % 4].push(movie);
  });
  return columns.map((col) => [...col, ...col]);
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const posterColumns = useMemo(() => buildPosterColumns(), []);

  const alreadyAuthed = Boolean(Cookies.get("jwt_token"));
  if (alreadyAuthed) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { token } = await signIn(email, password);
      Cookies.set("jwt_token", token, { expires: 7 });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="nx-login">
      <div className="nx-login__brand-panel">
        <div className="nx-login__poster-wall" aria-hidden="true">
          {posterColumns.map((column, colIndex) => (
            <div
              className={`nx-login__poster-col nx-login__poster-col--${
                colIndex % 2 === 0 ? "down" : "up"
              }`}
              key={colIndex}
            >
              {column.map((movie, i) => (
                <img
                  key={`${movie.id}-${i}`}
                  src={movie.poster}
                  alt=""
                  loading="lazy"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="nx-login__brand-glow" aria-hidden="true" />
        <div className="nx-login__brand-content">
          <p className="nx-login__logo">
            NXT<span>FLIX</span>
          </p>
          <h1 className="nx-login__tagline">
            Unlimited movies, shows and more.
            <br />
            Watch anywhere. Cancel anytime.
          </h1>
        </div>
      </div>

      <div className="nx-login__form-panel">
        <form className="nx-login__form" onSubmit={handleSubmit} noValidate>
          <h2 className="nx-login__title">Sign In</h2>

          {error && (
            <div className="nx-login__error" role="alert">
              {error}
            </div>
          )}

          <label className="nx-login__label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="nx-login__input"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />

          <label className="nx-login__label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            className="nx-login__input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />

          <button type="submit" className="nx-login__submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
