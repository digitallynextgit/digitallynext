'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

let instance: Lenis | null = null;

/** The running Lenis instance, so a component can glide to a position (null with reduced motion). */
export const getLenis = () => instance;

/**
 * Smooth, eased wheel scrolling for the redesigned site (Lenis). It still moves the real page scroll, so
 * scroll-linked motion (the thread, the parallax) keeps working. Touch keeps the device's own
 * native scrolling, and visitors who ask for reduced motion get plain scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ease-out expo
      smoothWheel: true,
      // In-page links (#services, #clients…) glide too, stopping clear of the floating header.
      anchors: { offset: -96 },
    });
    instance = lenis;
    return () => {
      instance = null;
      lenis.destroy();
    };
  }, []);
  return null;
}
