import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/lib/data';
import { SEED_POSTS } from '@/lib/seed-posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://andry.ink';
  const staticPages = ['', '/projects', '/about', '/blog', '/blog/recent', '/contact'];

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((proj) => ({
    url: `${base}/projects/${proj.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const blogEntries: MetadataRoute.Sitemap = SEED_POSTS
    .filter((p) => p.status === 'published')
    .map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  return [...staticEntries, ...projectEntries, ...blogEntries];
}
