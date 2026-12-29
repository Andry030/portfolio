'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/lib/data';
import type { EducationItem } from '@/lib/types';
import SectionTitle from './SectionTitle';

function FormationCard({
  item,
  index,
}: {
  item: EducationItem;
  index: number;
}) {
  const shouldReduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const fromSide = index % 2 === 0 ? 80 : -80;
  const x = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [fromSide, 0, 0, -fromSide * 0.2]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.38, 0.7, 1],
    [index % 2 === 0 ? 4 : -4, -1, -1, 1]
  );
  const y = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const sX = useSpring(x, { stiffness: 120, damping: 20 });
  const sY = useSpring(y, { stiffness: 120, damping: 20 });
  const sRotate = useSpring(rotate, { stiffness: 120, damping: 20 });

  const Icon = item.emblem === 'university' ? GraduationCap : Award;

  return (
    <div ref={cardRef} className="relative pl-10 sm:pl-14">
      {/* Node dot in --accent-2 */}
      <motion.span
        initial={shouldReduce ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        aria-hidden="true"
        className="absolute left-[11px] sm:left-[15px] top-6 w-4 h-4 rounded-pill bg-accent-2 border-[3px] border-bg shadow-token z-10"
      />

      {/* S-curve connector */}
      <svg
        viewBox="0 0 60 40"
        fill="none"
        aria-hidden="true"
        className="hidden sm:block absolute left-[22px] top-5 w-11 h-9 text-accent-2 pointer-events-none"
      >
        <motion.path
          d="M 0 12 C 20 12, 24 28, 60 28"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          initial={shouldReduce ? false : { strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      </svg>

      <motion.article
        style={shouldReduce ? undefined : { x: sX, y: sY, rotate: sRotate }}
        className="surface-card overflow-hidden max-w-2xl"
      >
        <div className="px-5 py-3.5 bg-surface-2 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-image bg-accent/15 text-link shrink-0">
              <Icon size={18} aria-hidden={true} />
            </span>
            <h3 className="font-mono font-semibold text-text" style={{ fontSize: 'var(--fs-h3)' }}>
              {item.degree}
            </h3>
          </div>
          <span className="font-mono text-xs font-semibold text-muted tabular-nums">
            {item.period}
          </span>
        </div>

        <div className="p-5 sm:p-6 space-y-2">
          <p className="font-mono text-sm font-semibold text-text">
            {item.institution}
          </p>
          <p className="text-xs sm:text-sm text-link font-medium">
            {item.location}
          </p>
          <p className="text-sm leading-relaxed text-muted pt-1">
            {item.description}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

export default function FormationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="formation" className="page-container pt-16 pb-16">
      <SectionTitle
        prefix="my"
        suffix=".formation()"
        subtitle="Every journey has a starting point. Here's a glimpse into my academic background and the experiences that shaped my path in technology."
      />

      <div ref={containerRef} className="relative mt-14 py-4">
        {/* Background dotted --accent line */}
        <div
          aria-hidden="true"
          className="absolute left-[18px] sm:left-[22px] top-0 bottom-0 w-[3px] border-l-[3px] border-dotted border-accent/50"
        />

        {/* Scroll-linked --accent progress line */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: shouldReduce ? 1 : lineScale,
            transformOrigin: '50% 0%',
          }}
          className="absolute left-[18px] sm:left-[22px] top-0 bottom-0 w-[3px] bg-accent rounded-pill"
        />

        <div className="space-y-12 sm:space-y-16 overflow-x-clip">
          {EDUCATION.map((item, idx) => (
            <FormationCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
