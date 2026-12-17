import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES_PATH, DETAIL_CLOSING_BODY, SERVICE_NAMES } from '../constants';
import { getAllCaseStudies, getNextCaseStudy, getRelatedCaseStudies, splitH1, toCardData } from '../lib';
import type { CaseStudy } from '../types';
import { CaseStudyCard } from './CaseStudyCard';
import { ClosingCta } from './ClosingCta';
import { Reveal } from './Reveal';
import shared from './shared.module.css';
import styles from './detail.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/** A single case study: hero, brief, Think / Act / Disrupt, related work and a closing call to action. */
export function CaseStudyArticle({ caseStudy: c }: { caseStudy: CaseStudy }) {
  const all = getAllCaseStudies();
  const position = all.findIndex((x) => x.slug === c.slug) + 1;
  const related = getRelatedCaseStudies(c);
  const next = getNextCaseStudy(c);
  const { lead, rest } = splitH1(c);

  return (
    <div className={shared.root}>
      <article>
        {/* ---------- Hero ---------- */}
        <header className={`${styles.hero} ${shared.dark}`}>
          <div className={shared.gutter}>
            <nav className={styles.topbar} aria-label="Case study navigation">
              <Link href={CASE_STUDIES_PATH} className={shared.textLink}>
                <ArrowLeft size={16} aria-hidden="true" data-dir="left" />
                All case studies
              </Link>
              {position > 0 && (
                <p className={styles.position}>
                  Case study <span className={styles.positionValue}>{pad(position)}</span>
                  <span aria-hidden="true"> / </span>
                  <span className="sr-only"> of </span>
                  {pad(all.length)}
                </p>
              )}
            </nav>

            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <h1 className={`${styles.h1} ${styles.rise}`} style={{ animationDelay: '60ms' }}>
                  {lead ? (
                    <>
                      <span className={styles.client}>{lead}</span>
                      <span className="sr-only">: </span>
                      <span className={styles.h1Rest}>{rest}</span>
                    </>
                  ) : (
                    rest
                  )}
                </h1>
                <p className={`${styles.display} ${styles.rise}`} style={{ animationDelay: '120ms' }}>
                  {c.headline}
                  <span className={shared.dot}>.</span>
                </p>
                <p className={`${styles.summary} ${styles.rise}`} style={{ animationDelay: '180ms' }}>
                  {c.summary}
                </p>
                <div
                  className={`${shared.actions} ${styles.heroActions} ${styles.rise}`}
                  style={{ animationDelay: '240ms' }}
                >
                  <a href="#story" className={shared.btn}>
                    Explore the story
                    <ArrowDown size={17} aria-hidden="true" data-dir="down" />
                  </a>
                  <a href="#contact" className={shared.btn}>
                    Discuss a project
                    <ArrowUpRight size={17} aria-hidden="true" data-dir="up" />
                  </a>
                </div>
              </div>

              <figure className={styles.heroMedia}>
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={styles.heroImage}
                />
                <figcaption className={styles.concept}>Concept imagery</figcaption>
              </figure>
            </div>

            <dl className={styles.glance} aria-label="Project at a glance">
              <div className={styles.glanceItem}>
                <dt>Industry</dt>
                <dd>{c.industry}</dd>
              </div>
              <div className={styles.glanceItem}>
                <dt>Market</dt>
                <dd>{c.region}</dd>
              </div>
              <div className={styles.glanceItem}>
                <dt>Project scope</dt>
                <dd>{c.scope}</dd>
              </div>
              <div className={`${styles.glanceItem} ${styles.glanceHighlight}`}>
                <dt>{c.highlightLabel}</dt>
                <dd>{c.highlight}</dd>
              </div>
            </dl>
          </div>
        </header>

        {/* ---------- The brief ---------- */}
        <section
          id="story"
          className={`${styles.brief} ${shared.light} ${shared.gutter}`}
          aria-labelledby="brief-title"
        >
          <Reveal className={styles.briefGrid}>
            <div>
              <h2 id="brief-title" className={shared.heading}>
                The brief<span className={shared.dot}>.</span>
              </h2>
            </div>
            <div className={styles.briefBody}>
              <p className={styles.lede}>{c.overview}</p>
              <p className={styles.category}>
                <span className={styles.label}>Category</span>
                <span>{c.category}</span>
              </p>
            </div>
          </Reveal>
        </section>

        {/* ---------- Think / Act ---------- */}
        <section className={`${styles.approach} ${shared.light} ${shared.gutter}`} aria-labelledby="approach-title">
          <Reveal>
            <h2 id="approach-title" className={`${shared.heading} ${styles.approachHeading}`}>
              The intelligence behind the work<span className={shared.dot}>.</span>
            </h2>
          </Reveal>

          <div className={styles.deck}>
            <Reveal className={styles.think}>
              <article className={styles.panel}>
                <p className={styles.step}>
                  <span className={styles.stepNo}>01</span> Think
                </p>
                <h3 className={styles.panelTitle}>The challenge</h3>
                <p className={styles.panelText}>{c.challenge}</p>
                <div className={styles.objective}>
                  <h4 className={styles.label}>The objective</h4>
                  <p>{c.objective}</p>
                </div>
              </article>
            </Reveal>

            <Reveal className={styles.act} delay={0.12}>
              <article className={`${styles.panel} ${styles.actPanel}`}>
                <figure className={styles.actMedia}>
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className={styles.actImage}
                  />
                  <figcaption className={styles.concept}>Concept imagery</figcaption>
                </figure>
                <div className={styles.actCopy}>
                  <p className={styles.step}>
                    <span className={styles.stepNo}>02</span> Act
                  </p>
                  <h3 className={styles.panelTitle}>Our approach</h3>
                  <p className={styles.panelText}>{c.work}</p>
                </div>
              </article>
            </Reveal>
          </div>

          <Reveal className={styles.deliverables}>
            <h3 className={styles.label}>Deliverables</h3>
            <ul className={styles.chips}>
              {c.services.map((key) => (
                <li key={key} className={styles.chip}>
                  {SERVICE_NAMES[key]}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ---------- Outcome ---------- */}
        <section className={`${styles.outcome} ${shared.dark} ${shared.gutter}`} aria-labelledby="outcome-title">
          <Reveal className={styles.outcomeGrid}>
            <div>
              <p className={styles.step}>
                <span className={styles.stepNo}>03</span> Disrupt
              </p>
              <h2 id="outcome-title" className={shared.heading}>
                The outcome<span className={shared.dot}>.</span>
              </h2>
              <p className={styles.result}>{c.result}</p>
            </div>
            <div className={styles.highlight}>
              <p className={styles.highlightLabel}>{c.highlightLabel}</p>
              <p className={styles.highlightValue}>{c.highlight}</p>
              <p className={styles.qualifier}>{c.qualifier}</p>
            </div>
          </Reveal>
        </section>

        {/* ---------- More work ---------- */}
        <section className={`${styles.related} ${shared.light} ${shared.gutter}`} aria-labelledby="related-title">
          <Reveal className={styles.relatedHead}>
            <h2 id="related-title" className={shared.heading}>
              More of our work<span className={shared.dot}>.</span>
            </h2>
            <Link href={CASE_STUDIES_PATH} className={shared.textLink}>
              View all case studies
              <ArrowRight size={16} aria-hidden="true" data-dir="right" />
            </Link>
          </Reveal>
          <ul className={styles.relatedGrid}>
            {related.map((r) => (
              <li key={r.slug}>
                <CaseStudyCard item={toCardData(r)} />
              </li>
            ))}
          </ul>

          <Link href={`${CASE_STUDIES_PATH}/${next.slug}`} className={styles.next}>
            <span className={styles.nextThumb} aria-hidden="true">
              <Image src={next.image} alt="" fill sizes="10rem" className={styles.nextImage} />
            </span>
            <span className={styles.nextCopy}>
              <span className={styles.nextLabel}>Next case</span>
              <span className={styles.nextName}>{next.name}</span>
              <span className={styles.nextHeadline}>{next.headline}</span>
            </span>
            <span className={styles.nextArrow} aria-hidden="true">
              <ArrowRight size={22} />
            </span>
          </Link>
        </section>
      </article>

      <ClosingCta id="contact" body={DETAIL_CLOSING_BODY} />
    </div>
  );
}
