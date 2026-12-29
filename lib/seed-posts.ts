import type { Post, Revision } from './types';

export const SEED_POSTS: Post[] = [
  {
    id: 'post-nextjs-nestjs-architecture',
    slug: 'clean-architecture-nextjs-nestjs',
    title: 'Clean Architecture with Next.js & NestJS',
    excerpt:
      'How I structure full-stack TypeScript projects with modular NestJS domains, strict DTO validation, and a lean Next.js frontend.',
    category: 'Architecture',
    tags: ['nextjs', 'nestjs', 'typescript', 'architecture'],
    status: 'published',
    pinned: true,
    publishedAt: '2026-02-14T09:00:00.000Z',
    createdAt: '2026-02-14T08:00:00.000Z',
    updatedAt: '2026-02-18T11:30:00.000Z',
    coverUrl: '/images/roadmap/roadmap1.png',
    readingTime: 4,
    views: 184,
    infobox: {
      title: 'Architecture Note',
      rows: [
        { label: 'Stack', value: 'Next.js · NestJS' },
        { label: 'Database', value: 'PostgreSQL' },
        { label: 'Auth', value: 'JWT + OTP' },
        { label: 'Status', value: 'Evergreen' },
      ],
    },
    content: `# Clean Architecture with Next.js & NestJS

When building projects like **My Roadmap** or **Cavamad**, separating business rules from framework plumbing keeps the codebase readable long after the first sprint.

> [!NOTE]
> This note connects directly with [[JWT and OTP Authentication]] and [[Deploying Node Apps on Ubuntu VPS]].

## Folder Structure

I keep the backend organized by domain feature instead of dumping every controller in one folder:

\`\`\`text
src/
  modules/
    auth/
    users/
    inventory/
  common/
    guards/
    filters/
\`\`\`

## Minimal Service Boundary

\`\`\`ts
export class CreateItemDto {
  name!: string;
  quantity!: number;
}

export interface InventoryRepository {
  save(item: CreateItemDto): Promise<{ id: string }>;
}
\`\`\`

## Checklist Before Shipping

- [x] Validate every incoming payload with DTOs
- [x] Keep database queries inside repository layers
- [ ] Add automated integration tests for critical flows

## Related Reading

See also [[PostgreSQL Indexing Basics]] and a planned note on [[GraphQL vs REST Tradeoffs]].`,
  },
  {
    id: 'post-jwt-otp-auth',
    slug: 'jwt-and-otp-authentication',
    title: 'JWT and OTP Authentication',
    excerpt:
      'Practical security patterns for combining short-lived JWT access tokens with email OTP verification and rate limiting.',
    category: 'Backend',
    tags: ['security', 'jwt', 'auth', 'backend'],
    parentId: 'post-nextjs-nestjs-architecture',
    status: 'published',
    pinned: false,
    publishedAt: '2026-02-02T10:15:00.000Z',
    createdAt: '2026-02-02T09:00:00.000Z',
    updatedAt: '2026-02-05T14:20:00.000Z',
    coverUrl: '/images/cavamad/cavamad1.png',
    readingTime: 3,
    views: 142,
    content: `# JWT and OTP Authentication

Stateless authentication scales nicely for REST APIs, as long as token lifetimes, revocation, and verification steps are handled carefully.

> [!TIP]
> Always store OTP codes hashed in your database with a short expiration window (5–10 minutes) and rate limit verification attempts.

## Flow Overview

| Step | Action | Security Measure |
| --- | --- | --- |
| 1 | Sign up | Hash password with Argon2 / bcrypt |
| 2 | Issue OTP | 6-digit random code, expires in 10 min |
| 3 | Verify OTP | Max 5 attempts per IP / email |
| 4 | Issue JWT | Short access TTL + HttpOnly refresh cookie |

## Pairing with Architecture

This pattern powers the auth layer discussed in [[Clean Architecture with Next.js & NestJS]]. For hosting details and SSL setup, read [[Deploying Node Apps on Ubuntu VPS]].`,
  },
  {
    id: 'post-ubuntu-vps-deploy',
    slug: 'deploying-node-apps-on-ubuntu-vps',
    title: 'Deploying Node Apps on Ubuntu VPS',
    excerpt:
      'My lean production checklist for shipping Next.js and NestJS apps on a Linux VPS with PM2, reverse proxy, UFW, and Certbot SSL.',
    category: 'DevOps',
    tags: ['linux', 'devops', 'vps', 'docker'],
    status: 'published',
    pinned: false,
    publishedAt: '2026-01-21T16:00:00.000Z',
    createdAt: '2026-01-21T15:00:00.000Z',
    updatedAt: '2026-01-25T10:00:00.000Z',
    coverUrl: '/images/tantsaha/tantsaha1.png',
    readingTime: 4,
    views: 215,
    infobox: {
      title: 'Server Profile',
      rows: [
        { label: 'OS', value: 'Ubuntu 24.04 LTS' },
        { label: 'Process', value: 'PM2 / Docker' },
        { label: 'Firewall', value: 'UFW (22, 80, 443)' },
        { label: 'TLS', value: "Certbot Let's Encrypt" },
      ],
    },
    content: `# Deploying Node Apps on Ubuntu VPS

Shipping directly on a small Linux VPS teaches you how HTTP, DNS, TLS, and processes actually behave in production.

## 1. Lock Down the Firewall

\`\`\`bash
sudo ufw default deny incoming
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
\`\`\`

## 2. Keep the App Alive with PM2

\`\`\`bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
\`\`\`

> [!WARNING]
> Never commit \`.env\` files to Git or expose database ports directly to \`0.0.0.0\`.

## Connected Notes

I run these servers alongside [[PostgreSQL Indexing Basics]] and the architecture described in [[Clean Architecture with Next.js & NestJS]].`,
  },
  {
    id: 'post-postgres-indexing',
    slug: 'postgresql-indexing-basics',
    title: 'PostgreSQL Indexing Basics',
    excerpt:
      'Understanding B-Tree vs. GIN indexes, EXPLAIN ANALYZE output, and how to speed up slow dashboard queries cleanly.',
    category: 'Backend',
    tags: ['postgresql', 'sql', 'performance'],
    status: 'published',
    pinned: false,
    publishedAt: '2026-01-10T11:00:00.000Z',
    createdAt: '2026-01-10T10:00:00.000Z',
    updatedAt: '2026-01-10T11:00:00.000Z',
    coverUrl: '/images/xpens/xpens2.PNG',
    readingTime: 3,
    views: 98,
    content: `# PostgreSQL Indexing Basics

When a dashboard like **Xpens** starts filtering thousands of transactions by date and category, missing indexes quickly show up in query latency.

## Inspecting Query Plans

\`\`\`sql
EXPLAIN ANALYZE
SELECT id, amount, created_at
FROM transactions
WHERE user_id = 'u_123'
ORDER BY created_at DESC
LIMIT 20;
\`\`\`

A composite B-Tree index on \`(user_id, created_at DESC)\` turns a full table scan into a fast index scan.

## Quick Rules

- Index foreign keys used in joins.
- Prefer composite indexes matching your \`WHERE\` + \`ORDER BY\` order.
- Avoid over-indexing write-heavy tables.

Back to [[Clean Architecture with Next.js & NestJS]].`,
  },
  {
    id: 'post-draft-motion-craft',
    slug: 'tactile-motion-design-notes',
    title: 'Tactile Motion Design Notes (Draft)',
    excerpt:
      'Work-in-progress guide on tuning Framer Motion springs, respecting prefers-reduced-motion, and keeping animations compositor-only.',
    category: 'Frontend',
    tags: ['motion', 'ui', 'accessibility'],
    status: 'draft',
    pinned: false,
    publishedAt: '2026-03-01T12:00:00.000Z',
    createdAt: '2026-02-20T09:30:00.000Z',
    updatedAt: '2026-02-22T15:10:00.000Z',
    coverUrl: '/images/recipe-gen/recipe-gen1.png',
    readingTime: 2,
    views: 0,
    content: `# Tactile Motion Design Notes

Draft notes for tuning interactive springs:

- Small interactive elements: \`stiffness: 260, damping: 20\`
- Heavy polaroid cards: \`stiffness: 80, damping: 14\`
- Always animate only \`transform\`, \`opacity\`, and \`filter\`.

Need to link this from [[Clean Architecture with Next.js & NestJS]] once published.`,
  },
  {
    id: 'post-scheduled-arch-linux',
    slug: 'arch-linux-minimal-dev-setup',
    title: 'My Minimal Linux Dev Setup',
    excerpt:
      'Scheduled walkthrough covering my terminal configuration, shell aliases, fonts, and lightweight Docker workflow on Linux.',
    category: 'Linux',
    tags: ['linux', 'productivity', 'terminal'],
    status: 'scheduled',
    pinned: false,
    publishedAt: '2027-01-15T09:00:00.000Z',
    createdAt: '2026-02-25T12:00:00.000Z',
    updatedAt: '2026-02-25T12:00:00.000Z',
    coverUrl: '/images/iris/iris2.png',
    readingTime: 2,
    views: 0,
    content: `# My Minimal Linux Dev Setup

This scheduled post will share my daily Linux setup, JetBrains Mono terminal config, and Docker aliases.

Related: [[Deploying Node Apps on Ubuntu VPS]].`,
  },
];

