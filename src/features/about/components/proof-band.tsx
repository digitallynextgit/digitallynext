import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { sitePath } from '@/config/site';
import { AWARD } from '@/features/homepage';
import { cn } from '@/lib/utils';
import styles from './proof-band.module.css';

/**
 * One slim proof point before the close (brief §06): the award, linking to it on the homepage. The
 * badge hangs the full height of the band like a pennant, with a slow light passing across it.
 */
export function ProofBand() {
  const mask = `url(${AWARD.badge.src})`;

  return (
    <section aria-label="Recognition" className={styles.band}>
      <Container>
        <Link href={sitePath('/#awards')} className={styles.row}>
          <span className={styles.badge}>
            <Image
              src={AWARD.badge.src}
              alt={AWARD.badge.alt}
              width={AWARD.badge.width}
              height={AWARD.badge.height}
              // --badge-w: 112px, 150px from sm, clamp(170px, 14vw, 224px) from lg.
              sizes="(min-width: 1600px) 224px, (min-width: 1215px) 14vw, (min-width: 1024px) 170px, (min-width: 640px) 150px, 112px"
              className={styles.badgeImg}
            />
            <span aria-hidden className={styles.sheen} style={{ maskImage: mask, WebkitMaskImage: mask }} />
          </span>

          <Reveal className={styles.body}>
            <div>
              <p className={cn('font-dn-display font-semibold', styles.title)}>
                Winner, {AWARD.body} {AWARD.title}{' '}
                <span className={cn('font-dn-serif font-normal italic', styles.edition)}>{AWARD.edition}</span>
              </p>
              <p className={styles.summary}>{AWARD.summary}</p>
            </div>
            <span className={styles.cta}>
              <span className={styles.ctaLabel}>See our recognition</span>
              <span className={styles.ctaIcon}>
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </span>
          </Reveal>
        </Link>
      </Container>
    </section>
  );
}
