'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Bold,
  Code2,
  Eye,
  Heading2,
  ImagePlus,
  Italic,
  Link2,
  List,
  Maximize2,
  Minimize2,
  Save,
  Table2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { BLOG_CATEGORIES } from '@/lib/data';
import { db, slugify } from '@/lib/db';
import type { Post, PostStatus } from '@/lib/types';
import WikiMarkdown from './WikiMarkdown';

const SLASH_COMMANDS = [
  { id: 'h2', label: 'Heading 2', snippet: '\n## Section Title\n' },
  { id: 'h3', label: 'Heading 3', snippet: '\n### Subsection Title\n' },
  { id: 'code', label: 'Code Block', snippet: '\n```ts\nconst greeting = "hello world";\n```\n' },
  { id: 'table', label: 'Table', snippet: '\n| Column A | Column B |\n| --- | --- |\n| Value 1 | Value 2 |\n' },
  { id: 'note', label: 'Note Callout', snippet: '\n> [!NOTE]\n> Write an important context note here.\n' },
  { id: 'tip', label: 'Tip Callout', snippet: '\n> [!TIP]\n> Share a practical shortcut or tip.\n' },
  { id: 'warn', label: 'Warning Callout', snippet: '\n> [!WARNING]\n> Flag a gotcha or edge case.\n' },
  { id: 'wiki', label: 'Wiki Link [[...]]', snippet: '[[Article Title]]' },
];

interface MarkdownEditorProps {
  existingPost?: Post;
  initialTitle?: string;
}

