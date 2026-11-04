const jobs = [
  // =========================================================================
  // 1. ENTRY LEVEL / FRESHER (0 - 1 YEAR) - 7 JOBS
  // =========================================================================
  {
    id: "job-1",
    title: "Software Engineer (Fresher)",
    companyId: "comp-1",
    company: "Google",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹18,00,000 - ₹24,00,000",
    skills: ["Python", "Java", "C++", "Data Structures", "Algorithms"],
    description: "Google Campus Careers: Start your software engineering career at Google. Build scalable cloud microservices, develop clean algorithms, and work on products serving billions.",
    requirements: [
      "B.E. / B.Tech / MCA 2025/2026 batch or recent engineering graduates (0-1 yr exp).",
      "Solid understanding of computer science fundamentals, data structures, and algorithms.",
      "Proficiency in Python, Java, or C++ with clean code standards.",
      "Effective analytical thinking and collaborative team spirit."
    ],
    responsibilities: [
      "Write clean, readable, and highly maintainable application code.",
      "Help design and implement next-generation scalable backend systems.",
      "Participate in sprint design planning and technical code reviews.",
      "Diagnose, debug, and fix performance bottlenecks in production modules."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Google Careers",
    portalColor: "#0f9d58",
    externalUrl: "https://careers.google.com/jobs/results/?q=Software%20Engineer%20fresher"
  },
  {
    id: "job-2",
    title: "Associate System Engineer (Fresher)",
    companyId: "comp-1",
    company: "TCS (Tata Consultancy Services)",
    location: "Kolkata, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,20,000 - ₹6,50,000",
    skills: ["Java", "SQL", "HTML/CSS", "JavaScript", "SDLC"],
    description: "Verified on Naukri: TCS is onboarding fresher engineering graduates for Associate System Engineer roles with comprehensive training on cloud stacks.",
    requirements: [
      "B.E. / B.Tech / MCA graduates with 60% or above in academics (0-1 yr exp).",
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
    postedDate: "2026-11-04",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/fresher-software-engineer-jobs"
  },
  {
    id: "job-3",
    title: "System Engineer Trainee",
    companyId: "comp-5",
    company: "Infosys",
    location: "Mysore, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹3,80,000 - ₹5,40,000",
    skills: ["Python", "Java", "SQL", "Cloud Basics", "Linux"],
    description: "Foundit Exclusive: Train at Infosys Mysore campus and join enterprise development centers managing international client projects.",
    requirements: [
      "Fresh engineering or computer science graduates (CS, IT, ECE, Mathematics).",
      "Basic understanding of programming concepts and relational databases.",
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
    postedDate: "2026-11-03",
    source: "Foundit",
    portalColor: "#6929c4",
    externalUrl: "https://www.foundit.in/srp/results?query=Infosys%20Trainee%20Fresher"
  },
  {
    id: "job-4",
    title: "Frontend Developer Intern",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹45,000 - ₹65,000 / month",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript"],
    description: "Live on Internshala & LinkedIn: Build accessible, dynamic web interfaces for Microsoft Teams and Office web platforms under senior mentorship.",
    requirements: [
      "Currently pursuing Bachelor's or Master's in CS/IT (0-1 yr exp).",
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
    postedDate: "2026-11-03",
    source: "Internshala",
    portalColor: "#008bdc",
    externalUrl: "https://careers.microsoft.com/us/en/search-results?keywords=frontend%20intern"
  },
  {
    id: "job-5",
    title: "UI/UX Design Intern",
    companyId: "comp-2",
    company: "Adobe",
    location: "Noida, India",
    type: "Internship",
    experience: "Entry Level",
    salary: "₹40,000 - ₹55,000 / month",
    skills: ["Figma", "Sketch", "Prototyping", "Wireframing", "Typography"],
    description: "Featured on Internshala: Collaborate with Adobe Creative Cloud product designers to craft social assets, brand kits, and vector illustration packs.",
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
    id: "job-6",
    title: "Operations Associate (Fresher)",
    companyId: "comp-1",
    company: "Apple",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹7,50,000 - ₹11,00,000",
    skills: ["Excel", "Communication", "Data Entry", "Reporting", "Planning"],
    description: "Official Apple Careers: Support Apple retail and corporate operations in India. Oversee logistics data streams, inventory planning, and partner communications.",
    requirements: [
      "Bachelor's degree in Business Administration, Operations, or related field (0-1 yr exp).",
      "Advanced knowledge of spreadsheets (Excel/Numbers) and presentation tools.",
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
    postedDate: "2026-11-01",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://careers.apple.com/en-in/search?search=Operations%20Associate"
  },
  {
    id: "job-7",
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
      "Degree in IT, Computer Applications, or Electronics & Communication (0-1 yr exp).",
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
    postedDate: "2026-11-01",
    source: "Foundit",
    portalColor: "#6929c4",
    externalUrl: "https://www.foundit.in/srp/results?query=Cloud%20Support%20Engineer%20Fresher"
  },

  // =========================================================================
  // 2. 1 TO 3 YEARS EXPERIENCE (JUNIOR / MID LEVEL) - 7 JOBS
  // =========================================================================
  {
    id: "job-8",
    title: "Junior React & Frontend Developer",
    companyId: "comp-2",
    company: "Tech Mahindra",
    location: "Pune, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹5,50,000 - ₹8,50,000",
    skills: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux"],
    description: "Live on Naukri: Build responsive single-page applications and client dashboards for telecom and automotive digital solutions (1 to 3 years experience).",
    requirements: [
      "1 to 3 years of hands-on experience building web apps with React.js and modern ES6+ JavaScript.",
      "Degree in Computer Science, IT, or equivalent practical experience.",
      "Understanding of REST APIs integration and asynchronous state handling with Redux Toolkit.",
      "Keen eye for responsive CSS design, Flexbox/Grid, and cross-browser compatibility."
    ],
    responsibilities: [
      "Build fluid, reusable UI components following design guidelines.",
      "Integrate client-side state with REST and GraphQL backend services.",
      "Optimize web application performance, bundle size, and SEO metrics.",
      "Write unit tests using Jest and React Testing Library."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/react-developer-jobs"
  },
  {
    id: "job-9",
    title: "Graduate Data Analyst",
    companyId: "comp-3",
    company: "Accenture",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹6,00,000 - ₹9,50,000",
    skills: ["SQL", "PowerBI", "Python", "Excel", "Data Visualization"],
    description: "Featured on Naukri: Join Accenture's Applied Intelligence practice. Analyze client KPIs, extract transactional data, and build executive PowerBI dashboards.",
    requirements: [
      "1 to 3 years of experience in data analysis, business intelligence, or reporting.",
      "Proficient in complex SQL queries, joins, window functions, and data aggregation.",
      "Hands-on experience with PowerBI or Tableau for building interactive dashboards.",
      "Working knowledge of Python data libraries (Pandas, NumPy)."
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
    externalUrl: "https://www.naukri.com/data-analyst-jobs"
  },
  {
    id: "job-10",
    title: "Python Backend Developer",
    companyId: "comp-4",
    company: "Cognizant",
    location: "Chennai, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹5,00,000 - ₹8,00,000",
    skills: ["Python", "Django", "FastAPI", "PostgreSQL", "REST APIs", "Docker"],
    description: "Naukri Verified: Cognizant is hiring Python Developers with 1 to 3 years experience for financial services microservices platforms.",
    requirements: [
      "1 to 3 years building backend web services using Python, Django, or FastAPI.",
      "Strong understanding of relational databases (PostgreSQL/MySQL) and ORM query optimization.",
      "Experience with JWT authentication, RESTful APIs, and basic Docker containers.",
      "Good verbal and written communication skills."
    ],
    responsibilities: [
      "Develop secure, RESTful backend APIs for customer portals.",
      "Write efficient database migrations and ORM queries.",
      "Implement authentication standards (OAuth2 / JWT).",
      "Deploy code updates onto cloud staging servers."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/python-developer-jobs"
  },
  {
    id: "job-11",
    title: "Junior Full Stack Developer",
    companyId: "comp-4",
    company: "Cisco Systems",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹9,00,000 - ₹14,00,000",
    skills: ["Node.js", "React", "MongoDB", "Express", "REST APIs", "Docker"],
    description: "Live on Indeed: Join Cisco's security enterprise solutions team. Develop web applications for network routers, firewalls, and telemetry dashboards.",
    requirements: [
      "1 to 3 years full stack software development experience (Node.js and React).",
      "Experience interacting with NoSQL databases (MongoDB) and relational databases.",
      "Good understanding of security concepts (TLS, OAuth, encryption, CORS).",
      "Comfortable with Git workflows and automated testing."
    ],
    responsibilities: [
      "Develop scalable web portal microservices and responsive user interfaces.",
      "Build automated CI/CD unit and integration test suites.",
      "Collaborate with security researchers to implement zero-trust access controls.",
      "Participate in code reviews and document REST API specifications."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Full-Stack-Developer-jobs.html"
  },
  {
    id: "job-12",
    title: "Junior Cyber Security Analyst",
    companyId: "comp-2",
    company: "Palo Alto Networks Ecosystem",
    location: "Noida, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹7,50,000 - ₹11,50,000",
    skills: ["Network Security", "SOC", "SIEM", "Wireshark", "Python", "Penetration Testing"],
    description: "Indeed Verified: Monitor enterprise Security Operations Center (SOC) telemetry, investigate phishing attacks, and remediate vulnerability alerts.",
    requirements: [
      "1 to 3 years experience inside a SOC or cyber security analysis team.",
      "Knowledge of OSI model, firewall concepts, IDS/IPS, and packet analysis via Wireshark.",
      "Familiarity with SIEM tools (Splunk, QRadar, or Microsoft Sentinel).",
      "CompTIA Security+, CEH, or equivalent security certifications."
    ],
    responsibilities: [
      "Monitor real-time threat detection alerts in the 24/7 SOC environment.",
      "Perform initial incident triage and contain compromised network endpoints.",
      "Conduct routine vulnerability scans using Nessus and review patch statuses.",
      "Draft comprehensive incident response briefs for client CISOs."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Cyber-Security-Analyst-jobs.html"
  },
  {
    id: "job-13",
    title: "Associate DevOps Engineer",
    companyId: "comp-1",
    company: "Wipro",
    location: "Chennai, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹5,00,000 - ₹8,00,000",
    skills: ["Docker", "Kubernetes", "Jenkins", "Linux", "Git", "AWS"],
    description: "Live on Foundit: Assist in building automated CI/CD delivery pipelines, managing Docker container fleets, and maintaining cloud server health.",
    requirements: [
      "1 to 3 years DevOps or software build engineering experience.",
      "Solid knowledge of Linux system administration, bash, and Git.",
      "Hands-on exposure to Docker, Kubernetes pods, and Jenkins CI/CD pipelines.",
      "Basic understanding of AWS or Azure cloud infrastructure."
    ],
    responsibilities: [
      "Maintain automated build and deploy pipelines across staging and production.",
      "Manage container configurations, Dockerfiles, and Kubernetes manifests.",
      "Monitor server metrics, disk usage, and network traffic.",
      "Assist developers in resolving deployment failures."
    ],
    category: "tech",
    postedDate: "2026-11-01",
    source: "Foundit",
    portalColor: "#6929c4",
    externalUrl: "https://www.foundit.in/srp/results?query=DevOps%20Engineer"
  },
  {
    id: "job-14",
    title: "Associate Cloud Consultant",
    companyId: "comp-5",
    company: "IBM",
    location: "Ahmedabad, India",
    type: "Full-time",
    experience: "1 to 3 Years",
    salary: "₹6,00,000 - ₹9,00,000",
    skills: ["Hybrid Cloud", "Linux", "Kubernetes", "Red Hat OpenShift", "Shell"],
    description: "Official IBM Careers: Help enterprise clients modernize legacy monoliths onto IBM Red Hat OpenShift hybrid cloud architecture.",
    requirements: [
      "1 to 3 years experience with cloud infrastructure, Linux servers, or IT consulting.",
      "Understanding of microservices architecture and container migration workflows.",
      "Good problem solving and client communication capabilities.",
      "Red Hat Certified System Administrator (RHCSA) is a strong plus."
    ],
    responsibilities: [
      "Assist in containerizing legacy applications for OpenShift clusters.",
      "Configure automated build scripts and monitor container health metrics.",
      "Write technical specifications, migration maps, and audit compliance documents.",
      "Support enterprise clients during cutover windows and production migrations."
    ],
    category: "tech",
    postedDate: "2026-10-31",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://careers.ibm.com/search-results?keywords=cloud%20consultant"
  },

  // =========================================================================
  // 3. 3 TO 5 YEARS EXPERIENCE (MID-SENIOR) - 7 JOBS
  // =========================================================================
  {
    id: "job-15",
    title: "Full Stack Web Engineer (3-5 yrs)",
    companyId: "comp-1",
    company: "Netflix",
    location: "Remote (India)",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹24,00,000 - ₹34,00,000",
    skills: ["Node.js", "React", "TypeScript", "Distributed Systems", "GraphQL", "AWS"],
    description: "LinkedIn Easy Apply: Join Netflix's streaming user experience team. Build high-concurrency Node.js microservices and dynamic React web apps.",
    requirements: [
      "3 to 5 years of professional full stack software development experience.",
      "Proven track record building and scaling high-traffic web apps with React and Node.js.",
      "Deep understanding of distributed systems, caching (Redis), and GraphQL federations.",
      "Experience deploying to AWS or Google Cloud with automated CI/CD."
    ],
    responsibilities: [
      "Architect and ship high-throughput streaming UI components and backend gateways.",
      "Optimize frontend page load times and video playback latency.",
      "Conduct thorough code reviews and mentor junior engineers.",
      "Collaborate with UX research to A/B test new subscriber features."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Netflix%20Software%20Engineer"
  },
  {
    id: "job-16",
    title: "Senior UI/UX Product Designer",
    companyId: "comp-2",
    company: "Meta",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹18,00,000 - ₹26,00,000",
    skills: ["Figma", "Design Systems", "User Research", "Interaction Design", "Prototyping"],
    description: "Posted on LinkedIn: Design intuitive, delightful product journeys for Meta's messaging and social monetization interfaces.",
    requirements: [
      "3 to 5 years product design / UI-UX experience in SaaS or consumer applications.",
      "Strong portfolio demonstrating complex user journeys, design systems, and prototypes.",
      "Mastery of Figma, component auto-layout, and interaction animations.",
      "Proven experience conducting user testing and collaborating with product managers."
    ],
    responsibilities: [
      "Deliver end-to-end design solutions from concept wireframes to production assets.",
      "Maintain and evolve multi-platform design systems.",
      "Facilitate design sprints and stakeholder review workshops.",
      "Work closely with front-end developers to ensure flawless implementation."
    ],
    category: "design",
    postedDate: "2026-11-04",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Product%20Designer%20Meta"
  },
  {
    id: "job-17",
    title: "Cloud Solutions Specialist",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹16,00,000 - ₹24,00,000",
    skills: ["Azure", "Kubernetes", "Terraform", "C# / .NET", "DevOps"],
    description: "Official Microsoft Careers Portal: Empower enterprise Azure customers. Architect scalable cloud migrations, configure AKS clusters, and implement IaC with Terraform.",
    requirements: [
      "3 to 5 years experience designing and deploying cloud solutions on Azure or AWS.",
      "Proficient in infrastructure as code (Terraform, Bicep) and Kubernetes.",
      "Experience with .NET Core or Java enterprise application backends.",
      "Azure Solutions Architect Expert certification is highly valued."
    ],
    responsibilities: [
      "Architect resilient, fault-tolerant Azure cloud migration pathways for enterprise clients.",
      "Automate infrastructure provisioning using Terraform and GitHub Actions.",
      "Triage complex cloud networking, security, and performance escalations.",
      "Conduct technical architecture reviews with client engineering leaders."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://careers.microsoft.com/us/en/search-results?keywords=Azure%20Solutions%20Architect"
  },
  {
    id: "job-18",
    title: "Big Data Systems Engineer",
    companyId: "comp-3",
    company: "Amazon",
    location: "Pune, India",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹20,00,000 - ₹30,00,000",
    skills: ["Spark", "Scala", "Python", "AWS EMR", "Kafka", "Data Warehousing"],
    description: "Official Amazon Jobs: Join Amazon Fulfillment Technologies. Build high-speed stream processing systems analyzing millions of logistics events per second.",
    requirements: [
      "3 to 5 years experience in big data engineering with Apache Spark and Kafka.",
      "Proficient in Python, Scala, or Java for data pipeline architecture.",
      "Strong knowledge of AWS cloud services (EMR, Redshift, S3, Glue).",
      "Solid understanding of data warehousing patterns and SQL optimization."
    ],
    responsibilities: [
      "Build and optimize batch and streaming data pipelines processing petabytes of data.",
      "Design fault-tolerant data models for Amazon fulfillment centers.",
      "Improve pipeline efficiency to reduce AWS compute costs by 25%+.",
      "Collaborate with data scientists to productionize ML forecasting models."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://www.amazon.jobs/en/search?base_query=Big+Data+Engineer"
  },
  {
    id: "job-19",
    title: "Senior QA Automation Lead",
    companyId: "comp-1",
    company: "TCS",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹10,00,000 - ₹15,00,000",
    skills: ["Selenium", "Cypress", "Java", "Python", "API Automation", "CI/CD"],
    description: "Naukri Top Pick: Lead automated testing frameworks for banking and healthcare enterprise web portals.",
    requirements: [
      "3 to 5 years experience designing and maintaining automated testing frameworks.",
      "Expertise in Selenium WebDriver, Cypress, or Playwright using Java or JavaScript.",
      "Strong experience automating REST API endpoints with RestAssured or Postman.",
      "Experience integrating test automation into Jenkins or GitHub Actions pipelines."
    ],
    responsibilities: [
      "Architect and scale end-to-end automated regression testing suites.",
      "Mentor junior QA engineers on automation best practices.",
      "Analyze test results, isolate defects, and verify bug fixes.",
      "Provide testing metrics and release readiness sign-offs."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/qa-automation-lead-jobs"
  },
  {
    id: "job-20",
    title: "AI/ML Computer Vision Engineer",
    companyId: "comp-1",
    company: "NVIDIA AI Ecosystem Partner",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹18,00,000 - ₹28,00,000",
    skills: ["PyTorch", "OpenCV", "TensorRT", "Python", "CUDA", "Deep Learning"],
    description: "Trending on LinkedIn: Develop and deploy real-time object detection, video segmentation, and neural perception models on GPU edge devices.",
    requirements: [
      "3 to 5 years developing and deploying computer vision and deep learning models.",
      "Deep expertise in PyTorch, OpenCV, and model optimization using TensorRT.",
      "Experience deploying vision models to production on Linux / Docker edge devices.",
      "Solid mathematical foundations in linear algebra, probability, and optimization."
    ],
    responsibilities: [
      "Train, fine-tune, and benchmark state-of-the-art vision models (YOLO, DETR, SAM).",
      "Optimize neural network inference speeds to achieve 60+ FPS on edge hardware.",
      "Build automated data annotation and synthetic dataset generation pipelines.",
      "Collaborate with embedded engineering teams on hardware integration."
    ],
    category: "tech",
    postedDate: "2026-11-01",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Computer%20Vision%20Engineer"
  },
  {
    id: "job-21",
    title: "Senior Financial Analyst",
    companyId: "comp-3",
    company: "Apex Finance Group",
    location: "New Delhi, India",
    type: "Full-time",
    experience: "3 to 5 Years",
    salary: "₹12,00,000 - ₹18,00,000",
    skills: ["Financial Modeling", "Excel", "Data Forecasting", "SQL", "Tableau"],
    description: "Indeed Verified: Support asset management and corporate development with financial forecasting, budget variance, and investment appraisal.",
    requirements: [
      "3 to 5 years experience in corporate finance, investment banking, or financial modeling.",
      "Mastery of Excel (complex macros, discounted cash flow, sensitivity analysis).",
      "Solid understanding of accounting principles and corporate financial statements.",
      "Familiarity with SQL or Tableau for querying large financial databases."
    ],
    responsibilities: [
      "Build and maintain detailed multi-year financial forecasting models.",
      "Perform monthly and quarterly budget variance analysis for executive leadership.",
      "Evaluate market opportunities and assess M&A target financial health.",
      "Streamline financial reporting workflows with automation scripts."
    ],
    category: "finance",
    postedDate: "2026-10-30",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Senior-Financial-Analyst-jobs.html"
  },

  // =========================================================================
  // 4. SENIOR LEVEL / LEADERSHIP (5+ YEARS) - 7 JOBS
  // =========================================================================
  {
    id: "job-22",
    title: "Staff Software Engineer (5+ yrs)",
    companyId: "comp-1",
    company: "Google",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹45,00,000 - ₹70,00,000",
    skills: ["Go", "C++", "Distributed Systems", "Kubernetes", "System Architecture", "Leadership"],
    description: "Official Google Careers Portal: Lead strategic technical architecture for Google Cloud infrastructure. Drive multi-region resiliency and low-latency system design.",
    requirements: [
      "5+ years (typically 7-10+ yrs) of professional software architecture experience.",
      "Proven track record designing and launching planet-scale distributed systems.",
      "Deep expertise in systems programming (Go, C++, or Java) and cloud infrastructure.",
      "Demonstrated technical leadership, cross-organizational influence, and mentorship."
    ],
    responsibilities: [
      "Define multi-year technical vision and architectural roadmaps for cloud products.",
      "Solve critical challenges in consensus, network throughput, and data replication.",
      "Mentor senior engineers and foster an engineering culture of excellence.",
      "Interface with global VP engineering leaders to align technical direction."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Google Careers",
    portalColor: "#0f9d58",
    externalUrl: "https://careers.google.com/jobs/results/?q=Staff%20Software%20Engineer"
  },
  {
    id: "job-23",
    title: "Principal Cloud Architect",
    companyId: "comp-3",
    company: "AWS / Amazon",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹40,00,000 - ₹65,00,000",
    skills: ["AWS Solutions", "Cloud Governance", "Enterprise Architecture", "Terraform", "Security"],
    description: "Official Amazon Jobs Portal: Advise Fortune 500 enterprises on multi-million dollar cloud transformations and zero-trust security postures.",
    requirements: [
      "5+ years in senior cloud architecture, enterprise IT strategy, or solutions consulting.",
      "Comprehensive mastery of AWS ecosystem (Compute, Storage, Networking, Security, AI).",
      "Experience navigating C-suite enterprise discussions (CTO, CIO, CISO).",
      "AWS Certified Solutions Architect - Professional is required."
    ],
    responsibilities: [
      "Serve as chief technical advisor for top enterprise cloud adoption programs.",
      "Design zero-trust security architectures and multi-region disaster recovery models.",
      "Publish authoritative whitepapers on cloud optimization and cost governance.",
      "Lead tiger teams during critical enterprise migrations."
    ],
    category: "tech",
    postedDate: "2026-11-04",
    source: "Company Careers",
    portalColor: "#12b886",
    externalUrl: "https://www.amazon.jobs/en/search?base_query=Principal+Solutions+Architect"
  },
  {
    id: "job-24",
    title: "Lead Full Stack Architect",
    companyId: "comp-2",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹38,00,000 - ₹55,00,000",
    skills: ["React", "TypeScript", ".NET Core", "Azure", "Micro-frontends", "GraphQL"],
    description: "LinkedIn Easy Apply: Architect enterprise web collaboration applications for Microsoft 365. Drive micro-frontend architectures and performance benchmarks.",
    requirements: [
      "5+ years building and scaling enterprise web applications with React and .NET/Node.",
      "Experience architecting micro-frontend applications and modular component libraries.",
      "Deep understanding of browser rendering engines, memory optimization, and security.",
      "Proven ability to lead cross-functional development sprints across global timezones."
    ],
    responsibilities: [
      "Direct technical strategy and standards across multiple web engineering pods.",
      "Ensure adherence to strict WCAG accessibility, localization, and security policies.",
      "Design unified GraphQL gateways connecting disparate enterprise data sources.",
      "Drive continuous integration and deployment optimization."
    ],
    category: "tech",
    postedDate: "2026-11-03",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Microsoft%20Software%20Architect"
  },
  {
    id: "job-25",
    title: "Enterprise Solutions Director",
    companyId: "comp-5",
    company: "Infosys",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹32,00,000 - ₹48,00,000",
    skills: ["Enterprise Architecture", "Client Delivery", "Digital Transformation", "Agile Leadership"],
    description: "Featured on Naukri: Lead multi-million dollar digital transformation delivery accounts across North America and Europe.",
    requirements: [
      "5+ years (typically 8-12+ yrs) experience in technology delivery leadership.",
      "Proven success managing 50+ person engineering teams and delivering global contracts.",
      "Deep comprehension of modern tech stacks (Cloud, AI, DevOps, Microservices).",
      "Exceptional commercial acumen, contract negotiation, and client relationship skills."
    ],
    responsibilities: [
      "Own P&L and technical delivery excellence for strategic international accounts.",
      "Provide high-level architecture oversight across client technology initiatives.",
      "Build high-performing engineering teams and mentor delivery managers.",
      "Pitch digital innovation solutions to prospective global enterprise clients."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Naukri",
    portalColor: "#275df5",
    externalUrl: "https://www.naukri.com/enterprise-solutions-director-jobs"
  },
  {
    id: "job-26",
    title: "Chief Information Security Specialist",
    companyId: "comp-4",
    company: "Palo Alto / Cisco Ecosystem",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹35,00,000 - ₹50,00,000",
    skills: ["Cyber Security", "Zero Trust", "Threat Intelligence", "ISO 27001", "CISM", "CISSP"],
    description: "Indeed Top Pick: Direct enterprise cyber defense strategies, oversee zero-trust cloud network security, and manage regulatory compliance audits.",
    requirements: [
      "5+ years experience in senior information security management or architecture.",
      "Industry certifications: CISSP, CISM, or CCISO.",
      "Extensive background in threat intelligence, incident response, and regulatory compliance (ISO 27001, SOC2, HIPAA).",
      "Ability to brief boards of directors and executive leadership on cyber risks."
    ],
    responsibilities: [
      "Design and enforce enterprise-wide cybersecurity architecture and governance policies.",
      "Lead red team / blue team security simulation exercises.",
      "Oversee incident management response for high-severity security occurrences.",
      "Manage security vendor relationships and technology budget allocation."
    ],
    category: "tech",
    postedDate: "2026-11-02",
    source: "Indeed",
    portalColor: "#2164f3",
    externalUrl: "https://www.indeed.com/q-Chief-Information-Security-Officer-jobs.html"
  },
  {
    id: "job-27",
    title: "Director of Product Engineering",
    companyId: "comp-1",
    company: "Salesforce",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹42,00,000 - ₹62,00,000",
    skills: ["Product Engineering", "SaaS Scale", "Team Management", "Agile", "Cloud Systems"],
    description: "Posted on LinkedIn: Head Salesforce Customer 360 engineering groups. Lead software delivery, developer velocity, and platform reliability.",
    requirements: [
      "5+ years (typically 8+ yrs) leading high-growth engineering organizations.",
      "Demonstrated ability to recruit, retain, and scale top software engineering talent.",
      "Experience architecting and operating mission-critical multi-tenant SaaS products.",
      "Strong partnership with product management on vision execution."
    ],
    responsibilities: [
      "Lead an engineering organization of 40+ software developers and team leads.",
      "Drive product engineering roadmaps from concept through global deployment.",
      "Establish engineering operational metrics (DORA, latency, MTTR, defect density).",
      "Foster an inclusive, high-ownership engineering culture."
    ],
    category: "tech",
    postedDate: "2026-11-01",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Salesforce%20Director%20Engineering"
  },
  {
    id: "job-28",
    title: "Senior Principal AI Architect",
    companyId: "comp-2",
    company: "Meta AI",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Senior Level",
    salary: "₹50,00,000 - ₹80,00,000",
    skills: ["LLM Architecture", "PyTorch", "Distributed Training", "CUDA", "Generative AI", "Transformers"],
    description: "Foundit / LinkedIn Feature: Lead foundational AI model training, GPU cluster acceleration, and multimodal generative AI model architectures.",
    requirements: [
      "5+ years experience in deep learning research, distributed training, or AI systems architecture.",
      "Published research or significant engineering contributions to open-source LLM frameworks.",
      "Mastery of PyTorch, Megatron-LM, DeepSpeed, and GPU communication topologies (NVLink).",
      "PhD or Master's in Computer Science, Machine Learning, or related quantitative field."
    ],
    responsibilities: [
      "Lead architectural design for next-generation frontier generative AI models.",
      "Optimize petascale distributed training efficiency across thousands of GPU accelerators.",
      "Guide research scientists and engineers on model scaling laws and evaluation metrics.",
      "Publish groundbreaking technical findings and represent Meta at international conferences."
    ],
    category: "tech",
    postedDate: "2026-11-01",
    source: "LinkedIn",
    portalColor: "#0a66c2",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Principal%20AI%20Architect"
  }
];

export default jobs;
