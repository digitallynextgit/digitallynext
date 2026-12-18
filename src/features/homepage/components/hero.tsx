'use client';

import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { CONTACT_HREF } from '@/config/site';
import { HeroPlanet } from './hero-planet';
import { PillLink } from '@/components/site/ui/primitives';

const EASE = [0.16, 1, 0.3, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

/** Soft top-lit sheen on the cream headline words. */
const SHEEN = 'bg-[linear-gradient(180deg,#fdfaf3_25%,#d3cbbc_100%)] bg-clip-text text-transparent';

/** Pin-sharp stars from tiled 1px gradients: three tile sizes so the repeat never reads as a grid. */
const star = (x: string, y: string, a: number, s = 1) =>
  `radial-gradient(${s}px ${s}px at ${x} ${y}, rgba(255,255,255,${a}), transparent)`;

const STARS_FAINT: CSSProperties = {
  backgroundImage: [
    star('8%', '14%', 0.55),
    star('31%', '62%', 0.4),
    star('52%', '27%', 0.5),
    star('74%', '81%', 0.35),
    star('91%', '43%', 0.5),
    star('18%', '88%', 0.3),
    star('12%', '37%', 0.45),
    star('44%', '91%', 0.3),
    star('63%', '8%', 0.5),
    star('86%', '66%', 0.4),
  ].join(','),
  backgroundSize:
    '263px 263px, 263px 263px, 263px 263px, 263px 263px, 263px 263px, 263px 263px, 377px 377px, 377px 377px, 377px 377px, 377px 377px',
};

const STARS_BRIGHT: CSSProperties = {
  backgroundImage: [star('23%', '31%', 0.9, 1.5), star('71%', '19%', 0.8, 1.5), star('47%', '74%', 0.7, 1.5)].join(','),
  backgroundSize: '541px 541px',
};

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#000] text-dn-cream"
    >
      {/* Starfield, fading out before the horizon. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_0%,#000_40%,transparent_78%)]"
      >
        <div className="absolute inset-0" style={STARS_FAINT} />
        <div className="absolute inset-0 animate-dn-twinkle" style={STARS_BRIGHT} />
      </div>

      {/* Text block — the planet always starts just below it, whatever the viewport height. */}
      <div className="relative z-10 flex flex-col items-center px-5 pt-[clamp(104px,15vh,140px)] text-center">
        <motion.p
          {...rise(0.1)}
          className="flex items-center gap-3 font-dn-mono text-[11px] tracking-[0.26em] text-dn-cream/70 uppercase sm:gap-4 sm:text-xs"
        >
          <span className="h-px w-6 bg-dn-red sm:w-10" aria-hidden />
          Global Marketing Partners
          <span className="h-px w-6 bg-dn-red sm:w-10" aria-hidden />
        </motion.p>

        <motion.h1
          id="hero-title"
          {...rise(0.2)}
          className="mt-6 font-dn-display text-[length:clamp(30px,min(calc((100vw_-_40px)_/_9.8),8.4vh),70px)] leading-[1.12] font-semibold tracking-[-0.015em] sm:mt-7"
        >
          {/* Gradient only on the sans words: the global .text-transparent sets an inherited
              -webkit-text-fill-color, which would also blank out the red serif. */}
          <span className={SHEEN}>Solving problems of</span>
          <br />
          <span className={SHEEN}>the</span>{' '}
          <span className="font-dn-serif text-[1.12em] font-normal tracking-[0.005em] text-dn-red italic [text-shadow:0_0_36px_rgba(237,34,38,0.35)]">
            emerging world.
          </span>
        </motion.h1>

        <motion.div {...rise(0.35)} className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
          <PillLink href={CONTACT_HREF}>Let’s Talk Growth</PillLink>
          <PillLink href="#brands" variant="outline-light">
            Explore our brands
          </PillLink>
        </motion.div>
      </div>

      {/* Planet: the crest sits ~20–30px below the CTAs; India stays centred at every width.
          Width also follows the viewport height (planet visible ≈ 0.43 × width below the crest),
          so on tall phones it still reaches the fold instead of leaving a black band. */}
      <div className="relative min-h-[300px] flex-1 sm:min-h-[260px]">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}
          className="absolute top-2 left-1/2 w-[max(100%,880px,calc((100svh_-_380px)_*_2.3))] -translate-x-1/2 -translate-y-[23%]"
        >
          <HeroPlanet />
        </motion.div>
      </div>
    </section>
  );
}
