export const siteConfig = {
  name: "Ronit Shrestha",
  shortName: "RS",
  title: "Ronit Shrestha — Java / Laravel Developer & DevOps Engineer",
  description:
    "Portfolio of Ronit Shrestha, a Java / Laravel Developer and DevOps Engineer based in Kathmandu, Nepal. Building scalable backend systems, modern applications, and reliable infrastructure.",
  url: "https://ronits.com.np",
  location: "Kathmandu, Nepal",
  email: "ronit.shrestha2005@gmail.com",
  github: "https://github.com/ron-neet",
  linkedin: "https://www.linkedin.com/in/ronit-shrestha-b61781309/",
  facebook: "https://www.facebook.com/ronneet.stha",
  instagram: "https://www.instagram.com/not.shresx/",
  cvPath: "/Ronit_Shrestha.pdf",
  cvFileName: "Ronit_Shrestha.pdf",
  headline: "Building Scalable Applications & Reliable Infrastructure.",
  intro: "Hi, I'm Ronit Shrestha.",
  subheadline:
    "Java / Laravel Developer & DevOps Engineer passionate about building scalable backend systems, developing modern applications, automating deployments and solving real-world engineering problems.",
  roles: ["Full Stack Developer", "Backend Developer", "DevOps Engineer"],
  ogImage: "/og-image.svg",
};

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const projectImages: Record<string, string> = {
  "Learning Management System": "/images/projects/lms.jpg",
  "School Management System": "/images/projects/sms.jpg",
  "Salon Web Application": "/images/projects/salon.jpg",
  "E-commerce Platform – Softix Shop": "/images/projects/shop.jpg",
  "Personal Finance Tracker": "/images/projects/finance.jpg",
  "Blog Application (Backend)": "/images/projects/blog.jpg",
  "Smart Finance Manager": "/images/projects/smart-finance.jpg",
};

