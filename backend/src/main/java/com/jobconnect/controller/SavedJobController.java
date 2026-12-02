package com.jobconnect.controller;

import com.jobconnect.model.Job;
import com.jobconnect.model.SavedJob;
import com.jobconnect.model.User;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.SavedJobRepository;
import com.jobconnect.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/saved-jobs")
@Tag(name = "Saved Jobs API", description = "Bookmark and manage saved jobs in MySQL via Hibernate")
public class SavedJobController {

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    @Operation(summary = "List saved jobs for authenticated candidate")
    public ResponseEntity<?> getSavedJobs(@RequestHeader("Authorization") String token) {
        Long userId = parseUserId(token);
        if (userId == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid or missing session token."));
        }
        List<SavedJob> saved = savedJobRepository.findByCandidateId(userId);
        List<String> jobIds = new ArrayList<>();
        for (SavedJob s : saved) {
            jobIds.add("job-" + s.getJob().getId());
        }
        return ResponseEntity.ok(Map.of("savedJobIds", jobIds, "count", jobIds.size()));
    }

    @PostMapping("/{rawJobId}")
    @Operation(summary = "Bookmark a job in MySQL")
    public ResponseEntity<?> saveJob(
            @RequestHeader("Authorization") String token,
            @PathVariable String rawJobId) {
        Long userId = parseUserId(token);
        Long jobId = parseJobId(rawJobId);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized."));
        if (jobId == null) return ResponseEntity.badRequest().body(Map.of("message", "Invalid job ID."));

        Optional<User> optUser = userRepository.findById(userId);
        Optional<Job> optJob = jobRepository.findById(jobId);
        if (optUser.isEmpty() || optJob.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("message", "User or Job not found."));
        }

        if (!savedJobRepository.existsByJobIdAndCandidateId(jobId, userId)) {
            savedJobRepository.save(new SavedJob(optJob.get(), optUser.get()));
        }
        return ResponseEntity.ok(Map.of("success", true, "saved", true));
    }

    @DeleteMapping("/{rawJobId}")
    @Operation(summary = "Remove a bookmarked job from MySQL")
    public ResponseEntity<?> unsaveJob(
            @RequestHeader("Authorization") String token,
            @PathVariable String rawJobId) {
        Long userId = parseUserId(token);
        Long jobId = parseJobId(rawJobId);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized."));
        if (jobId == null) return ResponseEntity.badRequest().body(Map.of("message", "Invalid job ID."));

        savedJobRepository.findByJobIdAndCandidateId(jobId, userId)
                .ifPresent(savedJobRepository::delete);

        return ResponseEntity.ok(Map.of("success", true, "saved", false));
    }

    private Long parseUserId(String token) {
        try {
            return Long.parseLong(token.split("-")[1]);
        } catch (Exception e) {
            return null;
        }
    }

    private Long parseJobId(String raw) {
        try {
            return Long.parseLong(raw.replace("job-", ""));
        } catch (Exception e) {
            return null;
        }
    }
}
