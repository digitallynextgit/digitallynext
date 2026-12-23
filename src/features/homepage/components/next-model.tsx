'use client';

import type { CSSProperties, PointerEvent } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronDown, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NEXT_STEPS } from '../constants';
import type { NextStep } from '../types';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

/** Fine rings behind each glass object, fading out from its centre. */
const RINGS_STYLE: CSSProperties = {
  backgroundImage: 'repeating-radial-gradient(circle at center, transparent 0 20px, rgba(255,255,255,0.05) 20px 21px)',
  maskImage: 'radial-gradient(circle at center, black 20%, transparent 68%)',
  WebkitMaskImage: 'radial-gradient(circle at center, black 20%, transparent 68%)',
};

/**
 * The card centres along the row (4 columns, 24px gaps), so the rail's stops sit over the cards.
 * Keep in step with the list's `lg:gap-6`.
 */
const RAIL_INSET = 'left-[calc(12.5%-9px)] right-[calc(12.5%-9px)]';

/** The step's title with its NEXT letter in red: the X of the NEXT Model is the x in "Execute". */
function MarkedTitle({ step }: { step: NextStep }) {
  const at = step.title.toLowerCase().indexOf(step.letter.toLowerCase());
  if (at < 0) return step.title;
  return (
    <>
      {step.title.slice(0, at)}
      <span className="text-dn-red">{step.title.charAt(at)}</span>
      {step.title.slice(at + 1)}
    </>
  );
}

/** Moves the card's rim light to the mouse through CSS variables, without re-rendering. */
function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', `${event.clientX - box.left}px`);
  card.style.setProperty('--y', `${event.clientY - box.top}px`);
}

function LoopLabel({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        'flex w-fit items-center gap-2 rounded-full bg-dn-ink px-4 py-2 font-dn-mono text-[10px] font-medium tracking-[0.1em] whitespace-nowrap text-dn-cream uppercase shadow-[0_12px_30px_-12px_rgba(60,0,4,0.7)] sm:text-[11px]',
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-dn-red" aria-hidden />
      Continuous improvement · T loops back to N
    </p>
  );
}

/**
 * Above the cards: a rail through the four steps, left to right, and a dashed loop from T back over
 * to N. A pulse of light runs the whole circuit, so the model reads as a cycle at a glance.
 */
function LoopRail() {
  const circuit = 'M 0 72 L 1000 72 C 1000 26, 962 10, 900 10 L 100 10 C 38 10, 0 26, 0 72';
  return (
    <div aria-hidden className="relative hidden h-[92px] lg:block">
      <div className={cn('absolute inset-y-0', RAIL_INSET)}>
        <svg viewBox="0 0 1000 92" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
          <path
            d="M 0 72 L 1000 72"
            stroke="rgba(243,237,226,0.5)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 1000 72 C 1000 26, 962 10, 900 10 L 100 10 C 38 10, 0 26, 0 72"
            stroke="rgba(243,237,226,0.4)"
            strokeWidth={1.25}
            strokeDasharray="5 7"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={circuit}
            pathLength={1}
            stroke="#f3ede2"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="0.04 1"
            vectorEffect="non-scaling-stroke"
            className="animate-dn-arc-pulse"
          />
        </svg>

        {/* The loop lands on N. */}
        <ChevronDown
          className="absolute top-[50px] left-0 size-4 -translate-x-1/2 text-dn-cream/80"
          strokeWidth={2.5}
        />

        {/* A stop over each card, with a tick down into it. */}
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="absolute top-[72px]" style={{ left: `${(i * 100) / 3}%` }}>
            <span className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-dn-cream ring-4 ring-dn-cream/25" />
            <span className="absolute top-2 h-3 w-px -translate-x-1/2 bg-dn-cream/45" />
          </span>
        ))}

        {/* Arrows between the stops. */}
        {[1, 3, 5].map((sixth) => (
          <span
            key={sixth}
            className="absolute top-[72px] grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-dn-ink ring-1 ring-dn-cream/35"
            style={{ left: `${(sixth * 100) / 6}%` }}
          >
            <ArrowRight className="size-3.5 text-dn-cream" strokeWidth={2.5} />
          </span>
        ))}
      </div>
      <LoopLabel className="absolute top-[10px] left-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/**
 * One step. Its letter and glass object sit on a lit stage over the name and summary. On desktop
 * the technical details slide up over the text on hover, or on focus (a tap on touch screens);
 * on smaller screens they are simply listed.
 */
