import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { TEAMS } from '../constants';
import styles from './design-portfolio.module.css';

/** On white: the six teams, each with what it brings in the red italic. */
export function PortfolioTeams() {
  return (
    <section aria-labelledby="teams-title" className="bg-white py-20 sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading id="teams-title" lead={TEAMS.lead} accent={TEAMS.accent} className="lg:col-span-7" />
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-ink/60 lg:col-span-5">{TEAMS.body}</p>
        </Reveal>

        <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {TEAMS.items.map((team, i) => (
            <li key={team.name} className="border-t border-dn-ink/10">
              <Reveal y={16} delay={(i % 3) * 0.06} className="pt-7 pb-10 lg:pb-14">
                <h3 className={cn('font-dn-display font-semibold text-dn-ink', styles.teamName)}>{team.name}</h3>
                <p className={cn('mt-3 font-dn-serif text-dn-red italic', styles.teamNote)}>{team.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
