import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { siteFontVariables } from './fonts';
import { FloatingCta } from './floating-cta';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { Grain } from './ui/grain';
import { MotionProvider } from './ui/motion-provider';
import { SmoothScroll } from './ui/smooth-scroll';

/**
 * The chrome every page of the 2026 redesign shares: the floating header, the footer, the
 * "Book a Call" pill, film grain and smooth scrolling. Pages render only their own sections.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      {/* data-dn-site: lets globals.css hide the page scrollbar on the redesigned pages only. */}
      <div data-dn-site className={cn(siteFontVariables, 'bg-dn-ink antialiased')}>
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingCta />
        <Grain />
        <SmoothScroll />
      </div>
    </MotionProvider>
  );
}
