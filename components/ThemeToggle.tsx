'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { Monitor, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ showSystemOption = false }: { showSystemOption?: boolean }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const syncDataTheme = (nextTheme: string) => {
    if (typeof document === 'undefined') return;
    const isSysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = nextTheme === 'system' ? (isSysDark ? 'dark' : 'light') : nextTheme;
    document.documentElement.setAttribute('data-theme', resolved);
    setTheme(nextTheme);
  };

  const applyThemeWithReveal = (nextTheme: string, clientX?: number, clientY?: number) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || prefersReduced) {
      syncDataTheme(nextTheme);
      return;
    }

    const rect = btnRef.current?.getBoundingClientRect();
    const x = clientX ?? (rect ? rect.left + rect.width / 2 : window.innerWidth - 40);
    const y = clientY ?? (rect ? rect.top + rect.height / 2 : 32);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      syncDataTheme(nextTheme);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 250,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Fallback already applied
      });
  };

  if (!mounted) {
    return (
      <div
        className="w-[72px] h-9 rounded-pill border border-border bg-card"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  if (showSystemOption) {
    const options = [
      { id: 'light', label: 'Light', icon: Sun },
      { id: 'dark', label: 'Dark', icon: Moon },
      { id: 'system', label: 'System', icon: Monitor },
    ];
    return (
      <div className="inline-flex items-center gap-1 p-1 rounded-pill border border-border bg-card">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={(e) => applyThemeWithReveal(opt.id, e.clientX, e.clientY)}
              aria-label={`Use ${opt.label} theme`}
              aria-pressed={active}
              className={`min-h-[40px] px-3 rounded-pill flex items-center gap-1.5 text-xs font-mono font-semibold transition-colors ${
                active
                  ? 'bg-accent text-on-accent'
                  : 'text-muted hover:text-text'
              }`}
            >
              <Icon size={16} aria-hidden={true} />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <motion.button
      ref={btnRef}
      type="button"
      whileTap={{ scale: 0.92 }}
      onClick={(e) =>
        applyThemeWithReveal(isDark ? 'light' : 'dark', e.clientX, e.clientY)
      }
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative inline-flex items-center justify-between w-[72px] h-9 px-1.5 rounded-pill border border-border bg-card shadow-token transition-colors hover:border-accent"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className={`absolute top-1 w-7 h-7 rounded-pill bg-text ${
          isDark ? 'left-1' : 'right-1'
        }`}
        aria-hidden="true"
      />
      <span
        className={`relative z-10 flex items-center justify-center w-6 h-6 transition-colors ${
          isDark ? 'text-bg' : 'text-muted'
        }`}
      >
        <Moon size={16} aria-hidden={true} />
      </span>
      <span
        className={`relative z-10 flex items-center justify-center w-6 h-6 transition-colors ${
          !isDark ? 'text-bg' : 'text-muted'
        }`}
      >
        <Sun size={16} aria-hidden={true} />
      </span>
    </motion.button>
  );
}
