'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { FaFigma, FaWhatsapp } from 'react-icons/fa6';
import { SiNextdotjs } from 'react-icons/si';
import { PERSON } from '@/lib/data';
import MagneticButton from './MagneticButton';
import Logo from './Logo';

const CTA_WORDS = ["Let's", 'make', 'something', 'matter.'];

export default function Footer() {
  const shouldReduce = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduce ? 'auto' : 'smooth' });
  };

  return (
    <footer id="contact" className="mt-auto border-t border-border bg-bg">
      <div className="page-container pt-16 pb-10">
        <p className="text-center font-mono text-base sm:text-lg font-bold text-text mb-12">
          Thanks for visiting my portfolio!
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-border">
          <h2 className="font-mono font-bold text-text leading-[1.1] tracking-tight max-w-xl" style={{ fontSize: 'var(--fs-h1)' }}>
            {CTA_WORDS.map((word, idx) => (
              <motion.span
                key={word}
                initial={shouldReduce ? false : { opacity: 0, y: 18, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  delay: shouldReduce ? 0 : idx * 0.08,
                  type: 'spring',
                  stiffness: 180,
                  damping: 20,
                }}
                className={`inline-block mr-[0.35ch] ${
                  idx === CTA_WORDS.length - 1 ? 'text-accent' : ''
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href={PERSON.whatsapp}
              external
              ariaLabel="Chat on WhatsApp"
              className="accent-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
            >
              <FaWhatsapp size={18} aria-hidden={true} />
              <span>WhatsApp()</span>
            </MagneticButton>

            <MagneticButton
              href={`mailto:${PERSON.email}`}
              ariaLabel="Send an email"
              className="secondary-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm whitespace-nowrap shrink-0 shadow-token"
            >
              <Mail size={18} aria-hidden={true} />
              <span>Mail()</span>
            </MagneticButton>

            <MagneticButton
              href={`tel:${PERSON.phoneRaw}`}
              ariaLabel={`Call ${PERSON.phoneDisplay}`}
              className="secondary-btn inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm whitespace-nowrap shrink-0 shadow-token"
            >
              <Phone size={18} aria-hidden={true} />
              <span>call(&apos;{PERSON.phoneRaw}&apos;)</span>
            </MagneticButton>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <Logo size="sm" decorative />
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <span>Designed with</span>
              <FaFigma size={16} style={{ color: '#F24E1E' }} aria-hidden={true} />
              <strong className="text-text font-mono">Figma</strong>
              <span>&amp; built with</span>
              <SiNextdotjs size={16} className="text-text" aria-hidden={true} />
              <strong className="text-text font-mono">Next.js</strong>
              <span>by</span>
              <strong className="text-text font-mono">{PERSON.handle}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <Link href="/blog" className="hover:text-link transition-colors">
              Wiki
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/feed.xml" className="hover:text-link transition-colors">
              RSS
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/admin" className="hover:text-link transition-colors">
              Admin
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-pill font-mono text-xs text-text hover:text-link transition-colors underline underline-offset-4"
          >
            Back to top
            <ArrowUp size={16} aria-hidden={true} />
          </button>
        </div>
      </div>
    </footer>
  );
}
