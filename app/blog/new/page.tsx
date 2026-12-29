'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import { useAuthUser } from '@/hooks/useIsTouch';
import MarkdownEditor from '@/components/blog/MarkdownEditor';

function NewBlogPostInner() {
  const { isOwner, ready } = useAuthUser();
  const searchParams = useSearchParams();
  const initialTitle = searchParams?.get('title') ?? '';

  if (!ready) {
    return (
      <main className="flex-1 max-w-2xl mx-auto px-5 pt-32 pb-20">
        <p className="font-mono text-sm text-muted">Checking access...</p>
      </main>
    );
  }

  if (!isOwner) {
    return (
      <main className="flex-1 max-w-lg mx-auto px-5 pt-32 pb-20 text-center">
        <div className="surface-card rounded-2xl p-8">
          <Lock className="w-8 h-8 text-accent mx-auto mb-3" />
          <h1 className="font-mono text-xl font-bold text-text">Owner access required</h1>
          <p className="mt-2 text-sm text-muted">
            Sign in as the portfolio owner to create or edit wiki articles.
          </p>
          <Link
            href="/login"
            className="mt-6 accent-btn inline-flex items-center min-h-[44px] px-6 rounded-xl text-sm"
          >
            Go to login
          </Link>
        </div>
      </main>
    );
  }

  return <MarkdownEditor initialTitle={initialTitle} />;
}

export default function NewBlogPostPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 max-w-2xl mx-auto px-5 pt-32 pb-20">
          <p className="font-mono text-sm text-muted">Loading editor...</p>
        </main>
      }
    >
      <NewBlogPostInner />
    </Suspense>
  );
}
