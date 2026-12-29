import type { EducationItem, ProjectItem, ToolkitCategory, ToolkitItem } from './types';

export const PERSON = {
  brand: 'andry.ink()',
  name: 'Andrianaivo Noé',
  shortName: 'Andry',
  handle: '@andry403',
  role: 'Full-Stack Developer',
  email: 'andrianaivonoe403@gmail.com',
  phoneRaw: '+261344180507',
  phoneDisplay: '+261 34 41 805 07',
  altPhone: '+261 33 14 568 86',
  location: 'Fandriana, Madagascar',
  github: 'https://github.com/Andry030',
  githubAlt: 'https://github.com/Andry-GitCrs',
  linkedin: 'https://www.linkedin.com/in/andry-and-377354325',
  facebook: 'https://www.facebook.com/Andry2.1.0',
  whatsapp: 'https://wa.me/261344180507',
  cvPath: '/resume.pdf',
  avatar: '/avatar.jpg',
  tuxImage: '/assets/aistudio/Linux_2defff6f.png',
  devIllustration: '/assets/aistudio/Web_development_artwork_199c98ba.png',
};

export const HERO_TYPING_LINES = [
  'JAVASCRIPT FULL-STACK DEVELOPER',
  'NEXT.JS & NODE.JS ENGINEER',
  'GAME LOVER · TECH GEEK',
];

