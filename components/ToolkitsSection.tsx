'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cloud, Database, Monitor, Palette, Server } from 'lucide-react';
import { TOOLKIT_CATEGORIES } from '@/lib/data';
import type { ToolkitCategoryId } from '@/lib/types';
import SectionTitle from './SectionTitle';
import TransitionLine from './TransitionLine';
import TechIcon, { TECH_MAP, TOOLKIT_IDS } from './TechIcon';

const TAB_ICONS: Record<ToolkitCategoryId, typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  databases: Database,
  devops: Cloud,
  design: Palette,
};

export default function ToolkitsSection() {
  const [activeId, setActiveId] = useState<ToolkitCategoryId>('frontend');
  const [dotsHovered, setDotsHovered] = useState(false);
  const shouldReduce = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const activeCategory =
    TOOLKIT_CATEGORIES.find((c) => c.id === activeId) ?? TOOLKIT_CATEGORIES[0];
  const visibleIds = TOOLKIT_IDS[activeId] ?? [];

  const moveTab = (delta: number) => {
    const idx = TOOLKIT_CATEGORIES.findIndex((c) => c.id === activeId);
    const next = (idx + delta + TOOLKIT_CATEGORIES.length) % TOOLKIT_CATEGORIES.length;
    setActiveId(TOOLKIT_CATEGORIES[next].id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveTab(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveTab(-1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 55) moveTab(dx < 0 ? 1 : -1);
  };

  return (
    <section id="toolkits" className="page-container pt-16 pb-10">
      <SectionTitle
        prefix="my"
        suffix=".toolkits()"
        subtitle="From frontend interfaces to backend architecture and deployment, here are the technologies and tools I use to bring ideas to life."
      />

      {/* macOS Window Container */}
      <div className="mt-10 surface-card border-accent/60 overflow-hidden">
        {/* Window top bar with macOS dots */}
        <div
          className="px-4 sm:px-6 pt-4 pb-3 border-b border-border bg-surface-2"
          onMouseEnter={() => setDotsHovered(true)}
          onMouseLeave={() => setDotsHovered(false)}
        >
          <div className="flex items-center gap-2 mb-3.5" aria-hidden="true">
            {[
              { bg: '#FF5F57', sym: '×' },
              { bg: '#FEBC2E', sym: '−' },
              { bg: '#28C840', sym: '+' },
            ].map((dot) => (
              <span
                key={dot.bg}
                style={{ backgroundColor: dot.bg }}
                className="w-3 h-3 rounded-pill inline-flex items-center justify-center text-[9px] font-bold text-black/75"
              >
                <span className={`transition-opacity duration-150 ${dotsHovered ? 'opacity-100' : 'opacity-0'}`}>
                  {dot.sym}
                </span>
              </span>
            ))}
          </div>

          {/* Scrollable tablist */}
          <div
            role="tablist"
            aria-label="Toolkit categories"
            onKeyDown={handleKeyDown}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {TOOLKIT_CATEGORIES.map((cat) => {
              const Icon = TAB_ICONS[cat.id];
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  id={`tab-${cat.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${cat.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-pill text-xs sm:text-sm font-mono whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-text font-semibold'
                      : 'text-muted hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="toolkit-active-tab"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-pill bg-card border border-border shadow-token"
                    />
                  )}
                  <Icon size={18} aria-hidden={true} className="relative z-10 shrink-0" />
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel Content */}
        <div
          role="tabpanel"
          id={`panel-${activeId}`}
          aria-labelledby={`tab-${activeId}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Illustration on top for mobile/tablet, right on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={shouldReduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-[280px] sm:max-w-[320px] flex flex-col items-center text-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeCategory.illustration}
                  alt={`${activeCategory.label} artwork`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain rounded-image"
                />
                <p className="mt-3 text-xs sm:text-sm text-muted max-w-xs leading-relaxed">
                  {activeCategory.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3-col tech icon grid (40px react-icons) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={shouldReduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5"
              >
                {visibleIds.map((id, idx) => {
                  const entry = TECH_MAP[id];
                  if (!entry) return null;
                  return (
                    <motion.div
                      key={id}
                      initial={shouldReduce ? false : { opacity: 0, scale: 0.75, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={
                        shouldReduce
                          ? undefined
                          : {
                              opacity: 0,
                              scale: 0.85,
                              transition: { delay: (visibleIds.length - idx) * 0.02 },
                            }
                      }
                      transition={{
                        delay: shouldReduce ? 0 : idx * 0.05,
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                      }}
                      whileHover={shouldReduce ? undefined : { y: -4, scale: 1.04 }}
                      className="flex flex-col items-center justify-center p-4 rounded-card bg-surface-2 border border-border text-center text-text"
                    >
                      <div className="mb-3 flex items-center justify-center">
                        <TechIcon id={id} size={40} />
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-text leading-tight">
                        {entry.label}
                      </span>
                      {entry.level && (
                        <span className="mt-1 text-xs text-muted">{entry.level}</span>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <TransitionLine
          target="my.formation()"
          comment="Behind every line of code, there's a learning journey."
        />
      </div>
    </section>
  );
}
