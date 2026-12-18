import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { LISTING_COPY } from '../constants';
import { getAllCaseStudies, getIndustryFilters, toCardData } from '../lib';
import { CaseStudyExplorer } from './CaseStudyExplorer';
import { ClosingCta } from './ClosingCta';
import shared from './shared.module.css';
import styles from './listing.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/** /case-studies: hero, industry filter with card grid, closing call to action. */
export function CaseStudiesIndex() {
  const all = getAllCaseStudies();
  const filters = getIndustryFilters();
  const items = all.map(toCardData);

  return (
    <div className={shared.root}>
      <section className={`${styles.hero} ${shared.dark}`} aria-labelledby="case-studies-title">
        <div className={`${styles.heroInner} ${shared.gutter}`}>
          <div className={styles.heroHead}>
            <h1 id="case-studies-title" className={`${styles.title} ${styles.rise}`} style={{ animationDelay: '80ms' }}>
              {LISTING_COPY.title}
              <span className={shared.dot}>.</span>
            </h1>
          </div>
          <div className={`${styles.heroDetail} ${styles.rise}`} style={{ animationDelay: '160ms' }}>
            <p className={styles.intro}>{LISTING_COPY.intro}</p>
            <dl className={styles.stats}>
              <div>
                <dt>Case studies</dt>
                <dd>{pad(all.length)}</dd>
              </div>
              <div>
                <dt>Industries</dt>
                <dd>{pad(filters.length)}</dd>
              </div>
            </dl>
            <a href="#work" className={`${shared.textLink} ${styles.jump}`}>
              Explore the work
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Decorative filmstrip of the case imagery; the cards below carry the real content. */}
        <div className={styles.strip} aria-hidden="true">
          <div className={styles.stripTrack}>
            {[...all, ...all].map((c, i) => (
              <div key={`${c.slug}-${i}`} className={styles.stripItem}>
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 18rem, 13rem"
                  className={styles.stripImage}
                />
              </div>
            ))}
          </div>
          <span className={styles.stripNote}>Concept imagery</span>
        </div>
      </section>

      <section id="work" className={`${styles.explore} ${shared.light} ${shared.gutter}`} aria-labelledby="work-title">
        <h2 id="work-title" className="sr-only">
          All case studies
        </h2>
        <CaseStudyExplorer items={items} filters={filters} />
      </section>

      <ClosingCta id="contact" body={LISTING_COPY.closingBody} />
    </div>
  );
}
