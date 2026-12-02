import { useState, useEffect, useCallback } from "react";
import { useJobs } from "../context/JobContext";
import "../styles/tools.css";

const API_ORIGIN = "http://localhost:8080";

const SQL_PRESETS = [
  {
    id: "exp-summary",
    label: "1. Jobs by Experience Tier (GROUP BY)",
    sql: "SELECT COALESCE(experience, 'Unspecified') AS experience_tier, COUNT(*) AS total_jobs FROM jobs GROUP BY experience ORDER BY total_jobs DESC",
    jpql: "SELECT j.experience, COUNT(j) FROM Job j GROUP BY j.experience",
  },
  {
    id: "portal-summary",
    label: "2. Jobs by Portal Source (Naukri, LinkedIn, etc.)",
    sql: "SELECT COALESCE(source, 'Company Careers') AS portal_source, COUNT(*) AS total_openings FROM jobs GROUP BY source ORDER BY total_openings DESC",
    jpql: "SELECT j.source, COUNT(j) FROM Job j GROUP BY j.source",
  },
  {
    id: "latest-jobs",
    label: "3. Latest 10 Jobs in MySQL",
    sql: "SELECT id, title, company, experience, type, salary, source, posted_date FROM jobs ORDER BY id DESC LIMIT 10",
    jpql: "SELECT j FROM Job j ORDER BY j.id DESC",
  },
  {
    id: "join-pipeline",
    label: "4. Relational JOIN: Applications & Jobs",
    sql: "SELECT a.id AS app_id, u.name AS candidate_name, j.title AS job_title, j.company, a.status, a.applied_date FROM applications a INNER JOIN users u ON a.candidate_id = u.id INNER JOIN jobs j ON a.job_id = j.id ORDER BY a.id DESC",
    jpql: "SELECT a FROM Application a JOIN FETCH a.job JOIN FETCH a.candidate",
  },
  {
    id: "employer-stats",
    label: "5. Employer Posting Summary (LEFT JOIN)",
    sql: "SELECT e.id, COALESCE(e.emp_company_name, e.name) AS company_name, COUNT(j.id) AS total_jobs FROM users e LEFT JOIN jobs j ON j.employer_id = e.id WHERE e.role = 'employer' GROUP BY e.id, company_name ORDER BY total_jobs DESC",
    jpql: "SELECT u.empCompanyName, COUNT(j) FROM User u LEFT JOIN Job j ON j.employer = u WHERE u.role = 'employer' GROUP BY u.id",
  },
  {
    id: "show-tables",
    label: "6. MySQL SHOW TABLES",
    sql: "SHOW TABLES",
    jpql: "EntityManager.getMetamodel().getEntities()",
  },
];

const SCHEMA_TABLES = [
  {
    tableName: "users",
    entity: "User.java (@Entity)",
    description: "Stores Candidates & Employers with profile columns and timestamps.",
    columns: [
      { name: "id", type: "BIGINT PK AUTO_INCREMENT" },
      { name: "name", type: "VARCHAR(120) NOT NULL" },
      { name: "email", type: "VARCHAR(160) UNIQUE idx_user_email" },
      { name: "password", type: "VARCHAR(255) @JsonIgnore" },
      { name: "role", type: "VARCHAR(30) INDEX idx_user_role" },
      { name: "cand_skills", type: "TEXT" },
      { name: "emp_company_name", type: "VARCHAR(255)" },
      { name: "created_at / updated_at", type: "DATETIME(6) @CreationTimestamp" },
    ],
  },
  {
    tableName: "jobs",
    entity: "Job.java (@Entity)",
    description: "Job vacancies linked to employers via @ManyToOne(employer_id).",
    columns: [
      { name: "id", type: "BIGINT PK AUTO_INCREMENT" },
      { name: "title", type: "VARCHAR(180) NOT NULL" },
      { name: "employer_id", type: "BIGINT FK -> users(id)" },
      { name: "company", type: "VARCHAR(160) NOT NULL" },
      { name: "experience", type: "VARCHAR(60) INDEX idx_job_experience" },
      { name: "type", type: "VARCHAR(60) INDEX idx_job_type" },
      { name: "source", type: "VARCHAR(60) INDEX idx_job_source" },
      { name: "skills / description", type: "TEXT" },
      { name: "external_url", type: "VARCHAR(500)" },
    ],
  },
  {
    tableName: "applications",
    entity: "Application.java (@Entity)",
    description: "Tracks candidate submissions, resumes, and recruiter decisions.",
    columns: [
      { name: "id", type: "BIGINT PK AUTO_INCREMENT" },
      { name: "job_id", type: "BIGINT FK -> jobs(id)" },
      { name: "candidate_id", type: "BIGINT FK -> users(id)" },
      { name: "resume_link", type: "VARCHAR(500) NOT NULL" },
      { name: "cover_letter", type: "TEXT" },
      { name: "status", type: "VARCHAR(40) INDEX idx_app_status" },
      { name: "applied_date", type: "VARCHAR(30)" },
    ],
  },
  {
    tableName: "saved_jobs",
    entity: "SavedJob.java (@Entity)",
    description: "Persisted candidate bookmarks with unique (job_id, candidate_id).",
    columns: [
      { name: "id", type: "BIGINT PK AUTO_INCREMENT" },
      { name: "job_id", type: "BIGINT FK -> jobs(id)" },
      { name: "candidate_id", type: "BIGINT FK -> users(id)" },
      { name: "saved_at", type: "DATETIME(6) @CreationTimestamp" },
    ],
  },
];

