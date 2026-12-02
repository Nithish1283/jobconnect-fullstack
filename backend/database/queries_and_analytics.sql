-- ============================================================================
-- JobConnect SQL Analytics Queries & Stored Procedures (queries_and_analytics.sql)
-- ============================================================================

USE jobconnect;

-- 1. Count jobs grouped by Experience Tier
SELECT
    COALESCE(experience, 'Unspecified') AS experience_tier,
    COUNT(*) AS total_jobs
FROM jobs
GROUP BY experience
ORDER BY total_jobs DESC;

-- 2. Count jobs grouped by External Job Portal Source
SELECT
    COALESCE(source, 'Company Careers') AS portal_source,
    COUNT(*) AS job_count
FROM jobs
GROUP BY source
ORDER BY job_count DESC;

-- 3. Join Applications, Candidates, and Jobs for HR Pipeline Report
SELECT
    a.id AS application_id,
    u.name AS candidate_name,
    u.email AS candidate_email,
    j.title AS job_title,
    j.company,
    j.experience,
    a.status,
    a.applied_date
FROM applications a
INNER JOIN users u ON a.candidate_id = u.id
INNER JOIN jobs j ON a.job_id = j.id
ORDER BY a.id DESC;

-- 4. Employer Posting Summary using LEFT JOIN
SELECT
    e.id AS employer_id,
    COALESCE(e.emp_company_name, e.name) AS company_name,
    COUNT(DISTINCT j.id) AS active_jobs,
    COUNT(a.id) AS total_applications_received
FROM users e
LEFT JOIN jobs j ON j.employer_id = e.id
LEFT JOIN applications a ON a.job_id = j.id
WHERE e.role = 'employer'
GROUP BY e.id, company_name
ORDER BY active_jobs DESC;

-- 5. Stored Procedure: Dynamic Filter by Experience & Portal Source
DELIMITER //
CREATE PROCEDURE IF NOT EXISTS sp_GetJobsByExperienceAndPortal(
    IN p_experience VARCHAR(60),
    IN p_source VARCHAR(60)
)
BEGIN
    SELECT
        id,
        title,
        company,
        location,
        type,
        experience,
        salary,
        source,
        posted_date,
        external_url
    FROM jobs
    WHERE (p_experience IS NULL OR p_experience = '' OR experience = p_experience)
      AND (p_source IS NULL OR p_source = '' OR source = p_source)
    ORDER BY id DESC;
END //
DELIMITER ;