export type SkillGroup = {
  id: string;
  title: string;
  code: string;
  source?: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    code: "LANG",
    source: "Languages & Frameworks",
    skills: ["Java", "PHP", "JavaScript"],
  },
  {
    id: "backend",
    title: "Backend Development",
    code: "API",
    source: "Backend & Architecture",
    skills: [
      "Spring Boot",
      "Laravel",
      "REST API Development",
      "MVC",
      "Eloquent ORM",
      "JWT Authentication",
      "RBAC",
      "SOLID Principles",
      "Clean Code",
      "Layered Architecture",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    code: "UI",
    skills: ["React"],
  },
  {
    id: "databases",
    title: "Databases & Messaging",
    code: "DATA",
    skills: ["MySQL", "PostgreSQL", "Redis", "Kafka", "WebSockets"],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    code: "OPS",
    skills: [
      "Docker",
      "Jenkins",
      "CI/CD",
      "Linux",
      "SSH",
      "Kubernetes",
      "Terraform",
      "ELK Stack",
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    code: "TOOLS",
    skills: ["Git", "GitHub", "Composer", "Postman", "Swagger", "Jira", "Trello"],
  },
];

export const ecosystemGroups = [
  {
    id: "production",
    title: "Used in professional & project work",
    note: "Frameworks, languages, data stores, and delivery tools present in the experience and project work above.",
    technologies: [
      "Java",
      "Spring Boot",
      "PHP",
      "Laravel",
      "JavaScript",
      "React",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "WebSockets",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Linux",
      "SSH",
      "Git",
      "GitHub",
      "Composer",
      "Postman",
      "Swagger",
      "Jira",
      "Trello",
      "Spring Security",
      "Apache POI",
      "REST API Development",
      "Pusher",
      "Khalti",
      "eSewa",
    ],
  },
  {
    id: "experience",
    title: "Skills & infrastructure familiarity",
    note: "Listed in the technical skill set; no production tenure is implied where project work is not described.",
    technologies: ["Kubernetes", "Terraform", "ELK Stack", "MVC", "Eloquent ORM", "JWT Authentication", "RBAC", "SOLID Principles", "Clean Code", "Layered Architecture"],
  },
  {
    id: "certified",
    title: "Certified & foundational",
    note: "AWS Cloud Practitioner Essentials — foundational understanding of AWS cloud concepts, services, security, and pricing.",
    technologies: ["AWS"],
  },
] as const;


export const aboutParagraphs = [
  "I am a Java and Laravel Developer with hands-on experience developing backend systems, REST APIs, enterprise applications and deployment pipelines.",
  "I have worked on production systems involving authentication, role-based access control, database optimization, real-time communication and payment integrations.",
  "Alongside application development, I work with Docker, Jenkins CI/CD, Linux server administration and deployment automation.",
  "I enjoy learning new technologies and building reliable, maintainable and scalable software.",
];

export const aboutHighlights = [
  {
    title: "Backend Development",
    description:
      "Designing robust server-side systems that handle real-world workloads with clarity and reliability.",
  },
  {
    title: "REST API Architecture",
    description:
      "Building well-structured APIs with clean contracts, security, and maintainable layered design.",
  },
  {
    title: "Database Design",
    description:
      "Modeling efficient schemas and optimizing queries across relational and in-memory data stores.",
  },
  {
    title: "DevOps & Automation",
    description:
      "Streamlining delivery with containerization, CI/CD pipelines, and dependable Linux deployments.",
  },
  {
    title: "Production Deployment",
    description:
      "Shipping and supporting applications in production with attention to stability and troubleshooting.",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  responsibilities: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Backend Developer / DevOps Engineer",
    company: "Softix Info Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    period: "March 2025 – Present",
    type: "Full-time",
    responsibilities: [
      "Developed RESTful APIs for web and mobile applications.",
      "Designed layered Controller-Service-Repository-DTO architecture.",
      "Implemented authentication and role-based access control.",
      "Containerized applications using Docker.",
      "Automated deployments using Jenkins CI/CD and GitHub.",
      "Managed Linux servers and production deployments.",
      "Optimized MySQL and PostgreSQL queries.",
      "Worked with Redis for caching, queues and sessions.",
      "Managed database migrations and production troubleshooting.",
    ],
  },
  {
    role: "Intern / Trainee Laravel Developer",
    company: "Softix Info Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    period: "January 2025 – March 2025",
    type: "Internship",
    responsibilities: [
      "Assisted in developing Laravel REST APIs.",
      "Implemented JWT authentication and authorization.",
      "Collaborated using Git and GitHub.",
      "Worked with senior developers on backend modules.",
    ],
  },
];

export type SkillCategory = {
  title: string;
  icon: "code" | "server" | "database" | "cloud" | "wrench";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Frameworks",
    icon: "code",
    skills: ["Java", "Spring Boot", "PHP", "Laravel", "JavaScript", "React"],
  },
  {
    title: "Backend & Architecture",
    icon: "server",
    skills: [
      "REST API Development",
      "MVC",
      "Eloquent ORM",
      "JWT Authentication",
      "RBAC",
      "SOLID Principles",
      "Clean Code",
      "Layered Architecture",
    ],
  },
  {
    title: "Databases & Messaging",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "Redis", "Kafka", "WebSockets"],
  },
  {
    title: "DevOps & Infrastructure",
    icon: "cloud",
    skills: [
      "Docker",
      "Jenkins",
      "CI/CD",
      "Linux",
      "SSH",
      "Kubernetes",
      "Terraform",
      "ELK Stack",
    ],
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: [
      "Git",
      "GitHub",
      "Composer",
      "Postman",
      "Swagger",
      "Jira",
      "Trello",
    ],
  },
];

export type Project = {
  name: string;
  context: string;
  description: string;
  technologies: string[];
  features: string[];
  github?: string;
  live?: string;
  imageLabel: string;
  accent: "indigo" | "emerald" | "amber" | "cyan";
};

