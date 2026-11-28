import { Link } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-container">
        {/* Error icon */}
        <div className="not-found-icon">
          <AlertCircle size={55} />
        </div>

        {/* Error message */}
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you are looking for does not exist or may have been
          moved.
        </p>

        {/* Return home */}
        <Link to="/" className="not-found-button">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
