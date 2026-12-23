import type { CSSProperties } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ALLIANCES, AWARDS } from '../constants';
import type { Award } from '../types';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

/* ---------- Sizes ---------- */

type Heights = readonly (readonly [minWidth: number, height: number])[];

/** How tall each award is drawn, widest screens first. STAGE_CLASS below must match. */
const STAGE_HEIGHTS: Heights = [
  [1280, 232],
  [1024, 196],
  [640, 200],
  [0, 148],
];
const STAGE_CLASS = 'h-[148px] sm:h-[200px] lg:h-[196px] xl:h-[232px]';

/** The alliance logos' base height, widest screens first. The --logo-h values below must match. */
const LOGO_HEIGHTS: Heights = [
  [1024, 72],
  [640, 56],
  [0, 34],
];

/** A `sizes` list built from the height an image is drawn at, so the browser fetches the width it shows. */
function sizesFor(heights: Heights, width: number, height: number, scale = 1) {
  return heights
    .map(([min, h]) => {
      const px = Math.ceil((h * scale * width) / height);
      return min ? `(min-width: ${min}px) ${px}px` : `${px}px`;
    })
    .join(', ');
}

/**
 * Wide logos are drawn shorter than tall ones so they look about the same size. Matching areas
 * exactly (a square root) shrank the wide WASME lockup too far, so the curve is gentle.
 */
const logoScale = (width: number, height: number) => Math.min(1, Math.pow(1.7 / (width / height), 0.25)).toFixed(2);

/* ---------- Award card ---------- */

const RINGS_STYLE: CSSProperties = {
  backgroundImage: 'repeating-radial-gradient(circle at center, transparent 0 46px, rgba(255,255,255,0.045) 46px 47px)',
  maskImage: 'radial-gradient(circle at center, black 20%, transparent 68%)',
  WebkitMaskImage: 'radial-gradient(circle at center, black 20%, transparent 68%)',
};

/** A 1px gradient border: light catches the top-left edge, red the bottom-right. */
const CARD_EDGE =
  'rounded-[20px] bg-[linear-gradient(140deg,rgba(243,237,226,0.24),rgba(243,237,226,0.05)_38%,rgba(243,237,226,0.03)_62%,rgba(237,34,38,0.4))] p-px shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:rounded-[28px]';
const CARD_FACE = 'relative isolate overflow-hidden rounded-[19px] bg-[#121013] sm:rounded-[27px]';
/** A hairline of light along each card's top edge. */
const TOP_LIGHT = 'absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-dn-cream/30 to-transparent';

/**
 * Every badge and trophy stands on the same floor line at the same height, so the row reads as one
 * shelf. Hover lifts only the trophy; the text under it stays still.
 */
function AwardCard({ award }: { award: Award }) {
  const { badge } = award;
  return (
    <article className={cn(CARD_EDGE, 'group h-full')}>
      <div
        className={cn(
          CARD_FACE,
          'flex h-full flex-col items-center px-3 pt-8 pb-6 text-center sm:px-5 sm:pt-10 sm:pb-8 lg:px-4 xl:px-6'
        )}
      >
        <span aria-hidden className={TOP_LIGHT} />

        <div className={cn('relative flex w-full items-end justify-center', STAGE_CLASS)}>
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(237,34,38,0.26),rgba(237,34,38,0.06)_42%,transparent_66%)]"
          />
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[240%] -translate-x-1/2 -translate-y-1/2"
            style={RINGS_STYLE}
          />
          {/* Shrinks to the trophy's width, so the shadow pools under its base and not across the card. */}
          <div className="relative h-full max-w-full">
            <div
              aria-hidden
              className="absolute inset-x-[8%] -bottom-3 h-6 bg-[radial-gradient(closest-side,rgba(0,0,0,0.8),transparent)]"
            />
            <Image
              src={badge.src}
              alt={badge.alt}
              width={badge.width}
              height={badge.height}
              sizes={sizesFor(STAGE_HEIGHTS, badge.width, badge.height)}
              className="relative h-full w-auto max-w-full object-contain object-bottom transition-transform duration-700 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            />
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          <p className="font-dn-mono text-[9px] tracking-[0.14em] text-dn-cream/50 uppercase sm:text-[11px] sm:tracking-[0.16em]">
            {award.body}
          </p>
          <h3 className="mt-2.5 font-dn-display text-[17px] leading-[1.1] font-semibold tracking-[-0.02em] sm:mt-3 sm:text-[22px] lg:text-[clamp(19px,1.7vw,25px)]">
            {award.title} {/* Never split: "of Change" or a year stays on one line. */}
            <span className="bg-gradient-to-r from-[#ff6b5f] to-dn-red bg-clip-text pr-1 font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] whitespace-nowrap text-transparent italic">
              {award.edition}
            </span>
          </h3>
          <p className="mt-2 text-[13px] leading-snug text-dn-cream/60 sm:mt-2.5 sm:text-[15px]">{award.summary}</p>
        </div>
      </div>
    </article>
  );
}

/* ---------- Section ---------- */

export function Awards() {
  return (
    // No background of its own: the page's ink shows through below the white What / Who / How sheet.
    <section
      id="awards"
      aria-labelledby="awards-title"
      className="relative scroll-mt-24 overflow-x-clip pt-16 pb-20 text-dn-cream sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-[120px]"
    >
      {/* Stage light behind the awards. A gradient, not a blur, so scrolling stays smooth. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[8%] mx-auto h-[900px] max-w-[1400px] bg-[radial-gradient(ellipse_at_center,rgba(237,34,38,0.11),rgba(237,34,38,0.035)_40%,transparent_68%)]"
      />

      <Container className="relative">
        <Reveal className="text-center">
          <SectionHeading id="awards-title" lead="Awards &" accent="Recognition" tone="dark" />
        </Reveal>

        {/* One row of four on desktop, two by two below that. */}
        <ul
          aria-labelledby="awards-title"
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-4 lg:gap-6"
        >
          {AWARDS.map((award, i) => (
            <li key={award.badge.src}>
              <Reveal delay={0.06 * i} className="h-full">
                <AwardCard award={award} />
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Under the awards, not in a card: the logos stand on the page itself, between fine hairlines. */}
        <Reveal delay={0.1} className="mt-14 sm:mt-16 lg:mt-20">
          <div className="flex items-center gap-4 sm:gap-6">
            <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-dn-cream/15" />
            <h3
              id="alliances-title"
              className="font-dn-mono text-[10px] font-normal tracking-[0.16em] text-dn-cream/50 uppercase sm:text-[11px]"
            >
              In alliance with
            </h3>
            <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-dn-cream/15" />
          </div>
          <ul
            aria-labelledby="alliances-title"
            className="mx-auto mt-4 grid max-w-[1040px] grid-cols-3 divide-x divide-dn-cream/10 [--logo-h:34px] sm:mt-6 sm:[--logo-h:56px] lg:[--logo-h:72px]"
          >
            {ALLIANCES.map(({ name, logo }) => {
              const scale = logoScale(logo.width, logo.height);
              return (
                <li key={name} className="flex items-center justify-center px-2 py-5 sm:px-6 sm:py-7">
                  <Image
                    src={logo.src}
                    alt={name}
                    width={logo.width}
                    height={logo.height}
                    sizes={sizesFor(LOGO_HEIGHTS, logo.width, logo.height, Number(scale))}
                    className="w-auto max-w-full object-contain transition-transform duration-500 hover:scale-[1.04]"
                    style={{ height: `calc(var(--logo-h) * ${scale})` }}
                  />
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
