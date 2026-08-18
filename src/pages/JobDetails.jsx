import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useAuth } from "../context/AuthContext";
import JobCard from "../components/JobCard";
import { validateUrl } from "../utils/validation";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { jobs, companies, savedJobs, saveJob, unsaveJob, applications, applyJob } = useJobs();

  // Find job
  const job = jobs.find((j) => j.id === id);

  // Modal State
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeLink, setResumeLink] = useState(user?.profile?.resumeLink || "");
  const [modalError, setModalError] = useState("");
  const [applySuccess, setApplySuccess] = useState("");

  if (!job) {
    return (
      <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
        <h2 style={{ marginBottom: "16px" }}>Job Posting Not Found</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
          The job posting you are trying to view does not exist or has expired.
        </p>
        <Link to="/jobs" className="btn btn-primary">
          Back to Jobs List
        </Link>
      </div>
    );
  }

  // Find company
  const company = companies.find((c) => c.id === job.companyId) || {
    name: job.company,
    logo: job.company.charAt(0).toUpperCase(),
    description: "No details available.",
    industry: "Information Technology",
    location: job.location,
    website: "",
    employees: "N/A"
  };

  const isSaved = savedJobs.includes(job.id);
  const isApplied = applications.some((app) => app.jobId === job.id && app.userId === user?.id);

  // Save/Unsave Toggle
  const handleSaveToggle = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "candidate") return;

    if (isSaved) {
      unsaveJob(job.id);
    } else {
      saveJob(job.id);
    }
  };

  const getExternalSiteName = (url) => {
    if (!url) return null;
    if (url.includes("linkedin.com")) return "LinkedIn";
    if (url.includes("naukri.com")) return "Naukri";
    if (url.includes("indeed.com")) return "Indeed";
    if (url.includes("careers.google") || url.includes("careers.")) return "Company Site";
    return "External Career Site";
  };

  // Open Apply Modal or Redirect
  const handleApplyClick = () => {
    if (job.externalUrl) {
      window.open(job.externalUrl, "_blank");
      return;
    }

    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "candidate") return;
    if (isApplied) return;

    // Reset fields
    setCoverLetter("");
    setResumeLink(user.profile?.resumeLink || "");
    setModalError("");
    setApplySuccess("");
    setShowApplyModal(true);
  };

  // Submit Application
  const handleApplySubmit = async (e) => {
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

    const res = await applyJob(job.id, coverLetter, resumeLink);
    if (res.success) {
      setApplySuccess("Application submitted successfully!");
      setTimeout(() => {
        setShowApplyModal(false);
      }, 1500);
    } else {
      setModalError(res.message || "Failed to apply.");
    }
  };

  // Similar jobs: same category, up to 3 listings
  const similarJobs = jobs
    .filter((j) => j.category === job.category && j.id !== job.id)
    .slice(0, 3);

  const getInitials = (name) => {
    return name
      ? name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()
      : "TC";
  };

  return (
    <div className="container details-page-wrapper">
      <Link to="/jobs" className="back-to-jobs-btn">
        &larr; Back to Find Jobs
      </Link>

      {/* Main Header Card */}
      <div className="job-detail-header-card">
        <div className="header-card-flex">
          <div className="header-company-info">
            <div className="company-large-logo">
              {company.logo || getInitials(job.company)}
            </div>
            <div>
              <h1>{job.title}</h1>
              <span className="company-link">{job.company}</span>
              <div className="header-meta-tags">
                <span className="badge badge-primary">📍 {job.location}</span>
                <span className="badge badge-secondary">💼 {job.type}</span>
                <span className="badge badge-success">💰 {job.salary}</span>
              </div>
            </div>
          </div>

          {user?.role !== "employer" && (
            <div className="header-actions">
              <button
                className={`header-save-btn ${isSaved ? "saved" : ""}`}
                onClick={handleSaveToggle}
                title={isSaved ? "Unsave Job" : "Save Job"}
              >
                {isSaved ? "♥" : "♡"}
              </button>
              <button
                className={`btn btn-large ${isApplied && !job.externalUrl ? "btn-secondary" : "btn-primary"}`}
                disabled={isApplied && !job.externalUrl}
                onClick={handleApplyClick}
                style={{ minWidth: "220px" }}
              >
                {isApplied && !job.externalUrl 
                  ? "Applied" 
                  : job.externalUrl 
                    ? `Apply on ${getExternalSiteName(job.externalUrl)} ↗` 
                    : "Apply Now"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Split Details Columns */}
      <div className="details-columns-grid">
        {/* Left Column: Description, Requirements, Responsibilities */}
        <div className="details-main-content">
          <div className="details-section-card">
            <h3 className="details-section-title">Job Description</h3>
            <p className="details-description-text">{job.description}</p>
          </div>

          {job.requirements && job.requirements.length > 0 && (
            <div className="details-section-card">
              <h3 className="details-section-title">Requirements & Skills</h3>
              <ul className="details-bullet-list">
                {job.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          {job.responsibilities && job.responsibilities.length > 0 && (
            <div className="details-section-card">
              <h3 className="details-section-title">Key Responsibilities</h3>
              <ul className="details-bullet-list">
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Overview facts + Company Info */}
        <div className="details-sidebar-content">
          {/* Job Overview */}
          <div className="details-section-card">
            <h3 className="details-section-title">Job Overview</h3>
            <div className="overview-list">
              <div className="overview-item">
                <div className="overview-icon">🗓</div>
                <div>
                  <div className="overview-label">Date Posted</div>
                  <div className="overview-value">{job.postedDate}</div>
                </div>
              </div>
              <div className="overview-item">
                <div className="overview-icon">📍</div>
                <div>
                  <div className="overview-label">Location</div>
                  <div className="overview-value">{job.location}</div>
                </div>
              </div>
              <div className="overview-item">
                <div className="overview-icon">💼</div>
                <div>
                  <div className="overview-label">Job Type</div>
                  <div className="overview-value">{job.type}</div>
                </div>
              </div>
              <div className="overview-item">
                <div className="overview-icon">👨‍💻</div>
                <div>
                  <div className="overview-label">Experience</div>
                  <div className="overview-value">{job.experience}</div>
                </div>
              </div>
              <div className="overview-item">
                <div className="overview-icon">💰</div>
                <div>
                  <div className="overview-label">Salary Range</div>
                  <div className="overview-value">{job.salary}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Profile Details */}
          <div className="details-section-card">
            <div className="sidebar-company-header">
              <div className="sidebar-company-logo">
                {company.logo || getInitials(job.company)}
              </div>
              <div>
                <h4 className="sidebar-company-name">{company.name}</h4>
                <span className="sidebar-company-industry">{company.industry}</span>
              </div>
            </div>
            <p className="sidebar-company-description">{company.description}</p>
            <div className="sidebar-company-stats">
              <span>📍 <strong>Location:</strong> {company.location}</span>
              {company.website && (
                <span>
                  🔗 <strong>Website:</strong>{" "}
                  <a href={company.website} target="_blank" rel="noreferrer" style={{ color: "var(--primary-color)", fontWeight: "bold" }}>
                    Visit Website
                  </a>
                </span>
              )}
              <span>👥 <strong>Size:</strong> {company.employees} employees</span>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Jobs List */}
      {similarJobs.length > 0 && (
        <div className="similar-jobs-section">
          <h3 className="similar-jobs-title">Similar Jobs You Might Like</h3>
          <div className="jobs-grid">
            {similarJobs.map((simJob) => (
              <JobCard key={simJob.id} job={simJob} />
            ))}
          </div>
        </div>
      )}

      {/* Quick Apply Modal Popup */}
      {showApplyModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Apply for {job.title}</h3>
              <span className="modal-close-btn" onClick={() => setShowApplyModal(false)}>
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
                    onClick={() => setShowApplyModal(false)}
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

export default JobDetails;
