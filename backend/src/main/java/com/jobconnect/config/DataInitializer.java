package com.jobconnect.config;

import com.jobconnect.model.Job;
import com.jobconnect.model.User;
import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Override
    public void run(String... args) throws Exception {
        // Always clean and re-seed on startup to keep data fresh with new search links and dates
        System.out.println("Cleaning old database seed to apply recent jobs and active search URLs...");
        applicationRepository.deleteAll();
        jobRepository.deleteAll();
        userRepository.deleteAll();

        System.out.println("Seeding default database records for JobConnect (MySQL)...");

        // 1. Seed Employer accounts
        Map<String, User> employers = new HashMap<>();

        User tc = createEmployer(
            "Google",
            "employer1@google.com",
            "password123",
            "G",
            "A global technology leader specializing in search, cloud computing, and AI architectures.",
            "Information Technology",
            "Bengaluru, India",
            "https://careers.google.com",
            "10,000+"
        );
        employers.put("comp-1", tc);

        User pc = createEmployer(
            "Microsoft",
            "employer2@microsoft.com",
            "password123",
            "MS",
            "A global software corporation providing cloud platforms, OS, and productivity suites.",
            "Information Technology",
            "Hyderabad, India",
            "https://careers.microsoft.com",
            "10,000+"
        );
        employers.put("comp-2", pc);

        User af = createEmployer(
            "Amazon",
            "employer3@amazon.com",
            "password123",
            "AMZ",
            "A world leader in e-commerce, cloud computing (AWS), and logistics services.",
            "Information Technology",
            "Pune, India",
            "https://www.amazon.jobs",
            "10,000+"
        );
        employers.put("comp-3", af);

        User hp = createEmployer(
            "Cognizant",
            "employer4@cognizant.com",
            "password123",
            "COG",
            "A global IT consulting firm delivering technology services and digital operations.",
            "Information Technology",
            "Coimbatore, India",
            "https://careers.cognizant.com",
            "10,000+"
        );
        employers.put("comp-4", hp);

        User vm = createEmployer(
            "Infosys",
            "employer5@infosys.com",
            "password123",
            "INF",
            "A leading global provider of business consulting, IT, and outsourcing services.",
            "Information Technology",
            "Mysore, India",
            "https://www.infosys.com/careers.html",
            "10,000+"
        );
        employers.put("comp-5", vm);

        // 2. Seed Job listings
        createJob(
            "Software Engineer (Fresher)",
            employers.get("comp-1"),
            "Bengaluru, India",
            "Full-time",
            "Entry Level",
            "₹15,00,000 - ₹20,00,000",
            "Python, Java, C++, Data Structures, Algorithms",
            "Start your software engineering career at Google. You will collaborate on projects scaling across billions of users, design clean algorithms, and work in product development.",
            "Bachelor's degree in Computer Science, related technical field, or equivalent experience., Solid understanding of computer science fundamentals, data structures, and algorithms., Proficiency in one or more general-purpose programming languages including Python, Java, or C++., Excellent communication and cooperative engineering team skills.",
            "Write clean, readable, and highly maintainable application code., Help design and implement next-generation scalable backend systems., Participate in sprint design planning and technical code reviews., Diagnose, debug, and fix performance issues in production modules.",
            "tech",
            "2026-08-24",
            "https://careers.google.com/jobs/results/?q=Software%20Engineer%20fresher"
        );

        createJob(
            "Support Engineer (Entry Level)",
            employers.get("comp-2"),
            "Hyderabad, India",
            "Full-time",
            "Entry Level",
            "₹8,00,000 - ₹12,00,000",
            "Windows Server, SQL, Networking, Troubleshooting, Active Directory",
            "Join Microsoft as a Support Engineer. You will solve complex customer cloud environment issues, diagnose server states, and assist enterprise teams.",
            "Degree in IT, Computer Science, or engineering graduates (0-2 years experience)., Basic understanding of operating system concepts, networking (TCP/IP), and databases., Strong customer service focus and analytical troubleshooting mindset., Certifications in Azure or CCNA are a plus but not required.",
            "Address technical support cases from enterprise cloud customers., Identify server-side software glitches and coordinate solutions with developers., Draft technical documentation and knowledge-base guides for clients., Provide exceptional support via chat, email, and live debugging calls.",
            "support",
            "2026-08-24",
            "https://careers.microsoft.com/us/en/search-results?keywords=support%20engineer%20fresher"
        );

        createJob(
            "Graduate Systems Analyst",
            employers.get("comp-3"),
            "Pune, India",
            "Full-time",
            "Entry Level",
            "₹9,00,000 - ₹13,00,000",
            "SQL, Excel, Data Analysis, Python, Tableau",
            "Amazon is seeking a Graduate Systems Analyst to help monitor inventory operations, analyze supply chain datasets, and build executive dashboards.",
            "Recent graduate in Finance, Engineering, Business Analytics, or related quantitative field., Strong analytical skills with SQL knowledge and advanced Excel functions., Basic familiarity with Python data libraries (Pandas) and Tableau dashboards., High attention to detail and strong quantitative reasoning skills.",
            "Extract and analyze database queries to optimize supply chain inventory flow., Design and maintain automated dashboards reporting operation metrics., Identify operational bottlenecks and recommend data-driven upgrades., Coordinate system requirements with product and operations groups.",
            "tech",
            "2026-08-23",
            "https://www.amazon.jobs/en/search?base_query=graduate+analyst"
        );

        createJob(
            "Associate System Engineer",
            employers.get("comp-1"),
            "Kolkata, India",
            "Full-time",
            "Entry Level",
            "₹4,00,000 - ₹6,00,000",
            "Java, SQL, HTML/CSS, JavaScript, SDLC",
            "Kickstart your tech career with TCS as an Associate System Engineer. We provide extensive training on software domains, databases, and enterprise platforms.",
            "B.E. / B.Tech / MCA graduates with aggregate 60% or above score., Basic knowledge of Object-Oriented programming (Java, Python, or C++)., Familiarity with web technologies (HTML, CSS, JavaScript) and database queries., Willingness to learn new frameworks and enterprise tech stacks.",
            "Undergo specialized technical training on software development stacks., Write clean, documented code modules under senior engineering guidance., Perform unit testing and document system user manuals., Assist in deploying updates on production environments.",
            "tech",
            "2026-08-23",
            "https://www.linkedin.com/jobs/search/?keywords=TCS%20Associate%20System%20Engineer"
        );

        createJob(
            "System Engineer Trainee",
            employers.get("comp-5"),
            "Mysore, India",
            "Full-time",
            "Entry Level",
            "₹3,60,000 - ₹5,00,000",
            "Python, Java, SQL, Cloud Basics, Linux",
            "Infosys is hiring System Engineer Trainees for our Mysore campus. You will undergo industry-leading training before assignment to global client projects.",
            "Recent engineering or science graduates (CS, IT, ECE, Mathematics)., Basic understanding of programming concepts and databases., Analytical mindset with strong verbal and written communication., Ability to work in collaborative client-facing project environments.",
            "Attend structured classroom training on backend and frontend technologies., Complete hands-on projects and coding assessments., Support senior engineers with code maintenance and database queries., Adhere to delivery standards and document module modifications.",
            "tech",
            "2026-08-22",
            "https://www.naukri.com/infosys-system-engineer-trainee-jobs"
        );

        createJob(
            "Project Engineer (Fresher)",
            employers.get("comp-1"),
            "Chennai, India",
            "Full-time",
            "Entry Level",
            "₹3,50,000 - ₹4,80,000",
            "C#, .NET, SQL, HTML, Testing",
            "Wipro is seeking fresher Project Engineers to assist in building enterprise portal applications. We offer comprehensive training and career path rotation.",
            "Graduates in engineering (any stream) or computer applications (BCA/B.Sc)., Basic programming understanding and strong logical aptitude., Knowledge of database basics (SQL joins and queries)., Strong adaptability to learn cloud and web engineering tools.",
            "Develop system modules in C#/.NET or modern JavaScript frameworks., Execute test cases to ensure compliance with product layouts., Submit weekly progress reports and coordinate with module leads., Maintain code documents and track release versions in Git.",
            "tech",
            "2026-08-22",
            "https://www.indeed.com/q-Wipro-Project-Engineer-jobs.html"
        );

        createJob(
            "Programmer Analyst Trainee",
            employers.get("comp-4"),
            "Coimbatore, India",
            "Full-time",
            "Entry Level",
            "₹4,00,000 - ₹5,50,000",
            "Java, Spring Boot, SQL, Git, CSS",
            "Join Cognizant as a Programmer Analyst Trainee. You will assist in software coding, database support, and system integration projects.",
            "B.Tech / B.E. / MCA/ M.Sc IT graduates., Basic coding concepts in Java, C#, or React., Understand relational databases (SQL, tables, basic queries)., Strong analytical ability and team collaboration skills.",
            "Write software scripts under senior engineer directions., Conduct system testing, document test results, and fix code bugs., Maintain application structures and database backups., Participate in tech domain training bootcamps.",
            "tech",
            "2026-08-21",
            "https://www.naukri.com/cognizant-programmer-analyst-trainee-jobs"
        );

        createJob(
            "Frontend Engineer (Entry Level)",
            employers.get("comp-2"),
            "Bengaluru, India",
            "Full-time",
            "Entry Level",
            "₹18,00,000 - ₹24,00,000",
            "React, JavaScript, HTML5, CSS3, Git",
            "Meta is seeking an Entry-Level Frontend Engineer to join our product UI groups. You will help build responsive, high-performance web templates for global users.",
            "CS/IT degree or equivalent web development portfolios., Strong JavaScript skills, with experience using React or Vue., Solid knowledge of web styling (CSS Flexbox, CSS Grid) and design consistency., Familiarity with version control systems (Git/Github).",
            "Build modular React components matching design specifications., Optimize website layout rendering speeds and browser accessibility., Collaborate with UI designers on style sheets and flow guidelines., Test component displays across various desktop and mobile platforms.",
            "design",
            "2026-08-21",
            "https://www.linkedin.com/jobs/search/?keywords=Meta%20Frontend%20Engineer"
        );

        createJob(
            "Operations Associate (Fresher)",
            employers.get("comp-1"),
            "Mumbai, India",
            "Full-time",
            "Entry Level",
            "₹7,00,000 - ₹10,00,000",
            "Excel, Communication, Data Entry, Reporting, Planning",
            "Apple is looking for a Fresher Operations Associate to assist our sales operations, query logs, compile spreadsheets, and coordinate logistics schedules.",
            "Bachelor's degree in Business Administration, Operations, or related field., Advanced knowledge of spreadsheets (Excel/Google Sheets) and slides., Outstanding communication and organizational capability., Empathetic, meticulous, and eager to learn corporate operations.",
            "Compile weekly sales performance reports using spreadsheet tools., Coordinate shipment and scheduling requirements with logistics partners., Identify operational process delays and suggest workflow upgrades., Support internal departments with logistics and record keeping.",
            "finance",
            "2026-08-20",
            "https://careers.apple.com/en-in/search?search=Operations%20Associate"
        );

        createJob(
            "Graduate Engineer Trainee",
            employers.get("comp-4"),
            "Noida, India",
            "Full-time",
            "Entry Level",
            "₹3,80,000 - ₹5,00,000",
            "C++, Java, SQL, Network Basics, Testing",
            "Start your engineering journey as a Graduate Engineer Trainee at HCLTech. You will gain hands-on training in client projects, testing systems, and server networks.",
            "Engineering graduates (0-1 years experience) in CS, IT, or Telecommunications., Basic understanding of programming (Java or C++) and relational databases., Problem-solving logical aptitude and willingness to work shifts., Effective communication skills.",
            "Write system scripts and code updates under manager review., Conduct unit testing and document technical workflows., Coordinate database queries and network diagnostics., Support client support desks during release pipelines.",
            "tech",
            "2026-08-20",
            "https://www.naukri.com/hcl-graduate-engineer-trainee-jobs"
        );

        System.out.println("JobConnect database seeding complete!");
    }

    private User createEmployer(
            String name, String email, String password, String logo, String bio,
            String industry, String location, String website, String companySize) {
        
        User emp = new User(name, email, password, "employer");
        emp.setEmpCompanyName(name);
        emp.setEmpLogo(logo);
        emp.setEmpBio(bio);
        emp.setEmpIndustry(industry);
        emp.setEmpLocation(location);
        emp.setEmpWebsite(website);
        emp.setEmpCompanySize(companySize);
        return userRepository.save(emp);
    }

    private void createJob(
            String title, User employer, String location, String type, String experience,
            String salary, String skills, String description, String requirements,
            String responsibilities, String category, String postedDate) {
        createJob(title, employer, location, type, experience, salary, skills, description, requirements, responsibilities, category, postedDate, null);
    }

    private void createJob(
            String title, User employer, String location, String type, String experience,
            String salary, String skills, String description, String requirements,
            String responsibilities, String category, String postedDate, String externalUrl) {
        
        Job job = new Job();
        job.setTitle(title);
        job.setEmployer(employer);
        job.setCompany(employer.getEmpCompanyName());
        job.setLocation(location);
        job.setType(type);
        job.setExperience(experience);
        job.setSalary(salary);
        job.setSkills(skills);
        job.setDescription(description);
        job.setRequirements(requirements);
        job.setResponsibilities(responsibilities);
        job.setCategory(category);
        job.setPostedDate(postedDate);
        job.setExternalUrl(externalUrl);
        jobRepository.save(job);
    }
}
