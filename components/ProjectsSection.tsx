'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Telescope } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PERSON, PROJECTS } from '@/lib/data';
import type { ProjectItem } from '@/lib/types';
import { useIsTouch } from '@/hooks/useIsTouch';
import SectionTitle from './SectionTitle';
import TransitionLine from './TransitionLine';
import TechIcon, { resolveTechEntry } from './TechIcon';

function FeaturedProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const shouldReduce = useReducedMotion();
  const isTouch = useIsTouch();
  const [hovered, setHovered] = useState(false);

  const restRotate = project.cardRotation ?? 0;
  const entryRotate = restRotate * 2.5;
  const floatDur = project.floatDuration ?? 5;
  const numLabel = String(index + 1).padStart(2, '0');
  const iconTechs = project.tech.filter((t) => Boolean(resolveTechEntry(t))).slice(0, 6);

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 64, rotate: entryRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: restRotate }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: shouldReduce ? 0 : index * 0.1,
        type: 'spring',
        stiffness: 90,
        damping: 15,
      }}
      className="snap-center shrink-0 w-[84vw] max-w-[350px] md:w-auto md:max-w-none flex flex-col"
    >
      <motion.div
        animate={
          shouldReduce || isTouch || hovered
            ? { y: 0, rotate: hovered && !isTouch ? 0 : restRotate }
            : { y: [0, -5, 0], rotate: restRotate }
        }
        transition={
          hovered || isTouch || shouldReduce
            ? { type: 'spring', stiffness: 200, damping: 18 }
            : {
                y: { duration: floatDur, repeat: Infinity, ease: 'easeInOut' },
                rotate: { type: 'spring', stiffness: 160, damping: 18 },
              }
        }
        whileTap={shouldReduce ? undefined : { scale: 0.97 }}
        onMouseEnter={() => !isTouch && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="surface-card relative p-4 sm:p-5 flex flex-col h-full"
        style={{
          boxShadow: hovered && !isTouch ? 'var(--shadow-lift)' : undefined,
        }}
      >
        {/* Number badge */}
        <span className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-pill bg-card border border-border font-mono text-xs font-semibold text-muted tabular-nums z-10">
          {numLabel}
        </span>

        {/* Screenshot (8px radius) */}
        <Link
          href={`/projects/${project.slug}`}
          className="block relative w-full aspect-[16/10] rounded-image overflow-hidden border border-border bg-surface-2 mb-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverImage}
            alt={`${project.name} preview screenshot`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out"
            style={{
              transform: hovered && !shouldReduce && !isTouch ? 'scale(1.06)' : 'scale(1)',
            }}
          />
        </Link>

        {/* Title: method in --accent */}
        <Link href={`/projects/${project.slug}`} className="group block">
          <h3 className="font-mono font-semibold text-text leading-tight group-hover:text-link transition-colors" style={{ fontSize: 'var(--fs-h3)' }}>
            {project.codeName}
            <span className="text-accent font-normal">.prev()</span>
          </h3>
        </Link>

        {/* Concise 2-line description */}
        <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2 flex-1">
          {project.summary}
        </p>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-2 inline-flex items-center text-xs font-mono text-link underline underline-offset-4 hover:text-accent transition-colors w-fit"
        >
          read more
        </Link>

        {/* Tech icons row (20px react-icons via TechIcon) */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-text" aria-label="Technologies used">
          {iconTechs.map((t) => (
            <TechIcon key={t} id={t} size={20} />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-btn btn-shine flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm whitespace-nowrap"
            >
              <ExternalLink size={18} aria-hidden={true} className="shrink-0" />
              <span>
                <strong>this</strong>.demo()
              </span>
            </a>
          ) : (
            <Link
              href={`/projects/${project.slug}`}
              className="accent-btn btn-shine flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm whitespace-nowrap"
            >
              <span>view.case()</span>
            </Link>
          )}

          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              whileHover={shouldReduce ? undefined : { rotate: 360 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center justify-center w-11 h-11 rounded-pill border border-border bg-surface-2 text-text hover:border-accent hover:text-link transition-colors shrink-0"
            >
              <FaGithub size={20} aria-hidden={true} />
            </motion.a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="projects" className="page-container pt-16 pb-10">
      <SectionTitle prefix="my" suffix=".projects()" />
      <p className="mt-3 text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
        From the database to the last pixel, I build web apps and ship them. Here are{' '}
        <strong className="text-text">my top 3 projects I&apos;m proud of</strong>. The rest lives
        on{' '}
        <a
          href={PERSON.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link underline underline-offset-4 hover:text-accent transition-colors font-medium"
        >
          GitHub
        </a>
        .
      </p>

      {/* Mobile horizontal scroll-snap carousel, Tablet 2-col, Desktop 3-col */}
      <div className="mt-10 -mx-4 px-4 md:mx-0 md:px-0 flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-6 pt-4 no-scrollbar">
        {featured.map((project, idx) => (
          <FeaturedProjectCard key={project.slug} project={project} index={idx} />
        ))}
      </div>

      {/* discover.more() CTA */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="accent-btn btn-shine inline-flex items-center gap-2.5 min-h-[48px] px-8 py-3 text-sm"
        >
          <Telescope size={18} aria-hidden={true} className="shrink-0" />
          <span>
            <strong className="font-bold">discover</strong>
            <span className="font-normal opacity-90">.more()</span>
          </span>
        </Link>
      </div>

      <div className="mt-12">
        <TransitionLine
          target="my.toolkits()"
          comment="Keep scrolling to explore my skills and technologies."
        />
      </div>
    </section>
  );
}
