'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CaseStudyRow } from '../types';

/** How far each card in the deck sits below the one before, so the stacked edges show. */
const STACK_STEP = 18;

/**
 * Wide logos are drawn shorter than tall ones so they look about the same size (the same curve as
 * the client grid's).
 */
const logoHeight = ({ width, height }: { width: number; height: number }) =>
  Math.round(44 * Math.min(1.45, Math.pow(width / height / 2.6, -0.45)));

/** A gallery arch holding a six-pointed star, for a client with no public logo file. */
function ArchEmblem({ name }: { name: string }) {
  const [first, ...rest] = name.split(' ');
  return (
    <span aria-hidden className="flex items-center gap-3 text-dn-cream">
      <svg viewBox="0 0 40 48" className="h-[54px] w-auto" fill="none">
        <path d="M3 47V20a17 17 0 0 1 34 0v27" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 47V21a12 12 0 0 1 24 0v26" stroke="currentColor" strokeOpacity="0.35" />
        <path d="M0 47h40" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="m20 20.5 6.5 11.25h-13zM20 35.25l-6.5-11.25h13z"
          stroke="#d9b46c"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col">
        <span className="font-dn-serif text-[34px] leading-none">{first}</span>
        <span className="mt-2 font-dn-mono text-[10px] leading-none tracking-[0.32em] uppercase opacity-65">
          {rest.join(' ')}
        </span>
      </span>
    </span>
  );
}

/** The client's light logo, its emblem, or else its name as a wordmark. */
function Logo({ cs }: { cs: CaseStudyRow }) {
  if (cs.logo) {
    return (
      <Image
        src={cs.logo.src}
        alt={cs.client}
        width={cs.logo.width}
        height={cs.logo.height}
        sizes="240px"
        className="w-auto max-w-[230px] object-contain"
        style={{ height: logoHeight(cs.logo) }}
      />
    );
  }
  if (cs.emblem === 'arch') {
    return (
      <>
        <span className="sr-only">{cs.client}</span>
        <ArchEmblem name={cs.client} />
      </>
    );
  }
  return <span className="font-dn-display text-[30px] font-semibold tracking-[-0.015em]">{cs.client}</span>;
}

/** Splits a figure such as "₹1,23,150" into its prefix, digits and suffix. */
function splitFigure(value: string) {
  const match = /^(\D*)([\d,]+)(.*)$/.exec(value);
  return match
    ? { prefix: match[1]!, digits: match[2]!, suffix: match[3]! }
    : { prefix: '', digits: value, suffix: '' };
}

/**
 * Digits that count up from zero the first time they are seen, keeping their grouping. The page's
 * HTML carries the real figure; small figures are not counted.
 */
function CountUp({ digits }: { digits: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const target = Number(digits.replace(/,/g, ''));
    if (!el || reduce || !Number.isFinite(target) || target < 10) return;
    // 1,23,150 is grouped the Indian way; keep that while counting.
    const locale = /\d,\d\d,\d{3}/.test(digits) ? 'en-IN' : 'en-US';
    const format = (n: number) => Math.round(n).toLocaleString(locale);
    if (!inView) {
      el.textContent = format(0);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => (el.textContent = format(n)),
    });
    return () => controls.stop();
  }, [inView, reduce, digits]);

  return (
    <span ref={ref} className="tabular-nums">
      {digits}
    </span>
  );
}

/** A figure, with any currency sign set small, raised and in red. */
function Figure({ value }: { value: string }) {
  const { prefix, digits, suffix } = splitFigure(value);
  return (
    <span className="inline-flex items-start">
      {prefix && <span className="mt-[0.14em] mr-[0.06em] text-[0.48em] text-dn-red">{prefix}</span>}
      <CountUp digits={digits} />
      {suffix}
    </span>
  );
}

