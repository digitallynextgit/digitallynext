'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * The visitor's reduced-motion setting, safe to render with. useReducedMotion is right on the
 * client's first render but the server can't know it, and React keeps the server's markup when
 * hydrating; this reports false until mounted, then the real setting, so the page re-renders.
 */
export function useCalmMotion(): boolean {
  const reduce = useReducedMotion();
  const [calm, setCalm] = useState(false);
  useEffect(() => setCalm(Boolean(reduce)), [reduce]);
  return calm;
}
