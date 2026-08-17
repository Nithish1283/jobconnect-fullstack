import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex-center" style={{ minHeight: "60vh", flexDirection: "column", padding: "40px" }}>
      <h1 style={{ fontSize: "6rem", fontWeight: 900, color: "var(--primary-color)", lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-main)", margin: "16px 0 8px 0" }}>
        Page Not Found
      </h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "32px", textAlign: "center", maxWidth: "460px" }}>
        Oops! The page you are looking for does not exist or has been moved. Let's get you back on track.
      </p>
      <Link to="/" className="btn btn-primary btn-large">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;
