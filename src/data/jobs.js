const jobs = [
  // ================= NAUKRI.COM JOBS =================
  {
    id: "job-1",
    title: "Software Engineer (Fresher)",
    companyId: "comp-1",
    company: "TCS (Tata Consultancy Services)",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,20,000 - ₹6,50,000",
    skills: ["Java", "Python", "SQL", "Spring Boot", "Data Structures"],
    description: "Verified on Naukri: TCS is hiring 2025/2026 batch engineering graduates for Associate Software Engineer roles across cloud and digital enterprise projects.",
    requirements: [
      "B.E. / B.Tech / MCA / M.Sc graduates with 60% or above in academics.",
      "Knowledge of object-oriented programming in Java or Python.",
      "Familiarity with relational databases, SQL queries, and Git version control.",
      "Strong analytical mindset and ability to work in team agile sprints."
    ],
    responsibilities: [
      "Design, code, and test modular enterprise backend components.",
      "Participate in daily agile stand-ups and sprint code reviews.",
      "Troubleshoot software defects and ensure 99.9% module uptime.",
      "Maintain release documentations and automated unit test suites."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/fresher-software-engineer-jobs"
  },
  {
    id: "job-2",
    title: "Junior React & Frontend Developer",
    companyId: "comp-2",
    company: "Tech Mahindra",
    location: "Pune, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,50,000 - ₹7,00,000",
    skills: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux"],
    description: "Live on Naukri: Build responsive single-page applications and client dashboards for telecom and automotive digital solutions.",
    requirements: [
      "Degree in Computer Science, IT, or equivalent frontend bootcamp certification.",
      "Hands-on experience building web apps with React.js and modern ES6+ JavaScript.",
      "Understanding of REST APIs integration and asynchronous state handling.",
      "Keen eye for responsive CSS design and cross-browser compatibility."
    ],
    responsibilities: [
      "Build fluid, reusable UI components following design guidelines.",
      "Integrate client-side state with REST and GraphQL backend services.",
      "Optimize web application performance, bundle size, and SEO metrics.",
      "Write unit tests using Jest and React Testing Library."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/react-developer-fresher-jobs"
  },
  {
    id: "job-3",
    title: "Graduate Data Analyst Trainee",
    companyId: "comp-3",
    company: "Accenture",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹5,00,000 - ₹8,00,000",
    skills: ["SQL", "PowerBI", "Python", "Excel", "Data Visualization"],
    description: "Featured on Naukri Hot Vacancies: Join Accenture's Applied Intelligence practice to extract strategic insights from enterprise big data.",
    requirements: [
      "Bachelor's degree in Statistics, Mathematics, Engineering, or Data Analytics.",
      "Proficient in complex SQL queries, joins, window functions, and data aggregation.",
      "Working knowledge of PowerBI or Tableau for building executive dashboards.",
      "Fundamental knowledge of Python data libraries (Pandas, NumPy)."
    ],
    responsibilities: [
      "Gather, clean, and validate business transaction datasets.",
      "Design automated KPI tracking dashboards for enterprise clients.",
      "Present data-driven insights and process improvement reports to managers.",
      "Collaborate with database administrators on data warehouse governance."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/junior-data-analyst-jobs"
  },
  {
    id: "job-4",
    title: "Python Backend Trainee",
    companyId: "comp-4",
    company: "Cognizant",
    location: "Chennai, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,00,000 - ₹6,00,000",
    skills: ["Python", "Django", "FastAPI", "PostgreSQL", "REST APIs"],
    description: "Naukri Verified: Cognizant is onboarding Programmer Analyst Trainees specializing in Python web microservices and API gateways.",
    requirements: [
      "Recent graduate in B.Tech / MCA / B.Sc Computer Science.",
      "Solid understanding of Python fundamentals and web frameworks (Django/FastAPI).",
      "Understanding of relational databases (PostgreSQL/MySQL) and basic Docker.",
      "Good verbal and written communication skills."
    ],
    responsibilities: [
      "Develop secure, RESTful backend APIs for customer portals.",
      "Write efficient database migrations and ORM queries.",
      "Implement authentication standards (OAuth2 / JWT).",
      "Deploy code updates onto cloud staging servers."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/cognizant-programmer-analyst-trainee-jobs"
  },

  // ================= FOUNDIT (MONSTER) JOBS =================
  {
    id: "job-5",
    title: "Cloud Support Associate (Entry Level)",
    companyId: "comp-5",
    company: "AWS Partner Network / CloudGen",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹6,00,000 - ₹9,00,000",
    skills: ["AWS", "Linux", "Networking", "Shell Scripting", "Troubleshooting"],
    description: "Foundit Prime Live: Deliver 24/7 cloud infrastructure support, diagnose EC2/S3 connectivity, and resolve client ticket escalations.",
    requirements: [
      "Degree in IT, Computer Applications, or Electronics & Communication.",
      "Understanding of core cloud concepts (IaaS, PaaS, VPC, Security Groups).",
      "Linux terminal proficiency and basic bash/shell scripting knowledge.",
      "AWS Certified Cloud Practitioner or Solutions Architect Associate is a plus."
    ],
    responsibilities: [
      "Monitor enterprise cloud infrastructure health and alert thresholds.",
      "Investigate and triage network, DNS, and server latency tickets.",
      "Draft comprehensive incident post-mortem documentation.",
      "Collaborate with DevOps engineers on patch maintenance windows."
    ],
    category: "support",
    postedDate: "2026-11-04",
    source: "Foundit",
    portalColor: "#6929c4",
    externalUrl: "https://www.foundit.in/srp/results?query=Cloud%20Support%20Engineer%20Fresher"
  },
  {
    id: "job-6",
    title: "Associate Quality Assurance Tester",
    companyId: "comp-1",
    company: "Wipro",
    location: "Kolkata, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3,80,000 - ₹5,20,000",
    skills: ["Selenium", "Manual Testing", "TestNG", "Jira", "Postman", "Java"],
    description: "Live on Foundit FastForward: Ensure high quality software releases by executing automated Selenium tests and comprehensive manual verification.",
    requirements: [
      "B.Tech/BCA/B.Sc IT freshers with strong QA testing acumen.",
      "Understanding of Software Testing Life Cycle (STLC) and bug lifecycle.",
      "Hands-on exposure to Selenium WebDriver with Java or Python.",
      "Experience with API testing using Postman."
    ],
    responsibilities: [
      "Create, review, and execute detailed manual test test-suites.",
      "Automate regression test scripts using Selenium and TestNG.",
      "Log, track, and retest defect tickets inside Jira.",
      "Provide daily testing sign-off metrics to release managers."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Foundit",
    portalColor: "#6929c4",
    externalUrl: "https://www.foundit.in/srp/results?query=QA%20Tester%20Fresher"
  },
  {
    id: "job-7",
    title: "Junior DevOps & CI/CD Trainee",
    companyId: "comp-2",
    company: "Infosys",
    location: "Mysore, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,80,000 - ₹7,20,000",
    skills: ["Docker", "Kubernetes", "GitHub Actions", "Linux", "Python", "CI/CD"],
    description: "Foundit Exclusive: Train at Infosys Mysore campus and join the enterprise DevOps center of excellence managing automated deployment pipelines.",
    requirements: [
      "Fresh engineering graduates with strong interest in infrastructure automation.",
      "Familiarity with containerization (Docker) and basic Kubernetes orchestration.",
      "Basic understanding of CI/CD pipeline automation (GitHub Actions or Jenkins).",
      "Comfortable with Linux server administration and bash command line."
    ],
    responsibilities: [
      "Assist in maintaining Docker container registries and Helm charts.",
      "Automate build and deployment pipelines for microservices.",
      "Configure cloud monitoring alerts using Prometheus and Grafana.",
      "Participate in disaster recovery drills and security audits."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Foundit",
    portalColor: "#6929c4",
    externalUrl: "https://www.foundit.in/srp/results?query=DevOps%20Fresher"
  },

  // ================= LINKEDIN JOBS =================
  {
    id: "job-8",
    title: "Frontend Engineer (Entry Level)",
    companyId: "comp-2",
    company: "Meta",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹18,00,000 - ₹24,00,000",
    skills: ["React", "JavaScript", "TypeScript", "HTML5", "CSS Grid", "GraphQL"],
    description: "Posted on LinkedIn: Join Meta's web engineering organization to build world-scale interactive experiences connecting billions of people.",
    requirements: [
      "Bachelor's or Master's in Computer Science or equivalent software engineering background.",
      "Strong mastery of JavaScript/TypeScript fundamentals, DOM APIs, and CSS layout algorithms.",
      "Deep understanding of React state management and component lifecycle.",
      "Passion for building accessible (WCAG), lightning-fast web applications."
    ],
    responsibilities: [
      "Architect and ship high-performance UI features across global web products.",
      "Collaborate closely with product designers, researchers, and backend engineers.",
      "Profile and optimize memory usage, page load times, and rendering pipelines.",
      "Mentor peers and drive best-practice engineering standards."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Meta%20Frontend%20Engineer"
  },
  {
    id: "job-9",
    title: "Junior AI/ML Research Engineer",
    companyId: "comp-1",
    company: "NVIDIA AI Ecosystem Partner",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹12,00,000 - ₹18,00,000",
    skills: ["Python", "PyTorch", "TensorFlow", "Generative AI", "Transformers", "CUDA"],
    description: "Trending on LinkedIn: Train state-of-the-art transformer models, fine-tune LLMs, and optimize neural network inference speeds on GPU clusters.",
    requirements: [
      "Degree in Computer Science, Artificial Intelligence, Robotics, or Data Science.",
      "Solid theoretical understanding of linear algebra, calculus, and neural architectures.",
      "Experience training deep learning models using PyTorch or JAX.",
      "Familiarity with HuggingFace, LoRA, and LLM fine-tuning techniques."
    ],
    responsibilities: [
      "Implement, evaluate, and benchmark cutting-edge AI architectures.",
      "Build synthetic data pipelines and automated model evaluation metrics.",
      "Optimize model inference using TensorRT and ONNX runtimes.",
      "Publish technical findings and collaborate with cross-functional AI teams."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=AI%20ML%20Engineer%20fresher"
  },
  {
    id: "job-10",
    title: "Associate Product Designer",
    companyId: "comp-3",
    company: "Canva / Adobe Partner",
    location: "Remote (India)",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹7,50,000 - ₹11,00,000",
    skills: ["Figma", "UI/UX", "Design Systems", "Prototyping", "User Research"],
    description: "LinkedIn Easy Apply: Craft intuitive, delightful product journeys for next-generation creative editing tools and SaaS productivity platforms.",
    requirements: [
      "Degree in Design, Human-Computer Interaction, Fine Arts, or portfolio equivalency.",
      "Demonstrated portfolio showcasing end-to-end user experience workflows in Figma.",
      "Strong understanding of responsive design patterns, typography, and micro-interactions.",
      "Ability to conduct usability interviews and synthesize user feedback."
    ],
    responsibilities: [
      "Deliver pixel-perfect mockups, wireframes, and interactive click-through prototypes.",
      "Maintain and expand Figma design system libraries and token frameworks.",
      "Partner with product managers to validate hypotheses and user empathy maps.",
      "Inspect front-end implementations with engineers to ensure design fidelity."
    ],
    category: "design",
    postedDate: "2026-11-02",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=UI%20UX%20Designer%20fresher"
  },

  // ================= GOOGLE CAREERS =================
  {
    id: "job-11",
    title: "Software Engineer (Campus / Fresher)",
    companyId: "comp-1",
    company: "Google",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹18,00,000 - ₹26,00,000",
    skills: ["C++", "Java", "Python", "Data Structures", "Algorithms", "Distributed Systems"],
    description: "Official Google Careers Portal: Join Google's core engineering organization. You will tackle complex technical challenges that impact billions of daily users.",
    requirements: [
      "Bachelor's, Master's, or PhD in Computer Science, related technical field, or equivalent experience.",
      "Outstanding problem-solving skills in algorithms, data structures, and complexity analysis.",
      "Proficiency in one or more languages: C++, Java, Python, or Go.",
      "Effective analytical thinking and collaborative engineering team spirit."
    ],
    responsibilities: [
      "Write clean, highly scalable, and bulletproof production software.",
      "Design fault-tolerant distributed services with high availability SLAs.",
      "Participate actively in architectural reviews and automated testing initiatives.",
      "Triage critical bugs and optimize algorithmic execution efficiency."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Google Careers",
    portalColor: "#0f9d58",
    externalUrl: "https://careers.google.com/jobs/results/?q=Software%20Engineer%20fresher"
  },
  {
    id: "job-12",
    title: "Cloud Technical Resident (Fresher)",
    companyId: "comp-1",
    company: "Google Cloud",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹14,00,000 - ₹19,00,000",
    skills: ["Google Cloud Platform", "Kubernetes", "SQL", "Networking", "Python"],
    description: "Official Google Careers Portal: An elite 18-month rotational residency program designed to develop the next generation of cloud solutions architects.",
    requirements: [
      "Graduating in Computer Science, Information Technology, or relevant quantitative fields.",
      "Foundational understanding of cloud architecture, virtualization, and distributed systems.",
      "Familiarity with networking concepts (DNS, TCP/IP, load balancers, HTTP/S).",
      "Exceptional communication skills and passion for customer-facing solution advisory."
    ],
    responsibilities: [
      "Complete rotational residencies across cloud engineering, consulting, and support.",
      "Architect proof-of-concept solutions for enterprise clients deploying to GCP.",
      "Diagnose complex networking and container cluster issues on Google Kubernetes Engine.",
      "Conduct technical webinars and author technical implementation whitepapers."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Google Careers",
    portalColor: "#0f9d58",
    externalUrl: "https://careers.google.com/jobs/results/?q=Cloud%20Technical%20Resident"
  },

  // ================= DIRECT COMPANY CAREERS =================
  {
    id: "job-13",
    title: "Support Engineer (Entry Level)",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹9,00,000 - ₹14,00,000",
    skills: ["Windows Server", "Azure", "Active Directory", "SQL", "Troubleshooting"],
    description: "Official Microsoft Careers Portal: Empower every person and organization on the planet. Diagnose enterprise cloud escalations on Azure and Microsoft 365.",
    requirements: [
      "Degree in IT, Computer Science, or engineering graduates (0-2 years experience).",
      "Solid comprehension of operating system internals, TCP/IP networking, and cloud services.",
      "Relentless customer service mindset and analytical troubleshooting curiosity.",
      "Azure Fundamentals (AZ-900) or Administrator (AZ-104) is highly preferred."
    ],
    responsibilities: [
      "Resolve mission-critical incidents for global enterprise cloud tenants.",
      "Partner with Redmond core engineering developers to patch kernel and service bugs.",
      "Author self-service knowledge base solutions and customer mitigation scripts.",
      "Host live technical screen-shares and root-cause advisory briefings."
    ],
    category: "support",
    postedDate: "2026-11-04",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://careers.microsoft.com/us/en/search-results?keywords=support%20engineer%20fresher"
  },
  {
    id: "job-14",
    title: "Graduate Systems Analyst",
    companyId: "comp-3",
    company: "Amazon",
    location: "Pune, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹10,00,000 - ₹15,00,000",
    skills: ["SQL", "Data Analysis", "Python", "Tableau", "Supply Chain Systems"],
    description: "Official Amazon Jobs Portal: Join Amazon Fulfillment Technologies. Analyze real-time logistics streams and optimize worldwide delivery pipelines.",
    requirements: [
      "Recent graduate in Engineering, Business Analytics, Finance, or quantitative discipline.",
      "Mastery of SQL queries, data manipulation, and spreadsheet modeling.",
      "Working knowledge of Python data analytics (Pandas) and automated ETL workflows.",
      "High attention to operational detail and ability to operate under tight schedules."
    ],
    responsibilities: [
      "Extract and process millions of fulfillment transaction records.",
      "Develop executive dashboards tracking on-time delivery rates and warehouse efficiency.",
      "Flag operational bottlenecks and present algorithmic routing solutions.",
      "Interface daily with operations managers and software development leaders."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://www.amazon.jobs/en/search?base_query=graduate+analyst"
  },
  {
    id: "job-15",
    title: "Associate Cloud Consultant",
    companyId: "comp-5",
    company: "IBM",
    location: "Ahmedabad, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹5,50,000 - ₹8,00,000",
    skills: ["Hybrid Cloud", "Linux", "Kubernetes", "Red Hat OpenShift", "Shell"],
    description: "Official IBM Careers: Help global banks and telecommunication companies modernize their legacy monoliths onto IBM Red Hat OpenShift hybrid cloud.",
    requirements: [
      "Engineering or Computer Applications graduates (0-1 years experience).",
      "Familiarity with Linux distributions, bash scripting, and containerization.",
      "Basic understanding of microservices architecture and cloud migration methodologies.",
      "Strong presentation and interpersonal consultation skills."
    ],
    responsibilities: [
      "Assist in containerizing legacy applications for deployment on OpenShift clusters.",
      "Configure automated build scripts and monitor container health metrics.",
      "Write technical specifications, migration maps, and audit compliance documents.",
      "Support enterprise clients during cutover windows and production migrations."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://careers.ibm.com/search-results?keywords=fresher"
  },
  {
    id: "job-16",
    title: "Operations Associate (Fresher)",
    companyId: "comp-1",
    company: "Apple",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹7,50,000 - ₹11,00,000",
    skills: ["Excel", "Operations Management", "Data Analytics", "ERP Systems", "Supply Chain"],
    description: "Official Apple Careers: Support Apple retail and corporate operations in India. Oversee logistics data streams, inventory planning, and partner communications.",
    requirements: [
      "Degree in Business Administration, Operations, Economics, or related fields.",
      "Advanced proficiency in Excel/Numbers spreadsheets, pivot tables, and presentation tools.",
      "Flawless written and oral communication capabilities with high customer focus.",
      "Extreme attention to detail and ability to thrive in fast-paced retail launches."
    ],
    responsibilities: [
      "Generate weekly and monthly sales trajectory and stock allocation reports.",
      "Coordinate carrier shipments and warehouse customs clearances.",
      "Optimize local retail supply chain replenishment models.",
      "Partner with regional store leaders to resolve customer fulfillment exceptions."
    ],
    category: "finance",
    postedDate: "2026-11-01",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://careers.apple.com/en-in/search?search=Operations%20Associate"
  },

  // ================= INDEED JOBS =================
  {
    id: "job-17",
    title: "Junior Full Stack Developer",
    companyId: "comp-4",
    company: "Cisco Systems",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹8,00,000 - ₹13,00,000",
    skills: ["Node.js", "React", "MongoDB", "Express", "REST APIs", "Docker"],
    description: "Live on Indeed: Join Cisco's security enterprise solutions team to develop intuitive management web applications for network routers and cloud firewalls.",
    requirements: [
      "Degree in Computer Science, Software Engineering, or related fields.",
      "Full stack JavaScript/TypeScript skills (Node.js backend, React frontend).",
      "Experience interacting with NoSQL databases (MongoDB) and relational databases.",
      "Good understanding of security concepts (TLS, OAuth, encryption)."
    ],
    responsibilities: [
      "Develop scalable web portal microservices and responsive user interfaces.",
      "Build automated CI/CD unit and integration test suites.",
      "Collaborate with security researchers to implement zero-trust access controls.",
      "Participate in code reviews and document REST API specifications."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Full-Stack-Developer-Fresher-jobs.html"
  },
  {
    id: "job-18",
    title: "Junior Cyber Security Analyst",
    companyId: "comp-2",
    company: "Palo Alto Networks Ecosystem",
    location: "Noida, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹6,50,000 - ₹10,00,000",
    skills: ["Network Security", "SOC", "SIEM", "Wireshark", "Python", "Penetration Testing"],
    description: "Indeed Verified: Monitor enterprise Security Operations Center (SOC) telemetry, investigate phishing attacks, and remediate vulnerability alerts.",
    requirements: [
      "B.Tech / BCA in Cyber Security, Computer Science, or CompTIA Security+ certified.",
      "Knowledge of OSI model, firewall concepts, IDS/IPS, and packet analysis via Wireshark.",
      "Familiarity with SIEM tools (Splunk, QRadar, or Microsoft Sentinel).",
      "Analytical mindset to dissect threat logs and malicious script patterns."
    ],
    responsibilities: [
      "Monitor real-time threat detection alerts in the 24/7 SOC environment.",
      "Perform initial incident triage and contain compromised network endpoints.",
      "Conduct routine vulnerability scans using Nessus and review patch statuses.",
      "Draft comprehensive incident response briefs for client CISOs."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Cyber-Security-Fresher-jobs.html"
  },
  {
    id: "job-19",
    title: "Technical Content Writer (Part-Time)",
    companyId: "comp-1",
    company: "Zoho / Freshworks Partner",
    location: "Remote (India)",
    type: "Part-time",
    experience: "Entry Level",
    salary: "₹2,50,000 - ₹4,00,000",
    skills: ["Technical Writing", "API Documentation", "Markdown", "Copywriting", "SEO"],
    description: "Posted on Indeed: Write developer setup guides, API reference docs, and tutorials for SaaS customer success platforms on a flexible schedule.",
    requirements: [
      "Degree in English, Journalism, Computer Science, or relevant discipline.",
      "Exceptional English prose with zero grammatical ambiguities.",
      "Ability to translate complex technical architectures into crisp, friendly manuals.",
      "Experience with Markdown, GitHub, and docs platforms (GitBook, Docusaurus)."
    ],
    responsibilities: [
      "Write step-by-step developer integration tutorials and product guides.",
      "Test software features hands-on to capture accurate UI screenshots.",
      "Optimize documentation articles for developer Google search queries.",
      "Revise documentation based on user tickets and community forum feedback."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Technical-Writer-Part-Time-jobs.html"
  },

  // ================= INTERNSHALA & INTERNSHIPS =================
  {
    id: "job-20",
    title: "Software Engineering Intern",
    companyId: "comp-1",
    company: "Netflix",
    location: "Remote (India)",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹65,000 - ₹95,000 / month",
    skills: ["Node.js", "Java", "React", "Distributed Systems", "Cloud Infrastructure"],
    description: "Verified Internship on Internshala & LinkedIn: Join Netflix's streaming data engineering teams. Build telemetry pipelines and microservices.",
    requirements: [
      "Currently pursuing B.Tech / M.Tech / MS in Computer Science or quantitative discipline.",
      "Proficient in coding with Node.js, Python, or Java with clean algorithmic foundations.",
      "Fundamental grasp of RESTful APIs, distributed databases, and cloud computing.",
      "Self-driven, curious, and comfortable in an autonomous asynchronous remote culture."
    ],
    responsibilities: [
      "Build and test backend microservices that process real-time streaming telemetry.",
      "Implement comprehensive automated unit test suites and performance benchmarks.",
      "Participate actively in architectural design reviews and intern cohort demos.",
      "Deploy code to production under senior mentor guidance."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Internshala",
    portalColor: "#008bdc",
    externalUrl: "https://internshala.com/internships/computer-science-internship"
  },
  {
    id: "job-21",
    title: "Frontend Web Developer Intern",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹45,000 - ₹70,000 / month",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Figma"],
    description: "Featured on Internshala: Build accessible, dynamic web interfaces for Microsoft Teams and Office web platforms under the direct mentorship of principal engineers.",
    requirements: [
      "Students currently enrolled in pre-final or final year of college.",
      "Strong hands-on foundations in modern HTML, CSS, JavaScript, and React.",
      "Familiarity with Git version control and npm package workflows.",
      "Eager to learn design system implementations and cross-browser performance tuning."
    ],
    responsibilities: [
      "Implement responsive user interfaces matching Figma design specifications.",
      "Optimize component rendering speeds and keyboard accessibility standards.",
      "Debug cross-browser visual discrepancies on mobile and desktop viewports.",
      "Document component usage and contribute to open-source UI libraries."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Internshala",
    portalColor: "#008bdc",
    externalUrl: "https://internshala.com/internships/frontend-development-internship"
  },
  {
    id: "job-22",
    title: "Graphic & UI Design Intern",
    companyId: "comp-2",
    company: "Adobe",
    location: "Noida, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹40,000 - ₹55,000 / month",
    skills: ["Photoshop", "Illustrator", "Figma", "Typography", "Motion Graphics"],
    description: "Internshala Top Pick: Collaborate with Adobe Creative Cloud product designers to craft social assets, brand kits, and vector illustration packs.",
    requirements: [
      "Currently pursuing degree in Graphic Design, Animation, Visual Arts, or HCI.",
      "Expert skills in Adobe Creative Cloud (Photoshop, Illustrator, InDesign) and Figma.",
      "Impressive design portfolio showcasing modern visual hierarchy and color theory.",
      "Ability to take creative direction and iterate designs rapidly."
    ],
    responsibilities: [
      "Design promotional marketing graphics, app icon assets, and banner ads.",
      "Create scalable vector illustrations and UI layout concepts.",
      "Assist senior design leads in maintaining master design asset repositories.",
      "Present design concepts in weekly creative studio syncs."
    ],
    category: "design",
    postedDate: "2026-11-02",
    source: "Internshala",
    portalColor: "#008bdc",
    externalUrl: "https://internshala.com/internships/graphic-design-internship"
  },
  {
    id: "job-23",
    title: "Data Entry & Logistics Specialist (Part-Time)",
    companyId: "comp-3",
    company: "Tesla",
    location: "Remote (India)",
    type: "Part-time",
    experience: "Entry Level",
    salary: "₹20,000 - ₹35,000 / month",
    skills: ["Excel", "Data Validation", "Typing", "ERP Management", "Accuracy"],
    description: "Official Company Portal / Indeed: Support Tesla energy and battery component supply tracking. Log supplier shipments and verify serial codes remotely.",
    requirements: [
      "High school diploma or degree in any discipline with rapid typing proficiency (45+ WPM).",
      "Proficient in Google Sheets, MS Excel, and online data entry software.",
      "Strong integrity, confidentiality, and high attention to alphanumeric accuracy.",
      "Reliable computer and broadband internet connectivity."
    ],
    responsibilities: [
      "Log serial codes, delivery invoices, and component lot numbers into internal tables.",
      "Audit automated scan manifests against customs paperwork to resolve discrepancies.",
      "Generate daily delivery reconciliation summaries for logistics supervisors.",
      "Escalate missing documentation to supplier logistics managers."
    ],
    category: "support",
    postedDate: "2026-11-01",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://www.indeed.com/q-Tesla-Part-Time-jobs.html"
  },
  {
    id: "job-24",
    title: "Marketing Coordinator (Contract)",
    companyId: "comp-1",
    company: "Salesforce",
    location: "Mumbai, India",
    type: "Contract",
    experience: "Entry Level",
    salary: "₹40,000 - ₹60,000 / month",
    skills: ["Social Media", "Email Marketing", "Campaign Analytics", "Canva", "Event Planning"],
    description: "Company Career Portal: Manage Salesforce digital community campaigns, coordinate executive roundtables, and analyze engagement metrics across social channels.",
    requirements: [
      "Bachelor's degree in Marketing, Mass Media, Communications, or Business.",
      "Creative writing skills and understanding of B2B social platforms (LinkedIn, X).",
      "Experience scheduling campaigns with email tools and reviewing analytics reports.",
      "Organized, resourceful, and capable of coordinating event schedules."
    ],
    responsibilities: [
      "Schedule and publish weekly B2B social media campaigns and newsletter blasts.",
      "Track campaign engagement, click-through rates, and webinar attendance metrics.",
      "Coordinate with graphic designers to produce branded visual collateral.",
      "Assist in coordinating virtual summits and partner networking sessions."
    ],
    category: "marketing",
    postedDate: "2026-10-30",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Salesforce%20Marketing%20Fresher"
  }
];

export default jobs;
