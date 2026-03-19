// ============================================================
//  portfolioData.js
//  All your personal info lives here.
//  ✅ Updated from latest CV — Armaghan_DevOps_SRE_Kubernetes_CV.pdf
//  Edit ONLY this file to update your portfolio content.
// ============================================================

export const ME = {
  name:      "Armaghan Hashmi",
  title:     "DevOps Engineer | Systems Engineer | Infrastructure Automation",
  tagline:   "Kubernetes • Linux • IaC • CI/CD",
  location:  "Mannheim, Germany",
  email:     "armaghan.hashmi2001@gmail.com",
  phone:     "+4915157865233",
  linkedin:  "https://linkedin.com/in/armaghan-hashmi87",
  github:    "https://github.com/Armaghanhashmi11",
  portfolio: "https://armaghanportfolio.vercel.app",

  about:
    "DevOps Engineer with 4–5 years of experience designing, deploying, and operating distributed software systems and cloud infrastructure. Strong expertise in Linux administration, Kubernetes platforms, CI/CD automation, and infrastructure-as-code using Terraform and Ansible.",

  aboutExtra:
    "Experienced in network fundamentals (TCP/IP, DNS, routing, firewall concepts) and production troubleshooting across cloud and containerized environments. Currently completing my M.Sc. at TU Ilmenau (Grade 1.4), combining academic rigor with real-world operational excellence.",

  languages: [
    { lang: "English", level: "Fluent"               },
    { lang: "German",  level: "A2 · B1 in progress"  },
  ],
};

// ── Nav Links ─────────────────────────────────────────────
export const NAV_LINKS = [
  "Home", "About", "Skills", "Projects", "Experience", "Education", "Contact",
];

// ── Typewriter words in hero ───────────────────────────────
export const TYPEWRITER_WORDS = [
  "Kubernetes platforms",
  "CI/CD automation",
  "Linux infrastructure",
  "IaC with Terraform & Ansible",
  "observability stacks",
  "distributed cloud systems",
];

// ── Scrolling tech tag strip ──────────────────────────────
export const TECH_TAGS = [
  "Linux", "Kubernetes", "Docker", "Helm", "AWS", "VPC",
  "Terraform", "Ansible", "GitLab CI", "Jenkins", "GitHub Actions",
  "Prometheus", "Grafana", "PostgreSQL", "MongoDB",
  "Python", "Bash", "TCP/IP", "DNS", "React.js", "Node.js",
];

// ── Stat counters ─────────────────────────────────────────
export const STATS = [
  { label: "Years Experience", value: 4,  suffix: "+"   },
  { label: "Deploy Time ↓",    value: 70, suffix: "%"   },
  { label: "Uptime Achieved",  value: 99, suffix: ".9%" },
  { label: "Cloud Cost ↓",     value: 45, suffix: "%"   },
];

// ── Skills (level 0–100) ──────────────────────────────────
export const SKILLS = [
  { name: "Linux Administration",   level: 92, category: "Systems"       },
  { name: "Bash / Shell Scripting", level: 90, category: "Systems"       },
  { name: "Kubernetes",             level: 90, category: "Containers"    },
  { name: "Docker",                 level: 92, category: "Containers"    },
  { name: "AWS",                    level: 88, category: "Cloud"         },
  { name: "Terraform",              level: 85, category: "IaC"           },
  { name: "Ansible",                level: 83, category: "IaC"           },
  { name: "GitLab CI / Jenkins",    level: 87, category: "Automation"    },
  { name: "Prometheus & Grafana",   level: 82, category: "Observability" },
  { name: "PostgreSQL",             level: 78, category: "Databases"     },
  { name: "Python",                 level: 80, category: "Scripting"     },
  { name: "TCP/IP & Networking",    level: 80, category: "Networking"    },
];

