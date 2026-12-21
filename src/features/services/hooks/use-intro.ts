'use client';

import { useEffect, useState } from 'react';

/** How long the site preloader covers a freshly loaded page before it starts to open. */
const PRELOADER_SECONDS = 2.3;

/**
 * When a page's opening animation may start. On a fresh load the site preloader covers the page
 * for its first seconds and locks the body's scroll meanwhile (its effect runs before the page's,
 * being earlier in the tree), so the opening waits for it; after a click from another page it
 * starts at once.
 */
export function useIntro(): { ready: boolean; delay: number } {
  const [intro, setIntro] = useState({ ready: false, delay: 0 });
  useEffect(() => {
    const covered = document.body.style.overflow === 'hidden';
    setIntro({ ready: true, delay: covered ? PRELOADER_SECONDS : 0.05 });
  }, []);
  return intro;
}
