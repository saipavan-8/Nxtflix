import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";
import { useWatchLater } from "../../context/WatchLaterContext.jsx";
import "./index.css";

export default function Header() {
  const navigate = useNavigate();
  const { watchLater } = useWatchLater();

  function handleLogout() {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  }

  return (
    <header className="nx-header">
      <div className="container nx-header__inner">
        <Link to="/" className="nx-header__brand">
          NXT<span>FLIX</span>
        </Link>

        <nav className="nx-header__nav">
          <Link to="/" className="nx-header__link">
            Home
          </Link>
          <Link to="/watch-later" className="nx-header__link">
            Watch Later
            {watchLater.length > 0 && (
              <span className="nx-header__badge">{watchLater.length}</span>
            )}
          </Link>
          <button
            type="button"
            className="nx-header__logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
