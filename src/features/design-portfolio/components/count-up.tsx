'use client';

import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/**
 * A stat that counts up from 0 the first time it comes into view: fast at the start, easing into
 * the final figure, which then gives a small bump and its red "+" springs in. The final figure
 * sits invisibly in the same cell so the width never shifts, and screen readers get the figure
 * as plain text rather than the count.
 */
export function CountUp({
  value,
  plus = false,
  delay = 0,
}: {
  value: number;
  plus?: boolean;
  /** Seconds to wait once in view, to stagger a row of stats. */
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = numberRef.current;
    if (!inView || !el) return;
    if (reduce) {
      el.textContent = String(value);
      setDone(true);
      return;
    }
    const controls = animate(0, value, {
      duration: Math.min(0.85, 0.45 + value * 0.008),
      delay,
      ease: [0.25, 1, 0.5, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, [inView, reduce, value, delay]);

  const label = `${value}${plus ? '+' : ''}`;

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span className="sr-only">{label}</span>
      <motion.span
        aria-hidden
        className="inline-grid tabular-nums"
        animate={done && !reduce ? { scale: [1, 1.06, 1] } : undefined}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left bottom' }}
      >
        {/* The final figure holds the width; the count runs on top of it. */}
        <span className="invisible [grid-area:1/1]">{value}</span>
        <span ref={numberRef} className="[grid-area:1/1]">
          0
        </span>
      </motion.span>
      {plus && (
        <motion.span
          aria-hidden
          className="inline-block text-dn-red"
          initial={false}
          animate={done ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0.2, opacity: 0, rotate: -90 }}
          transition={{ type: 'spring', stiffness: 520, damping: 18 }}
        >
          +
        </motion.span>
      )}
    </span>
  );
}
