'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WWH_BLOCKS } from '../constants';
import type { WwhBlock } from '../types';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

/* ------------------------------------------------------------------------------------------------
 * Thread geometry: one S that strings the three photo cards together
 * ---------------------------------------------------------------------------------------------- */

type Point = { x: number; y: number };
type Sample = Point & { len: number };
type Segment = [Point, Point, Point, Point];
/** Where the thread meets a card edge, and how far along the thread that is. */
type Rivet = Point & { len: number };
type ThreadGeometry = {
  d: string;
  /** Section size; the thread itself ends THREAD_TAIL from the bottom edge. */
  width: number;
  height: number;
  origin: Point;
  rivets: Rivet[];
  total: number;
  /** Evenly spaced along the thread, with y only ever growing, so y and length map both ways. */
  samples: Sample[];
};
/** A main photo card, in section coordinates. */
type CardBox = { cx: number; top: number; bottom: number };

const SAMPLES_PER_SEGMENT = 48;
/**
 * Where the thread ends, relative to the bottom of the section: negative, so it fades out inside
 * the white sheet instead of crossing its rounded edge onto the dark page.
 */
const THREAD_TAIL = -28;
/** Length of that fade. */
const THREAD_FADE = 90;
/** The thread is desktop-only: below this the chapters stack and there is nothing to connect. */
const LG_QUERY = '(min-width: 1024px)';

function cubic([a, c1, c2, b]: Segment, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
  };
}

/**
 * A curve that leaves `a` heading straight down and arrives at `b` heading straight down: between
 * cards on opposite sides of the page it is one sweep of the S. Handles stay under the full drop,
 * so y never turns back and every height on the thread has exactly one point.
 */
function drop(a: Point, b: Point): Segment {
  const k = (b.y - a.y) * 0.62;
  return [a, { x: a.x, y: a.y + k }, { x: b.x, y: b.y - k }, b];
}

/**
 * From the origin knot into the top of the first card, straight down behind it, out of its bottom
 * edge and across to the top of the next card on the other side, and so on: right, left, right is
 * the S. After the last card it drifts back to the centre and fades out near the bottom edge.
 */
function buildThread(origin: Point, cards: CardBox[], width: number, height: number): ThreadGeometry {
  const segments: Segment[] = [];
  /** Indexes of the segments that end on a card edge. */
  const rivetEnds = new Set<number>();
  let from = origin;
  for (const card of cards) {
    const top = { x: card.cx, y: card.top };
    const bottom = { x: card.cx, y: card.bottom };
    segments.push(drop(from, top));
    rivetEnds.add(segments.length - 1);
    segments.push(drop(top, bottom));
    rivetEnds.add(segments.length - 1);
    from = bottom;
  }
  segments.push(drop(from, { x: width / 2, y: height + THREAD_TAIL }));

  const samples: Sample[] = [{ ...origin, len: 0 }];
  const rivets: Rivet[] = [];
  let d = `M ${origin.x} ${origin.y}`;
  let len = 0;
  segments.forEach((segment, i) => {
    const [, c1, c2, b] = segment;
    d += ` C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${b.x} ${b.y}`;
    let prev = segment[0];
    for (let s = 1; s <= SAMPLES_PER_SEGMENT; s++) {
      const p = cubic(segment, s / SAMPLES_PER_SEGMENT);
      len += Math.hypot(p.x - prev.x, p.y - prev.y);
      samples.push({ ...p, len });
      prev = p;
    }
    if (rivetEnds.has(i)) rivets.push({ ...b, len });
  });
  return { d, width, height, origin, rivets, total: len, samples };
}

/** The point at a given length along the thread. */
function pointAt(samples: Sample[], target: number): Point {
  let lo = 0;
  let hi = samples.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid]!.len < target) lo = mid + 1;
    else hi = mid;
  }
  const b = samples[lo]!;
  const a = samples[Math.max(0, lo - 1)]!;
  const t = Math.min(1, Math.max(0, (target - a.len) / (b.len - a.len || 1)));
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

/** How far along the thread it reaches a given height. */
function lengthAtY(samples: Sample[], y: number): number {
  const first = samples[0]!;
  if (y <= first.y) return 0;
  let lo = 0;
  let hi = samples.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid]!.y < y) lo = mid + 1;
    else hi = mid;
  }
  const b = samples[lo]!;
  const a = samples[Math.max(0, lo - 1)]!;
  const t = Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y || 1)));
  return a.len + (b.len - a.len) * t;
}

