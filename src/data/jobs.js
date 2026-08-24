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
    title: "Support Engineer (Entry Level)",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹8,00,000 - ₹12,00,000",
    skills: ["Windows Server", "SQL", "Networking", "Troubleshooting", "Active Directory"],
    description: "Join Microsoft as a Support Engineer. You will solve complex customer cloud environment issues, diagnose server states, and assist enterprise teams.",
    requirements: [
      "Degree in IT, Computer Science, or engineering graduates (0-2 years experience).",
      "Basic understanding of operating system concepts, networking (TCP/IP), and databases.",
      "Strong customer service focus and analytical troubleshooting mindset.",
      "Certifications in Azure or CCNA are a plus but not required."
    ],
    responsibilities: [
      "Address technical support cases from enterprise cloud customers.",
      "Identify server-side software glitches and coordinate solutions with developers.",
      "Draft technical documentation and knowledge-base guides for clients.",
      "Provide exceptional support via chat, email, and live debugging calls."
    ],
    category: "support",
    postedDate: "2026-08-24",
    externalUrl: "https://careers.microsoft.com/us/en/search-results?keywords=support%20engineer%20fresher"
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
    title: "Associate System Engineer",
    companyId: "comp-1",
    company: "TCS (Tata Consultancy Services)",
    location: "Kolkata, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,00,000 - ₹6,00,000",
    skills: ["Java", "SQL", "HTML/CSS", "JavaScript", "SDLC"],
    description: "Kickstart your tech career with TCS as an Associate System Engineer. We provide extensive training on software domains, databases, and enterprise platforms.",
    requirements: [
      "B.E. / B.Tech / MCA graduates with aggregate 60% or above score.",
      "Basic knowledge of Object-Oriented programming (Java, Python, or C++).",
      "Familiarity with web technologies (HTML, CSS, JavaScript) and database queries.",
      "Willingness to learn new frameworks and enterprise tech stacks."
    ],
    responsibilities: [
      "Undergo specialized technical training on software development stacks.",
      "Write clean, documented code modules under senior engineering guidance.",
      "Perform unit testing and document system user manuals.",
      "Assist in deploying updates on production environments."
    ],
    category: "tech",
    postedDate: "2026-08-23",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=TCS%20Associate%20System%20Engineer"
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
    title: "Project Engineer (Fresher)",
    companyId: "comp-1",
    company: "Wipro",
    location: "Chennai, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3,50,000 - ₹4,80,000",
    skills: ["C#", ".NET", "SQL", "HTML", "Testing"],
    description: "Wipro is seeking fresher Project Engineers to assist in building enterprise portal applications. We offer comprehensive training and career path rotation.",
    requirements: [
      "Graduates in engineering (any stream) or computer applications (BCA/B.Sc).",
      "Basic programming understanding and strong logical aptitude.",
      "Knowledge of database basics (SQL joins and queries).",
      "Strong adaptability to learn cloud and web engineering tools."
    ],
    responsibilities: [
      "Develop system modules in C#/.NET or modern JavaScript frameworks.",
      "Execute test cases to ensure compliance with product layouts.",
      "Submit weekly progress reports and coordinate with module leads.",
      "Maintain code documents and track release versions in Git."
    ],
    category: "tech",
    postedDate: "2026-08-22",
    externalUrl: "https://www.indeed.com/q-Wipro-Project-Engineer-jobs.html"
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
    title: "Frontend Engineer (Entry Level)",
    companyId: "comp-2",
    company: "Meta",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹18,00,000 - ₹24,00,000",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Git"],
    description: "Meta is seeking an Entry-Level Frontend Engineer to join our product UI groups. You will help build responsive, high-performance web templates for global users.",
    requirements: [
      "CS/IT degree or equivalent web development portfolios.",
      "Strong JavaScript skills, with experience using React or Vue.",
      "Solid knowledge of web styling (CSS Flexbox, CSS Grid) and design consistency.",
      "Familiarity with version control systems (Git/Github)."
    ],
    responsibilities: [
      "Build modular React components matching design specifications.",
      "Optimize website layout rendering speeds and browser accessibility.",
      "Collaborate with UI designers on style sheets and flow guidelines.",
      "Test component displays across various desktop and mobile platforms."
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
    title: "Graduate Engineer Trainee",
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
  }
];

export default jobs;
