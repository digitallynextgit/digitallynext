import { FinalCta } from '@/components/site/final-cta';
import { AboutHero } from './about-hero';
import { AboutManifesto } from './about-manifesto';
import { AboutStory } from './about-story';
import { FoundersVision } from './founders-vision';
import { Leadership } from './leadership';
import { ProofBand } from './proof-band';
import { TeamSection } from './team-section';

/**
 * 2026 About page, from the About page content brief: identity, our story, the founders' vision,
 * the people behind it, the team, one proof point and the close. Section colours run as on the
 * homepage: black, paper, black, brand red, chalk, black, paper, then the lifted dark of the close.
 */
export function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutManifesto />
      <AboutStory />
      <FoundersVision />
      <Leadership />
      <TeamSection />
      <ProofBand />
      <FinalCta />
    </>
  );
}
