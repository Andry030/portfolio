'use client';

import Link from 'next/link';
import { BookOpen, Clock, Eye, Pin, Tag } from 'lucide-react';
import type { Post } from '@/lib/types';
import TouchCard from '@/components/TouchCard';

export default function BlogCard({ post }: { post: Post }) {
  return (
    <TouchCard maxTilt={8} className="surface-card overflow-hidden flex flex-col h-full">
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
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted mb-2">
            {post.pinned && (
              <span className="inline-flex items-center gap-1 text-link font-bold">
                <Pin size={12} aria-hidden={true} />
                Pinned
              </span>
            )}
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} aria-hidden={true} />
              {post.readingTime} min
            </span>
            {post.status !== 'published' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="uppercase font-bold text-accent">
                  {post.status}
                </span>
              </>
            )}
          </div>

          <h3 className="font-mono font-semibold text-text group-hover:text-link transition-colors leading-snug" style={{ fontSize: 'var(--fs-h3)' }}>
            {post.title}
          </h3>

          <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3 flex-1">
            {post.excerpt}
          </p>

          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
              <Tag size={12} aria-hidden={true} className="shrink-0" />
              {post.tags.slice(0, 3).map((t) => (
                <span key={t}>#{t}</span>
              ))}
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-mono text-muted">
            <span>
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Eye size={14} aria-hidden={true} />
                {post.views ?? 0}
              </span>
              <span className="inline-flex items-center gap-1 text-link font-semibold">
                <BookOpen size={14} aria-hidden={true} />
                read
              </span>
            </div>
          </div>
        </div>
      </Link>
    </TouchCard>
  );
}
