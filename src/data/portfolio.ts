export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  highlights: string[];
  badge: string;
}

export interface ProductionSiteItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  accentDot: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface ProductionProductItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  items: { name: string; iconKey?: string }[];
}

export const PROFILE = {
  name: "Prasang Panchal",
  firstName: "Prasang",
  lastName: "Panchal",
  roleLine: "Full Stack Developer | Software Developer",
  location: "Ahmedabad, Gujarat, India",
  phone: "+91 73594 19188",
  email: "prasangpanchal07@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/prasang-panchal-670407243",
  whatsappUrl:
    "https://wa.me/917359419188?text=Hi%20Prasang%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",
  summary:
    "Full stack developer building responsive web applications and production platforms with Next.js, React.js, NestJS, and TypeScript. Skilled in REST API integration, authentication workflows, reusable component design, and relational and NoSQL database management (PostgreSQL, MySQL, MongoDB, Oracle). Delivered end-to-end websites and full-stack features for an AI-powered job application automation platform, working with cross-functional teams in Git-based workflows.",
};

export const PRODUCTION_WEBSITES: ProductionSiteItem[] = [
  {
    id: "kadders-site",
    name: "Kadders",
    domain: "kadders.com",
    url: "https://kadders.com/",
    category: "Software Engineering Company",
    accentDot: "bg-sky-400",
    description:
      "Official corporate website built from scratch for a software engineering and digital innovation consultancy delivering AI, custom software, web, mobile, and cloud solutions.",
    highlights: [
      "Built responsive, mobile-first Next.js & React.js architecture across service, process, and industry pages.",
      "Implemented interactive expertise sections, 5-step engineering workflow, testimonials carousel, and strategy call CTAs.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "mrm-site",
    name: "MRM Healthcare",
    domain: "mrmcare.com",
    url: "https://mrmcare.com/",
    category: "Healthcare RCM Platform",
    accentDot: "bg-emerald-400",
    description:
      "Production healthcare website built from scratch for a Revenue Cycle Management provider specializing in medical billing, coding, credentialing, and denial reduction.",
    highlights: [
      "Developed core service suite sections, specialty carousels, EHR integration showcases, and revenue bottleneck switchers.",
      "Built interactive FAQ accordions, onboarding workflow views, and specialist consultation flows.",
    ],
    stack: ["Next.js", "React.js", "Responsive UI", "Tailwind CSS"],
  },
  {
    id: "gethired-site",
    name: "Get-Hired",
    domain: "get-hired.us",
    url: "https://www.get-hired.us/",
    category: "US Career & Placement",
    accentDot: "bg-rose-400",
    description:
      "US career branding, technical training, and job placement platform built from scratch for candidates targeting roles across the US job market.",
    highlights: [
      "Engineered interactive service tabs (Job Application, Technical Training, Career Counseling) with live UI showcase previews.",
      "Built ATS resume, LinkedIn, and portal makeover sections alongside candidate success stories and stat counters.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "cviance-site",
    name: "CViance",
    domain: "cviance.ai",
    url: "https://cviance.ai/",
    category: "AI Job Automation Platform",
    accentDot: "bg-violet-400",
    description:
      "Product landing and showcase site built from scratch for an AI-powered job application automation platform with resume tailoring and multi-portal auto-apply.",
    highlights: [
      "Created Light/Dark theme support, floating navigation, candidate dashboard previews, and 5-tab AI feature explorer.",
      "Designed responsive 3-step journey, student testimonials, insights blog cards, and FAQ accordions.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
];

export const PRODUCTION_PRODUCT: ProductionProductItem = {
  id: "cviance-app",
  name: "CViance App",
  domain: "app.cviance.ai/signin",
  url: "https://app.cviance.ai/signin",
  badge: "Production SaaS Product",
  tagline: "AI-Powered Job Application Automation Web Application",
  description:
    "Full-stack web application built from scratch powering the CViance platform — connecting candidate profiles, authentication, and PostgreSQL data workflows with Python-based AutoApply APIs.",
  highlights: [
    "Built full-stack application features using Next.js, TypeScript, and NestJS with reusable UI components.",
    "Implemented secure authentication workflows (Sign In, session persistence, password recovery, and reCAPTCHA integration).",
    "Integrated existing Python-based AutoApply APIs into the frontend and backend automated job application workflow.",
    "Structured and managed candidate and application data in PostgreSQL.",
  ],
  stack: [
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Python AutoApply APIs",
    "Auth",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "JavaScript (ES6+)", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      { name: "SQL", iconKey: "sql" },
      { name: "PL/SQL", iconKey: "oracle" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Redux", iconKey: "redux" },
      { name: "Material-UI", iconKey: "mui" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Bootstrap", iconKey: "bootstrap" },
      { name: "Responsive Design", iconKey: "responsive" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "NestJS", iconKey: "nestjs" },
      { name: "Express.js", iconKey: "express" },
      { name: "REST APIs", iconKey: "api" },
      { name: "Authentication & Authorization", iconKey: "auth" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Oracle", iconKey: "oracle" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "Oracle APEX", iconKey: "oracle" },
      { name: "Figma", iconKey: "figma" },
      { name: "VS Code", iconKey: "vscode" },
    ],
  },
  {
    id: "strengths",
    title: "Strengths",
    items: [
      { name: "Object-Oriented Programming", iconKey: "code" },
      { name: "Reusable Component Design", iconKey: "layers" },
      { name: "Cross-functional Collaboration", iconKey: "team" },
      { name: "Debugging & Performance Optimization", iconKey: "bolt" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kadders",
    role: "Full Stack Engineer",
    company: "Kadders",
    location: "Ahmedabad, Gujarat",
    period: "Mar 2026 – Present",
    current: true,
    highlights: [
      "Designed, developed, and launched the official company website using Next.js and React.js with a responsive, mobile-first design.",
      "Built full stack features for an AI-powered job application automation platform using Next.js and NestJS.",
      "Integrated existing Python-based AutoApply APIs into the application by implementing API calls and connecting them to the automated job application workflow.",
      "Implemented authentication workflows and designed reusable UI components to keep the frontend consistent and maintainable.",
      "Managed and structured application data in PostgreSQL.",
      "Contributed to web development for MRM Healthcare, a medical billing and revenue cycle management company.",
      "Collaborated with cross-functional teams to deliver production-ready features using Git-based workflows.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "NestJS",
      "TypeScript",
      "JavaScript",
      "PostgreSQL",
      "Python APIs",
      "Git",
    ],
  },
  {
    id: "beyondata",
    role: "Full Stack Oracle APEX Developer",
    company: "BeyonData Solutions",
    location: "Ahmedabad, Gujarat",
    period: "May 2025 – Feb 2026",
    highlights: [
      "Developed and maintained enterprise web applications in Oracle APEX, including forms, reports, dashboards, and workflows.",
      "Wrote and optimized SQL and PL/SQL queries, procedures, and database logic to support core business functionality.",
      "Implemented authentication, authorization, and database-driven features; resolved bugs and improved application performance.",
      "Partnered with senior developers to deliver scalable solutions aligned with enterprise development standards.",
    ],
    stack: [
      "Oracle APEX",
      "Oracle",
      "SQL",
      "PL/SQL",
      "Authentication",
      "Dashboards",
    ],
  },
  {
    id: "techmayntra",
    role: "Front-end Engineer",
    company: "TechMayntra IT Solutions",
    location: "Ahmedabad, Gujarat, India",
    period: "Oct 2024 – Mar 2025",
    highlights: [
      "Developed responsive and interactive web interfaces using React.js and Tailwind CSS for client projects.",
      "Built reusable React components and integrated application features to improve maintainability and user experience.",
      "Implemented state management, routing, and Firebase authentication while collaborating with the development team.",
      "Participated in debugging, testing, and feature enhancements to deliver high-quality web applications.",
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "React Router",
      "Tailwind CSS",
      "React Context",
      "Firebase",
    ],
  },
  {
    id: "cognisun",
    role: "Frontend Engineer Intern",
    company: "Cognisun Infotech",
    location: "Ahmedabad, Gujarat",
    period: "Aug 2022 – Jan 2023",
    highlights: [
      "Contributed to the development of an Office Management System using React.js.",
      "Built reusable UI components and implemented new features based on business requirements.",
      "Fixed bugs, improved application performance, and enhanced the overall user experience.",
      "Collaborated with the development team to deliver responsive, maintainable frontend solutions.",
    ],
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "UI Components"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "food-ordering",
    title: "Food Ordering Website",
    subtitle: "Menu Showcase, Cart Management & Stripe Checkout",
    badge: "Full Stack",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe"],
    highlights: [
      "Built a responsive food ordering website with a menu (images, descriptions, prices) and a home page featuring dishes and special offers.",
      "Implemented cart functionality with quantity adjustment and checkout using React Context, and integrated Stripe for payments.",
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce Website",
    subtitle: "Product Search, Filtering, Gallery & Order Management",
    badge: "Frontend",
    stack: ["React.js", "Tailwind CSS", "React Context", "React Router"],
    highlights: [
      "Developed a responsive e-commerce website with product search, filtering, sorting, and detail pages with image galleries.",
      "Implemented shopping cart management, My Orders, and Login pages using React Context and React Router.",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Oracle APEX Cloud Certified Developer Professional",
    issuer: "Oracle",
    iconKey: "oracle",
  },
  {
    title: "React: The Complete Guide 2024",
    issuer: "Udemy",
    iconKey: "udemy",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering – Computer Engineering",
  period: "2019 – 2023",
  institution: "LDRP Institute of Technology and Research, Gujarat",
  score: "CGPA: 7.31 / 10",
};
