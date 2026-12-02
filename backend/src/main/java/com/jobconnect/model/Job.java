package com.jobconnect.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(
    name = "jobs",
    indexes = {
        @Index(name = "idx_job_experience", columnList = "experience"),
        @Index(name = "idx_job_category", columnList = "category"),
        @Index(name = "idx_job_type", columnList = "type"),
        @Index(name = "idx_job_source", columnList = "source"),
        @Index(name = "idx_job_location", columnList = "location")
    }
)
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "employer_id", nullable = false)
    private User employer;

    @Column(nullable = false, length = 160)
    private String company;

    @Column(length = 120)
    private String location;

    @Column(length = 60)
    private String type;

    @Column(length = 60)
    private String experience;

    @Column(length = 80)
    private String salary;

    @Column(columnDefinition = "TEXT")
    private String skills; // Comma-separated list

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(columnDefinition = "TEXT")
    private String requirements; // Comma-separated list

    @Column(columnDefinition = "TEXT")
    private String responsibilities; // Comma-separated list

    @Column(length = 60)
    private String category;

    @Column(length = 30)
    private String postedDate;

    @Column(length = 500)
    private String externalUrl;

    @Column(length = 60)
    private String source; // e.g., Naukri, Foundit, LinkedIn, Indeed, Google Careers, Company Careers, Internshala

    @Column(length = 30)
    private String portalColor;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public Job() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public User getEmployer() { return employer; }
    public void setEmployer(User employer) { this.employer = employer; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getSalary() { return salary; }
    public void setSalary(String salary) { this.salary = salary; }

    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getRequirements() { return requirements; }
    public void setRequirements(String requirements) { this.requirements = requirements; }

    public String getResponsibilities() { return responsibilities; }
    public void setResponsibilities(String responsibilities) { this.responsibilities = responsibilities; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getPostedDate() { return postedDate; }
    public void setPostedDate(String postedDate) { this.postedDate = postedDate; }

    public String getExternalUrl() { return externalUrl; }
    public void setExternalUrl(String externalUrl) { this.externalUrl = externalUrl; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getPortalColor() { return portalColor; }
    public void setPortalColor(String portalColor) { this.portalColor = portalColor; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
