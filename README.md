# JobConnect | Fullstack Job Portal

JobConnect is a premium, high-fidelity fullstack job portal application built to connect candidates with enterprise employers. The application features a modern, colorful responsive UI and a robust Java Spring Boot backend backed by a MySQL database.

---

## 🎨 Design & Key Features

* **High-Contrast Colorful Theme**: Features a soft lavender wash page background (`#f5f3ff`), a stunning multi-gradient hero header banner, and custom elements.
* **Pastel Category Cards**: The dashboard categories (Tech, Design, Marketing, Finance, Healthcare, Support, HR, and Product) are custom-styled with unique individual pastel backgrounds and glowing hover shadows.
* **Indian Market Formatting**: All job packages, hourly rates, and range sliders are calibrated in **Indian Rupees (₹)** using Indian numbering grouping (Lakhs/Crores, e.g., `₹12,00,000`). Locations are seeded across key Indian tech hubs (Bengaluru, Mumbai, Chennai, Noida, Gurugram, Pune).
* **Double Dashboards**:
  * **Candidate Profile**: Search/filter jobs by type/experience/salary, save bookmarks, submit resume URLs + cover letters, and track application statuses.
  * **Employer Profile**: Post new job listings, track active listings, and manage candidate responses (shortlist, accept, reject) in real-time.
* **Direct External Redirects**: External job listings from LinkedIn, Naukri, and Indeed show colorful indicator badges. Clicking anywhere on these cards or titles immediately opens the original listing in a new browser tab.
* **Offline Fallback Mode**: The React client includes a smart fallback layer. If the Spring Boot/MySQL server is offline, the website will **automatically switch to local mock data and local storage**, ensuring the application remains fully functional and testable!

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Vanilla CSS, React Router |
| **Backend** | Java 17/25, Spring Boot 3.2.0, Tomcat (Embedded) |
| **ORM Framework** | Hibernate, Spring Data JPA |
| **Database** | MySQL (Port 3306) |

---

## 📂 Project Structure

```
job-portal/
│
├── backend/                  # Java Spring Boot Backend Maven Project
│   ├── src/main/java/        # Controllers, Entities, Repositories, Configs
│   ├── src/main/resources/   # application.properties (MySQL connection configs)
│   └── pom.xml               # Spring Boot Starter POM Configuration
│
├── src/                      # React Frontend Source Code
│   ├── components/           # Navbar, Footer, JobCard, SearchBar, Filters
│   ├── pages/                # Home, Jobs, JobDetails, Dashboard, Profile, Auth
│   ├── context/              # AuthContext, JobContext API and offline state
│   ├── styles/               # Scoped CSS stylesheets
│   └── App.jsx & main.jsx    # Application wiring and routing
│
├── run_frontend.bat          # Double-clickable script to start Vite dev server
└── run_backend.bat           # Double-clickable script to download Maven & start Spring Boot
```

---

## 🚀 How to Run the Application

### 1. Boot MySQL Database
Ensure your MySQL database is active on `localhost:3306` with username `root` and password `root123`. 
*(You can modify these credentials inside `backend/src/main/resources/application.properties` if needed).*

### 2. Launch the Backend Server
Double-click the **`run_backend.bat`** file in the root folder.
* **First Run**: The script will automatically download Apache Maven, compile the Java source code, generate the MySQL tables, and seed the default jobs.
* **Next Runs**: The server will start instantly in under a second.

### 3. Launch the Frontend Client
Double-click the **`run_frontend.bat`** file in the root folder.

### 4. Visit the Application
Open your web browser and navigate to:
👉 **[http://localhost:5173](http://localhost:5173)** *(or [http://127.0.0.1:5173](http://127.0.0.1:5173))*