export const SEED_REVISIONS: Revision[] = [
  {
    id: 'rev-1',
    postId: 'post-nextjs-nestjs-architecture',
    title: 'Clean Architecture with Next.js & NestJS',
    summary: 'Initial architecture draft with folder structure',
    createdAt: '2026-02-14T08:00:00.000Z',
    content: `# Clean Architecture with Next.js & NestJS

Separating business rules from framework code keeps the repository clean.

## Folder Structure

\`\`\`text
src/
  modules/
    auth/
    users/
\`\`\`
`,
  },
  {
    id: 'rev-2',
    postId: 'post-nextjs-nestjs-architecture',
    title: 'Clean Architecture with Next.js & NestJS',
    summary: 'Added DTO example, shipping checklist, and wiki backlinks',
    createdAt: '2026-02-18T11:30:00.000Z',
    content: SEED_POSTS[0].content,
  },
  {
    id: 'rev-3',
    postId: 'post-jwt-otp-auth',
    title: 'JWT and OTP Authentication',
    summary: 'Published initial JWT + OTP security flow table',
    createdAt: '2026-02-05T14:20:00.000Z',
    content: SEED_POSTS[1].content,
  },
  {
    id: 'rev-4',
    postId: 'post-ubuntu-vps-deploy',
    title: 'Deploying Node Apps on Ubuntu VPS',
    summary: 'Added UFW and PM2 commands',
    createdAt: '2026-01-25T10:00:00.000Z',
    content: SEED_POSTS[2].content,
  },
];
