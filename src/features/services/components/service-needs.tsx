'use client';

import { useRef } from 'react';
import { useScroll } from 'motion/react';
import { Container, Eyebrow } from '@/components/site/ui/primitives';
import { SERVICE_COMMON } from '../constants';
import { pad } from '../lib';
import type { Heading, ServiceNeed } from '../types';
import { FillWords, RiseWords, StrikeWords } from './scroll-words';

/** The question: its lead darkens word by word, then its close rises in the red serif. */
function Question({ title }: { title: Heading }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.45'] });
  return (
    <h2
      ref={ref}
      id="needs-title"
      className="font-dn-display text-[clamp(40px,5.4vw,84px)] leading-[0.98] font-semibold tracking-[-0.035em] text-balance"
    >
      <FillWords text={title.lead} progress={scrollYProgress} range={[0, 0.6]} />{' '}
      <span className="font-dn-serif text-[1.06em] font-normal tracking-[-0.01em] text-dn-red italic">
        <RiseWords text={title.accent} progress={scrollYProgress} range={[0.5, 1]} />
      </span>
    </h2>
  );
}

/**
 * One situation. As it scrolls up the screen the problem darkens word by word, a red line strikes
 * through it, and the way forward rises beneath in the red serif: the About manifesto's motion,
 * played once per row.
 */
function Need({ need, index }: { need: ServiceNeed; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'center 0.42'] });
  return (
    <li
      ref={ref}
      className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-dn-cream/12 py-10 sm:gap-x-8 sm:py-14 lg:py-16"
    >
      <span className="pt-[0.6em] font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-cream/60 sm:text-[11px]">
        {pad(index + 1)}
      </span>
      <div>
        <p className="font-dn-display text-[clamp(28px,3.3vw,50px)] leading-[1.04] font-semibold tracking-[-0.03em] text-pretty">
          <StrikeWords text={need.problem} progress={scrollYProgress} fill={[0, 0.34]} strike={[0.4, 0.62]} />
        </p>
        <p className="mt-4 max-w-[30ch] font-dn-serif text-[clamp(24px,2.5vw,38px)] leading-[1.1] text-dn-red italic sm:mt-5">
          <RiseWords text={need.answer} progress={scrollYProgress} range={[0.6, 1]} />
        </p>
      </div>
    </li>
  );
}

/**
 * 02 Buyer needs, on black. The question holds still on the left (desktop) while the three
 * situations scroll past on the right, each struck through and answered in turn.
 */
export function ServiceNeeds({ title, items }: { title: Heading; items: ServiceNeed[] }) {
  return (
    <section
      aria-labelledby="needs-title"
      className="relative isolate overflow-clip bg-dn-ink py-20 text-dn-cream sm:py-24 lg:py-[120px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-[-10%] -z-10 h-[640px] w-[900px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.1),transparent)]"
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[24vh]">
              <Eyebrow tone="dark">{SERVICE_COMMON.labels.needs}</Eyebrow>
              <div className="mt-6 sm:mt-8">
                <Question title={title} />
              </div>
            </div>
          </div>
          <ol className="border-b border-dn-cream/12 lg:col-span-7">
            {items.map((need, i) => (
              <Need key={need.problem} need={need} index={i} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
