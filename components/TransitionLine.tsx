'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface TransitionLineProps {
  target: string;
  comment: string;
}

export default function TransitionLine({ target, comment }: TransitionLineProps) {
  const shouldReduce = useReducedMotion();
  const [objName, ...methodParts] = target.split('.');
  const methodName = methodParts.join('.');

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="page-container py-6 text-center"
    >
      <p className="font-mono text-xs sm:text-sm text-text leading-relaxed">
        <span className="font-semibold">this</span>
        <span className="text-muted">.onscroll(() =&gt; </span>
        <span className="text-text">{objName}.</span>
        <span className="text-link font-semibold">{methodName}</span>
        <span className="text-muted">);</span>{' '}
        <span className="text-muted italic block sm:inline mt-1 sm:mt-0">
          // {comment}
        </span>
      </p>
    </motion.div>
  );
}
