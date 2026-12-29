'use client';

import TechIcon, { MARQUEE_TECH_IDS } from './TechIcon';

export default function TechMarquee() {
  const items = [...MARQUEE_TECH_IDS, ...MARQUEE_TECH_IDS, ...MARQUEE_TECH_IDS, ...MARQUEE_TECH_IDS];

  return (
    <div
      className="marquee-wrap relative w-full overflow-hidden border-y border-border bg-surface-2 py-4"
      aria-label="Core technologies"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
        style={{ background: 'linear-gradient(90deg, var(--bg), transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
        style={{ background: 'linear-gradient(270deg, var(--bg), transparent)' }}
      />

      <div className="marquee-track flex items-center gap-10 sm:gap-14 px-6">
        {items.map((id, idx) => (
          <div
            key={`${id}-${idx}`}
            className="flex items-center gap-2.5 shrink-0 select-none text-text"
          >
            <TechIcon id={id} size={20} showLabel />
          </div>
        ))}
      </div>
    </div>
  );
}
