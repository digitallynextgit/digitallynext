import { FinalCta } from '@/components/site/final-cta';
import { Awards } from './awards';
import { CaseStudies } from './case-studies';
import { Clients } from './clients';
import { Faq } from './faq';
import { Hero } from './hero';
import { JioStarBanner } from './jiostar-banner';
import { NextModel } from './next-model';
import { OwnedBrands } from './owned-brands';
import { PeopleCulture } from './people-culture';
import { Services } from './services';
import { WhatWhoHow } from './what-who-how';

/**
 * 2026 homepage redesign — section order set by the client (Figma "DN Website Redesign — Homepage").
 * The header, footer and other shared chrome come from the site shell in the route's layout.
 */
export function HomePage() {
  return (
    <>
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
    </>
  );
}
