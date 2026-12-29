'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Tag } from 'lucide-react';
import { db } from '@/lib/db';
import type { Post } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import BlogCard from '@/components/blog/BlogCard';
import Footer from '@/components/Footer';

export default function BlogTagPage() {
  const params = useParams<{ tag: string }>();
  const rawTag = decodeURIComponent(params?.tag ?? '').toLowerCase();
  const { isOwner } = useAuthUser();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(db.getAllPosts(isOwner).filter((p) => p.tags.includes(rawTag)));
  }, [isOwner, rawTag]);

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-muted hover:text-link mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to wiki</span>
        </Link>

        <h1 className="font-mono text-2xl sm:text-3xl font-bold text-text flex items-center gap-2">
          <Tag size={26} aria-hidden={true} className="text-accent" />
          <span>{rawTag}</span>
        </h1>
        <p className="mt-2 text-sm text-muted">
          {posts.length} article{posts.length === 1 ? '' : 's'} tagged with #{rawTag}.
        </p>

        {posts.length === 0 ? (
          <div className="mt-10 surface-card rounded-2xl p-10 text-center">
            <p className="font-mono text-sm text-muted">No articles found for this tag.</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
