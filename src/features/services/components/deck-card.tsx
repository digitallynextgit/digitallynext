'use client';

import Image from 'next/image';
import { useRef, type CSSProperties, type ReactNode, type Ref } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCalmMotion } from '../hooks/use-calm-motion';
import { useDesktop } from '../hooks/use-desktop';
import { pad } from '../lib';
import type { Heading } from '../types';
import styles from './services.module.css';

/** How far each card sits below the one before it once they have stacked (desktop). */
const STEP = 26;

type Icon = { src: string; width: number; height: number };

/** The scroll through a deck, 0 at its top reaching the top of the screen, 1 at its end. */
export function useDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return { ref, progress: scrollYProgress };
}

/** The deck itself: a plain list of cards on a phone, a pile that builds as you scroll from lg up. */
export function Deck({ deckRef, children }: { deckRef: Ref<HTMLDivElement>; children: ReactNode }) {
  return (
    <div ref={deckRef} className="mt-12 grid gap-6 sm:mt-16 lg:mt-4 lg:block">
      {children}
    </div>
  );
}

/**
 * One card of a deck: on the left its place in the deck, name, a large line with its close in red
 * serif, an optional paragraph and its links; on the right, on black, a glass object and a list
 * with red checks. On desktop each card pins and the deck builds up, earlier cards easing back a
 * little as later ones cover them.
 */
export function DeckCard({
  id,
  index,
  total,
  progress,
  name,
  title,
  body,
  actions,
  panel,
  compact = false,
}: {
  /** The card's heading id. */
  id: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  name: string;
  title: Heading;
  body?: string;
  actions: ReactNode;
  panel: {
    label: string;
    icon: Icon;
    items: { name: string; line?: string }[];
    /** An italic line at the panel's foot. */
    foot?: string;
    /** A large outlined numeral behind the panel's foot, when there is no line to sit there. */
    mark?: boolean;
  };
  /** A shorter card, for lists without a paragraph or item lines. */
  compact?: boolean;
}) {
  const calm = useCalmMotion();
  const desktop = useDesktop();
  // Phones get a plain list: no pinning, so no easing back either.
  const settle = desktop && !calm ? 1 - (total - 1 - index) * 0.035 : 1;
  const scale = useTransform(progress, [index / total, 1], [1, settle]);

  return (
    <div
      // Centred in the screen below the header.
      className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:pt-20"
      style={{ '--stack-top': `${index * STEP}px` } as CSSProperties}
    >
      <motion.article
        aria-labelledby={id}
        style={{ scale }}
        className={cn(
          'relative grid w-full gap-8 overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_-20px_60px_-40px_rgba(11,11,11,0.35)] ring-1 ring-dn-ink/10 sm:rounded-[32px] sm:p-10 lg:top-[var(--stack-top)] lg:grid-cols-12 lg:gap-10 lg:p-12',
          compact ? 'lg:min-h-[min(540px,64svh)]' : 'lg:min-h-[min(600px,68svh)]',
          styles.stackCard
        )}
      >
        <div className="flex flex-col lg:col-span-7">
          <p className="flex items-center gap-3 font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-muted-light uppercase sm:text-[11px]">
            <span className="text-dn-red">{pad(index + 1)}</span>
            <span className="h-px w-8 bg-dn-ink/15" aria-hidden />
            {pad(total)}
          </p>
          <h3
            id={id}
            className="mt-5 font-dn-display text-[22px] font-semibold tracking-[-0.015em] text-dn-ink sm:text-[26px]"
          >
            {name}
          </h3>
          <p
            className={cn(
              'mt-6 font-dn-display font-semibold tracking-[-0.04em] text-balance text-dn-ink',
              // The size before the leading: tailwind-merge drops a leading set ahead of a size.
              compact ? 'text-[clamp(36px,4.4vw,68px)]' : 'text-[clamp(38px,4.8vw,76px)]',
              'leading-[0.98]'
            )}
          >
            {title.lead}{' '}
            <span className="font-dn-serif text-[1.06em] font-normal tracking-[-0.015em] text-dn-red italic">
              {title.accent}
            </span>
          </p>
          {body && (
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-dn-ink/65 sm:text-[18px]">{body}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">{actions}</div>
        </div>

        <div className="relative isolate flex flex-col overflow-hidden rounded-[18px] bg-dn-ink p-6 text-dn-cream sm:rounded-[24px] sm:p-8 lg:col-span-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 -z-10 size-[360px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.3),transparent)]"
          />
          {panel.mark && (
            <span
              aria-hidden
              className={cn(
                'pointer-events-none absolute -right-2 -bottom-[0.2em] -z-10 hidden font-dn-display text-[clamp(150px,14vw,220px)] leading-none font-bold tracking-[-0.06em] text-dn-cream/20 lg:block',
                styles.outline
              )}
            >
              {pad(index + 1)}
            </span>
          )}
          <div className="flex items-start justify-between gap-4">
            <p className="font-dn-mono text-[10px] font-medium tracking-[0.1em] text-dn-cream/60 uppercase sm:text-[11px]">
              {panel.label}
            </p>
            <Image
              src={panel.icon.src}
              alt=""
              width={panel.icon.width}
              height={panel.icon.height}
              sizes="120px"
              className={cn('-mt-2 -mr-2 h-auto w-[84px] sm:w-[104px]', styles.float)}
            />
          </div>
          <ul className="mt-4 border-t border-dn-cream/12">
            {panel.items.map((item) => (
              <li key={item.name} className="flex items-start gap-3 border-b border-dn-cream/12 py-3.5">
                <span
                  aria-hidden
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-dn-red text-white"
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span>
                  <span className="block text-[15px] leading-snug font-medium sm:text-[16px]">{item.name}</span>
                  {item.line && (
                    <span className="mt-0.5 block text-[14px] leading-snug text-dn-cream/60">{item.line}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          {panel.foot && (
            <p className="mt-6 font-dn-serif text-[20px] leading-snug text-dn-cream/80 italic lg:mt-auto lg:pt-6">
              {panel.foot}
            </p>
          )}
        </div>
      </motion.article>
    </div>
  );
}
