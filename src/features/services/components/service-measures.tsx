'use client';

import { useRef } from 'react';
import { useInView } from 'motion/react';
import { Container, Eyebrow, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { SERVICE_COMMON } from '../constants';
import { pad } from '../lib';
import type { Heading, ServiceMeasure } from '../types';

// The dial's geometry, in its viewBox (220 × 124): a half circle over its pivot.
const CX = 110;
const CY = 114;
const R = 92;
const TICKS = 25;

/** Where each dial's needle comes to rest, as a share of the sweep. Decoration, not a reading. */
const REST = [0.56, 0.7, 0.84];

// Rounded to 2 places: the server and the browser can differ in the last digit of sin/cos,
// which React reports as a hydration mismatch.
const round = (n: number) => Math.round(n * 100) / 100;

const point = (share: number, radius: number) => {
  const angle = Math.PI * (1 - share);
  return [round(CX + radius * Math.cos(angle)), round(CY - radius * Math.sin(angle))] as const;
};

/**
 * A gauge with no numbers on it (the briefs forbid invented figures): its ticks light up from the
 * left, a red arc draws round and the needle swings over, settling with a slight overshoot.
 */
function Dial({ rest, on }: { rest: number; on: boolean }) {
  const arc = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;
  return (
    <svg viewBox="0 0 220 124" aria-hidden className="w-full max-w-[240px] overflow-visible">
      <path d={arc} fill="none" stroke="rgba(11,11,11,0.1)" strokeWidth={10} strokeLinecap="round" />
      <path
        d={arc}
        fill="none"
        stroke="#ed2226"
        strokeWidth={10}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        style={{ strokeDashoffset: on ? 1 - rest : 1 }}
        className="transition-[stroke-dashoffset] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
      />
      {Array.from({ length: TICKS }, (_, i) => {
        const share = i / (TICKS - 1);
        const major = i % 6 === 0;
        const [x1, y1] = point(share, major ? 66 : 72);
        const [x2, y2] = point(share, 80);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeWidth={major ? 2 : 1.25}
            strokeLinecap="round"
            style={{
              stroke: on && share <= rest ? '#0b0b0b' : 'rgba(11,11,11,0.18)',
              transitionDelay: on ? `${share * 900}ms` : '0ms',
            }}
            className="transition-[stroke] duration-300 motion-reduce:transition-none"
          />
        );
      })}
      {/* The needle, pointing left at rest and swung round to its place. */}
      <g
        style={{
          transform: `rotate(${on ? rest * 180 : 0}deg)`,
          transformOrigin: `${CX}px ${CY}px`,
          transformBox: 'view-box',
        }}
        className="transition-transform duration-[1600ms] ease-[cubic-bezier(0.34,1.36,0.64,1)] motion-reduce:transition-none"
      >
        <line x1={CX} y1={CY} x2={CX - 60} y2={CY} stroke="#0b0b0b" strokeWidth={3} strokeLinecap="round" />
      </g>
      <circle cx={CX} cy={CY} r={8} fill="#0b0b0b" />
      <circle cx={CX} cy={CY} r={3} fill="#ed2226" />
    </svg>
  );
}

/**
 * 06 What success looks like, on paper. The three things measured, each under its own dial,
 * which swing into place as the row comes into view.
 */
export function ServiceMeasures({ title, items }: { title: Heading; items: ServiceMeasure[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const on = useInView(listRef, { once: true, margin: '0px 0px -18% 0px' });

  return (
    <section aria-labelledby="measures-title" className="bg-dn-paper py-20 text-dn-ink sm:py-24 lg:py-[120px]">
      <Container>
        <Reveal>
          <Eyebrow>{SERVICE_COMMON.labels.measures}</Eyebrow>
          <SectionHeading
            id="measures-title"
            lead={title.lead}
            accent={title.accent}
            className="mt-6 max-w-[16ch] sm:mt-8"
          />
        </Reveal>

        <ol ref={listRef} className="mt-12 grid border-t border-dn-ink/10 sm:mt-16 md:grid-cols-3">
          {items.map((measure, i) => (
            <li
              key={measure.name}
              className={cn(
                // Phones: the dial beside its text. From md: three columns, the dial on top.
                'grid grid-cols-[104px_1fr] items-start gap-x-5 border-b border-dn-ink/10 py-8 md:block md:border-b-0 md:py-12',
                // The outer columns sit flush with the page edges; inner gutters either side of each rule.
                i > 0 && 'md:border-l md:pl-8 lg:pl-10',
                i < items.length - 1 && 'md:pr-8 lg:pr-10'
              )}
            >
              <Dial rest={REST[i] ?? 0.7} on={on} />
              <div>
                <p className="font-dn-mono md:mt-8 text-[10px] font-medium tracking-[0.08em] text-dn-red sm:text-[11px]">
                  {pad(i + 1)}
                </p>
                <h3 className="mt-2 font-dn-display text-[24px] leading-tight font-semibold tracking-[-0.02em] sm:text-[28px] lg:text-[32px]">
                  {measure.name}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[16px] leading-relaxed text-dn-ink/65 sm:text-[17px]">
                  {measure.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
