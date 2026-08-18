import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useAuth } from "../context/AuthContext";

function JobCard({ job, onApplyClick }) {
  const { user } = useAuth();
  const { savedJobs, saveJob, unsaveJob, applications } = useJobs();
  const navigate = useNavigate();

  const isSaved = savedJobs.includes(job.id);
  const isApplied = applications.some((app) => app.jobId === job.id && app.userId === user?.id);

  const handleSaveToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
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

  const handleApplyClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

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

    if (onApplyClick) {
      onApplyClick(job.id);
    } else {
      navigate(`/jobs/${job.id}`);
    }
  };

  // Get initial letters of company name for default logo
  const logoText = job.company
    ? job.company.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase()
    : "JB";

  const handleCardClick = () => {
    if (job.externalUrl) {
      window.open(job.externalUrl, "_blank");
    } else {
      navigate(`/jobs/${job.id}`);
    }
  };

  return (
    <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px", cursor: "pointer" }} onClick={handleCardClick}>
      <div className="flex-between">
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <div style={{
            width: "44px",
            height: "44px",
            borderRadius: "8px",
            backgroundColor: "#f1f5f9",
            border: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "800",
            fontSize: "1.1rem",
            color: "var(--primary-color)"
          }}>
            {logoText}
          </div>
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "2px" }} onClick={(e) => e.stopPropagation()}>
              {job.externalUrl ? (
                <a href={job.externalUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-main)", textDecoration: "none" }}>
                  {job.title}
                </a>
              ) : (
                <Link to={`/jobs/${job.id}`} style={{ hover: { color: "var(--primary-color)" } }}>
                  {job.title}
                </Link>
              )}
            </h4>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500, display: "flex", gap: "8px", alignItems: "center" }}>
              {job.company}
              {job.externalUrl && (
                <span style={{
                  fontSize: "0.7rem",
                  backgroundColor: "#e0f2fe",
                  color: "#0369a1",
                  padding: "1px 8px",
                  borderRadius: "12px",
                  fontWeight: "600",
                  border: "1px solid #bae6fd"
                }}>
                  {getExternalSiteName(job.externalUrl)}
                </span>
              )}
            </p>
          </div>
        </div>
        
        {user?.role !== "employer" && (
          <button
            className={`save-btn ${isSaved ? "saved" : ""}`}
            onClick={handleSaveToggle}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid var(--border-color)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
              backgroundColor: isSaved ? "#fef2f2" : "white",
              color: isSaved ? "var(--danger-color)" : "var(--text-light)",
              borderColor: isSaved ? "#fca5a5" : "var(--border-color)",
              transition: "all var(--transition-fast)"
            }}
          >
            {isSaved ? "♥" : "♡"}
          </button>
        )}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          📍 {job.location}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          💼 {job.type}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          👨‍💻 {job.experience}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--primary-color)", fontWeight: "bold" }}>
          💰 {job.salary}
        </span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {job.skills.map((skill) => (
          <span key={skill} className="badge badge-muted" style={{ fontSize: "0.7rem", padding: "2px 8px" }}>
            {skill}
          </span>
        ))}
      </div>

      <div style={{
        display: "flex",
        gap: "12px",
        borderTop: "1px solid var(--border-color)",
        paddingTop: "16px",
        marginTop: "4px"
      }}>
        {!job.externalUrl && (
          <Link
            to={`/jobs/${job.id}`}
            className="btn btn-secondary btn-small"
            style={{ flex: 1, textAlign: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            Details
          </Link>
        )}
        {user?.role !== "employer" && (
          <button
            className={`btn btn-small ${isApplied && !job.externalUrl ? "btn-secondary" : "btn-primary"}`}
            style={{ flex: 1 }}
            disabled={isApplied && !job.externalUrl}
            onClick={handleApplyClick}
          >
            {isApplied && !job.externalUrl 
              ? "Applied" 
              : job.externalUrl 
                ? `Apply on ${getExternalSiteName(job.externalUrl)} ↗` 
                : "Apply Now"}
          </button>
        )}
      </div>
    </div>
  );
}

export default JobCard;