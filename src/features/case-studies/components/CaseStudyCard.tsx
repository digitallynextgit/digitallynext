import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES_PATH } from '../constants';
import type { CaseStudyCardData } from '../types';
import styles from './card.module.css';

type Props = {
  item: CaseStudyCardData;
  /** 1-based position shown as "01", "02"... */
  number?: number;
  featured?: boolean;
  companion?: boolean;
  headingLevel?: 'h2' | 'h3';
  sizes?: string;
  preload?: boolean;
};

const DEFAULT_SIZES = '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw';
const FEATURED_SIZES = '(min-width: 1024px) 64vw, 92vw';
const COMPANION_SIZES = '(min-width: 1024px) min(12vw, 13rem), (min-width: 640px) 46vw, 92vw';

export function CaseStudyCard({
  item,
  number,
  featured = false,
  companion = false,
  headingLevel = 'h3',
  sizes,
  preload = false,
}: Props) {
  const Heading = headingLevel;
  const imageSizes = featured ? FEATURED_SIZES : companion ? COMPANION_SIZES : DEFAULT_SIZES;

  return (
    <article className={styles.card} data-featured={featured || undefined} data-companion={companion || undefined}>
      <Link href={`${CASE_STUDIES_PATH}/${item.slug}`} className={styles.link}>
        <div className={styles.media}>
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes={sizes ?? imageSizes}
            preload={preload}
            className={styles.image}
          />
          <span className={styles.pill}>{item.industry}</span>
          <span className={styles.concept}>Concept imagery</span>
        </div>
        <div className={styles.body}>
          <p className={styles.meta}>
            {number !== undefined && <span className={styles.number}>{String(number).padStart(2, '0')}</span>}
            <span className={styles.client}>{item.name}</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>{item.region}</span>
          </p>
          <Heading className={styles.title}>
            {item.headline}
            <span className={styles.dot}>.</span>
          </Heading>
          <p className={styles.summary}>{item.summary}</p>
          <span className={styles.cta}>
            Read case study
            <span className={styles.arrow} aria-hidden="true">
              <ArrowUpRight size={16} />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