// Category → Tailwind color classes
export const CATEGORY_COLORS = {
  Systems:      { text: "text-cyan-400",    bar: "from-cyan-700 to-cyan-400",      dot: "bg-cyan-400"    },
  Containers:   { text: "text-violet-400",  bar: "from-violet-700 to-violet-400",  dot: "bg-violet-400"  },
  Cloud:        { text: "text-sky-400",     bar: "from-sky-700 to-sky-400",        dot: "bg-sky-400"     },
  IaC:          { text: "text-emerald-400", bar: "from-emerald-700 to-emerald-400",dot: "bg-emerald-400" },
  Automation:   { text: "text-amber-400",   bar: "from-amber-700 to-amber-400",    dot: "bg-amber-400"   },
  Observability:{ text: "text-blue-400",    bar: "from-blue-700 to-blue-400",      dot: "bg-blue-400"    },
  Databases:    { text: "text-teal-400",    bar: "from-teal-700 to-teal-400",      dot: "bg-teal-400"    },
  Scripting:    { text: "text-orange-400",  bar: "from-orange-700 to-orange-400",  dot: "bg-orange-400"  },
  Networking:   { text: "text-rose-400",    bar: "from-rose-700 to-rose-400",      dot: "bg-rose-400"    },
};

// ── Projects ──────────────────────────────────────────────
export const PROJECTS = [
  {
    title: "K8s Auto-Scaling Platform",
    description:
      "Managed Kubernetes-based container platforms on AWS EKS with HPA/VPA policies, ensuring 99.9% availability. Optimised AWS infrastructure achieving 45% reduction in monthly cloud costs.",
    tags: ["Kubernetes", "AWS EKS", "Terraform", "Prometheus", "HPA"],
    icon: "⚙️",
    accentColor: "cyan",
    metrics: [
      { label: "Uptime",  value: "99.9%" },
      { label: "Cost ↓",  value: "45%"   },
      { label: "Pods",    value: "200+"  },
    ],
  },
  {
    title: "GitLab CI/CD Pipeline",
    description:
      "Built and maintained CI/CD pipelines using GitLab CI/CD, reducing deployment time by 70% and improving release reliability across production environments.",
    tags: ["GitLab CI", "Docker", "AWS IAM", "Bash", "Linux"],
    icon: "🔄",
    accentColor: "violet",
    metrics: [
      { label: "Deploy ↓",      value: "70%"  },
      { label: "Manual Work ↓", value: "50%"  },
      { label: "Reliability",   value: "↑ High"},
    ],
  },
  {
    title: "IaC with Terraform & Ansible",
    description:
      "Automated infrastructure provisioning and configuration management using Terraform and Ansible across multi-region AWS, decreasing manual operational work by 40%.",
    tags: ["Terraform", "Ansible", "AWS", "VPC", "Linux"],
    icon: "🏗️",
    accentColor: "emerald",
    metrics: [
      { label: "Manual Work ↓", value: "40%"  },
      { label: "Regions",       value: "3"    },
      { label: "IaC Resources", value: "120+" },
    ],
  },
  {
    title: "Observability & Alerting Stack",
    description:
      "Implemented monitoring and alerting using Prometheus and Grafana with log-based troubleshooting, reducing incident response time by 30% and recurring failures by 30%.",
    tags: ["Prometheus", "Grafana", "CloudWatch", "Loki", "AlertManager"],
    icon: "📊",
    accentColor: "amber",
    metrics: [
      { label: "Response ↓", value: "30%"      },
      { label: "Dashboards", value: "30+"       },
      { label: "Alerts",     value: "Real-time" },
    ],
  },
];

