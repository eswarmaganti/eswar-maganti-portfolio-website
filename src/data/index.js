export const personalInfo = {
  name: "Eswar Krishna Maganti",
  title: "Senior DevOps Engineer",
  titles: [
    "Senior DevOps Engineer",
    "Kubernetes Platform Engineer",
    "Cloud Infrastructure Architect",
    "AI Automation Engineer",
  ],
  summary:
    "Senior DevOps Engineer with ~6 years of experience designing and managing cloud-native, microservices-based infrastructure across AWS and large-scale on-prem environments. Expertise in Kubernetes platform engineering, Infrastructure as Code (Terraform), CI/CD pipeline architecture, and AI-driven automation for scalable and resilient infrastructure.",
  email: "maganti.ek@gmail.com",
  phone: "7032278313",
  location: "Ejipura, Bangalore - 560047",
  github: "https://github.com/eswarmaganti",
  linkedin: "https://www.linkedin.com/in/eswar-krishna-maganti/",
  resume: "/resume.pdf",
};

export const stats = [
  { label: "Years of Experience", value: "6+" },
  { label: "Cloud Migrations", value: "15+" },
  { label: "Global Data Centers", value: "44" },
  { label: "Certifications", value: "4" },
];

export const skillGroups = [
  {
    category: "Cloud (AWS)",
    icon: "☁️",
    skills: ["VPC", "EC2", "IAM", "S3", "Lambda", "EKS", "ECS", "Secrets Manager", "CloudWatch", "AWS CLI"],
  },
  {
    category: "Containers & Orchestration",
    icon: "🐳",
    skills: ["Docker", "Kubernetes (On-Prem)", "EKS", "Helm", "ArgoCD", "Microservices Architecture"],
  },
  {
    category: "IaC & Configuration",
    icon: "🏗️",
    skills: ["Terraform", "Ansible", "Ansible EDA", "Chef"],
  },
  {
    category: "CI/CD & DevOps",
    icon: "⚙️",
    skills: ["Jenkins", "GitHub Actions", "Azure DevOps", "Bitbucket", "Tekton", "Artifactory", "Release Management"],
  },
  {
    category: "Observability",
    icon: "📊",
    skills: ["Splunk", "Prometheus", "Grafana", "Nagios", "Incident Response", "Root Cause Analysis"],
  },
  {
    category: "AI & Automation",
    icon: "🤖",
    skills: ["LangGraph", "LangChain", "RAG Architecture", "Vector Databases", "AI-powered incident analysis", "Self-healing Infrastructure"],
  },
  {
    category: "Languages",
    icon: "💻",
    skills: ["Python", "Golang", "Bash", "SQL", "JavaScript"],
  },
  {
    category: "Operating Systems",
    icon: "🐧",
    skills: ["Linux (RHEL)", "Ubuntu"],
  },
  {
    category: "Tools",
    icon: "🛠️",
    skills: ["Git", "ServiceNow", "Jira", "Confluence", "Azure Boards", "MySQL"],
  },
];

export const experiences = [
  {
    company: "Capgemini Technology Services India LTD",
    role: "Consultant",
    client: "Client: IBM Fabric Cloud",
    location: "Bangalore, Karnataka",
    period: "Jan 2025 – Present",
    current: true,
    highlights: [
      "Engineered and operated Rancher-managed Kubernetes clusters supporting cloud-native and microservices-based workloads across 44 global data centers.",
      "Designed Helm charts and implemented GitOps workflows using ArgoCD to manage cloud-native microservices architecture on Kubernetes, improving scalability and deployment automation.",
      "Developed and maintained DevOps platform automation assets for Kubernetes infrastructure, enabling scalable deployment and service lifecycle management.",
      "Led migration of legacy VM-based workloads to containerized microservices on Kubernetes, improving scalability and deployment efficiency.",
      "Designed and deployed AI-powered self-healing systems as containerized microservices on Kubernetes, integrating event-driven automation and intelligent incident analysis.",
      "Implemented configuration management using Chef to standardize infrastructure provisioning across distributed environments.",
      "Implemented infrastructure monitoring using Nagios with proactive alerting to improve incident detection and platform observability.",
    ],
  },
  {
    company: "Vodafone Intelligent Solutions PVT LTD",
    role: "Deputy Manager",
    client: "Vodafone UK",
    location: "Pune, Maharashtra",
    period: "Dec 2022 – Jan 2025",
    current: false,
    highlights: [
      "Led cloud transformation initiatives migrating 15+ legacy applications to AWS, implementing secure, scalable, high-availability architecture using Infrastructure as Code (Terraform).",
      "Deployed and managed containerized microservices on AWS EKS and On-Prem Kubernetes clusters, leveraging GitOps workflows and Helm charts — reducing deployment issues by 30%.",
      "Built and optimized CI/CD pipelines using Jenkins to automate infrastructure provisioning, application deployments, and release orchestration across environments.",
      "Implemented centralized logging and observability using Splunk and Nagios, enabling proactive monitoring, incident response, and RCA.",
      "Designed compliance-driven Ansible patching automation with Python-based post-validation checks — 40% reduction in maintenance window downtime.",
    ],
  },
  {
    company: "Tata Consultancy Services LTD",
    role: "Systems Engineer",
    client: null,
    location: "Hyderabad, Telangana",
    period: "Sept 2020 – Dec 2022",
    current: false,
    highlights: [
      "Contributed to automating multi-environment application deployments for Python and SAG WebMethods systems, ensuring standardized release workflows.",
      "Built and maintained Azure DevOps release pipelines to deploy application artifacts and database changes.",
      "Developed Ansible playbooks to configure Linux (RHEL) servers and automate application deployments.",
      "Created Python and Bash scripts to perform post-deployment sanity checks, log validations, and resolve repetitive manual issues.",
      "Contributed to automating application migration activities using Python and Bash, minimizing downtime and improving deployment accuracy.",
    ],
  },
];

export const projects = [
  {
    title: "AI-Driven SQL Query Agent",
    description:
      "Built an intelligent SQL agent using LangGraph and LangChain to translate natural language questions into optimized SQL queries. Designed workflows to fetch schema info, generate correct queries, execute, and validate database responses.",
    tags: ["LangGraph", "LangChain", "Python", "SQL", "RAG", "LLM"],
    github: "https://github.com/eswarmaganti/langgraph-sql-agent",
    featured: true,
  },
];

export const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024",
    color: "orange",
  },
  {
    title: "SQL Basic",
    issuer: "HackerRank",
    date: "July 2024",
    color: "accent",
  },
  {
    title: "PCEP – Certified Entry-Level Python Programmer",
    issuer: "Python Institute",
    date: "Sept 2022",
    color: "emerald",
  },
  {
    title: "WebMethods Certified Integration Developer",
    issuer: "SoftwareAG",
    date: "May 2021",
    color: "violet",
  },
];

export const awards = [
  { title: "Vodafone Stars Award", org: "Vodafone", date: "Aug 2023" },
  { title: "Star of the Month", org: "TCS", date: "Aug 2022" },
  { title: "On the Spot Award", org: "TCS", date: "Jan 2022" },
  { title: "Best Team Award", org: "TCS", date: "Dec 2021" },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "Dhanekula Institute of Engineering & Technology",
  location: "Vijayawada, Andhra Pradesh",
  period: "July 2016 – Sept 2020",
};
