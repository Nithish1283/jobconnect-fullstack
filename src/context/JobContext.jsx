import React, { createContext, useContext, useState, useEffect } from "react";
import initialJobs from "../data/jobs";
import initialCompanies from "../data/companies";
import categoriesData from "../data/categories";
import storage from "../utils/storage";
import { useAuth } from "./AuthContext";

const JobContext = createContext();

const API_BASE_URL = "http://localhost:8080/api";

export const JobProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [categories] = useState(categoriesData);
  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to map DB Job entity to React format
  const mapJobEntity = (dbJob) => {
    if (!dbJob) return null;
    const ext = dbJob.externalUrl || "";
    let source = "Company Careers";
    let portalColor = "#12b886";
    if (ext.includes("naukri.com")) { source = "Naukri"; portalColor = "#275df5"; }
    else if (ext.includes("foundit.in") || ext.includes("foundit.com")) { source = "Foundit"; portalColor = "#6929c4"; }
    else if (ext.includes("linkedin.com")) { source = "LinkedIn"; portalColor = "#0a66c2"; }
    else if (ext.includes("indeed.com")) { source = "Indeed"; portalColor = "#2164f3"; }
    else if (ext.includes("careers.google")) { source = "Google Careers"; portalColor = "#0f9d58"; }
    else if (ext.includes("internshala.com")) { source = "Internshala"; portalColor = "#008bdc"; }

    let exp = dbJob.experience || "Entry Level";
    if (exp === "Mid Level") exp = "3 to 5 Years";
    if (exp === "Senior" || exp === "Lead") exp = "Senior Level";

    return {
      id: "job-" + dbJob.id,
      dbId: dbJob.id,
      title: dbJob.title,
      companyId: "user-" + dbJob.employer.id,
      company: dbJob.company,
      location: dbJob.location,
      type: dbJob.type,
      experience: exp,
      salary: dbJob.salary,
      skills: dbJob.skills ? dbJob.skills.split(",").map((s) => s.trim()).filter((s) => s.length > 0) : [],
      description: dbJob.description,
      requirements: dbJob.requirements ? dbJob.requirements.split(",").map((r) => r.trim()).filter((r) => r.length > 0) : [],
      responsibilities: dbJob.responsibilities ? dbJob.responsibilities.split(",").map((r) => r.trim()).filter((r) => r.length > 0) : [],
      category: dbJob.category,
      postedDate: dbJob.postedDate,
      externalUrl: dbJob.externalUrl,
      source: dbJob.source || source,
      portalColor: dbJob.portalColor || portalColor,
    };
  };

  // Helper to dynamically extract unique company profiles from job employers
  const extractCompanies = (jobsList) => {
    const compMap = new Map();
    jobsList.forEach((j) => {
      const emp = j.employer;
      if (emp && !compMap.has(emp.id)) {
        compMap.set(emp.id, {
          id: "user-" + emp.id,
          dbId: emp.id,
          name: emp.empCompanyName || emp.name,
          logo: emp.empLogo || emp.name.charAt(0).toUpperCase(),
          description: emp.empBio || "An enterprise partner listing jobs on JobConnect.",
          industry: emp.empIndustry || "Information Technology",
          location: emp.empLocation || j.location,
          website: emp.empWebsite || "",
          employees: emp.empCompanySize || "1-10",
        });
      }
    });
    return Array.from(compMap.values());
  };

  // Fetch Jobs & Applications from API (with local storage fallbacks if API is down)
  const fetchJobsData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/jobs`);
      if (response.ok) {
        const data = await response.json();
        const mappedJobs = data.map(mapJobEntity);
        setJobs(mappedJobs);
        setCompanies(extractCompanies(data));
      } else {
        throw new Error("Backend response error");
      }
    } catch (error) {
      console.warn("Spring Boot backend offline. Falling back to local storage.", error);
      
      let storedJobs = storage.get("jobconnect_jobs");
      // Self-healing: if storedJobs has old dead view links, lacks source info, or has fewer jobs than initialJobs, reset cache
      if (storedJobs && (storedJobs.some(j => j.externalUrl && j.externalUrl.includes("/jobs/view/")) || storedJobs.length < initialJobs.length || !storedJobs[0]?.source)) {
        storedJobs = null;
      }
      
      if (!storedJobs || storedJobs.length === 0) {
        storage.set("jobconnect_jobs", initialJobs);
        setJobs(initialJobs);
      } else {
        setJobs(storedJobs);
      }

      const storedCompanies = storage.get("jobconnect_companies");
      if (!storedCompanies || storedCompanies.length === 0) {
        storage.set("jobconnect_companies", initialCompanies);
        setCompanies(initialCompanies);
      } else {
        setCompanies(storedCompanies);
      }
    }
  };

  const fetchApplicationsData = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${API_BASE_URL}/applications`, {
        headers: { "Authorization": token },
      });
      if (response.ok) {
        const data = await response.json();
        setApplications(data);
      } else {
        throw new Error("Backend response error");
      }
    } catch (error) {
      console.warn("Spring Boot backend offline. Fetching applications from local storage.", error);
      const storedApps = storage.get("jobconnect_applications", []);
      setApplications(storedApps);
    }
  };

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      await fetchJobsData();
      if (token) {
        await fetchApplicationsData();
      }
      setLoading(false);
    };
    loadAll();
  }, [token]);

  // Sync saved jobs with MySQL backend (with local storage fallback)
  useEffect(() => {
    const syncSavedJobs = async () => {
      if (user && user.role === "candidate") {
        if (token && token !== "local-session-token") {
          try {
            const res = await fetch(`${API_BASE_URL}/saved-jobs`, {
              headers: { "Authorization": token },
            });
            if (res.ok) {
              const data = await res.json();
              if (Array.isArray(data.savedJobIds)) {
                setSavedJobs(data.savedJobIds);
                storage.set(`jobconnect_saved_jobs_${user.id}`, data.savedJobIds);
                return;
              }
            }
          } catch {
            // Fallback to localStorage
          }
        }
        const storedSaved = storage.get(`jobconnect_saved_jobs_${user.id}`, []);
        setSavedJobs(storedSaved);
      } else {
        setSavedJobs([]);
      }
    };
    syncSavedJobs();
  }, [user, token]);

  // Actions
  const postJob = async (jobData) => {
    if (!user || user.role !== "employer") {
      return { success: false, message: "Only employers can post jobs." };
    }

    try {
      if (!token || token === "local-session-token") throw new Error("Offline mode token");

      const response = await fetch(`${API_BASE_URL}/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
        },
        body: JSON.stringify(jobData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchJobsData(); // Refresh jobs listing
        return { success: true, job: mapJobEntity(data.job) };
      } else {
        return { success: false, message: data.message || "Failed to post job." };
      }
    } catch (error) {
      console.warn("Error posting job to API. Saving job locally.", error);
      
      const newLocalJob = {
        id: `job-${Date.now()}`,
        title: jobData.title,
        companyId: user.id,
        company: user.profile.companyName || user.name,
        location: jobData.location,
        type: jobData.type,
        experience: jobData.experience,
        salary: jobData.salary,
        skills: jobData.skills || [],
        description: jobData.description,
        requirements: jobData.requirements || [],
        responsibilities: jobData.responsibilities || [],
        category: jobData.category,
        postedDate: new Date().toISOString().split("T")[0],
        externalUrl: jobData.externalUrl
      };
      
      const updatedJobs = [newLocalJob, ...jobs];
      setJobs(updatedJobs);
      storage.set("jobconnect_jobs", updatedJobs);

      return { success: true, job: newLocalJob };
    }
  };

  const deleteJob = async (jobId) => {
    if (!user || user.role !== "employer") {
      return { success: false, message: "Only employers can delete jobs." };
    }

    try {
      if (!token || token === "local-session-token") throw new Error("Offline mode token");

      const numericJobId = String(jobId).replace("job-", "");
      const response = await fetch(`${API_BASE_URL}/jobs/${numericJobId}`, {
        method: "DELETE",
        headers: {
          "Authorization": token,
        }
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchJobsData(); // Refresh list
        return { success: true };
      } else {
        return { success: false, message: data.message || "Failed to delete job." };
      }
    } catch (error) {
      console.warn("Offline fallback: deleting job locally.", error);
      
      const updatedJobs = jobs.filter((j) => j.id !== jobId);
      setJobs(updatedJobs);
      storage.set("jobconnect_jobs", updatedJobs);
      
      // Also clean associated applications locally
      const updatedApps = applications.filter((app) => app.jobId !== jobId);
      setApplications(updatedApps);
      storage.set("jobconnect_applications", updatedApps);

      return { success: true };
    }
  };

  const applyJob = async (jobId, coverLetter, candidateResumeLink) => {
    if (!user || user.role !== "candidate") {
      return { success: false, message: "Only candidates can apply for jobs." };
    }

    try {
      if (!token || token === "local-session-token") throw new Error("Offline mode token");

      const response = await fetch(`${API_BASE_URL}/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
        },
        body: JSON.stringify({ jobId, coverLetter, resumeLink: candidateResumeLink }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchApplicationsData(); // Refresh applications table
        return { success: true };
      } else {
        return { success: false, message: data.message || "Failed to submit application." };
      }
    } catch (error) {
      console.warn("Error applying to job via API. Saving application locally.", error);
      
      const job = jobs.find((j) => j.id === jobId);
      const newLocalApp = {
        id: `app-${Date.now()}`,
        jobId,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        resumeLink: candidateResumeLink || user.profile.resumeLink || "",
        coverLetter,
        status: "Pending",
        appliedDate: new Date().toISOString().split("T")[0],
        jobTitle: job ? job.title : "Job Title",
        companyName: job ? job.company : "Company",
        location: job ? job.location : "",
        salary: job ? job.salary : "",
        type: job ? job.type : ""
      };
      
      const updatedApps = [newLocalApp, ...applications];
      setApplications(updatedApps);
      storage.set("jobconnect_applications", updatedApps);
      
      return { success: true };
    }
  };

  const saveJob = async (jobId) => {
    if (!user || user.role !== "candidate") return false;

    if (!savedJobs.includes(jobId)) {
      const updatedSaved = [...savedJobs, jobId];
      setSavedJobs(updatedSaved);
      storage.set(`jobconnect_saved_jobs_${user.id}`, updatedSaved);

      if (token && token !== "local-session-token") {
        try {
          await fetch(`${API_BASE_URL}/saved-jobs/${jobId}`, {
            method: "POST",
            headers: { "Authorization": token },
          });
        } catch {
          // Persisted locally as fallback
        }
      }
      return true;
    }
    return false;
  };

  const unsaveJob = async (jobId) => {
    if (!user || user.role !== "candidate") return false;

    const updatedSaved = savedJobs.filter((id) => id !== jobId);
    setSavedJobs(updatedSaved);
    storage.set(`jobconnect_saved_jobs_${user.id}`, updatedSaved);

    if (token && token !== "local-session-token") {
      try {
        await fetch(`${API_BASE_URL}/saved-jobs/${jobId}`, {
          method: "DELETE",
          headers: { "Authorization": token },
        });
      } catch {
        // Persisted locally as fallback
      }
    }
    return true;
  };

  const updateApplicationStatus = async (applicationId, newStatus) => {
    if (!user || user.role !== "employer") {
      return { success: false, message: "Only employers can update status." };
    }

    try {
      if (!token || token === "local-session-token") throw new Error("Offline mode token");

      const response = await fetch(`${API_BASE_URL}/applications/${applicationId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchApplicationsData(); // Refresh list
        return { success: true };
      } else {
        return { success: false, message: data.message || "Failed to update status." };
      }
    } catch (error) {
      console.warn("Error updating status via API. Saving status changes locally.", error);
      
      const updatedApps = applications.map((app) => {
        if (app.id === applicationId) {
          return { ...app, status: newStatus };
        }
        return app;
      });
      setApplications(updatedApps);
      storage.set("jobconnect_applications", updatedApps);
      
      return { success: true };
    }
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        companies,
        categories,
        savedJobs,
        applications,
        loading,
        postJob,
        deleteJob,
        applyJob,
        saveJob,
        unsaveJob,
        updateApplicationStatus,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error("useJobs must be used within a JobProvider");
  }
  return context;
};
