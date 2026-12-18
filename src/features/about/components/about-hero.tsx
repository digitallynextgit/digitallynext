import { PageHero } from '@/components/site/page-hero';
import { ABOUT_HERO, HERO_WALL } from '../constants';

/** The page's opening, as the case-studies listing's: "About Us." on one line over the team wall. */
export function AboutHero() {
  return <PageHero id="about-title" lead={ABOUT_HERO.lead} accent={ABOUT_HERO.accent} photos={HERO_WALL} />;
}