// ── Experience ────────────────────────────────────────────
export const EXPERIENCE = [
  {
    role:        "Problem Solver – Operations & IT Systems",
    company:     "Amazon (ERF2)",
    location:    "Erfurt, Germany · On-site",
    period:      "10/2025 – 12/2025",
    accentColor: "amber",
    bullets: [
      "Investigated operational issues and performed root-cause analysis for system and process failures",
      "Performed RCA for recurring system and process errors to prevent repeat incidents",
      "Worked with inventory and routing systems to improve operational accuracy",
    ],
  },
  {
    role:        "DevOps Engineer",
    company:     "Hulhub / SBT Japan",
    location:    "Karachi / Japan · On-site",
    period:      "06/2023 – 06/2025",
    accentColor: "cyan",
    bullets: [
      "Built and maintained CI/CD pipelines using GitLab CI/CD — reduced deployment time by 70%",
      "Automated infrastructure provisioning with Terraform and Ansible — reduced manual work by 40%",
      "Managed Kubernetes-based container platforms ensuring 99.9% availability for production services",
      "Implemented Prometheus & Grafana monitoring — reduced incident response time by 30%",
      "Optimised AWS infrastructure achieving 45% reduction in monthly cloud costs",
      "Conducted structured root-cause analysis — reduced recurring system failures by 30%",
      "Worked with VPCs, security groups, DNS, and service connectivity troubleshooting",
    ],
  },
  {
    role:        "Software Engineer",
    company:     "Esspfa",
    location:    "USA · Remote",
    period:      "05/2022 – 04/2023",
    accentColor: "violet",
    bullets: [
      "Improved application performance by 60% through optimisation of React.js and Node.js applications",
      "Implemented automated CI/CD pipelines using GitHub Actions — reduced manual deployment effort by 50%",
      "Collaborated with cloud and DevOps teams for secure and scalable deployments in Linux environments",
      "Assisted with scripting and automation tasks to improve development and deployment workflows",
    ],
  },
  {
    role:        "DevOps & Software Engineering Intern",
    company:     "MAJU",
    location:    "Karachi · On-site",
    period:      "08/2021 – 03/2022",
    accentColor: "emerald",
    bullets: [
      "Assisted in building microservice components and CI/CD pipelines",
      "Gained hands-on experience with cloud services and automation",
    ],
  },
];

// ── Education ─────────────────────────────────────────────
export const EDUCATION = [
  {
    degree:      "M.Sc. Research Computer & Systems Engineering",
    school:      "Technische Universität Ilmenau",
    note:        "2024 – 2026 · Grade: 1.4 · Last Semester",
    subjects:    "Cloud Computing · Distributed Systems · Computer Networks · System Architecture · DevOps & Infrastructure Automation",
    icon:        "🏛️",
    accentColor: "cyan",
  },
  {
    degree:      "B.Sc. Software Engineering",
    school:      "Muhammad Ali Jinnah University",
    note:        "2019 – 2023 · Karachi, Pakistan",
    subjects:    "Awarded two merit-based scholarships for academic excellence",
    icon:        "🎓",
    accentColor: "violet",
  },
];

// ── Certifications ────────────────────────────────────────
export const CERTIFICATIONS = [
  { name: "AWS Solutions Architect – Associate (SAA-C03)", status: "Exam Prep Done", color: "text-amber-400 bg-amber-400/10"    },
  { name: "AWS Cloud Practitioner Essentials",             status: "✓ Completed",    color: "text-emerald-400 bg-emerald-400/10" },
  { name: "Advanced Testing with AWS DevOps Tools",        status: "✓ Completed",    color: "text-emerald-400 bg-emerald-400/10" },
  { name: "Introduction to Generative AI",                 status: "✓ Completed",    color: "text-blue-400 bg-blue-400/10"       },
];

// ── Contact items ─────────────────────────────────────────
export const CONTACT_ITEMS = [
  { icon: "📧", label: "Email",     value: "armaghan.hashmi2001@gmail.com", href: "mailto:armaghan.hashmi2001@gmail.com" },
  { icon: "📞", label: "Phone",     value: "+4915157865233",                 href: "tel:+4915157865233"                   },
  { icon: "💼", label: "LinkedIn",  value: "armaghan-hashmi87",              href: "https://linkedin.com/in/armaghan-hashmi87" },
  { icon: "🐙", label: "GitHub",    value: "Armaghanhashmi11",               href: "https://github.com/Armaghanhashmi11" },
  { icon: "🌐", label: "Portfolio", value: "armaghanportfolio.vercel.app",   href: "https://armaghanportfolio.vercel.app" },
  { icon: "📍", label: "Location",  value: "Mannheim, Germany",              href: null                                   },
];