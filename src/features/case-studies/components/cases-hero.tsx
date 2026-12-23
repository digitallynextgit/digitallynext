import { PageHero } from '@/components/site/page-hero';
import type { CaseSummary } from '../brief';

/** The listing's opening: only "Case Studies.", on one line over a tilted wall of every case's photo. */
export function CasesHero({ cases }: { cases: CaseSummary[] }) {
  return (
    <PageHero
      id="cases-title"
      lead="Case"
      accent="Studies."
      photos={cases.map((c) => ({ src: c.image, position: c.imagePosition }))}
      // Below lg the list shows these photos at this size (case-row), so the wall reuses them.
      wallSizes="(min-width: 1024px) 40vw, (min-width: 640px) 92vw, calc(100vw - 40px)"
    />
  );
}
