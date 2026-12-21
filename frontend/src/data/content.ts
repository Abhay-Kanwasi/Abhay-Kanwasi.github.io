export const profile = {
  name: 'Abhay Kanwasi',
  role: 'Sr. Software Engineer',
  location: 'India',
  github: 'https://github.com/Abhay-Kanwasi',
  linkedin: 'https://www.linkedin.com/in/abhay-kanwasi/',
  medium: 'https://medium.com/@abhaykanwasi',
  company: {
    name: 'WagerGeeks',
    url: 'https://www.wagergeeks.com/',
  },
}

export const techStack = [
  {
    category: 'languages',
    items: ['Python', 'JavaScript'],
  },
  {
    category: 'frameworks',
    items: ['Django', 'DRF', 'FastAPI', 'Flask', 'Pydantic', 'React.js', 'Next.js', 'ORM'],
  },
  {
    category: 'databases_&_messaging',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ'],
  },
  {
    category: 'async_&_task_queues',
    items: ['Celery', 'Celery-Beat'],
  },
  {
    category: 'devops_&_cloud',
    items: ['AWS S3', 'AWS Lambda', 'AWS AgentCore', 'Google Cloud', 'Docker', 'Linux', 'Ubuntu', 'Git', 'Microservices'],
  },
  {
    category: 'ai_&_ml',
    items: ['Prompt Engineering', 'RAG', 'LangChain', 'LangGraph'],
  },
  {
    category: 'tools',
    items: ['Postman', 'Cursor', 'VS Code', 'PyCharm'],
  },
]

export interface Project {
  className: string
  company: string
  role: string
  bullets: string[]
  stack: string[]
  liveLink: string
  sourceCode: string
  impact?: Record<string, string | number>
}

export interface ProjectGroup {
  group: string
  projects: Project[]
}

const FINLENS_SE: Project = {
        className: 'Finlens',
        company: 'Hobbiate',
  role: 'Software Engineer',
        bullets: [
          'Designed a configurable storage backend supporting both local and Google Cloud Storage, enforcing AES-256 encryption with customer-supplied keys for all uploaded files.',
          'Separated and migrated compute-heavy tasks from the core app to Google Cloud, deploying via Cloud Run or Artifact Registry with Docker, based on OS dependencies.',
          'Took the platform to production single-handedly: automated release packaging from the production branch, set up a GCP VM dev environment, and built audit logging with role-restricted access and downloadable logs.',
        ],
        stack: ['Python', 'Django', 'Google Cloud Storage', 'Cloud Run', 'Docker', 'Cloud Functions', 'Google Vision API'],
        liveLink: 'https://finlens.hobbiate.com/',
        sourceCode: '',
      }

const FINLENS_SR: Project = {
        className: 'Finlens',
        company: 'Hobbiate',
  role: 'Sr. Software Engineer',
        bullets: [
          'Streamlined PDF processing with the Google Cloud Vision async API, replacing per-page image conversion and intermediate files with direct JSON extraction for both local and GCS environments.',
          'Extracted the resource-heavy parser into a standalone FastAPI service deployable as a Google Cloud Function, secured with service-account ID tokens, with a configurable local/GCS storage backend.',
          'Made file processing concurrent with a thread pool, retries with exponential backoff, and thread-safe result aggregation, cutting processing time for multi-PDF batches.',
        ],
        stack: ['Python', 'Django', 'FastAPI', 'Cloud Functions', 'Google Vision API', 'Google Cloud Storage', 'Celery'],
        impact: { parser_memory: '12GB', intermediate_files_per_page: '3 → 0' },
        liveLink: 'https://finlens.hobbiate.com/',
        sourceCode: '',
      }

