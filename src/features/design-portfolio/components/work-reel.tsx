'use client';

import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { getLenis } from '@/components/site/ui/smooth-scroll';
import { cn } from '@/lib/utils';
import type { PortfolioSite } from '../types';
import styles from './design-portfolio.module.css';
import { SitePreview } from './site-preview';

/** Page scroll spent on each site, as a share of the viewport height. */
const STEP_VH = 0.6;
/** Degrees between neighbouring cards on the drum. */
const ARC = 30;
/** Gap between neighbouring cards along the drum, in px. */
const GAP = 56;
/** Viewing distance for the drum, in px. */
const PERSPECTIVE = 1700;
/** How quickly the reel catches up with the scroll (higher is snappier). */
const FOLLOW = 8.5;
/** After the scroll rests this long (ms), the reel settles on the nearest site. */
const SETTLE_AFTER = 170;
const STARS = 150;
/** The names wrap a curved wall: its radius and the viewing distance, as shares of the stage width. */
const BEND_RADIUS = 0.62;
const BEND_PERSPECTIVE = 0.5;
/** How far round the wall (radians) a letter may sit before it is dropped. */
const BEND_LIMIT = 1.1;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
/** A summary's opening clause (before its " - " aside), so the panel stays short and never cut off. */
const lead = (summary: string) => summary.split(' - ')[0]?.trim() ?? summary;

type Star = { x: number; y: number; z: number };
type Glyph = { el: HTMLSpanElement; cx: number };

/**
 * The work as a pinned reel (after eugenetkv.com): the page scroll turns a drum of site previews,
 * the site names slide past behind it in huge type bent round a curved wall (the middle sits back,
 * the ends swing toward you), a star field drifts with the motion, and the reel settles on a site
 * whenever the scroll rests. The edges go soft so the middle of the screen holds the focus, and
 * the card in focus carries a see-through name bar along its foot: it rises in as the card
 * arrives and fades slowly as the card turns up and away. Everything per-frame is written straight to
 * the DOM in one rAF loop; React only re-renders when the active site changes.
 */
