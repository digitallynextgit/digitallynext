import { cn } from '@/lib/utils';
import { homepageFontVariables } from '../fonts';
import { Awards } from './awards';
import { CaseStudies } from './case-studies';
import { Clients } from './clients';
import { Faq } from './faq';
import { FinalCta } from './final-cta';
import { FloatingCta } from './floating-cta';
import { Hero } from './hero';
import { JioStarBanner } from './jiostar-banner';
import { NextModel } from './next-model';
import { OwnedBrands } from './owned-brands';
import { PeopleCulture } from './people-culture';
import { Services } from './services';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { Grain } from './ui/grain';
import { MotionProvider } from './ui/motion-provider';
import { SmoothScroll } from './ui/smooth-scroll';
import { WhatWhoHow } from './what-who-how';

/** 2026 homepage redesign — section order set by the client (Figma "DN Website Redesign — Homepage"). */
export function HomePage() {
  return (
    <MotionProvider>
      {/* data-dn-home: lets globals.css hide the page scrollbar on this page only. */}
      <div data-dn-home className={cn(homepageFontVariables, 'bg-dn-ink antialiased')}>
        <SiteHeader />
        <Hero />
        <JioStarBanner />
        <OwnedBrands />
        <WhatWhoHow />
        <Awards />
        <Clients />
        <Services />
        <NextModel />
        <CaseStudies />
        <PeopleCulture />
        <Faq />
        <FinalCta />
        <SiteFooter />
        <FloatingCta />
        <Grain />
        <SmoothScroll />
      </div>
    </MotionProvider>
  );
}
