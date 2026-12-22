'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Pages still on the old design, which keep the old header and footer: the old site kept under
 * /new, and the old pages the redesign links to (blog posts, career role pages, the legal pages and
 * the CMS). A route ending in '/' covers only what is under it: '/blog/' is the posts, not /blog.
 * Every other route is the 2026 redesign, which brings its own header and footer (SiteShell).
 */
export const OLD_DESIGN_ROUTES = ['/new', '/blog/', '/careers/', '/privacy-policy', '/terms-of-use', '/studio'];

export function isStandaloneChromeRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  const oldDesign = OLD_DESIGN_ROUTES.some((route) =>
    route.endsWith('/') ? pathname.startsWith(route) : pathname === route || pathname.startsWith(`${route}/`)
  );
  return !oldDesign;
}

/** Renders children everywhere except on routes that bring their own chrome. */
export default function HideOnRoutes({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isStandaloneChromeRoute(pathname)) return null;
  return <>{children}</>;
}
