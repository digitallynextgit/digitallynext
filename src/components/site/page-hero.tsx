import { PhotoWall, type WallPhoto } from '@/components/site/photo-wall';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import styles from './page-hero.module.css';

/**
 * A page's opening (About, Case Studies, Contact): a band half the screen tall, with a tilted
 * wall of photos drifting slowly behind and only the title, on one line at its foot, the second
 * word in red serif italic.
 */
export function PageHero({
  id,
  lead,
  accent,
  photos,
  wallSizes,
}: {
  /** The heading's id; the section is labelled by it. */
  id: string;
  lead: string;
  accent: string;
  photos: WallPhoto[];
  /** The photo wall's `sizes`, when the page shows the same photos further down (see PhotoWall). */
  wallSizes?: string;
}) {
  return (
    <section aria-labelledby={id} className={styles.hero}>
      <PhotoWall photos={photos} sizes={wallSizes} />
      <div aria-hidden className={styles.washSide} />
      <div aria-hidden className={styles.washFoot} />

      <Container className={styles.inner}>
        <Reveal>
          <h1 id={id} className={cn('font-dn-display font-semibold text-dn-cream', styles.title)}>
            {lead}
            {/* A punctuation-only accent ("Careers.") sits right against the word. */}
            {/^\w/.test(accent) ? ' ' : null}
            <span className={cn('font-dn-serif font-normal text-dn-red italic', styles.accent)}>{accent}</span>
          </h1>
        </Reveal>
      </Container>
    </section>
  );
}
