import { PageHero } from '@/components/site/page-hero';
import { HERO_WALL, SERVICES_MASTER } from '../constants';

/**
 * 01 The overview's opening, as on About, Case Studies and Contact: only "Our services.", on one
 * line at the foot of a dark band, over a tilted wall of the work and the team.
 */
export function ServicesHero() {
  const { title } = SERVICES_MASTER;
  return <PageHero id="services-title" lead={title.lead} accent={title.accent} photos={HERO_WALL} />;
}