export const MARQUEE_TECH = [
  { name: 'React', color: '#61DAFB', short: 'Re' },
  { name: 'Vue.js', color: '#42B883', short: 'Vu' },
  { name: 'Node.js', color: '#5FA04E', short: 'No' },
  { name: 'Express.js', color: '#94A3B8', short: 'Ex' },
  { name: 'NestJS', color: '#E0234E', short: 'Ne' },
  { name: 'Angular', color: '#DD0031', short: 'Ng' },
  { name: 'Next.js', color: '#E2E8F0', short: 'Nx' },
  { name: 'TypeScript', color: '#3178C6', short: 'TS' },
  { name: 'PostgreSQL', color: '#4169E1', short: 'PG' },
  { name: 'Docker', color: '#2496ED', short: 'Dk' },
  { name: 'Linux', color: '#F5B82E', short: 'Lx' },
  { name: 'Tailwind', color: '#38BDF8', short: 'TW' },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'my-roadmap',
    codeName: 'My_roadmap',
    name: 'My Roadmap',
    role: 'Full-Stack Developer',
    type: 'Solo',
    status: 'wip',
    year: '2026',
    summary:
      'Goal-planning and visual roadmap builder with live milestone tracking, nested tasks, and configurable WhatsApp reminders.',
    problem:
      'Ambitious learning and engineering goals often collapse because spreadsheets and generic to-do apps lack timeline structure, feedback loops, and timely reminders.',
    solution:
      'Built a full-stack roadmap workspace using Next.js, PostgreSQL/SQLite, JWT authentication, OTP email verification, and a self-hosted WhatsApp notification service (WAHA) deployed via CI/CD on an Ubuntu VPS.',
    highlights: [
      'Multi-domain roadmap builder with drag-and-order milestones',
      'JWT authentication with OTP email verification',
      'Nested task scheduling and live execution status',
      'Configurable real-time WhatsApp reminder engine via WAHA',
      'Automated VPS deployment pipeline with GitHub Actions',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'SQLite', 'Docker', 'Tailwind', 'JWT', 'Linux'],
    coverImage: '/images/roadmap/roadmap1.png',
    images: [
      '/images/roadmap/roadmap1.png',
      '/images/roadmap/roadmap2.png',
      '/images/roadmap/roadmap3.png',
      '/images/roadmap/roadmap4.png',
      '/images/roadmap/roadmap5.png',
      '/images/roadmap/roadmap6.png',
    ],
    demoUrl: 'https://roadmap.andry.ink',
    githubUrl: 'https://github.com/Andry030',
    featured: true,
    cardRotation: -2,
    floatDuration: 4,
  },
  {
    slug: 'xpens',
    codeName: 'Xpens',
    name: 'Xpens',
    role: 'Web & Mobile Developer',
    type: 'Solo',
    status: 'open-source',
    year: '2025',
    summary:
      'Personal and small-business expense tracking dashboard with sales, purchases, invoicing, and offline-capable web support.',
    problem:
      'Freelancers and small shop owners in Madagascar needed a lightweight, reliable way to record daily transactions, track balances, and generate invoices without expensive cloud subscriptions.',
    solution:
      'Designed an intuitive dashboard in Figma and shipped both an offline-capable web app and a mobile companion using JavaScript, PHP, React Native, and MySQL with full CRUD cash-flow tracking.',
    highlights: [
      'Real-time balance overview, monthly spending trends, and top-products chart',
      'Sales, purchases, and invoicing workflows with full CRUD support',
      'Installable web experience that continues working offline',
      'Cross-platform mobile client built with React Native',
      'Clean UI system designed in Figma prior to implementation',
    ],
    tech: ['JavaScript', 'React Native', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'Docker'],
    coverImage: '/images/xpens/xpens2.PNG',
    images: [
      '/images/xpens/xpens2.PNG',
      '/images/xpens/xpens1.PNG',
      '/images/xpens/xpens3.PNG',
      '/images/xpens/xpens4.PNG',
      '/images/xpens/xpens5.PNG',
    ],
    demoUrl: 'https://github.com/Andry-GitCrs/Xpens.git',
    githubUrl: 'https://github.com/Andry-GitCrs/Xpens.git',
    featured: true,
    cardRotation: 1.5,
    floatDuration: 5,
  },
  {
    slug: 'tantsaha',
    codeName: 'Tantsaha',
    name: 'Tantsaha',
    role: 'Frontend Developer',
    type: 'Team',
    status: 'deployed',
    year: '2025',
    summary:
      'Social and marketplace platform connecting farmers to share practical knowledge, trade produce, and chat in real time.',
    problem:
      'Local farmers lacked a dedicated digital hub to exchange field techniques, announce harvests, and communicate directly with buyers across regions.',
    solution:
      'Collaborated on a full-stack community platform combining a fast Next.js frontend with a Flask REST API, PostgreSQL, custom file storage, JWT auth, and Socket.io real-time messaging.',
    highlights: [
      'Dedicated feed for agricultural tutorials, produce listings, and community Q&A',
      'Real-time chat and live notifications powered by Socket.io',
      'Secure JWT authentication with custom media upload handling',
      'Multi-service deployment across Vercel, Render, and Railway',
    ],
    tech: ['Next.js', 'Python', 'Flask', 'PostgreSQL', 'Socket.io', 'JWT', 'Tailwind'],
    coverImage: '/images/tantsaha/tantsaha1.png',
    images: ['/images/tantsaha/tantsaha1.png'],
    demoUrl: 'https://tantsaha.vercel.app',
    githubUrl: 'https://github.com/Andry030',
    featured: true,
    cardRotation: 2.5,
    floatDuration: 6,
  },
  {
    slug: 'cavamad',
    codeName: 'Cavamad',
    name: 'Cavamad Inventory',
    role: 'Full-Stack Developer',
    type: 'Team',
    status: 'wip',
    year: '2025',
    summary:
      'Inventory and stock management platform for private enterprise operations built with clean NestJS architecture and RBAC.',
    problem:
      'Manual stock tracking caused inventory drift, slow auditing, and unclear access boundaries across warehouse staff and administrators.',
    solution:
      'Implemented a modular NestJS API following Domain-Driven Design paired with a Next.js admin console, PostgreSQL, role-based access control, and OTP email validation.',
    highlights: [
      'Clean DDD-inspired backend modules in NestJS',
      'Role-based access control (RBAC) and JWT session guards',
      'OTP verification email flow for sensitive admin actions',
      'Team delivery coordinated via GitHub Actions, Git, and Trello',
    ],
    tech: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind', 'JWT', 'Docker'],
    coverImage: '/images/cavamad/cavamad1.png',
    images: ['/images/cavamad/cavamad1.png'],
    githubUrl: 'https://github.com/Andry030',
    featured: false,
  },
  {
    slug: 'recipe-gen',
    codeName: 'Formula_gen',
    name: 'Feed Formula Generator',
    role: 'Full-Stack Developer',
    type: 'Solo',
    status: 'wip',
    year: '2025',
    summary:
      'Linear programming optimizer that generates cost-efficient animal feed formulas using Symfony and a Python FastAPI solver.',
    problem:
      'Balancing protein, energy, mineral constraints, and ingredient costs manually is error-prone and expensive for small agricultural producers.',
    solution:
      'Combined a DDD-structured Symfony backend and Vue.js UI with a dedicated Python FastAPI linear programming microservice to compute optimal rations in milliseconds.',
    highlights: [
      'Hybrid architecture: Symfony core API + Python optimization solver',
      'Constraint-driven linear programming for cost vs. nutrition targets',
      'Admin interface for managing raw ingredients and nutrient profiles',
      'JWT-secured endpoints and OTP email notifications',
    ],
    tech: ['Symfony', 'Python', 'FastAPI', 'Vue.js', 'PostgreSQL', 'Tailwind', 'Docker'],
    coverImage: '/images/recipe-gen/recipe-gen1.png',
    images: ['/images/recipe-gen/recipe-gen1.png', '/images/recipe-gen/recipe-gen2.png'],
    githubUrl: 'https://github.com/Andry030',
    featured: false,
  },
  {
    slug: 'iris-classifier',
    codeName: 'Iris_ml',
    name: 'Iris Flower Classifier',
    role: 'Full-Stack Developer',
    type: 'Solo',
    status: 'deployed',
    year: '2024',
    summary:
      'Interactive machine learning web demo classifying Iris species using a Decision Tree model served through FastAPI.',
    problem:
      'Making introductory ML classification models tangible and easy to test directly in the browser without local Python setup.',
    solution:
      'Trained a Decision Tree classifier in Python, exposed real-time predictions via FastAPI, and built a clean responsive frontend deployed on Render.',
    highlights: [
      'Trained Decision Tree model with instant inference endpoint',
      'Clean measurement input form with live class prediction',
      'Container-ready deployment hosted on Render',
    ],
    tech: ['Python', 'FastAPI', 'JavaScript', 'HTML5', 'CSS3'],
    coverImage: '/images/iris/iris2.png',
    images: ['/images/iris/iris2.png', '/images/iris/iris1.png'],
    demoUrl: 'https://iris-fastapi-s2mi.onrender.com/',
    githubUrl: 'https://github.com/Andry030/Iris-Flower-Classification-using-Decision-Tree-with-Python.git',
    featured: false,
  },
];

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    illustration: '/assets/aistudio/Web_development_artwork_199c98ba.png',
    description: 'Accessible, fast, component-driven interfaces with crisp typography and smooth motion.',
  },
  {
    id: 'backend',
    label: 'Backend Development',
    illustration: '/assets/aistudio/Web_development_artwork_199c98ba.png',
    description: 'Clean REST APIs, authentication systems (JWT, 2FA, OTP), and modular domain services.',
  },
  {
    id: 'databases',
    label: 'Databases',
    illustration: '/assets/aistudio/Web_development_artwork_199c98ba.png',
    description: 'Relational data modeling, indexing, migrations, and query tuning for production workloads.',
  },
  {
    id: 'devops',
    label: 'DevOps & Tools',
    illustration: '/assets/aistudio/Web_development_artwork_199c98ba.png',
    description: 'Linux VPS administration, reverse proxies, SSL automation, Docker, and GitHub Actions CI/CD.',
  },
  {
    id: 'design',
    label: 'UI & Design',
    illustration: '/assets/aistudio/Web_development_artwork_199c98ba.png',
    description: 'Wireframing, design tokens, interactive prototypes, and visual hierarchy built for clarity.',
  },
];

