import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CaseBrand, getCaseSummary } from '@/features/case-studies';
import { HOME_CASE_SLUGS } from '../constants';
import type { CaseStudyRow } from '../types';
import { CaseStack } from './case-stack';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { CASE_STUDIES_HREF } from '@/config/site';

/** The deck's rows, from the case-studies feature, so the homepage and the listing say the same. */
function homeCaseRows(): CaseStudyRow[] {
  return HOME_CASE_SLUGS.flatMap((slug) => {
    const summary = getCaseSummary(slug);
    if (!summary) return [];
    return [
      {
        client: summary.name,
        brand: <CaseBrand name={summary.name} logo={summary.logo} emblem={summary.emblem} />,
        industry: summary.industry,
        services: summary.services,
        stats: summary.stats.length ? summary.stats : undefined,
        image: summary.image,
        imagePosition: summary.imagePosition,
        href: summary.href,
      },
    ];
  });
}

export function CaseStudies() {
  return (
    <section
      aria-labelledby="cases-title"
      className="relative isolate overflow-x-clip bg-black py-20 sm:py-24 lg:py-[120px]"
    >
      <Container className="relative">
        <Reveal className="text-center">
          <SectionHeading id="cases-title" lead="Case" accent="Studies" tone="dark" />
        </Reveal>

        <CaseStack cases={homeCaseRows()} />

        <Reveal className="flex justify-center">
          <Link
            href={CASE_STUDIES_HREF}
            className="group inline-flex h-[54px] items-center gap-5 rounded-full bg-dn-cream pr-[7px] pl-7 text-[15px] font-medium text-dn-ink transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
          >
            View all case studies
            <span className="grid size-10 place-items-center rounded-full bg-dn-red text-white">
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" aria-hidden />
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
