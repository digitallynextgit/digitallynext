'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** Routes that render their own header and footer instead of the global site chrome. */
export const STANDALONE_CHROME_ROUTES = ['/homepage'];

export function isStandaloneChromeRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return STANDALONE_CHROME_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

/** Renders children everywhere except on routes that bring their own chrome. */
export default function HideOnRoutes({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isStandaloneChromeRoute(pathname)) return null;
  return <>{children}</>;
}
