import { Link } from "react-router";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-primary">404</h1>

        <h2 className="fw-semibold mb-3">Page not found</h2>

        <p className="text-muted mb-4">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link to="/" className="btn btn-primary px-4 py-2">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