/** Layout position of `el` inside `ancestor`, ignoring transforms (the reveal lift, parallax). */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement): Point {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/* ------------------------------------------------------------------------------------------------
 * Chapter visual: a main photo with one or two smaller matted prints laid over its corners
 * ---------------------------------------------------------------------------------------------- */

/** Fine concentric rings, echoing the hero globe's orbit lines, fading out from the centre. */
const RINGS_STYLE = {
  backgroundImage: 'repeating-radial-gradient(circle at center, transparent 0 55px, rgba(11,11,11,0.05) 55px 56px)',
  maskImage: 'radial-gradient(circle at center, #000 22%, transparent 68%)',
  WebkitMaskImage: 'radial-gradient(circle at center, #000 22%, transparent 68%)',
};

/** A soft shadow in layers: a tight contact shadow plus a long, faint one, as under a real print. */
const PRINT_SHADOW =
  'shadow-[0_1px_2px_rgba(11,11,11,0.06),0_24px_48px_-20px_rgba(30,16,16,0.32),0_60px_100px_-50px_rgba(30,16,16,0.4)]';

/**
 * White mat around the small photos, like a print laid on the page. No backdrop blur: the prints
 * move with the scroll, and re-blurring what is behind them every frame made scrolling stutter.
 */
const MAT = cn('rounded-[18px] bg-white p-1.5 sm:rounded-[22px] sm:p-2', PRINT_SHADOW);

const EASE = [0.22, 1, 0.36, 1] as const;

function ChapterVisual({
  block,
  flipped,
  frameRef,
}: {
  block: WwhBlock;
  flipped: boolean;
  frameRef: (el: HTMLDivElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const near = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const far = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [84, -84]);
  const zoom = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.12, 1]);

  // "Inner" faces the text; "outer" faces the page edge.
  const outer = flipped ? '-left-3 sm:-left-10' : '-right-3 sm:-right-10';
  const inner = flipped ? '-right-3 sm:-right-12' : '-left-3 sm:-left-12';
  const [card, topCard] = block.cards;

  return (
    <div ref={ref} className="relative isolate">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2"
        style={RINGS_STYLE}
      />

      <div
        ref={frameRef}
        className={cn('relative aspect-[16/10] overflow-hidden rounded-[24px] bg-dn-sand', PRINT_SHADOW)}
      >
        <motion.div style={{ scale: zoom }} className="absolute inset-0">
          <Image
            src={block.main.src}
            alt={block.main.alt}
            fill
            // Larger than the frame: the photo is cover-cropped and zoomed up to 1.12 on scroll. On a
            // phone the frame is the content width, so with the zoom it is about the screen's.
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="object-cover"
            style={{ objectPosition: block.main.position }}
          />
        </motion.div>
        {/* The photo wipes up from under a white panel the first time it scrolls into view. */}
        {!reduce && (
          <motion.div
            aria-hidden
            className="absolute inset-0 origin-top bg-white"
            initial={{ scaleY: 1 }}
            whileInView={{ scaleY: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.1, ease: EASE }}
          />
        )}
      </div>

      {card && (
        <motion.div style={{ y: near }} className={cn('absolute -bottom-10 w-[38%] sm:-bottom-14', outer)}>
          <div className={MAT}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[13px] sm:rounded-[16px]">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 35vw"
                className="object-cover"
                style={{ objectPosition: card.position }}
              />
            </div>
          </div>
        </motion.div>
      )}
      {topCard && (
        <motion.div style={{ y: far }} className={cn('absolute -top-10 w-[28%] sm:-top-14', inner)}>
          <div className={MAT}>
            <div className="relative aspect-square overflow-hidden rounded-[13px] sm:rounded-[16px]">
              <Image
                src={topCard.src}
                alt={topCard.alt}
                fill
                sizes="(min-width: 1024px) 16vw, 25vw"
                className="object-cover"
                style={{ objectPosition: topCard.position }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Section
 * ---------------------------------------------------------------------------------------------- */

export function WhatWhoHow() {
  const sectionRef = useRef<HTMLElement>(null);
  const originRef = useRef<HTMLSpanElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geometry, setGeometry] = useState<ThreadGeometry | null>(null);
  const geometryRef = useRef<ThreadGeometry | null>(null);
  const [reached, setReached] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 62%', 'end 62%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const fill = useMotionValue(0);
  const headX = useMotionValue(0);
  const headY = useMotionValue(0);
  const headOpacity = useMotionValue(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const measure = () => {
      const originEl = originRef.current;
      const frames = frameRefs.current;
      if (!window.matchMedia(LG_QUERY).matches || !originEl || frames.some((el) => !el)) {
        setGeometry(null);
        return;
      }
      const o = offsetWithin(originEl, section);
      const cards = frames.map((el) => {
        const p = offsetWithin(el!, section);
        return { cx: p.x + el!.offsetWidth / 2, top: p.y, bottom: p.y + el!.offsetHeight };
      });
      setGeometry(buildThread({ x: o.x, y: o.y }, cards, section.offsetWidth, section.offsetHeight));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  // The thread is filled down to the reading line (62% of the viewport), so its tip is always
  // where the eye is: it sweeps across each gap as that gap scrolls past, and slips behind a card
  // while that card is being read.
  const sync = useCallback(
    (p: number) => {
      const g = geometryRef.current;
      if (!g) return;
      const len = lengthAtY(g.samples, Math.max(0, Math.min(1, p)) * g.height);
      fill.set(len / g.total);
      const head = pointAt(g.samples, len);
      headX.set(head.x);
      headY.set(head.y);
      const fade = Math.min(1, Math.max(0, (g.height + THREAD_TAIL - head.y) / THREAD_FADE));
      headOpacity.set(len > 1 ? fade : 0);
      const count = g.rivets.filter((r) => len >= r.len - 0.5).length;
      setReached((current) => (current === count ? current : count));
    },
    [fill, headX, headY, headOpacity]
  );
  useMotionValueEvent(progress, 'change', sync);
  useEffect(() => {
    geometryRef.current = geometry;
    sync(progress.get());
  }, [geometry, progress, sync]);

  const tailStop = geometry ? 1 - THREAD_FADE / (geometry.height + THREAD_TAIL) : 1;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="What we offer, who we serve and how we do it"
      className="relative scroll-mt-24 overflow-x-clip pt-20 pb-24 text-dn-ink sm:pt-24 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* White, full bleed and square-edged (the user rejected rounded corners), with a faint warm light. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-white">
        <div className="absolute -top-[200px] left-1/2 h-[520px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(237,34,38,0.06),transparent)]" />
      </div>

      {geometry && (
        <>
          {/* Behind the content: the thread passes behind each card, so the cards look strung on it. */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0"
            width={geometry.width}
            height={geometry.height + THREAD_TAIL}
            viewBox={`0 0 ${geometry.width} ${geometry.height + THREAD_TAIL}`}
            fill="none"
          >
            <defs>
              {/* userSpaceOnUse: the tail fades out by height, without an expensive mask. */}
              <linearGradient
                id="dn-thread"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2={geometry.height + THREAD_TAIL}
              >
                <stop offset={0} stopColor="#ff6b5f" />
                <stop offset={tailStop} stopColor="#ed2226" />
                <stop offset={1} stopColor="#ed2226" stopOpacity={0} />
              </linearGradient>
              <linearGradient
                id="dn-thread-base"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2={geometry.height + THREAD_TAIL}
              >
                <stop offset={0} stopColor="#0b0b0b" stopOpacity={0.28} />
                <stop offset={tailStop} stopColor="#0b0b0b" stopOpacity={0.28} />
                <stop offset={1} stopColor="#0b0b0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            {/* Unfilled thread: a fine stitch. */}
            <path
              d={geometry.d}
              stroke="url(#dn-thread-base)"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeDasharray="0.5 7"
            />
            {/* Glow as a wide faint stroke rather than a filter, which would repaint every frame. */}
            <motion.path
              d={geometry.d}
              stroke="url(#dn-thread)"
              strokeOpacity={0.14}
              strokeWidth={9}
              strokeLinecap="round"
              style={{ pathLength: fill }}
            />
            <motion.path
              d={geometry.d}
              stroke="url(#dn-thread)"
              strokeWidth={2.5}
              strokeLinecap="round"
              style={{ pathLength: fill }}
            />
          </svg>

          {/* Origin knot and moving tip: small HTML layers, so their motion is composited, not repainted. */}
          <div
            aria-hidden
            className="pointer-events-none absolute"
            style={{ left: geometry.origin.x, top: geometry.origin.y }}
          >
            <span className="absolute -top-[13px] -left-[13px] size-[26px] rounded-full border border-dn-red/80 motion-safe:animate-ping" />
            <span className="absolute -top-[26px] -left-[26px] size-[52px] rounded-full bg-[radial-gradient(closest-side,rgba(237,34,38,0.35),transparent)]" />
            <span className="absolute -top-3 -left-3 grid size-6 place-items-center rounded-full border-[1.5px] border-dn-red bg-white">
              <span className="size-2.5 rounded-full bg-dn-red shadow-[0_0_8px_1px_rgba(237,34,38,0.55)]" />
            </span>
          </div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0"
            style={{ x: headX, y: headY, opacity: headOpacity }}
          >
            <span className="absolute -top-5 -left-5 size-10 rounded-full bg-[radial-gradient(closest-side,rgba(237,34,38,0.35),transparent)]" />
            <span className="absolute -top-[5px] -left-[5px] size-2.5 rounded-full border-2 border-white bg-dn-red shadow-[0_0_10px_2px_rgba(237,34,38,0.6)]" />
          </motion.div>
        </>
      )}

      <Container className="relative">
        {/* Where the thread's origin knot sits: top centre, before the first chapter. */}
        <span ref={originRef} aria-hidden className="mx-auto hidden size-px lg:block" />

        <div className="space-y-24 sm:space-y-28 lg:mt-[110px] lg:space-y-[150px]">
          {WWH_BLOCKS.map((block, i) => {
            const flipped = i % 2 === 1;
            return (
              <article
                key={block.title}
                className={cn(
                  'grid grid-cols-1 items-center gap-14 lg:gap-0',
                  flipped
                    ? 'lg:grid-cols-[minmax(0,664fr)_96px_minmax(0,520fr)]'
                    : 'lg:grid-cols-[minmax(0,520fr)_96px_minmax(0,664fr)]'
                )}
              >
                <Reveal className={flipped ? 'lg:order-3' : 'lg:order-1'}>
                  <h2 className="font-dn-display text-[44px] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-dn-ink sm:text-[60px] lg:text-[clamp(48px,4.9vw,78px)]">
                    <span className="font-dn-serif text-[1.1em] font-normal tracking-[-0.015em] text-dn-red italic">
                      {block.title}
                    </span>{' '}
                    {block.accent}
                  </h2>
                  <span aria-hidden className="mt-8 block h-[2px] w-12 rounded-full bg-dn-red" />
                  <p className="mt-6 max-w-[440px] text-[19px] leading-[1.55] text-dn-ink/60 sm:text-[21px]">
                    {block.copy}
                  </p>
                  <Link
                    href={block.href}
                    className="group mt-10 inline-flex h-[54px] items-center gap-5 rounded-full bg-dn-ink pr-[7px] pl-7 text-[15px] font-medium text-white shadow-[0_14px_30px_-14px_rgba(11,11,11,0.6)] transition-colors duration-300 hover:bg-dn-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
                  >
                    Read More
                    <span className="grid size-10 place-items-center rounded-full bg-white text-dn-ink">
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:-rotate-45"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </Reveal>

                {/* The gutter between text and photo. */}
                <span aria-hidden className="hidden lg:order-2 lg:block" />

                <Reveal delay={0.1} className={flipped ? 'lg:order-1' : 'lg:order-3'}>
                  <ChapterVisual
                    block={block}
                    flipped={flipped}
                    frameRef={(el) => {
                      frameRefs.current[i] = el;
                    }}
                  />
                </Reveal>
              </article>
            );
          })}
        </div>
      </Container>

      {/* Rivets where the thread enters and leaves each card, drawn over the cards' edges. */}
      {geometry &&
        geometry.rivets.map((rivet, i) => {
          const on = i < reached;
          return (
            <span key={i} aria-hidden className="pointer-events-none absolute" style={{ left: rivet.x, top: rivet.y }}>
              <span
                className={cn(
                  'absolute -top-[18px] -left-[18px] size-9 rounded-full bg-[radial-gradient(closest-side,rgba(237,34,38,0.3),transparent)] transition-opacity duration-500',
                  on ? 'opacity-100' : 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'absolute -top-[7px] -left-[7px] grid size-3.5 place-items-center rounded-full border-[1.5px] transition-colors duration-500',
                  on ? 'border-white bg-dn-red shadow-[0_0_0_1px_rgba(237,34,38,0.4)]' : 'border-dn-ink/30 bg-white'
                )}
              >
                <span className={cn('size-1 rounded-full', on ? 'bg-white' : 'bg-dn-ink/40')} />
              </span>
            </span>
          );
        })}
    </section>
  );
}
