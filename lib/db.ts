import type { AuthUser, Post, PostStatus, Revision, WikiLink } from './types';
import { SEED_POSTS, SEED_REVISIONS } from './seed-posts';

/**
 * Abstract persistence layer (`lib/db.ts`).
 * Currently backed by `localStorage` so the entire portfolio wiki, auth flow,
 * revision history, and backlinks work immediately out of the box.
 *
 * To swap in Firebase (Auth + Firestore + Storage), replace the internal
 * storage helpers below with Firestore collection calls and Firebase Auth.
 */

const STORAGE_KEYS = {
  posts: 'andry_wiki_posts_v1',
  revisions: 'andry_wiki_revisions_v1',
  user: 'andry_wiki_user_v1',
  draftPrefix: 'andry_wiki_draft_',
};

const OWNER_EMAIL = 'andrianaivonoe403@gmail.com';
const DEMO_PASSCODE = 'andry-admin';

function nowIso() {
  return new Date().toISOString();
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function extractWikiLinks(content: string): string[] {
  const regex = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  const targets = new Set<string>();
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content)) !== null) {
    targets.add(slugify(match[1].trim()));
  }
  return Array.from(targets);
}

/**
 * Converts `[[Title]]` and `[[Title|Label]]` into standard Markdown links
 * targeting `/blog/<slug>` so react-markdown renders them cleanly and we can
 * flag missing wiki pages in orange/red.
 */
export function preprocessWikiMarkdown(
  content: string,
  existingSlugs: Set<string>
): string {
  const withWikiLinks = content.replace(
    /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_, rawTarget: string, rawLabel?: string) => {
      const target = rawTarget.trim();
      const label = (rawLabel ?? target).trim();
      const slug = slugify(target);
      const exists = existingSlugs.has(slug);
      return `[${label}](/blog/${slug}${exists ? '' : '?missing=1&title=' + encodeURIComponent(target)})`;
    }
  );
  return withWikiLinks;
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readPostsRaw(): Post[] {
  if (!isBrowser()) return SEED_POSTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.posts);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(SEED_POSTS));
      return SEED_POSTS;
    }
    return JSON.parse(raw) as Post[];
  } catch {
    return SEED_POSTS;
  }
}

function writePostsRaw(posts: Post[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
}

function readRevisionsRaw(): Revision[] {
  if (!isBrowser()) return SEED_REVISIONS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.revisions);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEYS.revisions, JSON.stringify(SEED_REVISIONS));
      return SEED_REVISIONS;
    }
    return JSON.parse(raw) as Revision[];
  } catch {
    return SEED_REVISIONS;
  }
}

function writeRevisionsRaw(revs: Revision[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEYS.revisions, JSON.stringify(revs));
}

