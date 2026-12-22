'use client';

import { useEffect, useId, useRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { HERO_PIN_CITIES, HUB_CITY, MARKETS } from '../constants';
import { GLOBE_LIMB, GLOBE_VIEWBOX, startGlobe } from '../globe/globe-renderer';
import { formatClock, useNow } from '@/hooks/use-now';

const EASE = [0.16, 1, 0.3, 1] as const;

const HUB = MARKETS.find((market) => market.city === HUB_CITY) ?? MARKETS[0];
const DESTINATIONS = MARKETS.filter((market) => market !== HUB);
const PINS = HERO_PIN_CITIES.flatMap((city) => MARKETS.filter((market) => market.city === city));

/**
 * The planet. Atmosphere, ocean and limb are SVG gradients; the globe renderer draws the rest:
 * the sphere's grid and ocean dots (turning slowly left to right), and on top of them the fixed
 * land, India, the arcs to each market and the city labels. All layers share the 1536×864 space.
 */
export function HeroPlanet({ className }: { className?: string }) {
  const now = useNow();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const { width: W, height: H } = GLOBE_VIEWBOX;
  const rootRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);
  const landRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const pinRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const sphere = sphereRef.current;
    const glow = glowRef.current;
    const land = landRef.current;
    const fx = fxRef.current;
    if (!root || !sphere || !glow || !land || !fx) return;
    let stop: (() => void) | undefined;
    // Laying out the land takes a few tens of milliseconds: run it after hydration and first paint.
    const timer = window.setTimeout(() => {
      stop = startGlobe({
        root,
        sphere,
        glow,
        land,
        fx,
        hub: HUB,
        destinations: DESTINATIONS,
        pins: PINS.flatMap((pin, i) => {
          const el = pinRefs.current[i];
          return el ? [{ el, point: pin }] : [];
        }),
        reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    }, 0);
    return () => {
      window.clearTimeout(timer);
      stop?.();
    };
  }, []);

  return (
    <div ref={rootRef} className={cn('relative aspect-[16/9]', className)}>
      {/* Atmosphere haze behind the crest. It stays outside the masked layer below: a mask clips
          everything past its box, which would cut the haze's blur into a visible line. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[14%] left-1/2 h-[30%] w-[78%] -translate-x-1/2 rounded-[50%] bg-[#1b4dff]/25 blur-[80px]"
      />

      {/* The box ends in a straight cut at its bottom edge; fade it so it never shows as a line. */}
      <div
        role="img"
        aria-label="Earth with India highlighted in red and arcs from New Delhi to global markets"
        className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_86%,transparent)]"
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient
              id={`${uid}-air`}
              gradientUnits="userSpaceOnUse"
              cx={GLOBE_LIMB.cx}
              cy={GLOBE_LIMB.cy}
              r={GLOBE_LIMB.r * 1.07}
            >
              <stop offset={1 / 1.07} stopColor="#2f6bff" stopOpacity="0.6" />
              <stop offset="0.955" stopColor="#1d4ed8" stopOpacity="0.22" />
              <stop offset="1" stopColor="#1d4ed8" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id={`${uid}-ocean`}
              gradientUnits="userSpaceOnUse"
              cx={GLOBE_LIMB.cx}
              cy={GLOBE_LIMB.cy}
              r={GLOBE_LIMB.r}
            >
              <stop offset="0.45" stopColor="#010718" />
              <stop offset="0.78" stopColor="#020d2e" />
              <stop offset="0.92" stopColor="#05164a" />
              <stop offset="0.975" stopColor="#0b2a7c" />
              <stop offset="0.995" stopColor="#1f55e6" />
              <stop offset="1" stopColor="#3a74ff" />
            </radialGradient>
            {/* Faint light from the upper left gives the sphere volume. */}
            <radialGradient id={`${uid}-sheen`} gradientUnits="userSpaceOnUse" cx="420" cy="300" r="900">
              <stop offset="0" stopColor="#3b6dff" stopOpacity="0.16" />
              <stop offset="1" stopColor="#3b6dff" stopOpacity="0" />
            </radialGradient>
            <filter id={`${uid}-bloom`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#3b78ff" stopOpacity="0.25" />
              <stop offset="0.5" stopColor="#dfeaff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#3b78ff" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <circle cx={GLOBE_LIMB.cx} cy={GLOBE_LIMB.cy} r={GLOBE_LIMB.r * 1.07} fill={`url(#${uid}-air)`} />
          <circle cx={GLOBE_LIMB.cx} cy={GLOBE_LIMB.cy} r={GLOBE_LIMB.r} fill={`url(#${uid}-ocean)`} />
          <circle cx={GLOBE_LIMB.cx} cy={GLOBE_LIMB.cy} r={GLOBE_LIMB.r} fill={`url(#${uid}-sheen)`} />
          {/* Limb: soft bloom plus a hairline, brightest at the crest. */}
          <circle
            cx={GLOBE_LIMB.cx}
            cy={GLOBE_LIMB.cy}
            r={GLOBE_LIMB.r}
            fill="none"
            stroke="#3f7dff"
            strokeWidth="12"
            opacity="0.5"
            filter={`url(#${uid}-bloom)`}
          />
          <circle
            cx={GLOBE_LIMB.cx}
            cy={GLOBE_LIMB.cy}
            r={GLOBE_LIMB.r}
            fill="none"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* The turning sphere (grid and ocean dots) sits under the fixed land. */}
        <canvas ref={sphereRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        {/* Low-resolution glow (land, India, arc bloom), softened further by the blur. */}
        <canvas
          ref={glowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full opacity-70 mix-blend-screen blur-[10px]"
        />
        <canvas ref={landRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        <canvas ref={fxRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      </div>

      {/* Placed on their city by the renderer; hidden until it first draws. */}
      {PINS.map((pin, i) => {
        const highlight = pin === HUB;
        return (
          <div
            key={pin.city}
            ref={(el) => {
              pinRefs.current[i] = el;
            }}
            className={cn('pointer-events-none invisible absolute opacity-0', !highlight && 'hidden md:block')}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 1.5 + i * 0.12 }}
            >
              {highlight && (
                <span aria-hidden className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -inset-3 animate-ping rounded-full border border-dn-red/70 [animation-duration:2.4s]" />
                  <span className="block size-3 rounded-full bg-white shadow-[0_0_18px_6px_rgba(237,34,38,0.8)]" />
                </span>
              )}
              <span
                className={cn(
                  'absolute top-0 flex -translate-y-1/2 items-center gap-2 rounded-full px-3 py-1.5 font-dn-mono text-[10px] font-medium tracking-[0.08em] whitespace-nowrap uppercase backdrop-blur-md sm:text-[11px]',
                  highlight
                    ? 'left-5 bg-dn-red text-white max-[379px]:top-5 max-[379px]:left-0 max-[379px]:-translate-x-1/2 max-[379px]:translate-y-0 shadow-[0_0_28px_rgba(237,34,38,0.55)] ring-1 ring-[#ff6b6e]/60'
                    : '-left-3.5 bg-dn-ink/60 text-dn-cream ring-1 ring-dn-cream/20'
                )}
              >
                <span className={cn('size-1.5 rounded-full', highlight ? 'bg-white' : 'bg-dn-red')} />
                {pin.city} · <span suppressHydrationWarning>{now ? formatClock(now, pin.timeZone) : '--:--'}</span>
              </span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
