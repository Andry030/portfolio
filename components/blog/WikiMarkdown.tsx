'use client';

import { useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import {
  AlertTriangle,
  Check,
  Copy,
  Info,
  Lightbulb,
  Link2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { preprocessWikiMarkdown, slugify } from '@/lib/db';

interface WikiMarkdownProps {
  content: string;
  existingSlugs: Set<string>;
}

function CodeBlock({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const extractText = (node: React.ReactNode): string => {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(extractText).join('');
    if (node && typeof node === 'object' && 'props' in node) {
      return extractText((node as { props?: { children?: React.ReactNode } }).props?.children);
    }
    return '';
  };

  const handleCopy = async () => {
    const raw = extractText(children);
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="relative group my-5">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy code block"
        className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-100 font-mono text-[11px] transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
      <pre className={className}>{children}</pre>
    </div>
  );
}

function getCalloutMeta(text: string): {
  type: 'note' | 'tip' | 'warning' | null;
  cleaned: string;
} {
  const m = text.match(/^\s*\[!(NOTE|TIP|WARNING)\]\s*\n?/i);
  if (!m) return { type: null, cleaned: text };
  const kind = m[1].toLowerCase() as 'note' | 'tip' | 'warning';
  return { type: kind, cleaned: text.slice(m[0].length) };
}

function flattenText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return flattenText((node as { props?: { children?: React.ReactNode } }).props?.children);
  }
  return '';
}

export default function WikiMarkdown({ content, existingSlugs }: WikiMarkdownProps) {
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const processed = preprocessWikiMarkdown(content, existingSlugs);

  return (
    <>
      <div className="wiki-prose">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            h2: ({ children }) => {
              const text = flattenText(children);
              const id = slugify(text);
              return (
                <h2 id={id} className="group flex items-center gap-2">
                  <span>{children}</span>
                  <a
                    href={`#${id}`}
                    aria-label={`Link to section ${text}`}
                    className="opacity-0 group-hover:opacity-100 text-muted hover:text-accent transition-opacity no-underline"
                  >
                    <Link2 className="w-4 h-4" />
                  </a>
                </h2>
              );
            },
            h3: ({ children }) => {
              const text = flattenText(children);
              const id = slugify(text);
              return (
                <h3 id={id} className="group flex items-center gap-2">
                  <span>{children}</span>
                  <a
                    href={`#${id}`}
                    aria-label={`Link to section ${text}`}
                    className="opacity-0 group-hover:opacity-100 text-muted hover:text-accent transition-opacity no-underline"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                  </a>
                </h3>
              );
            },
            pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
            a: ({ href = '', children }) => {
              const isMissing = href.includes('missing=1');
              const isInternal = href.startsWith('/');
              if (isInternal) {
                return (
                  <Link
                    href={href}
                    className={isMissing ? 'wiki-link-missing' : undefined}
                    title={isMissing ? 'Page does not exist yet — click to create' : undefined}
                  >
                    {children}
                  </Link>
                );
              }
              return (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              );
            },
            blockquote: ({ children }) => {
              const raw = flattenText(children);
              const { type } = getCalloutMeta(raw);
              if (type === 'note') {
                return (
                  <div className="my-5 p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 text-text">
                    <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400 mb-1.5">
                      <Info className="w-4 h-4" />
                      Note
                    </p>
                    <div className="text-sm leading-relaxed [&>p]:mb-0">
                      {stripCalloutMarker(children)}
                    </div>
                  </div>
                );
              }
              if (type === 'tip') {
                return (
                  <div className="my-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-text">
                    <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1.5">
                      <Lightbulb className="w-4 h-4" />
                      Tip
                    </p>
                    <div className="text-sm leading-relaxed [&>p]:mb-0">
                      {stripCalloutMarker(children)}
                    </div>
                  </div>
                );
              }
              if (type === 'warning') {
                return (
                  <div className="my-5 p-4 rounded-xl bg-amber-500/12 border border-amber-500/30 text-text">
                    <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400 mb-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Warning
                    </p>
                    <div className="text-sm leading-relaxed [&>p]:mb-0">
                      {stripCalloutMarker(children)}
                    </div>
                  </div>
                );
              }
              return <blockquote>{children}</blockquote>;
            },
            img: ({ src = '', alt = '' }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onClick={() => setZoomImg(src)}
              />
            ),
          }}
        >
          {processed}
        </ReactMarkdown>
      </div>

      {/* Image zoom modal */}
      <AnimatePresence>
        {zoomImg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Article image zoom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImg(null)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setZoomImg(null)}
              aria-label="Close zoomed image"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomImg}
              alt="Zoomed article image"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[88vh] rounded-xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function stripCalloutMarker(children: React.ReactNode): React.ReactNode {
  if (!Array.isArray(children)) return children;
  return children.map((child, idx) => {
    if (idx === 1 && child && typeof child === 'object' && 'props' in child) {
      const el = child as React.ReactElement<{ children?: React.ReactNode }>;
      const inner = el.props.children;
      if (typeof inner === 'string') {
        return <p key={idx}>{inner.replace(/^\[!(NOTE|TIP|WARNING)\]\s*/i, '')}</p>;
      }
      if (Array.isArray(inner) && typeof inner[0] === 'string') {
        const cleaned = [...inner];
        cleaned[0] = cleaned[0].replace(/^\[!(NOTE|TIP|WARNING)\]\s*/i, '');
        return <p key={idx}>{cleaned}</p>;
      }
    }
    return child;
  });
}
