import Image from 'next/image';
import { CASE_STUDIES_HREF } from '@/config/site';
import { Container, PillLink, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { GLOBAL } from '../constants';
import styles from './design-portfolio.module.css';

/** On black: how international work runs, then the countries it has reached. */
export function GlobalReach() {
  const { countries } = GLOBAL;

  return (
    <section aria-labelledby="global-title" className="bg-black py-20 text-dn-cream sm:py-24 lg:py-[120px]">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading id="global-title" lead={GLOBAL.lead} accent={GLOBAL.accent} tone="dark" />
            <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-dn-cream/60">{GLOBAL.body}</p>
            <PillLink href={CASE_STUDIES_HREF} className="mt-9">
              {GLOBAL.cta}
            </PillLink>
            <p className="mt-8 max-w-[380px] font-dn-serif text-[20px] leading-snug text-dn-cream/50 italic">
              {GLOBAL.note}
            </p>
          </Reveal>

          <ul className="border-t border-dn-cream/15 lg:col-span-6 lg:self-center">
            {GLOBAL.pillars.map((pillar, i) => (
              <li key={pillar.title} className="border-b border-dn-cream/15">
                <Reveal y={16} delay={0.06 + i * 0.06} className="py-7 lg:py-9">
                  <h3 className={cn('font-dn-display font-semibold', styles.pillarTitle)}>
                    {pillar.title}
                    <span className="text-dn-red">.</span>
                  </h3>
                  <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-dn-cream/60">{pillar.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 border-t border-dn-cream/15 pt-14 lg:mt-28 lg:pt-20">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h3 className={cn('font-dn-display font-semibold text-balance lg:col-span-7', styles.countriesTitle)}>
              {countries.lead}{' '}
              <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-red italic">
                {countries.accent}
              </span>
            </h3>
            <p className="max-w-[440px] text-[16px] leading-relaxed text-dn-cream/55 lg:col-span-5">{countries.body}</p>
          </Reveal>

          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
            {countries.list.map((country, i) => (
              <li key={country.code}>
                <Reveal y={12} delay={(i % 6) * 0.04} className="flex items-center gap-3">
                  <Image
                    src={`https://flagcdn.com/w80/${country.code}.png`}
                    alt=""
                    width={36}
                    height={26}
                    className="h-[26px] w-9 shrink-0 rounded-[4px] object-cover"
                  />
                  <span className="text-[15px] text-dn-cream/80">{country.name}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
