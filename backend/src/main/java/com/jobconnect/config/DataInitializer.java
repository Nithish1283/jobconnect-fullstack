package com.jobconnect.config;

import com.jobconnect.model.Job;
import com.jobconnect.model.User;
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

    @Override
    public void run(String... args) throws Exception {
        // If the database has already been seeded with all 10 external links, skip
        long externalJobsCount = jobRepository.findAll().stream()
                .filter(j -> j.getExternalUrl() != null)
                .count();
        if (externalJobsCount >= 10) {
            return;
        }

        // Clean old seed data if it lacks external URLs
        if (jobRepository.count() > 0 || userRepository.count() > 0) {
            System.out.println("Cleaning old database seed to apply new schema...");
            jobRepository.deleteAll();
            userRepository.deleteAll();
        }

        System.out.println("Seeding default database records for JobConnect (MySQL)...");

        // 1. Seed Employer accounts
        Map<String, User> employers = new HashMap<>();

        User tc = createEmployer(
            "TechCorp Solutions",
            "employer1@techcorp.com",
            "password123",
            "TC",
            "A leading technology solution provider specializing in cloud computing, enterprise software, and artificial intelligence architectures.",
            "Information Technology",
            "Bengaluru, India",
            "https://techcorp.example.com",
            "1,000 - 5,000"
        );
        employers.put("comp-1", tc);

        User pc = createEmployer(
            "PixelCraft Design",
            "employer2@pixelcraft.com",
            "password123",
            "PC",
            "An award-winning creative agency focused on digital branding, UI/UX design, and premium product design across web and mobile platforms.",
            "Design & Creative",
            "Mumbai, India",
            "https://pixelcraft.example.com",
            "100 - 500"
        );
        employers.put("comp-2", pc);

        User af = createEmployer(
            "Apex Finance Group",
            "employer3@apexfinance.com",
            "password123",
            "AF",
            "A global financial service firm providing investment banking, wealth management, and strategic financial advisory services.",
            "Finance & Banking",
            "New Delhi, India",
            "https://apexfinance.example.com",
            "5,000 - 10,000"
        );
        employers.put("comp-3", af);

        User hp = createEmployer(
            "HealthPure Systems",
            "employer4@healthpure.com",
            "password123",
            "HP",
            "Innovating health-tech solutions to improve clinical operations and patient care metrics through smart digital platforms.",
            "Healthcare & Life Sciences",
            "Chennai, India",
            "https://healthpure.example.com",
            "500 - 1,000"
        );
        employers.put("comp-4", hp);

        User vm = createEmployer(
            "Vortex Marketing Agency",
            "employer5@vortex.com",
            "password123",
            "VM",
            "A results-oriented marketing agency focusing on data-driven growth strategies, SEO, SEM, and brand management campaigns.",
            "Marketing & Advertising",
            "Noida, India",
            "https://vortex.example.com",
            "200 - 500"
        );
        employers.put("comp-5", vm);

        // 2. Seed Job listings
        createJob(
            "Senior Full Stack Engineer",
            employers.get("comp-1"),
            "Bengaluru, India",
            "Full-time",
            "Senior",
            "₹12,00,000 - ₹18,00,000",
            "React, Node.js, Express, PostgreSQL, AWS",
            "We are seeking a talented Senior Full Stack Engineer to lead the design and development of our next-generation cloud collaboration platforms. You will work with dynamic cross-functional teams to deliver scale and reliability.",
            "5+ years of experience building scalable web applications., Proficient in modern JavaScript/TypeScript, React, and server side runtime like Node.js., Experience with relational and non-relational databases (PostgreSQL, MongoDB)., Solid knowledge of cloud infrastructure, specifically AWS or GCP., Excellent communication and collaborative problem-solving skills.",
            "Architect, develop, and maintain clean and robust backend APIs and frontend UI components., Optimize applications for maximum speed, security, and scalability., Mentor junior team members and conduct constructive code reviews., Collaborate with UX/UI designers and product managers to map feature specifications.",
            "tech",
            "2026-08-24",
            "https://www.linkedin.com/jobs/search/?keywords=Senior%20Full%20Stack%20Engineer"
        );

        createJob(
            "Lead UI/UX Designer",
            employers.get("comp-2"),
            "Mumbai, India",
            "Full-time",
            "Lead",
            "₹10,00,000 - ₹15,00,000",
            "Figma, Adobe XD, Prototyping, User Research, Wireframing",
            "PixelCraft is looking for an analytical and highly creative Lead UI/UX Designer to orchestrate beautiful user journeys and cohesive visual identities for our SaaS customers.",
            "6+ years of UI/UX design experience with a strong portfolio showcasing complex SaaS designs., Mastery of Figma, Sketch, Adobe Creative Suite, and prototyping software., Strong understanding of user-centric design methodologies and responsive grids., Experience leading user research, usability testing, and interpreting analytics., Basic understanding of front-end technologies (HTML/CSS) is a plus.",
            "Drive UX strategy and create visually stunning UI designs from concept to execution., Develop user personas, wireframes, user flows, and interactive prototypes., Establish and scale design systems and pattern libraries for cross-functional usage., Work closely with developers to ensure final implementations match design fidelity.",
            "design",
            "2026-08-24",
            "https://www.naukri.com/lead-ui-ux-designer-jobs"
        );

        createJob(
            "Financial Analyst",
            employers.get("comp-3"),
            "New Delhi, India",
            "Full-time",
            "Mid Level",
            "₹6,00,000 - ₹9,00,000",
            "Excel, Financial Modeling, Data Analysis, SQL, Tableau",
            "Apex Finance Group is seeking a Mid-Level Financial Analyst to support our asset management and corporate development division with data forecasting and investment analysis.",
            "Bachelor's degree in Finance, Economics, or related quantitative field., 3+ years of experience in corporate finance, investment banking, or financial modeling., Advanced Excel skills (VBA, complex macros, pivot tables) and financial statements comprehension., Strong analytical skills with SQL or Tableau experience for data queries., Detail-oriented with strong business writing skills.",
            "Build and maintain detailed financial forecasting models to analyze market opportunities., Perform monthly and quarterly budget variance analysis and report to executive leadership., Conduct industry competitive research to support strategic investment decisions., Collaborate with accounting teams to streamline financial reporting workflows.",
            "finance",
            "2026-08-23",
            "https://www.indeed.com/q-Financial-Analyst-jobs.html"
        );

        createJob(
            "Senior Product Manager",
            employers.get("comp-1"),
            "Remote (India)",
            "Full-time",
            "Senior",
            "₹18,00,000 - ₹25,00,000",
            "Product Strategy, Agile, Jira, User Stories, Analytics",
            "We are hiring a Senior Product Manager to spearhead our AI-powered analytical dashboard software. You will lead the roadmap and guide engineering teams on value-driven delivery.",
            "5+ years of Product Management experience in a B2B SaaS environment., Proven track record of launching successful software products from concept to market., Expertise in Agile/Scrum methodologies, writing user stories, and managing backlog backlog., Strong quantitative analysis skills (Amplitude, Google Analytics, SQL)., Outstanding presentation skills and ability to align diverse stakeholders.",
            "Define product vision, strategy, and execute the roadmap based on user feedback and metrics., Write comprehensive PRDs, wireframe ideas, and run sprint planning with engineering leaders., Conduct competitive market analyses and coordinate with marketing on product launch campaigns., Analyze post-launch feedback metrics to continuously iterate and refine user engagement.",
            "product",
            "2026-08-23",
            "https://careers.google.com/jobs/results/?q=Senior%20Product%20Manager"
        );

        createJob(
            "Digital Marketing Specialist",
            employers.get("comp-5"),
            "Noida, India",
            "Full-time",
            "Mid Level",
            "₹5,00,000 - ₹8,00,000",
            "Google Ads, SEO, Copywriting, Social Media, Email Marketing",
            "Vortex Marketing is seeking an energetic Digital Marketing Specialist to execute, analyze, and optimize digital growth campaigns for major clients in ecommerce and consumer tech.",
            "3+ years of hands-on digital marketing experience (agency side preferred)., Certified in Google Analytics and Google Ads, with proven ROI optimization histories., Deep understanding of SEO practices, backlink strategies, and keyword tools., Excellent copywriting skills and a creative eye for social media ad creatives., Familiarity with marketing automation tools (HubSpot, Mailchimp).",
            "Plan, launch, and manage multi-channel paid search and paid social advertising campaigns., Write engaging ad copies and brief designer teams on visual assets required., Monitor analytics dashboards to compile weekly performance reports for clients., Perform A/B tests on landing pages to systematically increase conversion rates.",
            "marketing",
            "2026-08-22",
            "https://www.naukri.com/digital-marketing-specialist-jobs"
        );

        createJob(
            "React Native Developer",
            employers.get("comp-1"),
            "Remote (India)",
            "Contract",
            "Mid Level",
            "₹800 - ₹1,200 / hour",
            "React Native, JavaScript, Redux, iOS, Android",
            "Join TechCorp as a contract React Native Developer to enhance our flagship mobile application. Focus areas include optimizing rendering performance and adding native modules integration.",
            "3+ years building and deploying React Native apps to App Store and Google Play., Proficient in JavaScript/TypeScript, React state management (Redux, Zustand), and React Hooks., Experience bridging native Objective-C/Swift or Java/Kotlin code., Strong debugging and profiling skills for mobile memory leaks or UI lags., Ability to work independently in a remote git workflow.",
            "Build fluid, custom UI screens and native interactions based on mobile designs., Integrate RESTful web APIs and manage local synchronization states., Diagnose bottlenecks and optimize mobile app launch and rendering performance., Deliver well-structured, testable, and highly documented code.",
            "tech",
            "2026-08-22",
            "https://www.linkedin.com/jobs/search/?keywords=React%20Native%20Developer"
        );

        createJob(
            "Healthcare System Administrator",
            employers.get("comp-4"),
            "Chennai, India",
            "Full-time",
            "Mid Level",
            "₹7,00,000 - ₹11,00,000",
            "Linux, Network Security, Docker, HIPAA Compliance, Python",
            "HealthPure is looking for a System Administrator to maintain and secure our health-tech production servers. You will oversee system compliance, monitoring, and database clustering.",
            "Bachelor's degree in IT, Computer Science, or equivalent certificates., 3+ years managing Linux (Ubuntu/CentOS) server environments in production., Good understanding of networking (DNS, SSL, VPN, firewalls) and containerization (Docker)., Knowledge of HIPAA security guidelines and healthcare data safety standards., Scripting skills in Bash or Python for routine automation tasks.",
            "Maintain server uptime, system backups, and deploy patches across production clusters., Enforce rigorous system security guidelines and coordinate regular audit controls., Support development teams with CI/CD deployment pipelines (GitHub Actions)., Troubleshoot database connections and network issues under tight SLA targets.",
            "healthcare",
            "2026-08-21",
            "https://www.naukri.com/healthcare-system-administrator-jobs"
        );

        createJob(
            "Creative Director",
            employers.get("comp-2"),
            "Gurugram, India",
            "Full-time",
            "Senior",
            "₹15,00,000 - ₹22,00,000",
            "Brand Strategy, Art Direction, Team Leadership, Client Relations",
            "PixelCraft is seeking an inspiring Creative Director to head our creative teams and shape the design directions for high-profile clients in the fashion and tech sectors.",
            "8+ years of experience in agency art direction or creative role., Stellar portfolio displaying multi-disciplinary projects (web, print, spatial, video)., Excellent management skills with experience nurturing designers and writers., Proven ability to pitch and present creative concepts to executive clients., Comprehensive knowledge of typography, interactive design, and video production.",
            "Provide high-level art direction and strategic vision on all brand design accounts., Lead brainstorming sessions and supervise creative projects from brief to delivery., Build client relationships and present initial concept ideas with confidence., Mentor team members and coordinate designer assignments based on project schedules.",
            "design",
            "2026-08-21",
            "https://www.indeed.com/q-Creative-Director-jobs.html"
        );

        createJob(
            "Junior Data Analyst",
            employers.get("comp-1"),
            "Pune, India",
            "Full-time",
            "Entry Level",
            "₹4,50,000 - ₹6,50,000",
            "SQL, Python, Pandas, PowerBI, Statistics",
            "Kickstart your career as a Junior Data Analyst at TechCorp. You will gather raw data, build dashboards, and provide analysis that will directly influence business strategy.",
            "Degree in Statistics, Mathematics, Business Analytics, or bootcamp graduate., Solid knowledge of SQL (joins, subqueries, group by operations)., Basic python scripting skills (Pandas, Numpy) for data cleaning., Familiarity with data visualization platforms (PowerBI, Tableau, or Metabase)., Strong analytical curiosity and communication skills.",
            "Query datasets and compile routine reports on product usage and user signup metrics., Build and maintain user-friendly reports and dashboards in PowerBI., Assist in cleaning and prepping unstructured data for statistical modeling., Collaborate with operations teams to document data requirements.",
            "tech",
            "2026-08-20",
            "https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Analyst"
        );

        createJob(
            "Customer Success Manager",
            employers.get("comp-4"),
            "Remote (India)",
            "Full-time",
            "Mid Level",
            "₹5,50,000 - ₹7,50,000",
            "Zendesk, Customer Relations, SaaS Support, Onboarding",
            "HealthPure is looking for a Customer Success Manager to onboard medical clinic customers, coordinate product support, and drive subscription renewals.",
            "2+ years of experience in Customer Success or Account Management inside SaaS companies., Excellent active listening, writing, and presentation capabilities., Experience with CRM tools (Salesforce) and ticket desks (Zendesk, Intercom)., Empathetic nature with strong technical problem-solving capabilities., Familiarity with medical software workflows is a strong plus.",
            "Manage client onboarding, helping clinical personnel configure the software settings., Address escalated system questions and coordinate resolution with technical support., Analyze user health metrics to identify account churn risks and organize training., Achieve quarterly targets for account expansion and contract renewals.",
            "support",
            "2026-08-20",
            "https://www.indeed.com/q-Customer-Success-Manager-jobs.html"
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
