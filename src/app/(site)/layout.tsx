import type { ReactNode } from 'react';
import { SiteShell } from '@/components/site/site-shell';

/** The 2026 redesign: every page in this group shares its header, footer and smooth scrolling. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
