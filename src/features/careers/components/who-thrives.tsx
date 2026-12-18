import Image from 'next/image';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { THRIVES } from '../constants';
import styles from './careers.module.css';

/** Who thrives at DN, on chalk: four large lines; on a desktop, a photo fades in beside the hovered one. */
export function WhoThrives() {
  return (
    <section aria-labelledby="thrives-title" className="bg-dn-chalk py-20 text-dn-ink sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal>
          <SectionHeading id="thrives-title" lead={THRIVES.lead} accent={THRIVES.accent} />
        </Reveal>

        <ul className="mt-12 border-t border-dn-ink/10 lg:mt-16">
          {THRIVES.traits.map((trait, i) => (
            <li key={trait.word}>
              <Reveal y={16} delay={i * 0.06} className={styles.trait}>
                <p className={cn('font-dn-display font-semibold', styles.traitText)}>
                  {trait.before}{' '}
                  <span className={cn('font-dn-serif font-normal italic', styles.traitWord)}>{trait.word}</span>{' '}
                  {trait.after}
                </p>
                <span aria-hidden className={styles.traitPhoto}>
                  <Image src={trait.photo} alt="" fill sizes="180px" className="object-cover" />
                </span>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-[560px] text-[17px] leading-relaxed text-dn-ink/60 lg:mt-14">{THRIVES.close}</p>
        </Reveal>
      </Container>
    </section>
  );
}
