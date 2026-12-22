import { CONTACT_HREF } from '@/config/site';
import { ArrowLink, Container, PillLink, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { INTRO, STATS } from '../constants';
import { CountUp } from './count-up';
import styles from './design-portfolio.module.css';

/** On paper: what we build and for whom, the two ways forward, then the four numbers. */
export function PortfolioIntro() {
  return (
    <section aria-labelledby="intro-title" className="bg-dn-paper py-20 sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading id="intro-title" lead={INTRO.lead} accent={INTRO.accent} className="lg:col-span-7" />
          <div className="lg:col-span-5">
            <p className="max-w-[460px] text-[17px] leading-relaxed text-dn-ink/60">{INTRO.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <PillLink href={CONTACT_HREF}>{INTRO.primary}</PillLink>
              <ArrowLink href="#work" tone="ink">
                {INTRO.secondary}
              </ArrowLink>
            </div>
          </div>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 border-t border-dn-ink/10 lg:mt-24 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <li
              key={stat.label}
              className={cn(
                'border-b border-dn-ink/10 py-8 pr-4 lg:border-b-0 lg:py-10 lg:pl-8',
                i % 2 === 1 && 'pl-5',
                i > 0 && 'lg:border-l lg:border-dn-ink/10',
                i === 0 && 'lg:pl-0'
              )}
            >
              <Reveal y={16} delay={i * 0.06}>
                <p className={cn('font-dn-display font-semibold text-dn-ink', styles.statValue)}>
                  <CountUp value={Number(stat.value)} plus={stat.plus} delay={i * 0.07} />
                </p>
                <p className="mt-4 max-w-[220px] text-[15px] leading-snug text-dn-ink/60">{stat.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
