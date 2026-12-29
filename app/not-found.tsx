'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Home } from 'lucide-react';
import { PERSON } from '@/lib/data';
import Logo from '@/components/Logo';

export default function NotFound() {
  const shouldReduce = useReducedMotion();

  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-24 pb-16">
      <div className="w-full max-w-xl terminal-card overflow-hidden">
        <div className="px-4 py-3 bg-surface-2 border-b border-border flex items-center justify-between font-mono text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <Logo size="sm" decorative />
            <span>andry@andry:~$ ls -la</span>
          </span>
          <span>exit 404</span>
        </div>

        <div className="p-6 sm:p-10 text-center flex flex-col items-center">
          <motion.div
            animate={shouldReduce ? undefined : { rotate: [-4, 4, -4] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-28 h-28 sm:w-32 sm:h-32 mb-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PERSON.tuxImage}
              alt="Tux the Linux penguin looking confused"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain drop-shadow-md"
            />
          </motion.div>

          <h1 className="font-mono font-bold text-text" style={{ fontSize: 'var(--fs-h2)' }}>
            Error 404: <span className="text-link">page_not_found</span>
          </h1>
          <p className="mt-3 font-mono text-xs sm:text-sm text-muted">
            bash: path does not exist — try <code className="text-text">cd ~</code>
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="accent-btn btn-shine inline-flex items-center gap-2 min-h-[44px] px-6 text-sm"
            >
              <Home size={18} aria-hidden={true} />
              <span>cd ~</span>
            </Link>
            <Link
              href="/blog"
              className="secondary-btn inline-flex items-center min-h-[44px] px-5 text-sm shadow-token"
            >
              andry.wiki()
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
