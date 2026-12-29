import type { ComponentType } from 'react';
import {
  SiAngular,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGithubactions,
  SiGnubash,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiPhp,
  SiPm2,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiSequelize,
  SiSocketdotio,
  SiSqlite,
  SiSymfony,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
  SiApache,
} from 'react-icons/si';
import {
  FaBootstrap,
  FaCss3Alt,
  FaDocker,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaLinux,
  FaNodeJs,
} from 'react-icons/fa6';
import type { ToolkitCategoryId } from '@/lib/types';

export interface TechEntry {
  id: string;
  label: string;
  Icon: ComponentType<{ size?: number; style?: React.CSSProperties; className?: string; 'aria-hidden'?: boolean }>;
  color: string;
  category: ToolkitCategoryId;
  level?: string;
}

export const TECH_MAP: Record<string, TechEntry> = {
  // Frontend
  nextjs: {
    id: 'nextjs',
    label: 'Next.js',
    Icon: SiNextdotjs,
    color: 'currentColor',
    category: 'frontend',
    level: 'Advanced',
  },
  angular: {
    id: 'angular',
    label: 'Angular',
    Icon: SiAngular,
    color: '#DD0031',
    category: 'frontend',
    level: 'Intermediate',
  },
  vue: {
    id: 'vue',
    label: 'Vue.js',
    Icon: SiVuedotjs,
    color: '#4FC08D',
    category: 'frontend',
    level: 'Intermediate',
  },
  react: {
    id: 'react',
    label: 'React',
    Icon: SiReact,
    color: '#61DAFB',
    category: 'frontend',
    level: 'Advanced',
  },
  javascript: {
    id: 'javascript',
    label: 'JavaScript',
    Icon: SiJavascript,
    color: '#F7DF1E',
    category: 'frontend',
    level: 'Advanced',
  },
  typescript: {
    id: 'typescript',
    label: 'TypeScript',
    Icon: SiTypescript,
    color: '#3178C6',
    category: 'frontend',
    level: 'Advanced',
  },
  html5: {
    id: 'html5',
    label: 'HTML5',
    Icon: FaHtml5,
    color: '#E34F26',
    category: 'frontend',
    level: 'Advanced',
  },
  css3: {
    id: 'css3',
    label: 'CSS3',
    Icon: FaCss3Alt,
    color: '#1572B2',
    category: 'frontend',
    level: 'Advanced',
  },
  tailwind: {
    id: 'tailwind',
    label: 'Tailwind CSS',
    Icon: SiTailwindcss,
    color: '#06B6D4',
    category: 'frontend',
    level: 'Advanced',
  },
  bootstrap: {
    id: 'bootstrap',
    label: 'Bootstrap',
    Icon: FaBootstrap,
    color: '#7952B3',
    category: 'frontend',
    level: 'Intermediate',
  },

  // Backend
  nodejs: {
    id: 'nodejs',
    label: 'Node.js',
    Icon: FaNodeJs,
    color: '#5FA04E',
    category: 'backend',
    level: 'Advanced',
  },
  express: {
    id: 'express',
    label: 'Express',
    Icon: SiExpress,
    color: 'currentColor',
    category: 'backend',
    level: 'Intermediate',
  },
  nestjs: {
    id: 'nestjs',
    label: 'Nest.js',
    Icon: SiNestjs,
    color: '#E0234E',
    category: 'backend',
    level: 'Advanced',
  },
  prisma: {
    id: 'prisma',
    label: 'Prisma',
    Icon: SiPrisma,
    color: 'currentColor',
    category: 'backend',
    level: 'Intermediate',
  },
  flask: {
    id: 'flask',
    label: 'Flask',
    Icon: SiFlask,
    color: 'currentColor',
    category: 'backend',
    level: 'Advanced',
  },
  fastapi: {
    id: 'fastapi',
    label: 'FastAPI',
    Icon: SiFastapi,
    color: '#009688',
    category: 'backend',
    level: 'Intermediate',
  },
  symfony: {
    id: 'symfony',
    label: 'Symfony',
    Icon: SiSymfony,
    color: 'currentColor',
    category: 'backend',
    level: 'Intermediate',
  },
  php: {
    id: 'php',
    label: 'PHP',
    Icon: SiPhp,
    color: '#777BB4',
    category: 'backend',
    level: 'Intermediate',
  },
  socketio: {
    id: 'socketio',
    label: 'Socket.io',
    Icon: SiSocketdotio,
    color: 'currentColor',
    category: 'backend',
    level: 'Intermediate',
  },

  // Databases
  postgresql: {
    id: 'postgresql',
    label: 'PostgreSQL',
    Icon: SiPostgresql,
    color: '#4169E1',
    category: 'databases',
    level: 'Advanced',
  },
  mongodb: {
    id: 'mongodb',
    label: 'MongoDB',
    Icon: SiMongodb,
    color: '#47A248',
    category: 'databases',
    level: 'Intermediate',
  },
  mysql: {
    id: 'mysql',
    label: 'MySQL',
    Icon: SiMysql,
    color: '#4479A1',
    category: 'databases',
    level: 'Intermediate',
  },
  redis: {
    id: 'redis',
    label: 'Redis',
    Icon: SiRedis,
    color: '#DC382D',
    category: 'databases',
    level: 'Working',
  },
  sqlite: {
    id: 'sqlite',
    label: 'SQLite',
    Icon: SiSqlite,
    color: '#06B6D4',
    category: 'databases',
    level: 'Intermediate',
  },
  sequelize: {
    id: 'sequelize',
    label: 'Sequelize',
    Icon: SiSequelize,
    color: '#52B0E7',
    category: 'databases',
    level: 'Intermediate',
  },
  firestore: {
    id: 'firestore',
    label: 'Firestore',
    Icon: SiFirebase,
    color: '#FF8C4B',
    category: 'databases',
    level: 'Working',
  },

  // DevOps & tools
  docker: {
    id: 'docker',
    label: 'Docker',
    Icon: FaDocker,
    color: '#2496ED',
    category: 'devops',
    level: 'Intermediate',
  },
  git: {
    id: 'git',
    label: 'Git',
    Icon: FaGitAlt,
    color: '#F05032',
    category: 'devops',
    level: 'Advanced',
  },
  github: {
    id: 'github',
    label: 'GitHub',
    Icon: FaGithub,
    color: 'currentColor',
    category: 'devops',
    level: 'Advanced',
  },
  linux: {
    id: 'linux',
    label: 'Linux',
    Icon: FaLinux,
    color: '#FCC624',
    category: 'devops',
    level: 'Intermediate',
  },
  vercel: {
    id: 'vercel',
    label: 'Vercel',
    Icon: SiVercel,
    color: 'currentColor',
    category: 'devops',
    level: 'Intermediate',
  },
  githubactions: {
    id: 'githubactions',
    label: 'GitHub Actions',
    Icon: SiGithubactions,
    color: '#2088FF',
    category: 'devops',
    level: 'Intermediate',
  },
  nginx: {
    id: 'nginx',
    label: 'Nginx',
    Icon: SiNginx,
    color: '#009639',
    category: 'devops',
    level: 'Intermediate',
  },
  apache: {
    id: 'apache',
    label: 'Apache',
    Icon: SiApache,
    color: '#D22128',
    category: 'devops',
    level: 'Intermediate',
  },
  pm2: {
    id: 'pm2',
    label: 'PM2',
    Icon: SiPm2,
    color: 'currentColor',
    category: 'devops',
    level: 'Intermediate',
  },
  bash: {
    id: 'bash',
    label: 'Bash',
    Icon: SiGnubash,
    color: '#4EAA25',
    category: 'devops',
    level: 'Basic',
  },

  // UI & design
  figma: {
    id: 'figma',
    label: 'Figma',
    Icon: FaFigma,
    color: '#F24E1E',
    category: 'design',
    level: 'Intermediate',
  },
};

