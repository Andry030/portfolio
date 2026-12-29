'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS } from '@/lib/data';
import TechIcon, { resolveTechEntry } from '@/components/TechIcon';
import Footer from '@/components/Footer';

export default function ProjectCaseStudyPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS[idx];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 min-h-[40px] font-mono text-xs sm:text-sm text-muted hover:text-link transition-colors mb-6"
        >
          <ArrowLeft size={16} aria-hidden={true} />
          <span>Back to projects</span>
        </Link>

        {/* Header */}
        <header className="pb-8 border-b border-border">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted mb-3">
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>{project.type}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">
              {project.status === 'wip' ? 'In progress' : project.status}
            </span>
          </div>

          <h1
            className="font-mono font-bold text-text leading-tight"
            style={{ fontSize: 'var(--fs-h1)' }}
          >
            {project.name}
          </h1>
          <p className="mt-4 text-base text-muted leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-btn btn-shine inline-flex items-center gap-2 min-h-[44px] px-6 text-sm"
              >
                <ExternalLink size={18} aria-hidden={true} />
                <span>Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn inline-flex items-center gap-2 min-h-[44px] px-6 text-sm shadow-token"
              >
                <FaGithub size={18} aria-hidden={true} />
                <span>GitHub Repo</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero cover image */}
        <div className="mt-8 surface-card overflow-hidden p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverImage}
            alt={`${project.name} main interface`}
            onClick={() => setLightboxImg(project.coverImage)}
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[540px] object-cover object-top rounded-image cursor-zoom-in"
          />
        </div>

        {/* Stack strip */}
        <div className="mt-8 terminal-card p-5">
          <p className="font-mono text-xs text-muted mb-3">
            $ cat stack.json
          </p>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t) => {
              const hasIcon = Boolean(resolveTechEntry(t));
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-surface-2 border border-border font-mono text-xs font-semibold text-text"
                >
                  {hasIcon && <TechIcon id={t} size={18} />}
                  <span>{t}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Problem & Solution */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-card p-6">
            <h2 className="font-mono font-semibold text-link mb-3" style={{ fontSize: 'var(--fs-h3)' }}>
              The Problem
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="surface-card p-6">
            <h2 className="font-mono font-semibold text-link mb-3" style={{ fontSize: 'var(--fs-h3)' }}>
              The Solution
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="mt-10 surface-card p-6 sm:p-8">
          <h2 className="font-mono font-semibold text-text mb-5" style={{ fontSize: 'var(--fs-h3)' }}>
            Key Engineering Highlights
          </h2>
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-muted">
                <CheckCircle2 size={18} aria-hidden={true} className="text-accent shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        {project.images.length > 1 && (
          <section className="mt-12">
            <h2 className="font-mono font-semibold text-text mb-5" style={{ fontSize: 'var(--fs-h3)' }}>
              Screenshots Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxImg(src)}
                  className="surface-card p-2 overflow-hidden hover:border-accent transition-colors text-left group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${project.name} screenshot ${i + 1}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/10] object-cover object-top rounded-image transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Project */}
        <nav
          aria-label="Adjacent projects"
          className="mt-14 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="surface-card p-5 flex items-center gap-3 hover:border-accent transition-colors group"
          >
            <ArrowLeft size={20} aria-hidden={true} className="text-muted group-hover:text-link shrink-0" />
            <div className="min-w-0">
              <p className="font-mono text-xs text-muted">Previous project</p>
              <p className="font-mono text-sm font-bold text-text truncate">
                {prevProject.name}
              </p>
            </div>
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="surface-card p-5 flex items-center justify-end gap-3 text-right hover:border-accent transition-colors group"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs text-muted">Next project</p>
              <p className="font-mono text-sm font-bold text-text truncate">
                {nextProject.name}
              </p>
            </div>
            <ArrowRight size={20} aria-hidden={true} className="text-muted group-hover:text-link shrink-0" />
          </Link>
        </nav>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image zoom preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 w-11 h-11 rounded-pill bg-card border border-border text-text flex items-center justify-center"
            >
              <X size={20} aria-hidden={true} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxImg}
              alt="Zoomed project screenshot"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[88vh] rounded-image shadow-lift object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
