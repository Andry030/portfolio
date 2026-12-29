'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, type MotionStyle } from 'framer-motion';
import { useIsTouch } from '@/hooks/useIsTouch';

interface TouchCardProps {
  children: React.ReactNode;
  className?: string;
  baseRotate?: number;
  maxTilt?: number;
  style?: MotionStyle;
}

export default function TouchCard({
  children,
  className = '',
  baseRotate = 0,
  maxTilt = 14,
  style,
}: TouchCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rotateZ = useMotionValue(baseRotate);
  const shiftX = useMotionValue(0);
  const shiftY = useMotionValue(0);

  const springCfg = { stiffness: 180, damping: 16, mass: 0.7 };
  const sRotateX = useSpring(rotateX, springCfg);
  const sRotateY = useSpring(rotateY, springCfg);
  const sRotateZ = useSpring(rotateZ, springCfg);
  const sShiftX = useSpring(shiftX, springCfg);
  const sShiftY = useSpring(shiftY, springCfg);

  const disabled = isTouch || !!shouldReduce;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(px * maxTilt * 2);
    rotateX.set(-py * maxTilt * 2);
    rotateZ.set(0);
    // Card gently shifts away from cursor up to 10px and lifts 6px
    shiftX.set(-px * 20);
    shiftY.set(-py * 20 - 6);
  };

  const handleEnter = () => {
    if (disabled) return;
    setHovered(true);
    rotateZ.set(0);
  };

  const handleLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    rotateZ.set(baseRotate);
    shiftX.set(0);
    shiftY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={shouldReduce ? undefined : { scale: 0.97 }}
        animate={
          disabled
            ? { rotate: baseRotate, scale: 1 }
            : { scale: hovered ? 1.04 : 1 }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{
          ...style,
          rotateX: disabled ? 0 : sRotateX,
          rotateY: disabled ? 0 : sRotateY,
          rotateZ: disabled ? baseRotate : sRotateZ,
          x: disabled ? 0 : sShiftX,
          y: disabled ? 0 : sShiftY,
          transformStyle: 'preserve-3d',
          boxShadow: hovered && !disabled ? 'var(--shadow-lift)' : undefined,
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
