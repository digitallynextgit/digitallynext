'use client';

import { useEffect, useState } from 'react';

/** Whether the page is at the desktop layout (Tailwind's `lg`, 1024px and up). False until mounted. */
export function useDesktop(): boolean {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return desktop;
}
