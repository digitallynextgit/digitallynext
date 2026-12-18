import { FinalCta } from '@/components/site/final-cta';
import { PageHero } from '@/components/site/page-hero';
import { CAREERS_HERO, TEAM_PHOTOS } from '../constants';
import { getOpenRoles } from '../server/careers.queries';
import { CareersGrowth } from './careers-growth';
import { CareersStatement } from './careers-statement';
import { OpenRoles } from './open-roles';
import { PhotoRun } from './photo-run';
import { WhoThrives } from './who-thrives';
import { WorkHere } from './work-here';

/**
 * The 2026 careers page, with the homepage's run of section colours: the hero, the hiring
 * statement on paper, work here on black, growth on red, the team drifting by, who thrives on
 * chalk, the open roles on white, then the closing call to action shared by every page.
 */
export async function CareersPage() {
  const modes = await getOpenRoles();

  return (
    <>
      <PageHero
        id="careers-title"
        lead={CAREERS_HERO.lead}
        accent={CAREERS_HERO.accent}
        photos={TEAM_PHOTOS.map((src) => ({ src }))}
      />
      <CareersStatement />
      <WorkHere />
      <CareersGrowth />
      <PhotoRun />
      <WhoThrives />
      <OpenRoles modes={modes} />
      <FinalCta />
    </>
  );
}
