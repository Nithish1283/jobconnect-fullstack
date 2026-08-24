const jobs = [
  {
    id: "job-1",
    title: "Software Engineer (Fresher)",
    companyId: "comp-1",
    company: "Google",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹15,00,000 - ₹20,00,000",
    skills: ["Python", "Java", "C++", "Data Structures", "Algorithms"],
    description: "Start your software engineering career at Google. You will collaborate on projects scaling across billions of users, design clean algorithms, and work in product development.",
    requirements: [
      "Bachelor's degree in Computer Science, related technical field, or equivalent experience.",
      "Solid understanding of computer science fundamentals, data structures, and algorithms.",
      "Proficiency in one or more general-purpose programming languages including Python, Java, or C++.",
      "Excellent communication and cooperative engineering team skills."
    ],
    responsibilities: [
      "Write clean, readable, and highly maintainable application code.",
      "Help design and implement next-generation scalable backend systems.",
      "Participate in sprint design planning and technical code reviews.",
      "Diagnose, debug, and fix performance issues in production modules."
    ],
    category: "tech",
    postedDate: "2026-08-24",
    externalUrl: "https://careers.google.com/jobs/results/?q=Software%20Engineer%20fresher"
  },
  {
    id: "job-2",
    title: "Frontend Developer Intern",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹40,000 - ₹60,000 / month",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
    description: "Microsoft is looking for a Frontend Web Development Intern. You will contribute to our user-facing platforms, build responsive elements, and design state routes.",
    requirements: [
      "Currently pursuing Bachelor's or Master's in Computer Science or related fields.",
      "Strong hands-on foundations in HTML5, CSS3, JavaScript, and React framework.",
      "Familiarity with version control tools (Git/GitHub) and npm environments.",
      "Basic creative UI eye and interest in interactive user designs."
    ],
    responsibilities: [
      "Develop responsive and accessible web layouts for customer dashboards.",
      "Optimize frontend page elements for speed and desktop cross-compatibility.",
      "Collaborate with UI designers to build interactive page styles.",
      "Diagnose design conflicts and write documentation on component libraries."
    ],
    category: "tech",
    postedDate: "2026-08-24",
    externalUrl: "https://careers.microsoft.com/us/en/search-results?keywords=frontend%20intern"
  },
  {
    id: "job-3",
    title: "Graduate Systems Analyst",
    companyId: "comp-3",
    company: "Amazon",
    location: "Pune, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹9,00,000 - ₹13,00,000",
    skills: ["SQL", "Excel", "Data Analysis", "Python", "Tableau"],
    description: "Amazon is seeking a Graduate Systems Analyst to help monitor inventory operations, analyze supply chain datasets, and build executive dashboards.",
    requirements: [
      "Recent graduate in Finance, Engineering, Business Analytics, or related quantitative field.",
      "Strong analytical skills with SQL knowledge and advanced Excel functions.",
      "Basic familiarity with Python data libraries (Pandas) and Tableau dashboards.",
      "High attention to detail and strong quantitative reasoning skills."
    ],
    responsibilities: [
      "Extract and analyze database queries to optimize supply chain inventory flow.",
      "Design and maintain automated dashboards reporting operation metrics.",
      "Identify operational bottlenecks and recommend data-driven upgrades.",
      "Coordinate system requirements with product and operations groups."
    ],
    category: "tech",
    postedDate: "2026-08-23",
    externalUrl: "https://www.amazon.jobs/en/search?base_query=graduate+analyst"
  },
  {
    id: "job-4",
    title: "Technical Writer (Part-Time)",
    companyId: "comp-1",
    company: "TCS",
    location: "Kolkata, India",
    type: "Part-time",
    experience: "Entry Level",
    salary: "₹1,50,000 - ₹2,50,000",
    skills: ["Technical Writing", "Documentation", "API Manuals", "Markdown", "Editing"],
    description: "Join TCS as a Part-Time Technical Writer. You will assist our engineering groups by drafting product documentation, manual tutorials, and editing developer logs.",
    requirements: [
      "Graduates in English, Communications, IT, or related degree options.",
      "Superb writing capabilities and attention to structural details.",
      "Basic understanding of software developer terminology (APIs, databases, coding syntax).",
      "Familiarity with Markdown editors, MS Word, and documentation platforms."
    ],
    responsibilities: [
      "Write and edit comprehensive setup manuals for enterprise platforms.",
      "Draft clear developer API integration guides based on design notes.",
      "Structure release update reports and standardize writing styles.",
      "Coordinate with engineering teams to proofread project guides."
    ],
    category: "tech",
    postedDate: "2026-08-23",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=TCS%20Technical%20Writer"
  },
  {
    id: "job-5",
    title: "System Engineer Trainee",
    companyId: "comp-5",
    company: "Infosys",
    location: "Mysore, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3,60,000 - ₹5,00,000",
    skills: ["Python", "Java", "SQL", "Cloud Basics", "Linux"],
    description: "Infosys is hiring System Engineer Trainees for our Mysore campus. You will undergo industry-leading training before assignment to global client projects.",
    requirements: [
      "Recent engineering or science graduates (CS, IT, ECE, Mathematics).",
      "Basic understanding of programming concepts and databases.",
      "Analytical mindset with strong verbal and written communication.",
      "Ability to work in collaborative client-facing project environments."
    ],
    responsibilities: [
      "Attend structured classroom training on backend and frontend technologies.",
      "Complete hands-on projects and coding assessments.",
      "Support senior engineers with code maintenance and database queries.",
      "Adhere to delivery standards and document module modifications."
    ],
    category: "tech",
    postedDate: "2026-08-22",
    externalUrl: "https://www.naukri.com/infosys-system-engineer-trainee-jobs"
  },
  {
    id: "job-6",
    title: "QA Manual Tester (Contract)",
    companyId: "comp-1",
    company: "Wipro",
    location: "Chennai, India",
    type: "Contract",
    experience: "Entry Level",
    salary: "₹30,000 - ₹45,000 / month",
    skills: ["Manual Testing", "Test Cases", "Bug Tracking", "Jira", "SDLC"],
    description: "Wipro is seeking a contract QA Manual Tester for client portals. You will execute test scenarios, track software defects in Jira, and verify responsive layouts.",
    requirements: [
      "BCA, B.Sc Computer Science, or engineering graduates (0-1 years experience).",
      "Basic understanding of Software Testing Life Cycle (STLC) and bug logs.",
      "Familiarity with Jira or similar issue tracking applications.",
      "Strong analytical attention to detail and logical testing mind."
    ],
    responsibilities: [
      "Execute pre-designed manual test scripts across web dashboards.",
      "Log bugs, capture screenshots, and document steps to reproduce issues in Jira.",
      "Perform regression tests on deployment modifications.",
      "Coordinate validation scripts with development coordinators."
    ],
    category: "tech",
    postedDate: "2026-08-22",
    externalUrl: "https://www.indeed.com/q-Wipro-Manual-Tester-jobs.html"
  },
  {
    id: "job-7",
    title: "Programmer Analyst Trainee",
    companyId: "comp-4",
    company: "Cognizant",
    location: "Coimbatore, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,00,000 - ₹5,50,000",
    skills: ["Java", "Spring Boot", "SQL", "Git", "CSS"],
    description: "Join Cognizant as a Programmer Analyst Trainee. You will assist in software coding, database support, and system integration projects.",
    requirements: [
      "B.Tech / B.E. / MCA/ M.Sc IT graduates.",
      "Basic coding concepts in Java, C#, or React.",
      "Understand relational databases (SQL, tables, basic queries).",
      "Strong analytical ability and team collaboration skills."
    ],
    responsibilities: [
      "Write software scripts under senior engineer directions.",
      "Conduct system testing, document test results, and fix code bugs.",
      "Maintain application structures and database backups.",
      "Participate in tech domain training bootcamps."
    ],
    category: "tech",
    postedDate: "2026-08-21",
    externalUrl: "https://www.naukri.com/cognizant-programmer-analyst-trainee-jobs"
  },
  {
    id: "job-8",
    title: "UI/UX Design Intern",
    companyId: "comp-2",
    company: "Meta",
    location: "Bengaluru, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹50,000 - ₹75,000 / month",
    skills: ["Figma", "Sketch", "Prototyping", "Wireframing", "User Journeys"],
    description: "Meta is hosting UI/UX Design Internships. You will help build wireframes, sketch application layouts, and outline interactive journeys.",
    requirements: [
      "Currently pursuing Design, Human-Computer Interaction, or related degrees.",
      "Exceptional skills in Figma, Sketch, or Adobe Creative tools.",
      "Portfolio displaying clean mobile/web design samples.",
      "Solid knowledge of color grids, typography, and responsive grids."
    ],
    responsibilities: [
      "Design wireframes and user flow structures for digital products.",
      "Build high-fidelity prototypes to conduct user testing iterations.",
      "Establish and expand internal user design component libraries.",
      "Present design iterations to engineering and product teams."
    ],
    category: "design",
    postedDate: "2026-08-21",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Meta%20Frontend%20Engineer"
  },
  {
    id: "job-9",
    title: "Operations Associate (Fresher)",
    companyId: "comp-1",
    company: "Apple",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹7,00,000 - ₹10,00,000",
    skills: ["Excel", "Communication", "Data Entry", "Reporting", "Planning"],
    description: "Apple is looking for a Fresher Operations Associate to assist our sales operations, query logs, compile spreadsheets, and coordinate logistics schedules.",
    requirements: [
      "Bachelor's degree in Business Administration, Operations, or related field.",
      "Advanced knowledge of spreadsheets (Excel/Google Sheets) and slides.",
      "Outstanding communication and organizational capability.",
      "Empathetic, meticulous, and eager to learn corporate operations."
    ],
    responsibilities: [
      "Compile weekly sales performance reports using spreadsheet tools.",
      "Coordinate shipment and scheduling requirements with logistics partners.",
      "Identify operational process delays and suggest workflow upgrades.",
      "Support internal departments with logistics and record keeping."
    ],
    category: "finance",
    postedDate: "2026-08-20",
    externalUrl: "https://careers.apple.com/en-in/search?search=Operations%20Associate"
  },
  {
    id: "job-10",
    title: "Graduate Engineer Traional",
    companyId: "comp-4",
    company: "HCLTech",
    location: "Noida, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3,80,000 - ₹5,00,000",
    skills: ["C++", "Java", "SQL", "Network Basics", "Testing"],
    description: "Start your engineering journey as a Graduate Engineer Trainee at HCLTech. You will gain hands-on training in client projects, testing systems, and server networks.",
    requirements: [
      "Engineering graduates (0-1 years experience) in CS, IT, or Telecommunications.",
      "Basic understanding of programming (Java or C++) and relational databases.",
      "Problem-solving logical aptitude and willingness to work shifts.",
      "Effective communication skills."
    ],
    responsibilities: [
      "Write system scripts and code updates under manager review.",
      "Conduct unit testing and document technical workflows.",
      "Coordinate database queries and network diagnostics.",
      "Support client support desks during release pipelines."
    ],
    category: "tech",
    postedDate: "2026-08-20",
    externalUrl: "https://www.naukri.com/hcl-graduate-engineer-trainee-jobs"
  },
  {
    id: "job-11",
    title: "Software Engineering Intern",
    companyId: "comp-1",
    company: "Netflix",
    location: "Remote (India)",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹60,000 - ₹85,000 / month",
    skills: ["Node.js", "Java", "React", "Distributed Systems", "Cloud"],
    description: "Netflix is offering a remote software engineering internship. Join our streaming operations, optimize routing configurations, and write clean microservices.",
    requirements: [
      "Pursuing BS/MS in Computer Science or related quantitative field.",
      "Proficient in coding with Node.js, Python, or Java.",
      "Basic knowledge of cloud architecture (AWS) and RESTful API structures.",
      "Highly self-motivated to work in asynchronous remote project workflows."
    ],
    responsibilities: [
      "Build APIs and database scripts for platform infrastructure backend.",
      "Write unit tests to maintain product reliability and cover edge bugs.",
      "Participate in operational design reviews and team sprint syncs.",
      "Document API endpoints and deploy code changes to sandbox servers."
    ],
    category: "tech",
    postedDate: "2026-08-19",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Netflix%20Software%20Intern"
  },
  {
    id: "job-12",
    title: "Data Entry Clerk (Part-Time)",
    companyId: "comp-3",
    company: "Tesla",
    location: "Remote (India)",
    type: "Part-time",
    experience: "Entry Level",
    salary: "₹15,000 - ₹25,000 / month",
    skills: ["Excel", "Data Entry", "Database Entry", "Typing", "Accuracy"],
    description: "Tesla is hiring a Part-Time Data Entry Clerk to log system component serials, structure supplier invoices, and update database fields.",
    requirements: [
      "High school diploma or recent graduate in any discipline.",
      "Fast typing speeds (minimum 40 WPM) with high data entry accuracy.",
      "Solid knowledge of Google Sheets, Excel, and text editors.",
      "Reliable internet setup to work remotely."
    ],
    responsibilities: [
      "Input supplier and operations logistics data into internal tables.",
      "Verify data documents against raw scans to correct spelling errors.",
      "Organize spreadsheet sheets and categorize product serial codes.",
      "Report system logging issues to database administrators."
    ],
    category: "support",
    postedDate: "2026-08-19",
    externalUrl: "https://www.indeed.com/q-Tesla-Part-Time-jobs.html"
  },
  {
    id: "job-13",
    title: "Associate Cloud Consultant",
    companyId: "comp-5",
    company: "IBM",
    location: "Ahmedabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹5,00,000 - ₹7,50,000",
    skills: ["Cloud Computing", "Linux", "Kubernetes", "Shell Scripting", "Networking"],
    description: "Start as an Associate Cloud Consultant at IBM. You will assist in deploying enterprise clients to hybrid cloud setups and configure Docker modules.",
    requirements: [
      "Degree in Computer Science, IT, or related technical domains.",
      "Basic familiarity with Linux servers, networks, and bash scripting.",
      "Understand virtualization, containers (Docker), and cloud models.",
      "Strong presentation capabilities to communicate with client users."
    ],
    responsibilities: [
      "Support senior consultants in migrating customer applications to cloud portals.",
      "Configure Docker files and monitor deployment server states.",
      "Diagnose system connection lags and apply patches.",
      "Draft architecture layouts and client deployment logs."
    ],
    category: "tech",
    postedDate: "2026-08-18",
    externalUrl: "https://careers.ibm.com/search-results?keywords=fresher"
  },
  {
    id: "job-14",
    title: "Marketing Coordinator (Contract)",
    companyId: "comp-1",
    company: "Salesforce",
    location: "Mumbai, India",
    type: "Contract",
    experience: "Entry Level",
    salary: "₹35,000 - ₹50,000 / month",
    skills: ["Email Marketing", "Social Media", "Copywriting", "Content Planning", "Analytics"],
    description: "Salesforce is seeking a contract Marketing Coordinator. You will draft email newsletters, manage brand social feeds, and log event attendance metrics.",
    requirements: [
      "Degree in Marketing, Communications, Business, or related fields.",
      "Exceptional copywriting skills and eye for engaging social assets.",
      "Understand email tools (Mailchimp) and basic social media dashboards.",
      "Strong organization skills and ability to coordinate project schedules."
    ],
    responsibilities: [
      "Draft promotional copy for social feeds and weekly email newsletters.",
      "Track engagement metrics across campaigns and compile monthly briefs.",
      "Coordinate visual asset requirements with creative designer teams.",
      "Organize logistics for brand workshops and webinars."
    ],
    category: "marketing",
    postedDate: "2026-08-18",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Salesforce%20Marketing%20Fresher"
  },
  {
    id: "job-15",
    title: "Graphic Design Intern",
    companyId: "comp-2",
    company: "Adobe",
    location: "Noida, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹35,000 - ₹45,000 / month",
    skills: ["Photoshop", "Illustrator", "InDesign", "Typography", "Branding"],
    description: "Adobe is seeking a creative Graphic Design Intern. You will design brand templates, edit visual icons, and coordinate with illustration groups.",
    requirements: [
      "Currently pursuing Graphic Design, Fine Arts, or related programs.",
      "Expertise using Adobe Photoshop, Illustrator, and InDesign.",
      "Creative layout portfolio with modern typography design concepts.",
      "Able to take creative feedback and iterate design drafts."
    ],
    responsibilities: [
      "Design marketing flyers, visual icons, and social media banners.",
      "Prepare layout files for digital distribution and print production.",
      "Draft branding visual iterations based on campaign specifications.",
      "Organize and label digital design assets in common drives."
    ],
    category: "design",
    postedDate: "2026-08-17",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Adobe%20Design%20Intern"
  }
];

export default jobs;