export const TOOLKITS: ToolkitItem[] = [
  // Frontend
  { name: 'Next.js', category: 'frontend', color: '#E2E8F0', short: 'N', level: 'Advanced' },
  { name: 'Angular', category: 'frontend', color: '#DD0031', short: 'A', level: 'Intermediate' },
  { name: 'Vue.js', category: 'frontend', color: '#42B883', short: 'V', level: 'Intermediate' },
  { name: 'React.js', category: 'frontend', color: '#61DAFB', short: 'R', level: 'Advanced' },
  { name: 'JavaScript', category: 'frontend', color: '#F7DF1E', short: 'JS', level: 'Advanced' },
  { name: 'TypeScript', category: 'frontend', color: '#3178C6', short: 'TS', level: 'Advanced' },
  { name: 'HTML 5', category: 'frontend', color: '#E34F26', short: '5', level: 'Advanced' },
  { name: 'CSS 3', category: 'frontend', color: '#1572B6', short: '3', level: 'Advanced' },
  { name: 'Tailwind CSS', category: 'frontend', color: '#38BDF8', short: 'TW', level: 'Advanced' },
  // Backend
  { name: 'Node.js', category: 'backend', color: '#5FA04E', short: 'Nd', level: 'Advanced' },
  { name: 'NestJS', category: 'backend', color: '#E0234E', short: 'Ne', level: 'Advanced' },
  { name: 'Express.js', category: 'backend', color: '#94A3B8', short: 'Ex', level: 'Intermediate' },
  { name: 'Flask', category: 'backend', color: '#CBD5E1', short: 'Fl', level: 'Advanced' },
  { name: 'FastAPI', category: 'backend', color: '#009688', short: 'FA', level: 'Intermediate' },
  { name: 'Symfony', category: 'backend', color: '#A3B2C7', short: 'Sf', level: 'Intermediate' },
  { name: 'PHP', category: 'backend', color: '#777BB4', short: 'HP', level: 'Intermediate' },
  { name: 'Socket.io', category: 'backend', color: '#F59E0B', short: 'IO', level: 'Intermediate' },
  // Databases
  { name: 'PostgreSQL', category: 'databases', color: '#4169E1', short: 'PG', level: 'Advanced' },
  { name: 'MySQL', category: 'databases', color: '#00758F', short: 'My', level: 'Intermediate' },
  { name: 'SQLite', category: 'databases', color: '#38BDF8', short: 'SL', level: 'Intermediate' },
  { name: 'Sequelize', category: 'databases', color: '#52B0E7', short: 'Sq', level: 'Intermediate' },
  { name: 'pgAdmin 4', category: 'databases', color: '#326690', short: 'pA', level: 'Intermediate' },
  { name: 'Firestore', category: 'databases', color: '#F58A4B', short: 'FS', level: 'Working' },
  // DevOps & Tools
  { name: 'Linux', category: 'devops', color: '#FCC624', short: 'Lx', level: 'Intermediate' },
  { name: 'Docker', category: 'devops', color: '#2496ED', short: 'Dk', level: 'Intermediate' },
  { name: 'Git & GitHub', category: 'devops', color: '#F05032', short: 'Gt', level: 'Advanced' },
  { name: 'GitHub Actions', category: 'devops', color: '#2088FF', short: 'CI', level: 'Intermediate' },
  { name: 'PM2', category: 'devops', color: '#2B037A', short: 'PM', level: 'Intermediate' },
  { name: 'Apache / Nginx', category: 'devops', color: '#D22128', short: 'Nx', level: 'Intermediate' },
  { name: 'Certbot SSL', category: 'devops', color: '#10B981', short: 'SL', level: 'Intermediate' },
  { name: 'Bash', category: 'devops', color: '#4EAA25', short: '$_', level: 'Basic' },
  // Design
  { name: 'Figma', category: 'design', color: '#F24E1E', short: 'Fg', level: 'Intermediate' },
  { name: 'Canva', category: 'design', color: '#00C4CC', short: 'Cv', level: 'Intermediate' },
  { name: 'LucidChart', category: 'design', color: '#F96B13', short: 'LC', level: 'Intermediate' },
  { name: 'Design Tokens', category: 'design', color: '#F58A4B', short: 'DT', level: 'Advanced' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uni-amoron-i-mania',
    degree: 'License in Software Engineering',
    institution: "Université d'Amorin'i Mania",
    location: 'Fandriana Campus, Madagascar',
    period: '2023 — 2026',
    description:
      'Focused on software architecture, relational databases, RESTful API engineering, web development, and Linux systems.',
    emblem: 'university',
  },
  {
    id: 'baccalaureat-d',
    degree: 'Baccalaureate Series D (Sciences)',
    institution: 'Lycée Privé Adventiste Julien Ramamonjisoa',
    location: 'Sambaina (UAZ Campus), Madagascar',
    period: '2022 — 2023',
    description:
      'Strong foundation in mathematics, physics, and analytical problem solving that sparked my path into software engineering.',
    emblem: 'school',
  },
];

export const INTERESTS = [
  { title: 'Linux Tinkering', desc: 'Arch, Fedora, Ubuntu VPS — exploring system internals and shell workflows.' },
  { title: 'Backend Architecture', desc: 'Clean REST APIs, DDD modules, JWT/OTP auth, and reliable deployments.' },
  { title: 'Gaming', desc: 'Strategy, simulation (ETS2), and story-driven worlds for focus and fun.' },
  { title: 'UI & Motion Craft', desc: 'Designing responsive interfaces with crisp typography and tactile feedback.' },
  { title: 'Music & Audio', desc: 'Listening while coding deep into the night to stay in the flow.' },
  { title: 'Side Projects', desc: 'Personal developer tools, knowledge wikis, and automation experiments.' },
];

export const SPOKEN_LANGUAGES = [
  { name: 'Malagasy', level: 'Native', pct: 100 },
  { name: 'French', level: 'Fluent (Written & Spoken)', pct: 90 },
  { name: 'English', level: 'Professional / Technical', pct: 78 },
];

export const BLOG_CATEGORIES = [
  'Architecture',
  'Frontend',
  'Backend',
  'DevOps',
  'Linux',
  'Notes',
];