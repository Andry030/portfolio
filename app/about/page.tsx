'use client';

import Link from 'next/link';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { EDUCATION, INTERESTS, PERSON, SPOKEN_LANGUAGES } from '@/lib/data';
import SectionTitle from '@/components/SectionTitle';
import TouchCard from '@/components/TouchCard';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <SectionTitle
          prefix="about"
          suffix=".me()"
          subtitle="Full-stack developer, Linux tinkerer, and software engineering student based in Madagascar."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left sidebar polaroid & contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative pt-4 max-w-[360px] mx-auto lg:mx-0">
              <div
                aria-hidden="true"
                className="tape-strip pointer-events-none absolute top-0 left-1/2 w-24 h-7 rounded-[2px] z-20"
              />
              <TouchCard baseRotate={-2} className="surface-card p-4 pb-6">
                <div className="aspect-square overflow-hidden bg-surface-2 rounded-image border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PERSON.avatar}
                    alt={PERSON.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 text-center">
                  <h2 className="font-mono font-bold text-text" style={{ fontSize: 'var(--fs-h3)' }}>
                    {PERSON.name}
                  </h2>
                  <p className="font-mono text-xs text-link mt-0.5">
                    {PERSON.role} · {PERSON.handle}
                  </p>
                </div>
              </TouchCard>
            </div>

            <div className="terminal-card p-5 space-y-3 font-mono text-xs sm:text-sm">
              <p className="text-muted">$ whoami --details</p>
              <div className="flex items-center gap-2.5 text-text">
                <MapPin size={18} aria-hidden={true} className="text-accent shrink-0" />
                <span>{PERSON.location}</span>
              </div>
              <a
                href={`mailto:${PERSON.email}`}
                className="flex items-center gap-2.5 text-text hover:text-link transition-colors break-all"
              >
                <Mail size={18} aria-hidden={true} className="text-accent shrink-0" />
                <span>{PERSON.email}</span>
              </a>
              <a
                href={`tel:${PERSON.phoneRaw}`}
                className="flex items-center gap-2.5 text-text hover:text-link transition-colors"
              >
                <Phone size={18} aria-hidden={true} className="text-accent shrink-0" />
                <span>{PERSON.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-4 pt-2 border-t border-border">
                <a
                  href={PERSON.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted hover:text-link transition-colors"
                >
                  <FaGithub size={18} aria-hidden={true} />
                  GitHub
                </a>
                <a
                  href={PERSON.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted hover:text-link transition-colors"
                >
                  <FaLinkedin size={18} aria-hidden={true} />
                  LinkedIn
                </a>
              </div>
            </div>

            <a
              href={PERSON.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-btn btn-shine w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 text-sm"
            >
              <Download size={18} aria-hidden={true} />
              <span>resume.download()</span>
            </a>
          </div>

          {/* Right main bio */}
          <div className="lg:col-span-7 space-y-6">
            <article className="surface-card p-6 sm:p-8 space-y-4">
              <h2 className="font-mono font-semibold text-link" style={{ fontSize: 'var(--fs-h3)' }}>
                My Story
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                I&apos;m a Software Engineering student at{' '}
                <strong className="text-text">Université d&apos;Amorin&apos;i Mania</strong>{' '}
                (Fandriana Campus, Madagascar). Over the past few years I fell in love with
                building software end-to-end — from modeling PostgreSQL schemas and securing NestJS
                or Flask APIs to crafting responsive Next.js interfaces with tactile motion.
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                I treat code as a visual language: clean architecture matters just as much as
                typography, spacing, and how a page responds to every scroll and click.
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                I&apos;m currently open to internships, freelance collaborations, and full-stack
                engineering opportunities where I can ship reliable systems alongside thoughtful
                teammates.
              </p>
            </article>

            {/* Education summary */}
            <section className="surface-card p-6 sm:p-8">
              <h2 className="font-mono font-semibold text-link mb-5" style={{ fontSize: 'var(--fs-h3)' }}>
                Education
              </h2>
              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="pb-5 last:pb-0 border-b last:border-b-0 border-border"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-mono text-sm sm:text-base font-bold text-text">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-link font-medium mt-1">
                      {edu.institution} · {edu.location}
                    </p>
                    <p className="text-sm text-muted mt-2 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Spoken languages */}
            <section className="surface-card p-6 sm:p-8">
              <h2 className="font-mono font-semibold text-link mb-5" style={{ fontSize: 'var(--fs-h3)' }}>
                Languages
              </h2>
              <div className="space-y-4">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-mono font-semibold text-text">{lang.name}</span>
                      <span className="text-xs text-muted">{lang.level}</span>
                    </div>
                    <div className="h-2 rounded-pill bg-surface-2 overflow-hidden border border-border">
                      <div
                        className="h-full rounded-pill bg-accent"
                        style={{ width: `${lang.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interests */}
            <section className="surface-card p-6 sm:p-8">
              <h2 className="font-mono font-semibold text-link mb-5" style={{ fontSize: 'var(--fs-h3)' }}>
                Beyond Code
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INTERESTS.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-card bg-surface-2 border border-border"
                  >
                    <h3 className="font-mono text-sm font-bold text-text">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="accent-btn inline-flex items-center min-h-[44px] px-6 text-sm"
              >
                Explore projects
              </Link>
              <Link
                href="/blog"
                className="secondary-btn inline-flex items-center min-h-[44px] px-6 text-sm shadow-token"
              >
                Read my wiki
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}