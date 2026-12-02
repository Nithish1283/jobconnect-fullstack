-- ============================================================================
-- JobConnect MySQL Seed Data Script (seed_data.sql)
-- Standalone SQL seed for MySQL CLI or MySQL Workbench execution
-- ============================================================================

USE jobconnect;

-- Disable FK checks temporarily for clean re-seed
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE saved_jobs;
TRUNCATE TABLE applications;
TRUNCATE TABLE jobs;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Insert Employers & Candidate
INSERT INTO users (id, name, email, password, role, emp_company_name, emp_logo, emp_industry, emp_location, emp_website, emp_company_size)
VALUES
  (1, 'Google', 'employer1@google.com', 'password123', 'employer', 'Google', 'G', 'Information Technology', 'Bengaluru, India', 'https://careers.google.com', '10,000+'),
  (2, 'Microsoft', 'employer2@microsoft.com', 'password123', 'employer', 'Microsoft', 'MS', 'Information Technology', 'Hyderabad, India', 'https://careers.microsoft.com', '10,000+'),
  (3, 'Amazon', 'employer3@amazon.com', 'password123', 'employer', 'Amazon', 'AMZ', 'Information Technology', 'Pune, India', 'https://www.amazon.jobs', '10,000+'),
  (4, 'Cognizant', 'employer4@cognizant.com', 'password123', 'employer', 'Cognizant', 'COG', 'Information Technology', 'Coimbatore, India', 'https://careers.cognizant.com', '10,000+'),
  (5, 'Infosys', 'employer5@infosys.com', 'password123', 'employer', 'Infosys', 'INF', 'Information Technology', 'Mysore, India', 'https://www.infosys.com/careers.html', '10,000+');

INSERT INTO users (id, name, email, password, role, cand_title, cand_skills, cand_experience, cand_education, cand_resume_link)
VALUES
  (6, 'Gadde Nithish', 'candidate@jobconnect.com', 'password123', 'candidate', 'Full Stack Java & React Developer', 'Java, Spring Boot, Hibernate, MySQL, SQL, React, JavaScript, REST APIs', '1 to 3 Years', 'B.Tech in Computer Science & Engineering', 'https://github.com/Nithish1283');

-- 2. Insert Representative Jobs Across Experience Tiers & Portals
INSERT INTO jobs (id, title, employer_id, company, location, type, experience, salary, skills, description, category, posted_date, external_url, source, portal_color)
VALUES
  (1, 'Software Engineer (Fresher)', 1, 'Google', 'Bengaluru, India', 'Full-time', 'Entry Level', '₹18,00,000 - ₹24,00,000', 'Python, Java, C++, Data Structures, Algorithms', 'Start your software engineering career at Google.', 'tech', '2026-11-04', 'https://careers.google.com/jobs/results/?q=Software%20Engineer%20fresher', 'Google Careers', '#0f9d58'),
  (2, 'Associate System Engineer (Fresher)', 1, 'TCS (Tata Consultancy Services)', 'Kolkata, India', 'Full-time', 'Entry Level', '₹4,20,000 - ₹6,50,000', 'Java, SQL, HTML/CSS, JavaScript, SDLC', 'Verified on Naukri: TCS fresher Associate System Engineer openings.', 'tech', '2026-11-04', 'https://www.naukri.com/fresher-software-engineer-jobs', 'Naukri', '#275df5'),
  (3, 'Junior React & Frontend Developer', 2, 'Tech Mahindra', 'Pune, India', 'Full-time', '1 to 3 Years', '₹5,50,000 - ₹8,50,000', 'React, JavaScript, TypeScript, HTML5, CSS3, Redux', 'Live on Naukri: Build responsive SPAs and client dashboards.', 'tech', '2026-11-04', 'https://www.naukri.com/react-developer-jobs', 'Naukri', '#275df5'),
  (4, 'Python Backend Developer', 4, 'Cognizant', 'Chennai, India', 'Full-time', '1 to 3 Years', '₹5,00,000 - ₹8,00,000', 'Python, Django, FastAPI, PostgreSQL, REST APIs, Docker', 'Naukri Verified: Financial services microservices platforms.', 'tech', '2026-11-03', 'https://www.naukri.com/python-developer-jobs', 'Naukri', '#275df5'),
  (5, 'Full Stack Web Engineer (3-5 yrs)', 1, 'Netflix', 'Remote (India)', 'Full-time', '3 to 5 Years', '₹24,00,000 - ₹34,00,000', 'Node.js, React, TypeScript, Distributed Systems, GraphQL, AWS', 'LinkedIn Easy Apply: High-concurrency microservices and React apps.', 'tech', '2026-11-04', 'https://www.linkedin.com/jobs/search/?keywords=Netflix%20Software%20Engineer', 'LinkedIn', '#0a66c2'),
  (6, 'Big Data Systems Engineer', 3, 'Amazon', 'Pune, India', 'Full-time', '3 to 5 Years', '₹20,00,000 - ₹30,00,000', 'Spark, Scala, Python, AWS EMR, Kafka, Data Warehousing', 'Official Amazon Jobs: High-speed stream processing pipelines.', 'tech', '2026-11-03', 'https://www.amazon.jobs/en/search?base_query=Big+Data+Engineer', 'Company Careers', '#12b886'),
  (7, 'Staff Software Engineer (5+ yrs)', 1, 'Google', 'Bengaluru, India', 'Full-time', 'Senior Level', '₹45,00,000 - ₹70,00,000', 'Go, C++, Distributed Systems, Kubernetes, System Architecture', 'Official Google Careers: Lead strategic technical architecture.', 'tech', '2026-11-04', 'https://careers.google.com/jobs/results/?q=Staff%20Software%20Engineer', 'Google Careers', '#0f9d58'),
  (8, 'Enterprise Solutions Director', 5, 'Infosys', 'Bengaluru, India', 'Full-time', 'Senior Level', '₹32,00,000 - ₹48,00,000', 'Enterprise Architecture, Client Delivery, Digital Transformation', 'Featured on Naukri: Lead global digital transformation delivery accounts.', 'tech', '2026-11-02', 'https://www.naukri.com/enterprise-solutions-director-jobs', 'Naukri', '#275df5');

-- 3. Insert Sample Applications & Saved Jobs
INSERT INTO applications (job_id, candidate_id, cover_letter, resume_link, status, applied_date)
VALUES
  (3, 6, 'Experienced in React 19, Spring Boot, Hibernate, and MySQL.', 'https://github.com/Nithish1283', 'Shortlisted', '2026-11-04'),
  (1, 6, 'Strong DSA, Java, Python, and SQL background.', 'https://github.com/Nithish1283', 'Pending', '2026-11-04');

INSERT INTO saved_jobs (job_id, candidate_id)
VALUES (1, 6), (5, 6);
