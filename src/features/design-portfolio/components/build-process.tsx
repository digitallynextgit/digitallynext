import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { PROCESS } from '../constants';
import styles from './design-portfolio.module.css';

/**
 * On red: the heading holds still while the eleven steps run down a line beside it, brief to
 * handover. The order is the line itself, so the steps carry no numbers.
 */
export function BuildProcess() {
  return (
    <section aria-labelledby="process-title" className="bg-dn-red py-20 text-dn-cream sm:py-24 lg:py-[120px]">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <h2
            id="process-title"
            className="font-dn-display text-[clamp(40px,6.2vw,72px)] leading-[1] font-semibold tracking-[-0.025em] text-balance"
          >
            {PROCESS.lead}{' '}
            <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-ink italic">
              {PROCESS.accent}
            </span>
          </h2>
          <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-dn-cream/80">{PROCESS.body}</p>
        </Reveal>

        <ol className="lg:col-span-7">
          {PROCESS.steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <Reveal y={16} delay={Math.min(i, 3) * 0.04}>
                <h3 className={cn('font-dn-display font-semibold', styles.stepTitle)}>{step.title}</h3>
                <p className="mt-2 max-w-[520px] text-[16px] leading-relaxed text-dn-cream/80">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