export function WorkReel({ sites, className }: { sites: PortfolioSite[]; className?: string }) {
  const n = sites.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const root = rootRef.current;
    if (!root) return;
    const y = root.getBoundingClientRect().top + window.scrollY + index * window.innerHeight * STEP_VH;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const canvas = starsRef.current;
    if (!root || !stage || !track || !canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let centers: number[] = [];
    let glyphs: Glyph[] = [];
    let painted = Number.NaN;
    let dpr = 1;
    const measure = () => {
      centers = nameRefs.current.map((el) => (el ? el.offsetLeft + el.offsetWidth / 2 : 0));
      // Each letter's resting centre along the flat track, before the wall bends it. A name's
      // blur makes it the offset parent of its letters, so walk the offsets up to the track.
      glyphs = Array.from(track.querySelectorAll<HTMLSpanElement>('[data-glyph]'), (el) => {
        let x = el.offsetLeft + el.offsetWidth / 2;
        for (
          let p = el.offsetParent as HTMLElement | null;
          p && p !== track;
          p = p.offsetParent as HTMLElement | null
        ) {
          x += p.offsetLeft;
        }
        return { el, cx: x };
      });
      painted = Number.NaN;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);

    /** Lays out the drum, the name bars and the bent names for a reel position. */
    const paint = (current: number) => {
      // The drum: each card sits on a cylinder, turned by its distance from the active slot.
      const cardH = cardRefs.current[0]?.offsetHeight ?? 360;
      const radius = (cardH + GAP) / ((ARC * Math.PI) / 180);
      const half = stage.offsetHeight / 2;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const d = i - current;
        const theta = d * ARC;
        if (Math.abs(theta) > 100) {
          card.style.visibility = 'hidden';
          return;
        }
        const rad = (theta * Math.PI) / 180;
        const ad = Math.abs(d);
        const lift = radius * Math.sin(rad);
        const sink = radius * (1 - Math.cos(rad));
        card.style.visibility = 'visible';
        card.style.transform = `translate3d(-50%, -50%, 0) translate3d(0, ${lift}px, ${-sink}px) rotateX(${-theta}deg)`;
        // Every card stays fully opaque and sharp until half of it has left the screen (its middle,
        // as the perspective draws it, crosses the top or bottom edge); only then does it soften.
        const middle = (Math.abs(lift) * PERSPECTIVE) / (PERSPECTIVE + sink);
        const out = clamp((middle - half) / (cardH / 4), 0, 1);
        card.style.filter = out < 0.01 ? 'none' : `blur(${out * 5}px) brightness(${1 - out * 0.5})`;
        card.style.zIndex = String(100 - Math.round(ad * 10));

        // The name bar: in quickly as the card arrives from below, out slowly as it turns up.
        const bar = barRefs.current[i];
        if (bar) {
          const raw = d >= 0 ? 1 - d * 2.5 : 1 + d * 1.1;
          const t = clamp(raw, 0, 1);
          const on = t * t * (3 - 2 * t);
          bar.style.opacity = String(on);
          bar.style.transform = `translateY(${(1 - on) * 100}%)`;
        }
      });

      // The names behind: slide so the active one is centred; the rest go soft.
      const lo = Math.floor(current);
      const hi = Math.min(n - 1, lo + 1);
      const centre = (centers[lo] ?? 0) + ((centers[hi] ?? 0) - (centers[lo] ?? 0)) * (current - lo);
      const width = stage.offsetWidth;
      track.style.transform = `translate3d(${width / 2 - centre}px, -50%, 0)`;
      nameRefs.current.forEach((el, i) => {
        if (!el) return;
        const ad = Math.abs(i - current);
        el.style.filter = ad < 0.04 ? 'none' : `blur(${Math.min(12, ad * 8)}px)`;
        el.style.opacity = String(clamp(1 - ad * 0.55, 0.22, 1));
      });

      // Bend every letter round the wall. Each letter carries its own perspective, centred on the
      // middle of the stage, so the curve holds whatever its parent does (the blur included).
      const wall = width * BEND_RADIUS;
      const eye = width * BEND_PERSPECTIVE;
      for (const { el, cx } of glyphs) {
        const x = cx - centre;
        const phi = x / wall;
        const across = wall * Math.sin(phi);
        const toward = wall * (1 - Math.cos(phi));
        if (Math.abs(phi) > BEND_LIMIT || (Math.abs(across) * eye) / (eye - toward) > width / 2 + 320) {
          el.style.visibility = 'hidden';
          continue;
        }
        el.style.visibility = 'visible';
        el.style.transform = `translateX(${-x}px) perspective(${eye}px) translate3d(${across}px, 0, ${toward}px) rotateY(${-phi}rad)`;
      }
    };

    const stars: Star[] = Array.from({ length: STARS }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.75,
    }));

    let raf = 0;
    let last = performance.now();
    let current = -1;
    let shown = -1;
    let lastScroll = window.scrollY;
    let restingSince = last;
    let settled = true;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!stage.offsetWidth) return; // hidden below lg

      const box = root.getBoundingClientRect();
      if (box.bottom < -100 || box.top > window.innerHeight + 100) return;

      const step = window.innerHeight * STEP_VH;
      const target = clamp(-box.top / step, 0, n - 1);
      const previous = current < 0 ? target : current;
      current = reduce || current < 0 ? target : previous + (target - previous) * (1 - Math.exp(-dt * FOLLOW));
      if (Math.abs(target - current) < 0.0004) current = target;
      const velocity = (current - previous) / Math.max(dt, 0.001);

      if (current !== painted) {
        painted = current;
        paint(current);
      }

      const index = Math.round(current);
      if (index !== shown) {
        shown = index;
        setActive(index);
      }

      // Stars drift up, faster (and streak) while the reel moves.
      if (ctx) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        const drift = reduce ? 0 : 0.004 + velocity * 0.06;
        for (const star of stars) {
          star.y = (((star.y - drift * dt * star.z) % 1) + 1) % 1;
          const x = star.x * w;
          const y = star.y * h;
          const size = (0.6 + star.z * 1.4) * dpr;
          const streak = Math.min(40, Math.abs(velocity) * 14 * star.z) * dpr;
          ctx.fillStyle = `rgba(243, 237, 226, ${0.25 + star.z * 0.6})`;
          ctx.fillRect(x, y, size, size + streak);
        }
      }

      // Settle on the nearest site once the scroll rests inside the pinned stretch.
      if (window.scrollY !== lastScroll) {
        lastScroll = window.scrollY;
        restingSince = now;
        settled = false;
      } else if (!settled && now - restingSince > SETTLE_AFTER) {
        settled = true;
        const pinned = box.top <= 1 && box.bottom >= window.innerHeight - 1;
        const off = Math.abs(target - Math.round(target));
        if (pinned && off > 0.02 && target > 0.02 && target < n - 1.02) goTo(Math.round(target));
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [n, goTo]);

  const site = sites[active] ?? sites[0];
  if (!site) return null;

  return (
    <div
      ref={rootRef}
      className={cn('relative', className)}
      style={{ height: `calc(${(n - 1) * STEP_VH * 100}vh + 100vh)` }}
    >
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden bg-black [--card-w:min(38vw,620px)]">
        <canvas ref={starsRef} aria-hidden className="absolute inset-0 size-full" />

        {/* The names, one letter per box so each can be bent round the wall. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2">
          <div
            ref={trackRef}
            className="absolute top-0 left-0 flex items-center whitespace-nowrap will-change-transform"
          >
            {sites.map((s, i) => (
              <Fragment key={s.url}>
                <span
                  ref={(el) => {
                    nameRefs.current[i] = el;
                  }}
                  className={styles.reelName}
                >
                  {Array.from(s.name, (ch, j) => (
                    <span key={j} data-glyph className="inline-block">
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
                {i < n - 1 && (
                  <span data-glyph className={cn(styles.reelSep, 'inline-block')}>
                    /
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        {/* Soft edges: the outer thirds go out of focus and darken, so the eye lands in the middle. */}
        <div aria-hidden className={cn(styles.reelFocus, styles.reelFocusLeft)} />
        <div aria-hidden className={cn(styles.reelFocus, styles.reelFocusRight)} />
        <div aria-hidden className={styles.reelVignette} />

        <div className="absolute inset-0" style={{ perspective: `${PERSPECTIVE}px` }}>
          {sites.map((s, i) => (
            <a
              key={s.url}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden
              onClick={(event) => {
                if (i !== active) {
                  event.preventDefault();
                  goTo(i);
                }
              }}
              className="group absolute top-1/2 left-1/2 block w-[var(--card-w)] will-change-transform"
              style={{ transform: 'translate3d(-50%, -50%, 0)', visibility: i === 0 ? undefined : 'hidden' }}
            >
              <SitePreview site={s} sizes="620px" />
              {i === active && (
                <span className="pointer-events-none absolute top-1/2 left-1/2 z-[4] flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 bg-black/80 px-3 py-1.5 font-dn-mono text-[11px] tracking-[0.12em] text-dn-cream uppercase opacity-0 ring-1 ring-dn-cream/30 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  Open project <ArrowUpRight className="size-3.5 text-dn-red" />
                </span>
              )}

              {/* See-through name bar along the card's foot, shown while the card is in focus. */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] overflow-hidden rounded-b-[20px]">
                <span
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                  className="flex items-center justify-between gap-4 border-t border-white/15 bg-black/45 px-5 py-3 backdrop-blur-md"
                  style={{ opacity: i === 0 ? 1 : 0, transform: i === 0 ? undefined : 'translateY(100%)' }}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="size-1.5 shrink-0 rounded-full bg-dn-red shadow-[0_0_10px_rgba(237,34,38,0.9)]" />
                    <span className="truncate font-dn-display text-[15px] font-semibold tracking-[-0.01em] text-white">
                      {s.name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 font-dn-mono text-[10.5px] tracking-[0.12em] text-white/70 uppercase">
                    {s.url}
                    <ArrowUpRight className="size-3 text-dn-red" />
                  </span>
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* Viewfinder round the active slot, with the site's tags at its corners. */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 h-[calc(var(--card-w)/1.6+36px)] w-[calc(var(--card-w)+36px)] -translate-x-1/2 -translate-y-1/2"
        >
          <span className={cn(styles.corner, 'top-0 left-0 border-t border-l')} />
          <span className={cn(styles.corner, 'top-0 right-0 border-t border-r')} />
          <span className={cn(styles.corner, 'bottom-0 left-0 border-b border-l')} />
          <span className={cn(styles.corner, 'right-0 bottom-0 border-r border-b')} />
          <span className="absolute -top-1 right-full mr-3 -translate-y-full font-dn-mono text-[11px] tracking-[0.12em] whitespace-nowrap text-dn-cream/80 uppercase">
            {site.tags[0]}
          </span>
          <span className="absolute -top-1 left-full ml-3 -translate-y-full font-dn-mono text-[11px] tracking-[0.12em] whitespace-nowrap text-dn-cream/80 uppercase">
            {site.tags[1] ?? site.platform}
          </span>
        </div>

        <span className="absolute top-1/2 right-10 z-[150] -translate-y-1/2 bg-black/70 px-2 py-1 font-dn-mono text-[12px] tracking-[0.12em] text-dn-cream/80 uppercase backdrop-blur-sm xl:right-12">
          {site.platform}
        </span>

        {/* The active site: what it is, what it did, where it lives. */}
        <div className="absolute right-10 bottom-10 w-[min(380px,28vw)] xl:right-12" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={site.url}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="font-dn-display text-[22px] leading-tight font-semibold text-dn-cream">{site.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-dn-cream/60">{lead(site.summary)}</p>
              <p className="mt-3 flex gap-2.5 text-[14px] leading-relaxed text-dn-cream/90">
                <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-dn-red" strokeWidth={2.75} />
                {site.result}
              </p>
              <p className="mt-5 font-dn-mono text-[11px] tracking-[0.12em] text-dn-cream/55 uppercase">
                Live at{' '}
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dn-cream underline decoration-dn-red underline-offset-4 hover:text-dn-red"
                >
                  {site.url}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
