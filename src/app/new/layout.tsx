import type { Metadata } from 'next';
import type { ReactNode } from 'react';

/**
 * The old design of the pages the 2026 redesign replaced, kept under /new for reference. They keep
 * the old header and footer (see HideOnRoutes) and stay out of search; each page also says so.
 */
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function OldSiteLayout({ children }: { children: ReactNode }) {
  return children;
}
