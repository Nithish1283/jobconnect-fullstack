import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useJobs } from "../context/JobContext";
import JobCard from "../components/JobCard";

function SavedJobs() {
  const { user } = useAuth();
  const { jobs, savedJobs } = useJobs();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role !== "candidate") {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  if (!user || user.role !== "candidate") return null;

  // Filter jobs that are saved
  const savedJobList = jobs.filter((job) => savedJobs.includes(job.id));

  return (
    <div className="container dashboard-wrapper">
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--text-main)", marginBottom: "8px" }}>
          Saved Jobs
        </h1>
        <p style={{ color: "var(--text-muted)" }}>
          Browse and manage the job postings you bookmarked for later.
        </p>
      </div>

      {savedJobList.length === 0 ? (
        <div className="jobs-empty-state">
          <div className="empty-icon">🔖</div>
          <h3 className="empty-title">No saved jobs</h3>
          <p className="empty-subtitle">
            You haven't bookmarked any jobs yet. Check out the explore section to find interesting openings.
          </p>
          <Link to="/jobs" className="btn btn-primary">
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="jobs-grid">
          {savedJobList.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedJobs;
