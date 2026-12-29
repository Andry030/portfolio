'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion';
import { MousePointer2, RotateCcw } from 'lucide-react';
import { PERSON } from '@/lib/data';
import SectionTitle from './SectionTitle';
import TouchCard from './TouchCard';
import TransitionLine from './TransitionLine';

const THINGS_I_DO = [
  'Frontend development (nice UI/UX)',
  'Backend development (APIs, business logic & auth)',
  'Database modeling and management',
  'Deployment and DevOps (CI/CD)',
];

export default function AboutSection() {
  const shouldReduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.6 });
  const tuxCtrl = useAnimationControls();
  const cardCtrl = useAnimationControls();
  const shadowCtrl = useAnimationControls();
  const [visibleLines, setVisibleLines] = useState(shouldReduce ? THINGS_I_DO.length : 0);
  const [hasPlayed, setHasPlayed] = useState(false);

  const playPenguinDrop = async () => {
    if (shouldReduce) {
      setVisibleLines(THINGS_I_DO.length);
      return;
    }

    setVisibleLines(0);
    tuxCtrl.set({ y: -420, rotate: -12, opacity: 1 });
    cardCtrl.set({ y: 0, scaleY: 1, rotate: 0 });
    shadowCtrl.set({ scale: 0.3, opacity: 0.1 });

    const fallPromise = tuxCtrl.start({
      y: 0,
      rotate: 4,
      transition: { duration: 0.7, ease: [0.55, 0, 1, 0.45] },
    });
    const shadowPromise = shadowCtrl.start({
      scale: 1,
      opacity: 0.38,
      transition: { duration: 0.7, ease: [0.55, 0, 1, 0.45] },
    });

    await Promise.all([fallPromise, shadowPromise]);

    cardCtrl.start({
      y: [0, 10, 0],
      scaleY: [1, 0.97, 1],
      rotate: [0, 4, 1, 2.5],
      transition: {
        duration: 0.75,
        times: [0, 0.25, 0.6, 1],
        ease: 'easeOut',
      },
    });

    await tuxCtrl.start({
      y: [0, -18, 0],
      rotate: [4, -4, 0],
      transition: { duration: 0.48, ease: 'easeOut' },
    });

    for (let i = 1; i <= THINGS_I_DO.length; i++) {
      await new Promise((res) => window.setTimeout(res, 260));
      setVisibleLines(i);
    }
  };

  useEffect(() => {
    if (shouldReduce) {
      setVisibleLines(THINGS_I_DO.length);
      return;
    }
    if (inView && !hasPlayed) {
      setHasPlayed(true);
      void playPenguinDrop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, shouldReduce]);

  const handleWaddle = () => {
    if (shouldReduce) return;
    void tuxCtrl.start({
      rotate: [0, -10, 10, -8, 8, 0],
      y: [0, -6, 0, -4, 0],
      transition: { duration: 0.65, ease: 'easeInOut' },
    });
  };

  return (
    <section id="about" className="page-container pt-20 pb-10">
      <SectionTitle prefix="about" suffix=".me()" />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Polaroid photo */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[330px] pt-4">
            <div
              aria-hidden="true"
              className="tape-strip pointer-events-none absolute top-0 left-1/2 w-24 h-7 rounded-[2px] z-20"
            />
            <TouchCard
              baseRotate={-3}
              className="surface-card p-4 pb-6"
            >
              <div className="relative w-full aspect-square overflow-hidden bg-surface-2 rounded-image border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PERSON.avatar}
                  alt={`Portrait of ${PERSON.name}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-4 font-mono text-xs sm:text-sm leading-relaxed text-text text-center px-1">
                I&apos;m such a geek fueled by{' '}
                <span className="font-bold text-accent-2">games</span>, inspired by{' '}
                <span className="font-bold text-link">creativity</span> and obsessed with{' '}
                <span className="font-bold text-accent">technology</span>
              </p>
            </TouchCard>
          </div>
        </div>

        {/* Right Terminal Cards */}
        <div className="lg:col-span-7 space-y-8">
          <TouchCard
            baseRotate={-1}
            maxTilt={10}
            className="terminal-card overflow-hidden"
          >
            <div className="px-4 py-2.5 bg-surface-2 border-b border-border font-mono text-xs text-text truncate">
              andry@andry:~$ <span className="text-accent-2 font-semibold">cat</span>{' '}
              <span className="text-link font-semibold">intro.md</span>
            </div>
            <div className="p-5 sm:p-6 font-mono text-sm leading-relaxed text-text">
              Hey, I&apos;m <strong>{PERSON.name}</strong> (<strong>Andry</strong>), a{' '}
              <strong>Full-Stack Developer</strong> passionate about building{' '}
              <strong>useful</strong>, <strong>scalable</strong>, and{' '}
              <strong>intuitive</strong> web applications from Madagascar.
            </div>
          </TouchCard>

          <div ref={cardRef} className="relative pt-14">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="font-mono text-text" style={{ fontSize: 'var(--fs-h3)' }}>
                What can I do?
              </h3>
              <button
                type="button"
                onClick={() => void playPenguinDrop()}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-pill text-xs font-mono text-muted hover:text-link hover:bg-surface-2 transition-colors"
                aria-label="Replay penguin drop animation"
              >
                <RotateCcw size={14} aria-hidden={true} />
                <span>replay</span>
              </button>
            </div>

            <motion.div
              animate={cardCtrl}
              style={{ transformOrigin: 'left bottom' }}
              className="relative terminal-card overflow-visible"
            >
              {/* Tux Penguin resting on top-right corner */}
              <div className="absolute -top-[68px] right-2 sm:right-5 z-20 flex flex-col items-center">
                <motion.button
                  type="button"
                  onClick={handleWaddle}
                  animate={tuxCtrl}
                  initial={
                    shouldReduce
                      ? { y: 0, rotate: 0, opacity: 1 }
                      : { y: -420, rotate: -12, opacity: 0 }
                  }
                  aria-label="Click Tux the Linux penguin to make him waddle"
                  title="Click me!"
                  className="relative w-20 h-20 sm:w-24 sm:h-24 cursor-pointer rounded-card"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PERSON.tuxImage}
                    alt="Tux the Linux penguin"
                    className="w-full h-full object-contain drop-shadow-md select-none"
                    draggable={false}
                    referrerPolicy="no-referrer"
                  />
                </motion.button>
                <motion.div
                  animate={shadowCtrl}
                  initial={shouldReduce ? { scale: 1, opacity: 0.35 } : { scale: 0.3, opacity: 0 }}
                  aria-hidden="true"
                  className="w-16 h-2.5 -mt-2 rounded-pill bg-black/40 blur-[2px] pointer-events-none"
                />
              </div>

              <div className="px-4 py-2.5 bg-surface-2 border-b border-border rounded-t-card font-mono text-xs text-text pr-24 truncate">
                ...:~$ <span className="text-accent-2 font-semibold">cat</span>{' '}
                <span className="text-link font-semibold">things_i_do.md</span>
              </div>

              <ul className="p-5 sm:p-6 space-y-2.5 font-mono text-xs sm:text-sm text-text">
                {THINGS_I_DO.map((line, i) => {
                  const shown = shouldReduce || i < visibleLines;
                  return (
                    <motion.li
                      key={line}
                      initial={shouldReduce ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: shown ? 1 : 0, x: shown ? 0 : -12 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-2.5"
                    >
                      <span className="text-link font-bold shrink-0">[{i + 1}]</span>
                      <span>{line}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>

            {/* read.more() CTA with MousePointer2 */}
            <div className="mt-7 flex justify-center sm:justify-start lg:justify-center">
              <Link
                href="/about"
                className="accent-btn btn-shine inline-flex items-center gap-2 min-h-[46px] px-7 py-2.5 text-sm"
              >
                <MousePointer2 size={18} aria-hidden={true} className="shrink-0" />
                <span>
                  <strong className="font-bold">read</strong>
                  <span className="font-normal opacity-90">.more()</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <TransitionLine
          target="my.projects()"
          comment="Here's what I've been building."
        />
      </div>
    </section>
  );
}
