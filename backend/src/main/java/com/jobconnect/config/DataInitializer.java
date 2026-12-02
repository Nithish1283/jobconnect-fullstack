package com.jobconnect.config;

import com.jobconnect.model.Application;
import com.jobconnect.model.Job;
import com.jobconnect.model.SavedJob;
import com.jobconnect.model.User;
import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.SavedJobRepository;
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

    @Autowired
    private SavedJobRepository savedJobRepository;

    @Override
    public void run(String... args) throws Exception {
        // Clean and re-seed on startup in dependency order to respect MySQL foreign keys
        System.out.println("Cleaning old database seed to apply recent jobs and relational records...");
        savedJobRepository.deleteAll();
        applicationRepository.deleteAll();
        jobRepository.deleteAll();
        userRepository.deleteAll();

        System.out.println("Seeding default database records for JobConnect (MySQL + Hibernate)...");

        // 1. Seed Employer accounts
        Map<String, User> employers = new HashMap<>();

        employers.put("comp-1", createEmployer(
            "Google", "employer1@google.com", "password123", "G",
            "A global technology leader specializing in search, cloud computing, and AI architectures.",
            "Information Technology", "Bengaluru, India", "https://careers.google.com", "10,000+"
        ));

        employers.put("comp-2", createEmployer(
            "Microsoft", "employer2@microsoft.com", "password123", "MS",
            "A global software corporation providing cloud platforms, OS, and productivity suites.",
            "Information Technology", "Hyderabad, India", "https://careers.microsoft.com", "10,000+"
        ));

        employers.put("comp-3", createEmployer(
            "Amazon", "employer3@amazon.com", "password123", "AMZ",
            "A world leader in e-commerce, cloud computing (AWS), and logistics services.",
            "Information Technology", "Pune, India", "https://www.amazon.jobs", "10,000+"
        ));

        employers.put("comp-4", createEmployer(
            "Cognizant", "employer4@cognizant.com", "password123", "COG",
            "A global IT consulting firm delivering technology services and digital operations.",
            "Information Technology", "Coimbatore, India", "https://careers.cognizant.com", "10,000+"
        ));

        employers.put("comp-5", createEmployer(
            "Infosys", "employer5@infosys.com", "password123", "INF",
            "A leading global provider of business consulting, IT, and outsourcing services.",
            "Information Technology", "Mysore, India", "https://www.infosys.com/careers.html", "10,000+"
        ));

        // 2. Seed Demo Candidate account
        User demoCandidate = new User("Gadde Nithish", "candidate@jobconnect.com", "password123", "candidate");
        demoCandidate.setCandTitle("Full Stack Java & React Developer");
        demoCandidate.setCandBio("Passionate Full Stack Developer specializing in Java, Spring Boot, Hibernate, MySQL, SQL, and React 19.");
        demoCandidate.setCandSkills("Java, Spring Boot, Hibernate, MySQL, SQL, React, JavaScript, REST APIs, Git");
        demoCandidate.setCandExperience("1 to 3 Years");
        demoCandidate.setCandEducation("B.Tech in Computer Science & Engineering");
        demoCandidate.setCandResumeLink("https://github.com/Nithish1283");
        demoCandidate = userRepository.save(demoCandidate);

        // 3. Seed 28 Jobs across 4 Experience Tiers (Entry Level, 1 to 3 Years, 3 to 5 Years, Senior Level)
        // --- TIER 1: ENTRY LEVEL (0-1 YEAR) ---
        Job j1 = createJob("Software Engineer (Fresher)", employers.get("comp-1"), "Google", "Bengaluru, India", "Full-time", "Entry Level", "₹18,00,000 - ₹24,00,000",
            "Python, Java, C++, Data Structures, Algorithms",
            "Google Campus Careers: Start your software engineering career at Google. Build scalable cloud microservices and work on products serving billions.",
            "B.E./B.Tech/MCA 2025/2026 batch., Solid CS fundamentals and algorithms., Proficiency in Python, Java, or C++.",
            "Write clean maintainable code., Design scalable backend systems., Participate in code reviews.",
            "tech", "2026-11-04", "https://careers.google.com/jobs/results/?q=Software%20Engineer%20fresher", "Google Careers", "#0f9d58");

        createJob("Associate System Engineer (Fresher)", employers.get("comp-1"), "TCS (Tata Consultancy Services)", "Kolkata, India", "Full-time", "Entry Level", "₹4,20,000 - ₹6,50,000",
            "Java, SQL, HTML/CSS, JavaScript, SDLC",
            "Verified on Naukri: TCS is onboarding fresher engineering graduates for Associate System Engineer roles with comprehensive training on cloud stacks.",
            "B.E./B.Tech/MCA graduates with 60%+ aggregate., Knowledge of Java or Python., Familiarity with SQL queries and web technologies.",
            "Undergo technical training., Develop enterprise backend modules., Perform unit testing.",
            "tech", "2026-11-04", "https://www.naukri.com/fresher-software-engineer-jobs", "Naukri", "#275df5");

        createJob("System Engineer Trainee", employers.get("comp-5"), "Infosys", "Mysore, India", "Full-time", "Entry Level", "₹3,80,000 - ₹5,40,000",
            "Python, Java, SQL, Cloud Basics, Linux",
            "Foundit Exclusive: Train at Infosys Mysore campus and join enterprise development centers managing international client projects.",
            "Fresh engineering or CS graduates., Basic understanding of programming and relational databases., Strong communication skills.",
            "Attend structured training., Complete hands-on assessments., Support code maintenance and SQL queries.",
            "tech", "2026-11-03", "https://www.foundit.in/srp/results?query=Infosys%20Trainee%20Fresher", "Foundit", "#6929c4");

        Job j4 = createJob("Frontend Developer Intern", employers.get("comp-2"), "Microsoft", "Hyderabad, India", "Internship", "Entry Level", "₹45,000 - ₹65,000 / month",
            "HTML5, CSS3, JavaScript, React, TypeScript",
            "Live on Internshala & LinkedIn: Build accessible, dynamic web interfaces for Microsoft Teams and Office web platforms under senior mentorship.",
            "Pursuing Bachelor's or Master's in CS/IT., Strong foundations in HTML5, CSS3, JS, React., Familiarity with Git.",
            "Develop responsive web layouts., Optimize frontend performance., Collaborate with UI designers.",
            "tech", "2026-11-03", "https://careers.microsoft.com/us/en/search-results?keywords=frontend%20intern", "Internshala", "#008bdc");

        createJob("UI/UX Design Intern", employers.get("comp-2"), "Adobe", "Noida, India", "Internship", "Entry Level", "₹40,000 - ₹55,000 / month",
            "Figma, Sketch, Prototyping, Wireframing, Typography",
            "Featured on Internshala: Collaborate with Adobe Creative Cloud product designers to craft social assets, brand kits, and vector illustration packs.",
            "Pursuing Graphic Design or HCI degree., Proficient in Adobe CC and Figma., Portfolio showcasing visual hierarchy.",
            "Design promotional assets., Create vector illustrations and UI concepts., Maintain design repositories.",
            "design", "2026-11-02", "https://internshala.com/internships/graphic-design-internship", "Internshala", "#008bdc");

        createJob("Operations Associate (Fresher)", employers.get("comp-1"), "Apple", "Mumbai, India", "Full-time", "Entry Level", "₹7,50,000 - ₹11,00,000",
            "Excel, Communication, Data Entry, Reporting, Planning",
            "Official Apple Careers: Support Apple retail and corporate operations in India. Oversee logistics data streams and inventory planning.",
            "Bachelor's in Business Administration or Operations., Advanced spreadsheet proficiency., Strong organizational skills.",
            "Compile weekly sales reports., Coordinate logistics schedules., Support internal record keeping.",
            "finance", "2026-11-01", "https://careers.apple.com/en-in/search?search=Operations%20Associate", "Company Careers", "#12b886");

        createJob("Cloud Support Associate (Entry Level)", employers.get("comp-5"), "AWS Partner Network / CloudGen", "Bengaluru, India", "Full-time", "Entry Level", "₹6,00,000 - ₹9,00,000",
            "AWS, Linux, Networking, Shell Scripting, Troubleshooting",
            "Foundit Prime Live: Deliver 24/7 cloud infrastructure support, diagnose EC2/S3 connectivity, and resolve client ticket escalations.",
            "Degree in IT or CS., Understanding of core cloud concepts., Linux terminal and bash scripting.",
            "Monitor cloud infrastructure health., Triage network and server tickets., Draft incident documentation.",
            "support", "2026-11-01", "https://www.foundit.in/srp/results?query=Cloud%20Support%20Engineer%20Fresher", "Foundit", "#6929c4");

        // --- TIER 2: 1 TO 3 YEARS EXPERIENCE ---
        Job j8 = createJob("Junior React & Frontend Developer", employers.get("comp-2"), "Tech Mahindra", "Pune, India", "Full-time", "1 to 3 Years", "₹5,50,000 - ₹8,50,000",
            "React, JavaScript, TypeScript, HTML5, CSS3, Redux",
            "Live on Naukri: Build responsive single-page applications and client dashboards for telecom and automotive digital solutions (1 to 3 years experience).",
            "1 to 3 years building React.js web apps., REST APIs and Redux Toolkit., Responsive CSS design.",
            "Build reusable UI components., Integrate REST/GraphQL APIs., Write unit tests.",
            "tech", "2026-11-04", "https://www.naukri.com/react-developer-jobs", "Naukri", "#275df5");

        createJob("Graduate Data Analyst", employers.get("comp-3"), "Accenture", "Hyderabad, India", "Full-time", "1 to 3 Years", "₹6,00,000 - ₹9,50,000",
            "SQL, PowerBI, Python, Excel, Data Visualization",
            "Featured on Naukri: Join Accenture's Applied Intelligence practice. Analyze client KPIs, extract transactional data, and build PowerBI dashboards.",
            "1 to 3 years data analysis experience., Complex SQL queries and window functions., PowerBI or Tableau.",
            "Clean and validate transaction datasets., Design automated KPI dashboards., Present data insights.",
            "tech", "2026-11-03", "https://www.naukri.com/data-analyst-jobs", "Naukri", "#275df5");

        createJob("Python Backend Developer", employers.get("comp-4"), "Cognizant", "Chennai, India", "Full-time", "1 to 3 Years", "₹5,00,000 - ₹8,00,000",
            "Python, Django, FastAPI, PostgreSQL, REST APIs, Docker",
            "Naukri Verified: Cognizant is hiring Python Developers with 1 to 3 years experience for financial services microservices platforms.",
            "1 to 3 years Python/Django/FastAPI., PostgreSQL/MySQL query optimization., JWT and Docker.",
            "Develop RESTful backend APIs., Write efficient database migrations., Deploy to staging servers.",
            "tech", "2026-11-03", "https://www.naukri.com/python-developer-jobs", "Naukri", "#275df5");

        createJob("Junior Full Stack Developer", employers.get("comp-4"), "Cisco Systems", "Bengaluru, India", "Full-time", "1 to 3 Years", "₹9,00,000 - ₹14,00,000",
            "Node.js, React, MongoDB, Express, REST APIs, Docker",
            "Live on Indeed: Join Cisco's security enterprise solutions team. Develop web applications for network routers and telemetry dashboards.",
            "1 to 3 years Node.js and React., MongoDB and relational SQL databases., Security concepts (TLS, OAuth).",
            "Develop web portal microservices., Build automated CI/CD tests., Document REST API specs.",
            "tech", "2026-11-02", "https://www.indeed.com/q-Full-Stack-Developer-jobs.html", "Indeed", "#2164f3");

        createJob("Junior Cyber Security Analyst", employers.get("comp-2"), "Palo Alto Networks Ecosystem", "Noida, India", "Full-time", "1 to 3 Years", "₹7,50,000 - ₹11,50,000",
            "Network Security, SOC, SIEM, Wireshark, Python, Penetration Testing",
            "Indeed Verified: Monitor enterprise Security Operations Center (SOC) telemetry, investigate phishing attacks, and remediate vulnerability alerts.",
            "1 to 3 years SOC experience., OSI model and Wireshark packet analysis., SIEM tools (Splunk, QRadar).",
            "Monitor 24/7 threat detection alerts., Perform incident triage., Conduct vulnerability scans.",
            "tech", "2026-11-02", "https://www.indeed.com/q-Cyber-Security-Analyst-jobs.html", "Indeed", "#2164f3");

        createJob("Associate DevOps Engineer", employers.get("comp-1"), "Wipro", "Chennai, India", "Full-time", "1 to 3 Years", "₹5,00,000 - ₹8,00,000",
            "Docker, Kubernetes, Jenkins, Linux, Git, AWS",
            "Live on Foundit: Assist in building automated CI/CD delivery pipelines, managing Docker container fleets, and maintaining cloud server health.",
            "1 to 3 years DevOps experience., Linux, bash, Git., Docker, Kubernetes, Jenkins.",
            "Maintain CI/CD build pipelines., Manage container configurations., Monitor server metrics.",
            "tech", "2026-11-01", "https://www.foundit.in/srp/results?query=DevOps%20Engineer", "Foundit", "#6929c4");

        createJob("Associate Cloud Consultant", employers.get("comp-5"), "IBM", "Ahmedabad, India", "Full-time", "1 to 3 Years", "₹6,00,000 - ₹9,00,000",
            "Hybrid Cloud, Linux, Kubernetes, Red Hat OpenShift, Shell",
            "Official IBM Careers: Help enterprise clients modernize legacy monoliths onto IBM Red Hat OpenShift hybrid cloud architecture.",
            "1 to 3 years cloud consulting., Microservices and containers., Red Hat OpenShift.",
            "Containerize legacy apps., Configure build scripts., Support production migrations.",
            "tech", "2026-10-31", "https://careers.ibm.com/search-results?keywords=cloud%20consultant", "Company Careers", "#12b886");

        // --- TIER 3: 3 TO 5 YEARS EXPERIENCE ---
        createJob("Full Stack Web Engineer (3-5 yrs)", employers.get("comp-1"), "Netflix", "Remote (India)", "Full-time", "3 to 5 Years", "₹24,00,000 - ₹34,00,000",
            "Node.js, React, TypeScript, Distributed Systems, GraphQL, AWS",
            "LinkedIn Easy Apply: Join Netflix's streaming user experience team. Build high-concurrency Node.js microservices and dynamic React web apps.",
            "3 to 5 years full stack engineering., React, Node.js, Redis, GraphQL., AWS automated CI/CD.",
            "Architect high-throughput UI and APIs., Optimize playback latency., Mentor junior engineers.",
            "tech", "2026-11-04", "https://www.linkedin.com/jobs/search/?keywords=Netflix%20Software%20Engineer", "LinkedIn", "#0a66c2");

        createJob("Senior UI/UX Product Designer", employers.get("comp-2"), "Meta", "Bengaluru, India", "Full-time", "3 to 5 Years", "₹18,00,000 - ₹26,00,000",
            "Figma, Design Systems, User Research, Interaction Design, Prototyping",
            "Posted on LinkedIn: Design intuitive, delightful product journeys for Meta's messaging and social monetization interfaces.",
            "3 to 5 years product design., Strong portfolio and design systems., Mastery of Figma.",
            "Deliver end-to-end design solutions., Evolve multi-platform design systems., Facilitate design sprints.",
            "design", "2026-11-04", "https://www.linkedin.com/jobs/search/?keywords=Product%20Designer%20Meta", "LinkedIn", "#0a66c2");

        createJob("Cloud Solutions Specialist", employers.get("comp-2"), "Microsoft", "Hyderabad, India", "Full-time", "3 to 5 Years", "₹16,00,000 - ₹24,00,000",
            "Azure, Kubernetes, Terraform, C# / .NET, DevOps",
            "Official Microsoft Careers Portal: Empower enterprise Azure customers. Architect scalable cloud migrations and implement IaC with Terraform.",
            "3 to 5 years cloud architecture., Terraform, Bicep, Kubernetes., .NET Core or Java.",
            "Architect resilient Azure migrations., Automate IaC provisioning., Conduct architecture reviews.",
            "tech", "2026-11-03", "https://careers.microsoft.com/us/en/search-results?keywords=Azure%20Solutions%20Architect", "Company Careers", "#12b886");

        createJob("Big Data Systems Engineer", employers.get("comp-3"), "Amazon", "Pune, India", "Full-time", "3 to 5 Years", "₹20,00,000 - ₹30,00,000",
            "Spark, Scala, Python, AWS EMR, Kafka, Data Warehousing",
            "Official Amazon Jobs: Join Amazon Fulfillment Technologies. Build high-speed stream processing systems analyzing millions of logistics events per second.",
            "3 to 5 years big data with Spark and Kafka., Python, Scala, or Java., AWS EMR, Redshift, S3.",
            "Build batch and streaming pipelines., Design fault-tolerant data models., Productionize ML models.",
            "tech", "2026-11-03", "https://www.amazon.jobs/en/search?base_query=Big+Data+Engineer", "Company Careers", "#12b886");

        createJob("Senior QA Automation Lead", employers.get("comp-1"), "TCS", "Bengaluru, India", "Full-time", "3 to 5 Years", "₹10,00,000 - ₹15,00,000",
            "Selenium, Cypress, Java, Python, API Automation, CI/CD",
            "Naukri Top Pick: Lead automated testing frameworks for banking and healthcare enterprise web portals.",
            "3 to 5 years automation frameworks., Selenium, Cypress, or Playwright., RestAssured and Jenkins.",
            "Architect E2E regression suites., Mentor junior QA engineers., Provide release readiness sign-offs.",
            "tech", "2026-11-02", "https://www.naukri.com/qa-automation-lead-jobs", "Naukri", "#275df5");

        createJob("AI/ML Computer Vision Engineer", employers.get("comp-1"), "NVIDIA AI Ecosystem Partner", "Hyderabad, India", "Full-time", "3 to 5 Years", "₹18,00,000 - ₹28,00,000",
            "PyTorch, OpenCV, TensorRT, Python, CUDA, Deep Learning",
            "Trending on LinkedIn: Develop and deploy real-time object detection, video segmentation, and neural perception models on GPU edge devices.",
            "3 to 5 years computer vision models., PyTorch, OpenCV, TensorRT., Linux / Docker edge deployment.",
            "Train and benchmark YOLO/DETR models., Optimize inference to 60+ FPS., Build data pipelines.",
            "tech", "2026-11-01", "https://www.linkedin.com/jobs/search/?keywords=Computer%20Vision%20Engineer", "LinkedIn", "#0a66c2");

        createJob("Senior Financial Analyst", employers.get("comp-3"), "Apex Finance Group", "New Delhi, India", "Full-time", "3 to 5 Years", "₹12,00,000 - ₹18,00,000",
            "Financial Modeling, Excel, Data Forecasting, SQL, Tableau",
            "Indeed Verified: Support asset management and corporate development with financial forecasting, budget variance, and investment appraisal.",
            "3 to 5 years corporate finance., Advanced Excel and DCF modeling., SQL and Tableau.",
            "Build multi-year financial models., Perform variance analysis., Streamline SQL reporting.",
            "finance", "2026-10-30", "https://www.indeed.com/q-Senior-Financial-Analyst-jobs.html", "Indeed", "#2164f3");

        // --- TIER 4: SENIOR LEVEL (5+ YEARS) ---
        createJob("Staff Software Engineer (5+ yrs)", employers.get("comp-1"), "Google", "Bengaluru, India", "Full-time", "Senior Level", "₹45,00,000 - ₹70,00,000",
            "Go, C++, Distributed Systems, Kubernetes, System Architecture, Leadership",
            "Official Google Careers Portal: Lead strategic technical architecture for Google Cloud infrastructure. Drive multi-region resiliency.",
            "5+ years software architecture., Planet-scale distributed systems., Go, C++, or Java leadership.",
            "Define multi-year technical vision., Solve consensus and throughput challenges., Mentor senior engineers.",
            "tech", "2026-11-04", "https://careers.google.com/jobs/results/?q=Staff%20Software%20Engineer", "Google Careers", "#0f9d58");

        createJob("Principal Cloud Architect", employers.get("comp-3"), "AWS / Amazon", "Bengaluru, India", "Full-time", "Senior Level", "₹40,00,000 - ₹65,00,000",
            "AWS Solutions, Cloud Governance, Enterprise Architecture, Terraform, Security",
            "Official Amazon Jobs Portal: Advise Fortune 500 enterprises on multi-million dollar cloud transformations and zero-trust security postures.",
            "5+ years enterprise cloud architecture., Mastery of AWS ecosystem., AWS Solutions Architect Professional.",
            "Advise C-suite enterprise programs., Design zero-trust architectures., Lead critical migrations.",
            "tech", "2026-11-04", "https://www.amazon.jobs/en/search?base_query=Principal+Solutions+Architect", "Company Careers", "#12b886");

        createJob("Lead Full Stack Architect", employers.get("comp-2"), "Microsoft", "Hyderabad, India", "Full-time", "Senior Level", "₹38,00,000 - ₹55,00,000",
            "React, TypeScript, .NET Core, Azure, Micro-frontends, GraphQL",
            "LinkedIn Easy Apply: Architect enterprise web collaboration applications for Microsoft 365. Drive micro-frontend architectures.",
            "5+ years enterprise web apps., Micro-frontends and React/TypeScript., .NET Core and Azure.",
            "Direct web architecture standards., Enforce accessibility and security., Design unified GraphQL gateways.",
            "tech", "2026-11-03", "https://www.linkedin.com/jobs/search/?keywords=Microsoft%20Software%20Architect", "LinkedIn", "#0a66c2");

        createJob("Enterprise Solutions Director", employers.get("comp-5"), "Infosys", "Bengaluru, India", "Full-time", "Senior Level", "₹32,00,000 - ₹48,00,000",
            "Enterprise Architecture, Client Delivery, Digital Transformation, Agile Leadership",
            "Featured on Naukri: Lead multi-million dollar digital transformation delivery accounts across North America and Europe.",
            "5+ years technology delivery leadership., Managing 50+ person engineering teams., Cloud, AI, DevOps stacks.",
            "Own P&L and delivery excellence., Provide architecture oversight., Pitch innovation solutions.",
            "tech", "2026-11-02", "https://www.naukri.com/enterprise-solutions-director-jobs", "Naukri", "#275df5");

        createJob("Chief Information Security Specialist", employers.get("comp-4"), "Palo Alto / Cisco Ecosystem", "Mumbai, India", "Full-time", "Senior Level", "₹35,00,000 - ₹50,00,000",
            "Cyber Security, Zero Trust, Threat Intelligence, ISO 27001, CISM, CISSP",
            "Indeed Top Pick: Direct enterprise cyber defense strategies, oversee zero-trust cloud network security, and manage compliance audits.",
            "5+ years senior info-sec management., CISSP, CISM, or CCISO., ISO 27001, SOC2, HIPAA.",
            "Enforce cybersecurity governance., Lead red/blue team exercises., Oversee incident management.",
            "tech", "2026-11-02", "https://www.indeed.com/q-Chief-Information-Security-Officer-jobs.html", "Indeed", "#2164f3");

        createJob("Director of Product Engineering", employers.get("comp-1"), "Salesforce", "Bengaluru, India", "Full-time", "Senior Level", "₹42,00,000 - ₹62,00,000",
            "Product Engineering, SaaS Scale, Team Management, Agile, Cloud Systems",
            "Posted on LinkedIn: Head Salesforce Customer 360 engineering groups. Lead software delivery, developer velocity, and platform reliability.",
            "5+ years leading engineering orgs., Scaling multi-tenant SaaS products., Partnering with product leaders.",
            "Lead 40+ engineers and leads., Drive engineering roadmaps., Establish DORA and reliability metrics.",
            "tech", "2026-11-01", "https://www.linkedin.com/jobs/search/?keywords=Salesforce%20Director%20Engineering", "LinkedIn", "#0a66c2");

        createJob("Senior Principal AI Architect", employers.get("comp-2"), "Meta AI", "Bengaluru, India", "Full-time", "Senior Level", "₹50,00,000 - ₹80,00,000",
            "LLM Architecture, PyTorch, Distributed Training, CUDA, Generative AI, Transformers",
            "Foundit / LinkedIn Feature: Lead foundational AI model training, GPU cluster acceleration, and multimodal generative AI architectures.",
            "5+ years deep learning research & AI systems., PyTorch, Megatron-LM, DeepSpeed., PhD/Master's in CS/ML.",
            "Design frontier generative AI models., Optimize petascale GPU training., Guide research scientists.",
            "tech", "2026-11-01", "https://www.linkedin.com/jobs/search/?keywords=Principal%20AI%20Architect", "LinkedIn", "#0a66c2");

        // 4. Seed sample Application & SavedJob records so SQL joins/analytics are populated immediately
        Application sampleApp1 = new Application();
        sampleApp1.setJob(j8);
        sampleApp1.setCandidate(demoCandidate);
        sampleApp1.setResumeLink("https://github.com/Nithish1283");
        sampleApp1.setCoverLetter("Experienced in React 19, Spring Boot, Hibernate, and MySQL full stack architecture.");
        sampleApp1.setStatus("Shortlisted");
        sampleApp1.setAppliedDate("2026-11-04");
        applicationRepository.save(sampleApp1);

        Application sampleApp2 = new Application();
        sampleApp2.setJob(j1);
        sampleApp2.setCandidate(demoCandidate);
        sampleApp2.setResumeLink("https://github.com/Nithish1283");
        sampleApp2.setCoverLetter("Strong DSA, Java, Python, and SQL background.");
        sampleApp2.setStatus("Pending");
        sampleApp2.setAppliedDate("2026-11-04");
        applicationRepository.save(sampleApp2);

        savedJobRepository.save(new SavedJob(j1, demoCandidate));
        savedJobRepository.save(new SavedJob(j4, demoCandidate));

        System.out.println("JobConnect database seeding complete! Seeded 28 jobs across 4 experience tiers + relational records.");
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

    private Job createJob(
            String title, User employer, String companyName, String location, String type, String experience,
            String salary, String skills, String description, String requirements,
            String responsibilities, String category, String postedDate, String externalUrl,
            String source, String portalColor) {

        Job job = new Job();
        job.setTitle(title);
        job.setEmployer(employer);
        job.setCompany(companyName != null ? companyName : employer.getEmpCompanyName());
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
        job.setSource(source);
        job.setPortalColor(portalColor);
        return jobRepository.save(job);
    }
}
