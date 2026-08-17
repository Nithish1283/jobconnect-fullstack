import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateUrl } from "../utils/validation";

function Profile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const isCandidate = user.role === "candidate";

  // Form states
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Candidate state values
  const [candName, setCandName] = useState(user.name || "");
  const [candTitle, setCandTitle] = useState(user.profile?.title || "");
  const [candBio, setCandBio] = useState(user.profile?.bio || "");
  const [candSkills, setCandSkills] = useState((user.profile?.skills || []).join(", "));
  const [candExp, setCandExp] = useState(user.profile?.experience || "");
  const [candEdu, setCandEdu] = useState(user.profile?.education || "");
  const [candResume, setCandResume] = useState(user.profile?.resumeLink || "");

  // Employer state values
  const [empName, setEmpName] = useState(user.profile?.companyName || user.name || "");
  const [empBio, setEmpBio] = useState(user.profile?.bio || "");
  const [empWebsite, setEmpWebsite] = useState(user.profile?.website || "");
  const [empIndustry, setEmpIndustry] = useState(user.profile?.industry || "");
  const [empLocation, setEmpLocation] = useState(user.profile?.location || "");
  const [empEmployees, setEmpEmployees] = useState(user.profile?.employees || "1-10");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    let profileUpdates = {};

    if (isCandidate) {
      if (candResume && !validateUrl(candResume)) {
        setError("Please enter a valid URL for the resume link.");
        return;
      }

      profileUpdates = {
        name: candName,
        title: candTitle,
        bio: candBio,
        skills: candSkills.split(",").map((s) => s.trim()).filter((s) => s.length > 0),
        experience: candExp,
        education: candEdu,
        resumeLink: candResume,
      };
    } else {
      if (empWebsite && !validateUrl(empWebsite)) {
        setError("Please enter a valid URL for the company website.");
        return;
      }

      profileUpdates = {
        companyName: empName,
        bio: empBio,
        website: empWebsite,
        industry: empIndustry,
        location: empLocation,
        employees: empEmployees,
      };
    }

    const res = await updateProfile(profileUpdates);
    if (res.success) {
      setSuccess("Profile updated successfully!");
      window.scrollTo(0, 0);
    } else {
      setError(res.message || "Failed to update profile.");
    }
  };

  const getInitials = (name) => {
    return name
      ? name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()
      : "U";
  };

  return (
    <div className="container dashboard-wrapper" style={{ maxWidth: "800px" }}>
      <div className="panel-card">
        <div className="profile-banner">
          <div className="profile-avatar-upload-wrapper">
            <div className="profile-avatar-upload">
              {getInitials(isCandidate ? candName : empName)}
            </div>
          </div>
        </div>

        <div className="profile-form-container">
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-main)" }}>
              Edit Profile ({user.role})
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Keep your profile information updated to attract better opportunities.
            </p>
          </div>

          {success && <div className="alert alert-success">{success}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            {isCandidate ? (
              /* Candidate Form Fields */
              <>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="candName">Full Name</label>
                    <input
                      id="candName"
                      type="text"
                      className="form-control"
                      value={candName}
                      onChange={(e) => setCandName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="candTitle">Professional Title</label>
                    <input
                      id="candTitle"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Frontend Engineer"
                      value={candTitle}
                      onChange={(e) => setCandTitle(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="candBio">Professional Bio</label>
                  <textarea
                    id="candBio"
                    className="form-control"
                    rows="4"
                    placeholder="Tell us about yourself, your goals, and experience..."
                    value={candBio}
                    onChange={(e) => setCandBio(e.target.value)}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="candSkills">Skills (comma-separated)</label>
                  <input
                    id="candSkills"
                    type="text"
                    className="form-control"
                    placeholder="e.g. React, JavaScript, Node.js, CSS"
                    value={candSkills}
                    onChange={(e) => setCandSkills(e.target.value)}
                  />
                  <small style={{ color: "var(--text-muted)", marginTop: "4px", display: "block" }}>
                    Separate each skill with a comma.
                  </small>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="candExp">Work Experience (Summary)</label>
                    <textarea
                      id="candExp"
                      className="form-control"
                      rows="3"
                      placeholder="e.g. 3 years as Developer at Tech Solutions"
                      value={candExp}
                      onChange={(e) => setCandExp(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label htmlFor="candEdu">Education (Summary)</label>
                    <textarea
                      id="candEdu"
                      className="form-control"
                      rows="3"
                      placeholder="e.g. B.S. in Computer Science from Boston University"
                      value={candEdu}
                      onChange={(e) => setCandEdu(e.target.value)}
                    ></textarea>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="candResume">Resume Link (URL)</label>
                  <input
                    id="candResume"
                    type="url"
                    className="form-control"
                    placeholder="https://drive.google.com/your-resume-link"
                    value={candResume}
                    onChange={(e) => setCandResume(e.target.value)}
                  />
                </div>
              </>
            ) : (
              /* Employer Form Fields */
              <>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="empName">Company Name</label>
                    <input
                      id="empName"
                      type="text"
                      className="form-control"
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="empWebsite">Company Website (URL)</label>
                    <input
                      id="empWebsite"
                      type="url"
                      className="form-control"
                      placeholder="https://example.com"
                      value={empWebsite}
                      onChange={(e) => setEmpWebsite(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="empBio">Company Description</label>
                  <textarea
                    id="empBio"
                    className="form-control"
                    rows="4"
                    placeholder="Describe what your company does, your vision, and culture..."
                    value={empBio}
                    onChange={(e) => setEmpBio(e.target.value)}
                  ></textarea>
                </div>

                <div className="form-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px" }}>
                  <div className="form-group">
                    <label htmlFor="empIndustry">Industry</label>
                    <input
                      id="empIndustry"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Information Technology"
                      value={empIndustry}
                      onChange={(e) => setEmpIndustry(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="empLocation">Location</label>
                    <input
                      id="empLocation"
                      type="text"
                      className="form-control"
                      placeholder="e.g. San Francisco, CA"
                      value={empLocation}
                      onChange={(e) => setEmpLocation(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="empEmployees">Company Size</label>
                    <select
                      id="empEmployees"
                      className="form-control"
                      value={empEmployees}
                      onChange={(e) => setEmpEmployees(e.target.value)}
                    >
                      <option value="1-10">1 - 10 employees</option>
                      <option value="11-50">11 - 50 employees</option>
                      <option value="51-200">51 - 200 employees</option>
                      <option value="201-500">201 - 500 employees</option>
                      <option value="501-1000">501 - 1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
