package com.jobconnect.controller;

import com.jobconnect.model.Application;
import com.jobconnect.model.Job;
import com.jobconnect.model.User;
import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<?> getApplications(@RequestHeader("Authorization") String token) {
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

        User user = optUser.get();
        List<Application> apps;

        if (user.getRole().equals("employer")) {
            apps = applicationRepository.findByEmployerId(userId);
        } else {
            apps = applicationRepository.findByCandidateId(userId);
        }

        // Convert JPA entities to custom response map to match React expectations
        List<Map<String, Object>> responseList = new ArrayList<>();
        for (Application app : apps) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", "app-" + app.getId()); // Map JPA ID to React expected string format
            map.put("dbId", app.getId());
            map.put("jobId", "job-" + app.getJob().getId());
            map.put("userId", "user-" + app.getCandidate().getId());
            map.put("userName", app.getCandidate().getName());
            map.put("userEmail", app.getCandidate().getEmail());
            map.put("resumeLink", app.getResumeLink());
            map.put("coverLetter", app.getCoverLetter());
            map.put("status", app.getStatus());
            map.put("appliedDate", app.getAppliedDate());
            map.put("jobTitle", app.getJob().getTitle());
            map.put("companyName", app.getJob().getCompany());
            map.put("companyId", "user-" + app.getJob().getEmployer().getId());
            map.put("location", app.getJob().getLocation());
            map.put("salary", app.getJob().getSalary());
            map.put("type", app.getJob().getType());
            responseList.add(map);
        }

        return ResponseEntity.ok(responseList);
    }

    @PostMapping
    public ResponseEntity<?> applyJob(
            @RequestHeader("Authorization") String token,
            @RequestBody ApplicationRequest request) {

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

        User candidate = optUser.get();
        if (!candidate.getRole().equals("candidate")) {
            return ResponseEntity.status(403).body(Map.of("message", "Only candidates can apply for jobs."));
        }

        // Clean up jobId (React might send "job-X" format, we extract the numeric X)
        String rawJobId = request.getJobId();
        Long jobId;
        try {
            if (rawJobId.startsWith("job-")) {
                jobId = Long.parseLong(rawJobId.replace("job-", ""));
            } else {
                jobId = Long.parseLong(rawJobId);
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid job identifier."));
        }

        Optional<Job> optJob = jobRepository.findById(jobId);
        if (optJob.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "Job listing not found."));
        }

        Job job = optJob.get();

        // Check if already applied
        boolean alreadyApplied = applicationRepository.existsByJobIdAndCandidateId(jobId, userId);
        if (alreadyApplied) {
            return ResponseEntity.badRequest().body(Map.of("message", "You have already applied for this job."));
        }

        Application application = new Application();
        application.setJob(job);
        application.setCandidate(candidate);
        application.setCoverLetter(request.getCoverLetter());
        application.setResumeLink(request.getResumeLink());
        application.setStatus("Pending");
        application.setAppliedDate(new java.text.SimpleDateFormat("yyyy-MM-dd").format(new Date()));

        Application savedApp = applicationRepository.save(application);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("application", savedApp);

        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @RequestHeader("Authorization") String token,
            @PathVariable String id,
            @RequestBody Map<String, String> body) {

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
        if (!employer.getRole().equals("employer")) {
            return ResponseEntity.status(403).body(Map.of("message", "Only employers can modify application statuses."));
        }

        // Parse applicationId
        Long appId;
        try {
            String cleanId = id;
            if (cleanId.startsWith("app-")) {
                cleanId = cleanId.replace("app-", "");
            }
            appId = Long.parseLong(cleanId);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid application identifier."));
        }

        Optional<Application> optApp = applicationRepository.findById(appId);
        if (optApp.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "Application record not found."));
        }

        Application application = optApp.get();
        
        // Security check: ensure employer owns the job listing
        if (!application.getJob().getEmployer().getId().equals(userId)) {
            return ResponseEntity.status(403).body(Map.of("message", "Unauthorized action. You do not own this job listing."));
        }

        String newStatus = body.get("status");
        if (newStatus == null || (!newStatus.equals("Shortlisted") && !newStatus.equals("Accepted") && !newStatus.equals("Rejected"))) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid status value."));
        }

        application.setStatus(newStatus);
        applicationRepository.save(application);

        return ResponseEntity.ok(Map.of("success", true));
    }

    public static class ApplicationRequest {
        private String jobId;
        private String coverLetter;
        private String resumeLink;

        public String getJobId() { return jobId; }
        public void setJobId(String jobId) { this.jobId = jobId; }
        public String getCoverLetter() { return coverLetter; }
        public void setCoverLetter(String coverLetter) { this.coverLetter = coverLetter; }
        public String getResumeLink() { return resumeLink; }
        public void setResumeLink(String resumeLink) { this.resumeLink = resumeLink; }
    }
}
