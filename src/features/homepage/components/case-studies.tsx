import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../constants';
import { CaseStack } from './case-stack';
import { Container, SectionHeading } from './ui/primitives';
import { Reveal } from './ui/reveal';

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

        <CaseStack cases={CASE_STUDIES} />

        <Reveal className="flex justify-center">
          <Link
            href="/case-studies"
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
