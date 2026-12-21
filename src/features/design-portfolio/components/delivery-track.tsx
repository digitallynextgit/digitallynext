'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;
const FIRST = 0.12;
const LAST = 0.88;
/** Where the example project stands on the track: past the second milestone. */
const PROGRESS = 0.54;
/** Report ticks: evenly spaced, a regular rhythm between the milestones. */
const REPORTS = Array.from({ length: 6 }, (_, i) => FIRST + ((i + 1) * (LAST - FIRST)) / 7);

const pct = (at: number) => `${at * 100}%`;

/**
 * "You always know where your project stands", drawn: fixed milestones (diamonds) on a track, a
 * report tick every fortnight, and a marker showing where an example project is. The progress
 * line draws in on view.
 */
export function DeliveryTrack({ milestones }: { milestones: readonly string[] }) {
  const stops = milestones.map((label, i) => ({
    label,
    at: FIRST + (i * (LAST - FIRST)) / Math.max(1, milestones.length - 1),
  }));

  return (
    <div>
      <div className="relative h-7">
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 1 }}
          className="absolute top-0 -translate-x-1/2 rounded-full bg-dn-cream px-2 py-1 font-dn-mono text-[8.5px] leading-none tracking-[0.1em] whitespace-nowrap text-dn-ink uppercase"
          style={{ left: pct(PROGRESS) }}
        >
          You are here
        </motion.span>
      </div>

      <div aria-hidden className="relative h-6">
        <span className="absolute inset-x-0 top-1/2 h-px bg-dn-cream/15" />
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          className="absolute top-1/2 left-0 h-[2px] -translate-y-1/2 origin-left rounded-full bg-gradient-to-r from-dn-red/30 to-dn-red"
          style={{ width: pct(PROGRESS) }}
        />
        {REPORTS.map((at) => (
          <span
            key={at}
            className={cn('absolute bottom-1/2 mb-1 h-2 w-px', at <= PROGRESS ? 'bg-dn-cream/60' : 'bg-dn-cream/25')}
            style={{ left: pct(at) }}
          />
        ))}
        {stops.map((stop) => (
          <span
            key={stop.label}
            className={cn(
              'absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45',
              stop.at <= PROGRESS ? 'bg-dn-red shadow-[0_0_10px_rgba(237,34,38,0.7)]' : 'bg-black ring-1 ring-dn-cream/45'
            )}
            style={{ left: pct(stop.at) }}
          />
        ))}
        <span
          className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(237,34,38,0.8)]"
          style={{ left: pct(PROGRESS) }}
        />
      </div>

      <ol className="relative mt-2 h-4">
        {stops.map((stop) => (
          <li
            key={stop.label}
            className={cn(
              'absolute top-0 -translate-x-1/2 font-dn-mono text-[8.5px] tracking-[0.08em] whitespace-nowrap uppercase',
              stop.at <= PROGRESS ? 'text-dn-cream/75' : 'text-dn-cream/35'
            )}
            style={{ left: pct(stop.at) }}
          >
            {stop.label}
          </li>
        ))}
      </ol>
    </div>
  );
}
