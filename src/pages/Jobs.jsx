import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useAuth } from "../context/AuthContext";
import SearchBar from "../components/SearchBar";
import JobFilter from "../components/JobFilter";
import JobCard from "../components/JobCard";
import LivePortalFrame from "../components/LivePortalFrame";
import { validateUrl } from "../utils/validation";
import "../styles/livePortal.css";

const PORTAL_TABS = [
  { id: "all", name: "All Portals (24)", color: "#6366f1", icon: "🌐" },
  { id: "Naukri", name: "Naukri.com", color: "#275df5", icon: "N" },
  { id: "Foundit", name: "Foundit (Monster)", color: "#6929c4", icon: "F" },
  { id: "LinkedIn", name: "LinkedIn Jobs", color: "#0a66c2", icon: "in" },
  { id: "Indeed", name: "Indeed", color: "#2164f3", icon: "I" },
  { id: "Google Careers", name: "Google Careers", color: "#0f9d58", icon: "G" },
  { id: "Company Careers", name: "Company Sites", color: "#12b886", icon: "🏢" },
  { id: "Internshala", name: "Internshala", color: "#008bdc", icon: "IS" },
];

const EXPERIENCE_TIERS = [
  { id: "all", label: "🌟 All Experience Levels", shortLabel: "All", badgeColor: "#6366f1" },
  { id: "Entry Level", label: "🌱 Entry Level / Fresher (0-1 yrs)", shortLabel: "Entry Level", badgeColor: "#059669" },
  { id: "1 to 3 Years", label: "🚀 1 to 3 Years Experience", shortLabel: "1 - 3 Yrs", badgeColor: "#2563eb" },
  { id: "3 to 5 Years", label: "⚡ 3 to 5 Years Experience", shortLabel: "3 - 5 Yrs", badgeColor: "#7c3aed" },
  { id: "Senior Level", label: "🏆 Senior Level (5+ yrs)", shortLabel: "Senior (5+y)", badgeColor: "#d97706" },
];

const SECTION_CONFIGS = [
  {
    id: "Entry Level",
    title: "🌱 Entry Level & Fresher Roles (0 - 1 yr exp)",
    subtitle: "Campus hires, fresh engineering graduates, junior associates, and paid internships",
    badgeLabel: "0 - 1 Yr Exp",
    color: "#059669",
    bgColor: "#ecfdf5",
    borderColor: "#a7f3d0",
  },
  {
    id: "1 to 3 Years",
    title: "🚀 1 to 3 Years Experience Roles (Junior / Mid Level)",
    subtitle: "Associate engineers, backend/frontend devs, QA testers, and data analysts",
    badgeLabel: "1 - 3 Yrs Exp",
    color: "#2563eb",
    bgColor: "#eff6ff",
    borderColor: "#bfdbfe",
  },
  {
    id: "3 to 5 Years",
    title: "⚡ 3 to 5 Years Experience Roles (Mid-Senior Level)",
    subtitle: "Experienced full stack devs, cloud specialists, UI/UX designers, and automation leads",
    badgeLabel: "3 - 5 Yrs Exp",
    color: "#7c3aed",
    bgColor: "#faf5ff",
    borderColor: "#e9d5ff",
  },
  {
    id: "Senior Level",
    title: "🏆 Senior Level & Leadership Roles (5+ yrs exp)",
    subtitle: "Staff engineers, principal cloud architects, solution directors, and technical leads",
    badgeLabel: "5+ Yrs Exp",
    color: "#d97706",
    bgColor: "#fffbeb",
    borderColor: "#fde68a",
  },
];

