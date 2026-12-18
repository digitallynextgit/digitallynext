import Link from 'next/link';
import { ArrowUpRight, Sparkles, Target, TrendingUp, Users, type LucideIcon } from 'lucide-react';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { NEXT_MODEL_HREF } from '@/config/site';
import { cn } from '@/lib/utils';
import { BELIEFS } from '../constants';
import type { Belief } from '../types';
import styles from './founders-vision.module.css';

const ICONS: Record<Belief['icon'], LucideIcon> = {
  growth: TrendingUp,
  people: Users,
  ai: Sparkles,
  target: Target,
};

/**
 * What we believe about growth (brief §03), on the brand red: four beliefs in a grid between
 * hairlines, each an icon, the belief in a few words and one line on it. Then the way to the NEXT
 * Model for the process itself. The lines come from drafts, so none is attributed to a founder
 * until they approve their own words.
 */
export function FoundersVision() {
  return (
    <section
      aria-labelledby="vision-title"
      className="relative isolate overflow-hidden bg-dn-red py-20 text-dn-cream sm:py-24 lg:py-[120px]"
    >
      {/* A soft light top right, depth bottom left. */}
      <div
        aria-hidden
        className="absolute -top-56 -right-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-72 -left-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(120,8,12,0.45),transparent)]"
      />

      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="vision-title"
            className="font-dn-display text-[clamp(40px,6.2vw,72px)] leading-[1] font-bold tracking-[-0.03em] text-balance"
          >
            What we believe{' '}
            <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-ink italic">
              about growth.
            </span>
          </h2>
          <Link
            href={NEXT_MODEL_HREF}
            className="group inline-flex items-center gap-3 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-cream"
          >
            Explore the NEXT Model
            <span className="grid size-10 place-items-center rounded-full bg-dn-cream text-dn-red transition-colors duration-300 group-hover:bg-dn-ink group-hover:text-dn-cream">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
        </Reveal>

        <ul className={styles.grid}>
          {BELIEFS.map((belief, i) => {
            const Icon = ICONS[belief.icon];
            return (
              <li key={belief.title} className={styles.item}>
                <Reveal y={20} delay={(i % 2) * 0.08} className={styles.inner}>
                  <span aria-hidden className={styles.icon}>
                    <Icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className={cn('font-dn-display font-bold', styles.title)}>{belief.title}</h3>
                  <p className={styles.body}>{belief.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
