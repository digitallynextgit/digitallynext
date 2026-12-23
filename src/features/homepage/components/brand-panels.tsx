'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OWNED_BRANDS } from '../constants';
import type { OwnedBrand } from '../types';
import styles from './brand-panels.module.css';

/** Autoplay step. Keep in step with `--animate-dn-progress` in globals.css. */
const AUTO_MS = 6000;
/** Short pause before a hovered panel opens, so sweeping the mouse across does not flicker. */
const HOVER_DELAY_MS = 90;

const pad = (n: number) => String(n).padStart(2, '0');
const shortName = (name: string) => name.replace(/\s*\(.*\)$/, '');

function BrandLogo({ logo }: { logo: NonNullable<OwnedBrand['logo']> }) {
  const ratio = logo.width / logo.height;
  return (
    <Image
      src={logo.src}
      alt=""
      width={logo.width}
      height={logo.height}
      sizes="160px"
      className={cn(
        'w-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]',
        // Near-square marks need more height than wide wordmarks to read at the same size.
        ratio < 2 ? 'h-11 sm:h-12' : ratio > 3.5 ? 'h-6 sm:h-7' : 'h-8 sm:h-9'
      )}
    />
  );
}

/**
 * The owned brands as one row of panels (a stack on small screens). One panel is open at a time:
 * hover or focus opens it on desktop, a tap opens it on touch. On desktop the panels also play
 * through on their own while in view, until the visitor first interacts.
 */
export function BrandPanels() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [inView, setInView] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const update = () => setCanAutoplay(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const playing = autoplay && inView && canAutoplay;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % OWNED_BRANDS.length), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const open = (index: number) => {
    window.clearTimeout(hoverTimer.current);
    setAutoplay(false);
    setActive(index);
  };

  const hover = (index: number) => {
    // Touch devices fire pointerenter on tap; let the click handle those.
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => open(index), HOVER_DELAY_MS);
  };

  return (
    <ul
      ref={listRef}
      className="flex flex-col gap-3 lg:h-[clamp(440px,58vh,560px)] lg:flex-row"
      onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
    >
      {OWNED_BRANDS.map((brand, i) => {
        const isActive = i === active;
        const contentId = `brand-panel-${i}`;
        return (
          <li
            key={brand.name}
            onPointerEnter={(event) => event.pointerType === 'mouse' && hover(i)}
            className={cn(
              'relative overflow-hidden rounded-[22px] bg-dn-ink-2 ring-1 transition-[height,flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:h-auto',
              isActive
                ? 'h-[420px] shadow-[0_40px_80px_-40px_rgba(237,34,38,0.4)] ring-white/20 lg:flex-[5_1_0%]'
                : 'h-[76px] ring-white/10 lg:flex-[1_1_0%]'
            )}
          >
            <Image
              src={brand.image}
              alt=""
              fill
              priority={i < 2}
              // Below lg a panel is the content width (the screen less its 20px gutters).
              sizes="(min-width: 1024px) 60vw, calc(100vw - 40px)"
              style={brand.imagePosition ? { objectPosition: brand.imagePosition } : undefined}
              className={cn(
                'object-cover transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                styles.photo,
                isActive ? 'scale-100 brightness-100 saturate-100' : 'scale-110 brightness-[0.42] saturate-[0.55]'
              )}
            />
            <div aria-hidden className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/55 to-transparent" />
            {/* Kept to the lower half, so the logo printed on each brand's image stays clear. */}
            <div aria-hidden className={styles.foot} />

            {/* Opens the panel. Stays mounted when open, so keyboard focus is never lost. */}
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={contentId}
              aria-label={brand.name}
              onClick={() => open(i)}
              onFocus={() => open(i)}
              className="absolute inset-0 z-10 cursor-pointer rounded-[22px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-dn-red"
            />

            {/* Closed label: vertical name on desktop, a row on small screens. */}
            <div
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-0 hidden flex-col justify-between p-5 transition-opacity duration-300 lg:flex',
                isActive ? 'opacity-0' : 'opacity-100 delay-300'
              )}
            >
              <span className="font-dn-mono text-[11px] tracking-[0.14em] text-white/55">{pad(i + 1)}</span>
              <span className="rotate-180 font-dn-display text-[22px] font-semibold tracking-[-0.01em] whitespace-nowrap text-dn-cream [writing-mode:vertical-rl]">
                {shortName(brand.name)}
              </span>
            </div>
            <div
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 lg:hidden',
                isActive ? 'opacity-0' : 'opacity-100 delay-200'
              )}
            >
              <span className="font-dn-mono text-[11px] tracking-[0.14em] text-white/55">{pad(i + 1)}</span>
              <span className="flex-1 font-dn-display text-[20px] font-semibold tracking-[-0.01em] text-dn-cream">
                {shortName(brand.name)}
              </span>
              <Plus className="size-5 text-white/70" aria-hidden />
            </div>

            {/* Open content. Fixed minimum width so text does not reflow while the panel widens. */}
            <div
              id={contentId}
              className={cn(
                'absolute inset-y-0 left-0 z-20 flex w-full flex-col justify-between p-6 transition-[opacity,translate] duration-500 sm:p-8 lg:min-w-[min(560px,48vw)]',
                isActive ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-3 opacity-0'
              )}
            >
              <div className="flex items-start justify-between gap-6">
                {brand.logo ? <BrandLogo logo={brand.logo} /> : <span />}
                <span className="font-dn-mono text-[11px] tracking-[0.14em] text-white/70">
                  {pad(i + 1)} / {pad(OWNED_BRANDS.length)}
                </span>
              </div>

              <div>
                <div className="relative mb-5 h-px overflow-hidden bg-white/15">
                  {isActive && playing && (
                    <span
                      key={active}
                      aria-hidden
                      className="absolute inset-0 origin-left animate-dn-progress bg-dn-red"
                    />
                  )}
                </div>
                <div className="flex items-end justify-between gap-6">
                  <div className="min-w-0">
                    <h3 className="font-dn-display text-[28px] leading-[1.02] font-semibold tracking-[-0.03em] text-dn-cream sm:text-[40px]">
                      {brand.name}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-dn-cream/70 sm:text-base">
                      {brand.description}
                    </p>
                  </div>
                  {brand.href && (
                    <Link
                      href={brand.href}
                      aria-label={`Explore ${brand.name}`}
                      tabIndex={isActive ? 0 : -1}
                      className="group/link grid size-14 shrink-0 place-items-center rounded-full bg-dn-red text-white shadow-[0_12px_30px_-10px_rgba(237,34,38,0.9)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
                    >
                      <ArrowUpRight
                        className="size-6 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden
                      />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
