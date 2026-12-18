import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/site/site-shell';

/**
 * Preview of the 2026 redesign: every rebuilt page lives under /new (/new, /new/blog…) until the
 * client signs it off and it moves to its regular route. Kept out of search until then.
 */
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function NewSiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
