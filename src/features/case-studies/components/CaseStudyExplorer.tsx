'use client';

import { useId, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { CaseStudyCardData } from '../types';
import { CaseStudyCard } from './CaseStudyCard';
import styles from './listing.module.css';

const ALL = 'All';

/** Industry filter + card grid. Filtering is client-side; every card is in the static HTML. */
export function CaseStudyExplorer({ items, filters }: { items: CaseStudyCardData[]; filters: string[] }) {
  const uid = useId();
  const [selected, setSelected] = useState(ALL);

  const visible = selected === ALL ? items : items.filter((item) => item.filter === selected);
  const countFor = (filter: string) =>
    filter === ALL ? items.length : items.filter((item) => item.filter === filter).length;
  const numberOf = (slug: string) => items.findIndex((item) => item.slug === slug) + 1;
  const countLabel = `${visible.length} ${visible.length === 1 ? 'case study' : 'case studies'}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-labelledby={`${uid}-filter-label`}>
          <span id={`${uid}-filter-label`} className={styles.filterLabel}>
            Filter by industry
          </span>
          {[ALL, ...filters].map((filter) => {
            const pressed = filter === selected;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={pressed}
                className={styles.filter}
                onClick={() => setSelected(filter)}
              >
                {filter === ALL ? 'All industries' : filter}
                <span className={styles.filterCount} aria-hidden="true">
                  {countFor(filter)}
                </span>
              </button>
            );
          })}
        </div>
        <p className={styles.count} aria-live="polite" aria-atomic="true">
          <span className={styles.countValue}>{String(visible.length).padStart(2, '0')}</span>
          <span className="sr-only">{countLabel}</span>
          <span aria-hidden="true">{visible.length === 1 ? 'case study' : 'case studies'}</span>
        </p>
      </div>

      <motion.ul className={styles.grid} data-filtered={selected !== ALL || undefined}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, index) => {
            const featured = selected === ALL && index === 0;
            return (
              <motion.li
                key={item.slug}
                layout="position"
                className={featured ? styles.featuredCell : styles.cell}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <CaseStudyCard
                  item={item}
                  number={numberOf(item.slug)}
                  featured={featured}
                  companion={selected === ALL && (index === 1 || index === 2)}
                  preload={featured}
                />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </MotionConfig>
  );
}
