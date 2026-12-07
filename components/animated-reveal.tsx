'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

type AnimatedRevealProps = PropsWithChildren<{
  immediate?: boolean;
}>;

export function AnimatedReveal({ children, immediate = false }: AnimatedRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (immediate || shouldReduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}