export const projectGroups: ProjectGroup[] = [
  {
    group: 'Hobbiate',
    projects: [
      {
        className: 'VzureInnovationAccelerator',
        company: 'Hobbiate',
        role: 'Software Engineer Intern',
        bullets: [
          'Built basic CRUD REST APIs using Django and Django REST Framework, backed by PostgreSQL and the Django ORM.',
          'Wrote unit and API test cases covering model relationships and view logic to validate endpoints and ensure data integrity.',
        ],
        stack: ['Python', 'Django', 'DRF', 'PostgreSQL'],
        liveLink: 'https://vzure.com/',
        sourceCode: '',
      },
      {
        className: 'VzureInnovationAccelerator',
        company: 'Hobbiate',
        role: 'Software Engineer',
        bullets: [
          'Built a secure upgrade system with signature validation, decryption, and automated application upgrade.',
          'Integrated LDAP and Active Directory authentication with configurable settings, real-time connection testing, and comprehensive frontend and backend test cases.',
          'Built an in-app version upgrade and SSL management system for a hospital software platform — enabling admins to upload version packages (tar.gz), view upgrade details with guided instructions, resume interrupted upgrades via status tracking (file_saved/upgrade_proceed/completed/failed), and securely upload and configure SSL certificates through a dedicated settings module.',
        ],
        stack: ['Python', 'Django', 'DRF', 'React', 'LDAP', 'Active Directory'],
        impact: { logs_per_page: '1000 → 100', upgrade_states: 4, client_key_pairs: 4 },
        liveLink: 'https://vzure.com/',
        sourceCode: '',
      },
      {
        className: 'Harmony',
        company: 'Hobbiate',
        role: 'Software Engineer',
        bullets: [
          'Partnered with product and design teams to define requirements and deliver a full-stack financial data visualization dashboard end to end — Django REST backend, CSV ingestion pipelines, and a React frontend with interactive drill-down visualizations.',
          'Drove best practices: wrote pytest unit and integration tests, maintained Swagger/OpenAPI documentation, and ensured all code met team quality standards before shipping.',
          'Implemented JWT authentication and role-based access control, delivering features on schedule through sprint planning and proactive stakeholder communication.',
        ],
        stack: ['Python', 'Django', 'DRF', 'React', 'JWT', 'pytest', 'Swagger/OpenAPI', 'CSV'],
        liveLink: '',
        sourceCode: '',
      },
      {
        className: 'NeoScaler',
        company: 'Hobbiate',
        role: 'Software Engineer',
        bullets: [
          'Implemented Active Directory / OpenLDAP login with an organization-prefix access check, JWT logout, and group-based component access in the React frontend.',
          'Built widget create/edit flows with multi-organization selection, a user profile with subscriptions, and a downloadable activity logging page.',
          'Built a chat UI with persisted conversations and history, a cluster creation form and dashboard backed by MongoDB, and a resource management view.',
        ],
        stack: ['Python', 'Django', 'React', 'MongoDB', 'LDAP', 'Active Directory', 'JWT'],
        liveLink: '',
        sourceCode: '',
      },
      FINLENS_SE,
      {
        className: 'PatientReferralSystem',
        company: 'Hobbiate',
        role: 'Sr. Software Engineer',
        bullets: [
          'Architected and developed a hospital patient referral system that streamlined critical patient transfers between hospitals through real-time doctor availability tracking and a responsive call center workflow.',
          'Designed role-based access control and end-to-end database architecture covering location, hospital, case, and call center modules, along with bulk CSV upload/download pipelines for hospitals, staff, and master data.',
          'Led the project end to end: attended client meetings, gathered requirements, managed Jira tasks, and mentored two junior developers through code reviews and code-quality standards.',
          'Delivered mobile UI improvements (profile, hospital profile, password change flows), an admin dashboard with interactive charts and universal search, and secured APIs ahead of client demos.',
        ],
        stack: ['Python', 'Django', 'DRF', 'React', 'TypeScript', 'PostgreSQL'],
        impact: { data_models: 17, access_roles: 3, csv_pipelines: 4, mentored: 2 },
        liveLink: '',
        sourceCode: '',
      },
      {
        className: 'DCM',
        company: 'Hobbiate',
        role: 'Sr. Software Engineer',
        bullets: [
          'Built user management (add, edit, change password) and group management with permission assignment across the Django backend and React frontend.',
          'Set up the Dockerized project environment and added DAG schedule and tag screens on the frontend.',
        ],
        stack: ['Python', 'Django', 'React', 'Docker'],
        liveLink: '',
        sourceCode: '',
      },
      FINLENS_SR,
    ],
  },
  {
    group: 'Personal Projects',
    projects: [
      {
        className: 'AIQuarium',
        company: 'Personal Projects',
        role: '',
        bullets: [
          'Architected and deployed a full-stack AI platform hosting multiple NLP tools — Text Summarizer, parameterized Blog Generator (custom topics, tones, and AI providers), and a Groq-powered chat interface with adjustable model, token limit, and temperature settings.',
          'Seamlessly integrated Hugging Face transformer models alongside the Groq API, dynamically selecting the most effective model per task to maximize accuracy, efficiency, and user-driven customization.',
        ],
        stack: ['Python', 'Django', 'Groq API', 'Hugging Face', 'React', 'NLP', 'Machine Learning'],
        liveLink: 'https://ai-quarium-ten.vercel.app/',
        sourceCode: '',
      },
      {
        className: 'S3Drive',
        company: 'Personal Projects',
        role: '',
        bullets: [
          'Architected and deployed a multi-tenant S3 file management platform that enables organizations to browse, upload, download, preview, restore, and govern files across org-scoped AWS S3 buckets through a secure web interface.',
          'Built a secure backend layer between the UI and AWS S3/PostgreSQL, enforcing group-based folder permissions, role-based access control, soft-delete recycle bin workflows, and S3-backed audit logging for enterprise-grade file governance.',
          'Implemented approval-driven admin workflows for sensitive operations such as group deletion and org offboarding, along with in-browser preview support for CSV, XLSX, Parquet, and JSON files using paginated server-side parsing and caching.',
        ],
        stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'AWS S3', 'boto3', 'JWT', 'Next.js', 'React.js', 'Tailwind CSS', 'React Query', 'Docker', 'AWS ECS', 'AWS ECR', 'GitHub Actions', 'pandas', 'pyarrow'],
        liveLink: '',
        sourceCode: '',
      },
    ],
  },
  {
    group: 'WagerGeeks',
    projects: [
      {
        className: 'BettingRiskEngine',
        company: 'WagerGeeks',
        role: 'Sr. Software Engineer',
        bullets: [
          'Architected a real-time fraud detection platform for sportsbook data that screens each new bet and cashout within seconds against a config-driven rules engine, catching copy betting, collusion rings, shared-IP profit and opposite-outcome betting without redeploys.',
          'Built a case management workflow that consolidates thousands of raw flags into one ranked case per player, with LLM-generated explanations and evidence, analyst confirm/dismiss reviews, and quality sampling to measure rule accuracy.',
          'Engineered the system to run safely alongside live data through read-only source access, a single-writer lock, and a resumable nightly rebuild that never blocks live scoring.',
        ],
        stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM', 'Docker', 'pytest'],
        impact: { bets_replayed: '589K', raw_flags: '1.2M', nightly_rebuild: '~42 min' },
        liveLink: '',
        sourceCode: '',
      },
      {
        className: 'ForecastingAgent',
        company: 'WagerGeeks',
        role: 'Sr. Software Engineer',
        bullets: [
          'Architected and deployed a conversational forecasting platform that enables users to submit natural-language demand planning queries and receive interactive Plotly visualizations, structured insights, and downloadable Excel outputs.',
          'Built a Claude-powered tool-calling pipeline that transforms user prompts into forecasting inputs, orchestrates S3-backed data preparation and external model execution, and supports scalable async processing through job workers, polling, cancellation, and AWS AgentCore integration.',
          'Implemented editable, branch-based conversation workflows with chat_id, conversation_id, version switching, and revision handling to support iterative forecasting and what-if analysis.',
        ],
        stack: ['Python', 'FastAPI', 'MongoDB', 'Next.js', 'React.js', 'Redux Toolkit', 'AWS S3', 'AWS AgentCore', 'Anthropic Claude', 'Amazon Bedrock', 'Plotly', 'Docker', 'Langfuse'],
        liveLink: '',
        sourceCode: '',
      },
      {
        className: 'RAAgent',
        company: 'WagerGeeks',
        role: 'Sr. Software Engineer',
        bullets: [
          'Architected and deployed a LangGraph-based research analytics agent that allows users to query marketing and ROI datasets through natural language and receive streamed insights, interactive charts, Excel analyses, and markdown reports.',
          'Engineered a dual-path data workflow supporting both user-uploaded CSV/Excel files and governed RROI brand datasets, combining JWT-based access control, S3/Parquet artifact handling, and multi-step LLM orchestration with real-time SSE progress streaming.',
          'Developed a structured analytics workflow for code generation, execution, plot generation, insight synthesis, and report creation, enabling end-to-end research automation from raw data to business-ready outputs.',
        ],
        stack: ['Python', 'FastAPI', 'LangGraph', 'MongoDB', 'PostgreSQL', 'Next.js', 'React.js', 'Redux Toolkit', 'AWS S3', 'AWS ECS', 'Claude', 'Gemini', 'Plotly', 'SSE', 'Docker', 'Langfuse'],
        liveLink: '',
        sourceCode: '',
      },
    ],
  },
]