const API_ENDPOINTS = [
  { method: "GET", path: "/api/system/status", label: "System, MySQL & Hibernate Diagnostics" },
  { method: "GET", path: "/api/system/analytics", label: "Native SQL Analytics Aggregations" },
  { method: "GET", path: "/api/system/schema", label: "JPA / Hibernate Metamodel Schema" },
  { method: "GET", path: "/api/jobs", label: "Fetch All Jobs (Hibernate JPA)" },
  { method: "GET", path: "/api/jobs/search?experience=Entry+Level", label: "JPQL Search (Entry Level)" },
  { method: "GET", path: "/actuator/health", label: "Spring Boot Actuator Health" },
];

const SCHEMA_SQL_SNIPPET = `-- MySQL 8 DDL (backend/database/schema.sql)
CREATE DATABASE IF NOT EXISTS jobconnect CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE jobconnect;

CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(180) NOT NULL,
    employer_id BIGINT NOT NULL,
    company VARCHAR(160) NOT NULL,
    location VARCHAR(120),
    type VARCHAR(60),
    experience VARCHAR(60),
    salary VARCHAR(80),
    skills TEXT,
    description TEXT NOT NULL,
    source VARCHAR(60),
    external_url VARCHAR(500),
    PRIMARY KEY (id),
    CONSTRAINT fk_jobs_employer FOREIGN KEY (employer_id) REFERENCES users (id) ON DELETE CASCADE,
    INDEX idx_job_experience (experience),
    INDEX idx_job_source (source)
) ENGINE=InnoDB;`;