function StackCard({
  cs,
  index,
  total,
  progress,
}: {
  cs: CaseStudyRow;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const last = index === total - 1;

  // The photo settles from a slight zoom as its card arrives.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  // Once pinned, each card shrinks back into the deck and dims as the next ones slide over it.
  // The list scrolls one screen per card after the first, so card i pins at i / (total - 1).
  const step = 1 / Math.max(1, total - 1);
  const start = Math.min(1, index * step);
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.035]);
  // A colour, not opacity: motion hands scroll-linked opacity to the browser's scroll timeline,
  // which mapped this range wrongly and left cards dimmed while still on top.
  const shade = useTransform(
    progress,
    [start, Math.min(1, start + step)],
    ['rgba(8,7,9,0)', last ? 'rgba(8,7,9,0)' : 'rgba(8,7,9,0.6)']
  );

  const [lead, ...more] = cs.stats ?? [];

  return (
    <li
      ref={ref}
      className="sticky top-0 h-svh pt-[calc(92px+var(--stack))] lg:pt-[calc(112px+var(--stack))]"
      style={{ '--stack': `${index * STACK_STEP}px` } as CSSProperties}
    >
      <motion.div style={{ scale }} className="origin-top">
        {/* One card: the story on the left, the photo running to the card's edges on the right. */}
        <Link
          href={cs.href}
          className="group relative isolate grid h-[min(560px,calc(100svh-196px))] grid-rows-[40%_minmax(0,1fr)] overflow-hidden rounded-[30px] bg-[#141315] text-dn-cream ring-1 ring-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red lg:h-[min(560px,calc(100svh-216px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-1 lg:rounded-[40px]"
        >
          {/* The story. */}
          <div className="relative order-2 flex min-h-0 flex-col p-7 sm:p-9 lg:order-1 lg:p-12 xl:p-14">
            <span
              aria-hidden
              className="absolute -top-40 -left-40 -z-10 size-[460px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.06),transparent)]"
            />

            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <h3 className="flex h-16 items-center">
                <Logo cs={cs} />
              </h3>
              <span className="flex items-center gap-2 font-dn-mono whitespace-nowrap text-[10.5px] font-medium tracking-[0.14em] text-dn-cream/55 uppercase">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-dn-red" />
                {cs.industry}
              </span>
            </div>

            <div className="my-auto py-5">
              {lead ? (
                <>
                  <p className="font-dn-display text-[54px] leading-[0.9] font-semibold tracking-[-0.045em] text-dn-cream sm:text-[72px] lg:text-[78px] xl:text-[96px]">
                    <Figure value={lead.value} />
                  </p>
                  <p className="mt-3 font-dn-serif text-[20px] leading-tight text-dn-cream/80 italic lg:mt-4 lg:text-[26px]">
                    {lead.label}
                  </p>
                  {more.map((stat) => (
                    <p key={stat.label} className="mt-3 text-[14px] text-dn-cream/70 sm:hidden">
                      <span className="font-semibold text-dn-cream">{stat.value}</span> {stat.label.toLowerCase()}
                    </p>
                  ))}
                </>
              ) : (
                <p className="font-dn-display text-[28px] leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-[34px] lg:text-[40px]">
                  {cs.services}
                </p>
              )}
            </div>

            {/* Any further figures, then the services. */}
            {lead && (
              <div className="hidden gap-12 sm:flex">
                {more.map((stat) => (
                  <div key={stat.label} className="shrink-0">
                    <p className="font-dn-display text-[30px] leading-none font-semibold tracking-[-0.03em] lg:text-[34px]">
                      <Figure value={stat.value} />
                    </p>
                    <p className="mt-2 font-dn-mono text-[10px] tracking-[0.14em] text-dn-cream/50 uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
                <div className="min-w-0">
                  <p className="font-dn-mono text-[10px] tracking-[0.14em] text-dn-cream/45 uppercase">Services</p>
                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-dn-cream/70">{cs.services}</p>
                </div>
              </div>
            )}
          </div>

          {/* The photo, running to the card's edges. */}
          <div className="relative order-1 overflow-hidden bg-black lg:order-2">
            {cs.image && (
              <motion.div style={{ scale: photoScale }} className="absolute inset-0">
                <Image
                  src={cs.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  style={{ objectPosition: cs.imagePosition }}
                />
              </motion.div>
            )}
            <span
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,11,11,0.6),transparent_45%)]"
            />

            <span
              aria-hidden
              className="absolute right-4 bottom-4 inline-flex h-11 items-center gap-3 rounded-full bg-dn-cream pr-1.5 pl-5 text-[14px] font-medium text-dn-ink transition-colors duration-300 group-hover:bg-white lg:right-7 lg:bottom-7 lg:h-[52px] lg:pr-2 lg:pl-6 lg:text-[15px]"
            >
              Read the case study
              <span className="grid size-8 place-items-center rounded-full bg-dn-red text-white lg:size-9">
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </span>
          </div>

          {/* Dims the card as it is covered by the next. */}
          <motion.span
            aria-hidden
            style={{ backgroundColor: shade }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          />
          <span className="sr-only">Read the {cs.client} case study</span>
        </Link>
      </motion.div>
    </li>
  );
}

/**
 * The cases as a deck: each large card pins under the header, and the next slides up over it while
 * the earlier ones shrink back, leaving their edges stacked above.
 */
export function CaseStack({ cases, className }: { cases: CaseStudyRow[]; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <ol ref={ref} className={cn('relative', className)}>
      {cases.map((cs, i) => (
        <StackCard key={cs.client} cs={cs} index={i} total={cases.length} progress={scrollYProgress} />
      ))}
    </ol>
  );
}
