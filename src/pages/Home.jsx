import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useAuth } from "../context/AuthContext";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";

function Home() {
  const { user } = useAuth();
  const { jobs, categories } = useJobs();
  const navigate = useNavigate();

  // Search Submit Handler
  const handleSearchSubmit = (filters) => {
    const params = new URLSearchParams();
    if (filters.keyword) params.set("keyword", filters.keyword);
    if (filters.location) params.set("location", filters.location);
    if (filters.category) params.set("category", filters.category);
    navigate(`/jobs?${params.toString()}`);
  };

  // Click Category Card
  const handleCategoryClick = (categoryId) => {
    navigate(`/jobs?category=${categoryId}`);
  };

  // Get Featured Jobs (first 3 postings)
  const featuredJobs = jobs.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            Integrated with Naukri, Foundit, LinkedIn & 50+ Corporate Career Sites
          </div>
          
          <h1 className="hero-title">
            Find the Job That Fits <span>Your Life</span>
          </h1>
          
          <p className="hero-subtitle">
            Search, apply, and land your dream job with JobConnect. Unified live meta-aggregator connecting all major job portals and corporate career sites in one frame.
          </p>

          <SearchBar onSearch={handleSearchSubmit} />
        </div>
      </section>

      {/* Live Multi-Portal Meta Hub Banner */}
      <section style={{ padding: "0 20px", marginTop: "-30px", marginBottom: "20px", position: "relative", zIndex: 10 }}>
        <div className="container" style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
          borderRadius: "var(--radius-lg)",
          padding: "24px 32px",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
          boxShadow: "0 10px 25px -5px rgba(49, 46, 129, 0.3)"
        }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.15)", padding: "4px 10px", borderRadius: "12px", fontSize: "0.75rem", fontWeight: "700", color: "#a5b4fc", marginBottom: "8px" }}>
              <span className="pulse-dot" style={{ width: "6px", height: "6px", backgroundColor: "#10b981" }}></span>
              NEW: ALL SITES IN ONE FRAME
            </div>
            <h3 style={{ fontSize: "1.35rem", fontWeight: "800", color: "#ffffff", marginBottom: "4px" }}>
              Live Multi-Portal Job Hub: Naukri, Foundit, LinkedIn & 50+ MNCs
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#c7d2fe", maxWidth: "700px" }}>
              Don't switch between 10 browser tabs. Search, compare, and apply to live openings across all major portals inside one unified interactive frame.
            </p>
          </div>
          <Link
            to="/live-portal"
            className="btn"
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              color: "white",
              padding: "12px 24px",
              fontWeight: "700",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            Launch Live Portal Frame 🚀
          </Link>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="categories-section section-padding">
        <div className="container">
          <div className="section-title-wrapper">
            <h2 className="section-title">Popular Job Categories</h2>
            <p className="section-subtitle">
              Explore thousands of job opportunities across high-growth, high-demand industries.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`category-card ${cat.id}`}
                onClick={() => handleCategoryClick(cat.id)}
              >
                <div className="category-icon">{cat.icon}</div>
                <h3 className="category-name">{cat.name}</h3>
                <span className="category-count">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-jobs-section section-padding">
        <div className="container">
          <div className="section-title-wrapper">
            <h2 className="section-title">Featured Jobs of the Week</h2>
            <p className="section-subtitle">
              Check out the latest hand-picked high-quality opportunities from our enterprise partners.
            </p>
          </div>

          <div className="jobs-grid">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="jobs-view-all">
            <Link to="/jobs" className="btn btn-outline btn-large">
              Browse All Job Openings
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section depending on Auth */}
      <section className="cta-section">
        <div className="container cta-content">
          {!user ? (
            <>
              <h2 className="cta-title">Start Building Your Future Career Today</h2>
              <p className="cta-subtitle">
                Create a candidate profile to apply for jobs or open an employer account to post openings.
              </p>
              <div className="cta-buttons">
                <Link to="/register?role=candidate" className="btn btn-secondary btn-large">
                  Find a Job
                </Link>
                <Link to="/register?role=employer" className="btn btn-primary btn-large">
                  Post a Job
                </Link>
              </div>
            </>
          ) : user.role === "candidate" ? (
            <>
              <h2 className="cta-title">Keep Your Resume and Profile Updated</h2>
              <p className="cta-subtitle">
                Let recruiters know your latest skill set. Stand out with a complete portfolio description.
              </p>
              <div className="cta-buttons">
                <Link to="/profile" className="btn btn-primary btn-large">
                  Update My Profile
                </Link>
                <Link to="/jobs" className="btn btn-secondary btn-large">
                  Browse Openings
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2 className="cta-title">Looking for High-Quality Talent?</h2>
              <p className="cta-subtitle">
                Post detailed jobs with required skills and manage candidate responses directly on your dashboard.
              </p>
              <div className="cta-buttons">
                <Link to="/dashboard" className="btn btn-primary btn-large">
                  Go to Employer Dashboard
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;