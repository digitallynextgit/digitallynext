import { FinalCta } from '@/components/site/final-cta';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { getAllCaseSummaries } from '../brief';
import { CaseRow } from './case-row';
import { CasesHero } from './cases-hero';

/**
 * 2026 case-studies listing, with the homepage's run of section colours: a black hero over a
 * drifting wall of the work, the index on light paper (one full-width row per case study), then the
 * closing call to action.
 */
export function CaseStudiesPage() {
  const cases = getAllCaseSummaries();

  return (
    <>
      <CasesHero cases={cases} />

      <section
        id="work"
        aria-labelledby="work-title"
        className="scroll-mt-24 bg-dn-paper py-20 text-dn-ink sm:py-24 lg:py-[120px]"
      >
        <Container>
          <h2 id="work-title" className="sr-only">
            All case studies
          </h2>
          <ul className="border-t border-dn-ink/10">
            {cases.map((item, i) => (
              <li key={item.slug} className="border-b border-dn-ink/10">
                <Reveal y={20}>
                  <CaseRow item={item} eager={i === 0} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
