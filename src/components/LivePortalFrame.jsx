import React, { useState, useEffect, useMemo } from "react";
import { useJobs } from "../context/JobContext";

const PORTALS = [
  {
    id: "all",
    name: "All Portals (Meta)",
    shortName: "ALL",
    color: "#6366f1",
    logoText: "🌐",
    baseUrl: "https://www.google.com/search?q=jobs+",
    domain: "Multi-Engine Meta Live Stream",
    tagline: "Synchronized search across Naukri, Foundit, LinkedIn, Indeed & 50+ Career Sites"
  },
  {
    id: "Naukri",
    name: "Naukri.com",
    shortName: "Naukri",
    color: "#275df5",
    logoText: "N",
    baseUrl: "https://www.naukri.com/",
    domain: "naukri.com",
    tagline: "India's #1 Job Portal — Real-time MNC & IT job listings"
  },
  {
    id: "Foundit",
    name: "Foundit (Monster)",
    shortName: "Foundit",
    color: "#6929c4",
    logoText: "F",
    baseUrl: "https://www.foundit.in/",
    domain: "foundit.in",
    tagline: "Leading APAC talent network — FastForward live job radar"
  },
  {
    id: "LinkedIn",
    name: "LinkedIn Jobs",
    shortName: "LinkedIn",
    color: "#0a66c2",
    logoText: "in",
    baseUrl: "https://www.linkedin.com/jobs/",
    domain: "linkedin.com",
    tagline: "World's professional network — Direct HR recruiter postings"
  },
  {
    id: "Indeed",
    name: "Indeed",
    shortName: "Indeed",
    color: "#2164f3",
    logoText: "I",
    baseUrl: "https://www.indeed.com/",
    domain: "indeed.com",
    tagline: "Global job aggregator — 250M+ monthly job seeker network"
  },
  {
    id: "Google Careers",
    name: "Google Careers",
    shortName: "Google",
    color: "#0f9d58",
    logoText: "G",
    baseUrl: "https://careers.google.com/",
    domain: "careers.google.com",
    tagline: "Build the future — Official Google campus & fresher roles"
  },
  {
    id: "Company Careers",
    name: "Direct Company Sites",
    shortName: "MNCs",
    color: "#12b886",
    logoText: "🏢",
    baseUrl: "https://careers.microsoft.com/",
    domain: "Official Corporate Career Portals",
    tagline: "Microsoft, Amazon, Apple, Meta, TCS, Infosys, IBM, Tesla official career gates"
  },
  {
    id: "Internshala",
    name: "Internshala",
    shortName: "Internshala",
    color: "#008bdc",
    logoText: "IS",
    baseUrl: "https://internshala.com/internships/",
    domain: "internshala.com",
    tagline: "Premier student & fresher internship aggregator in India"
  }
];