export const projects: Project[] = [
  {
    name: "Learning Management System",
    context: "Softix Training",
    description:
      "A production-ready learning platform supporting memberships, digital learning, freelance workflows, and secure payments with real-time engagement features.",
    technologies: ["Laravel", "PostgreSQL", "Redis", "Pusher", "Khalti", "eSewa"],
    features: [
      "JWT authentication and role-based access control.",
      "Membership and subscription management.",
      "E-learning and freelancer modules.",
      "Khalti and eSewa payment integrations.",
      "Real-time chat and notifications.",
      "Excel import/export and PDF reporting.",
    ],
    imageLabel: "LMS Platform",
    accent: "indigo",
  },
  {
    name: "School Management System",
    context: "Academic & Administrative Platform",
    description:
      "A scalable backend system for managing school operations with structured APIs, performant data access, and asynchronous event-driven notifications.",
    technologies: ["Java", "Spring Boot", "MySQL", "Redis", "Kafka"],
    features: [
      "Student, teacher and class management.",
      "Attendance and examination management.",
      "Layered REST API architecture.",
      "Role-based access control.",
      "Redis caching.",
      "Kafka-based asynchronous notifications.",
      "Optimized database schema.",
    ],
    imageLabel: "School System",
    accent: "emerald",
  },
  {
    name: "Salon Web Application",
    context: "Elegant Beauty Hub",
    description:
      "A business web application for salon operations, combining appointment workflows, content management, and secure role-based administration.",
    technologies: ["Laravel", "MySQL", "REST API"],
    features: [
      "Salon appointment management.",
      "Content management system.",
      "Task management.",
      "Activity logging.",
      "JWT authentication.",
      "Role-based permissions.",
    ],
    imageLabel: "Salon Platform",
    accent: "amber",
  },
  {
    name: "E-commerce Platform – Softix Shop",
    context: "Multi-vendor commerce",
    description:
      "A multi-vendor e-commerce platform enabling sellers to manage products and customers to browse and purchase with secure, performant workflows.",
    technologies: ["Laravel", "PostgreSQL", "REST API", "JWT"],
    features: [
      "Multi-vendor product and seller management.",
      "Inventory management and order tracking.",
      "JWT authentication with role-based access control (RBAC).",
      "Optimized queries for product listings, search, and filtering.",
    ],
    imageLabel: "Softix Shop",
    accent: "cyan",
  },
  {
    name: "Personal Finance Tracker",
    context: "Backend finance system",
    description:
      "A backend-driven expense tracking system for managing personal finances with secure access, analytics, and clean architecture.",
    technologies: ["Spring Boot", "Java", "MySQL", "Spring Security", "JWT"],
    features: [
      "CRUD operations, expense categorization, and financial analytics.",
      "Optimized JPA queries for improved performance.",
      "JWT authentication with role-based access control (RBAC).",
      "Excel export with clean architecture and SOLID practices.",
    ],
    imageLabel: "Finance Tracker",
    accent: "indigo",
  },
  {
    name: "Blog Application (Backend)",
    context: "Secure REST API",
    description:
      "A secure, stateless RESTful blog API built with Spring Boot and Spring Security, focused on clean authentication and reusable security components.",
    technologies: ["Spring Boot", "Java", "Spring Security", "JWT"],
    features: [
      "Custom UserDetailsService for user authentication.",
      "JWT authentication filters with SecurityContextHolder validation.",
      "Stateless security configuration via SecurityFilterChain.",
      "Reusable JwtUtil for token generation, validation, and extraction.",
    ],
    imageLabel: "Blog API",
    accent: "emerald",
  },
  {
    name: "Smart Finance Manager",
    context: "Production-ready platform",
    description:
      "A production-ready financial management system with secure APIs, advanced data operations, and a React-integrated backend.",
    technologies: ["Spring Boot", "Java 17", "PostgreSQL", "MySQL", "React", "Spring Security", "Apache POI"],
    features: [
      "RESTful APIs for transactions, analytics, and user management.",
      "JWT authentication with email verification and account activation.",
      "Advanced filtering, sorting, pagination, and Excel export.",
      "Secure stateless communication with PostgreSQL/MySQL integration.",
    ],
    imageLabel: "Smart Finance",
    accent: "amber",
  },
];

export const education = {
  degree: "Bachelor of Computer Application (BCA)",
  institution: "Whitefield International College",
  university: "Tribhuvan University, Kathmandu, Nepal",
};

export const certification = {
  name: "AWS Cloud Practitioner Essentials",
  issuer: "Amazon Web Services",
};
