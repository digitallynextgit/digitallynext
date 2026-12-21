'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useScroll } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container, Eyebrow, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { SERVICES_MASTER } from '../constants';
import type { ServiceEntry } from '../lib';
import { FillWords, RiseWords } from './scroll-words';

/** One brief's question, darkening word by word as it rises up the screen, then its close in red. */
function Question({ service }: { service: ServiceEntry }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'center 0.5'] });
  const { title } = service.page.needs;
  return (
    <li ref={ref} className="border-t border-dn-ink/12">
      <Link
        href={service.href}
        className="group grid gap-5 py-9 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red sm:py-11 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-12 lg:py-14"
      >
        <span className="block font-dn-display text-[clamp(32px,4.6vw,72px)] leading-[1] font-semibold tracking-[-0.035em] text-pretty">
          <FillWords text={title.lead} progress={scrollYProgress} range={[0, 0.62]} tone="light" />{' '}
          <span className="font-dn-serif text-[1.06em] font-normal tracking-[-0.01em] text-dn-red italic">
            <RiseWords text={title.accent} progress={scrollYProgress} range={[0.5, 1]} />
          </span>
        </span>
        <span className="flex items-center gap-4 lg:justify-end lg:pb-[0.4em]">
          <span className="font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-muted-light uppercase transition-colors group-hover:text-dn-ink sm:text-[11px]">
            {service.name}
          </span>
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full border border-dn-ink/15 text-dn-ink transition-[background-color,border-color,color] duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white"
          >
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </span>
      </Link>
    </li>
  );
}

/**
 * 02 Start with the question, on white. The buyer-needs question from each service brief, read
 * in as it scrolls past (the About motion), each leading to its service.
 */
export function ServicesQuestions({ services }: { services: ServiceEntry[] }) {
  const { questions } = SERVICES_MASTER;
  return (
    <section
      aria-labelledby="questions-title"
      className="relative isolate overflow-clip bg-white py-20 text-dn-ink sm:py-24 lg:py-[120px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] bottom-[-10%] -z-10 h-[700px] w-[1000px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.06),transparent)]"
      />
      <Container>
        <Reveal>
          <Eyebrow>Where to begin</Eyebrow>
          <SectionHeading
            id="questions-title"
            lead={questions.lead}
            accent={questions.accent}
            className="mt-6 sm:mt-8"
          />
        </Reveal>
        <ol className="mt-12 border-b border-dn-ink/12 sm:mt-16">
          {services.map((service) => (
            <Question key={service.slug} service={service} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
