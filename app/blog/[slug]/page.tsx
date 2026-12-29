'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Pencil,
  Eye,
  FilePlus2,
  History,
  Link2,
  Share2,
  Check,
} from 'lucide-react';
import { db, slugify } from '@/lib/db';
import type { Post } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import WikiMarkdown from '@/components/blog/WikiMarkdown';
import BlogCard from '@/components/blog/BlogCard';
import Footer from '@/components/Footer';

interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function BlogArticleInner() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const slug = params?.slug ?? '';
  const { isOwner } = useAuthUser();

  const [post, setPost] = useState<Post | undefined>(undefined);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [views, setViews] = useState(0);
  const [activeHeading, setActiveHeading] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    const list = db.getAllPosts(isOwner);
    setAllPosts(list);
    const found = db.getPostBySlug(slug, isOwner);
    setPost(found);
    if (found) {
      setViews(db.incrementViews(slug));
    }
    setLoaded(true);
  }, [slug, isOwner]);

  const headings = useMemo<TocHeading[]>(() => {
    if (!post) return [];
    const lines = post.content.split('\n');
    const items: TocHeading[] = [];
    for (const line of lines) {
      const m = line.match(/^(#{2,3})\s+(.+)$/);
      if (m) {
        const text = m[2].trim();
        items.push({
          level: m[1].length as 2 | 3,
          text,
          id: slugify(text),
        });
      }
    }
    return items;
  }, [post]);

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveHeading(visible.target.id);
      },
      { rootMargin: '-90px 0px -65% 0px' }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  const existingSlugs = useMemo(() => new Set(allPosts.map((p) => p.slug)), [allPosts]);

  const backlinks = useMemo(
    () => (post ? db.getBacklinks(post.slug, isOwner) : []),
    [post, isOwner]
  );

  const childPosts = useMemo(
    () => (post ? db.getChildPosts(post.id, isOwner) : []),
    [post, isOwner]
  );

  const parentPost = useMemo(
    () => (post?.parentId ? db.getPostById(post.parentId) : undefined),
    [post]
  );

  const relatedPosts = useMemo(
    () => (post ? db.getRelatedPosts(post, 3) : []),
    [post]
  );

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  if (!loaded) {
    return (
      <main className="flex-1 max-w-4xl mx-auto w-full px-5 pt-32 pb-20">
        <p className="font-mono text-sm text-muted">Loading note...</p>
      </main>
    );
  }

  // Missing wiki page prompt (when clicking an orange/red [[Wiki Link]])
  if (!post) {
    const requestedTitle = searchParams?.get('title') || slug.replace(/-/g, ' ');
    return (
      <>
        <main className="flex-1 max-w-2xl mx-auto w-full px-5 pt-32 pb-24 text-center">
          <div className="terminal-card rounded-2xl p-8 sm:p-10">
            <p className="font-mono text-xs text-link mb-2">
              $ cat /wiki/{slug}.md
            </p>
            <h1 className="font-mono text-xl sm:text-2xl font-bold text-text">
              This wiki page does not exist yet
            </h1>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              No article was found for <strong className="text-text">{requestedTitle}</strong>.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {isOwner ? (
                <Link
                  href={`/blog/new?title=${encodeURIComponent(requestedTitle)}`}
                  className="accent-btn inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl text-sm"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>Create this page</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="accent-btn inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl text-sm"
                >
                  <span>Owner login to create</span>
                </Link>
              )}
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl border border-border bg-card font-mono text-sm text-text"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to wiki</span>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted mb-6"
        >
          <Link href="/blog" className="hover:text-link transition-colors">
            andry.wiki()
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>{post.category}</span>
          {parentPost && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link
                href={`/blog/${parentPost.slug}`}
                className="hover:text-link transition-colors"
              >
                {parentPost.title}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-text font-semibold truncate">{post.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Article Column (<= 70ch comfortable reading width) */}
          <article className="lg:col-span-8 min-w-0">
            <header className="pb-6 mb-8 border-b border-border">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-muted mb-3">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readingTime} min read
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Eye className="w-3.5 h-3.5" />
                  {views} views
                </span>
              </div>

              <h1
                className="font-mono font-bold text-text leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 2.55rem)' }}
              >
                {post.title}
              </h1>

              <p className="mt-3 text-base text-muted leading-relaxed max-w-[68ch]">
                {post.excerpt}
              </p>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-border bg-card font-mono text-xs text-text hover:border-accent transition-colors"
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </>
                  )}
                </button>
                <Link
                  href={`/blog/${post.slug}/history`}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-border bg-card font-mono text-xs text-text hover:border-accent transition-colors"
                >
                  <History className="w-3.5 h-3.5" />
                  <span>History</span>
                </Link>
                {isOwner && (
                  <Link
                    href={`/blog/${post.slug}/edit`}
                    className="accent-btn inline-flex items-center gap-1.5 min-h-[40px] px-4 text-xs"
                  >
                    <Pencil size={14} aria-hidden={true} />
                    <span>Edit</span>
                  </Link>
                )}
              </div>
            </header>

            {post.coverUrl && (
              <div className="mb-8 rounded-2xl overflow-hidden border border-border surface-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverUrl}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[420px] object-cover object-top"
                />
              </div>
            )}

            <WikiMarkdown content={post.content} existingSlugs={existingSlugs} />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-muted">Tags:</span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog/tag/${encodeURIComponent(tag)}`}
                    className="text-link hover:underline"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Child Pages */}
            {childPosts.length > 0 && (
              <section className="mt-8 surface-card rounded-xl p-5">
                <h2 className="font-mono text-sm font-bold text-text mb-3">
                  Sub-pages
                </h2>
                <ul className="space-y-1.5 text-sm">
                  {childPosts.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/blog/${c.slug}`}
                        className="text-link hover:underline"
                      >
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Backlinks */}
            <section className="mt-8 terminal-card rounded-xl p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-mono text-sm font-bold text-text mb-3">
                <Link2 className="w-4 h-4 text-accent" />
                <span>Pages that link here ({backlinks.length})</span>
              </h2>
              {backlinks.length === 0 ? (
                <p className="text-xs font-mono text-muted">
                  No other wiki pages reference this note yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {backlinks.map((bl) => (
                    <li key={bl.id} className="text-sm">
                      <Link
                        href={`/blog/${bl.slug}`}
                        className="font-mono text-link hover:underline font-semibold"
                      >
                        [[{bl.title}]]
                      </Link>
                      <span className="text-xs text-muted block mt-0.5">
                        {bl.excerpt}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </article>

          {/* Right Sidebar: Infobox + Sticky Table of Contents */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {post.infobox && (
              <div className="surface-card rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 bg-surface-2 border-b border-border font-mono text-xs font-bold text-text">
                  {post.infobox.title || 'Info'}
                </div>
                <dl className="divide-y divide-[var(--border)] text-xs">
                  {post.infobox.rows.map((row) => (
                    <div key={row.label} className="px-4 py-2.5 flex justify-between gap-3">
                      <dt className="font-mono text-muted">{row.label}</dt>
                      <dd className="font-mono font-semibold text-text text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {headings.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="surface-card rounded-xl p-5"
              >
                <p className="font-mono text-xs font-bold text-text mb-3">
                  On this page
                </p>
                <ul className="space-y-2 text-xs font-mono">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? 'pl-3' : ''}>
                      <a
                        href={`#${h.id}`}
                        className={`block transition-colors ${
                          activeHeading === h.id
                            ? 'text-link font-bold'
                            : 'text-muted hover:text-text'
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-10 border-t border-border">
            <h2 className="font-mono text-xl font-bold text-text mb-6">
              Related notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <BlogCard key={rel.id} post={rel} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function BlogArticlePage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 max-w-4xl mx-auto w-full px-5 pt-32 pb-20">
          <p className="font-mono text-sm text-muted">Loading note...</p>
        </main>
      }
    >
      <BlogArticleInner />
    </Suspense>
  );
}
