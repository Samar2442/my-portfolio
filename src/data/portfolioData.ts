export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  accent: 'lime' | 'cobalt';
  skills: string[];
  workflow: string[];
  workflowNote?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  problemStatement: string;
  architectureNote: string;
  architectureSteps: string[];
  engineeringNotes: string[];
  status: string;
  repositoryLinks: { label: string; url: string }[];
  liveDemoUrl?: string;
  featureLabel?: string;
  stack: string[];
  features: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  status: 'Ongoing & Completed Tracks' | 'Completed';
  period: string;
  mode: string;
  reference: string;
  summary: string;
  completedWork: string[];
  ongoingAssignments: string[];
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
}

export const PROFILE = {
  name: 'Samaresh Debnath',
  monogram: 'SD',
  role: 'Full Stack Developer | Cybersecurity Enthusiast | AI & Software Engineer',
  location: 'Hooghly, West Bengal, India',
  email: 'samareshdebnath2442@gmail.com',
  github: 'https://github.com/Samar2442',
  linkedin: 'https://linkedin.com/in/samaresh-debnath-714b7532a',
  heroHeadlineLine1: 'Building Beyond',
  heroHeadlineLine2: 'Digital Boundaries.',
  heroDescription:
    "I'm Samaresh Debnath — Full Stack Developer, Cybersecurity Enthusiast and AI Engineering Explorer.",
  statusPanel: [
    { label: 'ROLE', value: 'FULL STACK DEVELOPER' },
    { label: 'FOCUS', value: 'AI / CYBERSECURITY / SOFTWARE ENGINEERING' },
    { label: 'LOCATION', value: 'INDIA' },
    { label: 'STATUS', value: 'OPEN TO INTERNSHIP OPPORTUNITIES' },
  ],
  aboutParagraphs: [
    "I'm Samaresh Debnath, an Information Technology engineering student passionate about full-stack development, cybersecurity and artificial intelligence.",
    'I build intelligent applications, secure software systems and scalable digital experiences, with interests in digital forensics and system architecture.',
    'I enjoy solving complex engineering problems and transforming ideas into functional, practical and reliable software solutions.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING LANGUAGES',
    code: '01 // CORE LANGUAGES',
    description: 'Core languages used across web, API, database, and systems projects.',
    accent: 'lime',
    skills: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'Rust'],
    workflow: ['Syntax & types', 'Domain model', 'Implementation', 'Review'],
  },
  {
    id: 'frontend',
    title: 'FRONTEND DEVELOPMENT',
    code: '02 // INTERFACE SYSTEMS',
    description: 'Responsive interfaces, browser-based tools, and interaction design.',
    accent: 'cobalt',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Framer Motion',
      'Vite',
      'Monaco Editor',
    ],
    workflow: ['Interface design', 'Components', 'State & data', 'Responsive UI'],
  },
  {
    id: 'backend',
    title: 'BACKEND DEVELOPMENT',
    code: '03 // API & RUNTIME',
    description: 'API development, application services, and authenticated request flows.',
    accent: 'cobalt',
    skills: ['Node.js', 'Express.js', 'Python', 'Django', 'FastAPI', 'Flask', 'REST APIs', 'JWT Authentication'],
    workflow: ['Client', 'Frontend', 'API gateway / backend', 'Authentication', 'Database', 'Response'],
  },
  {
    id: 'database',
    title: 'DATABASE & DATA ENGINEERING',
    code: '04 // DATA & VECTOR',
    description: 'Relational persistence, schema modeling, retrieval, and caching.',
    accent: 'lime',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'pgvector', 'Prisma ORM'],
    workflow: ['Relational schema', 'Application data', 'Vector index', 'Similarity retrieval'],
  },
  {
    id: 'cybersecurity',
    title: 'CYBERSECURITY & NETWORK SECURITY',
    code: '05 // OFFENSIVE & RECON',
    description: 'Authorized security assessment, reconnaissance, and web application review.',
    accent: 'cobalt',
    skills: [
      'Ethical Hacking',
      'Network Security',
      'Vulnerability Assessment',
      'Penetration Testing Concepts',
      'Nmap',
      'Burp Suite',
      'OWASP ZAP',
      'SQLMap',
      'Nuclei',
      'Nikto',
      'Subfinder',
      'Whois',
      'Linux Security',
      'Network Troubleshooting',
    ],
    workflow: [
      'Authorized scope',
      'Reconnaissance',
      'Enumeration',
      'Vulnerability assessment',
      'Validation',
      'Reporting',
    ],
    workflowNote: 'For owned systems, approved labs, or explicitly authorized assessments only.',
  },
  {
    id: 'ai',
    title: 'AI & MACHINE LEARNING',
    code: '06 // INTELLIGENT PIPELINES',
    description: 'NER extraction, RAG architectures, local LLMs, and model APIs.',
    accent: 'lime',
    skills: [
      'Generative AI Fundamentals',
      'Machine Learning Fundamentals',
      'RAG',
      'GLiNER',
      'Ollama',
      'Qwen',
      'Nomic Embeddings',
      'Groq API',
      'OpenAI API',
      'Gemini API',
      'AI-assisted Automation',
      'Entity Extraction',
      'Vector Search',
    ],
    workflow: ['Source data', 'Entity extraction', 'Embedding & retrieval', 'Context assembly', 'Model response'],
  },
  {
    id: 'systems',
    title: 'DEVOPS, SYSTEMS & NETWORKING',
    code: '07 // INFRASTRUCTURE',
    description: 'Operating systems, network fundamentals, virtualization, and container workflows.',
    accent: 'cobalt',
    skills: [
      'Linux',
      'Kali Linux',
      'Red Hat Enterprise Linux',
      'Windows',
      'TCP/IP',
      'VLANs',
      'OSPF',
      'Routing & Switching',
      'Cisco Packet Tracer',
      'GNS3',
      'Docker',
      'VMware',
      'Bash',
    ],
    workflow: ['Code', 'Git', 'Build', 'Docker', 'Deployment', 'Monitoring'],
    workflowNote: 'The NetGuardian topology is simulated by default; optional device adapters are not presented as live feeds.',
  },
  {
    id: 'tools',
    title: 'DEVELOPMENT TOOLS',
    code: '08 // BUILD & COLLABORATION',
    description: 'Everyday tools for source control, API work, containers, and development.',
    accent: 'lime',
    skills: [
      'VS Code',
      'Postman',
      'GitHub',
      'Linux Terminal',
      'Ubuntu',
      'Kali Linux',
      'Docker',
      'VMware',
      'Browser Developer Tools',
    ],
    workflow: ['Author', 'Inspect', 'Test API contracts', 'Document'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'saturnx',
    company: 'SATURNX TECHNOLOGY',
    role: 'Cybersecurity & Ethical Hacking Intern',
    status: 'Ongoing & Completed Tracks',
    period: 'November 2026 – Present',
    mode: 'Hybrid',
    reference: 'SaturnX/2026/18',
    summary:
      'A structured cybersecurity and ethical hacking internship focused on lab-based assessment workflows, security reporting, and technical documentation.',
    completedWork: [
      'Completed foundational programme modules covering reconnaissance, web application testing, and network analysis.',
      'Documented assessment findings and remediation guidance in structured technical reports.',
    ],
    ongoingAssignments: [
      'Refining vulnerability-assessment and security-reporting workflows in supervised or lab environments.',
      'Continuing hands-on learning, assessment documentation, and assigned programme deliverables.',
    ],
    tags: [
      'Vulnerability Assessment',
      'Security Testing Concepts',
      'Automated Security Reporting',
      'Technical Documentation',
      'Supervised Security Labs',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'investra',
    number: '01',
    title: 'INVESTRA',
    subtitle: 'AI-Powered Criminal Network Analysis Platform',
    category: 'AI & Investigative Intelligence',
    status: 'Portfolio description; no public repository linked',
    problemStatement:
      'Investigative teams need a way to connect entities and evidence that appear across separate case records.',
    summary:
      'An AI-assisted investigative platform concept for extracting entities and exploring relationships across multiple cases, with evidence-linked retrieval and summaries.',
    architectureNote:
      'The portfolio description combines FastAPI services, GLiNER extraction, Nomic embeddings, PostgreSQL with pgvector, and a local Ollama/Qwen retrieval-augmented generation pipeline.',
    architectureSteps: [
      'Case documents',
      'GLiNER entity extraction',
      'Nomic embeddings',
      'PostgreSQL + pgvector retrieval',
      'Local Ollama / Qwen synthesis',
    ],
    engineeringNotes: [
      'The design emphasizes traceable evidence retrieval and citations in generated summaries.',
      'This diagram reflects the portfolio description; no public source repository or live deployment is linked.',
    ],
    repositoryLinks: [],
    stack: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'GLiNER', 'RAG', 'Ollama', 'Qwen', 'Docker'],
    features: [
      'Cross-case entity extraction and relationship exploration',
      'Semantic evidence retrieval using PostgreSQL and pgvector',
      'Local model workflow described with Ollama and Qwen',
      'Evidence-linked investigative summaries with traceable citations',
    ],
  },
  {
    id: 'jockey-traceforge',
    number: '02',
    title: 'JOCKEY / TRACEFORGE',
    subtitle: 'Digital Forensics Development Platform',
    category: 'Digital Forensics & Developer Tools',
    status: 'Public repository available',
    problemStatement:
      'Forensic workflows benefit from purpose-built tooling that is reproducible, auditable, and easier to distribute.',
    summary:
      'A cloud-based forensic development and distribution platform with a domain-specific language, Rust compiler/runtime, CLI, and browser-based IDE.',
    architectureNote:
      'The public repository describes a React, TypeScript, Vite, Tailwind, and Monaco web IDE with a Rust/Axum API, Rust compiler worker, PostgreSQL, Redis, and MinIO-backed artifact storage.',
    architectureSteps: [
      'React + Monaco web IDE',
      'Rust / Axum API',
      'Redis compiler queue',
      'TraceForge compiler & runtime',
      'PostgreSQL + MinIO artifact storage',
    ],
    engineeringNotes: [
      'Repository documentation describes cryptographic evidence integrity, audit logging, authentication, and role-based access.',
      'The platform is documented for defensive, authorized forensic workflows.',
    ],
    repositoryLinks: [{ label: 'JOCKEY / TRACEFORGE repository', url: 'https://github.com/Samar2442/JOCKEY' }],
    stack: [
      'Rust',
      'Axum',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Monaco Editor',
      'PostgreSQL',
      'Redis',
      'MinIO',
      'Docker',
    ],
    features: [
      'Domain-specific language and Rust compiler/runtime',
      'Browser-based development environment powered by Monaco Editor',
      'Forensic evidence collection with integrity verification',
      'Versioned tool distribution and investigation result workflows',
    ],
  },
  {
    id: 'netguardian',
    number: '03',
    title: 'NETGUARDIAN',
    subtitle: 'Network Fault Detection & Digital Twin',
    category: 'Networking & Defensive Security',
    status: 'Default topology is simulated; optional device adapters are environment-dependent',
    problemStatement:
      'Network operators need explainable ways to connect monitoring signals to likely causes and safe recovery steps.',
    summary:
      'A network-operations and cybersecurity platform with a simulated Cisco topology, monitoring, incident correlation, root-cause analysis, a digital twin, and human-approved remediation workflows.',
    architectureNote:
      'The public repository documents a React/TypeScript interface and FastAPI backend with PostgreSQL or SQLite storage, NetworkX-based simulation, and a seeded Cisco-style lab. Cisco hardware is not represented as connected.',
    architectureSteps: [
      'Simulated Cisco topology',
      'Inventory & monitoring events',
      'Incident correlation',
      'Explainable RCA & digital twin',
      'Human-approved remediation',
      'Recovery verification & audit',
    ],
    engineeringNotes: [
      'The documented default topology is a simulation for a networking and cybersecurity lab.',
      'The repository documents optional SNMP and Cisco IOS adapters; no live hardware feed is represented in this portfolio.',
      'Remediation is designed around human approval, configuration backups, verification, and rollback.',
    ],
    repositoryLinks: [{ label: 'NETGUARDIAN repository', url: 'https://github.com/Samar2442/NETGUARDIAN' }],
    stack: [
      'React',
      'TypeScript',
      'React Flow',
      'Recharts',
      'FastAPI',
      'Python',
      'SQLAlchemy',
      'PostgreSQL',
      'SQLite',
      'NetworkX',
      'Docker',
    ],
    features: [
      'Topology, device, interface, and VLAN views for the simulated lab',
      'Monitoring, incident correlation, and explainable root-cause analysis',
      'Digital-twin fault simulation and blast-radius exploration',
      'Human-approved remediation with verification and audit workflows',
    ],
  },
  {
    id: 'reconx-ai',
    number: '04',
    title: 'RECONX AI',
    subtitle: 'Security Assessment & Reporting Platform',
    category: 'Cybersecurity & Automation',
    status: 'Public repository available; for authorized assessment use',
    problemStatement:
      'Security assessment workflows can be difficult to coordinate when discovery, scan findings, and reporting are handled in separate tools.',
    summary:
      'A full-stack platform that coordinates reconnaissance and vulnerability-assessment tools, presents scan history, and supports AI-assisted report generation.',
    architectureNote:
      'The public repository describes a React frontend, Flask API, MySQL database, JWT authentication, scanner wrappers, and OpenAI/Gemini-compatible report generation.',
    architectureSteps: [
      'Authorized target scope',
      'Nmap / Subfinder / Whois discovery',
      'Nikto / Nuclei assessment',
      'Flask API & authenticated history',
      'AI-assisted report output',
    ],
    engineeringNotes: [
      'Use scanner workflows only against owned systems or targets with explicit authorization.',
      'The portfolio presents no scan results, exploit outcomes, or claims of production testing.',
    ],
    repositoryLinks: [{ label: 'ReconX AI repository', url: 'https://github.com/Samar2442/ReconX-AI' }],
    stack: ['Python', 'Flask', 'React', 'MySQL', 'Nmap', 'Subfinder', 'Whois', 'Nikto', 'Nuclei', 'JWT', 'OpenAI / Gemini'],
    features: [
      'Scanner wrappers for reconnaissance and vulnerability assessment',
      'Authenticated scan and report routes with persistent history',
      'AI-assisted executive and technical report generation',
      'React dashboard for reviewing assessment workflows',
    ],
  },
  {
    id: 'codesense-ai',
    number: '05',
    title: 'CODESENSE AI',
    subtitle: 'AI-Powered Code Review Platform',
    category: 'Developer Tools & AI',
    status: 'Public client and server repositories available',
    problemStatement:
      'Developers need a focused workflow for submitting code for AI review and revisiting analysis history.',
    summary:
      'A Next.js client and Express server for JWT-authenticated code-review requests, AI-generated findings, and saved review history.',
    architectureNote:
      'The public repositories document a Next.js client, Express API, Prisma persistence with SQLite/PostgreSQL options, JWT authentication, and Groq/OpenAI-powered review.',
    architectureSteps: [
      'Next.js code-review interface',
      'Express REST API',
      'Groq / OpenAI analysis request',
      'Prisma persistence',
      'Review results & history',
    ],
    engineeringNotes: [
      'Review findings are AI-generated suggestions and should be checked by a developer.',
      'The repository documentation does not substantiate static-analysis or automated-test capabilities.',
    ],
    repositoryLinks: [
      { label: 'Client repository', url: 'https://github.com/Samar2442/CodeSenseAI-client' },
      { label: 'Server repository', url: 'https://github.com/Samar2442/CodeSenseAI-server' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Express.js', 'Prisma', 'SQLite / PostgreSQL', 'JWT', 'Groq / OpenAI'],
    features: [
      'JWT-based login and protected review workflows',
      'AI-powered code-review requests with issue and suggestion output',
      'Review history stored through Prisma',
      'Separate client and server applications connected through REST APIs',
    ],
  },
  {
    id: 'fintrack',
    number: '06',
    title: 'FINTRACK',
    subtitle: 'Personal Finance Management System',
    category: 'Full-Stack Web Application',
    status: 'Public repository available; PHP and MySQL implementation',
    problemStatement:
      'Personal finance records benefit from a simple way to manage expenses, budgets, and spending categories.',
    summary:
      'A browser-based expense and budget management application with transaction management, category organization, and a financial overview.',
    architectureNote:
      'The public repository documents an HTML/CSS/JavaScript frontend, PHP application logic, MySQL database, and Apache-based local setup.',
    architectureSteps: [
      'Browser interface',
      'PHP application',
      'MySQL records',
      'Expense & budget views',
    ],
    engineeringNotes: [
      'The repository README identifies PHP and MySQL as the implemented stack.',
      'AI spending insights are listed as a future enhancement, not an existing feature.',
    ],
    repositoryLinks: [{ label: 'FinTrack repository', url: 'https://github.com/Samar2442/fin-track' }],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Apache'],
    features: [
      'User registration and authentication',
      'Add, edit, and delete expense records',
      'Date-based, category-based, and searchable transaction management',
      'Budget management and financial overview dashboard',
    ],
  },
  {
    id: 'retailnova-ai',
    number: '07',
    title: 'RETAILNOVA AI',
    subtitle: 'Retail Intelligence Platform Prototype',
    category: 'AI & Retail Systems',
    status: 'Prototype; several integrations require configuration',
    problemStatement:
      'Retail operations could benefit from connected inventory, analytics, and AI-assisted workflows.',
    summary:
      'A retail platform prototype organized into frontend, backend, and AI-service areas. Its README documents intended integrations and the setup still required for them.',
    architectureNote:
      'The repository describes a Next.js frontend, backend services, Python AI services, PostgreSQL/Prisma, Redis, and Socket.IO. The README notes that API keys, databases, and service connections must be configured before those integrations work.',
    architectureSteps: [
      'Next.js frontend',
      'Backend services',
      'Python AI-service area',
      'PostgreSQL / Prisma',
      'Redis & Socket.IO (setup-dependent)',
    ],
    engineeringNotes: [
      'The README lists AI, real-time, database, and cache setup steps; these are presented as integration areas, not verified live capabilities.',
      'No production deployment or real-time performance claim is made here.',
    ],
    repositoryLinks: [{ label: 'RetailNova AI repository', url: 'https://github.com/Samar2442/Retailnova-ai' }],
    featureLabel: 'Documented integration areas',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'Socket.IO', 'Python AI services'],
    features: [
      'Authentication and API integration',
      'AI-service integration points',
      'Real-time event workflow setup',
      'PostgreSQL and Redis service configuration',
    ],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: 'Security First',
    description:
      'Build systems with security, privacy, and reliability in mind.',
  },
  {
    index: '02',
    title: 'Continuous Learning',
    description:
      'Explore emerging technologies and keep improving engineering knowledge.',
  },
  {
    index: '03',
    title: 'Problem Solving',
    description:
      'Transform complex problems into practical software solutions.',
  },
  {
    index: '04',
    title: 'Building for Scale',
    description:
      'Focus on maintainable architecture, performance, and usability.',
  },
];

export const EDUCATION = {
  institution: 'University Institute of Technology, Burdwan University',
  degree: 'Bachelor of Engineering in Information Technology',
  expectedGraduation: '2028',
  currentSemester: '5th semester',
  sgpa: '9.19 / 10.0',
  sgpaNote: 'Latest reported fifth-semester SGPA',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'CACSPE',
    issuer: 'SaturnX Academy',
    domain: 'Cybersecurity & Ethical Hacking',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    domain: 'API Design & Testing',
  },
  {
    title: 'Tata Cybersecurity Analytics Job Simulation',
    issuer: 'Tata / Forage',
    domain: 'Security Analytics & IAM',
  },
  {
    title: 'Gemini for Data Scientists and Analysts',
    issuer: 'Google Cloud / DeepLearning',
    domain: 'Applied AI & Analytics',
  },
];

export const HACKATHON_HIGHLIGHTS = {
  headlineCount: 'National-level',
  headlineLabel: 'Hackathon Participation',
  summary:
    'Hackathon project work is represented only where an event is named in the available project record. No awards or competition results are claimed.',
  events: [
    {
      name: 'Techlavya Ignite Hack Vengers',
      project: 'RetailNova AI',
      outcome: 'Project participation; no award/result listed',
    },
  ],
};
