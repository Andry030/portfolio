'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, History, RotateCcw } from 'lucide-react';
import { db } from '@/lib/db';
import type { Post, Revision } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import Footer from '@/components/Footer';

interface DiffLine {
  type: 'same' | 'added' | 'removed';
  text: string;
}

function computeSimpleDiff(beforeText: string, afterText: string): DiffLine[] {
  const a = beforeText.split('\n');
  const b = afterText.split('\n');
  const result: DiffLine[] = [];
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i++) {
    const left = a[i];
    const right = b[i];
    if (left === right) {
      if (left !== undefined) result.push({ type: 'same', text: left });
    } else {
      if (left !== undefined) result.push({ type: 'removed', text: left });
      if (right !== undefined) result.push({ type: 'added', text: right });
    }
  }
  return result;
}

export default function PostHistoryPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug ?? '';
  const { isOwner } = useAuthUser();

  const [post, setPost] = useState<Post | undefined>(undefined);
  const [revisions, setRevisions] = useState<Revision[]>([]);
  const [selectedId, setSelectedId] = useState('');

  useEffect(() => {
    const found = db.getPostBySlug(slug, true);
    setPost(found);
    if (found) {
      const revs = db.getRevisions(found.id);
      setRevisions(revs);
      if (revs.length > 0) setSelectedId(revs[0].id);
    }
  }, [slug]);

  const selectedIndex = revisions.findIndex((r) => r.id === selectedId);
  const selectedRev = selectedIndex >= 0 ? revisions[selectedIndex] : undefined;
  const previousRev = selectedIndex >= 0 ? revisions[selectedIndex + 1] : undefined;

  const diffLines = useMemo(() => {
    if (!selectedRev) return [];
    return computeSimpleDiff(previousRev?.content ?? '', selectedRev.content);
  }, [previousRev, selectedRev]);

  const handleRestore = (revId: string) => {
    if (!post) return;
    db.restoreRevision(post.id, revId);
    router.push(`/blog/${post.slug}`);
  };

  if (!post) {
    return (
      <>
        <main className="flex-1 max-w-4xl mx-auto w-full px-5 pt-32 pb-20 text-center">
          <p className="font-mono text-base text-text">Article not found.</p>
          <Link href="/blog" className="mt-4 inline-block font-mono text-sm text-link underline">
            Back to blog
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-muted hover:text-link mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to article</span>
        </Link>

        <h1 className="font-mono text-2xl sm:text-3xl font-bold text-text flex items-center gap-2.5">
          <History className="w-6 h-6 text-accent" />
          <span>Revision History</span>
        </h1>
        <p className="mt-2 text-sm text-muted">
          Showing changes for <strong className="text-text">{post.title}</strong> ({revisions.length} revision{revisions.length === 1 ? '' : 's'}).
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Revision List */}
          <div className="lg:col-span-4 space-y-2.5">
            {revisions.map((rev, idx) => {
              const active = rev.id === selectedId;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setSelectedId(rev.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    active
                      ? 'bg-surface-2 border-accent'
                      : 'surface-card hover:border-accent/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold text-text">
                      {idx === 0 ? 'Latest' : `Rev #${revisions.length - idx}`}
                    </span>
                    <span className="text-muted">
                      {new Date(rev.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    {rev.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Diff Viewer */}
          <div className="lg:col-span-8 surface-card rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-surface-2 border-b border-border flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono">
                <p className="font-bold text-text">{selectedRev?.summary}</p>
                <p className="text-muted">
                  {selectedRev
                    ? new Date(selectedRev.createdAt).toLocaleString('en-US')
                    : ''}
                </p>
              </div>
              {isOwner && selectedRev && selectedIndex > 0 && (
                <button
                  type="button"
                  onClick={() => handleRestore(selectedRev.id)}
                  className="accent-btn inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-lg text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore this version</span>
                </button>
              )}
            </div>

            <div className="p-4 overflow-x-auto bg-[var(--code-bg)] text-[var(--code-fg)] font-mono text-xs leading-relaxed">
              {diffLines.map((line, i) => (
                <div
                  key={i}
                  className={`px-3 py-0.5 whitespace-pre-wrap break-words rounded-sm ${
                    line.type === 'added'
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : line.type === 'removed'
                        ? 'bg-red-500/20 text-red-200 line-through'
                        : 'text-slate-300'
                  }`}
                >
                  <span className="inline-block w-5 select-none opacity-60">
                    {line.type === 'added' ? '+' : line.type === 'removed' ? '−' : ' '}
                  </span>
                  {line.text || ' '}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
