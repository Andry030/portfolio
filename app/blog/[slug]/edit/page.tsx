'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import { db } from '@/lib/db';
import type { Post } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import MarkdownEditor from '@/components/blog/MarkdownEditor';

export default function EditBlogPostPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const { isOwner, ready } = useAuthUser();
  const [post, setPost] = useState<Post | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPost(db.getPostBySlug(slug, true));
    setLoaded(true);
  }, [slug]);

  if (!ready || !loaded) {
    return (
      <main className="flex-1 max-w-2xl mx-auto px-5 pt-32 pb-20">
        <p className="font-mono text-sm text-muted">Loading editor...</p>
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
            Only the owner can edit articles.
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

  if (!post) {
    return (
      <main className="flex-1 max-w-lg mx-auto px-5 pt-32 pb-20 text-center">
        <p className="font-mono text-base text-text">Article not found.</p>
        <Link href="/blog" className="mt-4 inline-block font-mono text-sm text-link underline">
          Back to blog
        </Link>
      </main>
    );
  }

  return <MarkdownEditor existingPost={post} />;
}
