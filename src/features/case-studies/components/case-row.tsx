import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CaseSummary } from '../brief';
import { CaseBrand } from './case-brand';
import styles from './case-row.module.css';

/** Ink on the paper section; cream while the photo is open behind the row (desktop only). */
const ON_PHOTO = 'transition-colors duration-500 lg:group-hover:text-dn-cream lg:group-focus-visible:text-dn-cream';

/**
 * One case study as a row of the index, the brief's format (§08): the client's mark, industry and
 * services · headline · verified figure · arrow. The whole row opens the case. Rows sit on the light paper section; on a
 * desktop, hover (or keyboard focus) opens the case's photo behind the row from its centre line
 * under a dark wash and the text turns cream — it never moves. Below the desktop layout the photo
 * sits on top of the row instead.
 */
export function CaseRow({
  item,
  headingLevel: Heading = 'h3',
  eager = false,
}: {
  item: CaseSummary;
  headingLevel?: 'h2' | 'h3';
  /** The first row: on a phone its photo is in view as the page paints, so it should not wait. */
  eager?: boolean;
}) {
  const stat = item.stats[0];
  const position = item.imagePosition ? { objectPosition: item.imagePosition } : undefined;

  return (
    <Link
      href={item.href}
      className="group relative isolate block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dn-red"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden overflow-hidden rounded-[18px] bg-dn-ink transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(50%_0_50%_0_round_18px)] group-hover:[clip-path:inset(0_0_0_0_round_18px)] group-focus-visible:[clip-path:inset(0_0_0_0_round_18px)] lg:block"
      >
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1440px) 1280px, 92vw"
          className="scale-110 object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-focus-visible:scale-100"
          style={position}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.6)_45%,rgba(0,0,0,0.35)_100%)]" />
      </div>

      <div className="grid gap-5 py-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-11">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-dn-ink lg:hidden">
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(min-width: 640px) 92vw, calc(100vw - 40px)"
            loading={eager ? 'eager' : 'lazy'}
            className="object-cover"
            style={position}
          />
          <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-black/45 text-white backdrop-blur-md">
            <ArrowUpRight className="size-[18px]" aria-hidden />
          </span>
        </div>

        <div className="lg:col-span-3">
          {/* The client's mark: in colour on the paper; on a desktop it gives way to the white logo
              while the photo is open behind the row. */}
          <div className={cn('relative flex min-h-11 items-center text-dn-ink', ON_PHOTO)}>
            <CaseBrand
              name={item.name}
              logo={item.logo}
              emblem={item.emblem}
              size="sm"
              tone="color"
              className={item.logo ? styles.colorMark : undefined}
            />
            {item.logo && (
              <CaseBrand name={item.name} logo={item.logo} size="sm" decorative className={styles.lightMark} />
            )}
          </div>
          <p
            className={cn(
              'mt-4 flex items-center gap-2 font-dn-mono text-[11px] font-medium tracking-[0.12em] text-dn-ink/60 uppercase',
              ON_PHOTO
            )}
          >
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-dn-red" />
            {item.industry}
          </p>
          <p
            className={cn(
              ON_PHOTO,
              'mt-3 hidden max-w-[260px] text-[13.5px] leading-relaxed text-dn-ink/60 lg:block lg:group-hover:text-dn-cream/65'
            )}
          >
            {item.services}
          </p>
        </div>

        <Heading
          className={cn(
            'font-dn-display text-[clamp(26px,2.6vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-dn-ink lg:col-span-6',
            ON_PHOTO
          )}
        >
          {item.headline}
          <span className="text-dn-red">.</span>
        </Heading>

        <p className="text-[14px] leading-relaxed text-dn-ink/60 lg:hidden">{item.services}</p>

        <div className="lg:col-span-2">
          {stat && (
            <p className="flex items-baseline gap-3 lg:block">
              <span
                className={cn(
                  'font-dn-display text-[30px] leading-none font-semibold tracking-[-0.035em] text-dn-ink tabular-nums lg:block lg:text-[clamp(28px,2.4vw,36px)]',
                  ON_PHOTO
                )}
              >
                {stat.value}
              </span>
              <span
                className={cn(
                  ON_PHOTO,
                  'font-dn-serif text-[16px] leading-snug text-dn-ink/65 italic lg:mt-2 lg:block lg:group-hover:text-dn-cream/80'
                )}
              >
                {stat.label}
              </span>
            </p>
          )}
        </div>

        <span className="hidden justify-end lg:col-span-1 lg:flex">
          <span className="grid size-14 place-items-center rounded-full border border-dn-ink/15 text-dn-ink transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white group-focus-visible:border-dn-red group-focus-visible:bg-dn-red group-focus-visible:text-white">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </span>
      </div>
    </Link>
  );
}
