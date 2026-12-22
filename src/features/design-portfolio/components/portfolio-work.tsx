'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { FILTERS, SITES, WORK } from '../constants';
import type { PortfolioFilter, PortfolioSite } from '../types';
import styles from './design-portfolio.module.css';
import { SitePreview } from './site-preview';
import { WorkReel } from './work-reel';

/**
 * The work on black: filter chips, then the sites. From lg up they play as a pinned scroll reel
 * (WorkReel); below that, every site is a large preview card with what it achieved.
 */
export function PortfolioWork() {
  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const visible = filter === 'all' ? SITES : SITES.filter((site) => site.categories.includes(filter));
  const count = (key: PortfolioFilter) =>
    key === 'all' ? SITES.length : SITES.filter((site) => site.categories.includes(key)).length;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-24 bg-black py-20 text-dn-cream sm:py-24 lg:pt-[120px] lg:pb-0"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SectionHeading id="work-title" lead={WORK.lead} accent={WORK.accent} tone="dark" className="lg:col-span-7" />
          <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-cream/60 lg:col-span-5">{WORK.body}</p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12 lg:mt-14">
          <div role="group" aria-label="Filter websites" className={styles.chips}>
            {FILTERS.map((f) => {
              const n = count(f.key);
              if (n === 0) return null;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={styles.chip}
                >
                  {f.label}
                  <span className={styles.chipCount}>{n}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <p aria-live="polite" className="sr-only">
          {visible.length} {visible.length === 1 ? 'website' : 'websites'} shown
        </p>

        <ul key={filter} className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:hidden">
          {visible.map((site, i) => (
            <li key={site.url}>
              <Reveal y={20} delay={(i % 2) * 0.08}>
                <SiteCard site={site} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <WorkReel key={filter} sites={visible} className="mt-16 hidden lg:block" />
    </section>
  );
}

function SiteCard({ site }: { site: PortfolioSite }) {
  return (
    <article className="group relative">
      <div className="relative">
        <SitePreview site={site} sizes="(min-width: 1440px) 640px, (min-width: 768px) 46vw, calc(100vw - 40px)" />
        {/* Opens the site; turns red on hover. */}
        <span
          aria-hidden
          className="absolute right-4 bottom-4 z-[3] grid size-12 place-items-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-dn-red"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <h3 className={cn('font-dn-display font-semibold text-dn-cream', styles.siteTitle)}>
          <a href={site.href} target="_blank" rel="noopener noreferrer" className={styles.stretch}>
            {site.name}
            <span className="sr-only"> (opens {site.url} in a new tab)</span>
          </a>
        </h3>
        <span className="shrink-0 text-[14px] font-medium text-dn-red">{site.platform}</span>
      </div>
      <p className="mt-2 text-[14px] text-dn-cream/55">{site.tags.join(' · ')}</p>

      <p className="mt-5 text-[16px] leading-relaxed text-dn-cream/60">{site.summary}</p>
      <p className="mt-4 flex gap-3 text-[15px] leading-relaxed text-dn-cream/85">
        <Check className="mt-1 size-4 shrink-0 text-dn-red" strokeWidth={2.5} aria-hidden />
        {site.result}
      </p>
    </article>
  );
}
