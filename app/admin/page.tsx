'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Copy,
  Download,
  Edit3,
  Eye,
  FilePlus2,
  History,
  Lock,
  LogOut,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { db } from '@/lib/db';
import type { Post, PostStatus } from '@/lib/types';
import { useAuthUser } from '@/hooks/useIsTouch';
import SectionTitle from '@/components/SectionTitle';
import Footer from '@/components/Footer';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isOwner, ready } = useAuthUser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState<'all' | PostStatus>('all');
  const [query, setQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const refresh = () => setPosts(db.getAllPosts(true));

  useEffect(() => {
    refresh();
    window.addEventListener('andry-wiki-change', refresh);
    return () => window.removeEventListener('andry-wiki-change', refresh);
  }, []);

  const stats = useMemo(() => {
    const published = posts.filter((p) => p.status === 'published').length;
    const drafts = posts.filter((p) => p.status === 'draft').length;
    const scheduled = posts.filter((p) => p.status === 'scheduled').length;
    const totalViews = posts.reduce((sum, p) => sum + (p.views ?? 0), 0);
    return { total: posts.length, published, drafts, scheduled, totalViews };
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const okStatus = filter === 'all' || p.status === filter;
      const okQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q));
      return okStatus && okQuery;
    });
  }, [filter, posts, query]);

  const handleExport = (post: Post) => {
    const md = db.exportPostAsMarkdown(post);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${post.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = db.parseImportedMarkdown(String(reader.result ?? ''));
      const saved = db.savePost(
        {
          title: parsed.title || 'Imported Note',
          slug: parsed.slug || `imported-${Date.now()}`,
          excerpt: parsed.excerpt || '',
          content: parsed.content || '',
          coverUrl: '',
          category: parsed.category || 'Notes',
          tags: parsed.tags || [],
          status: 'draft',
          publishedAt: new Date().toISOString(),
          pinned: Boolean(parsed.pinned),
        },
        `Imported from ${file.name}`
      );
      router.push(`/blog/${saved.slug}/edit`);
    };
    reader.readAsText(file);
  };

  if (!ready) {
    return (
      <main className="flex-1 max-w-4xl mx-auto px-5 pt-32 pb-20">
        <p className="font-mono text-sm text-muted">Checking access...</p>
      </main>
    );
  }

  if (!isOwner) {
    return (
      <>
        <main className="flex-1 max-w-lg mx-auto px-5 pt-32 pb-20 text-center">
          <div className="surface-card rounded-2xl p-8">
            <Lock className="w-8 h-8 text-accent mx-auto mb-3" />
            <h1 className="font-mono text-xl font-bold text-text">Owner dashboard</h1>
            <p className="mt-2 text-sm text-muted">
              Sign in as the owner to manage posts, drafts, and scheduled wiki notes.
            </p>
            <Link
              href="/login"
              className="mt-6 accent-btn inline-flex items-center min-h-[44px] px-6 rounded-xl text-sm"
            >
              Sign in
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionTitle
              prefix="admin"
              suffix=".wiki()"
              subtitle={`Signed in as ${user?.email}`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl border border-border bg-card font-mono text-xs font-semibold text-text hover:border-accent"
            >
              <Upload className="w-4 h-4" />
              <span>Import .md</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".md,.markdown,text/markdown"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImportFile(file);
                e.target.value = '';
              }}
            />

            <Link
              href="/blog/new"
              className="accent-btn inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl text-xs"
            >
              <FilePlus2 className="w-4 h-4" />
              <span>New post</span>
            </Link>

            <button
              type="button"
              onClick={() => void db.logout().then(() => router.push('/blog'))}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl border border-border bg-card font-mono text-xs text-muted hover:text-text"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Simple Stats Row */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Total Notes', value: stats.total },
            { label: 'Published', value: stats.published },
            { label: 'Drafts', value: stats.drafts },
            { label: 'Scheduled', value: stats.scheduled },
            { label: 'Total Views', value: stats.totalViews },
          ].map((stat) => (
            <div key={stat.label} className="surface-card rounded-xl p-4">
              <p className="font-mono text-xs text-muted">{stat.label}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-text tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filter & Search */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(['all', 'published', 'draft', 'scheduled'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`min-h-[40px] px-4 rounded-xl font-mono text-xs font-semibold capitalize whitespace-nowrap border transition-colors ${
                  filter === st
                    ? 'bg-accent border-accent text-on-accent'
                    : 'bg-card border-border text-muted hover:text-text'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter articles..."
              className="w-full min-h-[42px] pl-9 pr-4 rounded-xl bg-card border border-border text-sm text-text focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Articles Table */}
        <div className="mt-6 surface-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-surface-2 border-b border-border font-mono text-xs text-muted">
                <tr>
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4 text-right">Views</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filtered.map((post) => (
                  <tr key={post.id} className="hover:bg-surface-2 transition-colors">
                    <td className="py-3.5 px-4 min-w-[220px]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-mono font-semibold text-text hover:text-link"
                      >
                        {post.title}
                      </Link>
                      <p className="text-xs font-mono text-muted mt-0.5">
                        /blog/{post.slug}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs capitalize text-muted">
                      {post.status}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-muted">
                      {post.category}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-text">
                      {post.views ?? 0}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/blog/${post.slug}`}
                          aria-label="View post"
                          title="View"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-surface-2 text-muted hover:text-text"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/blog/${post.slug}/edit`}
                          aria-label="Edit post"
                          title="Edit"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-surface-2 text-muted hover:text-link"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/blog/${post.slug}/history`}
                          aria-label="View revision history"
                          title="History"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-surface-2 text-muted hover:text-text"
                        >
                          <History className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            db.duplicatePost(post.id);
                            refresh();
                          }}
                          aria-label="Duplicate post"
                          title="Duplicate"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-surface-2 text-muted hover:text-text"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleExport(post)}
                          aria-label="Export Markdown"
                          title="Export .md"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-surface-2 text-muted hover:text-text"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(post.id)}
                          aria-label="Delete post"
                          title="Delete"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-red-500/15 text-muted hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Inline Delete Confirmation Dialog */}
      {confirmDeleteId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm deletion"
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div className="surface-card rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h2 className="font-mono text-lg font-bold text-text">Delete this article?</h2>
            <p className="text-sm text-muted">
              This action removes the article and its revision history from local storage.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="min-h-[40px] px-4 rounded-lg border border-border font-mono text-xs text-text"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  db.deletePost(confirmDeleteId);
                  setConfirmDeleteId(null);
                  refresh();
                }}
                className="min-h-[40px] px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
