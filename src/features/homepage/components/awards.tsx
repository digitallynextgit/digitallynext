import type { CSSProperties } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ALLIANCES, AWARD } from '../constants';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

/* ---------- Award badge ---------- */

/**
 * The official CorporateLiveWire winner badge, supplied by DN, with a soft shadow pooled under its
 * point. The stray shadow along its top edge, outside the pennant, was trimmed from the file.
 */
function AwardBadge() {
  const { badge } = AWARD;
  return (
    <div className="relative w-full">
      <div
        aria-hidden
        className="absolute inset-x-[14%] -bottom-5 h-8 bg-[radial-gradient(closest-side,rgba(0,0,0,0.75),transparent)]"
      />
      <Image
        src={badge.src}
        alt={badge.alt}
        width={badge.width}
        height={badge.height}
        sizes="(min-width: 1024px) 176px, 160px"
        className="relative h-auto w-full"
      />
    </div>
  );
}

/* ---------- Section ---------- */

const RINGS_STYLE: CSSProperties = {
  backgroundImage: 'repeating-radial-gradient(circle at center, transparent 0 46px, rgba(255,255,255,0.045) 46px 47px)',
  maskImage: 'radial-gradient(circle at center, black 20%, transparent 68%)',
  WebkitMaskImage: 'radial-gradient(circle at center, black 20%, transparent 68%)',
};

/**
 * Wide logos are drawn shorter than tall ones so they look about the same size. Matching areas
 * exactly (a square root) shrank the wide WASME lockup too far, so the curve is gentle.
 */
const logoScale = (width: number, height: number) => Math.min(1, Math.pow(1.7 / (width / height), 0.25)).toFixed(2);

/** A 1px gradient border: light catches the top-left edge, red the bottom-right. */
const CARD_EDGE =
  'rounded-[28px] bg-[linear-gradient(140deg,rgba(243,237,226,0.24),rgba(243,237,226,0.05)_38%,rgba(243,237,226,0.03)_62%,rgba(237,34,38,0.4))] p-px shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]';
const CARD_FACE = 'relative isolate overflow-hidden rounded-[27px] bg-[#121013]';
/** A hairline of light along each card's top edge. */
const TOP_LIGHT = 'absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-dn-cream/30 to-transparent';

export function Awards() {
  return (
    // No background of its own: the page's ink shows through below the white What / Who / How sheet.
    <section
      id="awards"
      aria-labelledby="awards-title"
      className="relative scroll-mt-24 overflow-x-clip pt-16 pb-20 text-dn-cream sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-[120px]"
    >
      {/* Stage light behind the award. A gradient, not a blur, so scrolling stays smooth. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[8%] mx-auto h-[900px] max-w-[1400px] bg-[radial-gradient(ellipse_at_center,rgba(237,34,38,0.11),rgba(237,34,38,0.035)_40%,transparent_68%)]"
      />

      <Container className="relative">
        <Reveal className="text-center">
          <SectionHeading id="awards-title" lead="Awards &" accent="Recognition" tone="dark" />
        </Reveal>

        {/* Full width, two equal halves: the award card on the left, the alliances on the right. */}
        <div className="mt-10 grid items-stretch gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          {/*
            Compact: the badge already says who gave the award, for what and when, so the text beside
            it names the awarding body once and adds one line, instead of repeating the badge.
          */}
          <Reveal delay={0.1}>
            <article className={cn(CARD_EDGE, 'h-full')}>
              <div
                className={cn(
                  CARD_FACE,
                  'grid h-full items-center justify-items-center gap-7 px-6 py-9 text-center sm:grid-cols-[auto_minmax(0,1fr)] sm:justify-items-start sm:gap-10 sm:px-10 sm:py-12 sm:text-left'
                )}
              >
                <span aria-hidden className={TOP_LIGHT} />
                <div className="relative w-[156px] sm:w-[176px] lg:w-[196px]">
                  <div
                    aria-hidden
                    className="absolute -inset-[45%] -z-10 bg-[radial-gradient(circle_at_center,rgba(237,34,38,0.3),rgba(237,34,38,0.07)_42%,transparent_66%)]"
                  />
                  <div aria-hidden className="absolute -inset-[70%] -z-10" style={RINGS_STYLE} />
                  <AwardBadge />
                </div>

                <div>
                  <p className="font-dn-mono text-[10px] tracking-[0.16em] text-dn-cream/50 uppercase sm:text-[11px]">
                    {AWARD.body}
                  </p>
                  <h3 className="mt-3 font-dn-display text-[clamp(30px,2.9vw,42px)] leading-[1.05] font-semibold tracking-[-0.025em]">
                    {AWARD.title}{' '}
                    <span className="bg-gradient-to-r from-[#ff6b5f] to-dn-red bg-clip-text pr-1 font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-transparent italic">
                      {AWARD.edition}
                    </span>
                  </h3>
                  <p className="mt-3 text-[15px] text-dn-cream/60 sm:text-base">{AWARD.summary}</p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Not in a card: the logos stand on the page itself, one per row, between fine hairlines. */}
          <Reveal delay={0.15} className="flex flex-col justify-center">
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
              className="mt-2 divide-y divide-dn-cream/10 [--logo-h:62px] sm:[--logo-h:76px] lg:[--logo-h:84px]"
            >
              {ALLIANCES.map(({ name, logo }) => (
                <li key={name} className="flex items-center justify-center py-6 lg:py-7">
                  <Image
                    src={logo.src}
                    alt={name}
                    width={logo.width}
                    height={logo.height}
                    sizes="320px"
                    className="w-auto max-w-full transition-transform duration-500 hover:scale-[1.04]"
                    style={{ height: `calc(var(--logo-h) * ${logoScale(logo.width, logo.height)})` }}
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
