import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{
      backgroundColor: "#0f172a",
      color: "#94a3b8",
      padding: "60px 0 30px 0",
      borderTop: "1px solid #1e293b",
      fontSize: "0.9rem"
    }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "40px",
        marginBottom: "40px"
      }}>
        <div>
          <h3 style={{ color: "white", marginBottom: "16px", fontSize: "1.2rem", fontWeight: 800 }}>
            Job<span style={{ color: "#4f46e5" }}>Connect</span>
          </h3>
          <p style={{ lineHeight: 1.7, marginBottom: "20px" }}>
            Connecting talented professionals with outstanding companies worldwide. Build your profile and discover your dream career today.
          </p>
        </div>

        <div>
          <h4 style={{ color: "white", marginBottom: "16px", fontWeight: 700 }}>For Candidates</h4>
          <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><Link to="/jobs" style={{ hover: { color: "white" } }}>Browse Jobs</Link></li>
            <li><Link to="/saved-jobs">Saved Jobs</Link></li>
            <li><Link to="/applications">My Applications</Link></li>
            <li><Link to="/profile">Candidate Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: "white", marginBottom: "16px", fontWeight: 700 }}>For Employers</h4>
          <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><Link to="/dashboard">Employer Dashboard</Link></li>
            <li><Link to="/dashboard">Post a New Job</Link></li>
            <li><Link to="/dashboard">Manage Applications</Link></li>
            <li><Link to="/profile">Company Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: "white", marginBottom: "16px", fontWeight: 700 }}>Stay Connected</h4>
          <p style={{ marginBottom: "16px" }}>Subscribe to our newsletter for the latest job listings and career insights.</p>
          <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", gap: "8px" }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid #334155",
                backgroundColor: "#1e293b",
                color: "white",
                fontSize: "0.85rem",
                width: "100%",
                outline: "none"
              }}
            />
            <button className="btn btn-primary btn-small" type="submit" style={{ padding: "8px 16px" }}>
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="container" style={{
        borderTop: "1px solid #1e293b",
        paddingTop: "24px",
        textAlign: "center",
        fontSize: "0.8rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px"
      }}>
        <p>&copy; {new Date().getFullYear()} JobConnect. All rights reserved.</p>
        <div style={{ display: "flex", gap: "20px" }}>
          <a href="#" style={{ hover: { color: "white" } }}>Privacy Policy</a>
          <a href="#" style={{ hover: { color: "white" } }}>Terms of Service</a>
          <a href="#" style={{ hover: { color: "white" } }}>Cookies Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
