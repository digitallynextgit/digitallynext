import { FinalCta } from '@/components/site/final-cta';
import { PageHero } from '@/components/site/page-hero';
import { HERO_WALL, PORTFOLIO_HERO } from '../constants';
import { BuildProcess } from './build-process';
import { GlobalReach } from './global-reach';
import { PortfolioFaq } from './portfolio-faq';
import { PortfolioIntro } from './portfolio-intro';
import { PortfolioTeams } from './portfolio-teams';
import { PortfolioWork } from './portfolio-work';
import { TechStack } from './tech-stack';

/**
 * 2026 redesign of the design portfolio: the live page's projects and copy, in the homepage's
 * colours and type, sections alternating black, paper, chalk, red and white.
 */
export function DesignPortfolioPage() {
  return (
    <>
      <PageHero id="portfolio-title" lead={PORTFOLIO_HERO.lead} accent={PORTFOLIO_HERO.accent} photos={HERO_WALL} />
      <PortfolioIntro />
      <PortfolioWork />
      <TechStack />
      <BuildProcess />
      <PortfolioTeams />
      <GlobalReach />
      <PortfolioFaq />
      <FinalCta />
    </>
  );
}