export default function MarkdownEditor({
  existingPost,
  initialTitle = '',
}: MarkdownEditorProps) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const draftKey = existingPost ? existingPost.id : 'new';

  const [title, setTitle] = useState(existingPost?.title ?? initialTitle);
  const [slug, setSlug] = useState(existingPost?.slug ?? (initialTitle ? slugify(initialTitle) : ''));
  const [slugEdited, setSlugEdited] = useState(Boolean(existingPost));
  const [excerpt, setExcerpt] = useState(existingPost?.excerpt ?? '');
  const [coverUrl, setCoverUrl] = useState(existingPost?.coverUrl ?? '');
  const [category, setCategory] = useState(existingPost?.category ?? BLOG_CATEGORIES[0]);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(existingPost?.tags ?? []);
  const [parentId, setParentId] = useState(existingPost?.parentId ?? '');
  const [status, setStatus] = useState<PostStatus>(existingPost?.status ?? 'draft');
  const [publishedAt, setPublishedAt] = useState(
    (existingPost?.publishedAt ?? new Date().toISOString()).slice(0, 16)
  );
  const [pinned, setPinned] = useState(existingPost?.pinned ?? false);
  const [content, setContent] = useState(
    existingPost?.content ??
      `# ${initialTitle || 'New Article'}\n\nStart writing in Markdown. Type \`/\` for quick commands, or link to another note using \`[[Clean Architecture with Next.js & NestJS]]\`.\n`
  );
  const [revisionSummary, setRevisionSummary] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'write' | 'preview'>('write');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState('');
  const [slashOpen, setSlashOpen] = useState(false);

  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [knownTags, setKnownTags] = useState<string[]>([]);

  useEffect(() => {
    const list = db.getAllPosts(true);
    setAllPosts(list.filter((p) => p.id !== existingPost?.id));
    setKnownTags(db.getAllTags(true).map((t) => t.tag));

    // Restore autosaved local draft if newer than existing
    const saved = db.loadLocalDraft(draftKey);
    if (saved && !existingPost && typeof saved.content === 'string') {
      if (saved.title && typeof saved.title === 'string') setTitle(saved.title);
      if (saved.content) setContent(saved.content);
    }
  }, [draftKey, existingPost]);

  // Auto-generate slug from title unless manually edited
  useEffect(() => {
    if (!slugEdited) {
      setSlug(slugify(title));
    }
  }, [title, slugEdited]);

  // Local autosave during typing
  useEffect(() => {
    if (!dirty) return;
    setSaveState('saving');
    const timer = window.setTimeout(() => {
      db.saveLocalDraft(draftKey, {
        title,
        slug,
        excerpt,
        content,
        category,
        tags,
        updatedAt: new Date().toISOString(),
      });
      setSaveState('saved');
    }, 650);
    return () => window.clearTimeout(timer);
  }, [category, content, dirty, draftKey, excerpt, slug, tags, title]);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  const existingSlugs = useMemo(
    () => new Set(allPosts.map((p) => p.slug).concat(slug ? [slug] : [])),
    [allPosts, slug]
  );

  const insertAtCursor = (snippet: string, wrapSelection = false) => {
    const el = textareaRef.current;
    if (!el) {
      setContent((prev) => prev + snippet);
      setDirty(true);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = content.slice(start, end);
    const nextText = wrapSelection && selected
      ? content.slice(0, start) + snippet.replace('TEXT', selected) + content.slice(end)
      : content.slice(0, start) + snippet.replace('TEXT', '') + content.slice(end);
    setContent(nextText);
    setDirty(true);
    window.setTimeout(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    }, 10);
  };

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      insertAtCursor(`\n![${file.name.replace(/\.[^.]+$/, '')}](${dataUrl})\n`);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLTextAreaElement>) => {
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      e.preventDefault();
      handleImageFile(file);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const item = Array.from(e.clipboardData.items).find((it) =>
      it.type.startsWith('image/')
    );
    const file = item?.getAsFile();
    if (file) {
      e.preventDefault();
      handleImageFile(file);
    }
  };

  const handleAddTag = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/^#/, '');
    if (clean && !tags.includes(clean)) {
      setTags((prev) => [...prev, clean]);
      setDirty(true);
    }
    setTagInput('');
  };

  const handleSave = (overrideStatus?: PostStatus) => {
    const targetStatus = overrideStatus ?? status;
    if (!title.trim()) {
      setError('Please enter an article title.');
      return;
    }
    if (!content.trim()) {
      setError('Article content cannot be empty.');
      return;
    }
    if (targetStatus === 'published' && !revisionSummary.trim()) {
      setError('Please add a brief revision summary before publishing (feeds the wiki history).');
      return;
    }

    setError('');
    const saved = db.savePost(
      {
        id: existingPost?.id,
        title: title.trim(),
        slug: slugify(slug || title),
        excerpt: excerpt.trim() || content.replace(/[#>*_`[\]()]/g, '').slice(0, 155).trim(),
        content,
        coverUrl: coverUrl.trim(),
        category,
        tags,
        parentId: parentId || undefined,
        status: targetStatus,
        publishedAt: new Date(publishedAt).toISOString(),
        pinned,
        infobox: existingPost?.infobox,
      },
      revisionSummary.trim() || (existingPost ? 'Saved draft update' : 'Initial draft')
    );

    db.clearLocalDraft(draftKey);
    setDirty(false);
    setSaveState('saved');
    router.push(`/blog/${saved.slug}`);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      handleSave();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      insertAtCursor('**TEXT**', true);
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'i') {
      e.preventDefault();
      insertAtCursor('*TEXT*', true);
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      insertAtCursor('[TEXT](https://)', true);
    } else if (e.key === 'Escape') {
      setSlashOpen(false);
    }
  };

  const tagSuggestions = knownTags
    .filter((t) => !tags.includes(t) && t.includes(tagInput.trim().toLowerCase()))
    .slice(0, 5);

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-[75] bg-bg p-4 sm:p-6 overflow-y-auto'
          : 'page-container w-full pt-24 pb-20'
      }
    >
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-border">
        <div className="flex items-center gap-3">
          <Link
            href={existingPost ? `/blog/${existingPost.slug}` : '/blog'}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-border bg-card font-mono text-xs text-muted hover:text-text"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
          <h1 className="font-mono text-lg sm:text-xl font-bold text-text">
            {existingPost ? 'edit.post()' : 'new.post()'}
          </h1>
          <span className="font-mono text-xs text-muted">
            {saveState === 'saving'
              ? 'Saving…'
              : saveState === 'saved'
                ? 'Saved locally'
                : dirty
                  ? 'Unsaved changes'
                  : ''}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFullscreen((v) => !v)}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-border bg-card font-mono text-xs text-text hover:border-accent"
          >
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{fullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSave('draft')}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg border border-border bg-card font-mono text-xs font-semibold text-text hover:border-accent"
          >
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            onClick={() => handleSave('published')}
            className="accent-btn inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-lg text-xs"
          >
            <span>Publish</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Metadata Grid */}
      <div className="mt-6 surface-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <label className="block font-mono text-xs text-muted mb-1">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setDirty(true);
            }}
            placeholder="Article title..."
            className="w-full min-h-[42px] px-3.5 rounded-lg bg-surface-2 border border-border text-sm font-semibold text-text focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-muted mb-1">
            Slug (URL)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value);
              setDirty(true);
            }}
            placeholder="article-slug"
            className="w-full min-h-[42px] px-3.5 rounded-lg bg-surface-2 border border-border font-mono text-xs text-text focus:border-accent focus:outline-none"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="block font-mono text-xs text-muted mb-1">
            Excerpt
          </label>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => {
              setExcerpt(e.target.value);
              setDirty(true);
            }}
            placeholder="Short summary for search cards and SEO..."
            className="w-full min-h-[42px] px-3.5 rounded-lg bg-surface-2 border border-border text-sm text-text focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-muted mb-1">
            Cover Image URL
          </label>
          <input
            type="text"
            value={coverUrl}
            onChange={(e) => {
              setCoverUrl(e.target.value);
              setDirty(true);
            }}
            placeholder="/images/roadmap/roadmap1.png"
            className="w-full min-h-[42px] px-3.5 rounded-lg bg-surface-2 border border-border font-mono text-xs text-text focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-muted mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setDirty(true);
            }}
            className="w-full min-h-[42px] px-3 rounded-lg bg-surface-2 border border-border text-sm text-text focus:border-accent focus:outline-none"
          >
            {BLOG_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-mono text-xs text-muted mb-1">
            Status &amp; Publish Date
          </label>
          <div className="flex gap-2">
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as PostStatus);
                setDirty(true);
              }}
              className="min-h-[42px] px-2.5 rounded-lg bg-surface-2 border border-border text-xs font-mono text-text"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="scheduled">Scheduled</option>
            </select>
            <input
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => {
                setPublishedAt(e.target.value);
                setDirty(true);
              }}
              className="flex-1 min-w-0 min-h-[42px] px-2 rounded-lg bg-surface-2 border border-border font-mono text-[11px] text-text"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-xs text-muted mb-1">
            Parent Wiki Page
          </label>
          <select
            value={parentId}
            onChange={(e) => {
              setParentId(e.target.value);
              setDirty(true);
            }}
            className="w-full min-h-[42px] px-3 rounded-lg bg-surface-2 border border-border text-sm text-text"
          >
            <option value="">None (top-level)</option>
            {allPosts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        {/* Tags with autocomplete */}
        <div className="md:col-span-2">
          <label className="block font-mono text-xs text-muted mb-1">
            Tags (press Enter)
          </label>
          <div className="flex flex-wrap items-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-lg bg-surface-2 border border-border">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTags((prev) => prev.filter((x) => x !== t));
                  setDirty(true);
                }}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-2 text-link font-mono text-xs font-semibold"
                title="Click to remove tag"
              >
                #{t} ×
              </button>
            ))}
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ',') {
                  e.preventDefault();
                  handleAddTag(tagInput);
                }
              }}
              placeholder="Add tag..."
              className="flex-1 min-w-[120px] bg-transparent text-xs font-mono text-text focus:outline-none"
            />
          </div>
          {tagInput && tagSuggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {tagSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAddTag(s)}
                  className="px-2 py-0.5 rounded border border-border bg-card font-mono text-[11px] text-muted hover:text-link"
                >
                  + #{s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Revision summary + Pin */}
        <div className="flex flex-col justify-between gap-2">
          <div>
            <label className="block font-mono text-xs text-muted mb-1">
              Revision Summary * (on publish)
            </label>
            <input
              type="text"
              value={revisionSummary}
              onChange={(e) => setRevisionSummary(e.target.value)}
              placeholder="e.g. Added Docker section & fixed links"
              className="w-full min-h-[38px] px-3 rounded-lg bg-surface-2 border border-border text-xs text-text focus:border-accent focus:outline-none"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-mono text-text cursor-pointer">
            <input
              type="checkbox"
              checked={pinned}
              onChange={(e) => {
                setPinned(e.target.checked);
                setDirty(true);
              }}
              className="accent-accent w-4 h-4"
            />
            <span>Pin article to top of /blog</span>
          </label>
        </div>
      </div>

      {/* Mobile Write / Preview toggle */}
      <div className="lg:hidden mt-6 inline-flex p-1 rounded-xl bg-surface-2 border border-border">
        <button
          type="button"
          onClick={() => setMobileTab('write')}
          className={`min-h-[40px] px-5 rounded-lg font-mono text-xs font-semibold ${
            mobileTab === 'write'
              ? 'bg-card text-text shadow-token'
              : 'text-muted'
          }`}
        >
          Write
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`min-h-[40px] px-5 rounded-lg font-mono text-xs font-semibold flex items-center gap-1.5 ${
            mobileTab === 'preview'
              ? 'bg-card text-text shadow-token'
              : 'text-muted'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </button>
      </div>

      {/* Side-by-side Editor & Live Preview */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Markdown Pane */}
        <div
          className={`surface-card rounded-2xl overflow-hidden flex flex-col min-h-[520px] ${
            mobileTab === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Toolbar */}
          <div className="px-3 py-2 bg-surface-2 border-b border-border flex flex-wrap items-center gap-1">
            {[
              { icon: Heading2, label: 'Heading', action: () => insertAtCursor('\n## TEXT\n', true) },
              { icon: Bold, label: 'Bold', action: () => insertAtCursor('**TEXT**', true) },
              { icon: Italic, label: 'Italic', action: () => insertAtCursor('*TEXT*', true) },
              { icon: List, label: 'List', action: () => insertAtCursor('\n- Item\n') },
              { icon: Code2, label: 'Code Block', action: () => insertAtCursor('\n```ts\nTEXT\n```\n', true) },
              { icon: Table2, label: 'Table', action: () => insertAtCursor('\n| Col 1 | Col 2 |\n| --- | --- |\n| A | B |\n') },
              { icon: Link2, label: 'Wiki Link', action: () => insertAtCursor('[[TEXT]]', true) },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.label}
                  type="button"
                  onClick={tool.action}
                  aria-label={tool.label}
                  title={tool.label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-muted hover:text-text hover:bg-card transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload image"
              title="Upload image (or drag & drop / paste)"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-muted hover:text-text hover:bg-card transition-colors"
            >
              <ImagePlus className="w-4 h-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageFile(file);
                e.target.value = '';
              }}
            />

            <button
              type="button"
              onClick={() => setSlashOpen((v) => !v)}
              className="ml-auto inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg border border-border bg-card font-mono text-[11px] font-semibold text-link"
            >
              <Sparkles className="w-3.5 h-3.5" />
              / commands
            </button>
          </div>

          {slashOpen && (
            <div className="p-2 bg-card border-b border-border flex flex-wrap gap-1.5">
              {SLASH_COMMANDS.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => {
                    insertAtCursor(cmd.snippet);
                    setSlashOpen(false);
                  }}
                  className="px-2.5 py-1 rounded-md bg-surface-2 hover:bg-surface-2 font-mono text-xs text-text transition-colors"
                >
                  /{cmd.id} · {cmd.label}
                </button>
              ))}
            </div>
          )}

          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => {
              const val = e.target.value;
              setContent(val);
              setDirty(true);
              if (val.endsWith('\n/') || val === '/') {
                setSlashOpen(true);
              }
            }}
            onKeyDown={handleEditorKeyDown}
            onDrop={handleDrop}
            onPaste={handlePaste}
            placeholder="Write your article in Markdown... Drag & drop or paste images directly."
            className="flex-1 w-full p-5 bg-transparent font-mono text-sm leading-relaxed text-text resize-none focus:outline-none"
          />
        </div>

        {/* Live Preview Pane */}
        <div
          className={`surface-card rounded-2xl p-6 overflow-y-auto min-h-[520px] max-h-[75vh] ${
            mobileTab === 'write' ? 'hidden lg:block' : 'block'
          }`}
        >
          <p className="font-mono text-xs text-muted pb-3 mb-4 border-b border-border">
            Live Preview
          </p>
          <WikiMarkdown content={content} existingSlugs={existingSlugs} />
        </div>
      </div>
    </div>
  );
}