function FullStackTools() {
  const { jobs, applications, savedJobs } = useJobs();
  const [activeTab, setActiveTab] = useState("monitor");

  // Live backend status
  const [backendOnline, setBackendOnline] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);
  const [systemStatus, setSystemStatus] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [liveEntities, setLiveEntities] = useState(null);

  // SQL Workbench state
  const [selectedPreset, setSelectedPreset] = useState(SQL_PRESETS[0]);
  const [sqlInput, setSqlInput] = useState(SQL_PRESETS[0].sql);
  const [sqlResult, setSqlResult] = useState(null);
  const [sqlLoading, setSqlLoading] = useState(false);

  // API Explorer state
  const [selectedEndpoint, setSelectedEndpoint] = useState(API_ENDPOINTS[0].path);
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);

  // Clipboard copy feedback
  const [copiedId, setCopiedId] = useState("");

  const copyText = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(""), 2000);
  };

  // Probe Spring Boot + MySQL + Hibernate status
  const fetchSystemDiagnostics = useCallback(async () => {
    setStatusLoading(true);
    try {
      const [statusRes, analyticsRes, schemaRes] = await Promise.all([
        fetch(`${API_ORIGIN}/api/system/status`),
        fetch(`${API_ORIGIN}/api/system/analytics`),
        fetch(`${API_ORIGIN}/api/system/schema`),
      ]);

      if (statusRes.ok) {
        const sData = await statusRes.json();
        setSystemStatus(sData);
        setBackendOnline(true);
      } else {
        setBackendOnline(false);
      }

      if (analyticsRes.ok) {
        setAnalyticsData(await analyticsRes.json());
      }
      if (schemaRes.ok) {
        const scData = await schemaRes.json();
        setLiveEntities(scData.entities);
      }
    } catch {
      setBackendOnline(false);
      setSystemStatus(null);
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [statusRes, analyticsRes, schemaRes] = await Promise.all([
          fetch(`${API_ORIGIN}/api/system/status`),
          fetch(`${API_ORIGIN}/api/system/analytics`),
          fetch(`${API_ORIGIN}/api/system/schema`),
        ]);
        if (!active) return;
        if (statusRes.ok) {
          const sData = await statusRes.json();
          setSystemStatus(sData);
          setBackendOnline(true);
        } else {
          setBackendOnline(false);
        }
        if (analyticsRes.ok) {
          setAnalyticsData(await analyticsRes.json());
        }
        if (schemaRes.ok) {
          const scData = await schemaRes.json();
          setLiveEntities(scData.entities);
        }
      } catch {
        if (active) {
          setBackendOnline(false);
          setSystemStatus(null);
        }
      } finally {
        if (active) setStatusLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  // Offline / Local SQL simulation fallback when backend is not running
  const runOfflineSqlSimulation = (queryStr) => {
    const start = performance.now();
    const q = queryStr.toLowerCase();
    let columns;
    let rows;

    if (q.includes("show tables")) {
      columns = ["Tables_in_jobconnect"];
      rows = [
        { Tables_in_jobconnect: "applications" },
        { Tables_in_jobconnect: "jobs" },
        { Tables_in_jobconnect: "saved_jobs" },
        { Tables_in_jobconnect: "users" },
      ];
    } else if (q.includes("group by experience")) {
      const counts = {};
      jobs.forEach((j) => {
        const k = j.experience || "Unspecified";
        counts[k] = (counts[k] || 0) + 1;
      });
      columns = ["experience_tier", "total_jobs"];
      rows = Object.entries(counts).map(([k, v]) => ({ experience_tier: k, total_jobs: v }));
    } else if (q.includes("group by source")) {
      const counts = {};
      jobs.forEach((j) => {
        const k = j.source || "Company Careers";
        counts[k] = (counts[k] || 0) + 1;
      });
      columns = ["portal_source", "total_openings"];
      rows = Object.entries(counts).map(([k, v]) => ({ portal_source: k, total_openings: v }));
    } else if (q.includes("applications")) {
      columns = ["app_id", "job_id", "status", "applied_date"];
      rows = applications.length > 0
        ? applications.map((a) => ({ app_id: a.id, job_id: a.jobId, status: a.status, applied_date: a.appliedDate }))
        : [{ app_id: "demo-1", job_id: "job-1", status: "Shortlisted", applied_date: "2026-11-04" }];
    } else if (q.includes("users")) {
      columns = ["id", "company_name", "role"];
      rows = [
        { id: 1, company_name: "Google", role: "employer" },
        { id: 2, company_name: "Microsoft", role: "employer" },
        { id: 3, company_name: "Amazon", role: "employer" },
        { id: 4, company_name: "Cognizant", role: "employer" },
        { id: 5, company_name: "Infosys", role: "employer" },
      ];
    } else {
      columns = ["id", "title", "company", "experience", "type", "salary", "source"];
      rows = jobs.slice(0, 10).map((j) => ({
        id: j.id,
        title: j.title,
        company: j.company,
        experience: j.experience,
        type: j.type,
        salary: j.salary,
        source: j.source || "Company Careers",
      }));
    }

    const elapsed = Math.max(1, Math.round(performance.now() - start));
    return {
      success: true,
      mode: "Client SQL Simulator (Backend Offline)",
      executedSql: queryStr,
      rowCount: rows.length,
      executionTimeMs: elapsed,
      columns,
      rows,
    };
  };

  const handleRunSql = async (queryOverride) => {
    const targetSql = typeof queryOverride === "string" ? queryOverride : sqlInput;
    setSqlLoading(true);
    try {
      const res = await fetch(`${API_ORIGIN}/api/system/sql-query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql: targetSql }),
      });
      const data = await res.json();
      setSqlResult({
        ...data,
        mode: "Live MySQL + JdbcTemplate",
      });
    } catch {
      setSqlResult(runOfflineSqlSimulation(targetSql));
    } finally {
      setSqlLoading(false);
    }
  };

  const handleOpenSqlTab = () => {
    setActiveTab("sql");
    if (!sqlResult) {
      handleRunSql(sqlInput);
    }
  };

  const handleTestEndpoint = async (endpointPath = selectedEndpoint) => {
    setApiLoading(true);
    const start = performance.now();
    try {
      const res = await fetch(`${API_ORIGIN}${endpointPath}`);
      const elapsed = Math.round(performance.now() - start);
      const data = await res.json();
      setApiResponse({
        url: `${API_ORIGIN}${endpointPath}`,
        status: res.status,
        ok: res.ok,
        latencyMs: elapsed,
        body: data,
      });
    } catch (err) {
      setApiResponse({
        url: `${API_ORIGIN}${endpointPath}`,
        status: "OFFLINE",
        ok: false,
        latencyMs: Math.round(performance.now() - start),
        body: {
          error: "Spring Boot server is not reachable on http://localhost:8080",
          tip: "Start the backend with run_backend.bat (MySQL) or mvn spring-boot:run -Dspring-boot.run.profiles=h2",
          details: err.message,
        },
      });
    } finally {
      setApiLoading(false);
    }
  };

  // Compute fallback analytics from React state if backend is offline
  const displayExperienceAnalytics = analyticsData?.jobsByExperience || (() => {
    const map = {};
    jobs.forEach((j) => {
      const k = j.experience || "Unspecified";
      map[k] = (map[k] || 0) + 1;
    });
    return Object.entries(map).map(([label, count]) => ({ label, count }));
  })();

  const displaySourceAnalytics = analyticsData?.jobsBySource || (() => {
    const map = {};
    jobs.forEach((j) => {
      const k = j.source || "Company Careers";
      map[k] = (map[k] || 0) + 1;
    });
    return Object.entries(map).map(([label, count]) => ({ label, count }));
  })();

  return (
    <div className="tools-page">
      {/* 1. Hero Header */}
      <section className="tools-hero">
        <div className="tools-hero-badge">
          <span className={`status-dot ${backendOnline ? "online" : "offline"}`}></span>
          <span>Full Stack Developer & Database Workbench</span>
        </div>

        <h1 className="tools-hero-title">
          MySQL, SQL, Hibernate ORM & Full Stack Tools
        </h1>
        <p className="tools-hero-subtitle">
          Inspect live MySQL database connectivity, Hibernate 6 ORM metrics, HikariCP connection pools, relational table schemas, interactive SQL/JPQL queries, Swagger/OpenAPI endpoints, and Docker DevOps tooling.
        </p>

        <div className="tools-status-strip">
          <div className="status-pill">
            <span className={`status-dot ${backendOnline ? "online" : "offline"}`}></span>
            <span>
              Spring Boot API:{" "}
              {statusLoading ? "Checking..." : backendOnline ? "Connected (Port 8080)" : "Offline Fallback Mode"}
            </span>
          </div>

          <div className="status-pill">
            <span>🐬</span>
            <span>
              Database: {systemStatus?.database?.databaseProduct || "MySQL 8 (InnoDB)"}
              {systemStatus?.database?.databaseVersion ? ` v${systemStatus.database.databaseVersion}` : ""}
            </span>
          </div>

          <div className="status-pill">
            <span>🧩</span>
            <span>
              Hibernate ORM: {systemStatus?.hibernate?.hibernateVersion || "6.x (Spring Data JPA)"}
            </span>
          </div>

          <button
            onClick={fetchSystemDiagnostics}
            style={{
              marginLeft: "auto",
              background: "rgba(99, 102, 241, 0.9)",
              color: "#ffffff",
              padding: "7px 16px",
              borderRadius: "9999px",
              fontSize: "0.82rem",
              fontWeight: 700,
            }}
          >
            🔄 Refresh Live Diagnostics
          </button>
        </div>
      </section>

      {/* 2. Navigation Tabs */}
      <div className="tools-tabs">
        <button
          className={`tools-tab-btn ${activeTab === "monitor" ? "active" : ""}`}
          onClick={() => setActiveTab("monitor")}
        >
          🐬 MySQL & Hibernate Monitor
        </button>
        <button
          className={`tools-tab-btn ${activeTab === "sql" ? "active" : ""}`}
          onClick={handleOpenSqlTab}
        >
          🗄️ SQL & Schema Workbench
        </button>
        <button
          className={`tools-tab-btn ${activeTab === "api" ? "active" : ""}`}
          onClick={() => setActiveTab("api")}
        >
          ⚡ REST API & Swagger Tester
        </button>
        <button
          className={`tools-tab-btn ${activeTab === "stack" ? "active" : ""}`}
          onClick={() => setActiveTab("stack")}
        >
          🧱 Full Stack & Docker Tools
        </button>
      </div>

      {/* ================= TAB 1: MYSQL & HIBERNATE MONITOR ================= */}
      {activeTab === "monitor" && (
        <div>
          <div className="tools-metrics-grid">
            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>🗄️ JOBS TABLE</span>
                <span>@Entity Job</span>
              </div>
              <div className="tools-metric-value">
                {systemStatus?.tableCounts?.jobs ?? jobs.length}
              </div>
              <div className="tools-metric-sub">
                Indexed by experience, source, type & location
              </div>
            </div>

            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>👥 USERS TABLE</span>
                <span>@Entity User</span>
              </div>
              <div className="tools-metric-value">
                {systemStatus?.tableCounts?.users ?? 6}
              </div>
              <div className="tools-metric-sub">
                Employers & Candidates with unique email index
              </div>
            </div>

            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>📨 APPLICATIONS TABLE</span>
                <span>@Entity Application</span>
              </div>
              <div className="tools-metric-value">
                {systemStatus?.tableCounts?.applications ?? applications.length}
              </div>
              <div className="tools-metric-sub">
                Foreign keys: job_id → jobs, candidate_id → users
              </div>
            </div>

            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>🔖 SAVED_JOBS TABLE</span>
                <span>@Entity SavedJob</span>
              </div>
              <div className="tools-metric-value">
                {systemStatus?.tableCounts?.saved_jobs ?? savedJobs.length}
              </div>
              <div className="tools-metric-sub">
                Composite unique key (job_id, candidate_id)
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "20px", marginBottom: "24px" }}>
            {/* Hibernate & HikariCP Card */}
            <div className="tools-panel" style={{ marginBottom: 0 }}>
              <div className="tools-panel-header">
                <h3 className="tools-panel-title">🧩 Hibernate ORM & HikariCP Pool</h3>
                <span className="badge badge-primary">
                  {backendOnline ? "LIVE METRICS" : "CONFIGURED"}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem" }}>
                <div className="flex-between">
                  <span style={{ color: "#64748b" }}>Hibernate Version</span>
                  <strong>{systemStatus?.hibernate?.hibernateVersion || "6.3.1.Final (Spring Boot 3.2)"}</strong>
                </div>
                <div className="flex-between">
                  <span style={{ color: "#64748b" }}>SQL Dialect</span>
                  <strong>org.hibernate.dialect.MySQLDialect</strong>
                </div>
                <div className="flex-between">
                  <span style={{ color: "#64748b" }}>Connection Pool</span>
                  <strong>{systemStatus?.connectionPool?.poolName || "JobConnectHikariPool (Max: 10)"}</strong>
                </div>
                <div className="flex-between">
                  <span style={{ color: "#64748b" }}>Active / Idle Connections</span>
                  <strong>
                    {systemStatus?.connectionPool?.activeConnections ?? 0} active / {systemStatus?.connectionPool?.idleConnections ?? 2} idle
                  </strong>
                </div>
                <div className="flex-between">
                  <span style={{ color: "#64748b" }}>Hibernate Queries Executed</span>
                  <strong>{systemStatus?.hibernate?.queryExecutionCount ?? "N/A (Start backend)"}</strong>
                </div>
                <div className="flex-between">
                  <span style={{ color: "#64748b" }}>Entities Loaded / Inserted</span>
                  <strong>
                    {systemStatus?.hibernate
                      ? `${systemStatus.hibernate.entityLoadCount} loaded / ${systemStatus.hibernate.entityInsertCount} inserted`
                      : "N/A (Start backend)"}
                  </strong>
                </div>
              </div>
            </div>

            {/* Live Native SQL Analytics Card */}
            <div className="tools-panel" style={{ marginBottom: 0 }}>
              <div className="tools-panel-header">
                <h3 className="tools-panel-title">📊 SQL Group-By Distribution</h3>
                <span className="badge badge-success">
                  {backendOnline ? "MySQL Native SQL" : "Client Synced"}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <h4 style={{ fontSize: "0.82rem", color: "#64748b", marginBottom: "8px", textTransform: "uppercase" }}>
                    By Experience Tier
                  </h4>
                  {displayExperienceAnalytics.map((item) => (
                    <div key={item.label} className="flex-between" style={{ padding: "5px 0", borderBottom: "1px solid #f1f5f9", fontSize: "0.84rem" }}>
                      <span>{item.label}</span>
                      <strong style={{ color: "var(--primary-color)" }}>{item.count}</strong>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 style={{ fontSize: "0.82rem", color: "#64748b", marginBottom: "8px", textTransform: "uppercase" }}>
                    By Portal Source
                  </h4>
                  {displaySourceAnalytics.map((item) => (
                    <div key={item.label} className="flex-between" style={{ padding: "5px 0", borderBottom: "1px solid #f1f5f9", fontSize: "0.84rem" }}>
                      <span>{item.label}</span>
                      <strong style={{ color: "#059669" }}>{item.count}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {!backendOnline && (
            <div className="tools-panel" style={{ background: "#fffbeb", borderColor: "#fde68a" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#92400e", marginBottom: "6px" }}>
                ⚠️ Spring Boot + MySQL Backend is Currently Offline
              </h3>
              <p style={{ fontSize: "0.88rem", color: "#78350f", marginBottom: "12px" }}>
                You are currently viewing cached/offline data. To connect live MySQL 8 and Hibernate ORM statistics:
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <code style={{ background: "#fef3c7", padding: "6px 12px", borderRadius: "6px", fontSize: "0.82rem" }}>
                  1. setup_mysql.bat (Creates MySQL schema & seed data)
                </code>
                <code style={{ background: "#fef3c7", padding: "6px 12px", borderRadius: "6px", fontSize: "0.82rem" }}>
                  2. run_backend.bat (Starts Spring Boot on port 8080)
                </code>
                <code style={{ background: "#fef3c7", padding: "6px 12px", borderRadius: "6px", fontSize: "0.82rem" }}>
                  Or quick H2 MySQL-mode: mvn spring-boot:run -Dspring-boot.run.profiles=h2
                </code>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: SQL & SCHEMA WORKBENCH ================= */}
      {activeTab === "sql" && (
        <div>
          <div className="tools-panel">
            <div className="tools-panel-header">
              <div>
                <h3 className="tools-panel-title">🗄️ Interactive SQL & Hibernate JPQL Query Runner</h3>
                <p style={{ fontSize: "0.84rem", color: "#64748b", marginTop: "2px" }}>
                  Execute safe read-only SQL queries (SELECT, SHOW, DESCRIBE) directly against MySQL or simulate offline.
                </p>
              </div>
              <span className="badge badge-primary">
                {backendOnline ? "MySQL Live JdbcTemplate" : "Offline SQL Simulator"}
              </span>
            </div>

            <div className="sql-workbench-grid">
              {/* Left Presets */}
              <div className="sql-preset-list">
                <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", marginBottom: "4px" }}>
                  Curated SQL Queries
                </span>
                {SQL_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    className={`sql-preset-btn ${selectedPreset.id === preset.id ? "active" : ""}`}
                    onClick={() => {
                      setSelectedPreset(preset);
                      setSqlInput(preset.sql);
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Right SQL Editor & Results */}
              <div>
                <div className="sql-editor-box">
                  <div className="sql-editor-toolbar">
                    <span>🐬 MySQL Query Editor</span>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        className="btn btn-small"
                        style={{ background: "#334155", color: "#ffffff", padding: "4px 10px" }}
                        onClick={() => copyText("sql-input", sqlInput)}
                      >
                        {copiedId === "sql-input" ? "✓ Copied" : "📋 Copy SQL"}
                      </button>
                      <button
                        className="btn btn-primary btn-small"
                        style={{ padding: "4px 14px" }}
                        onClick={handleRunSql}
                        disabled={sqlLoading}
                      >
                        {sqlLoading ? "Running..." : "▶ Run SQL Query"}
                      </button>
                    </div>
                  </div>
                  <textarea
                    className="sql-textarea"
                    value={sqlInput}
                    onChange={(e) => setSqlInput(e.target.value)}
                    spellCheck={false}
                  />
                </div>

                {/* Equivalent Hibernate JPQL Box */}
                <div style={{ marginTop: "10px", padding: "10px 14px", background: "#f8fafc", border: "1px solid var(--border-color)", borderRadius: "8px", fontSize: "0.82rem" }}>
                  <strong style={{ color: "#4f46e5" }}>🧩 Equivalent Hibernate JPQL / JPA:</strong>{" "}
                  <code style={{ color: "#334155" }}>{selectedPreset.jpql}</code>
                </div>

                {/* Results Output */}
                {sqlResult && (
                  <div style={{ marginTop: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.82rem", color: "#475569", marginBottom: "8px" }}>
                      <span>
                        {sqlResult.success ? "✅ Query Succeeded" : "❌ Query Error"} •{" "}
                        <strong>{sqlResult.mode}</strong>
                      </span>
                      {sqlResult.success && (
                        <span>
                          {sqlResult.rowCount} rows returned in <strong>{sqlResult.executionTimeMs} ms</strong>
                        </span>
                      )}
                    </div>

                    {!sqlResult.success ? (
                      <div className="alert alert-danger">{sqlResult.message}</div>
                    ) : sqlResult.rows.length === 0 ? (
                      <div className="alert alert-info">Query executed cleanly — 0 rows returned.</div>
                    ) : (
                      <div className="sql-results-table-wrap">
                        <table className="sql-results-table">
                          <thead>
                            <tr>
                              {sqlResult.columns.map((col) => (
                                <th key={col}>{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sqlResult.rows.map((row, idx) => (
                              <tr key={idx}>
                                {sqlResult.columns.map((col) => (
                                  <td key={col}>
                                    {row[col] !== null && row[col] !== undefined ? String(row[col]) : "NULL"}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Schema Explorer */}
          <div className="tools-panel">
            <div className="tools-panel-header">
              <div>
                <h3 className="tools-panel-title">📐 Relational MySQL Tables & Hibernate JPA Entities</h3>
                <p style={{ fontSize: "0.84rem", color: "#64748b" }}>
                  {liveEntities
                    ? `Introspected live from Hibernate EntityManagerFactory (${liveEntities.length} mapped entities)`
                    : "Mapped tables defined in backend/database/schema.sql and com.jobconnect.model"}
                </p>
              </div>
              <button
                className="btn btn-secondary btn-small"
                onClick={() => copyText("ddl", SCHEMA_SQL_SNIPPET)}
              >
                {copiedId === "ddl" ? "✓ DDL Copied" : "📋 Copy schema.sql DDL"}
              </button>
            </div>

            <div className="schema-cards-grid">
              {SCHEMA_TABLES.map((table) => (
                <div key={table.tableName} className="schema-table-card">
                  <div className="schema-table-head">
                    <span>🗄️ {table.tableName}</span>
                    <span className="schema-entity-tag">{table.entity}</span>
                  </div>
                  <div style={{ padding: "10px 16px", fontSize: "0.78rem", color: "#64748b", background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                    {table.description}
                  </div>
                  {table.columns.map((col) => (
                    <div key={col.name} className="schema-col-row">
                      <span className="schema-col-name">{col.name}</span>
                      <span className="schema-col-type">{col.type}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: REST API & SWAGGER EXPLORER ================= */}
      {activeTab === "api" && (
        <div>
          <div className="tools-metrics-grid">
            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>📘 SWAGGER UI (OPENAPI 3)</span>
              </div>
              <p style={{ fontSize: "0.84rem", color: "#64748b", marginBottom: "14px" }}>
                Interactive API documentation for all Spring Boot controllers.
              </p>
              <a
                href={`${API_ORIGIN}/swagger-ui.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-small"
              >
                Open Swagger UI ↗
              </a>
            </div>

            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>💓 SPRING ACTUATOR</span>
              </div>
              <p style={{ fontSize: "0.84rem", color: "#64748b", marginBottom: "14px" }}>
                Production health checks, MySQL DB probe, and JVM metrics.
              </p>
              <a
                href={`${API_ORIGIN}/actuator/health`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-small"
              >
                Inspect /actuator/health ↗
              </a>
            </div>

            <div className="tools-metric-card">
              <div className="tools-metric-header">
                <span>📄 OPENAPI 3 JSON SPEC</span>
              </div>
              <p style={{ fontSize: "0.84rem", color: "#64748b", marginBottom: "14px" }}>
                Machine-readable OpenAPI schema for Postman / Insomnia import.
              </p>
              <a
                href={`${API_ORIGIN}/v3/api-docs`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-small"
              >
                View /v3/api-docs ↗
              </a>
            </div>
          </div>

          <div className="tools-panel">
            <div className="tools-panel-header">
              <h3 className="tools-panel-title">⚡ Built-in Full Stack REST API Client</h3>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
              <select
                className="form-control"
                style={{ flex: 1, minWidth: "260px" }}
                value={selectedEndpoint}
                onChange={(e) => setSelectedEndpoint(e.target.value)}
              >
                {API_ENDPOINTS.map((ep) => (
                  <option key={ep.path} value={ep.path}>
                    [{ep.method}] {ep.path} — {ep.label}
                  </option>
                ))}
              </select>

              <button
                className="btn btn-primary"
                onClick={() => handleTestEndpoint(selectedEndpoint)}
                disabled={apiLoading}
              >
                {apiLoading ? "Sending..." : "🚀 Send Request"}
              </button>
            </div>

            {apiResponse && (
              <div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "10px", fontSize: "0.84rem" }}>
                  <span className={`badge ${apiResponse.ok ? "badge-success" : "badge-danger"}`}>
                    Status: {apiResponse.status}
                  </span>
                  <span style={{ color: "#64748b" }}>Latency: <strong>{apiResponse.latencyMs} ms</strong></span>
                  <code style={{ color: "#4f46e5" }}>{apiResponse.url}</code>
                </div>
                <pre className="json-viewer">
                  {JSON.stringify(apiResponse.body, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 4: FULL STACK & DOCKER TOOLS ================= */}
      {activeTab === "stack" && (
        <div>
          <div className="stack-matrix-grid" style={{ marginBottom: "24px" }}>
            <div className="stack-card">
              <div className="stack-card-title">⚛️ Frontend Tier</div>
              <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Modern SPA built with React 19, fast HMR via Vite 8, modular CSS3, and dual-mode Context API state.
              </p>
              <div className="stack-badges-wrap">
                <span className="stack-badge">React 19</span>
                <span className="stack-badge">Vite 8</span>
                <span className="stack-badge">React Router 7</span>
                <span className="stack-badge">Context API</span>
                <span className="stack-badge">ESLint 10</span>
              </div>
            </div>

            <div className="stack-card">
              <div className="stack-card-title">☕ Backend Tier</div>
              <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Enterprise Java 17 REST API powered by Spring Boot 3.2, Validation, Actuator, and Swagger OpenAPI 3.
              </p>
              <div className="stack-badges-wrap">
                <span className="stack-badge">Java 17</span>
                <span className="stack-badge">Spring Boot 3.2</span>
                <span className="stack-badge">Spring Web MVC</span>
                <span className="stack-badge">Bean Validation</span>
                <span className="stack-badge">Spring Actuator</span>
                <span className="stack-badge">Swagger / OpenAPI 3</span>
              </div>
            </div>

            <div className="stack-card">
              <div className="stack-card-title">🧩 Hibernate ORM & Data Layer</div>
              <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Object-Relational Mapping with Hibernate 6, Spring Data JPA repositories, JPQL, Native SQL, and HikariCP.
              </p>
              <div className="stack-badges-wrap">
                <span className="stack-badge">Hibernate 6</span>
                <span className="stack-badge">Spring Data JPA</span>
                <span className="stack-badge">JPQL</span>
                <span className="stack-badge">Native SQL</span>
                <span className="stack-badge">HikariCP Pool</span>
              </div>
            </div>

            <div className="stack-card">
              <div className="stack-card-title">🐬 MySQL & SQL Tooling</div>
              <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Normalized InnoDB schema, foreign keys, composite indexes, analytical views, stored procedures, and seed SQL.
              </p>
              <div className="stack-badges-wrap">
                <span className="stack-badge">MySQL 8.0</span>
                <span className="stack-badge">schema.sql</span>
                <span className="stack-badge">seed_data.sql</span>
                <span className="stack-badge">Stored Procedures</span>
                <span className="stack-badge">SQL Views</span>
                <span className="stack-badge">H2 Dev Profile</span>
              </div>
            </div>

            <div className="stack-card">
              <div className="stack-card-title">🐳 DevOps, Docker & Scripts</div>
              <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Full stack containerization via Docker Compose (MySQL + Spring Boot + Nginx React) and Windows runners.
              </p>
              <div className="stack-badges-wrap">
                <span className="stack-badge">Docker Compose</span>
                <span className="stack-badge">Multi-stage Dockerfile</span>
                <span className="stack-badge">Apache Maven 3.9</span>
                <span className="stack-badge">setup_mysql.bat</span>
                <span className="stack-badge">run_backend.bat</span>
              </div>
            </div>
          </div>

          {/* Quick CLI Commands */}
          <div className="tools-panel">
            <div className="tools-panel-header">
              <h3 className="tools-panel-title">💻 Full Stack CLI & Docker Commands</h3>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {[
                { id: "cmd1", title: "1. Initialize MySQL Database & Tables (Windows / MySQL CLI)", cmd: "setup_mysql.bat" },
                { id: "cmd2", title: "2. Run Spring Boot + Hibernate + MySQL Backend", cmd: "run_backend.bat" },
                { id: "cmd3", title: "3. Run Spring Boot with Zero-Setup H2 (MySQL Mode)", cmd: "cd backend && mvn spring-boot:run -Dspring-boot.run.profiles=h2" },
                { id: "cmd4", title: "4. Launch Complete Full Stack via Docker Compose (MySQL + Backend + Frontend)", cmd: "docker-compose up --build" },
              ].map((item) => (
                <div key={item.id} style={{ background: "#0f172a", borderRadius: "8px", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontSize: "0.78rem", color: "#94a3b8", marginBottom: "4px" }}>{item.title}</div>
                    <code style={{ color: "#38bdf8", fontSize: "0.88rem" }}>{item.cmd}</code>
                  </div>
                  <button
                    className="btn btn-small"
                    style={{ background: "#1e293b", color: "#ffffff", border: "1px solid #334155" }}
                    onClick={() => copyText(item.id, item.cmd)}
                  >
                    {copiedId === item.id ? "✓ Copied" : "📋 Copy"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FullStackTools;
