import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { TEAM } from '../constants';
import { CAREERS_HREF } from '@/config/site';

/**
 * Meet the team (brief §05), on black: the heading with the way to careers, then one strong team
 * photograph, kept human rather than a directory of bios.
 */
export function TeamSection() {
  return (
    <section aria-labelledby="team-title" className="bg-black py-20 text-dn-cream sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="team-title" lead={TEAM.lead} accent={TEAM.accent} tone="dark" />
          <Link
            href={CAREERS_HREF}
            className="group inline-flex items-center gap-3 text-[15px] font-medium text-dn-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
          >
            Explore careers
            <span className="grid size-10 place-items-center rounded-full bg-dn-red text-white transition-colors duration-300 group-hover:bg-dn-red-deep">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 lg:mt-16">
          <div className="relative isolate overflow-hidden rounded-[24px] bg-dn-ink">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2.1/1]">
              <Image
                src={TEAM.photo.src}
                alt={TEAM.photo.alt}
                fill
                sizes="(min-width: 1440px) 1280px, calc(100vw - 40px)"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