export const db = {
  // ── Auth ──
  getCurrentUser(): AuthUser | null {
    if (!isBrowser()) return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.user);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  },

  async login(email: string, password: string): Promise<{ user?: AuthUser; error?: string }> {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !password) {
      return { error: 'Please enter both email and password.' };
    }
    if (trimmed !== OWNER_EMAIL || password !== DEMO_PASSCODE) {
      return {
        error: `Invalid credentials. For local demo access, use ${OWNER_EMAIL} / ${DEMO_PASSCODE}.`,
      };
    }
    const user: AuthUser = {
      id: 'owner-andry',
      email: OWNER_EMAIL,
      name: 'Andrianaivo Noé',
      role: 'owner',
    };
    if (isBrowser()) {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      window.dispatchEvent(new Event('andry-auth-change'));
    }
    return { user };
  },

  async logout(): Promise<void> {
    if (!isBrowser()) return;
    window.localStorage.removeItem(STORAGE_KEYS.user);
    window.dispatchEvent(new Event('andry-auth-change'));
  },

  // ── Posts ──
  getAllPosts(includeNonPublished = false): Post[] {
    const posts = readPostsRaw();
    const filtered = includeNonPublished
      ? posts
      : posts.filter((p) => p.status === 'published');
    return [...filtered].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  },

  getPostBySlug(slug: string, includeNonPublished = false): Post | undefined {
    const posts = readPostsRaw();
    const found = posts.find((p) => p.slug === slug);
    if (!found) return undefined;
    if (!includeNonPublished && found.status !== 'published') return undefined;
    return found;
  },

  getPostById(id: string): Post | undefined {
    return readPostsRaw().find((p) => p.id === id);
  },

  getChildPosts(parentId: string, includeNonPublished = false): Post[] {
    return this.getAllPosts(includeNonPublished).filter((p) => p.parentId === parentId);
  },

  getAllTags(includeNonPublished = false): { tag: string; count: number }[] {
    const counts = new Map<string, number>();
    for (const p of this.getAllPosts(includeNonPublished)) {
      for (const t of p.tags) {
        const key = t.toLowerCase();
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  },

  getAllLinks(): WikiLink[] {
    const posts = readPostsRaw();
    const links: WikiLink[] = [];
    for (const post of posts) {
      for (const toSlug of extractWikiLinks(post.content)) {
        links.push({ fromId: post.id, toSlug });
      }
    }
    return links;
  },

  getBacklinks(slug: string, includeNonPublished = false): Post[] {
    const posts = this.getAllPosts(includeNonPublished);
    return posts.filter(
      (p) => p.slug !== slug && extractWikiLinks(p.content).includes(slug)
    );
  },

  getRelatedPosts(post: Post, limit = 3): Post[] {
    const published = this.getAllPosts(false).filter((p) => p.id !== post.id);
    const scored = published.map((candidate) => {
      let score = 0;
      if (candidate.category === post.category) score += 2;
      for (const tag of candidate.tags) {
        if (post.tags.includes(tag)) score += 3;
      }
      return { candidate, score };
    });
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.candidate);
  },

  incrementViews(slug: string): number {
    const posts = readPostsRaw();
    const idx = posts.findIndex((p) => p.slug === slug);
    if (idx === -1) return 0;
    posts[idx] = { ...posts[idx], views: (posts[idx].views ?? 0) + 1 };
    writePostsRaw(posts);
    return posts[idx].views;
  },

  savePost(
    data: {
      id?: string;
      slug: string;
      title: string;
      excerpt: string;
      content: string;
      coverUrl: string;
      category: string;
      tags: string[];
      parentId?: string;
      status: PostStatus;
      publishedAt: string;
      pinned: boolean;
      infobox?: Post['infobox'];
    },
    revisionSummary: string
  ): Post {
    const posts = readPostsRaw();
    const now = nowIso();
    const cleanSlug = slugify(data.slug || data.title) || `post-${Date.now()}`;
    const readingTime = estimateReadingTime(data.content);

    let saved: Post;
    if (data.id) {
      const idx = posts.findIndex((p) => p.id === data.id);
      if (idx === -1) throw new Error('Post not found');
      saved = {
        ...posts[idx],
        ...data,
        slug: cleanSlug,
        readingTime,
        updatedAt: now,
      };
      posts[idx] = saved;
    } else {
      saved = {
        id: `post-${Date.now()}`,
        slug: cleanSlug,
        title: data.title.trim() || 'Untitled Note',
        excerpt: data.excerpt.trim(),
        content: data.content,
        coverUrl: data.coverUrl,
        category: data.category || 'Notes',
        tags: data.tags.map((t) => t.trim().toLowerCase()).filter(Boolean),
        parentId: data.parentId || undefined,
        status: data.status,
        publishedAt: data.publishedAt || now,
        pinned: data.pinned,
        createdAt: now,
        updatedAt: now,
        readingTime,
        views: 0,
        infobox: data.infobox,
      };
      posts.unshift(saved);
    }

    writePostsRaw(posts);

    const revisions = readRevisionsRaw();
    revisions.unshift({
      id: `rev-${Date.now()}`,
      postId: saved.id,
      title: saved.title,
      content: saved.content,
      summary: revisionSummary.trim() || (data.id ? 'Updated article' : 'Initial version'),
      createdAt: now,
    });
    writeRevisionsRaw(revisions);

    if (isBrowser()) {
      window.dispatchEvent(new Event('andry-wiki-change'));
    }
    return saved;
  },

  duplicatePost(id: string): Post | null {
    const orig = this.getPostById(id);
    if (!orig) return null;
    return this.savePost(
      {
        title: `${orig.title} (Copy)`,
        slug: `${orig.slug}-copy-${Date.now().toString().slice(-4)}`,
        excerpt: orig.excerpt,
        content: orig.content,
        coverUrl: orig.coverUrl,
        category: orig.category,
        tags: orig.tags,
        parentId: orig.parentId,
        status: 'draft',
        publishedAt: nowIso(),
        pinned: false,
        infobox: orig.infobox,
      },
      `Duplicated from "${orig.title}"`
    );
  },

  deletePost(id: string): void {
    const posts = readPostsRaw().filter((p) => p.id !== id);
    writePostsRaw(posts);
    const revisions = readRevisionsRaw().filter((r) => r.postId !== id);
    writeRevisionsRaw(revisions);
    if (isBrowser()) {
      window.dispatchEvent(new Event('andry-wiki-change'));
    }
  },

  // ── Revisions ──
  getRevisions(postId: string): Revision[] {
    return readRevisionsRaw()
      .filter((r) => r.postId === postId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  getRecentRevisions(limit = 20): (Revision & { postSlug?: string; postStatus?: PostStatus })[] {
    const posts = readPostsRaw();
    const map = new Map(posts.map((p) => [p.id, p]));
    return readRevisionsRaw()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .map((rev) => ({
        ...rev,
        postSlug: map.get(rev.postId)?.slug,
        postStatus: map.get(rev.postId)?.status,
      }))
      .filter((rev) => rev.postSlug)
      .slice(0, limit);
  },

  restoreRevision(postId: string, revisionId: string): Post | null {
    const rev = readRevisionsRaw().find((r) => r.id === revisionId && r.postId === postId);
    const post = this.getPostById(postId);
    if (!rev || !post) return null;
    return this.savePost(
      {
        id: post.id,
        slug: post.slug,
        title: rev.title || post.title,
        excerpt: post.excerpt,
        content: rev.content,
        coverUrl: post.coverUrl,
        category: post.category,
        tags: post.tags,
        parentId: post.parentId,
        status: post.status,
        publishedAt: post.publishedAt,
        pinned: post.pinned,
        infobox: post.infobox,
      },
      `Restored revision from ${new Date(rev.createdAt).toLocaleString('en-US')}`
    );
  },

  // ── Local Autosave Draft ──
  saveLocalDraft(key: string, payload: Record<string, unknown>) {
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.draftPrefix + key, JSON.stringify(payload));
    } catch {
      // Ignore quota errors cleanly
    }
  },

  loadLocalDraft(key: string): Record<string, unknown> | null {
    if (!isBrowser()) return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.draftPrefix + key);
      return raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  },

  clearLocalDraft(key: string) {
    if (!isBrowser()) return;
    window.localStorage.removeItem(STORAGE_KEYS.draftPrefix + key);
  },

  // ── Markdown Export / Import ──
  exportPostAsMarkdown(post: Post): string {
    const frontmatter = [
      '---',
      `title: "${post.title.replace(/"/g, '\\"')}"`,
      `slug: "${post.slug}"`,
      `excerpt: "${post.excerpt.replace(/"/g, '\\"')}"`,
      `category: "${post.category}"`,
      `tags: [${post.tags.map((t) => `"${t}"`).join(', ')}]`,
      `status: "${post.status}"`,
      `publishedAt: "${post.publishedAt}"`,
      `pinned: ${post.pinned}`,
      '---',
      '',
    ].join('\n');
    return frontmatter + post.content;
  },

  parseImportedMarkdown(raw: string): Partial<Post> {
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!fmMatch) {
      return {
        title: 'Imported Note',
        content: raw.trim(),
        tags: [],
        category: 'Notes',
      };
    }
    const metaText = fmMatch[1];
    const content = fmMatch[2].trim();
    const getVal = (key: string) => {
      const m = metaText.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
      return m ? m[1].trim().replace(/^["']|["']$/g, '') : undefined;
    };
    const rawTags = getVal('tags');
    const tags = rawTags
      ? rawTags
          .replace(/^\[|\]$/g, '')
          .split(',')
          .map((t) => t.trim().replace(/^["']|["']$/g, '').toLowerCase())
          .filter(Boolean)
      : [];
    const title = getVal('title') || 'Imported Note';
    return {
      title,
      slug: getVal('slug') || slugify(title),
      excerpt: getVal('excerpt') || '',
      category: getVal('category') || 'Notes',
      tags,
      pinned: getVal('pinned') === 'true',
      content,
    };
  },
};

export function getSeedPostsForServer(): Post[] {
  return SEED_POSTS;
}
