import React from 'react';
import { motion } from 'motion/react';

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
  duration = 0.6,
  className = '',
  viewOnce = true,
  immediate = false,
}: FadeInProps) {
  const initialOffsets = {
    up: { y: 30, x: 0, scale: 1 },
    down: { y: -30, x: 0, scale: 1 },
    left: { x: 34, y: 0, scale: 1 },
    right: { x: -34, y: 0, scale: 1 },
    none: { x: 0, y: 0, scale: 1 },
    scale: { x: 0, y: 12, scale: 0.92 },
  };

  const target = { opacity: 1, x: 0, y: 0, scale: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, ...initialOffsets[direction] }}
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
      initial={{ opacity: 0, ...initialOffsets[direction] }}
      whileInView={target}
      viewport={{ once: viewOnce, amount: 0.15 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
