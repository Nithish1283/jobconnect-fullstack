package com.jobconnect.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(
    name = "users",
    indexes = {
        @Index(name = "idx_user_email", columnList = "email", unique = true),
        @Index(name = "idx_user_role", columnList = "role")
    }
)
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, unique = true, length = 160)
    private String email;

    @JsonIgnore
    @Column(nullable = false)
    private String password;

    @Column(nullable = false, length = 30)
    private String role; // "candidate" or "employer"

    // Candidate Profile Fields
    private String candTitle;

    @Column(columnDefinition = "TEXT")
    private String candBio;

    @Column(columnDefinition = "TEXT")
    private String candSkills; // Comma-separated list of skills

    @Column(columnDefinition = "TEXT")
    private String candExperience;

    @Column(columnDefinition = "TEXT")
    private String candEducation;

    private String candResumeLink;

    // Employer Profile Fields
    private String empCompanyName;
    private String empLogo;

    @Column(columnDefinition = "TEXT")
    private String empBio;

    private String empWebsite;
    private String empIndustry;
    private String empLocation;
    private String empCompanySize;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public User() {}

    public User(String name, String email, String password, String role) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getCandTitle() { return candTitle; }
    public void setCandTitle(String candTitle) { this.candTitle = candTitle; }

    public String getCandBio() { return candBio; }
    public void setCandBio(String candBio) { this.candBio = candBio; }

    public String getCandSkills() { return candSkills; }
    public void setCandSkills(String candSkills) { this.candSkills = candSkills; }

    public String getCandExperience() { return candExperience; }
    public void setCandExperience(String candExperience) { this.candExperience = candExperience; }

    public String getCandEducation() { return candEducation; }
    public void setCandEducation(String candEducation) { this.candEducation = candEducation; }

    public String getCandResumeLink() { return candResumeLink; }
    public void setCandResumeLink(String candResumeLink) { this.candResumeLink = candResumeLink; }

    public String getEmpCompanyName() { return empCompanyName; }
    public void setEmpCompanyName(String empCompanyName) { this.empCompanyName = empCompanyName; }

    public String getEmpLogo() { return empLogo; }
    public void setEmpLogo(String empLogo) { this.empLogo = empLogo; }

    public String getEmpBio() { return empBio; }
    public void setEmpBio(String empBio) { this.empBio = empBio; }

    public String getEmpWebsite() { return empWebsite; }
    public void setEmpWebsite(String empWebsite) { this.empWebsite = empWebsite; }

    public String getEmpIndustry() { return empIndustry; }
    public void setEmpIndustry(String empIndustry) { this.empIndustry = empIndustry; }

    public String getEmpLocation() { return empLocation; }
    public void setEmpLocation(String empLocation) { this.empLocation = empLocation; }

    public String getEmpCompanySize() { return empCompanySize; }
    public void setEmpCompanySize(String empCompanySize) { this.empCompanySize = empCompanySize; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
