'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Mouse } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import { HERO_TYPING_LINES, PERSON } from '@/lib/data';
import Logo from './Logo';
import TransitionLine from './TransitionLine';

export default function HeroSection() {
  const shouldReduce = useReducedMotion();
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [showMouse, setShowMouse] = useState(true);

  useEffect(() => {
    if (shouldReduce) return;
    const current = HERO_TYPING_LINES[lineIdx];
    let delay = deleting ? 35 : 70;

    if (!deleting && charIdx === current.length) {
      delay = 1600;
      const timer = window.setTimeout(() => setDeleting(true), delay);
      return () => window.clearTimeout(timer);
    }
    if (deleting && charIdx === 0) {
      setDeleting(false);
      setLineIdx((prev) => (prev + 1) % HERO_TYPING_LINES.length);
      return;
    }

    const timer = window.setTimeout(() => {
      setCharIdx((prev) => prev + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [charIdx, deleting, lineIdx, shouldReduce]);

  useEffect(() => {
    const onScroll = () => setShowMouse(window.scrollY < 150);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const displayedSubtitle = shouldReduce
    ? HERO_TYPING_LINES[0]
    : HERO_TYPING_LINES[lineIdx].slice(0, charIdx);

  const revealItem = (index: number) =>
    shouldReduce
      ? {}
      : {
          initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: {
            delay: 0.1 + index * 0.12,
            type: 'spring' as const,
            stiffness: 180,
            damping: 22,
          },
        };

  return (
    <section className="relative min-h-[calc(100svh-1rem)] pt-24 pb-10 flex flex-col items-center justify-center px-4 sm:px-6">
      <div className="max-w-[760px] mx-auto text-center flex flex-col items-center">
        {/* Theme-aware brand mark (72px mobile / 96px desktop) with >=25% clear space */}
        <motion.div
          initial={shouldReduce ? false : { scale: 0.5, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="mb-8"
        >
          <Logo size="lg" priority />
        </motion.div>

        {/* Name */}
        <motion.h1
          {...revealItem(1)}
          className="font-mono font-bold tracking-tight text-text leading-[1.1]"
          style={{ fontSize: 'var(--fs-h1)' }}
        >
          {PERSON.name}
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div
          {...revealItem(2)}
          className="mt-3 min-h-[2.8rem] sm:min-h-[2rem] flex items-center justify-center max-w-[340px] sm:max-w-none"
        >
          <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-muted uppercase leading-relaxed line-clamp-2">
            <span>{displayedSubtitle}</span>
            {!shouldReduce && <span className="cursor-blink" aria-hidden="true" />}
          </p>
        </motion.div>

        {/* Download Resume CTA */}
        <motion.div {...revealItem(3)} className="mt-7">
          <a
            href={PERSON.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-btn btn-shine inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3 text-sm"
          >
            <Download size={18} aria-hidden={true} className="shrink-0" />
            <span>
              <strong className="font-bold">resume</strong>
              <span className="font-normal opacity-90">.download()</span>
            </span>
          </a>
        </motion.div>

        {/* Social icons centered (24px react-icons) */}
        <motion.div
          {...revealItem(4)}
          className="mt-7 flex items-center justify-center gap-3 sm:gap-4"
        >
          {[
            { href: PERSON.whatsapp, label: 'WhatsApp', Icon: FaWhatsapp },
            { href: PERSON.github, label: 'GitHub', Icon: FaGithub },
            { href: `mailto:${PERSON.email}`, label: 'Email', Icon: SiGmail },
            { href: PERSON.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
          ].map(({ href, label, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              whileHover={shouldReduce ? undefined : { y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="inline-flex items-center justify-center w-11 h-11 rounded-pill border border-transparent hover:border-border hover:bg-card text-text hover:text-link transition-colors"
            >
              <Icon size={24} aria-hidden={true} />
            </motion.a>
          ))}
        </motion.div>

        {/* Transition line */}
        <motion.div {...revealItem(5)} className="mt-8">
          <TransitionLine
            target="about.me()"
            comment="Keep scrolling to know more about me."
          />
        </motion.div>
      </div>

      {/* Bouncing Lucide Mouse scroll indicator */}
      <AnimatePresence>
        {showMouse && (
          <motion.a
            href="#about"
            aria-label="Scroll to about section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: shouldReduce ? 0 : [0, 10, 0] }}
            exit={{ opacity: 0, y: 10 }}
            transition={{
              opacity: { duration: 0.25 },
              y: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="mt-3 inline-flex items-center justify-center text-muted hover:text-accent transition-colors"
          >
            <Mouse size={28} aria-hidden={true} />
          </motion.a>
        )}
      </AnimatePresence>
    </section>
  );
}
