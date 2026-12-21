'use client';

import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { bookCallHref, CASE_STUDIES_HREF, PORTFOLIO_HREF, SERVICES_HREF } from '@/config/site';
import { Container, PAGE_TOP, PillLink } from '@/components/site/ui/primitives';
import { cn } from '@/lib/utils';
import { SERVICE_COMMON } from '../constants';
import { useIntro } from '../hooks/use-intro';
import { pad, type ServiceEntry } from '../lib';
import { HeroVisual } from './hero-visuals';
import styles from './services.module.css';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Words of a line, each rising out of its own mask, one after another. */
function RisingLine({ text, from, intro }: { text: string; from: number; intro: { ready: boolean; delay: number } }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className={styles.mask}>
            <motion.span
              className={styles.rise}
              initial={{ y: '115%' }}
              animate={intro.ready ? { y: '0%' } : undefined}
              transition={{ duration: 1.05, ease: EASE, delay: intro.delay + (from + i) * 0.075 }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  );
}

/** Fades up after the headline. */
function After({
  order,
  intro,
  className,
  children,
}: {
  order: number;
  intro: { ready: boolean; delay: number };
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={intro.ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: EASE, delay: intro.delay + 0.45 + order * 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 01 Hero. The headline is set huge across the page, its second line in the red serif, each word
 * rising out of a mask as the page opens. Under it, the promise, the two calls to action and the
 * three-part tagline on the left; on the right, one picture of real DN work, opening like a
 * shutter, with the service's glass object. On phones the heading and buttons come first.
 */
export function ServiceHero({ service, total }: { service: ServiceEntry; total: number }) {
  const intro = useIntro();
  const { hero } = service.page;
  const leadWords = hero.title.lead.split(' ').length;
  const workHref = service.slug === 'web-development' ? PORTFOLIO_HREF : CASE_STUDIES_HREF;

  return (
    <section
      aria-labelledby="service-title"
      className={cn('relative isolate overflow-clip bg-dn-paper pb-20 sm:pb-24 lg:pb-28', PAGE_TOP)}
    >
      {/* A warm light behind the picture. */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] bottom-[-10%] -z-10 h-[720px] w-[900px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.09),transparent)]"
      />

      <Container>
        <After order={-4} intro={intro}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-muted-light uppercase sm:text-[11px]"
          >
            <span className="h-px w-8 bg-dn-red" aria-hidden />
            <Link
              href={SERVICES_HREF}
              className="transition-colors hover:text-dn-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dn-red"
            >
              Services
            </Link>
            <span aria-hidden className="text-dn-ink/25">
              /
            </span>
            <span className="text-dn-ink" aria-current="page">
              {service.name}
            </span>
            <span aria-hidden className="ml-auto hidden text-dn-ink/35 sm:inline">
              {pad(service.index + 1)} / {pad(total)}
            </span>
          </nav>
        </After>

        {/* The service's number, outlined and huge, in the space beside the headline. */}
        <After
          order={-2}
          intro={intro}
          className="pointer-events-none absolute top-[150px] right-12 -z-10 hidden lg:block xl:right-20"
        >
          <span
            aria-hidden
            className={cn(
              'font-dn-display text-[clamp(200px,19vw,300px)] leading-none font-bold tracking-[-0.06em] text-dn-ink/[0.08]',
              styles.outline
            )}
          >
            {pad(service.index + 1)}
          </span>
        </After>

        <h1
          id="service-title"
          className="mt-8 font-dn-display text-[clamp(48px,8.4vw,136px)] leading-[0.94] font-semibold tracking-[-0.045em] text-dn-ink sm:mt-10"
        >
          <span className="block">
            <RisingLine text={hero.title.lead} from={0} intro={intro} />
          </span>{' '}
          <span className="block font-dn-serif text-[1.06em] font-normal tracking-[-0.02em] text-dn-red italic lg:pl-[14%]">
            <RisingLine text={hero.title.accent} from={leadWords} intro={intro} />
          </span>
        </h1>

        <div className="mt-12 grid gap-14 sm:mt-14 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="lg:col-span-5 lg:pt-4">
            <After order={0} intro={intro}>
              <p className="max-w-[520px] text-[18px] leading-relaxed text-dn-ink/70 sm:text-[20px]">{hero.promise}</p>
            </After>
            <After order={1} intro={intro} className="mt-8 flex flex-wrap gap-3">
              <PillLink href={bookCallHref(service.slug)}>{SERVICE_COMMON.bookCall}</PillLink>
              <PillLink href={workHref} variant="outline-dark" icon="none">
                {SERVICE_COMMON.explore}
              </PillLink>
            </After>
            <After order={2} intro={intro}>
              <ul className="mt-12 border-t border-dn-ink/10 lg:mt-16">
                {hero.tagline.map((part, i) => (
                  <li
                    key={part}
                    className="flex items-baseline gap-4 border-b border-dn-ink/10 py-3.5 font-dn-display text-[19px] font-medium tracking-[-0.015em] text-dn-ink sm:text-[22px]"
                  >
                    <span className="w-6 font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-red">
                      {pad(i + 1)}
                    </span>
                    {part}
                  </li>
                ))}
              </ul>
            </After>
          </div>

          <div className="lg:col-span-7">
            <HeroVisual kind={hero.visual} icon={service.icon} intro={intro} />
          </div>
        </div>
      </Container>
    </section>
  );
}