export const personalProjectGroups = projectGroups.filter(
  (group) => group.group === 'Personal Projects',
)

export const projects = personalProjectGroups.flatMap((group) => group.projects)

export interface Experience {
  role: string
  company: string
  companyUrl: string
  period: string
  location: string
  timestamp: string
  level: string
  description: string
  skills: string[]
  highlights?: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Sr. Software Engineer',
    company: 'WagerGeeks',
    companyUrl: 'https://www.wagergeeks.com/',
    period: 'Jan 2026 — Present',
    location: 'Indore, Madhya Pradesh · Remote',
    timestamp: '2026.01',
    level: 'INFO',
    description:
      'Building high-performing iGaming software solutions at WagerGeeks, developing scalable backend systems for sportsbook platforms, casino game engines, and real-time betting infrastructure.',
    skills: ['Python', 'Django', 'React', 'PostgreSQL', 'Docker', 'Microservices'],
  },
  {
    role: 'Sr. Software Engineer',
    company: 'Hobbiate',
    companyUrl: 'https://www.hobbiate.com/',
    period: 'Dec 2024 — Jan 2026',
    location: 'Dehradun, Uttarakhand · On-site',
    timestamp: '2024.12',
    level: 'INFO',
    description:
      'Designed, built, and optimized end-to-end systems using Python, Django, React, PostgreSQL, Docker, and Google Cloud Platform. Led development across multiple products (Finlens, Patient Referral System, DCM) ensuring performance, reliability, and clean architecture. Designed and deployed OCR and data parsing pipelines using Google Vision API, Cloud Functions, and async processing, and extracted the parser into a standalone, authenticated service. Implemented secure integrations (LDAP/Active Directory, encryption, file signing) and automation for enterprise clients. Set up and maintained CI/CD, containerized deployments, server automation scripts, and production environments using Docker and GCP. Investigated a cloud database security breach and traced it to exposed ports. Led the Referral System project, mentored junior developers, managed Jira tasks, conducted code reviews, and collaborated directly with U.S.-based clients.',
    skills: ['Python', 'Django', 'React', 'PostgreSQL', 'Docker', 'GCP', 'Cloud Functions', 'LDAP', 'CI/CD'],
    highlights: ['2 developers mentored', '17-model referral platform', '12GB parser service'],
  },
  {
    role: 'Software Engineer',
    company: 'Hobbiate',
    companyUrl: 'https://www.hobbiate.com/',
    period: 'Dec 2023 — Dec 2024',
    location: 'Dehradun, Uttarakhand · On-site',
    timestamp: '2023.12',
    level: 'INFO',
    description:
      'Built the Vzure upgrade pipeline with signed and encrypted packages, resumable upgrade tracking, and SSL certificate management. Implemented LDAP and Active Directory authentication with connection testing and a combined local/LDAP backend. Built paginated, filterable logging with Celery-based archival and dynamic Celery scheduling from the frontend. Delivered NeoScaler features including AD integration, widgets, chat UI, cluster forms, and group-based views. Created a reusable authentication base template with JWT, OTP registration, and protected routing. Moved onto Finlens, building configurable Google Cloud Storage with customer-supplied encryption keys, bank statement anonymization, and production releases.',
    skills: ['Python', 'Git', 'Next.js', 'React', 'Django', 'Celery', 'MongoDB', 'PostgreSQL', 'LDAP', 'GCP'],
    highlights: ['4 products shipped', 'Logs: 1000 → 100 per page', '4-state upgrade tracker'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Hobbiate',
    companyUrl: 'https://www.hobbiate.com/',
    period: 'Nov 2023 — Dec 2023',
    location: 'Dehradun, Uttarakhand · On-site',
    timestamp: '2023.11',
    level: 'INFO',
    description:
      'Set up an Ubuntu development environment and learned Git workflows, including resolving merge conflicts. Gained proficiency in Django ORM relationships (one-to-one, many-to-one, many-to-many) and wrote unit tests for models and functions to ensure data integrity. Learned Celery and implemented client-side encryption with CryptoJS and backend decryption. Secured the Vzure backend with a permission-checking decorator and updated tests to match. Improved the user experience by resolving front-end issues, such as adding a loading state to stop duplicate email sends.',
    skills: ['React', 'PostgreSQL', 'Django', 'Celery', 'Git', 'Ubuntu', 'BitBucket', 'ORM'],
  },
]

