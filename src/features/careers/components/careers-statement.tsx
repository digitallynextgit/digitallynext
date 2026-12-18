import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { STATEMENT } from '../constants';
import styles from './careers.module.css';

/** "We hire for how you think." on paper: the two answers others give are struck through first. */
export function CareersStatement() {
  return (
    <section aria-labelledby="statement-title" className="bg-dn-paper py-20 text-dn-ink sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal>
          <h2 id="statement-title" className={cn('font-dn-display font-semibold', styles.statement)}>
            {STATEMENT.others.map((lead, i) => (
              <span key={lead} className={styles.faint}>
                {lead} <span className={styles.struck}>{STATEMENT.struck[i]}</span>
              </span>
            ))}
            <span className={styles.answer}>
              {STATEMENT.lead}{' '}
              <span className={cn('font-dn-serif font-normal text-dn-red italic', styles.accent)}>
                {STATEMENT.accent}
              </span>
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 flex lg:mt-14 lg:justify-end">
          <p className={styles.statementLine}>{STATEMENT.line}</p>
        </Reveal>
      </Container>
    </section>
  );
}
