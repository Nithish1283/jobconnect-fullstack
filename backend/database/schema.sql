-- ============================================================================
-- JobConnect MySQL 8 Relational Schema (schema.sql)
-- Compatible with Hibernate 6 / Spring Data JPA Entities
-- ============================================================================

CREATE DATABASE IF NOT EXISTS jobconnect
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE jobconnect;

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE (Candidates & Employers)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL COMMENT 'candidate or employer',

    -- Candidate profile columns
    cand_title VARCHAR(255) NULL,
    cand_bio TEXT NULL,
    cand_skills TEXT NULL,
    cand_experience TEXT NULL,
    cand_education TEXT NULL,
    cand_resume_link VARCHAR(255) NULL,

    -- Employer profile columns
    emp_company_name VARCHAR(255) NULL,
    emp_logo VARCHAR(255) NULL,
    emp_bio TEXT NULL,
    emp_website VARCHAR(255) NULL,
    emp_industry VARCHAR(255) NULL,
    emp_location VARCHAR(255) NULL,
    emp_company_size VARCHAR(255) NULL,

    created_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),
    UNIQUE KEY idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. JOBS TABLE (Multi-Portal & Experience-Tiered Openings)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(180) NOT NULL,
    employer_id BIGINT NOT NULL,
    company VARCHAR(160) NOT NULL,
    location VARCHAR(120) NULL,
    type VARCHAR(60) NULL COMMENT 'Full-time, Part-time, Internship, Contract',
    experience VARCHAR(60) NULL COMMENT 'Entry Level, 1 to 3 Years, 3 to 5 Years, Senior Level',
    salary VARCHAR(80) NULL,
    skills TEXT NULL,
    description TEXT NOT NULL,
    requirements TEXT NULL,
    responsibilities TEXT NULL,
    category VARCHAR(60) NULL,
    posted_date VARCHAR(30) NULL,
    external_url VARCHAR(500) NULL,
    source VARCHAR(60) NULL COMMENT 'Naukri, Foundit, LinkedIn, Indeed, Google Careers, Internshala, Company Careers',
    portal_color VARCHAR(30) NULL,

    created_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),
    CONSTRAINT fk_jobs_employer FOREIGN KEY (employer_id) REFERENCES users (id) ON DELETE CASCADE,
    INDEX idx_job_experience (experience),
    INDEX idx_job_category (category),
    INDEX idx_job_type (type),
    INDEX idx_job_source (source),
    INDEX idx_job_location (location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. APPLICATIONS TABLE (Candidate Submissions & Hiring Status)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS applications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    job_id BIGINT NOT NULL,
    candidate_id BIGINT NOT NULL,
    cover_letter TEXT NULL,
    resume_link VARCHAR(500) NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'Pending' COMMENT 'Pending, Shortlisted, Accepted, Rejected',
    applied_date VARCHAR(30) NULL,

    created_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),
    CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE,
    CONSTRAINT fk_applications_candidate FOREIGN KEY (candidate_id) REFERENCES users (id) ON DELETE CASCADE,
    INDEX idx_app_status (status),
    INDEX idx_app_job (job_id),
    INDEX idx_app_candidate (candidate_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. SAVED JOBS TABLE (Candidate Bookmarks)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS saved_jobs (
    id BIGINT NOT NULL AUTO_INCREMENT,
    job_id BIGINT NOT NULL,
    candidate_id BIGINT NOT NULL,
    saved_at DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6),

    PRIMARY KEY (id),
    UNIQUE KEY uk_saved_job_candidate (job_id, candidate_id),
    CONSTRAINT fk_saved_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE,
    CONSTRAINT fk_saved_candidate FOREIGN KEY (candidate_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. SQL ANALYTICS VIEWS
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW v_job_market_summary AS
SELECT
    COALESCE(experience, 'Unspecified') AS experience_tier,
    COALESCE(source, 'Direct') AS portal_source,
    COALESCE(type, 'Full-time') AS job_type,
    COUNT(*) AS total_openings
FROM jobs
GROUP BY experience, source, type;

CREATE OR REPLACE VIEW v_application_pipeline AS
SELECT
    a.id AS application_id,
    u.name AS candidate_name,
    u.email AS candidate_email,
    j.title AS job_title,
    j.company AS company_name,
    j.experience AS experience_tier,
    a.status AS application_status,
    a.applied_date
FROM applications a
INNER JOIN users u ON a.candidate_id = u.id
INNER JOIN jobs j ON a.job_id = j.id;
