import type { ReactNode } from 'react';
import { CASE_STUDIES_HREF } from '@/config/site';
import { Container, PillLink, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { GLOBAL } from '../constants';
import type { GlobalPillar } from '../types';
import { CallClock } from './call-clock';
import { DeliveryTrack } from './delivery-track';
import styles from './design-portfolio.module.css';
import { Chip, HorizonMap } from './horizon-map';
import { LeadCard } from './lead-card';

const VISUALS: Record<GlobalPillar['key'], ReactNode> = {
  owner: <LeadCard />,
  timezone: <CallClock cities={GLOBAL.clocks} hour={GLOBAL.call.hour} home={GLOBAL.call.home} />,
  delivery: <DeliveryTrack milestones={GLOBAL.milestones} />,
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * On black, few words: the promise and one line, three cards where a visual does the talking (your
 * project lead, a call at your hour, a visible track), then a planet horizon with an arc from New
 * Delhi to every market served.
 */
export function GlobalReach() {
  const { countries, pillars } = GLOBAL;

  return (
    <section
      aria-labelledby="global-title"
      className="relative isolate overflow-clip bg-black pt-20 text-dn-cream sm:pt-24 lg:pt-[120px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-64 left-1/2 -z-10 h-[720px] w-[1200px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(237,34,38,0.14),transparent)]"
      />

      <Container>
        <Reveal className="mx-auto max-w-[920px] text-center">
          <SectionHeading id="global-title" lead={GLOBAL.lead} accent={GLOBAL.accent} tone="dark" />
          <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-dn-cream/60 sm:text-[18px]">
            {GLOBAL.body}
          </p>
          <PillLink href={CASE_STUDIES_HREF} className="mt-9">
            {GLOBAL.cta}
          </PillLink>
        </Reveal>

        <ol className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <li key={pillar.key}>
              <Reveal y={24} delay={0.08 + i * 0.08} className="group h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-gradient-to-b from-white/[0.07] to-white/[0.015] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ring-1 ring-white/10 transition-[translate,box-shadow] duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_30px_60px_-30px_rgba(237,34,38,0.55)] group-hover:ring-dn-red/40 motion-reduce:group-hover:translate-y-0">
                  <div
                    className={cn(
                      'relative grid h-[230px] place-items-center overflow-hidden rounded-[20px] bg-black/70 px-6 ring-1 ring-white/[0.06]',
                      styles.plate
                    )}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-10 -bottom-24 h-40 rounded-full bg-dn-red/30 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="relative w-full max-w-[320px]">{VISUALS[pillar.key]}</div>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 px-4 pt-6">
                    <h3 className="font-dn-display text-[24px] leading-tight font-semibold tracking-[-0.02em]">
                      {pillar.title}
                      <span className="text-dn-red">.</span>
                    </h3>
                    <span className="font-dn-mono text-[11px] text-dn-cream/35">{pad(i + 1)}</span>
                  </div>
                  <p className="px-4 pt-2 pb-5 text-[15px] text-dn-cream/55">{pillar.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-28 text-center lg:mt-36">
          <SectionHeading
            as="h3"
            lead={countries.lead}
            accent={countries.accent}
            tone="dark"
            className="text-[clamp(34px,4.4vw,56px)]"
          />
        </Reveal>

        <ul className="mx-auto mt-10 flex max-w-[560px] flex-wrap justify-center gap-2 lg:hidden">
          <li>
            <Chip country={countries.hub} home />
          </li>
          {countries.list.map((country) => (
            <li key={country.code}>
              <Chip country={country} />
            </li>
          ))}
        </ul>
      </Container>

      <Reveal y={40} className="relative mt-6 hidden px-6 lg:block">
        <HorizonMap hub={countries.hub} countries={countries.list} />
      </Reveal>

      <div aria-hidden className="relative mt-16 h-40 lg:hidden">
        <div className="absolute top-12 left-1/2 size-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_0%,#3a0f11,#0a0606_45%,#050505)] shadow-[0_-30px_90px_rgba(237,34,38,0.45),inset_0_2px_0_rgba(255,138,140,0.7)]" />
      </div>
    </section>
  );
}
