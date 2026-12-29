'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import { PERSON } from '@/lib/data';

const NAV_ITEMS = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Wiki' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isWiki = pathname?.startsWith('/blog');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[var(--header-h)] transition-colors duration-250 ${
          scrolled
            ? 'bg-bg/90 backdrop-blur-md border-b border-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="page-container h-full flex items-center justify-between gap-6">
          {/* Zone 1: Small logo + brand wordmark (clear space >= 25% of logo height) */}
          <Link
            href={isWiki ? '/blog' : '/'}
            className="inline-flex items-center gap-2 font-mono text-base font-bold tracking-tight whitespace-nowrap shrink-0 text-text hover:text-link transition-colors"
            aria-label={isWiki ? 'andry.wiki() home' : 'Home — andry.ink()'}
          >
            <Logo size="sm" decorative />
            <span>
              andry<span className="text-accent font-light">{isWiki ? '.wiki()' : '.ink()'}</span>
            </span>
          </Link>

          {/* Zone 2: Desktop nav links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== '/' && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative font-mono text-sm whitespace-nowrap shrink-0 py-1 transition-colors ${
                    active
                      ? 'text-link font-semibold'
                      : 'text-muted hover:text-text'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-accent rounded-pill"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch (desktop) + mobile "Navigate" menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-pill border border-border bg-card text-text font-mono text-xs font-semibold shadow-token"
            >
              {open ? (
                <X size={18} aria-hidden={true} />
              ) : (
                <Menu size={18} aria-hidden={true} />
              )}
              <span>Navigate</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen animated menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-bg pt-24 pb-10 px-4 sm:px-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 px-3 pb-6 mb-4 border-b border-border">
                <Logo size="sm" decorative />
                <span className="font-mono text-sm font-bold text-text">
                  andry<span className="text-accent font-light">.ink()</span>
                </span>
              </div>

              <nav className="flex flex-col gap-2" aria-label="Mobile links">
                {[{ href: '/', label: 'Home' }, ...NAV_ITEMS, { href: '/admin', label: 'Admin' }].map(
                  (item, idx) => {
                    const active =
                      item.href === '/'
                        ? pathname === '/'
                        : pathname?.startsWith(item.href);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{
                          delay: idx * 0.05,
                          type: 'spring',
                          stiffness: 260,
                          damping: 22,
                        }}
                      >
                        <Link
                          href={item.href}
                          className={`flex items-center min-h-[52px] px-4 rounded-card font-mono text-xl font-bold transition-colors ${
                            active
                              ? 'bg-accent text-on-accent'
                              : 'text-text hover:bg-surface-2'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  }
                )}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="space-y-5 border-t border-border pt-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-muted">Theme</span>
                <ThemeToggle showSystemOption />
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-muted">
                <span>{PERSON.name}</span>
                <span>{PERSON.handle}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
