import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  const getInitials = (name) => {
    return name
      ? name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()
      : "U";
  };

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-container">
        <Link to="/" className="logo-link" onClick={() => setMobileOpen(false)}>
          Job<span>Connect</span>
        </Link>

        {/* Desktop & Mobile Menu */}
        <nav className={`nav-menu ${mobileOpen ? "mobile-open" : ""}`}>
          <NavLink
            to="/"
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/jobs"
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            Find Jobs
          </NavLink>
          <NavLink
            to="/live-portal"
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
            onClick={() => setMobileOpen(false)}
          >
            <span>🌐 Live Portal Hub</span>
            <span style={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "white",
              fontSize: "0.65rem",
              fontWeight: "800",
              padding: "1px 6px",
              borderRadius: "10px",
              letterSpacing: "0.5px"
            }}>
              ALL-IN-1
            </span>
          </NavLink>
          <NavLink
            to="/tools"
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
            onClick={() => setMobileOpen(false)}
          >
            <span>🛠️ Stack & DB Tools</span>
            <span style={{
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              color: "white",
              fontSize: "0.65rem",
              fontWeight: "800",
              padding: "1px 6px",
              borderRadius: "10px",
              letterSpacing: "0.5px"
            }}>
              SQL/ORM
            </span>
          </NavLink>

          {user && (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                Dashboard
              </NavLink>
              {user.role === "candidate" && (
                <>
                  <NavLink
                    to="/applications"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    My Applications
                  </NavLink>
                  <NavLink
                    to="/saved-jobs"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    Saved Jobs
                  </NavLink>
                </>
              )}
            </>
          )}

          {/* Mobile Auth Buttons inside Menu */}
          {mobileOpen && (
            <div className="nav-auth">
              {!user ? (
                <>
                  <Link
                    to="/login"
                    className="btn btn-secondary btn-small"
                    style={{ width: "100%", textAlign: "center" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-small"
                    style={{ width: "100%", textAlign: "center" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    Register
                  </Link>
                </>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
                  <Link
                    to="/profile"
                    className="btn btn-secondary btn-small"
                    style={{ width: "100%", textAlign: "center" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    My Profile
                  </Link>
                  <button
                    className="btn btn-danger btn-small"
                    style={{ width: "100%" }}
                    onClick={() => {
                      handleLogout();
                      setMobileOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Desktop Auth Section */}
        <div className="nav-auth" style={{ display: mobileOpen ? "none" : "flex" }}>
          {!user ? (
            <>
              <Link to="/login" className="btn btn-secondary btn-small" style={{ display: "inline-flex" }}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-small" style={{ display: "inline-flex" }}>
                Register
              </Link>
            </>
          ) : (
            <div className="user-menu-container">
              <div className="user-profile-badge" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className="user-avatar">{getInitials(user.name)}</div>
                <span className="user-name">{user.name}</span>
                <span className="user-role-tag">{user.role}</span>
              </div>

              {dropdownOpen && (
                <>
                  <div
                    style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      zIndex: 90
                    }}
                    onClick={() => setDropdownOpen(false)}
                  ></div>
                  <div className="user-dropdown-menu" style={{ zIndex: 101 }}>
                    <Link
                      to="/profile"
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      👤 View Profile
                    </Link>
                    <Link
                      to="/dashboard"
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      📊 Dashboard
                    </Link>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item" onClick={handleLogout} style={{ width: "100%", color: "var(--danger-color)" }}>
                      🚪 Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;