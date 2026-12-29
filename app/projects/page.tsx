'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS } from '@/lib/data';
import SectionTitle from '@/components/SectionTitle';
import TouchCard from '@/components/TouchCard';
import TechIcon, { resolveTechEntry } from '@/components/TechIcon';
import Footer from '@/components/Footer';

export default function ProjectsPage() {
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [query, setQuery] = useState('');

  const allTechs = useMemo(() => {
    const counts = new Map<string, number>();
    PROJECTS.forEach((p) => {
      p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    });
    return [
      'All',
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([t]) => t)
        .slice(0, 10),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesTech = selectedTech === 'All' || p.tech.includes(selectedTech);
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchesTech && matchesQuery;
    });
  }, [query, selectedTech]);

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <SectionTitle
          prefix="my"
          suffix=".projects()"
          subtitle="A complete catalog of web apps, APIs, dashboards, and engineering experiments."
        />

        {/* Controls */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="relative max-w-md">
            <Search size={18} aria-hidden={true} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or technologies..."
              aria-label="Search projects"
              className="surface-input w-full min-h-[44px] pl-10 pr-4"
            />
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="group"
            aria-label="Filter projects by technology"
          >
            {allTechs.map((tech) => {
              const active = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-4 rounded-pill font-mono text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                    active
                      ? 'bg-accent border-accent text-on-accent'
                      : 'bg-card border-border text-muted hover:border-accent hover:text-text'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-16 text-center py-14 surface-card">
            <p className="font-mono text-base text-text">No projects match that filter.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedTech('All');
                setQuery('');
              }}
              className="mt-4 accent-btn min-h-[44px] px-6 text-sm"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => {
              const iconTechs = project.tech.filter((t) => Boolean(resolveTechEntry(t))).slice(0, 6);
              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                >
                  <TouchCard maxTilt={10} className="surface-card overflow-hidden flex flex-col h-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block relative w-full aspect-[16/10] bg-surface-2 border-b border-border overflow-hidden group"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.coverImage}
                        alt={project.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                        <span aria-hidden="true">·</span>
                        <span className="capitalize">
                          {project.status === 'wip' ? 'In progress' : project.status}
                        </span>
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-1.5"
                      >
                        <h3 className="font-mono font-semibold text-text group-hover:text-link transition-colors" style={{ fontSize: 'var(--fs-h3)' }}>
                          {project.codeName}
                          <span className="text-accent font-normal">.prev()</span>
                        </h3>
                        <ArrowUpRight size={16} aria-hidden={true} className="text-muted group-hover:text-link" />
                      </Link>
                      <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2 flex-1">
                        {project.summary}
                      </p>

                      {iconTechs.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center gap-3 text-text">
                          {iconTechs.map((t) => (
                            <TechIcon key={t} id={t} size={20} />
                          ))}
                        </div>
                      )}

                      <div className="mt-4 flex items-center gap-2">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="accent-btn flex-1 inline-flex items-center justify-center min-h-[42px] px-4 text-xs"
                        >
                          Read case study
                        </Link>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live demo for ${project.name}`}
                            className="inline-flex items-center justify-center w-11 h-11 rounded-pill border border-border bg-surface-2 text-text hover:border-accent hover:text-link transition-colors"
                          >
                            <ExternalLink size={18} aria-hidden={true} />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View GitHub repo for ${project.name}`}
                            className="inline-flex items-center justify-center w-11 h-11 rounded-pill border border-border bg-surface-2 text-text hover:border-accent hover:text-link transition-colors"
                          >
                            <FaGithub size={18} aria-hidden={true} />
                          </a>
                        )}
                      </div>
                    </div>
                  </TouchCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}