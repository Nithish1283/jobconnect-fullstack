import React from "react";
import LivePortalFrame from "../components/LivePortalFrame";
import "../styles/livePortal.css";

function LivePortalHub() {
  return (
    <div className="live-portal-page">
      <div className="live-portal-container">
        {/* 1. Header Banner */}
        <section className="live-portal-header">
          <div className="live-portal-badge">
            <span className="live-pulse-dot"></span>
            <span>Live Multi-Portal Aggregator Engine • Active</span>
          </div>

          <h1 className="live-portal-title">
            All Job Portals & Company Career Sites in One Frame
          </h1>

          <p className="live-portal-subtitle">
            Search, compare, and apply across <strong>Naukri.com</strong>, <strong>Foundit</strong>, <strong>LinkedIn</strong>, <strong>Indeed</strong>, <strong>Google Careers</strong>, <strong>Internshala</strong>, and <strong>50+ Direct MNC Career Sites</strong> — unified in real-time inside your website!
          </p>

          {/* Statistics Ribbon */}
          <div className="live-stats-ribbon">
            <div className="live-stat-card">
              <div className="live-stat-icon">🌐</div>
              <div>
                <div className="live-stat-value">7+ Portals</div>
                <div className="live-stat-label">Unified in 1 Frame</div>
              </div>
            </div>

            <div className="live-stat-card">
              <div className="live-stat-icon">🏢</div>
              <div>
                <div className="live-stat-value">50+ MNCs</div>
                <div className="live-stat-label">Direct Career Gates</div>
              </div>
            </div>

            <div className="live-stat-card">
              <div className="live-stat-icon">⚡</div>
              <div>
                <div className="live-stat-value">Real-Time</div>
                <div className="live-stat-label">Live Search Sync</div>
              </div>
            </div>

            <div className="live-stat-card">
              <div className="live-stat-icon">🎯</div>
              <div>
                <div className="live-stat-value">100% Free</div>
                <div className="live-stat-label">Zero Application Fees</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. The Interactive Live Frame */}
        <LivePortalFrame />

        {/* 3. Platform Showcase Cards */}
        <section style={{ marginTop: "40px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-main)", marginBottom: "8px" }}>
            How JobConnect Aggregates All Major Job Portals
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "24px" }}>
            Instead of opening dozens of tabs across different job portals, our meta-aggregation engine streams live vacancies from top hiring networks:
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {/* Naukri */}
            <div className="card" style={{ padding: "24px", borderTop: "4px solid #275df5" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <span style={{ background: "#275df5", color: "white", padding: "6px 12px", borderRadius: "8px", fontWeight: "800" }}>N</span>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Naukri.com Integration</h3>
              </div>
              <p style={{ fontSize: "0.88rem", color: "#64748b", lineHeight: 1.6 }}>
                Directly index IT, engineering, sales, and banking roles across India. Synchronizes with Naukri's top recruiter search radar.
              </p>
            </div>

            {/* Foundit */}
            <div className="card" style={{ padding: "24px", borderTop: "4px solid #6929c4" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <span style={{ background: "#6929c4", color: "white", padding: "6px 12px", borderRadius: "8px", fontWeight: "800" }}>F</span>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Foundit (Monster) Radar</h3>
              </div>
              <p style={{ fontSize: "0.88rem", color: "#64748b", lineHeight: 1.6 }}>
                FastForward recruiter connects, verified tech startup openings, and enterprise IT consultant openings across India and APAC.
              </p>
            </div>

            {/* LinkedIn */}
            <div className="card" style={{ padding: "24px", borderTop: "4px solid #0a66c2" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <span style={{ background: "#0a66c2", color: "white", padding: "6px 10px", borderRadius: "8px", fontWeight: "800" }}>in</span>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>LinkedIn Live Search</h3>
              </div>
              <p style={{ fontSize: "0.88rem", color: "#64748b", lineHeight: 1.6 }}>
                Real-time connection with worldwide recruiters, Fortune 500 startups, and verified direct corporate job postings.
              </p>
            </div>

            {/* Company Portals */}
            <div className="card" style={{ padding: "24px", borderTop: "4px solid #12b886" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <span style={{ background: "#12b886", color: "white", padding: "6px 10px", borderRadius: "8px", fontWeight: "800" }}>🏢</span>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>50+ Direct Company Career Gates</h3>
              </div>
              <p style={{ fontSize: "0.88rem", color: "#64748b", lineHeight: 1.6 }}>
                Official career portals of Google, Microsoft, Amazon, Meta, Apple, Netflix, Tesla, TCS, Infosys, and IBM with no middlemen.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LivePortalHub;