export const TECH_ALIAS: Record<string, string> = {
  'Next.js': 'nextjs',
  'next.js': 'nextjs',
  Angular: 'angular',
  'Vue.js': 'vue',
  Vue: 'vue',
  'React.js': 'react',
  React: 'react',
  'React Native': 'react',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'HTML 5': 'html5',
  HTML5: 'html5',
  'CSS 3': 'css3',
  CSS3: 'css3',
  'Tailwind CSS': 'tailwind',
  Tailwind: 'tailwind',
  Bootstrap: 'bootstrap',
  'Node.js': 'nodejs',
  'Express.js': 'express',
  Express: 'express',
  NestJS: 'nestjs',
  'Nest.js': 'nestjs',
  Prisma: 'prisma',
  Flask: 'flask',
  FastAPI: 'fastapi',
  Symfony: 'symfony',
  PHP: 'php',
  'Socket.io': 'socketio',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  MySQL: 'mysql',
  Redis: 'redis',
  SQLite: 'sqlite',
  Sequelize: 'sequelize',
  Firestore: 'firestore',
  Docker: 'docker',
  Git: 'git',
  GitHub: 'github',
  Linux: 'linux',
  Vercel: 'vercel',
  'GitHub Actions': 'githubactions',
  Nginx: 'nginx',
  Apache: 'apache',
  PM2: 'pm2',
  Bash: 'bash',
  Figma: 'figma',
};

export const TOOLKIT_IDS: Record<ToolkitCategoryId, string[]> = {
  frontend: [
    'nextjs',
    'angular',
    'vue',
    'react',
    'javascript',
    'typescript',
    'html5',
    'css3',
    'tailwind',
    'bootstrap',
  ],
  backend: ['nodejs', 'express', 'nestjs', 'prisma'],
  databases: ['postgresql', 'mongodb', 'mysql', 'redis'],
  devops: ['docker', 'git', 'github', 'linux', 'vercel', 'githubactions', 'nginx'],
  design: ['figma'],
};

export const MARQUEE_TECH_IDS = [
  'react',
  'vue',
  'nodejs',
  'express',
  'nestjs',
  'angular',
  'nextjs',
];

export function resolveTechEntry(idOrName: string): TechEntry | undefined {
  const key = idOrName.toLowerCase();
  if (TECH_MAP[key]) return TECH_MAP[key];
  const alias = TECH_ALIAS[idOrName];
  return alias ? TECH_MAP[alias] : undefined;
}

interface TechIconProps {
  id: string;
  size?: number;
  showLabel?: boolean;
  className?: string;
}

export default function TechIcon({
  id,
  size = 20,
  showLabel = false,
  className = '',
}: TechIconProps) {
  const entry = resolveTechEntry(id);
  if (!entry) return null;
  const { Icon, label, color } = entry;

  return (
    <span
      className={`inline-flex items-center gap-2 ${className}`}
      title={label}
    >
      <Icon
        size={size}
        style={{ color }}
        className="shrink-0"
        aria-hidden={true}
      />
      {showLabel ? (
        <span className="font-mono text-small font-medium text-text">{label}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </span>
  );
}
