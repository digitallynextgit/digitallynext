'use client';

import Image from 'next/image';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import styles from './design-portfolio.module.css';

type Country = { code: string; name: string };

/** Stage in design pixels; it scales as one piece, so chips and arcs always line up. */
const W = 1280;
const H = 560;
const HUB = { x: 640, y: 400 };
const R = 1500;

/**
 * Chip slots, west to east: an upper arc of seven and a lower arc of four, staggered so names never
 * collide. Countries fill them in list order; extra countries are left out of the map.
 */
const SLOTS = [
  { x: 100, y: 220 },
  { x: 210, y: 300 },
  { x: 290, y: 133 },
  { x: 420, y: 250 },
  { x: 475, y: 84 },
  { x: 640, y: 70 },
  { x: 805, y: 84 },
  { x: 860, y: 250 },
  { x: 990, y: 133 },
  { x: 1070, y: 300 },
  { x: 1180, y: 220 },
];

const arc = ({ x, y }: { x: number; y: number }) =>
  `M ${HUB.x} ${HUB.y} Q ${(HUB.x + x) / 2} ${y - 60} ${x} ${y}`;

const flag = (code: string) => `https://flagcdn.com/w80/${code}.png`;

const EASE = [0.16, 1, 0.3, 1] as const;
/** Choreography, in seconds: home lights up, then each arc draws out to its country in turn. */
const HOME_AT = 0.1;
const FIRST_ARC_AT = 0.25;
const ARC_STAGGER = 0.05;
const DRAW = 0.6;
/** Once all arcs are out, a pulse of light keeps leaving home for each country. */
const PULSE_STAGGER = 0.14;

/**
 * The section's finale: a dotted planet with a red rim of light and home (New Delhi) on its horizon.
 * The first time it scrolls into view, a flight arc draws out from home to each market in turn and
 * the country pops up as its arc lands; after that, pulses of light keep travelling out along the
 * arcs and the chips drift.
 */
export function HorizonMap({ hub, countries }: { hub: Country; countries: Country[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -25% 0px' });
  const placed = countries
    .slice(0, SLOTS.length)
    .map((country, i) => ({ country, slot: SLOTS[i]!, at: FIRST_ARC_AT + i * ARC_STAGGER }));
  const pulsesFrom = FIRST_ARC_AT + placed.length * ARC_STAGGER + DRAW;

  return (
    <div ref={ref} className="relative mx-auto aspect-[1280/560] w-full max-w-[1280px]">
      <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
        <defs>
          {/* Sized to the glow ellipse itself, so it fades out exactly at its edge: no visible dome. */}
          <radialGradient id="gr-atmo">
            <stop offset="0" stopColor="#ED2226" stopOpacity="0.62" />
            <stop offset="0.4" stopColor="#ED2226" stopOpacity="0.2" />
            <stop offset="1" stopColor="#ED2226" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gr-surface" cx={HUB.x} cy={HUB.y} r="900" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#3a0f11" />
            <stop offset="0.45" stopColor="#120808" />
            <stop offset="1" stopColor="#050505" />
          </radialGradient>
          <pattern id="gr-dots" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.1" fill="#F3EDE2" fillOpacity="0.28" />
          </pattern>
          <linearGradient id="gr-fade" x1="0" y1={HUB.y} x2="0" y2={HUB.y + 190} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="gr-dot-mask">
            <rect x={-W} y="0" width={W * 3} height={H * 2} fill="url(#gr-fade)" />
          </mask>
          <linearGradient id="gr-rim" x1="-120" y1="0" x2={W + 120} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ff6b6e" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ff8a8c" />
            <stop offset="1" stopColor="#ff6b6e" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx={HUB.x} cy={HUB.y} rx="980" ry="300" fill="url(#gr-atmo)" />
        <circle cx={HUB.x} cy={HUB.y + R} r={R} fill="url(#gr-surface)" />
        <circle cx={HUB.x} cy={HUB.y + R} r={R} fill="url(#gr-dots)" mask="url(#gr-dot-mask)" />
        <circle cx={HUB.x} cy={HUB.y + R} r={R} fill="none" stroke="url(#gr-rim)" strokeWidth="2" />

        {placed.map(({ country, slot, at }) => (
          <motion.path
            key={`arc-${country.code}`}
            d={arc(slot)}
            fill="none"
            stroke="#ED2226"
            strokeOpacity="0.5"
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ pathLength: { duration: DRAW, ease: EASE, delay: at }, opacity: { duration: 0.2, delay: at } }}
          />
        ))}
        {placed.map(({ country, slot }, i) => (
          <path
            key={`pulse-${country.code}`}
            d={arc(slot)}
            pathLength={1}
            fill="none"
            stroke="#ff8a8c"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={cn(styles.comet, inView && styles.cometOn)}
            style={{ animationDelay: `${pulsesFrom + i * PULSE_STAGGER}s` }}
          />
        ))}
        {placed.map(({ country, slot, at }) => (
          <motion.circle
            key={`end-${country.code}`}
            cx={slot.x}
            cy={slot.y}
            r="3.5"
            fill="#ED2226"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 420, damping: 18, delay: at + DRAW * 0.8 }}
          />
        ))}

        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : undefined}
          transition={{ type: 'spring', stiffness: 300, damping: 16, delay: HOME_AT }}
        >
          <circle cx={HUB.x} cy={HUB.y} r="9" fill="#ED2226" opacity="0.45" className={styles.pulse} />
          <circle cx={HUB.x} cy={HUB.y} r="5" fill="#fff" />
        </motion.g>
      </svg>

      {placed.map(({ country, slot, at }, i) => (
        <span
          key={country.code}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${(slot.x / W) * 100}%`, top: `${(slot.y / H) * 100}%` }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ type: 'spring', stiffness: 320, damping: 20, delay: at + DRAW * 0.75 }}
          >
            <span className={cn(styles.bob, 'block')} style={{ animationDelay: `${i * -0.7}s` }}>
              <Chip country={country} />
            </span>
          </motion.span>
        </span>
      ))}

      <span
        className="absolute -translate-x-1/2"
        style={{ left: `${(HUB.x / W) * 100}%`, top: `${((HUB.y + 26) / H) * 100}%` }}
      >
        <motion.span
          className="block"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE, delay: HOME_AT }}
        >
          <Chip country={hub} home />
        </motion.span>
      </span>
    </div>
  );
}

/** A country as a frosted pill with a round flag; `home` is the red one. */
export function Chip({ country, home = false }: { country: Country; home?: boolean }) {
  return (
    <span
      className={cn(
        'flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 font-dn-mono text-[10px] font-medium tracking-[0.08em] whitespace-nowrap uppercase backdrop-blur-md',
        home
          ? 'bg-dn-red text-white shadow-[0_0_30px_rgba(237,34,38,0.6)] ring-1 ring-[#ff6b6e]/60'
          : 'bg-dn-ink/70 text-dn-cream/90 ring-1 ring-dn-cream/15'
      )}
    >
      <Image src={flag(country.code)} alt="" width={40} height={40} className="size-5 rounded-full object-cover" />
      {country.name}
    </span>
  );
}
