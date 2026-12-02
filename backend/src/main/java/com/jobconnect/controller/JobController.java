package com.jobconnect.controller;

import com.jobconnect.model.Job;
import com.jobconnect.model.User;
import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.SavedJobRepository;
import com.jobconnect.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/jobs")
@Tag(name = "Jobs API", description = "CRUD and Hibernate JPQL search endpoints for job postings")
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private SavedJobRepository savedJobRepository;

    @GetMapping
    @Operation(summary = "Get all jobs", description = "Retrieves all job listings stored in MySQL via Hibernate ORM.")
    public ResponseEntity<List<Job>> getAllJobs() {
        List<Job> jobs = jobRepository.findAll();
        // Sort by id descending (newest first)
        Collections.reverse(jobs);
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/search")
    @Operation(summary = "Search jobs with Hibernate JPQL", description = "Filters jobs using dynamic JPQL query across keyword, location, experience tier, type, and portal source.")
    public ResponseEntity<List<Job>> searchJobs(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String experience,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String source) {
        List<Job> results = jobRepository.searchJobs(keyword, location, experience, type, source);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get job by ID")
    public ResponseEntity<?> getJobById(@PathVariable Long id) {
        Optional<Job> optJob = jobRepository.findById(id);
        if (optJob.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "Job listing not found."));
        }
        return ResponseEntity.ok(optJob.get());
    }

    @PostMapping
    @Operation(summary = "Publish a new job posting", description = "Creates a new Job entity persisted in MySQL for authenticated employers.")
    public ResponseEntity<?> createJob(
            @RequestHeader("Authorization") String token,
            @RequestBody JobRequest request) {

        Long userId;
        try {
            String[] parts = token.split("-");
            userId = Long.parseLong(parts[1]);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid or missing session token."));
        }

        Optional<User> optUser = userRepository.findById(userId);
        if (optUser.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "User session not found."));
        }

        User employer = optUser.get();
        if (!"employer".equals(employer.getRole())) {
            return ResponseEntity.status(403).body(Map.of("message", "Only employers can publish job postings."));
        }

        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setEmployer(employer);
        job.setCompany(employer.getEmpCompanyName() != null ? employer.getEmpCompanyName() : employer.getName());
        job.setLocation(request.getLocation());
        job.setType(request.getType());
        job.setExperience(request.getExperience());
        job.setSalary(request.getSalary());
        job.setSkills(request.getSkills() != null ? String.join(", ", request.getSkills()) : "");
        job.setDescription(request.getDescription());
        job.setRequirements(request.getRequirements() != null ? String.join(", ", request.getRequirements()) : "");
        job.setResponsibilities(request.getResponsibilities() != null ? String.join(", ", request.getResponsibilities()) : "");
        job.setCategory(request.getCategory());
        job.setPostedDate(new java.text.SimpleDateFormat("yyyy-MM-dd").format(new Date()));
        job.setExternalUrl(request.getExternalUrl());
        job.setSource(request.getSource() != null && !request.getSource().isBlank() ? request.getSource() : inferSource(request.getExternalUrl()));
        job.setPortalColor(request.getPortalColor() != null && !request.getPortalColor().isBlank() ? request.getPortalColor() : inferPortalColor(job.getSource()));

        Job savedJob = jobRepository.save(job);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("job", savedJob);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @Transactional
    @Operation(summary = "Delete a job posting", description = "Removes a job and its dependent saved/application records inside a transaction.")
    public ResponseEntity<?> deleteJob(
            @RequestHeader("Authorization") String token,
            @PathVariable Long id) {

        Long userId;
        try {
            String[] parts = token.split("-");
            userId = Long.parseLong(parts[1]);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid or missing session token."));
        }

        Optional<Job> optJob = jobRepository.findById(id);
        if (optJob.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "Job listing not found."));
        }

        Job job = optJob.get();
        if (!job.getEmployer().getId().equals(userId)) {
            return ResponseEntity.status(403).body(Map.of("message", "You are not authorized to delete this job."));
        }

        savedJobRepository.deleteByJobId(id);
        applicationRepository.deleteByJobId(id);
        jobRepository.delete(job);
        return ResponseEntity.ok(Map.of("success", true, "message", "Job deleted successfully."));
    }

    private String inferSource(String url) {
        if (url == null || url.isBlank()) return "JobConnect Direct";
        String lower = url.toLowerCase();
        if (lower.contains("naukri.com")) return "Naukri";
        if (lower.contains("foundit")) return "Foundit";
        if (lower.contains("linkedin.com")) return "LinkedIn";
        if (lower.contains("indeed.com")) return "Indeed";
        if (lower.contains("careers.google")) return "Google Careers";
        if (lower.contains("internshala.com")) return "Internshala";
        return "Company Careers";
    }

    private String inferPortalColor(String source) {
        if (source == null) return "#6366f1";
        return switch (source) {
            case "Naukri" -> "#275df5";
            case "Foundit" -> "#6929c4";
            case "LinkedIn" -> "#0a66c2";
            case "Indeed" -> "#2164f3";
            case "Google Careers" -> "#0f9d58";
            case "Internshala" -> "#008bdc";
            case "Company Careers" -> "#12b886";
            default -> "#6366f1";
        };
    }

    public static class JobRequest {
        private String title;
        private String location;
        private String type;
        private String experience;
        private String salary;
        private String[] skills;
        private String description;
        private String[] requirements;
        private String[] responsibilities;
        private String category;
        private String externalUrl;
        private String source;
        private String portalColor;

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public String getType() { return type; }
        public void setType(String type) { this.type = type; }
        public String getExperience() { return experience; }
        public void setExperience(String experience) { this.experience = experience; }
        public String getSalary() { return salary; }
        public void setSalary(String salary) { this.salary = salary; }
        public String[] getSkills() { return skills; }
        public void setSkills(String[] skills) { this.skills = skills; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String[] getRequirements() { return requirements; }
        public void setRequirements(String[] requirements) { this.requirements = requirements; }
        public String[] getResponsibilities() { return responsibilities; }
        public void setResponsibilities(String[] responsibilities) { this.responsibilities = responsibilities; }
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        public String getExternalUrl() { return externalUrl; }
        public void setExternalUrl(String externalUrl) { this.externalUrl = externalUrl; }
        public String getSource() { return source; }
        public void setSource(String source) { this.source = source; }
        public String getPortalColor() { return portalColor; }
        public void setPortalColor(String portalColor) { this.portalColor = portalColor; }
    }
}
