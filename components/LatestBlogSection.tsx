'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight } from 'lucide-react';
import { db } from '@/lib/db';
import type { Post } from '@/lib/types';
import SectionTitle from './SectionTitle';
import TouchCard from './TouchCard';

export default function LatestBlogSection() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(db.getAllPosts(false).slice(0, 3));
  }, []);

  return (
    <section id="blog" className="page-container pt-10 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionTitle
          prefix="andry"
          suffix=".wiki()"
          subtitle="Engineering notes, wiki guides, and lessons learned while building full-stack apps."
        />
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-link hover:text-accent transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open wiki</span>
          <ChevronRight size={18} aria-hidden={true} />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <TouchCard
            key={post.id}
            baseRotate={idx === 0 ? -1 : idx === 2 ? 1 : 0}
            maxTilt={10}
            className="surface-card overflow-hidden flex flex-col h-full"
          >
            <Link href={`/blog/${post.slug}`} className="flex flex-col h-full group">
              {post.coverUrl && (
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-surface-2 border-b border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.coverUrl}
                    alt={post.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2.5">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime} min read</span>
                </div>
                <h3 className="font-mono font-semibold text-text group-hover:text-link transition-colors leading-snug" style={{ fontSize: 'var(--fs-h3)' }}>
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-mono text-muted">
                  <span>
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 text-link font-semibold">
                    <BookOpen size={16} aria-hidden={true} />
                    read
                  </span>
                </div>
              </div>
            </Link>
          </TouchCard>
        ))}
      </div>
    </section>
  );
}