function LivePortalFrame({ initialJob = null, isEmbedded = false, onClose = null }) {
  const { jobs } = useJobs();

  // Active state filters
  const [activePortalId, setActivePortalId] = useState(
    initialJob?.source || "all"
  );
  const [keyword, setKeyword] = useState(initialJob?.title || "");
  const [location, setLocation] = useState(initialJob?.location ? initialJob.location.split(",")[0] : "");
  const [experience, setExperience] = useState("all");
  const [jobType, setJobType] = useState("all");
  
  // Active selected job in the frame
  const [activeJob, setActiveJob] = useState(initialJob || null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewMode, setViewMode] = useState("mirror"); // 'mirror' (high-fidelity simulator) or 'iframe'
  const [copied, setCopied] = useState(false);

  // Set active job if initialJob changes
  useEffect(() => {
    if (initialJob) {
      setActiveJob(initialJob);
      if (initialJob.source) {
        setActivePortalId(initialJob.source);
      }
    }
  }, [initialJob]);

  // Current active portal object
  const activePortal = useMemo(() => {
    return PORTALS.find((p) => p.id === activePortalId) || PORTALS[0];
  }, [activePortalId]);

  // Generate live URL for the selected portal and search parameters
  const liveUrl = useMemo(() => {
    if (activeJob?.externalUrl && (activePortalId === "all" || activeJob.source === activePortalId)) {
      return activeJob.externalUrl;
    }

    const qRole = encodeURIComponent(keyword || "Software Engineer Fresher");
    const qLoc = encodeURIComponent(location || "India");

    switch (activePortalId) {
      case "Naukri":
        return `https://www.naukri.com/${qRole.toLowerCase().replace(/%20/g, "-")}-jobs-in-${qLoc.toLowerCase().replace(/%20/g, "-")}`;
      case "Foundit":
        return `https://www.foundit.in/srp/results?query=${qRole}&locations=${qLoc}`;
      case "LinkedIn":
        return `https://www.linkedin.com/jobs/search/?keywords=${qRole}&location=${qLoc}`;
      case "Indeed":
        return `https://www.indeed.com/jobs?q=${qRole}&l=${qLoc}`;
      case "Google Careers":
        return `https://careers.google.com/jobs/results/?q=${qRole}&location=${qLoc}`;
      case "Internshala":
        return `https://internshala.com/internships/keywords-${qRole}`;
      case "Company Careers":
        return `https://careers.microsoft.com/us/en/search-results?keywords=${qRole}`;
      default:
        return `https://www.google.com/search?q=${qRole}+jobs+in+${qLoc}+naukri+linkedin+foundit`;
    }
  }, [activePortalId, keyword, location, activeJob]);

  // Filter jobs from context matching the selected portal & search
  const filteredPortalJobs = useMemo(() => {
    return jobs.filter((j) => {
      // 1. Portal filter
      if (activePortalId !== "all" && j.source !== activePortalId) {
        return false;
      }
      // 2. Keyword filter
      if (keyword) {
        const q = keyword.toLowerCase();
        const matchTitle = j.title.toLowerCase().includes(q);
        const matchComp = j.company.toLowerCase().includes(q);
        const matchSkills = j.skills.some((s) => s.toLowerCase().includes(q));
        if (!matchTitle && !matchComp && !matchSkills) return false;
      }
      // 3. Location filter
      if (location) {
        const loc = location.toLowerCase();
        if (!j.location.toLowerCase().includes(loc)) return false;
      }
      // 4. Job Type
      if (jobType !== "all" && j.type.toLowerCase() !== jobType.toLowerCase()) {
        return false;
      }
      // 5. Experience
      if (experience !== "all" && j.experience.toLowerCase() !== experience.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [jobs, activePortalId, keyword, location, jobType, experience]);

  // Automatically select the first matching job if none selected
  useEffect(() => {
    if (!activeJob && filteredPortalJobs.length > 0) {
      setActiveJob(filteredPortalJobs[0]);
    } else if (activeJob && !filteredPortalJobs.some((j) => j.id === activeJob.id) && filteredPortalJobs.length > 0) {
      setActiveJob(filteredPortalJobs[0]);
    }
  }, [filteredPortalJobs, activeJob]);

  // Quick Preset Handlers
  const handlePresetClick = (presetKeyword, presetLocation = "") => {
    setKeyword(presetKeyword);
    if (presetLocation) setLocation(presetLocation);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`live-frame-window ${isFullscreen ? "fullscreen" : ""}`}>
      {/* 1. Browser Chrome Header Bar */}
      <div className="frame-chrome-bar">
        <div className="frame-controls-left">
          <div className="frame-window-dots">
            <span className="frame-dot dot-red" onClick={onClose} title="Close Frame"></span>
            <span className="frame-dot dot-yellow" onClick={() => setIsFullscreen(!isFullscreen)} title="Resize Frame"></span>
            <span className="frame-dot dot-green" onClick={() => window.open(liveUrl, "_blank")} title="Open Live Portal"></span>
          </div>

          <div className="frame-nav-arrows">
            <span title="Back" style={{ opacity: 0.6 }}>◀</span>
            <span title="Forward" style={{ opacity: 0.6 }}>▶</span>
            <span title="Refresh Live Data" onClick={() => setActiveJob({ ...activeJob })}>🔄</span>
          </div>
        </div>

        {/* Browser URL / Address Bar */}
        <div className="frame-address-bar" title={liveUrl}>
          <span className="frame-ssl-badge">🔒 https://</span>
          <span>{liveUrl.replace(/^https?:\/\//, "")}</span>
        </div>

        {/* Action Buttons Right */}
        <div className="frame-actions-right">
          <button
            className="frame-icon-btn"
            onClick={handleCopyLink}
            title="Copy Live URL"
          >
            {copied ? "✓ Copied" : "📋 Copy"}
          </button>

          <button
            className="frame-icon-btn primary"
            onClick={() => window.open(liveUrl, "_blank")}
            title="Open Live Website in New Tab"
          >
            🚀 Open Live ↗
          </button>

          <button
            className="frame-icon-btn"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? "🗗 Exit" : "⛶ Expand"}
          </button>

          {onClose && (
            <button className="frame-icon-btn" onClick={onClose} title="Close">
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 2. Portal Switcher Tabs */}
      <div style={{ background: "#ffffff", borderBottom: "1px solid var(--border-color)", padding: "12px 18px 0" }}>
        <div className="portal-tabs-wrapper" style={{ marginBottom: 0, paddingBottom: "10px" }}>
          {PORTALS.map((portal) => (
            <button
              key={portal.id}
              className={`portal-tab-btn ${activePortalId === portal.id ? "active" : ""}`}
              onClick={() => setActivePortalId(portal.id)}
              style={activePortalId === portal.id ? { backgroundColor: portal.color, borderColor: portal.color } : {}}
            >
              <span
                className="portal-tab-logo"
                style={{ backgroundColor: activePortalId === portal.id ? "rgba(255,255,255,0.25)" : portal.color }}
              >
                {portal.logoText}
              </span>
              <span>{portal.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Live Query & Filter Bar */}
      <div style={{ background: "#f8fafc", padding: "14px 18px", borderBottom: "1px solid var(--border-color)" }}>
        <div className="portal-search-grid">
          {/* Keyword */}
          <div className="portal-input-group">
            <span className="portal-input-icon">🔍</span>
            <input
              type="text"
              className="portal-input-field"
              placeholder="Job title, skills (e.g. React, Python, Data Analyst)"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          {/* Location */}
          <div className="portal-input-group">
            <span className="portal-input-icon">📍</span>
            <input
              type="text"
              className="portal-input-field"
              placeholder="City (e.g. Bangalore, Pune, Remote)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Experience */}
          <div>
            <select
              className="portal-select-field"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="all">All Experience Levels</option>
              <option value="entry level">🌱 Entry Level / Fresher (0-1 yrs)</option>
              <option value="1 to 3 years">🚀 1 to 3 Years</option>
              <option value="3 to 5 years">⚡ 3 to 5 Years</option>
              <option value="senior level">🏆 Senior Level (5+ yrs)</option>
            </select>
          </div>

          {/* Type */}
          <div>
            <select
              className="portal-select-field"
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="internship">Internship</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
            </select>
          </div>

          {/* Sync Button */}
          <button
            className="portal-action-btn"
            onClick={() => window.open(liveUrl, "_blank")}
            style={{ backgroundColor: activePortal.color }}
          >
            ⚡ Sync {activePortal.shortName} ↗
          </button>
        </div>

        {/* Quick Presets */}
        <div className="quick-tags-row">
          <span className="quick-tag-label">🎯 Experience Tier:</span>
          <button className="quick-tag-chip" onClick={() => { setExperience("entry level"); }}>
            🌱 Entry Level (0-1 yrs)
          </button>
          <button className="quick-tag-chip" onClick={() => { setExperience("1 to 3 years"); }}>
            🚀 1 to 3 Years
          </button>
          <button className="quick-tag-chip" onClick={() => { setExperience("3 to 5 years"); }}>
            ⚡ 3 to 5 Years
          </button>
          <button className="quick-tag-chip" onClick={() => { setExperience("senior level"); }}>
            🏆 Senior Level (5+ yrs)
          </button>
          <button className="quick-tag-chip" onClick={() => { setExperience("all"); }}>
            🌟 All Tiers
          </button>

          <span className="quick-tag-label" style={{ marginLeft: "6px" }}>⚡ Roles:</span>
          <button className="quick-tag-chip" onClick={() => handlePresetClick("React")}>
            ⚛️ React
          </button>
          <button className="quick-tag-chip" onClick={() => handlePresetClick("Python")}>
            🐍 Python & AI
          </button>
          <button className="quick-tag-chip" onClick={() => handlePresetClick("Data Analyst")}>
            📊 Data Analyst
          </button>
          <button className="quick-tag-chip" onClick={() => handlePresetClick("", "Remote")}>
            🌐 Remote
          </button>
        </div>
      </div>

      {/* 4. Frame Workspace: Synchronized Multi-Portal Split Layout */}
      <div className="frame-workspace-layout">
        {/* Left: Synchronized Portal Feed */}
        <aside className="frame-sidebar-feed">
          <div className="sidebar-feed-header">
            <span className="sidebar-feed-title">
              <span>{activePortal.logoText}</span>
              <span>{activePortal.shortName} Feed</span>
            </span>
            <span className="sidebar-feed-count">
              {filteredPortalJobs.length} Live Openings
            </span>
          </div>

          <div className="sidebar-feed-list">
            {filteredPortalJobs.length === 0 ? (
              <div style={{ padding: "32px 16px", textAlign: "center", color: "#64748b" }}>
                <div style={{ fontSize: "2rem", marginBottom: "8px" }}>🔍</div>
                <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>No direct matches found</p>
                <p style={{ fontSize: "0.8rem", marginTop: "4px" }}>
                  Click below to query live on {activePortal.name}
                </p>
                <button
                  className="portal-action-btn"
                  style={{ marginTop: "12px", width: "100%", justifyContent: "center" }}
                  onClick={() => window.open(liveUrl, "_blank")}
                >
                  Search on {activePortal.shortName} ↗
                </button>
              </div>
            ) : (
              filteredPortalJobs.map((job) => {
                const isSelected = activeJob?.id === job.id;
                return (
                  <div
                    key={job.id}
                    className={`feed-item-card ${isSelected ? "active" : ""}`}
                    onClick={() => setActiveJob(job)}
                  >
                    <div className="feed-item-top">
                      <div>
                        <div className="feed-item-title">{job.title}</div>
                        <div className="feed-item-company">{job.company}</div>
                      </div>
                      <span
                        className="feed-portal-tag"
                        style={{ backgroundColor: job.portalColor || activePortal.color }}
                      >
                        {job.source || activePortal.shortName}
                      </span>
                    </div>

                    <div className="feed-item-meta">
                      <span>📍 {job.location}</span>
                      <span>💼 {job.type}</span>
                      <span style={{ fontWeight: 700, color: "var(--primary-color)" }}>
                        {job.salary}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Right: In-Frame Live Canvas View */}
        <main className="frame-live-canvas">
          {activeJob ? (
            <div className="portal-mirror-container">
              {/* Security & Live In-Frame Notice */}
              <div className="frame-security-notice">
                <span>
                  🟢 <strong>Synchronized Live Gateway:</strong> Viewing authenticated job stream via <strong>{activeJob.source || activePortal.name}</strong>.
                </span>
                <button
                  className="frame-security-btn"
                  onClick={() => window.open(activeJob.externalUrl || liveUrl, "_blank")}
                >
                  Launch Official Site ↗
                </button>
              </div>

              {/* Portal Live Mirror Banner */}
              <div className="portal-mirror-banner">
                <div className="portal-branding-box">
                  <div
                    className="portal-brand-logo"
                    style={{ backgroundColor: activeJob.portalColor || activePortal.color }}
                  >
                    {activeJob.source?.charAt(0) || activePortal.logoText}
                  </div>
                  <div>
                    <div className="portal-brand-title">
                      {activeJob.source ? `${activeJob.source} Live Job Gateway` : activePortal.name}
                    </div>
                    <div className="portal-brand-status">
                      <span className="live-pulse-dot"></span>
                      <span>Verified Live Posting • Direct Application Ready</span>
                    </div>
                  </div>
                </div>

                <button
                  className="portal-action-btn"
                  style={{ backgroundColor: activeJob.portalColor || activePortal.color }}
                  onClick={() => window.open(activeJob.externalUrl || liveUrl, "_blank")}
                >
                  Apply Directly on {activeJob.source || activePortal.shortName} ↗
                </button>
              </div>

              {/* Comprehensive Live Job Card */}
              <div className="portal-live-details-card">
                <div className="portal-details-header">
                  <div>
                    <h2 className="portal-details-title">{activeJob.title}</h2>
                    <div className="portal-details-company">
                      🏢 {activeJob.company}
                    </div>
                    <div className="portal-meta-badges-row">
                      <span className="portal-meta-pill">📍 {activeJob.location}</span>
                      <span className="portal-meta-pill">💼 {activeJob.type}</span>
                      <span className="portal-meta-pill" style={{
                        backgroundColor:
                          activeJob.experience === "Entry Level" ? "#ecfdf5" :
                          activeJob.experience === "1 to 3 Years" ? "#eff6ff" :
                          activeJob.experience === "3 to 5 Years" ? "#faf5ff" : "#fffbeb",
                        color:
                          activeJob.experience === "Entry Level" ? "#059669" :
                          activeJob.experience === "1 to 3 Years" ? "#2563eb" :
                          activeJob.experience === "3 to 5 Years" ? "#7c3aed" : "#d97706",
                        fontWeight: "700"
                      }}>
                        {activeJob.experience === "Entry Level" ? "🌱 Entry Level (0-1 yrs)" :
                         activeJob.experience === "1 to 3 Years" ? "🚀 1 to 3 Years" :
                         activeJob.experience === "3 to 5 Years" ? "⚡ 3 to 5 Years" : "🏆 Senior Level (5+ yrs)"}
                      </span>
                      <span className="portal-meta-pill highlight">💰 {activeJob.salary}</span>
                      <span className="portal-meta-pill">📅 Posted: {activeJob.postedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <h4 className="portal-section-title">Job Summary & Portal Details</h4>
                <p className="portal-section-text">{activeJob.description}</p>

                {/* Key Skills */}
                <h4 className="portal-section-title">Required Key Skills & Technologies</h4>
                <div className="portal-skills-wrap">
                  {activeJob.skills.map((skill) => (
                    <span key={skill} className="portal-skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Requirements */}
                {activeJob.requirements && activeJob.requirements.length > 0 && (
                  <>
                    <h4 className="portal-section-title">Eligibility Criteria & Qualifications</h4>
                    <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", color: "#475569", fontSize: "0.92rem" }}>
                      {activeJob.requirements.map((req, idx) => (
                        <li key={idx}>✓ {req}</li>
                      ))}
                    </ul>
                  </>
                )}

                {/* Responsibilities */}
                {activeJob.responsibilities && activeJob.responsibilities.length > 0 && (
                  <>
                    <h4 className="portal-section-title">Key Responsibilities</h4>
                    <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", color: "#475569", fontSize: "0.92rem" }}>
                      {activeJob.responsibilities.map((resp, idx) => (
                        <li key={idx}>• {resp}</li>
                      ))}
                    </ul>
                  </>
                )}

                {/* Apply Footer */}
                <div className="portal-apply-footer">
                  <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
                    Source: <strong style={{ color: activeJob.portalColor || activePortal.color }}>{activeJob.source || activePortal.name}</strong> • 100% Free Application
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      className="portal-action-btn"
                      style={{ background: "#475569" }}
                      onClick={handleCopyLink}
                    >
                      {copied ? "✓ Link Copied" : "🔗 Share Link"}
                    </button>
                    <button
                      className="portal-apply-btn"
                      style={{ backgroundColor: activeJob.portalColor || activePortal.color }}
                      onClick={() => window.open(activeJob.externalUrl || liveUrl, "_blank")}
                    >
                      Apply on {activeJob.source || activePortal.shortName} ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", flexDirection: "column", color: "#64748b" }}>
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🌐</div>
              <h3>Select a job from the left feed</h3>
              <p style={{ fontSize: "0.9rem", marginTop: "6px" }}>
                Preview live applications from {activePortal.name} directly inside this frame.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default LivePortalFrame;
