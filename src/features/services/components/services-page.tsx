import { FinalCta } from '@/components/site/final-cta';
import { NextModel } from '@/features/homepage';
import type { ServiceEntry } from '../lib';
import { ServicesHero } from './services-hero';
import { ServicesQuestions } from './services-questions';
import { ServicesStack } from './services-stack';

/**
 * The services overview: the one-line hero, the question each service answers, a deck of service
 * cards, the homepage's NEXT Model as it is, then the shared close. Grounds run black, white,
 * paper, red, lifted dark.
 */
export function ServicesPage({ services }: { services: ServiceEntry[] }) {
  return (
    <>
      <ServicesHero />
      <ServicesQuestions services={services} />
      <ServicesStack services={services} />
      <NextModel />
      <FinalCta />
    </>
  );
}
