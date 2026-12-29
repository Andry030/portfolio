'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { db } from '@/lib/db';

export default function RandomBlogPage() {
  const router = useRouter();

  useEffect(() => {
    const published = db.getAllPosts(false);
    if (published.length === 0) {
      router.replace('/blog');
      return;
    }
    const pick = published[Math.floor(Math.random() * published.length)];
    router.replace(`/blog/${pick.slug}`);
  }, [router]);

  return (
    <main className="flex-1 flex items-center justify-center px-5 pt-28 pb-20">
      <p className="font-mono text-sm text-[var(--text-muted)]">
        Picking a random wiki note...
      </p>
    </main>
  );
}
