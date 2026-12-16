'use client';

import { motion, type HTMLMotionProps } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into view once. Reduced motion is handled by the page's MotionConfig. */
export function Reveal({
  delay = 0,
  y = 28,
  className,
  children,
  ...props
}: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
