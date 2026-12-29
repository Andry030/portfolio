'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  ListOrdered,
  Plus,
  Search,
  Shuffle,
  Shield,
  Tag,
} from 'lucide-react';
import { BLOG_CATEGORIES } from '@/lib/data';
import { db } from '@/lib/db';
import type { Post } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import SectionTitle from '@/components/SectionTitle';
import BlogCard from '@/components/blog/BlogCard';
import Logo from '@/components/Logo';
import Footer from '@/components/Footer';

const PAGE_SIZE = 6;

export default function BlogHomePage() {
  const { isOwner } = useAuthUser();
  const [posts, setPosts] = useState<Post[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');
  const [showIndex, setShowIndex] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const sync = () => setPosts(db.getAllPosts(isOwner));
    sync();
    window.addEventListener('andry-wiki-change', sync);
    return () => window.removeEventListener('andry-wiki-change', sync);
  }, [isOwner]);

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    posts.forEach((p) => p.tags.forEach((t) => map.set(t, (map.get(t) ?? 0) + 1)));
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = posts.filter((p) => {
      const okCat = category === 'All' || p.category === category;
      const okTag = !selectedTag || p.tags.includes(selectedTag);
      const okQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return okCat && okTag && okQuery;
    });

    if (sortBy === 'popular') {
      return [...list].sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
    }
    return [...list].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [category, posts, query, selectedTag, sortBy]);

  const alphabeticalGroups = useMemo(() => {
    const groups = new Map<string, Post[]>();
    [...posts]
      .sort((a, b) => a.title.localeCompare(b.title))
      .forEach((post) => {
        const letter = (post.title[0] ?? '#').toUpperCase();
        const arr = groups.get(letter) ?? [];
        arr.push(post);
        groups.set(letter, arr);
      });
    return Array.from(groups.entries());
  }, [posts]);

  const pinnedPost = !query && category === 'All' && !selectedTag
    ? filtered.find((p) => p.pinned)
    : undefined;
  const gridPosts = pinnedPost
    ? filtered.filter((p) => p.id !== pinnedPost.id)
    : filtered;
  const shownPosts = gridPosts.slice(0, visibleCount);

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <Logo size="md" className="mt-0.5 hidden sm:inline-flex" decorative />
            <SectionTitle
              prefix="andry"
              suffix=".wiki()"
              subtitle="A living engineering wiki — interconnected notes with [[wiki links]], backlinks, revision history, and practical guides."
            />
          </div>

          {/* Wiki quick links */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/blog/recent"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-border bg-card font-mono text-xs text-text hover:border-accent transition-colors"
            >
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>Recent changes</span>
            </Link>
            <Link
              href="/blog/random"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-border bg-card font-mono text-xs text-text hover:border-accent transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5 text-accent" />
              <span>Random page</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowIndex((v) => !v)}
              aria-pressed={showIndex}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border font-mono text-xs transition-colors ${
                showIndex
                  ? 'border-accent bg-surface-2 text-link font-semibold'
                  : 'border-border bg-card text-text hover:border-accent'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              <span>A–Z Index</span>
            </button>
            {isOwner ? (
              <>
                <Link
                  href="/blog/new"
                  className="accent-btn inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>New post</span>
                </Link>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-border bg-card font-mono text-xs text-text hover:border-accent"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl border border-border bg-card font-mono text-xs text-muted hover:text-text"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Owner login</span>
              </Link>
            )}
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-lg">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Instant search (title, content, tags)..."
                aria-label="Search blog posts"
                className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-card border border-border text-sm text-text placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-surface-2 border border-border self-start">
              <button
                type="button"
                onClick={() => setSortBy('recent')}
                className={`min-h-[36px] px-3.5 rounded-lg font-mono text-xs font-semibold transition-colors ${
                  sortBy === 'recent'
                    ? 'bg-card text-text shadow-token'
                    : 'text-muted'
                }`}
              >
                Recent
              </button>
              <button
                type="button"
                onClick={() => setSortBy('popular')}
                className={`min-h-[36px] px-3.5 rounded-lg font-mono text-xs font-semibold transition-colors ${
                  sortBy === 'popular'
                    ? 'bg-card text-text shadow-token'
                    : 'text-muted'
                }`}
              >
                Popular
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {['All', ...BLOG_CATEGORIES].map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[40px] px-4 rounded-xl font-mono text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                    active
                      ? 'bg-accent border-accent text-on-accent'
                      : 'bg-card border-border text-muted hover:border-accent hover:text-text'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Popular tags links */}
          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1 text-muted">
                <Tag size={14} aria-hidden={true} />
                Tags:
              </span>
              {selectedTag && (
                <button
                  type="button"
                  onClick={() => setSelectedTag('')}
                  className="text-link font-bold underline underline-offset-4"
                >
                  Clear (#{selectedTag})
                </button>
              )}
              {tags.slice(0, 10).map(([tag, count]) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                  className={`hover:text-link transition-colors ${
                    selectedTag === tag
                      ? 'text-link font-bold underline underline-offset-4'
                      : 'text-muted'
                  }`}
                >
                  #{tag} ({count})
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Alphabetical Index view */}
        {showIndex && (
          <section className="mt-8 surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-mono text-lg font-bold text-text mb-5">
              Alphabetical Wiki Index
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {alphabeticalGroups.map(([letter, items]) => (
                <div key={letter}>
                  <h3 className="font-mono text-base font-bold text-link pb-1 border-b border-border mb-2">
                    {letter}
                  </h3>
                  <ul className="space-y-1.5 text-sm">
                    {items.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/blog/${p.slug}`}
                          className="text-text hover:text-link hover:underline transition-colors"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Pinned spotlight */}
        {pinnedPost && (
          <section className="mt-10">
            <Link
              href={`/blog/${pinnedPost.slug}`}
              className="surface-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 group hover:border-accent transition-colors"
            >
              {pinnedPost.coverUrl && (
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto bg-surface-2 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pinnedPost.coverUrl}
                    alt={pinnedPost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <p className="font-mono text-xs text-link font-bold mb-2">
                  Pinned Article · {pinnedPost.category} · {pinnedPost.readingTime} min read
                </p>
                <h2 className="font-mono text-xl sm:text-2xl font-bold text-text group-hover:text-link transition-colors leading-snug">
                  {pinnedPost.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {pinnedPost.excerpt}
                </p>
              </div>
            </Link>
          </section>
        )}

        {/* Article Grid */}
        {shownPosts.length === 0 && !pinnedPost ? (
          <div className="mt-12 surface-card rounded-2xl p-12 text-center">
            <p className="font-mono text-base text-text">No matching articles found.</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shownPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {gridPosts.length > visibleCount && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
              className="inline-flex items-center min-h-[44px] px-7 rounded-xl border border-border bg-card font-mono text-sm font-semibold text-text hover:border-accent transition-colors"
            >
              Load more articles
            </button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
