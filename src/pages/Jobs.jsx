import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useAuth } from "../context/AuthContext";
import SearchBar from "../components/SearchBar";
import JobFilter from "../components/JobFilter";
import JobCard from "../components/JobCard";
import { validateUrl } from "../utils/validation";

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

    return true;
  });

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
      {/* Header Search Banner */}
      <section className="jobs-search-header">
        <div className="container">
          <SearchBar onSearch={handleSearchSubmit} initialFilters={searchFilters} />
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
            <div className="jobs-feed-header">
              <div className="results-count">
                We found <span>{sortedJobs.length}</span>{" "}
                {sortedJobs.length === 1 ? "job posting" : "job postings"}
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
                  Try adjusting your keywords, expanding your location settings, or resetting your filter criteria.
                </p>
                <button className="btn btn-primary" onClick={handleResetFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="jobs-list-container">
                {sortedJobs.map((job) => (
                  <JobCard key={job.id} job={job} onApplyClick={handleOpenApplyModal} />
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
    </div>
  );
}

export default Jobs;
