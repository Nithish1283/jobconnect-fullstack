const jobs = [
  {
    id: "job-1",
    title: "Senior Full Stack Engineer",
    companyId: "comp-1",
    company: "TechCorp Solutions",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "Senior",
    salary: "₹12,00,000 - ₹18,00,000",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
    description: "We are seeking a talented Senior Full Stack Engineer to lead the design and development of our next-generation cloud collaboration platforms. You will work with dynamic cross-functional teams to deliver scale and reliability.",
    requirements: [
      "5+ years of experience building scalable web applications.",
      "Proficient in modern JavaScript/TypeScript, React, and server side runtime like Node.js.",
      "Experience with relational and non-relational databases (PostgreSQL, MongoDB).",
      "Solid knowledge of cloud infrastructure, specifically AWS or GCP.",
      "Excellent communication and collaborative problem-solving skills."
    ],
    responsibilities: [
      "Architect, develop, and maintain clean and robust backend APIs and frontend UI components.",
      "Optimize applications for maximum speed, security, and scalability.",
      "Mentor junior team members and conduct constructive code reviews.",
      "Collaborate with UX/UI designers and product managers to map feature specifications."
    ],
    category: "tech",
    postedDate: "2026-08-24",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Senior%20Full%20Stack%20Engineer"
  },
  {
    id: "job-2",
    title: "Lead UI/UX Designer",
    companyId: "comp-2",
    company: "PixelCraft Design",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "Lead",
    salary: "₹10,00,000 - ₹15,00,000",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Wireframing"],
    description: "PixelCraft is looking for an analytical and highly creative Lead UI/UX Designer to orchestrate beautiful user journeys and cohesive visual identities for our SaaS customers.",
    requirements: [
      "6+ years of UI/UX design experience with a strong portfolio showcasing complex SaaS designs.",
      "Mastery of Figma, Sketch, Adobe Creative Suite, and prototyping software.",
      "Strong understanding of user-centric design methodologies and responsive grids.",
      "Experience leading user research, usability testing, and interpreting analytics.",
      "Basic understanding of front-end technologies (HTML/CSS) is a plus."
    ],
    responsibilities: [
      "Drive UX strategy and create visually stunning UI designs from concept to execution.",
      "Develop user personas, wireframes, user flows, and interactive prototypes.",
      "Establish and scale design systems and pattern libraries for cross-functional usage.",
      "Work closely with developers to ensure final implementations match design fidelity."
    ],
    category: "design",
    postedDate: "2026-08-24",
    externalUrl: "https://www.naukri.com/lead-ui-ux-designer-jobs"
  },
  {
    id: "job-3",
    title: "Financial Analyst",
    companyId: "comp-3",
    company: "Apex Finance Group",
    location: "New Delhi, India",
    type: "Full-time",
    experience: "Mid Level",
    salary: "₹6,00,000 - ₹9,00,000",
    skills: ["Excel", "Financial Modeling", "Data Analysis", "SQL", "Tableau"],
    description: "Apex Finance Group is seeking a Mid-Level Financial Analyst to support our asset management and corporate development division with data forecasting and investment analysis.",
    requirements: [
      "Bachelor's degree in Finance, Economics, or related quantitative field.",
      "3+ years of experience in corporate finance, investment banking, or financial modeling.",
      "Advanced Excel skills (VBA, complex macros, pivot tables) and financial statements comprehension.",
      "Strong analytical skills with SQL or Tableau experience for data queries.",
      "Detail-oriented with strong business writing skills."
    ],
    responsibilities: [
      "Build and maintain detailed financial forecasting models to analyze market opportunities.",
      "Perform monthly and quarterly budget variance analysis and report to executive leadership.",
      "Conduct industry competitive research to support strategic investment decisions.",
      "Collaborate with accounting teams to streamline financial reporting workflows."
    ],
    category: "finance",
    postedDate: "2026-08-23",
    externalUrl: "https://www.indeed.com/q-Financial-Analyst-jobs.html"
  },
  {
    id: "job-4",
    title: "Senior Product Manager",
    companyId: "comp-1",
    company: "TechCorp Solutions",
    location: "Remote (India)",
    type: "Full-time",
    experience: "Senior",
    salary: "₹18,00,000 - ₹25,00,000",
    skills: ["Product Strategy", "Agile", "Jira", "User Stories", "Analytics"],
    description: "We are hiring a Senior Product Manager to spearhead our AI-powered analytical dashboard software. You will lead the roadmap and guide engineering teams on value-driven delivery.",
    requirements: [
      "5+ years of Product Management experience in a B2B SaaS environment.",
      "Proven track record of launching successful software products from concept to market.",
      "Expertise in Agile/Scrum methodologies, writing user stories, and managing backlog backlog.",
      "Strong quantitative analysis skills (Amplitude, Google Analytics, SQL).",
      "Outstanding presentation skills and ability to align diverse stakeholders."
    ],
    responsibilities: [
      "Define product vision, strategy, and execute the roadmap based on user feedback and metrics.",
      "Write comprehensive PRDs, wireframe ideas, and run sprint planning with engineering leaders.",
      "Conduct competitive market analyses and coordinate with marketing on product launch campaigns.",
      "Analyze post-launch feedback metrics to continuously iterate and refine user engagement."
    ],
    category: "product",
    postedDate: "2026-08-23",
    externalUrl: "https://careers.google.com/jobs/results/?q=Senior%20Product%20Manager"
  },
  {
    id: "job-5",
    title: "Digital Marketing Specialist",
    companyId: "comp-5",
    company: "Vortex Marketing Agency",
    location: "Noida, India",
    type: "Full-time",
    experience: "Mid Level",
    salary: "₹5,00,000 - ₹8,00,000",
    skills: ["Google Ads", "SEO", "Copywriting", "Social Media", "Email Marketing"],
    description: "Vortex Marketing is seeking an energetic Digital Marketing Specialist to execute, analyze, and optimize digital growth campaigns for major clients in ecommerce and consumer tech.",
    requirements: [
      "3+ years of hands-on digital marketing experience (agency side preferred).",
      "Certified in Google Analytics and Google Ads, with proven ROI optimization histories.",
      "Deep understanding of SEO practices, backlink strategies, and keyword tools.",
      "Excellent copywriting skills and a creative eye for social media ad creatives.",
      "Familiarity with marketing automation tools (HubSpot, Mailchimp)."
    ],
    responsibilities: [
      "Plan, launch, and manage multi-channel paid search and paid social advertising campaigns.",
      "Write engaging ad copies and brief designer teams on visual assets required.",
      "Monitor analytics dashboards to compile weekly performance reports for clients.",
      "Perform A/B tests on landing pages to systematically increase conversion rates."
    ],
    category: "marketing",
    postedDate: "2026-08-22",
    externalUrl: "https://www.naukri.com/digital-marketing-specialist-jobs"
  },
  {
    id: "job-6",
    title: "React Native Developer",
    companyId: "comp-1",
    company: "TechCorp Solutions",
    location: "Remote (India)",
    type: "Contract",
    experience: "Mid Level",
    salary: "₹800 - ₹1,200 / hour",
    skills: ["React Native", "JavaScript", "Redux", "iOS", "Android"],
    description: "Join TechCorp as a contract React Native Developer to enhance our flagship mobile application. Focus areas include optimizing rendering performance and adding native modules integration.",
    requirements: [
      "3+ years building and deploying React Native apps to App Store and Google Play.",
      "Proficient in JavaScript/TypeScript, React state management (Redux, Zustand), and React Hooks.",
      "Experience bridging native Objective-C/Swift or Java/Kotlin code.",
      "Strong debugging and profiling skills for mobile memory leaks or UI lags.",
      "Ability to work independently in a remote git workflow."
    ],
    responsibilities: [
      "Build fluid, custom UI screens and native interactions based on mobile designs.",
      "Integrate RESTful web APIs and manage local synchronization states.",
      "Diagnose bottlenecks and optimize mobile app launch and rendering performance.",
      "Deliver well-structured, testable, and highly documented code."
    ],
    category: "tech",
    postedDate: "2026-08-22",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=React%20Native%20Developer"
  },
  {
    id: "job-7",
    title: "Healthcare System Administrator",
    companyId: "comp-4",
    company: "HealthPure Systems",
    location: "Chennai, India",
    type: "Full-time",
    experience: "Mid Level",
    salary: "₹7,00,000 - ₹11,00,000",
    skills: ["Linux", "Network Security", "Docker", "HIPAA Compliance", "Python"],
    description: "HealthPure is looking for a System Administrator to maintain and secure our health-tech production servers. You will oversee system compliance, monitoring, and database clustering.",
    requirements: [
      "Bachelor's degree in IT, Computer Science, or equivalent certificates.",
      "3+ years managing Linux (Ubuntu/CentOS) server environments in production.",
      "Good understanding of networking (DNS, SSL, VPN, firewalls) and containerization (Docker).",
      "Knowledge of HIPAA security guidelines and healthcare data safety standards.",
      "Scripting skills in Bash or Python for routine automation tasks."
    ],
    responsibilities: [
      "Maintain server uptime, system backups, and deploy patches across production clusters.",
      "Enforce rigorous system security guidelines and coordinate regular audit controls.",
      "Support development teams with CI/CD deployment pipelines (GitHub Actions).",
      "Troubleshoot database connections and network issues under tight SLA targets."
    ],
    category: "healthcare",
    postedDate: "2026-08-21",
    externalUrl: "https://www.naukri.com/healthcare-system-administrator-jobs"
  },
  {
    id: "job-8",
    title: "Creative Director",
    companyId: "comp-2",
    company: "PixelCraft Design",
    location: "Gurugram, India",
    type: "Full-time",
    experience: "Senior",
    salary: "₹15,00,000 - ₹22,00,000",
    skills: ["Brand Strategy", "Art Direction", "Team Leadership", "Client Relations"],
    description: "PixelCraft is seeking an inspiring Creative Director to head our creative teams and shape the design directions for high-profile clients in the fashion and tech sectors.",
    requirements: [
      "8+ years of experience in agency art direction or creative role.",
      "Stellar portfolio displaying multi-disciplinary projects (web, print, spatial, video).",
      "Excellent management skills with experience nurturing designers and writers.",
      "Proven ability to pitch and present creative concepts to executive clients.",
      "Comprehensive knowledge of typography, interactive design, and video production."
    ],
    responsibilities: [
      "Provide high-level art direction and strategic vision on all brand design accounts.",
      "Lead brainstorming sessions and supervise creative projects from brief to delivery.",
      "Build client relationships and present initial concept ideas with confidence.",
      "Mentor team members and coordinate designer assignments based on project schedules."
    ],
    category: "design",
    postedDate: "2026-08-21",
    externalUrl: "https://www.indeed.com/q-Creative-Director-jobs.html"
  },
  {
    id: "job-9",
    title: "Junior Data Analyst",
    companyId: "comp-1",
    company: "TechCorp Solutions",
    location: "Pune, India",
    type: "Full-time",
    experience: "Entry Level",
    salary: "₹4,50,000 - ₹6,50,000",
    skills: ["SQL", "Python", "Pandas", "PowerBI", "Statistics"],
    description: "Kickstart your career as a Junior Data Analyst at TechCorp. You will gather raw data, build dashboards, and provide analysis that will directly influence business strategy.",
    requirements: [
      "Degree in Statistics, Mathematics, Business Analytics, or bootcamp graduate.",
      "Solid knowledge of SQL (joins, subqueries, group by operations).",
      "Basic python scripting skills (Pandas, Numpy) for data cleaning.",
      "Familiarity with data visualization platforms (PowerBI, Tableau, or Metabase).",
      "Strong analytical curiosity and communication skills."
    ],
    responsibilities: [
      "Query datasets and compile routine reports on product usage and user signup metrics.",
      "Build and maintain user-friendly reports and dashboards in PowerBI.",
      "Assist in cleaning and prepping unstructured data for statistical modeling.",
      "Collaborate with operations teams to document data requirements."
    ],
    category: "tech",
    postedDate: "2026-08-20",
    externalUrl: "https://www.linkedin.com/jobs/search/?keywords=Junior%20Data%20Analyst"
  },
  {
    id: "job-10",
    title: "Customer Success Manager",
    companyId: "comp-4",
    company: "HealthPure Systems",
    location: "Remote (India)",
    type: "Full-time",
    experience: "Mid Level",
    salary: "₹5,50,000 - ₹7,50,000",
    skills: ["Zendesk", "Customer Relations", "SaaS Support", "Onboarding"],
    description: "HealthPure is looking for a Customer Success Manager to onboard medical clinic customers, coordinate product support, and drive subscription renewals.",
    requirements: [
      "2+ years of experience in Customer Success or Account Management inside SaaS companies.",
      "Excellent active listening, writing, and presentation capabilities.",
      "Experience with CRM tools (Salesforce) and ticket desks (Zendesk, Intercom).",
      "Empathetic nature with strong technical problem-solving capabilities.",
      "Familiarity with medical software workflows is a strong plus."
    ],
    responsibilities: [
      "Manage client onboarding, helping clinical personnel configure the software settings.",
      "Address escalated system questions and coordinate resolution with technical support.",
      "Analyze user health metrics to identify account churn risks and organize training.",
      "Achieve quarterly targets for account expansion and contract renewals."
    ],
    category: "support",
    postedDate: "2026-08-20",
    externalUrl: "https://www.indeed.com/q-Customer-Success-Manager-jobs.html"
  }
];

export default jobs;