function Jobs() {
  const { jobs, applyJob } = useJobs();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Helper: parse query string
  const getQueryParams = () => {
    const params = new URLSearchParams(location.search);
    return {
      keyword: params.get("keyword") || "",
      location: params.get("location") || "",
      category: params.get("category") || "",
    };
  };

  const queryParams = getQueryParams();

  // Multi-Portal selection filter
  const [selectedPortal, setSelectedPortal] = useState("all");

  // Experience Tier selection filter
  const [selectedExpTier, setSelectedExpTier] = useState("all");

  // View Mode: 'grid', 'sections' (separated view), or 'split'
  const [viewMode, setViewMode] = useState("grid");
  const [selectedFrameJob, setSelectedFrameJob] = useState(null);
  const [showFrameModal, setShowFrameModal] = useState(false);

  // Search parameters
  const [searchFilters, setSearchFilters] = useState({
    keyword: queryParams.keyword,
    location: queryParams.location,
    category: queryParams.category,
  });

  // Sidebar parameters
  const [sidebarFilters, setSidebarFilters] = useState({
    types: [],
    experienceLevels: [],
    maxSalary: 3000000,
  });

  // Sort state
  const [sortBy, setSortBy] = useState("latest");

  // Mobile layout state
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Quick Apply Modal states
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeLink, setResumeLink] = useState(user?.profile?.resumeLink || "");
  const [modalError, setModalError] = useState("");
  const [applySuccess, setApplySuccess] = useState("");

  // Update searches whenever URL query parameters change (e.g. clicking categories from Home page)
  useEffect(() => {
    const qParams = getQueryParams();
    setSearchFilters({
      keyword: qParams.keyword,
      location: qParams.location,
      category: qParams.category,
    });
  }, [location.search]);

  // Handle search bar submit
  const handleSearchSubmit = (filters) => {
    setSearchFilters(filters);
    
    // Update URL query parameters
    const params = new URLSearchParams();
    if (filters.keyword) params.set("keyword", filters.keyword);
    if (filters.location) params.set("location", filters.location);
    if (filters.category) params.set("category", filters.category);
    
    navigate({ search: params.toString() }, { replace: true });
  };

  // Helper: parse salary from string to number
  const parseSalaryValue = (salaryStr) => {
    if (!salaryStr) return 0;
    
    // Parse hourly wage, e.g. "$80 - $110 / hour" -> approx annual $160k-220k
    if (salaryStr.toLowerCase().includes("hour") || salaryStr.toLowerCase().includes("hr")) {
      const numbers = salaryStr.match(/\d+/g);
      if (numbers && numbers.length > 0) {
        const hourlyVal = parseInt(numbers[numbers.length - 1], 10);
        return hourlyVal * 2000; // 2000 hours in a standard work year
      }
    }
    
    // Parse annual salary, e.g. "$130,000 - $160,000" -> 160000
    const cleanStr = salaryStr.replace(/,/g, "");
    const numbers = cleanStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
      return parseInt(numbers[numbers.length - 1], 10);
    }
    
    return 0;
  };

  // Filter logic
  const filteredJobs = jobs.filter((job) => {
    // 1. Keyword search (title, company, skills, description)
    if (searchFilters.keyword) {
      const query = searchFilters.keyword.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(query);
      const matchCompany = job.company.toLowerCase().includes(query);
      const matchDesc = job.description.toLowerCase().includes(query);
      const matchSkills = job.skills.some((skill) => skill.toLowerCase().includes(query));
      
      if (!matchTitle && !matchCompany && !matchDesc && !matchSkills) {
        return false;
      }
    }

    // 2. Location filter
    if (searchFilters.location) {
      const locQuery = searchFilters.location.toLowerCase();
      if (!job.location.toLowerCase().includes(locQuery)) {
        return false;
      }
    }

    // 3. Category filter
    if (searchFilters.category) {
      if (job.category !== searchFilters.category) {
        return false;
      }
    }

    // 4. Job Types filter
    if (sidebarFilters.types.length > 0) {
      if (!sidebarFilters.types.includes(job.type)) {
        return false;
      }
    }

    // 5. Experience Level filter
    if (sidebarFilters.experienceLevels.length > 0) {
      if (!sidebarFilters.experienceLevels.includes(job.experience)) {
        return false;
      }
    }

    // 6. Max Salary filter
    if (sidebarFilters.maxSalary < 3000000) {
      const jobSalaryNum = parseSalaryValue(job.salary);
      if (jobSalaryNum > sidebarFilters.maxSalary) {
        return false;
      }
    }

    // 7. Multi-Portal Source filter (Naukri, Foundit, LinkedIn, etc.)
    if (selectedPortal !== "all") {
      if (job.source !== selectedPortal) {
        return false;
      }
    }

    // 8. Experience Tier Tab filter (Entry Level, 1-3, 3-5, Senior)
    if (selectedExpTier !== "all") {
      if (job.experience !== selectedExpTier) {
        return false;
      }
    }

    return true;
  });

  // Dynamic counts for each experience tier
  const tierCounts = {
    all: jobs.length,
    "Entry Level": jobs.filter((j) => j.experience === "Entry Level").length,
    "1 to 3 Years": jobs.filter((j) => j.experience === "1 to 3 Years").length,
    "3 to 5 Years": jobs.filter((j) => j.experience === "3 to 5 Years").length,
    "Senior Level": jobs.filter((j) => j.experience === "Senior Level").length,
  };

  // Sort logic
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === "salary") {
      return parseSalaryValue(b.salary) - parseSalaryValue(a.salary);
    }
    // Default: latest (reverse chronological ID or assumed posted date)
    return new Date(b.postedDate) - new Date(a.postedDate);
  });

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedPortal("all");
    setSelectedExpTier("all");
    setSidebarFilters({
      types: [],
      experienceLevels: [],
      maxSalary: 3000000,
    });
    setSearchFilters({
      keyword: "",
      location: "",
      category: "",
    });
    navigate({ search: "" }, { replace: true });
  };

  // Preview job inside the live unified portal frame
  const handlePreviewInFrame = (job) => {
    setSelectedFrameJob(job);
    if (viewMode === "split") {
      // In split view, the frame will automatically focus on this job
    } else {
      setShowFrameModal(true);
    }
  };

  // Open Apply modal
  const handleOpenApplyModal = (jobId) => {
    setSelectedJobId(jobId);
    setCoverLetter("");
    setResumeLink(user?.profile?.resumeLink || "");
    setModalError("");
    setApplySuccess("");
  };

  // Submit application
  const handleApplySubmit = (e) => {
    e.preventDefault();
    setModalError("");

    if (!resumeLink) {
      setModalError("Please provide a link to your resume.");
      return;
    }

    if (!validateUrl(resumeLink)) {
      setModalError("Please enter a valid URL for your resume.");
      return;
    }

    const res = applyJob(selectedJobId, coverLetter, resumeLink);
    if (res.success) {
      setApplySuccess("Application submitted successfully!");
      setTimeout(() => {
        setSelectedJobId(null);
      }, 1500);
    } else {
      setModalError(res.message || "Failed to submit application.");
    }
  };

  return (
    <div className="jobs-page">
      {/* Header Search Banner & Multi-Portal Selector */}
      <section className="jobs-search-header">
        <div className="container">
          <SearchBar onSearch={handleSearchSubmit} initialFilters={searchFilters} />

          {/* Multi-Portal Selector Ribbon */}
          <div style={{ marginTop: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "#e0e7ff", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                🌐 Live Portals & Career Sources:
              </span>
              <Link
                to="/live-portal"
                style={{
                  fontSize: "0.82rem",
                  color: "#fef08a",
                  fontWeight: "700",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  background: "rgba(255, 255, 255, 0.15)",
                  padding: "4px 12px",
                  borderRadius: "14px",
                  border: "1px solid rgba(255, 255, 255, 0.25)"
                }}
              >
                ⚡ Open Dedicated Multi-Portal Live Hub ↗
              </Link>
            </div>

            <div className="portal-tabs-wrapper" style={{ marginBottom: 0, paddingBottom: 0 }}>
              {PORTAL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  className={`portal-tab-btn ${selectedPortal === tab.id ? "active" : ""}`}
                  onClick={() => setSelectedPortal(tab.id)}
                  style={selectedPortal === tab.id ? { backgroundColor: tab.color, borderColor: tab.color } : {}}
                >
                  <span
                    className="portal-tab-logo"
                    style={{ backgroundColor: selectedPortal === tab.id ? "rgba(255,255,255,0.25)" : tab.color }}
                  >
                    {tab.icon}
                  </span>
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>

            {/* Experience Level Tiers Ribbon */}
            <div style={{ marginTop: "14px", paddingTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.15)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px", flexWrap: "wrap", gap: "8px" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "#e0e7ff", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  🎯 Filter By Experience Tier:
                </span>
                <span style={{ fontSize: "0.8rem", color: "#c7d2fe" }}>
                  Separated into Entry Level, 1-3 Yrs, 3-5 Yrs, & Senior Level
                </span>
              </div>

              <div className="portal-tabs-wrapper" style={{ marginBottom: 0, paddingBottom: 0 }}>
                {EXPERIENCE_TIERS.map((tier) => {
                  const count = tierCounts[tier.id] || 0;
                  const isActive = selectedExpTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      className={`portal-tab-btn ${isActive ? "active" : ""}`}
                      onClick={() => setSelectedExpTier(tier.id)}
                      style={isActive ? { backgroundColor: tier.badgeColor, borderColor: tier.badgeColor } : {}}
                    >
                      <span>{tier.label}</span>
                      <span style={{
                        fontSize: "0.72rem",
                        fontWeight: "800",
                        padding: "1px 7px",
                        borderRadius: "10px",
                        background: isActive ? "rgba(255,255,255,0.25)" : "#e2e8f0",
                        color: isActive ? "#ffffff" : "#475569"
                      }}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter + Listings Layout */}
      <div className="container">
        <div className="jobs-layout-container">
          
          {/* Mobile Filter Toggle Button */}
          <button
            className="mobile-filter-btn"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            {showMobileFilters ? "✕ Hide Filters" : "⚙ Filter & Sort"}
          </button>

          {/* Filters Sidebar */}
          <JobFilter
            filters={sidebarFilters}
            onChange={setSidebarFilters}
            onReset={handleResetFilters}
            isMobileOpen={showMobileFilters}
          />

          {/* Jobs Feed Content */}
          <main className="jobs-feed">
            <div className="jobs-feed-header" style={{ flexWrap: "wrap", gap: "12px" }}>
              <div className="results-count">
                Showing <span>{sortedJobs.length}</span>{" "}
                {sortedJobs.length === 1 ? "job posting" : "job postings"}
                {selectedPortal !== "all" && ` from ${selectedPortal}`}
              </div>

              {/* View Mode Switcher */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", fontWeight: "600" }}>View:</span>
                <button
                  onClick={() => setViewMode("grid")}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontSize: "0.82rem",
                    fontWeight: "600",
                    background: viewMode === "grid" ? "var(--primary-color)" : "#f1f5f9",
                    color: viewMode === "grid" ? "#ffffff" : "var(--text-main)",
                    border: "1px solid var(--border-color)"
                  }}
                  title="Show all jobs in a single grid"
                >
                  🗂️ Grid
                </button>
                <button
                  onClick={() => setViewMode("sections")}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontSize: "0.82rem",
                    fontWeight: "700",
                    background: viewMode === "sections" ? "var(--primary-color)" : "#f1f5f9",
                    color: viewMode === "sections" ? "#ffffff" : "var(--text-main)",
                    border: "1px solid var(--border-color)"
                  }}
                  title="Separated by Entry Level, 1-3 Yrs, 3-5 Yrs, and Senior Level sections"
                >
                  📑 By Experience Level
                </button>
                <button
                  onClick={() => setViewMode("split")}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontSize: "0.82rem",
                    fontWeight: "600",
                    background: viewMode === "split" ? "var(--primary-color)" : "#f1f5f9",
                    color: viewMode === "split" ? "#ffffff" : "var(--text-main)",
                    border: "1px solid var(--border-color)"
                  }}
                  title="Split screen with live portal browser"
                >
                  🖥️ Split Frame
                </button>
                <Link
                  to="/live-portal"
                  style={{
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontSize: "0.82rem",
                    fontWeight: "700",
                    background: "#ecfdf5",
                    color: "#059669",
                    border: "1px solid #a7f3d0"
                  }}
                >
                  🌐 Live Hub ↗
                </Link>
              </div>

              <div className="sort-selector">
                <label htmlFor="sortBy">Sort By:</label>
                <select
                  id="sortBy"
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="latest">Latest Jobs</option>
                  <option value="salary">Highest Salary</option>
                </select>
              </div>
            </div>

            {sortedJobs.length === 0 ? (
              <div className="jobs-empty-state">
                <div className="empty-icon">🔍</div>
                <h3 className="empty-title">No jobs found matching your criteria</h3>
                <p className="empty-subtitle">
                  Try adjusting your keywords, selecting "All Portals", expanding your location settings, or resetting your filter criteria.
                </p>
                <button className="btn btn-primary" onClick={handleResetFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : viewMode === "sections" ? (
              /* Grouped / Separated Experience View */
              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                {SECTION_CONFIGS.map((section) => {
                  const sectionJobs = sortedJobs.filter((j) => j.experience === section.id);
                  // If user selected a specific tier and it's not this one, skip
                  if (selectedExpTier !== "all" && selectedExpTier !== section.id) {
                    return null;
                  }
                  return (
                    <div
                      key={section.id}
                      style={{
                        background: "#ffffff",
                        border: `1px solid ${section.borderColor}`,
                        borderRadius: "var(--radius-lg)",
                        padding: "24px 20px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
                      }}
                    >
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "10px",
                        paddingBottom: "14px",
                        borderBottom: "1px solid #f1f5f9",
                        marginBottom: "16px"
                      }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                            <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--text-main)" }}>
                              {section.title}
                            </h3>
                            <span style={{
                              backgroundColor: section.bgColor,
                              color: section.color,
                              border: `1px solid ${section.borderColor}`,
                              padding: "2px 10px",
                              borderRadius: "12px",
                              fontSize: "0.75rem",
                              fontWeight: "700"
                            }}>
                              {sectionJobs.length} Openings
                            </span>
                          </div>
                          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "3px" }}>
                            {section.subtitle}
                          </p>
                        </div>

                        {selectedExpTier !== section.id && (
                          <button
                            className="btn btn-secondary btn-small"
                            onClick={() => setSelectedExpTier(section.id)}
                            style={{ fontSize: "0.78rem" }}
                          >
                            Filter Only This Tier 🎯
                          </button>
                        )}
                      </div>

                      {sectionJobs.length === 0 ? (
                        <p style={{ color: "#94a3b8", fontStyle: "italic", fontSize: "0.9rem", padding: "12px 0" }}>
                          No jobs matching current search/portal filters in this experience tier.
                        </p>
                      ) : (
                        <div className="jobs-list-container">
                          {sectionJobs.map((job) => (
                            <JobCard
                              key={job.id}
                              job={job}
                              onApplyClick={handleOpenApplyModal}
                              onPreviewFrame={handlePreviewInFrame}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : viewMode === "split" ? (
              /* Split View: Left List + Right In-Frame Portal */
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr", gap: "20px", alignItems: "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxHeight: "800px", overflowY: "auto", paddingRight: "6px" }}>
                  {sortedJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onApplyClick={handleOpenApplyModal}
                      onPreviewFrame={(j) => setSelectedFrameJob(j)}
                    />
                  ))}
                </div>

                <div style={{ position: "sticky", top: "20px" }}>
                  <LivePortalFrame
                    initialJob={selectedFrameJob || sortedJobs[0]}
                    isEmbedded={true}
                  />
                </div>
              </div>
            ) : (
              /* Classic Grid View */
              <div className="jobs-list-container">
                {sortedJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onApplyClick={handleOpenApplyModal}
                    onPreviewFrame={handlePreviewInFrame}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Apply Modal popup */}
      {selectedJobId && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Apply for {jobs.find((j) => j.id === selectedJobId)?.title}</h3>
              <span className="modal-close-btn" onClick={() => setSelectedJobId(null)}>
                &times;
              </span>
            </div>

            {applySuccess ? (
              <div className="modal-body">
                <div className="alert alert-success">{applySuccess}</div>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit}>
                <div className="modal-body">
                  {modalError && <div className="alert alert-danger">{modalError}</div>}
                  <div style={{ marginBottom: "16px", backgroundColor: "#f8fafc", padding: "12px", borderRadius: "8px", border: "1px solid var(--border-color)", fontSize: "0.85rem" }}>
                    Applying as <strong>{user?.name}</strong> ({user?.email})
                  </div>

                  <div className="form-group">
                    <label htmlFor="resumeLink">Resume Link (URL)</label>
                    <input
                      id="resumeLink"
                      type="url"
                      className="form-control"
                      placeholder="https://drive.google.com/..."
                      value={resumeLink}
                      onChange={(e) => setResumeLink(e.target.value)}
                      required
                    />
                    <small style={{ color: "var(--text-muted)", marginTop: "4px", display: "block" }}>
                      Provide a link to your online resume (Google Drive, Dropbox, LinkedIn, etc.)
                    </small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="coverLetter">Cover Letter / Note to Recruiter (Optional)</label>
                    <textarea
                      id="coverLetter"
                      className="form-control"
                      rows="4"
                      placeholder="Explain why you are a good fit for this role..."
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedJobId(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {/* In-Frame Live Portal Modal */}
      {showFrameModal && selectedFrameJob && (
        <div className="modal-overlay" style={{ zIndex: 9999 }}>
          <div style={{ maxWidth: "1200px", width: "95%", maxHeight: "90vh", overflow: "hidden", borderRadius: "16px", background: "white" }}>
            <LivePortalFrame
              initialJob={selectedFrameJob}
              onClose={() => setShowFrameModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Jobs;