function StepCard({ step }: { step: NextStep }) {
  return (
    <article
      tabIndex={0}
      aria-label={`${step.title}: ${step.summary}`}
      onPointerMove={followPointer}
      className="group relative h-full rounded-[26px] bg-[linear-gradient(160deg,rgba(243,237,226,0.3),rgba(243,237,226,0.06)_35%,rgba(243,237,226,0.04)_70%,rgba(243,237,226,0.16))] p-px shadow-[0_40px_80px_-36px_rgba(60,0,4,0.8)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [--x:50%] [--y:0%] hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-cream"
    >
      {/* The rim lights up where the mouse is. */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-[26px] bg-[radial-gradient(300px_circle_at_var(--x)_var(--y),rgba(243,237,226,0.8),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[25px] bg-[linear-gradient(180deg,#1b1517,#0e0c0d)] p-1.5">
        {/* The stage. */}
        <div
          aria-hidden
          className="relative h-[176px] overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_72%_44%,rgba(237,34,38,0.34),transparent_58%),linear-gradient(180deg,#271c1f,#141112)] ring-1 ring-dn-cream/10 ring-inset sm:h-[188px]"
        >
          <span
            className="absolute top-1/2 right-[78px] size-[320px] translate-x-1/2 -translate-y-1/2"
            style={RINGS_STYLE}
          />
          <span className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-dn-cream/30 to-transparent" />
          <span className="absolute -bottom-[0.12em] left-4 bg-gradient-to-b from-dn-cream via-dn-cream/85 to-dn-cream/0 bg-clip-text font-dn-display text-[150px] leading-[0.8] font-bold tracking-[-0.05em] text-transparent sm:text-[164px]">
            {step.letter}
          </span>
          <div className="absolute top-1/2 right-3 h-[112px] w-[128px] -translate-y-1/2 sm:h-[124px] sm:w-[140px]">
            <Image
              src={step.icon.src}
              alt=""
              width={step.icon.width}
              height={step.icon.height}
              sizes="(min-width: 640px) 140px, 128px"
              className="size-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.06]"
            />
          </div>
        </div>

        {/* Name and summary; on desktop the details slide up over them. */}
        <div className="relative flex-1 overflow-hidden px-5 pt-5 pb-5 lg:flex lg:h-[188px] lg:flex-none lg:flex-col">
          <h3 className="font-dn-display text-[26px] leading-[1.1] font-semibold tracking-[-0.02em] text-dn-cream">
            <MarkedTitle step={step} />
          </h3>
          <p className="mt-1.5 font-dn-serif text-[20px] leading-snug text-dn-cream/65 italic">{step.summary}</p>
          <p
            aria-hidden
            className="mt-6 hidden items-center gap-2 font-dn-mono text-[11px] font-medium tracking-[0.12em] text-dn-cream/50 uppercase transition-colors duration-300 group-hover:text-dn-cream lg:mt-auto lg:flex"
          >
            <span className="grid size-5 place-items-center rounded-full ring-1 ring-dn-cream/30">
              <Plus className="size-3" />
            </span>
            Technical details
          </p>

          <div className="mt-4 border-t border-dn-cream/10 pt-4 lg:absolute lg:inset-0 lg:mt-0 lg:translate-y-full lg:border-t-0 lg:bg-[#141012] lg:px-5 lg:py-[18px] lg:transition-transform lg:duration-500 lg:ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-focus-within:translate-y-0 lg:group-hover:translate-y-0">
            <p className="font-dn-mono text-[11px] font-medium tracking-[0.12em] text-dn-red uppercase">
              Technical details
            </p>
            <ul className="mt-3 space-y-1">
              {step.details.map((item) => (
                <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-dn-cream/80">
                  <span className="mt-[7px] size-1 shrink-0 rounded-full bg-dn-red" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

/** The NEXT Model in one screen: four steps, left to right, looping from T back to N. */
export function NextModel() {
  return (
    <section
      id="next-model"
      aria-labelledby="next-title"
      // The floating Book a Call pill turns ink over this red.
      data-on-red
      className="relative isolate flex scroll-mt-24 items-center overflow-hidden bg-dn-red py-20 text-dn-cream sm:py-24 lg:min-h-svh lg:pt-24 lg:pb-20"
    >
      {/* Depth: deep red pooling in two corners and a warm sheen at the top. */}
      <div
        aria-hidden
        className="absolute -top-1/3 -right-1/4 -z-10 size-[900px] rounded-full bg-[radial-gradient(circle,rgba(120,8,12,0.55),transparent_65%)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-1/3 -left-1/4 -z-10 size-[900px] rounded-full bg-[radial-gradient(circle,rgba(110,6,10,0.45),transparent_65%)]"
      />
      <div
        aria-hidden
        className="absolute -top-[260px] left-1/2 -z-10 h-[560px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,170,150,0.22),transparent)]"
      />

      <Container>
        <Reveal className="text-center">
          <h2
            id="next-title"
            className="font-dn-display text-[clamp(44px,5.2vw,74px)] leading-[0.95] font-bold tracking-[-0.035em] text-balance text-dn-cream"
          >
            The NEXT Model
          </h2>
          <p className="mt-3 font-dn-serif text-[clamp(22px,2.2vw,32px)] text-dn-ink italic">
            From insight to measurable impact.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 lg:mt-8">
          <LoopRail />
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {NEXT_STEPS.map((step) => (
              <li key={step.letter}>
                <StepCard step={step} />
              </li>
            ))}
          </ol>
          <LoopLabel className="mx-auto mt-6 lg:hidden" />
        </Reveal>
      </Container>
    </section>
  );
}
