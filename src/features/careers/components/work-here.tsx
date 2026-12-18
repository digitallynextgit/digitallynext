import Image from 'next/image';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { WORK_HERE } from '../constants';
import styles from './careers.module.css';

/** What it's like to work here, on black: one photo of the team, and the three things work has. */
export function WorkHere() {
  return (
    <section aria-labelledby="work-here-title" className="bg-black py-20 text-dn-cream sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading
            id="work-here-title"
            lead={WORK_HERE.lead}
            accent={WORK_HERE.accent}
            tone="dark"
            className="lg:col-span-7"
          />
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-cream/60 lg:col-span-5">{WORK_HERE.line}</p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-dn-ink-2">
              <Image
                src={WORK_HERE.photo.src}
                alt={WORK_HERE.photo.alt}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <ul className="border-t border-dn-cream/15 lg:col-span-5 lg:self-center">
            {WORK_HERE.pillars.map((pillar, i) => (
              <li key={pillar.title} className="border-b border-dn-cream/15">
                <Reveal y={16} delay={0.08 + i * 0.06} className="py-7 lg:py-9">
                  <h3 className={cn('font-dn-display font-semibold', styles.pillarTitle)}>
                    {pillar.title}
                    <span className="text-dn-red">.</span>
                  </h3>
                  <p className="mt-3 max-w-[420px] text-[16px] leading-relaxed text-dn-cream/60">{pillar.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
