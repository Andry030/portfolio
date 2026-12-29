'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { db } from '@/lib/db';
import type { PostStatus, Revision } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import Footer from '@/components/Footer';

export default function RecentChangesPage() {
  const { isOwner } = useAuthUser();
  const [changes, setChanges] = useState<
    (Revision & { postSlug?: string; postStatus?: PostStatus })[]
  >([]);

  useEffect(() => {
    const all = db.getRecentRevisions(30);
    setChanges(isOwner ? all : all.filter((c) => c.postStatus === 'published'));
  }, [isOwner]);

  return (
    <>
      <main className="flex-1 max-w-4xl mx-auto w-full px-5 sm:px-8 pt-28 pb-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-muted hover:text-link mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to wiki</span>
        </Link>

        <h1 className="font-mono text-2xl sm:text-3xl font-bold text-text flex items-center gap-2.5">
          <Clock className="w-6 h-6 text-accent" />
          <span>Recent Changes</span>
        </h1>
        <p className="mt-2 text-sm text-muted">
          Chronological log of wiki edits and newly published notes.
        </p>

        <div className="mt-8 space-y-3">
          {changes.map((rev) => (
            <div key={rev.id} className="surface-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <Link
                  href={`/blog/${rev.postSlug}`}
                  className="font-mono text-sm sm:text-base font-bold text-link hover:underline"
                >
                  {rev.title}
                </Link>
                <p className="text-sm text-muted mt-1">{rev.summary}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0 font-mono text-xs text-muted">
                <span>
                  {new Date(rev.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <Link
                  href={`/blog/${rev.postSlug}/history`}
                  className="underline underline-offset-4 hover:text-link"
                >
                  diff
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
