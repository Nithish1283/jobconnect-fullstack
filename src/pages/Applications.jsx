import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useJobs } from "../context/JobContext";

function Applications() {
  const { user } = useAuth();
  const { applications } = useJobs();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role !== "candidate") {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  if (!user || user.role !== "candidate") return null;

  // Filter applications for current user
  const userApplications = applications.filter((app) => app.userId === user.id);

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
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--text-main)", marginBottom: "8px" }}>
          My Applications
        </h1>
        <p style={{ color: "var(--text-muted)" }}>
          Track the status of your submitted job applications.
        </p>
      </div>

      {userApplications.length === 0 ? (
        <div className="jobs-empty-state">
          <div className="empty-icon">📨</div>
          <h3 className="empty-title">No applications submitted</h3>
          <p className="empty-subtitle">
            You haven't applied for any jobs yet. Start exploring and apply to openings that match your skills.
          </p>
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="panel-card">
          <div className="panel-body" style={{ padding: 0 }}>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Job Details</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {userApplications.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <Link to={`/jobs/${app.jobId}`} style={{ fontWeight: 700, color: "var(--text-main)", hover: { color: "var(--primary-color)" } }}>
                          {app.jobTitle}
                        </Link>
                      </td>
                      <td>
                        <span style={{ fontWeight: 500, color: "var(--text-muted)" }}>
                          {app.companyName}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                          📍 {app.location} &bull; 💼 {app.type} &bull; 💰 {app.salary}
                        </div>
                      </td>
                      <td>
                        <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                          {app.appliedDate}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <Link to={`/jobs/${app.jobId}`} className="btn btn-secondary btn-small" style={{ fontWeight: 600 }}>
                          View Posting
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications;
