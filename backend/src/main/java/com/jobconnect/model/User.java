package com.jobconnect.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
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

    // Constructors
    public User() {}

    public User(String name, String email, String password, String role) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getCandTitle() {
        return candTitle;
    }

    public void setCandTitle(String candTitle) {
        this.candTitle = candTitle;
    }

    public String getCandBio() {
        return candBio;
    }

    public void setCandBio(String candBio) {
        this.candBio = candBio;
    }

    public String getCandSkills() {
        return candSkills;
    }

    public void setCandSkills(String candSkills) {
        this.candSkills = candSkills;
    }

    public String getCandExperience() {
        return candExperience;
    }

    public void setCandExperience(String candExperience) {
        this.candExperience = candExperience;
    }

    public String getCandEducation() {
        return candEducation;
    }

    public void setCandEducation(String candEducation) {
        this.candEducation = candEducation;
    }

    public String getCandResumeLink() {
        return candResumeLink;
    }

    public void setCandResumeLink(String candResumeLink) {
        this.candResumeLink = candResumeLink;
    }

    public String getEmpCompanyName() {
        return empCompanyName;
    }

    public void setEmpCompanyName(String empCompanyName) {
        this.empCompanyName = empCompanyName;
    }

    public String getEmpLogo() {
        return empLogo;
    }

    public void setEmpLogo(String empLogo) {
        this.empLogo = empLogo;
    }

    public String getEmpBio() {
        return empBio;
    }

    public void setEmpBio(String empBio) {
        this.empBio = empBio;
    }

    public String getEmpWebsite() {
        return empWebsite;
    }

    public void setEmpWebsite(String empWebsite) {
        this.empWebsite = empWebsite;
    }

    public String getEmpIndustry() {
        return empIndustry;
    }

    public void setEmpIndustry(String empIndustry) {
        this.empIndustry = empIndustry;
    }

    public String getEmpLocation() {
        return empLocation;
    }

    public void setEmpLocation(String empLocation) {
        this.empLocation = empLocation;
    }

    public String getEmpCompanySize() {
        return empCompanySize;
    }

    public void setEmpCompanySize(String empCompanySize) {
        this.empCompanySize = empCompanySize;
    }
}