export const articles = [
  {
    id: 'exception-handling-python',
    date: 'Jul 18, 2024',
    title: 'Exception Handling in Python',
    description:
      'How exceptions are handled in Python using try, catch and finally with code examples.',
  },
  {
    id: 'google-auth-jwt-django-react',
    date: 'Aug 28, 2025',
    title: 'Building Google Authentication with JWT in Django and React',
    description:
      'Implement Google OAuth alongside traditional login using JWT tokens — non-breaking, secure, and scalable.',
  },
  {
    id: 'deploying-django-rocky-linux',
    date: 'Nov 30, 2025',
    title: 'The Complete Guide to Deploying Django on Rocky Linux 10: From Zero to Production',
    description:
      'A battle-tested, end-to-end guide covering server setup, PostgreSQL, Nginx, Gunicorn, SSL, SELinux, and security hardening.',
  },
  {
    id: 'configurable-storage-django',
    date: 'Apr 26, 2025',
    title: 'Configurable Storage in Django: Seamlessly Switch Between Local and Cloud',
    description:
      'Set up a flexible storage system in Django that switches between local filesystem and Google Cloud Storage with a single setting.',
  },
]

export const navLinks = [
  { label: 'whoami', href: '#whoami' },
  { label: 'tech_stack', href: '#tech-stack' },
  { label: 'projects', href: '#projects' },
  { label: 'experience', href: '#experience' },
  { label: 'articles', href: '#articles' },
  { label: 'contact', href: '#contact' },
]

const companyClassNames = new Set(
  projectGroups
    .filter((g) => g.group !== 'Personal Projects')
    .flatMap((g) => g.projects.map((p) => p.className)),
)

export const impactStats = [
  { value: 3, suffix: '+', label: 'years_experience' },
  { value: companyClassNames.size, suffix: '', label: 'systems_shipped' },
  { value: 2, suffix: '', label: 'devs_mentored' },
]
