import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none' | 'scale';
  duration?: number;
  className?: string;
  viewOnce?: boolean;
  immediate?: boolean;
  key?: React.Key;
}

export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  duration = 0.55,
  className = '',
  viewOnce = true,
  immediate = false,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  // Immediately render final resting state under reduced-motion preference
  if (prefersReducedMotion || direction === 'none') {
    return <div className={className}>{children}</div>;
  }

  // Progressive enhancement: never set opacity: 0 on essential content so elements
  // stay 100% readable even if JS animations fail, are interrupted, or haven't scrolled in yet.
  const initialOffsets = {
    up: { y: 18, x: 0, scale: 1 },
    down: { y: -18, x: 0, scale: 1 },
    left: { x: 22, y: 0, scale: 1 },
    right: { x: -22, y: 0, scale: 1 },
    scale: { x: 0, y: 10, scale: 0.965 },
  };

  const target = { opacity: 1, x: 0, y: 0, scale: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 1, ...initialOffsets[direction] }}
        animate={target}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1, ...initialOffsets[direction] }}
      whileInView={target}
      viewport={{ once: viewOnce, amount: 'some' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
