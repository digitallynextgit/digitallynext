'use client';

import { Fragment } from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { cn } from '@/lib/utils';
import styles from './services.module.css';

/**
 * The About manifesto's motion, made reusable: words that darken one by one, words struck through
 * in red, and words that rise out of a mask, each played by a scroll progress (0 to 1).
 *
 * Colours rather than opacity: motion hands scroll-linked opacity to the browser's scroll
 * timeline, which has mapped ranges wrongly on this site.
 */

/** A part of the scroll, as [start, end] of the progress. */
export type Range = [number, number];

export type Tone = 'dark' | 'light';

/** Text colours for words not yet read, read, and struck through, on each ground. */
const COLORS: Record<Tone, { faint: string; full: string; struck: string }> = {
  dark: { faint: 'rgba(243,237,226,0.16)', full: 'rgba(243,237,226,1)', struck: 'rgba(243,237,226,0.36)' },
  light: { faint: 'rgba(11,11,11,0.12)', full: 'rgba(11,11,11,1)', struck: 'rgba(11,11,11,0.3)' },
};

/** Word `i` of `n`'s slot within `range`: they overlap, so the words roll rather than tick. */
function slot(range: Range, i: number, n: number, share = 0.42): Range {
  const [a, b] = range;
  const width = (b - a) * (n > 1 ? share : 1);
  const start = n > 1 ? a + ((b - a - width) * i) / (n - 1) : a;
  return [start, start + width];
}

function useStep<T>(progress: MotionValue<number>, range: Range, from: T, to: T) {
  const reduce = useReducedMotion();
  return useTransform(progress, range, reduce ? [to, to] : [from, to]);
}

function FillWord({
  word,
  progress,
  range,
  tone,
}: {
  word: string;
  progress: MotionValue<number>;
  range: Range;
  tone: Tone;
}) {
  const color = useStep(progress, range, COLORS[tone].faint, COLORS[tone].full);
  return <motion.span style={{ color }}>{word}</motion.span>;
}

/** Text that darkens word by word over `range`. */
export function FillWords({
  text,
  progress,
  range,
  tone = 'dark',
}: {
  text: string;
  progress: MotionValue<number>;
  range: Range;
  tone?: Tone;
}) {
  const words = text.split(' ');
  return (
    <>
      <span>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <FillWord word={word} progress={progress} range={slot(range, i, words.length)} tone={tone} />
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </>
  );
}

function StruckWord({
  word,
  last,
  progress,
  fill,
  strike,
  tone,
}: {
  word: string;
  last: boolean;
  progress: MotionValue<number>;
  fill: Range;
  strike: Range;
  tone: Tone;
}) {
  const reduce = useReducedMotion();
  const { faint, full, struck } = COLORS[tone];
  const color = useTransform(
    progress,
    [fill[0], fill[1], strike[0], strike[1]],
    reduce ? [struck, struck, struck, struck] : [faint, full, full, struck]
  );
  const scaleX = useStep(progress, strike, 0, 1);
  return (
    <motion.span className={styles.struck} style={{ color }}>
      {word}
      <motion.span aria-hidden className={cn(styles.strike, last && styles.strikeLast)} style={{ scaleX }} />
    </motion.span>
  );
}

/** Text that darkens word by word over `fill`, then is struck through in red over `strike`. */
export function StrikeWords({
  text,
  progress,
  fill,
  strike,
  tone = 'dark',
}: {
  text: string;
  progress: MotionValue<number>;
  fill: Range;
  strike: Range;
  tone?: Tone;
}) {
  const words = text.split(' ');
  return (
    <>
      <span>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <StruckWord
              word={word}
              last={i === words.length - 1}
              progress={progress}
              fill={slot(fill, i, words.length)}
              // The stroke passes through each word in turn, without overlap: one steady line.
              strike={slot(strike, i, words.length, 1 / words.length)}
              tone={tone}
            />
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </>
  );
}

function RiseWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: Range }) {
  const y = useStep(progress, range, '115%', '0%');
  return (
    <span className={styles.mask}>
      <motion.span className={styles.rise} style={{ y }}>
        {word}
      </motion.span>
    </span>
  );
}

/** Text whose words rise out of their masks one after another over `range`. */
export function RiseWords({ text, progress, range }: { text: string; progress: MotionValue<number>; range: Range }) {
  const words = text.split(' ');
  return (
    <>
      <span>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <RiseWord word={word} progress={progress} range={slot(range, i, words.length, 0.5)} />
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </>
  );
}
