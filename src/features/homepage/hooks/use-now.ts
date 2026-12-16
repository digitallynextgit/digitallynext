'use client';

import { useEffect, useState } from 'react';

/**
 * Current time on the client, refreshed on each minute boundary.
 * Returns null during server render and the first client render so markup hydrates cleanly.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = new Date();
      setNow(current);
      timeout = setTimeout(tick, 60_000 - (current.getTime() % 60_000) + 50);
    };
    tick();
    return () => clearTimeout(timeout);
  }, []);

  return now;
}

const timeFormatters = new Map<string, Intl.DateTimeFormat>();

export function formatClock(date: Date, timeZone: string): string {
  let formatter = timeFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    timeFormatters.set(timeZone, formatter);
  }
  return formatter.format(date);
}
