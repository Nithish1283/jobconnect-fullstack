import React from "react";
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function CompanyCard({ company }) {
  const { jobs } = useJobs();
  const openJobsCount = jobs.filter((job) => job.companyId === company.id).length;

  return (
    <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
        <div style={{
          width: "48px",
          height: "48px",
          borderRadius: "8px",
          backgroundColor: "#f1f5f9",
          border: "1px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          justify: "center",
          alignContent: "center",
          justifyContent: "center",
          fontSize: "1.25rem",
          fontWeight: "800",
          color: "var(--primary-color)",
          flexShrink: 0
        }}>
          {company.logo || company.name.charAt(0)}
        </div>
        <div>
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "2px" }}>
            {company.name}
          </h4>
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>
            📍 {company.location}
          </span>
        </div>
      </div>

      <p style={{
        fontSize: "0.875rem",
        color: "var(--text-muted)",
        lineHeight: 1.6,
        marginBottom: "20px",
        flexGrow: 1
      }}>
        {company.description.length > 120
          ? `${company.description.substring(0, 117)}...`
          : company.description}
      </p>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderTop: "1px solid var(--border-color)",
        paddingTop: "16px",
        marginTop: "auto"
      }}>
        <span className="badge badge-primary">
          {openJobsCount} {openJobsCount === 1 ? "Open Job" : "Open Jobs"}
        </span>
        
        <Link
          to={`/jobs?keyword=${encodeURIComponent(company.name)}`}
          className="btn btn-secondary btn-small"
          style={{ fontWeight: 600 }}
        >
          View Jobs
        </Link>
      </div>
    </div>
  );
}

export default CompanyCard;
