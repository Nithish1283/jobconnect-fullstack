import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useJobs } from "../context/JobContext";

function Dashboard() {
  const { user } = useAuth();
  const {
    jobs,
    applications,
    savedJobs,
    postJob,
    deleteJob,
    updateApplicationStatus,
  } = useJobs();
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // Employer - Post Job Form State
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [jobCategory, setJobCategory] = useState("tech");
  const [jobType, setJobType] = useState("Full-time");
  const [jobExperience, setJobExperience] = useState("Mid Level");
  const [jobSalary, setJobSalary] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobRequirements, setJobRequirements] = useState("");
  const [jobResponsibilities, setJobResponsibilities] = useState("");
  const [jobExternalUrl, setJobExternalUrl] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Employer - Cover Letter Modal State
  const [activeCoverLetter, setActiveCoverLetter] = useState(null);

  if (!user) return null;

  const isCandidate = user.role === "candidate";

  // --- CANDIDATE STATISTICS & DATA ---
  const candApps = applications.filter((app) => app.userId === user.id);
  const activeAppsCount = candApps.filter((app) => app.status === "Pending" || app.status === "Shortlisted").length;
  const acceptedAppsCount = candApps.filter((app) => app.status === "Accepted").length;
  const savedJobsCount = savedJobs.length;

  const recentApplications = candApps.slice(0, 3);
  
  // Recommend jobs based on candidate profile skills
  const candidateSkills = user.profile?.skills || [];
  const recommendedJobs = jobs
    .filter((job) => {
      // Don't recommend jobs already applied to
      const alreadyApplied = candApps.some((app) => app.jobId === job.id);
      if (alreadyApplied) return false;

      if (candidateSkills.length === 0) return true; // fallback to all
      return job.skills.some((skill) =>
        candidateSkills.some((candSkill) => candSkill.toLowerCase() === skill.toLowerCase())
      );
    })
    .slice(0, 3);

  // --- EMPLOYER STATISTICS & DATA ---
  const empJobs = jobs.filter((job) => job.companyId === user.id);
  const empApps = applications.filter((app) => app.companyId === user.id);
  const shortlistedAppsCount = empApps.filter((app) => app.status === "Shortlisted").length;
  const totalAppsCount = empApps.length;

  // Handle post job submit
  const handlePostJobSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!jobTitle || !jobSalary || !jobLocation || !jobDescription) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const jobData = {
      title: jobTitle,
      category: jobCategory,
      type: jobType,
      experience: jobExperience,
      salary: jobSalary,
      location: jobLocation,
      description: jobDescription,
      requirements: jobRequirements.split(",").map((r) => r.trim()).filter((r) => r.length > 0),
      responsibilities: jobResponsibilities.split(",").map((r) => r.trim()).filter((r) => r.length > 0),
      externalUrl: jobExternalUrl || null,
    };

    const res = await postJob(jobData);
    if (res.success) {
      setFormSuccess("Job posting published successfully!");
      // Reset fields
      setJobTitle("");
      setJobCategory("tech");
      setJobType("Full-time");
      setJobExperience("Mid Level");
      setJobSalary("");
      setJobLocation("");
      setJobDescription("");
      setJobRequirements("");
      setJobResponsibilities("");
      setJobExternalUrl("");

      setTimeout(() => {
        setShowPostJobModal(false);
        setFormSuccess("");
      }, 1500);
    } else {
      setFormError(res.message || "Failed to publish job posting.");
    }
  };

  // Handle delete job listing
  const handleDeleteJob = async (jobId, title) => {
    if (window.confirm(`Are you sure you want to delete the job listing: "${title}"?`)) {
      const res = await deleteJob(jobId);
      if (res.success) {
        alert("Job listing deleted successfully!");
      } else {
        alert(res.message || "Failed to delete job.");
      }
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Pending":
        return "badge-warning";
      case "Shortlisted":
        return "badge-primary";
      case "Accepted":
        return "badge-success";
      case "Rejected":
        return "badge-danger";
      default:
        return "badge-muted";
    }
  };

  return (
    <div className="container dashboard-wrapper">
      
      {/* Header Block */}
      <div className="dashboard-header-block">
        <div className="dashboard-welcome">
          <h1>
            {isCandidate ? `Hello, ${user.name}` : `Dashboard - ${user.profile?.companyName || user.name}`}
          </h1>
          <p>
            {isCandidate
              ? "Here is a summary of your job search progress, saved bookmarks, and recommendations."
              : "Overview of your published job listings and candidate applications."}
          </p>
        </div>

        {!isCandidate && (
          <button className="btn btn-primary" onClick={() => setShowPostJobModal(true)}>
            ➕ Post a New Job
          </button>
        )}
      </div>

      {/* --- CANDIDATE DASHBOARD --- */}
      {isCandidate && (
        <>
          {/* Stats Widgets */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon-wrapper blue">📨</div>
              <div>
                <div className="stat-info-title">Total Applied</div>
                <div className="stat-info-value">{candApps.length}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper cyan">⚡</div>
              <div>
                <div className="stat-info-title">Active Applications</div>
                <div className="stat-info-value">{activeAppsCount}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper yellow">🔖</div>
              <div>
                <div className="stat-info-title">Saved Jobs</div>
                <div className="stat-info-value">{savedJobsCount}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper green">🎉</div>
              <div>
                <div className="stat-info-title">Offers Accepted</div>
                <div className="stat-info-value">{acceptedAppsCount}</div>
              </div>
            </div>
          </div>

          {/* Core Panels Grid */}
          <div className="dashboard-panels-grid">
            {/* Left Panel: Recent Applications */}
            <div className="panel-card">
              <div className="panel-header">
                <h3>Recent Applications</h3>
                <Link to="/applications" className="panel-header-action">
                  View All &rarr;
                </Link>
              </div>
              <div className="panel-body" style={{ padding: 0 }}>
                {recentApplications.length === 0 ? (
                  <div style={{ padding: "40px 24px", textAlign: "center", color: "var(--text-muted)" }}>
                    You haven't applied to any jobs yet.
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Job Role</th>
                          <th>Company</th>
                          <th>Applied Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentApplications.map((app) => (
                          <tr key={app.id}>
                            <td style={{ fontWeight: 700 }}>
                              <Link to={`/jobs/${app.jobId}`}>{app.jobTitle}</Link>
                            </td>
                            <td>{app.companyName}</td>
                            <td>{app.appliedDate}</td>
                            <td>
                              <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                                {app.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Recommended Jobs */}
            <div className="panel-card">
              <div className="panel-header">
                <h3>Recommended for You</h3>
                <Link to="/jobs" className="panel-header-action">
                  Explore More
                </Link>
              </div>
              <div className="panel-body" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {recommendedJobs.length === 0 ? (
                  <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "20px 0" }}>
                    No specific matches found. Complete your profile skills to get tailored suggestions.
                  </div>
                ) : (
                  recommendedJobs.map((job) => (
                    <div
                      key={job.id}
                      style={{
                        padding: "16px",
                        border: "1px solid var(--border-color)",
                        borderRadius: "8px",
                        backgroundColor: "#f8fafc",
                      }}
                    >
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "4px" }}>
                        <Link to={`/jobs/${job.id}`} style={{ hover: { color: "var(--primary-color)" } }}>
                          {job.title}
                        </Link>
                      </h4>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "8px" }}>
                        {job.company} &bull; {job.location}
                      </p>
                      <div className="flex-between">
                        <span style={{ fontSize: "0.8rem", fontWeight: "bold", color: "var(--primary-color)" }}>
                          {job.salary}
                        </span>
                        <Link to={`/jobs/${job.id}`} className="btn btn-secondary btn-small" style={{ fontSize: "0.75rem", padding: "4px 8px" }}>
                          View
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* --- EMPLOYER DASHBOARD --- */}
      {!isCandidate && (
        <>
          {/* Stats Widgets */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon-wrapper blue">📁</div>
              <div>
                <div className="stat-info-title">Jobs Posted</div>
                <div className="stat-info-value">{empJobs.length}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper cyan">👥</div>
              <div>
                <div className="stat-info-title">Applications Received</div>
                <div className="stat-info-value">{totalAppsCount}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper yellow">⭐</div>
              <div>
                <div className="stat-info-title">Shortlisted Candidates</div>
                <div className="stat-info-value">{shortlistedAppsCount}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper green">⚡</div>
              <div>
                <div className="stat-info-title">Open Positions</div>
                <div className="stat-info-value">{empJobs.length}</div>
              </div>
            </div>
          </div>

          {/* Core Panels Grid */}
          <div className="dashboard-panels-grid">
            {/* Left Panel: Manage Applications */}
            <div className="panel-card">
              <div className="panel-header">
                <h3>Manage Candidate Applications</h3>
              </div>
              <div className="panel-body" style={{ padding: 0 }}>
                {empApps.length === 0 ? (
                  <div style={{ padding: "40px 24px", textAlign: "center", color: "var(--text-muted)" }}>
                    No applications received for your jobs yet.
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Candidate</th>
                          <th>Applied Role</th>
                          <th>Details</th>
                          <th>Status</th>
                          <th style={{ textAlign: "right" }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {empApps.map((app) => (
                          <tr key={app.id}>
                            <td>
                              <div>
                                <div style={{ fontWeight: 700, color: "var(--text-main)" }}>{app.userName}</div>
                                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{app.userEmail}</div>
                              </div>
                            </td>
                            <td style={{ fontWeight: 600 }}>
                              <Link to={`/jobs/${app.jobId}`}>{app.jobTitle}</Link>
                            </td>
                            <td>
                              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                {app.resumeLink && (
                                  <a
                                    href={app.resumeLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ fontSize: "0.8rem", color: "var(--primary-color)", fontWeight: "bold" }}
                                  >
                                    📄 View Resume
                                  </a>
                                )}
                                {app.coverLetter && (
                                  <button
                                    onClick={() => setActiveCoverLetter(app)}
                                    style={{ fontSize: "0.8rem", color: "var(--secondary-color)", textAlign: "left", fontWeight: "bold" }}
                                  >
                                    💬 View Cover Letter
                                  </button>
                                )}
                              </div>
                            </td>
                            <td>
                              <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                                {app.status}
                              </span>
                            </td>
                            <td style={{ textAlign: "right" }}>
                              <div className="action-buttons-flex" style={{ justifyContent: "flex-end" }}>
                                <button
                                  className="btn btn-secondary btn-small"
                                  style={{ padding: "4px 8px", fontSize: "0.75rem", borderColor: "var(--primary-color)", color: "var(--primary-color)" }}
                                  onClick={() => updateApplicationStatus(app.id, "Shortlisted")}
                                  disabled={app.status === "Shortlisted"}
                                >
                                  Shortlist
                                </button>
                                <button
                                  className="btn btn-primary btn-small"
                                  style={{ padding: "4px 8px", fontSize: "0.75rem", backgroundColor: "var(--success-color)" }}
                                  onClick={() => updateApplicationStatus(app.id, "Accepted")}
                                  disabled={app.status === "Accepted"}
                                >
                                  Accept
                                </button>
                                <button
                                  className="btn btn-danger btn-small"
                                  style={{ padding: "4px 8px", fontSize: "0.75rem" }}
                                  onClick={() => updateApplicationStatus(app.id, "Rejected")}
                                  disabled={app.status === "Rejected"}
                                >
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Active Job Listings */}
            <div className="panel-card">
              <div className="panel-header">
                <h3>My Active Postings</h3>
              </div>
              <div className="panel-body" style={{ padding: "24px" }}>
                {empJobs.length === 0 ? (
                  <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "20px 0" }}>
                    No jobs posted yet. Click "Post a New Job" to begin.
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {empJobs.map((job) => {
                      const jobAppCount = applications.filter((app) => app.jobId === job.id).length;
                      return (
                        <div
                          key={job.id}
                          className="employer-job-item"
                        >
                          <div className="employer-job-info">
                            <h4>
                              <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                            </h4>
                            <p>📍 {job.location} &bull; {job.type}</p>
                          </div>
                          <div className="employer-job-stats" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <span className="badge badge-primary">
                              {jobAppCount} {jobAppCount === 1 ? "applicant" : "applicants"}
                            </span>
                            <button
                              className="btn btn-secondary btn-small"
                              style={{ padding: "6px 10px", backgroundColor: "#fee2e2", color: "#ef4444", border: "1px solid #fecaca", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "600", transition: "background-color 0.2s" }}
                              onClick={() => handleDeleteJob(job.id, job.title)}
                              title="Delete Job Listing"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* --- POST JOB MODAL POPUP --- */}
      {showPostJobModal && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ maxWidth: "650px" }}>
            <div className="modal-header">
              <h3>Post a New Job Opening</h3>
              <span className="modal-close-btn" onClick={() => setShowPostJobModal(false)}>
                &times;
              </span>
            </div>

            <form onSubmit={handlePostJobSubmit}>
              <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                {formError && <div className="alert alert-danger">{formError}</div>}
                {formSuccess && <div className="alert alert-success">{formSuccess}</div>}

                <div className="form-group">
                  <label htmlFor="jobTitle">Job Title *</label>
                  <input
                    id="jobTitle"
                    type="text"
                    className="form-control"
                    placeholder="e.g. Senior Frontend Engineer"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="jobCategory">Category *</label>
                    <select
                      id="jobCategory"
                      className="form-control"
                      value={jobCategory}
                      onChange={(e) => setJobCategory(e.target.value)}
                      required
                    >
                      <option value="tech">Technology & IT</option>
                      <option value="design">Design & Creative</option>
                      <option value="marketing">Sales & Marketing</option>
                      <option value="finance">Finance & Accounting</option>
                      <option value="healthcare">Healthcare & Medical</option>
                      <option value="support">Customer Support</option>
                      <option value="hr">Human Resources</option>
                      <option value="product">Product Management</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="jobType">Job Type *</label>
                    <select
                      id="jobType"
                      className="form-control"
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value)}
                      required
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="jobExperience">Experience Level *</label>
                    <select
                      id="jobExperience"
                      className="form-control"
                      value={jobExperience}
                      onChange={(e) => setJobExperience(e.target.value)}
                      required
                    >
                      <option value="Entry Level">Entry Level</option>
                      <option value="Mid Level">Mid Level</option>
                      <option value="Senior">Senior</option>
                      <option value="Lead">Lead</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="jobSalary">Salary Range *</label>
                    <input
                      id="jobSalary"
                      type="text"
                      className="form-control"
                      placeholder="e.g. ₹10,00,000 - ₹12,00,000 or ₹600/hr"
                      value={jobSalary}
                      onChange={(e) => setJobSalary(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="jobLocation">Location *</label>
                  <input
                    id="jobLocation"
                    type="text"
                    className="form-control"
                    placeholder="e.g. Bengaluru, India or Remote"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="jobDescription">Job Description *</label>
                  <textarea
                    id="jobDescription"
                    className="form-control"
                    rows="4"
                    placeholder="Provide a detailed overview of the role..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="jobRequirements">Key Requirements (comma-separated)</label>
                  <textarea
                    id="jobRequirements"
                    className="form-control"
                    rows="3"
                    placeholder="e.g. 3+ years experience, Proficient in React, Excellent communication skills"
                    value={jobRequirements}
                    onChange={(e) => setJobRequirements(e.target.value)}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="jobResponsibilities">Key Responsibilities (comma-separated)</label>
                  <textarea
                    id="jobResponsibilities"
                    className="form-control"
                    rows="3"
                    placeholder="e.g. Write clean modular code, Mentor junior devs, Coordinate with UX team"
                    value={jobResponsibilities}
                    onChange={(e) => setJobResponsibilities(e.target.value)}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="jobExternalUrl">External Application URL (Optional)</label>
                  <input
                    id="jobExternalUrl"
                    type="url"
                    className="form-control"
                    placeholder="e.g. https://www.linkedin.com/jobs/view/... or company careers page"
                    value={jobExternalUrl}
                    onChange={(e) => setJobExternalUrl(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowPostJobModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Publish Job Posting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- VIEW COVER LETTER MODAL --- */}
      {activeCoverLetter && (
        <div className="modal-overlay" style={{ zIndex: 1100 }}>
          <div className="modal-card">
            <div className="modal-header">
              <h3>Cover Letter: {activeCoverLetter.userName}</h3>
              <span className="modal-close-btn" onClick={() => setActiveCoverLetter(null)}>
                &times;
              </span>
            </div>
            <div className="modal-body">
              <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "8px", border: "1px solid var(--border-color)", whiteSpace: "pre-wrap", fontSize: "0.95rem", lineHeight: 1.6 }}>
                {activeCoverLetter.coverLetter || "No cover letter provided."}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setActiveCoverLetter(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
