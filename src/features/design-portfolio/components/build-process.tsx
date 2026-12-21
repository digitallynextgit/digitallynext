'use client';

import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { PROCESS } from '../constants';
import styles from './design-portfolio.module.css';

/**
 * Where on the screen (share of its height, from the top) a step counts as reached: the line
 * starts at the first value and slides down to the second by the end of the list, so the last
 * step is reached while the section is still on screen.
 */
const READ_FROM = 0.55;
const READ_TO = 0.85;
/** Centre of a step's node below the top of its row, in px (top-4 plus half of size-10). */
const NODE_Y = 36;

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * On red: the heading holds still beside the eleven steps, brief to handover. As the page scrolls,
 * a line fills down a rail of numbered nodes; the step at the reading line lifts onto a card while
 * the ones passed stay lit, and a large counter beside the heading keeps count. The handover, once
 * reached, turns to cream.
 */
export function BuildProcess() {
  const steps = PROCESS.steps;
  const total = steps.length;
  const listRef = useRef<HTMLOListElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [rail, setRail] = useState({ top: NODE_Y, height: 0 });
  const fill = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: [`start ${READ_FROM * 100}%`, `end ${READ_TO * 100}%`],
  });

  // The rail runs from the first node to the last; re-measured whenever the list changes size.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const first = rowRefs.current[0];
      const last = rowRefs.current[total - 1];
      if (!first || !last) return;
      setRail({ top: first.offsetTop + NODE_Y, height: last.offsetTop - first.offsetTop });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [total]);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const list = listRef.current;
    if (!list) return;
    // The point of the list now at the reading line.
    const y = p * list.offsetHeight;
    let reached = 0;
    rowRefs.current.forEach((row, i) => {
      if (row && row.offsetTop + NODE_Y <= y + 1) reached = i;
    });
    setActive(reached);
    fill.set(rail.height > 0 ? Math.min(1, Math.max(0, (y - rail.top) / rail.height)) : 0);
  });

  const current = steps[active] ?? steps[0];

  return (
    <section aria-labelledby="process-title" className="bg-dn-red py-20 text-dn-cream sm:py-24 lg:py-[120px]">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Reveal>
            <h2
              id="process-title"
              className="font-dn-display text-[clamp(40px,6.2vw,72px)] leading-[1] font-semibold tracking-[-0.025em] text-balance"
            >
              {PROCESS.lead}{' '}
              <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-ink italic">
                {PROCESS.accent}
              </span>
            </h2>
            <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-dn-cream/80">{PROCESS.body}</p>
          </Reveal>

          {/* Live count of the step at the reading line (decoration; the list itself is the content). */}
          <div aria-hidden className="mt-14 hidden lg:block">
            <div className="flex items-end gap-6">
              <div className="relative overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    // Room on the right for the italic's overhang, which the clip would cut.
                    className="block pr-[0.14em] font-dn-serif text-[clamp(112px,9.5vw,156px)] leading-[0.95] text-dn-ink italic"
                  >
                    {pad(active + 1)}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="min-w-0 pb-5">
                <p className="font-dn-mono text-[12px] tracking-[0.14em] text-dn-cream/70 uppercase">
                  Step {pad(active + 1)} <span className="text-dn-cream/45">/ {pad(total)}</span>
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={current.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="mt-1.5 font-dn-display text-[22px] leading-tight font-semibold tracking-[-0.015em]"
                  >
                    {current.title}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
            <div className="mt-6 h-[3px] max-w-[440px] overflow-hidden rounded-full bg-dn-cream/25">
              <motion.div className="h-full origin-left bg-dn-cream" style={{ scaleX: fill }} />
            </div>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7">
          {/* The rail, and the line filling down it to the reading line. */}
          <div
            aria-hidden
            className="absolute left-5 w-px -translate-x-1/2 bg-dn-cream/25"
            style={{ top: rail.top, height: rail.height }}
          >
            <motion.div className="absolute inset-0 origin-top bg-dn-cream" style={{ scaleY: fill }} />
          </div>

          {steps.map((step, i) => {
            const state = i < active ? 'past' : i === active ? 'now' : 'next';
            const last = i === total - 1;
            return (
              <li
                key={step.title}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                aria-current={state === 'now' ? 'step' : undefined}
                className="relative pb-4 pl-16 last:pb-0 sm:pl-20"
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-4 left-0 grid size-10 place-items-center rounded-full font-dn-mono text-[11px] tracking-[0.06em] transition-[background-color,color,box-shadow,scale] duration-300',
                    state === 'past' && 'bg-dn-cream text-dn-red',
                    state === 'now' && 'scale-110 bg-dn-ink text-dn-cream shadow-[0_0_0_5px_rgba(243,237,226,0.28)]',
                    state === 'next' && 'bg-dn-red text-dn-cream/70 ring-1 ring-dn-cream/45'
                  )}
                >
                  {pad(i + 1)}
                </span>

                <div
                  className={cn(
                    'rounded-2xl px-6 py-5 transition-[background-color,color,box-shadow,opacity,translate] duration-500 ease-out sm:px-7 sm:py-6',
                    state === 'now' &&
                      (last
                        ? 'translate-x-1 bg-dn-cream text-dn-ink shadow-[0_30px_60px_-28px_rgba(0,0,0,0.5)]'
                        : 'translate-x-1 bg-black/[0.12] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-white/20'),
                    state === 'past' && 'opacity-75',
                    state === 'next' && 'opacity-50'
                  )}
                >
                  <h3 className={cn('font-dn-display font-semibold', styles.stepTitle)}>{step.title}</h3>
                  <p
                    className={cn(
                      'mt-2 max-w-[520px] text-[16px] leading-relaxed transition-colors duration-500',
                      state === 'now' && last ? 'text-dn-ink/70' : 'text-dn-cream/80'
                    )}
                  >
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
