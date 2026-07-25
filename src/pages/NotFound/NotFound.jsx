import { Link } from "react-router-dom";
import "./index.css";

export default function NotFound() {
  return (
    <div className="nx-notfound">
      <p className="nx-notfound__code">404</p>
      <h1 className="nx-notfound__title">Page Not Found</h1>
      <p className="nx-notfound__text">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="nx-notfound__link">
        Back to Home
      </Link>
    </div>
  );
}
