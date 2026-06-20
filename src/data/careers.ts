export interface Career {
  career: string;
  skills: string[];
  description: string;
  salary_range: string;
  roadmap: string[];
  recommendedProjects: string[];
  growth: string;
}

export const AVAILABLE_SKILLS = [
  "Python",
  "Java",
  "C++",
  "SQL",
  "Machine Learning",
  "Deep Learning",
  "Artificial Intelligence",
  "Data Analysis",
  "Data Visualization",
  "Statistics",
  "Cloud Computing",
  "AWS",
  "Azure",
  "Cybersecurity",
  "Networking",
  "Web Development",
  "Frontend Development",
  "Backend Development",
  "React",
  "Node.js",
  "UI/UX Design",
  "Mobile Development",
  "Flutter",
  "DevOps",
  "Automation",
  "Problem Solving",
  "Algorithms"
] as const;

export type SkillType = typeof AVAILABLE_SKILLS[number];

export const CAREER_DATASET: Career[] = [
  {
    career: "AI Engineer",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Artificial Intelligence",
      "Statistics"
    ],
    description: "Design, build, and deploy production-ready AI models and integrate intelligent APIs and Large Language Models (LLMs) into applications.",
    salary_range: "₹8-25 LPA",
    roadmap: [
      "Master Python and core object-oriented programming concepts",
      "Study Probability, Linear Algebra, and Statistics for AI models",
      "Learn Deep Learning architectures (Neural Networks, CNNs, RNNs, Transformers)",
      "Gain proficiency in PyTorch, TensorFlow, and Hugging Face libraries",
      "Build projects with LLM APIs, prompt engineering, and Retrieval-Augmented Generation (RAG)"
    ],
    recommendedProjects: [
      "Custom GPT Chatbot integrated with localized database via RAG",
      "AI-powered Image Classifier and Object Detection Dashboard",
      "Real-time Audio Transcription and Sentiment Analysis CLI tool"
    ],
    growth: "Rapid progression to Senior AI Engineer, AI Architect, Director of Artificial Intelligence, or Chief AI Officer (CAIO)."
  },
  {
    career: "Machine Learning Engineer",
    skills: [
      "Python",
      "Machine Learning",
      "Statistics",
      "Algorithms",
      "Problem Solving"
    ],
    description: "Create scalable predictive models, optimize machine learning algorithms, and manage high-throughput data and model training pipelines.",
    salary_range: "₹7-22 LPA",
    roadmap: [
      "Learn Python, NumPy, Pandas, and data processing techniques",
      "Master Classical Machine Learning algorithms (Linear Regression, Decision Trees, SVMs, Boosting)",
      "Understand algorithms, data structures, and computational complexity",
      "Learn ML pipelines, feature engineering, and model validation",
      "Study MLOps tools (MLflow, DVC, Docker) to deploy and monitor models in production"
    ],
    recommendedProjects: [
      "Predictive Customer Churn Analysis dashboard with scikit-learn",
      "Real-time Credit Card Fraud Detection engine built using Random Forests",
      "Automated Stock Price Forecasting system using time-series analysis"
    ],
    growth: "Advance to Senior ML Engineer, ML Infrastructure Architect, or Principal ML Scientist."
  },
  {
    career: "Data Scientist",
    skills: [
      "Python",
      "SQL",
      "Statistics",
      "Data Analysis",
      "Data Visualization"
    ],
    description: "Analyze complex datasets to discover trends, formulate hypotheses, build forecasting models, and present findings that drive corporate strategy.",
    salary_range: "₹6-20 LPA",
    roadmap: [
      "Master Pandas and NumPy for complex data wrangling",
      "Learn advanced SQL query optimization and database design",
      "Deep-dive into Statistics, Hypothesis Testing, and Experimental Design (A/B testing)",
      "Learn Data Visualization libraries (Matplotlib, Seaborn) and tools (Tableau, Power BI)",
      "Learn basic Machine Learning techniques for regression and clustering tasks"
    ],
    recommendedProjects: [
      "E-commerce Customer Segmentation using K-Means Clustering",
      "A/B Testing Analysis dashboard for high-traffic sign-up pages",
      "Interactive Weather Pattern and Climate Data Forecasting application"
    ],
    growth: "Step up to Lead Data Scientist, VP of Data Science, or Chief Data Officer (CDO)."
  },
  {
    career: "Data Analyst",
    skills: [
      "SQL",
      "Data Analysis",
      "Data Visualization",
      "Statistics",
      "Problem Solving"
    ],
    description: "Extract, clean, and analyze operational data to create reports and interactive dashboards that guide day-to-day business operations.",
    salary_range: "₹4-12 LPA",
    roadmap: [
      "Master SQL queries, joins, window functions, and subqueries",
      "Learn data visualization standards using Tableau, Power BI, or Looker",
      "Acquire Python basics for data analysis (Pandas & Jupyter Notebooks)",
      "Learn descriptive and inferential statistics basics",
      "Hone presentation and storytelling skills for non-technical stakeholders"
    ],
    recommendedProjects: [
      "Sales Performance Interactive Dashboard with monthly trends",
      "Hospital Resource and Bed Utilization optimization analysis",
      "Financial Expense Tracking and Budget Variance Report"
    ],
    growth: "Transition into Senior Data Analyst, Analytics Manager, or Director of Business Intelligence."
  },
  {
    career: "Business Analyst",
    skills: [
      "Data Analysis",
      "Data Visualization",
      "SQL",
      "Problem Solving"
    ],
    description: "Bridge business requirements and technical systems by analyzing requirements, writing specs, and evaluating systems using data analytics.",
    salary_range: "₹5-14 LPA",
    roadmap: [
      "Understand Agile/Scrum methodologies and software development lifecycle",
      "Learn SQL to extract and query business databases independently",
      "Master data visualization tools to translate numbers into business metrics",
      "Learn process mapping, business case analysis, and requirement elicitation",
      "Enhance negotiation and stakeholder management skills"
    ],
    recommendedProjects: [
      "Product Metrics and KPI Dashboard for a subscription service",
      "Supply Chain Logistical Process Optimization documentation",
      "Customer Journey Mapping case study with drop-off analytics"
    ],
    growth: "Advance to Senior Business Analyst, Product Manager, Strategy Consultant, or Business Operations Director."
  },
  {
    career: "Cloud Engineer",
    skills: [
      "Cloud Computing",
      "AWS",
      "Azure",
      "DevOps",
      "Networking"
    ],
    description: "Design, configure, and maintain secure, resilient, and auto-scaling cloud infrastructure architectures utilizing top cloud platforms.",
    salary_range: "₹6-18 LPA",
    roadmap: [
      "Understand computer networking fundamentals (TCP/IP, VPCs, DNS, Firewalls)",
      "Learn core AWS services (EC2, S3, RDS, IAM, Lambda) and Azure equivalents",
      "Master Infrastructure as Code (IaC) using Terraform or CloudFormation",
      "Learn basic shell scripting (Bash) and cloud command-line interfaces",
      "Understand cloud cost optimization and security compliance policies"
    ],
    recommendedProjects: [
      "Multi-tier High-Availability Web App hosted securely on AWS",
      "Automated Serverless Backup and Snapshot utility using AWS Lambda & CloudWatch",
      "Cloud Infrastructure deployable template configured via Terraform"
    ],
    growth: "Progress to Cloud Solutions Architect, Infrastructure Director, or Principal Cloud Consultant."
  },
  {
    career: "DevOps Engineer",
    skills: [
      "DevOps",
      "Cloud Computing",
      "Automation",
      "Networking",
      "Python"
    ],
    description: "Bridge development and operations by automating CI/CD pipelines, container orchestration, systems monitoring, and developer tooling.",
    salary_range: "₹6-20 LPA",
    roadmap: [
      "Master Linux operating system, administration, and command line tools",
      "Learn Git, GitHub/GitLab, and automate tasks with Python or Bash scripts",
      "Build robust CI/CD pipelines (GitHub Actions, GitLab CI, Jenkins)",
      "Learn containerization with Docker and container orchestration with Kubernetes",
      "Master infrastructure monitoring, logging, and alerting systems (Prometheus, Grafana, ELK)"
    ],
    recommendedProjects: [
      "Zero-Downtime deployment CI/CD pipeline for a containerized React + Node app",
      "Microservices local cluster setup on Kubernetes with Ingress rules",
      "Automated System Health Monitoring script sending real-time alerts to Slack"
    ],
    growth: "Advance to Site Reliability Engineer (SRE), DevOps Architect, or Chief Technology Officer (CTO)."
  },
  {
    career: "Full Stack Developer",
    skills: [
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "React",
      "Node.js",
      "SQL"
    ],
    description: "Develop both responsive front-end user interfaces and robust back-end server logic, databases, and APIs.",
    salary_range: "₹5-18 LPA",
    roadmap: [
      "Master HTML, CSS, and modern JavaScript (ES6+)",
      "Learn CSS frameworks (TailwindCSS) and React for front-end programming",
      "Study back-end development using Node.js, Express, and RESTful API structures",
      "Master relational databases (PostgreSQL/MySQL) and Object-Relational Mappers (Prisma/Sequelize)",
      "Learn authentication, secure coding practices, and deployment (Vercel, Render, AWS)"
    ],
    recommendedProjects: [
      "Real-time Collaborative Task Board with Drag-and-Drop and User Roles",
      "E-commerce Marketplace with Stripe payment gateway, product search, and admin dashboards",
      "Social Networking portal with instant messaging via WebSockets"
    ],
    growth: "Evolve to Technical Lead, Full Stack Solutions Architect, or Engineering Manager."
  },
  {
    career: "Frontend Developer",
    skills: [
      "Web Development",
      "Frontend Development",
      "React",
      "UI/UX Design",
      "Problem Solving"
    ],
    description: "Write highly interactive, responsive, and pixel-perfect web interfaces that provide beautiful, accessible user experiences.",
    salary_range: "₹4-14 LPA",
    roadmap: [
      "Master HTML semantic structures, CSS responsive layouts (Grid & Flexbox)",
      "Deepen JavaScript knowledge and learn TypeScript for compile-time safety",
      "Master React, state management solutions (Redux Toolkit, Zustand), and Routing",
      "Learn visual aesthetics, typography, accessibility (a11y) and CSS animations",
      "Optimize web assets, SEO structures, and bundle performance (Vite, Webpack)"
    ],
    recommendedProjects: [
      "Glassmorphic SaaS landing page template with custom dark mode and Framer Motion",
      "Interactive Kanban board with subtasks, filters, and local storage state",
      "Developer Portfolio featuring dynamic theme transitions and performance optimization"
    ],
    growth: "Ascend to Senior Frontend Engineer, Frontend Specialist Architect, or Design Systems Engineer."
  },
  {
    career: "Backend Developer",
    skills: [
      "Web Development",
      "Backend Development",
      "Node.js",
      "SQL",
      "Algorithms"
    ],
    description: "Engineer fast database layers, robust background tasks, server APIs, and authorization architectures that power applications.",
    salary_range: "₹5-16 LPA",
    roadmap: [
      "Learn Node.js, Express, and TypeScript for server environments",
      "Master SQL database concepts, indexes, normalization, and ACID properties",
      "Understand REST, GraphQL, and WebSocket protocols",
      "Study core Algorithms and Data Structures for backend performance",
      "Implement Secure User Authentication (JWT, OAuth) and API Rate Limiting"
    ],
    recommendedProjects: [
      "High-throughput REST API with comprehensive caching, rate limiting, and unit tests",
      "Secure User Authentication microservice with email verification and password reset flow",
      "Real-time Chat Server API supporting multiple rooms and message persistence"
    ],
    growth: "Advance to Systems Engineer, Backend Architect, or Principal Infrastructure Engineer."
  },
  {
    career: "Cybersecurity Analyst",
    skills: [
      "Cybersecurity",
      "Networking",
      "Problem Solving",
      "Cloud Computing"
    ],
    description: "Audit security protocols, monitor corporate networks, analyze security incidents, and build defensive layers against malicious cyber attacks.",
    salary_range: "₹5-15 LPA",
    roadmap: [
      "Master OSI model, TCP/IP, Routing, Switching, and DNS structures",
      "Learn Security Analyst tools (Wireshark for packets, Nmap for mapping, Metasploit)",
      "Learn system auditing, incident response, and forensic methodologies",
      "Study standard security compliance rules (ISO 27001, GDPR, HIPAA)",
      "Prepare for key certifications: CompTIA Security+, CEH, or SSCP"
    ],
    recommendedProjects: [
      "Security Audit and Vulnerability Scan Report for a local network",
      "Configured Intrusion Detection/Prevention system (Snort/Suricata) alert dashboard",
      "Phishing simulation and security awareness automation tool"
    ],
    growth: "Progress to Security Architect, Cybersecurity Consultant, or Chief Information Security Officer (CISO)."
  },
  {
    career: "Security Engineer",
    skills: [
      "Cybersecurity",
      "Networking",
      "Automation",
      "Problem Solving",
      "Algorithms"
    ],
    description: "Write security automation tools, design cryptographic keysystems, perform penetration tests, and secure production environments from vulnerability.",
    salary_range: "₹7-22 LPA",
    roadmap: [
      "Master secure coding principles and mitigate OWASP Top 10 vulnerabilities",
      "Learn Python/Go to automate scans, parsing, and log analysis",
      "Deep dive into cryptography concepts, public-key infrastructure, and IAM systems",
      "Learn DevSecOps pipelines, injecting SAST/DAST checks into CI/CD flows",
      "Practice offensive security, penetration testing, and digital forensics"
    ],
    recommendedProjects: [
      "Automated SAST pipeline tool scanning repository dependencies for vulnerabilities",
      "Encrypted file sharing utility utilizing asymmetrical AES/RSA encryption key-pairs",
      "Custom Network Port scanner and OS fingerprinting program written in Go or Python"
    ],
    growth: "Scale up to Principal Security Architect, DevSecOps Lead, or VP of Information Security."
  },
  {
    career: "Software Engineer",
    skills: [
      "Java",
      "C++",
      "Python",
      "Algorithms",
      "Problem Solving",
      "SQL"
    ],
    description: "Apply engineering standards to design, write, test, and maintain large-scale software systems and algorithms for core computations.",
    salary_range: "₹6-18 LPA",
    roadmap: [
      "Master Object-Oriented Languages (Java, C++, or Python)",
      "Learn Data Structures (Trees, Graphs, Hash Maps) and Algorithms (Sorting, Search, Dynamic Programming)",
      "Understand Design Patterns, SOLID Principles, and Clean Architecture",
      "Learn relational database design, indexing, and SQL queries",
      "Study Software Testing (Unit, Integration) and CI/CD tools"
    ],
    recommendedProjects: [
      "Multi-threaded Desktop Database Client supporting search, filtering, and transactions",
      "Custom compiler parser interpreting arithmetic scripts and printing machine code",
      "Scalable File Indexer indexing local files and enabling rapid keyword search"
    ],
    growth: "Progress to Senior Software Engineer, Technical Architect, or Principal Software Architect."
  },
  {
    career: "Mobile App Developer",
    skills: [
      "Mobile Development",
      "Flutter",
      "Web Development",
      "UI/UX Design",
      "Problem Solving"
    ],
    description: "Program fluid cross-platform mobile apps for Android and iOS using modern design paradigms, animations, and local data persistence.",
    salary_range: "₹5-15 LPA",
    roadmap: [
      "Understand iOS and Android operating system environments and app lifecycles",
      "Master Dart programming language and Flutter framework widgets",
      "Learn Mobile state management principles (Bloc, Riverpod, Provider)",
      "Integrate RESTful APIs, device sensors, and local databases (SQLite, Hive)",
      "Learn app store submission procedures and mobile performance optimization"
    ],
    recommendedProjects: [
      "Expense Tracker mobile application with dynamic charts and local SQLite backups",
      "Real-time Chat and geolocation app leveraging WebSockets and mapping API",
      "Weather mobile app featuring animated transition effects based on temperature readings"
    ],
    growth: "Advance to Senior Mobile Engineer, Mobile Software Architect, or Engineering Manager."
  },
  {
    career: "UI/UX Designer",
    skills: [
      "UI/UX Design",
      "Frontend Development",
      "Web Development",
      "Problem Solving"
    ],
    description: "Gather user requirements, construct interactive wireframes and mockups, establish typography frameworks, and run user research cycles.",
    salary_range: "₹4-14 LPA",
    roadmap: [
      "Study layout hierarchy, visual design fundamentals, grids, and color psychology",
      "Master Figma for creating UI mockups, interactive components, and prototyping flows",
      "Learn UX research methods, user personas, mapping, and user testing",
      "Learn Frontend basics (HTML/CSS) to collaborate seamlessly with engineers",
      "Build design libraries, reusable components, and documentation handoffs"
    ],
    recommendedProjects: [
      "Complete mobile app redesign with high-fidelity screens, user flows, and research notes",
      "SaaS checkout funnel design optimizing UI/UX to maximize user conversion",
      "Comprehensive digital brand Design System containing variables, states, and guidelines"
    ],
    growth: "Advance to Senior Product Designer, UX Lead, Creative Director, or VP of UX Design."
  }
];
