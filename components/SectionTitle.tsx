'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface SectionTitleProps {
  prefix: string;
  suffix: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionTitle({
  prefix,
  suffix,
  subtitle,
  align = 'left',
}: SectionTitleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduce = useReducedMotion();
  const [typed, setTyped] = useState(shouldReduce ? suffix : '');

  useEffect(() => {
    if (shouldReduce) {
      setTyped(suffix);
      return;
    }
    if (!inView) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(suffix.slice(0, i));
      if (i >= suffix.length) window.clearInterval(id);
    }, 65);
    return () => window.clearInterval(id);
  }, [inView, shouldReduce, suffix]);

  const showCursor = !shouldReduce && inView && typed.length < suffix.length;

  return (
    <div
      ref={ref}
      className={align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}
    >
      <h2
        className="font-mono tracking-tight text-text leading-tight"
        style={{ fontSize: 'var(--fs-h2)' }}
      >
        <span className="font-normal">{prefix}</span>
        <span className="font-light text-muted">{typed}</span>
        {showCursor && <span className="cursor-blink" aria-hidden="true" />}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
