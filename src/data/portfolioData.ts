export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  accent: 'lime' | 'teal' | 'neutral';
  skills: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  architectureNote: string;
  stack: string[];
  features: string[];
  telemetry: {
    label: string;
    value: string;
  }[];
  codeSnippet: {
    filename: string;
    language: string;
    lines: string[];
  };
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  status: 'Ongoing & Completed Tracks' | 'Completed';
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
    "I'm an Information Technology engineering student passionate about building modern software systems, intelligent applications and secure digital experiences.",
    'My interests span full-stack development, cybersecurity, artificial intelligence, digital forensics and system architecture.',
    'I enjoy transforming complex technical challenges into practical, scalable and meaningful solutions.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    code: '01 // CORE LANGUAGES',
    description: 'Systems, backend, web, and memory-safe application engineering.',
    accent: 'lime',
    skills: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'Rust'],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    code: '02 // INTERFACE SYSTEMS',
    description: 'Interactive web applications, motion choreography, and code editors.',
    accent: 'teal',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML', 'CSS', 'Monaco Editor'],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    code: '03 // API & RUNTIME',
    description: 'High-throughput REST services, async workers, and secure auth flows.',
    accent: 'neutral',
    skills: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    id: 'database',
    title: 'DATABASE',
    code: '04 // DATA & VECTOR',
    description: 'Relational schemas, vector similarity search, ORM modeling, and caching.',
    accent: 'lime',
    skills: ['MySQL', 'PostgreSQL', 'SQLite', 'pgvector', 'Prisma ORM', 'Redis'],
  },
  {
    id: 'cybersecurity',
    title: 'CYBERSECURITY',
    code: '05 // OFFENSIVE & RECON',
    description: 'Vulnerability assessment, automated reconnaissance, and web app auditing.',
    accent: 'teal',
    skills: [
      'Ethical Hacking',
      'Network Security',
      'Nmap',
      'Burp Suite',
      'OWASP ZAP',
      'SQLMap',
      'Nuclei',
      'Nikto',
      'Subfinder',
      'Whois',
    ],
  },
  {
    id: 'ai',
    title: 'AI & INTEGRATION',
    code: '06 // INTELLIGENT PIPELINES',
    description: 'NER extraction, RAG architectures, local LLMs, and multimodal APIs.',
    accent: 'lime',
    skills: ['GLiNER', 'RAG', 'Ollama', 'Qwen', 'Nomic Embeddings', 'Groq', 'OpenAI API', 'Gemini API'],
  },
  {
    id: 'systems',
    title: 'SYSTEMS & TOOLS',
    code: '07 // INFRASTRUCTURE',
    description: 'Linux environments, containerization, virtualization, and version control.',
    accent: 'neutral',
    skills: [
      'Linux',
      'Kali Linux',
      'Red Hat Enterprise Linux',
      'Windows',
      'Git',
      'GitHub',
      'Docker',
      'VMware',
      'Bash',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'saturnx',
    company: 'SATURNX TECHNOLOGY',
    role: 'Cybersecurity Intern',
    status: 'Ongoing & Completed Tracks',
    summary:
      'Participating in a structured Cybersecurity and Ethical Hacking internship programme focused on practical vulnerability assessment, automated security reporting, and technical documentation.',
    completedWork: [
      'Completed foundational Cybersecurity and Ethical Hacking programme modules covering reconnaissance, web application testing, and network analysis.',
      'Executed structured vulnerability assessments and documented technical findings with remediation guidance.',
    ],
    ongoingAssignments: [
      'Developing and refining automated vulnerability assessment and security reporting workflows.',
      'Ongoing hands-on security assessments and technical documentation deliverables.',
    ],
    tags: ['Ethical Hacking', 'Vulnerability Assessment', 'Automated Reporting', 'Technical Documentation'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'investra',
    number: '01',
    title: 'INVESTRA',
    subtitle: 'AI-Powered Criminal Network Analysis',
    category: 'AI & Investigative Intelligence',
    summary:
      'An AI-assisted investigative platform designed to extract entities and analyze relationships across multiple cases, providing structured investigative insights and evidence-linked analysis.',
    architectureNote:
      'Combines GLiNER zero-shot entity extraction with pgvector semantic indexing and local Ollama/Qwen RAG pipelines inside containerized FastAPI services.',
    stack: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'GLiNER', 'RAG', 'Ollama', 'Qwen', 'Docker'],
    features: [
      'Cross-case entity extraction & relationship graph mapping',
      'Vector-indexed evidence retrieval via PostgreSQL + pgvector',
      'Local LLM reasoning pipeline powered by Ollama & Qwen',
      'Evidence-linked investigative summaries with traceable citations',
    ],
    telemetry: [
      { label: 'PIPELINE', value: 'GLiNER + RAG' },
      { label: 'STORAGE', value: 'pgvector' },
      { label: 'RUNTIME', value: 'FastAPI / Docker' },
    ],
    codeSnippet: {
      filename: 'investra_pipeline.py',
      language: 'python',
      lines: [
        'entities = gliner_model.predict_entities(case_doc.text, LABELS)',
        'embeddings = nomic_embed(case_doc.chunks)',
        'matches = await pgvector_store.similarity_search(embeddings, k=8)',
        'insight = await qwen_rag.synthesize(entities, matches, cite_evidence=True)',
      ],
    },
    githubUrl: 'https://github.com/Samar2442',
  },
  {
    id: 'jockey-traceforge',
    number: '02',
    title: 'JOCKEY (TRACEFORGE)',
    subtitle: 'Digital Forensics Development Platform',
    category: 'Digital Forensics & Systems',
    summary:
      'A forensic programming platform featuring a Rust compiler/runtime and CLI alongside a modern browser-based development environment.',
    architectureNote:
      'Pairs a deterministic Rust execution engine and CLI toolchain with a responsive React + TypeScript + Monaco Editor IDE.',
    stack: ['Rust', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Monaco Editor'],
    features: [
      'Custom Rust-based forensic runtime and CLI execution engine',
      'Browser-based IDE powered by Monaco Editor with syntax diagnostics',
      'Deterministic artifact parsing and reproducible forensic workflows',
      'High-contrast low-latency workspace built with React & Tailwind CSS',
    ],
    telemetry: [
      { label: 'ENGINE', value: 'Rust CLI & Runtime' },
      { label: 'EDITOR', value: 'Monaco IDE' },
      { label: 'FRONTEND', value: 'React + Vite' },
    ],
    codeSnippet: {
      filename: 'traceforge_runtime.rs',
      language: 'rust',
      lines: [
        'pub fn execute_forensic_script(ast: &TraceAst, artifact: &DiskImage) -> Result<Report> {',
        '    let mut vm = ForensicVm::new(artifact.read_only_handle());',
        '    vm.verify_chain_of_custody()?;',
        '    vm.eval_with_audit_log(ast)',
        '}',
      ],
    },
    githubUrl: 'https://github.com/Samar2442',
  },
  {
    id: 'reconx-ai',
    number: '03',
    title: 'RECONX AI',
    subtitle: 'Autonomous Security Intelligence Platform',
    category: 'Cybersecurity & Automation',
    summary:
      'A security intelligence platform integrating reconnaissance, vulnerability analysis, security reporting and AI-assisted report generation.',
    architectureNote:
      'Orchestrates Nmap, Subfinder, Whois, Nikto, and Nuclei behind a JWT-secured Flask API with MySQL persistence and automated AI report synthesis.',
    stack: ['Python', 'Flask', 'React', 'MySQL', 'Nmap', 'Subfinder', 'Whois', 'Nikto', 'Nuclei', 'JWT'],
    features: [
      'Unified reconnaissance orchestration (Nmap, Subfinder, Whois)',
      'Automated vulnerability scanning with Nuclei and Nikto',
      'AI-assisted executive & technical security report generation',
      'Role-scoped JWT authentication and MySQL scan history',
    ],
    telemetry: [
      { label: 'SCANNERS', value: 'Nmap / Nuclei / Nikto' },
      { label: 'AUTH', value: 'JWT + Flask' },
      { label: 'OUTPUT', value: 'AI Security Briefs' },
    ],
    codeSnippet: {
      filename: 'recon_orchestrator.py',
      language: 'python',
      lines: [
        'subdomains = run_subfinder(target_domain)',
        'ports = run_nmap_service_scan(subdomains)',
        'findings = run_nuclei_templates(ports, severity="medium,high,critical")',
        'report = ai_reporter.compile_assessment(target_domain, findings)',
      ],
    },
    githubUrl: 'https://github.com/Samar2442',
  },
  {
    id: 'codesense-ai',
    number: '04',
    title: 'CODESENSE AI',
    subtitle: 'AI-Powered Code Review Platform',
    category: 'Developer Tools & AI',
    summary:
      'An intelligent code review platform designed to identify bugs, security issues and code optimization opportunities.',
    architectureNote:
      'Built on Express.js, Prisma, and React with JWT-authenticated sessions and low-latency Groq/OpenAI inference for static & semantic code analysis.',
    stack: ['Express.js', 'React', 'Prisma', 'REST APIs', 'JWT', 'Groq/OpenAI'],
    features: [
      'Automated detection of logic bugs and security anti-patterns',
      'Actionable refactoring and performance optimization suggestions',
      'Persistent review history and diff tracking via Prisma ORM',
      'Fast multi-model inference via Groq and OpenAI APIs',
    ],
    telemetry: [
      { label: 'MODELS', value: 'Groq / OpenAI' },
      { label: 'API', value: 'Express + Prisma' },
      { label: 'FOCUS', value: 'Bugs & Security' },
    ],
    codeSnippet: {
      filename: 'review_controller.ts',
      language: 'typescript',
      lines: [
        'const analysis = await llmClient.analyzeDiff({',
        '  diff: payload.patch,',
        '  checks: ["security", "complexity", "edge-cases"],',
        '});',
        'await prisma.review.create({ data: { userId, summary: analysis.summary } });',
      ],
    },
    githubUrl: 'https://github.com/Samar2442',
  },
  {
    id: 'fintrack',
    number: '05',
    title: 'FINTRACK',
    subtitle: 'Personal Finance Management System',
    category: 'Full Stack Application',
    summary:
      'A personal finance application featuring expense tracking, budget management, transaction filtering and secure authentication.',
    architectureNote:
      'Structured relational MySQL schema paired with RESTful backend APIs, authenticated user sessions, and responsive budget analytics.',
    stack: ['MySQL', 'Backend APIs', 'Authentication', 'Full Stack Development'],
    features: [
      'Categorized expense & income tracking with transaction filtering',
      'Monthly budget thresholds and spending breakdown views',
      'Secure user authentication and isolated financial records',
      'Normalized MySQL schema for reliable ledger queries',
    ],
    telemetry: [
      { label: 'DATABASE', value: 'MySQL' },
      { label: 'SECURITY', value: 'Auth & Isolation' },
      { label: 'SCOPE', value: 'Full Stack' },
    ],
    codeSnippet: {
      filename: 'ledger_queries.sql',
      language: 'sql',
      lines: [
        'SELECT category, SUM(amount) AS total_spent',
        'FROM transactions',
        'WHERE user_id = ? AND occurred_at BETWEEN ? AND ?',
        'GROUP BY category ORDER BY total_spent DESC;',
      ],
    },
    githubUrl: 'https://github.com/Samar2442',
  },
  {
    id: 'retailnova-ai',
    number: '06',
    title: 'RETAILNOVA AI',
    subtitle: 'Enterprise AI Retail Platform',
    category: 'Enterprise & Real-Time Systems',
    summary:
      'An enterprise-oriented AI retail platform integrating inventory management, real-time updates, analytics and intelligent retail workflows.',
    architectureNote:
      'Event-driven backend combining PostgreSQL + Prisma for transactional integrity, Redis for low-latency state, and Socket.IO for live inventory synchronization.',
    stack: ['PostgreSQL', 'Prisma', 'Socket.IO', 'Redis', 'AI Integration'],
    features: [
      'Real-time inventory synchronization across clients via Socket.IO',
      'Redis-backed caching and event pub/sub for high-concurrency updates',
      'AI-assisted demand insights and retail workflow automation',
      'Strongly typed PostgreSQL data layer managed with Prisma ORM',
    ],
    telemetry: [
      { label: 'REALTIME', value: 'Socket.IO + Redis' },
      { label: 'DATA', value: 'PostgreSQL / Prisma' },
      { label: 'TIER', value: 'Enterprise AI' },
    ],
    codeSnippet: {
      filename: 'inventory_events.ts',
      language: 'typescript',
      lines: [
        'await prisma.inventory.update({ where: { sku }, data: { stock: { decrement: qty } } });',
        'await redis.del(`sku:${sku}:snapshot`);',
        'io.to(storeRoom).emit("inventory:updated", { sku, delta: -qty });',
      ],
    },
    githubUrl: 'https://github.com/Samar2442',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: 'Security by Architecture',
    description:
      'Threat modeling, least-privilege authentication, and input validation belong at the foundation of every system—not as an afterthought.',
  },
  {
    index: '02',
    title: 'Grounded Intelligence',
    description:
      'AI systems should be verifiable and deterministic where it counts: retrieval-augmented pipelines, structured extraction, and traceable outputs.',
  },
  {
    index: '03',
    title: 'Systems-Level Craft',
    description:
      'From Rust CLI runtimes and indexed SQL schemas to 60fps interfaces, every layer is engineered for clarity, performance, and maintainability.',
  },
];

export const EDUCATION = {
  institution: 'University Institute of Technology, Burdwan University',
  degree: 'Bachelor of Engineering in Information Technology',
  expectedGraduation: '2028',
  sgpa: '9.09 / 10.0',
  sgpaNote: 'Current verified SGPA from academic record',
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
  headlineCount: '5+',
  headlineLabel: 'National-Level Hackathons',
  summary:
    'Active competitor across 5+ national-level hackathons, translating complex problem statements into working full-stack and AI-powered prototypes under tight time constraints.',
  capabilities: [
    {
      title: 'Problem Analysis',
      detail: 'Deconstructing ambiguous real-world problem statements into scoped, high-impact technical architectures.',
    },
    {
      title: 'Rapid Prototyping',
      detail: 'Shipping functional end-to-end MVPs with clean APIs, databases, and responsive interfaces within 24–48 hours.',
    },
    {
      title: 'AI & Security Integration',
      detail: 'Embedding RAG pipelines, LLM reasoning, and secure auth flows into live hackathon builds.',
    },
    {
      title: 'Team Collaboration & Pitching',
      detail: 'Coordinating across backend, frontend, and presentation tracks to deliver clear technical demos.',
    },
  ],
};
