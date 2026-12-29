import Image from 'next/image';

export type LogoSize = 'sm' | 'md' | 'lg';

interface LogoProps {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
  /** Pass empty string when rendered right next to the "andry.ink()" text wordmark. */
  alt?: string;
  decorative?: boolean;
}

const SIZE_MAP: Record<LogoSize, { px: number; classes: string }> = {
  sm: { px: 24, classes: 'w-6 h-6' },
  md: { px: 40, classes: 'w-10 h-10' },
  lg: { px: 96, classes: 'w-[72px] h-[72px] sm:w-24 sm:h-24' },
};

export default function Logo({
  size = 'md',
  className = '',
  priority = false,
  alt = 'andry.ink logo',
  decorative = false,
}: LogoProps) {
  const cfg = SIZE_MAP[size];
  const imgAlt = decorative ? '' : alt;

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${cfg.classes} ${className}`}
      aria-hidden={decorative || undefined}
    >
      <Image
        src="/brand/logo-light.png"
        alt={imgAlt}
        width={cfg.px}
        height={cfg.px}
        priority={priority}
        unoptimized
        className="logo-light w-full h-full object-contain"
      />
      <Image
        src="/brand/logo-dark.png"
        alt={imgAlt}
        width={cfg.px}
        height={cfg.px}
        priority={priority}
        unoptimized
        className="logo-dark w-full h-full object-contain"
      />
    </span>
  );
}
