package com.jobconnect.controller;

import com.jobconnect.model.Job;
import com.jobconnect.model.User;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs() {
        List<Job> jobs = jobRepository.findAll();
        // Sort by id descending (newest first)
        Collections.reverse(jobs);
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getJobById(@PathVariable Long id) {
        Optional<Job> optJob = jobRepository.findById(id);
        if (optJob.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "Job listing not found."));
        }
        return ResponseEntity.ok(optJob.get());
    }

    @PostMapping
    public ResponseEntity<?> createJob(
            @RequestHeader("Authorization") String token,
            @RequestBody JobRequest request) {
        
        // Parse user ID from custom token format: token-[userId]-[role]-[timestamp]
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

        Job savedJob = jobRepository.save(job);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("job", savedJob);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(
            @RequestHeader("Authorization") String token,
            @PathVariable Long id) {
        
        // Parse user ID from custom token format: token-[userId]-[role]-[timestamp]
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
        // Verify ownership
        if (!job.getEmployer().getId().equals(userId)) {
            return ResponseEntity.status(403).body(Map.of("message", "You are not authorized to delete this job."));
        }

        jobRepository.delete(job);
        return ResponseEntity.ok(Map.of("success", true, "message", "Job deleted successfully."));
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
    }
}
