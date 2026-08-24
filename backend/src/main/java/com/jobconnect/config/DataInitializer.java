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

        // 2. Seed Job listings (15 Jobs with mix of Full-Time, Internship, Part-Time, Contract)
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
            "Frontend Developer Intern",
            employers.get("comp-2"),
            "Hyderabad, India",
            "Internship",
            "Entry Level",
            "₹40,000 - ₹60,000 / month",
            "HTML, CSS, JavaScript, React, TypeScript",
            "Microsoft is looking for a Frontend Web Development Intern. You will contribute to our user-facing platforms, build responsive elements, and design state routes.",
            "Currently pursuing Bachelor's or Master's in Computer Science or related fields., Strong hands-on foundations in HTML5, CSS3, JavaScript, and React framework., Familiarity with version control tools (Git/GitHub) and npm environments., Basic creative UI eye and interest in interactive user designs.",
            "Develop responsive and accessible web layouts for customer dashboards., Optimize frontend page elements for speed and desktop cross-compatibility., Collaborate with UI designers to build interactive page styles., Diagnose design conflicts and write documentation on component libraries.",
            "tech",
            "2026-08-24",
            "https://careers.microsoft.com/us/en/search-results?keywords=frontend%20intern"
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
            "Technical Writer (Part-Time)",
            employers.get("comp-1"),
            "Kolkata, India",
            "Part-time",
            "Entry Level",
            "₹1,50,000 - ₹2,50,000",
            "Technical Writing, Documentation, API Manuals, Markdown, Editing",
            "Join TCS as a Part-Time Technical Writer. You will assist our engineering groups by drafting product documentation, manual tutorials, and editing developer logs.",
            "Graduates in English, Communications, IT, or related degree options., Superb writing capabilities and attention to structural details., Basic understanding of software developer terminology (APIs, databases, coding syntax)., Familiarity with Markdown editors, MS Word, and documentation platforms.",
            "Write and edit comprehensive setup manuals for enterprise platforms., Draft clear developer API integration guides based on design notes., Structure release update reports and standardize writing styles., Coordinate with engineering teams to proofread project guides.",
            "tech",
            "2026-08-23",
            "https://www.linkedin.com/jobs/search/?keywords=TCS%20Technical%20Writer"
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
            "QA Manual Tester (Contract)",
            employers.get("comp-1"),
            "Chennai, India",
            "Contract",
            "Entry Level",
            "₹30,000 - ₹45,000 / month",
            "Manual Testing, Test Cases, Bug Tracking, Jira, SDLC",
            "Wipro is seeking a contract QA Manual Tester for client portals. You will execute test scenarios, track software defects in Jira, and verify responsive layouts.",
            "BCA, B.Sc Computer Science, or engineering graduates (0-1 years experience)., Basic understanding of Software Testing Life Cycle (STLC) and bug logs., Familiarity with Jira or similar issue tracking applications., Strong analytical attention to detail and logical testing mind.",
            "Execute pre-designed manual test scripts across web dashboards., Log bugs, capture screenshots, and document steps to reproduce issues in Jira., Perform regression tests on deployment modifications., Coordinate validation scripts with development coordinators.",
            "tech",
            "2026-08-22",
            "https://www.indeed.com/q-Wipro-Manual-Tester-jobs.html"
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
            "UI/UX Design Intern",
            employers.get("comp-2"),
            "Bengaluru, India",
            "Internship",
            "Entry Level",
            "₹50,000 - ₹75,000 / month",
            "Figma, Sketch, Prototyping, Wireframing, User Journeys",
            "Meta is hosting UI/UX Design Internships. You will help build wireframes, sketch application layouts, and outline interactive journeys.",
            "Currently pursuing Design, Human-Computer Interaction, or related degrees., Exceptional skills in Figma, Sketch, or Adobe Creative tools., Portfolio displaying clean mobile/web design samples., Solid knowledge of color grids, typography, and responsive grids.",
            "Design wireframes and user flow structures for digital products., Build high-fidelity prototypes to conduct user testing iterations., Establish and expand internal user design component libraries., Present design iterations to engineering and product teams.",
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

        createJob(
            "Software Engineering Intern",
            employers.get("comp-1"),
            "Remote (India)",
            "Internship",
            "Entry Level",
            "₹60,000 - ₹85,000 / month",
            "Node.js, Java, React, Distributed Systems, Cloud",
            "Netflix is offering a remote software engineering internship. Join our streaming operations, optimize routing configurations, and write clean microservices.",
            "Pursuing BS/MS in Computer Science or related quantitative field., Proficient in coding with Node.js, Python, or Java., Basic knowledge of cloud architecture (AWS) and RESTful API structures., Highly self-motivated to work in asynchronous remote project workflows.",
            "Build APIs and database scripts for platform infrastructure backend., Write unit tests to maintain product reliability and cover edge bugs., Participate in operational design reviews and team sprint syncs., Document API endpoints and deploy code changes to sandbox servers.",
            "tech",
            "2026-08-19",
            "https://www.linkedin.com/jobs/search/?keywords=Netflix%20Software%20Intern"
        );

        createJob(
            "Data Entry Clerk (Part-Time)",
            employers.get("comp-3"),
            "Remote (India)",
            "Part-time",
            "Entry Level",
            "₹15,00,000 - ₹25,00,000",
            "Excel, Data Entry, Database Entry, Typing, Accuracy",
            "Tesla is hiring a Part-Time Data Entry Clerk to log system component serials, structure supplier invoices, and update database fields.",
            "High school diploma or recent graduate in any discipline., Fast typing speeds (minimum 40 WPM) with high data entry accuracy., Solid knowledge of Google Sheets, Excel, and text editors., Reliable internet setup to work remotely.",
            "Input supplier and operations logistics data into internal tables., Verify data documents against raw scans to correct spelling errors., Organize spreadsheet sheets and categorize product serial codes., Report system logging issues to database administrators.",
            "support",
            "2026-08-19",
            "https://www.indeed.com/q-Tesla-Part-Time-jobs.html"
        );

        createJob(
            "Associate Cloud Consultant",
            employers.get("comp-5"),
            "Ahmedabad, India",
            "Full-time",
            "Entry Level",
            "₹5,00,000 - ₹7,50,000",
            "Cloud Computing, Linux, Kubernetes, Shell Scripting, Networking",
            "Start as an Associate Cloud Consultant at IBM. You will assist in deploying enterprise clients to hybrid cloud setups and configure Docker modules.",
            "Degree in Computer Science, IT, or related technical domains., Basic familiarity with Linux servers, networks, and bash scripting., Understand virtualization, containers (Docker), and cloud models., Strong presentation capabilities to communicate with client users.",
            "Support senior consultants in migrating customer applications to cloud portals., Configure Docker files and monitor deployment server states., Diagnose system connection lags and apply patches., Draft architecture layouts and client deployment logs.",
            "tech",
            "2026-08-18",
            "https://careers.ibm.com/search-results?keywords=fresher"
        );

        createJob(
            "Marketing Coordinator (Contract)",
            employers.get("comp-1"),
            "Mumbai, India",
            "Contract",
            "Entry Level",
            "₹35,000 - ₹50,000 / month",
            "Email Marketing, Social Media, Copywriting, Content Planning, Analytics",
            "Salesforce is seeking a contract Marketing Coordinator. You will draft email newsletters, manage brand social feeds, and log event attendance metrics.",
            "Degree in Marketing, Communications, Business, or related fields., Outstanding copywriting skills and eye for engaging social assets., Understand email tools (Mailchimp) and basic social media dashboards., Strong organization skills and ability to coordinate project schedules.",
            "Draft promotional copy for social feeds and weekly email newsletters., Track engagement metrics across campaigns and compile monthly briefs., Coordinate visual asset requirements with creative designer teams., Organize logistics for brand workshops and webinars.",
            "marketing",
            "2026-08-18",
            "https://www.linkedin.com/jobs/search/?keywords=Salesforce%20Marketing%20Fresher"
        );

        createJob(
            "Graphic Design Intern",
            employers.get("comp-2"),
            "Noida, India",
            "Internship",
            "Entry Level",
            "₹35,000 - ₹45,000 / month",
            "Photoshop, Illustrator, InDesign, Typography, Branding",
            "Adobe is seeking a creative Graphic Design Intern. You will design brand templates, edit visual icons, and coordinate with illustration groups.",
            "Currently pursuing Graphic Design, Fine Arts, or related programs., Expertise using Adobe Photoshop, Illustrator, and InDesign., Creative layout portfolio with modern typography design concepts., Able to take creative feedback and iterate design drafts.",
            "Design marketing flyers, visual icons, and social media banners., Prepare layout files for digital distribution and print production., Draft branding visual iterations based on campaign specifications., Organize and label digital design assets in common drives.",
            "design",
            "2026-08-17",
            "https://www.linkedin.com/jobs/search/?keywords=Adobe%20Design%20Intern"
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
