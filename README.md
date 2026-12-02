# JobConnect | Full Stack Job Portal & Developer Portfolio

<div align="center">

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![Hibernate](https://img.shields.io/badge/Hibernate-59666C?style=for-the-badge&logo=Hibernate&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MySQL](https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger_OpenAPI_3-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<br/>

**Built with ❤️ by [GADDE NITHISH](https://github.com/Nithish1283) — Full Stack Java Developer**

[![GitHub Profile](https://img.shields.io/badge/GitHub-Nithish1283-181717?style=flat&logo=github)](https://github.com/Nithish1283)
[![Email](https://img.shields.io/badge/Email-gaddenithishyadav%40gmail.com-D14836?style=flat&logo=gmail&logoColor=white)](mailto:gaddenithishyadav@gmail.com)
[![Status](https://img.shields.io/badge/Status-Active_Development-success?style=flat)]()

</div>

---

## 📌 Table of Contents
- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Deep-Dive Capabilities](#-deep-dive-capabilities)
- [Application Gallery](#-application-gallery)
- [Technology Stack](#️-technology-stack)
- [Project Structure](#-project-structure)
- [How to Run Locally](#-how-to-run-locally)
- [Featured Projects by Developer](#-featured-projects-by-gadde-nithish)
- [About the Developer](#-about-the-developer)

---

## 📖 Project Overview

**JobConnect** is a fullstack recruitment platform designed to connect candidates with enterprise employers. It features a responsive React 19 single-page application and a Java Spring Boot RESTful backend integrated with Hibernate and MySQL.

The platform includes localized calibrations for the Indian employment market (INR `₹` currency formatting, tech-hub seeding) alongside a resilient dual-layer architecture featuring an intelligent **Offline Fallback Mode**.

---

## 🎨 Key Features

* **High-Contrast Colorful Theme**: Soft lavender background (`#f5f3ff`) paired with custom multi-gradient hero headers and glowing interactive cards.
* **Pastel Category Cards**: Dedicated categories (Tech, Design, Marketing, Finance, Healthcare, Support, HR, Product) styled with custom pastel hues and hover elevations.
* **Indian Market Formatting**: Packages and sliders calibrated in **Indian Rupees (₹)** using Indian numbering notation (Lakhs/Crores, e.g., `₹12,00,000`). Seeded across major Indian tech hubs (Bengaluru, Hyderabad, Mumbai, Chennai, Noida, Gurugram, Pune).
* **Double Dashboards**:
  * **Candidate Profile**: Search, filter, bookmark jobs, submit resume links and cover letters, and monitor live application statuses.
  * **Employer Profile**: Post new openings, monitor active postings, review applicants, and issue real-time status decisions (*Shortlist*, *Accept*, *Reject*).
* **Direct External Redirects**: Integrated support for external postings (LinkedIn, Naukri, Indeed) with indicator tags and direct-link tabs.
* **Offline Fallback Mode**: Client-side fallback that automatically loads simulated data and persists actions to `localStorage` if the backend server is offline.

---

## 🌟 Deep-Dive Capabilities

### 👤 1. Candidate Workspace & Portal
* **Advanced Real-Time Filtering**: Dynamic query filtering by employment type (Full-time, Part-time, Contract, Remote), experience tier, and salary threshold in INR (₹).
* **Application Tracker**: Consolidated view displaying submitted applications, timestamped submission history, job summaries, and live status tags (`Pending`, `Shortlisted`, `Accepted`, `Rejected`).
* **One-Click Apply**: Streamlined application form with resume link validation and cover letter input. Integrated backend checks prevent duplicate applications for the same position.
* **Bookmarking Engine**: Dedicated saved jobs repository for candidate review.

### 🏢 2. Employer Management Console
* **Intuitive Job Publisher**: Structured multi-field posting form specifying domain, regional hub, custom INR package range, required skills, and recruiter contact info.
* **Applicant Review Center**: Centralized candidate review table allowing recruiters to inspect resumes and candidate cover letters.
* **Real-Time Decision Engine**: Recruiter updates (*Shortlisted*, *Accepted*, *Rejected*) reflect immediately on the candidate's dashboard.
* **Job Listing Control**: Full CRUD support for editing posting details or unpublishing completed vacancies.

### ⚡ 3. Resilient Hybrid Architecture
* **Intelligent Network Detection**: The React frontend checks backend health upon initialization.
* **Graceful Fallback Mode**: If the Spring Boot / MySQL server is offline, the portal mounts a local simulation layer using seed data, ensuring full UI/UX navigability.
* **Session Persistence**: Seamless session token handling across reloads.

---

## 📸 Application Gallery

| Home & Job Discovery | Employer & Candidate Dashboards |
| :---: | :---: |
| ![Home Page](project%20pic/Screenshot%202026-08-20%20131859.png) | ![Dashboard](project%20pic/Screenshot%202026-08-20%20131945.png) |
| ![Job Search & Filters](project%20pic/Screenshot%202026-08-20%20132015.png) | ![Job Details](project%20pic/Screenshot%202026-08-20%20132048.png) |

---

## 🛠️ Technology Stack

| Layer | Technologies | Description |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite 8, JavaScript (ES6+), Vanilla CSS | Responsive client with Live Multi-Portal Hub, Experience Tiers, AI Bot & Stack Tools |
| **Routing & State** | React Router DOM 7, Context API | Client-side routing and synchronized auth/job state |
| **Backend** | Java 17+, Spring Boot 3.2.0, Bean Validation | RESTful microservice API, `@RestControllerAdvice`, & request validation |
| **API & Monitoring** | Swagger / OpenAPI 3 (`springdoc`), Spring Boot Actuator | Interactive `/swagger-ui.html`, `/v3/api-docs`, and `/actuator/health` |
| **Data Persistence** | Hibernate 6 ORM, Spring Data JPA, JPQL, Native SQL | Object-Relational Mapping, `@CreationTimestamp`, `@Index`, HikariCP pooling |
| **Database & SQL** | MySQL 8 (InnoDB), `schema.sql`, `seed_data.sql`, H2 Profile | Normalized relational schema, SQL views, stored procedures & analytical queries |
| **DevOps & Tools** | Docker, Docker Compose, Apache Maven 3.9, `.bat` Scripts | Multi-stage Dockerfiles, `docker-compose.yml`, and `setup_mysql.bat` |

---

## 📂 Project Structure

```
job-portal/
│
├── backend/                       # Java Spring Boot Backend (Maven)
│   ├── src/main/java/com/jobconnect/
│   │   ├── config/                # CorsConfig, DataInitializer
│   │   ├── controller/            # JobController, ApplicationController, AuthController
│   │   ├── model/                 # Job, User, Application JPA Entities
│   │   └── repository/            # JobRepository, UserRepository, ApplicationRepository
│   ├── src/main/resources/        # application.properties (MySQL connection settings)
│   └── pom.xml                    # Maven dependencies and build plugins
│
├── src/                           # React Frontend (Vite)
│   ├── components/                # Navbar, Footer, JobCard, JobFilter, SearchBar, CompanyCard
│   ├── pages/                     # Home, Jobs, JobDetails, Dashboard, Applications, Profile, Login
│   ├── context/                   # AuthContext, JobContext (with offline fallback engine)
│   ├── data/                      # Initial seed dataset for offline fallback
│   ├── styles/                    # Component-level modular styles
│   └── App.jsx & main.jsx         # Application wiring and route hierarchy
│
├── project pic/                   # Project application screenshots
├── run_frontend.bat               # One-click script to start Vite dev server
└── run_backend.bat                # One-click script to build Maven & launch Spring Boot
```

---

## 🚀 How to Run Locally

### Prerequisites
* **Java Development Kit (JDK 17 or higher)**
* **Node.js (v18+) & npm**
* **MySQL Server (Port 3306)**

---

### Step 1: Configure MySQL Database
Make sure MySQL is running on `localhost:3306` (or run `setup_mysql.bat` to apply `backend/database/schema.sql` & `seed_data.sql`):
```sql
CREATE DATABASE IF NOT EXISTS jobconnect;
```
Or run everything via **Docker Compose** (MySQL 8 + Spring Boot Backend + React Nginx Frontend):
```bash
docker-compose up --build
```
Or start the backend with the zero-setup **H2 MySQL-compatibility profile**:
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```

### Full Stack Developer & Database Tools (`/tools`)
* **Stack & DB Tools Workbench (`http://localhost:5173/tools`)**: Live MySQL & Hibernate ORM monitor, HikariCP pool gauges, JPA Schema explorer, Interactive read-only SQL Query Runner, and REST API tester.
* **Swagger UI**: `http://localhost:8080/swagger-ui.html`
* **Spring Actuator Health**: `http://localhost:8080/actuator/health`
Configure credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/jobconnect?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root123
spring.jpa.hibernate.ddl-auto=update
```

### Step 2: Start the Backend Server
Run via the provided automation script:
```bash
run_backend.bat
```
*Or manually via terminal:*
```bash
cd backend
mvn clean spring-boot:run
```
Backend API will start at: `http://localhost:8080`

### Step 3: Start the Frontend Client
Run via the automation script:
```bash
run_frontend.bat
```
*Or manually via terminal:*
```bash
npm install
npm run dev
```
Frontend will be available at: `http://localhost:5173`

---

## 🚀 Featured Projects by GADDE NITHISH

### 1. 💼 JobConnect – Full Stack Job Portal
* **Technologies:** React.js, Java, Spring Boot, Hibernate, Spring Data JPA, MySQL, REST APIs
* **Key Highlights:**
  * Built a full-stack job portal connecting job seekers and employers via an interactive, responsive web interface.
  * Implemented job search, dynamic filtering, bookmarking, resume submission, cover letters, and application tracking for candidates.
  * Built recruiter tools for posting jobs, managing applicants, and updating decision statuses in real-time.
  * Designed backend RESTful endpoints with Spring Boot and Spring Data JPA, backed by MySQL relational database.
  * Implemented an intelligent offline fallback mode to keep the application fully testable without an active server.
* **Repository:** [jobconnect-fullstack](https://github.com/Nithish1283/jobconnect-fullstack)

---

### 2. 🎓 Student Management System
* **Technologies:** Java, JSP, Servlets, JDBC, MySQL, HTML5, CSS3, JavaScript, Apache Tomcat
* **Architecture:** MVC (Model-View-Controller)
* **Key Highlights:**
  * Developed a web-based Student Management System following **MVC architecture** with Admin authentication and secure session management.
  * Implemented full **CRUD operations** (Add, View, Search, Update, Delete student records) utilizing DAO (Data Access Object) design patterns.
  * Ensured secure SQL execution and prevented SQL injection vulnerabilities using **`PreparedStatement`** in JDBC.
  * Designed a responsive UI with HTML5, CSS3, and JavaScript, packaged and deployed on **Apache Tomcat**.
* **Repository:** [Student Management System on GitHub](https://github.com/Nithish1283)

---

## 👨‍💻 About the Developer

<table align="center">
  <tr>
    <td align="center">
      <h3><b>GADDE NITHISH</b></h3>
      <p><b>Full Stack Java Developer</b></p>
      <p>📍 Kavali, Andhra Pradesh | 📞 +91 9032281283</p>
      <p>
        <a href="mailto:gaddenithishyadav@gmail.com"><img src="https://img.shields.io/badge/Email-gaddenithishyadav%40gmail.com-D14836?style=flat&logo=gmail&logoColor=white"/></a>
        <a href="https://github.com/Nithish1283"><img src="https://img.shields.io/badge/GitHub-Nithish1283-181717?style=flat&logo=github"/></a>
      </p>
    </td>
  </tr>
</table>

### 💼 Professional Summary
Computer Science and Engineering (Data Science) graduate with a solid foundation in Java, Object-Oriented Programming (OOP), and Full Stack Web Development. Proficient in Java, Spring Boot, Hibernate, JDBC, MySQL, React.js, JavaScript, HTML5, CSS3, JSP, and Servlets, with hands-on experience in MVC architecture, CRUD operations, RESTful services, database integration, session management, and exception handling.

### 💻 Technical Skills
* **Languages:** Java, Python
* **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3, JSP
* **Backend:** Java Servlets, JDBC, Spring, Spring Boot, Hibernate, Spring Data JPA
* **Database:** MySQL, Relational SQL Design
* **Core Concepts:** OOP, Collections Framework, CRUD, Exception Handling, MVC Architecture, Session Management, REST APIs, PreparedStatement
* **Tools & Platforms:** Eclipse IDE, VS Code, Git, GitHub, Apache Tomcat, Maven, MySQL Workbench, Postman

### 📜 Certifications
* **Full Stack Java Development** — Tap Academy (2026)
* **Full Stack Development (MERN) Internship** — SmartBridge (2025)
* **Data Science Master Virtual Internship** — EduSkills Foundation (2024)
* **Web Full Stack Development Internship** — EduSkills (2024)
* **Web Development & JavaScript Internship** — ExcelR Edtech Pvt. Ltd. (2024)

### 🎓 Education
* **B.Tech in Computer Science and Engineering (Data Science)** (2022 – 2026)  
  *Rise Krishna Sai Prakasam Group of Institutions, JNTU Kakinada* — CGPA: 6.5/10
* **Intermediate (MPC)** (2020 – 2022) — *Narayana Junior College*
* **SSC** (2019 – 2020) — *Rathnam E.M High School*

---

<div align="center">
  <sub>Designed & Developed by <a href="https://github.com/Nithish1283">GADDE NITHISH</a>. Star ⭐ this repository if you find it helpful!</sub>
</div>
