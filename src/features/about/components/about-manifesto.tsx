'use client';

import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Container } from '@/components/site/ui/primitives';
import { cn } from '@/lib/utils';
import { MANIFESTO } from '../constants';
import styles from './about-manifesto.module.css';

/** A four-pointed star. */
function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 0c.9 6.6 4.8 10.6 12 12-7.2 1.4-11.1 5.4-12 12-.9-6.6-4.8-10.6-12-12C7.2 10.6 11.1 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** A part of the scroll, as [start, end] of the pinned run (0 to 1). */
type Range = [number, number];

// The script of the pinned run: the line darkens word by word, "market" is struck through, the
// answer rises, then the description. Colours rather than opacity: motion hands scroll-linked
// opacity to the browser's scroll timeline, which has mapped ranges wrongly on this site.
const FILL_START = 0.04;
const FILL_STEP = 0.07;
const STRIKE: Range = [0.42, 0.56];
const ANSWER_START = 0.58;
const ANSWER_STEP = 0.05;
const ASIDE: Range = [0.76, 0.9];

const FAINT = 'rgba(11,11,11,0.12)';
const INK = 'rgba(11,11,11,1)';

/** Holds a value at its end state when motion is reduced. */
function useStep<T>(progress: MotionValue<number>, range: Range, from: T, to: T) {
  const reduce = useReducedMotion();
  return useTransform(progress, range, reduce ? [to, to] : [from, to]);
}

function FillWord({ children, progress, index }: { children: string; progress: MotionValue<number>; index: number }) {
  const start = FILL_START + index * FILL_STEP;
  const color = useStep(progress, [start, start + 0.12], FAINT, INK);
  return <motion.span style={{ color }}>{children}</motion.span>;
}

/** "market": darkens like the rest, then a red line is drawn through it and it greys out. */
function StruckWord({ children, progress, index }: { children: string; progress: MotionValue<number>; index: number }) {
  const reduce = useReducedMotion();
  const start = FILL_START + index * FILL_STEP;
  const struck = 'rgba(11,11,11,0.28)';
  const color = useTransform(
    progress,
    [start, start + 0.12, STRIKE[0], STRIKE[1]],
    reduce ? [struck, struck, struck, struck] : [FAINT, INK, INK, struck]
  );
  const strike = useStep(progress, STRIKE, 0, 1);
  return (
    <motion.span className={styles.struck} style={{ color }}>
      {children}
      <motion.span aria-hidden className={styles.strike} style={{ scaleX: strike }} />
    </motion.span>
  );
}

function RiseWord({ children, progress, index }: { children: string; progress: MotionValue<number>; index: number }) {
  const start = ANSWER_START + index * ANSWER_STEP;
  const y = useStep(progress, [start, start + 0.12], '110%', '0%');
  return (
    <span className={styles.mask}>
      <motion.span className={styles.rise} style={{ y }}>
        {children}
      </motion.span>
    </span>
  );
}

function Aside({ progress }: { progress: MotionValue<number> }) {
  const color = useStep(progress, ASIDE, 'rgba(11,11,11,0)', 'rgba(11,11,11,0.62)');
  const y = useStep(progress, ASIDE, 18, 0);
  const rule = useStep(progress, ASIDE, 0, 1);
  return (
    <motion.p className={cn('font-dn-display font-medium', styles.aside)} style={{ color, y }}>
      <motion.span aria-hidden className={styles.rule} style={{ scaleX: rule }} />
      {MANIFESTO.line}
    </motion.p>
  );
}

/**
 * One ribbon across the page, its words drifting. The list is drawn four times: two copies make
 * each half of the track, and moving the track by half its width loops without a jump.
 */
function Ribbon({ items, tone, reverse }: { items: string[]; tone: 'ink' | 'red'; reverse?: boolean }) {
  const half = [...items, ...items];
  return (
    <div aria-hidden className={cn(styles.ribbon, tone === 'ink' ? styles.ribbonInk : styles.ribbonRed)}>
      <div className={cn(styles.track, reverse && styles.trackReverse)}>
        {[...half, ...half].map((item, i) => (
          <Fragment key={`${item}-${i}`}>
            <span
              className={cn(
                styles.item,
                i % 2 === 0 ? 'font-dn-display font-bold' : cn('font-dn-serif italic', styles.itemSerif)
              )}
            >
              {item}
            </span>
            <Spark className={cn(styles.spark, tone === 'ink' ? 'text-dn-red' : 'text-dn-ink')} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/**
 * Who we are (brief §01), on light paper and in type alone. The statement pins to the screen and
 * plays over the scroll: "We don't just market brands." darkens word by word, a red line strikes
 * through "market", and "We build them." rises in the red serif, with the group in one sentence
 * beside it. Set huge, its lines step left, right, left. Two ribbons then cross the page like the
 * X of the logo, running opposite ways: what DN connects, and what it helps businesses do.
 */
export function AboutManifesto() {
  const runwayRef = useRef<HTMLDivElement>(null);
  // From the words entering the lower half of the screen to about when the pin lets go.
  const { scrollYProgress } = useScroll({ target: runwayRef, offset: ['start 0.6', 'end 0.75'] });
  const lead = MANIFESTO.lead.split(' ');
  const answer = MANIFESTO.accent.split(' ');

  return (
    <section aria-labelledby="manifesto-title" className={styles.section}>
      <div ref={runwayRef}>
        <div className={styles.stage}>
          <Container>
            <div className={styles.copy}>
              <h2 id="manifesto-title" className={cn('font-dn-display font-semibold', styles.statement)}>
                <span className={styles.lineLeft}>
                  {lead.map((word, i) => (
                    <Fragment key={word}>
                      <FillWord progress={scrollYProgress} index={i}>
                        {word}
                      </FillWord>
                      {i < lead.length - 1 && ' '}
                    </Fragment>
                  ))}
                </span>
                <span className={styles.lineRight}>
                  <StruckWord progress={scrollYProgress} index={lead.length}>
                    {MANIFESTO.struck}
                  </StruckWord>{' '}
                  <FillWord progress={scrollYProgress} index={lead.length + 1}>
                    {MANIFESTO.rest}
                  </FillWord>
                </span>
                <span className={cn('font-dn-serif font-normal italic', styles.accent)}>
                  {answer.map((word, i) => (
                    <Fragment key={word}>
                      <RiseWord progress={scrollYProgress} index={i}>
                        {word}
                      </RiseWord>
                      {i < answer.length - 1 && ' '}
                    </Fragment>
                  ))}
                </span>
              </h2>
              <Aside progress={scrollYProgress} />
            </div>
          </Container>
        </div>
        <div aria-hidden className={styles.spacer} />
      </div>

      <div className={styles.ribbons}>
        <p className="sr-only">
          We connect {MANIFESTO.connects.join(', ')}. We help businesses{' '}
          {MANIFESTO.outcomes.map((o) => o.toLowerCase()).join(', ')}.
        </p>
        <Ribbon items={MANIFESTO.connects} tone="ink" />
        <Ribbon items={MANIFESTO.outcomes} tone="red" reverse />
      </div>
    </section>
  );
}
