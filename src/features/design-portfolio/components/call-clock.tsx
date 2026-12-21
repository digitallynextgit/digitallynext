'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNow } from '@/hooks/use-now';

type City = { city: string; timeZone: string };
type Home = City & { code: string };

const CYCLE_MS = 3200;

const wallFormatters = new Map<string, Intl.DateTimeFormat>();

/** Minutes the zone is ahead of UTC at `date` (DST-aware). */
function offsetMinutes(date: Date, timeZone: string): number {
  let formatter = wallFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    });
    wallFormatters.set(timeZone, formatter);
  }
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(formatter.formatToParts(date).find((p) => p.type === type)?.value ?? 0);
  const wall = Date.UTC(part('year'), part('month') - 1, part('day'), part('hour'), part('minute'));
  return Math.round((wall - date.getTime()) / 60_000);
}

/** `hour`:00 in `from`, as minutes past midnight in `to` (0–1439). */
function convert(hour: number, from: string, to: string, date: Date): number {
  const minutes = hour * 60 - offsetMinutes(date, from) + offsetMinutes(date, to);
  return ((minutes % 1440) + 1440) % 1440;
}

const label = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, '0');
  return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`;
};

/**
 * "Your timezone", shown: the project call sits at the same hour in every client city, and our end
 * moves to meet it, at night in New Delhi if that is what it takes. Cycles through the cities.
 */
export function CallClock({ cities, hour, home }: { cities: readonly City[]; hour: number; home: Home }) {
  const now = useNow();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % cities.length), CYCLE_MS);
    return () => clearInterval(timer);
  }, [cities.length]);

  const city = cities[index] ?? cities[0]!;
  const ours = now ? convert(hour, city.timeZone, home.timeZone, now) : null;
  const night = ours !== null && (ours < 7 * 60 || ours >= 20 * 60);

  return (
    <div className="flex items-center gap-5">
      <Dial hour={hour} />

      <div className="min-w-0 flex-1">
        <p className="font-dn-mono text-[9px] tracking-[0.12em] text-dn-cream/45 uppercase">Project call</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={city.city}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <p className="mt-1.5 font-dn-display text-[22px] leading-tight font-semibold text-dn-cream">{city.city}</p>
            <p className="mt-0.5 text-[13px] text-dn-cream/70">
              {label(hour * 60)} <span className="text-dn-cream/40">· your time</span>
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/[0.05] py-1 pr-3 pl-1 font-dn-mono text-[10px] tracking-[0.06em] text-dn-cream/70 uppercase ring-1 ring-white/10">
              <Image
                src={`https://flagcdn.com/w40/${home.code}.png`}
                alt=""
                width={20}
                height={20}
                className="size-4 rounded-full object-cover"
              />
              <span suppressHydrationWarning>{ours === null ? '--:--' : label(ours)}</span>
              {ours !== null &&
                (night ? (
                  <Moon aria-label="Night in New Delhi" className="size-3 text-[#ff8a8c]" />
                ) : (
                  <Sun aria-label="Day in New Delhi" className="size-3 text-dn-cream/50" />
                ))}
            </p>
          </motion.div>
        </AnimatePresence>

        <div aria-hidden className="mt-3 flex gap-1.5">
          {cities.map((c, i) => (
            <span
              key={c.city}
              className={i === index ? 'h-1 w-5 rounded-full bg-dn-red' : 'h-1 w-1.5 rounded-full bg-dn-cream/20'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** A clock face at `hour`:00, its business-hours stretch (9 to 6) lit red on the rim. */
function Dial({ hour }: { hour: number }) {
  const angle = (h: number) => (h % 12) * 30 - 90;
  const point = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: 60 + r * Math.cos(rad), y: 60 + r * Math.sin(rad) };
  };
  const from = point(angle(9), 52);
  const to = point(angle(18), 52);
  const hourTip = point(angle(hour), 27);
  const minuteTip = point(-90, 40);

  return (
    <svg aria-hidden viewBox="0 0 120 120" className="size-[112px] shrink-0">
      <circle cx="60" cy="60" r="58" fill="#0b0b0b" stroke="rgba(243,237,226,0.12)" />
      <path
        d={`M ${from.x} ${from.y} A 52 52 0 1 1 ${to.x} ${to.y}`}
        fill="none"
        stroke="#ED2226"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />
      {Array.from({ length: 12 }, (_, i) => {
        const a = point(i * 30 - 90, 44);
        const b = point(i * 30 - 90, i % 3 === 0 ? 38 : 41);
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="rgba(243,237,226,0.45)"
            strokeWidth={i % 3 === 0 ? 2 : 1}
          />
        );
      })}
      <line x1="60" y1="60" x2={hourTip.x} y2={hourTip.y} stroke="#F3EDE2" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="60" x2={minuteTip.x} y2={minuteTip.y} stroke="#F3EDE2" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="60" r="4" fill="#ED2226" />
    </svg>
  );
}
