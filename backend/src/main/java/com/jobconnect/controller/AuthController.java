package com.jobconnect.controller;

import com.jobconnect.model.User;
import com.jobconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // Simple custom token generator
    private String generateToken(User user) {
        return "token-" + user.getId() + "-" + user.getRole() + "-" + System.currentTimeMillis();
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (request.getName() == null || request.getEmail() == null || request.getPassword() == null || request.getRole() == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "All fields are required."));
        }

        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());
        if (existingUser.isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "A user with this email already exists."));
        }

        // Create new User entity
        User user = new User(request.getName(), request.getEmail(), request.getPassword(), request.getRole());
        
        // Initialize default empty profiles
        if (request.getRole().equals("candidate")) {
            user.setCandBio("");
            user.setCandSkills("");
            user.setCandTitle("");
            user.setCandExperience("");
            user.setCandEducation("");
            user.setCandResumeLink("");
        } else {
            user.setEmpCompanyName(request.getName());
            user.setEmpLogo(String.valueOf(request.getName().charAt(0)).toUpperCase());
            user.setEmpBio("");
            user.setEmpWebsite("");
            user.setEmpIndustry("");
            user.setEmpLocation("");
            user.setEmpCompanySize("1-10");
        }

        User savedUser = userRepository.save(user);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("token", generateToken(savedUser));
        response.put("user", savedUser);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.getEmail() == null || request.getPassword() == null || request.getRole() == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email, password, and role are required."));
        }

        Optional<User> optUser = userRepository.findByEmail(request.getEmail());
        if (optUser.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid email or password."));
        }

        User user = optUser.get();
        if (!user.getPassword().equals(request.getPassword()) || !user.getRole().equals(request.getRole())) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid email, password, or role selection."));
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("token", generateToken(user));
        response.put("user", user);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/profile/update")
    public ResponseEntity<?> updateProfile(
            @RequestHeader("Authorization") String token,
            @RequestBody ProfileUpdateRequest request) {
        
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

        User user = optUser.get();

        if (user.getRole().equals("candidate")) {
            if (request.getName() != null) user.setName(request.getName());
            if (request.getTitle() != null) user.setCandTitle(request.getTitle());
            if (request.getBio() != null) user.setCandBio(request.getBio());
            if (request.getSkills() != null) user.setCandSkills(String.join(", ", request.getSkills()));
            if (request.getExperience() != null) user.setCandExperience(request.getExperience());
            if (request.getEducation() != null) user.setCandEducation(request.getEducation());
            if (request.getResumeLink() != null) user.setCandResumeLink(request.getResumeLink());
        } else {
            if (request.getCompanyName() != null) {
                user.setEmpCompanyName(request.getCompanyName());
                user.setName(request.getCompanyName()); // Sync display name
            }
            if (request.getBio() != null) user.setEmpBio(request.getBio());
            if (request.getWebsite() != null) user.setEmpWebsite(request.getWebsite());
            if (request.getIndustry() != null) user.setEmpIndustry(request.getIndustry());
            if (request.getLocation() != null) user.setEmpLocation(request.getLocation());
            if (request.getEmployees() != null) user.setEmpCompanySize(request.getEmployees());
        }

        User updatedUser = userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", updatedUser);

        return ResponseEntity.ok(response);
    }

    // Helper classes for request mapping
    public static class RegisterRequest {
        private String name;
        private String email;
        private String password;
        private String role;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    public static class LoginRequest {
        private String email;
        private String password;
        private String role;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    public static class ProfileUpdateRequest {
        private String name;
        private String title;
        private String bio;
        private String[] skills;
        private String experience;
        private String education;
        private String resumeLink;

        // Employer specific fields
        private String companyName;
        private String website;
        private String industry;
        private String location;
        private String employees;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }
        public String[] getSkills() { return skills; }
        public void setSkills(String[] skills) { this.skills = skills; }
        public String getExperience() { return experience; }
        public void setExperience(String experience) { this.experience = experience; }
        public String getEducation() { return education; }
        public void setEducation(String education) { this.education = education; }
        public String getResumeLink() { return resumeLink; }
        public void setResumeLink(String resumeLink) { this.resumeLink = resumeLink; }
        public String getCompanyName() { return companyName; }
        public void setCompanyName(String companyName) { this.companyName = companyName; }
        public String getWebsite() { return website; }
        public void setWebsite(String website) { this.website = website; }
        public String getIndustry() { return industry; }
        public void setIndustry(String industry) { this.industry = industry; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public String getEmployees() { return employees; }
        public void setEmployees(String employees) { this.employees = employees; }
    }
}
