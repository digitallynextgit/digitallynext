import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { GROWTH } from '../constants';
import styles from './careers.module.css';

/** How growth actually happens, on red: three big verbs, each with its line. */
export function CareersGrowth() {
  return (
    <section
      aria-labelledby="growth-title"
      className="relative isolate overflow-hidden bg-dn-red py-20 text-dn-cream sm:py-24 lg:py-[120px]"
    >
      <div
        aria-hidden
        className="absolute -top-56 -right-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-72 -left-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(120,8,12,0.45),transparent)]"
      />

      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="growth-title"
            className="font-dn-display text-[clamp(40px,6.2vw,72px)] leading-[1] font-bold tracking-[-0.03em] text-balance lg:col-span-7"
          >
            {GROWTH.lead}{' '}
            <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-ink italic">
              {GROWTH.accent}
            </span>
          </h2>
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-cream/80 lg:col-span-5">{GROWTH.line}</p>
        </Reveal>

        <ol className="mt-14 grid border-t border-dn-cream/25 lg:mt-20 lg:grid-cols-3">
          {GROWTH.steps.map((step, i) => (
            <li
              key={step.verb}
              className={cn(
                'border-b border-dn-cream/25 lg:border-b-0',
                i > 0 && 'lg:border-l lg:border-dn-cream/25',
                'lg:px-8 lg:first:pl-0 lg:last:pr-0'
              )}
            >
              <Reveal y={20} delay={i * 0.08} className="py-8 lg:py-12">
                <p className={cn('font-dn-display font-bold', styles.verb)}>{step.verb}</p>
                <p className={cn('mt-2 font-dn-serif text-dn-ink italic', styles.verbRest)}>{step.rest}</p>
                <p className="mt-6 max-w-[340px] text-[16px] leading-relaxed text-dn-cream/85">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <p className="mt-12 font-dn-serif text-[clamp(22px,2.2vw,30px)] leading-snug italic lg:mt-16">
            {GROWTH.close}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
