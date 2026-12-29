export type ProjectCategory = 'fullstack' | 'backend' | 'frontend' | 'mobile-ai';

export interface ProjectItem {
  slug: string;
  codeName: string; // e.g. My_roadmap
  name: string;
  role: string;
  type: 'Solo' | 'Team';
  status: 'deployed' | 'wip' | 'open-source';
  year: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  tech: string[];
  coverImage: string;
  images: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  cardRotation?: number;
  floatDuration?: number;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  emblem: 'university' | 'school';
}

export interface ToolkitItem {
  name: string;
  category: ToolkitCategoryId;
  color: string;
  short: string;
  level: string;
}

export type ToolkitCategoryId =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'devops'
  | 'design';

export interface ToolkitCategory {
  id: ToolkitCategoryId;
  label: string;
  illustration: string;
  description: string;
}

export type PostStatus = 'draft' | 'published' | 'scheduled';

export interface PostInfobox {
  title?: string;
  rows: { label: string; value: string }[];
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  category: string;
  tags: string[];
  parentId?: string;
  status: PostStatus;
  publishedAt: string; // ISO string
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
  readingTime: number;
  views: number;
  infobox?: PostInfobox;
}

export interface Revision {
  id: string;
  postId: string;
  content: string;
  title: string;
  summary: string;
  createdAt: string;
}

export interface WikiLink {
  fromId: string;
  toSlug: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'owner';
}
