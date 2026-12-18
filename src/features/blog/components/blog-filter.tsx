'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlogTopic } from '../types';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The live /blog "Filter" button, in the redesign's style: it opens a dark panel of topics. With a
 * topic chosen, the button turns ink and shows it, with a red × to clear it.
 */
export function BlogFilter({
  topics,
  activeSlug,
  onChange,
}: {
  topics: BlogTopic[];
  activeSlug: string | null;
  onChange: (slug: string | null) => void;
}) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const active = topics.find((topic) => topic.slug === activeSlug) ?? null;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (slug: string | null) => {
    onChange(slug);
    setOpen(false);
  };

  const chip = (selected: boolean) =>
    cn(
      'inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-colors',
      selected
        ? 'border-dn-red bg-dn-red text-white'
        : 'border-white/15 text-dn-cream/70 hover:border-white/40 hover:text-dn-cream'
    );

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={panelId}
        aria-label={active ? `Filter: ${active.title}. Change filter` : 'Filter by topic'}
        className={cn(
          'inline-flex h-12 items-center gap-2.5 rounded-full border px-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dn-red',
          active
            ? 'border-dn-cream bg-dn-cream pr-6 text-dn-ink'
            : 'border-white/[0.12] bg-[#121111]/80 text-dn-cream/70 hover:border-white/30 hover:text-dn-cream'
        )}
      >
        <SlidersHorizontal className="size-4" aria-hidden />
        <span className="max-w-[6.5rem] truncate sm:max-w-[14rem]">{active ? active.title : 'Filter'}</span>
      </button>

      {active && (
        <button
          type="button"
          onClick={() => onChange(null)}
          aria-label={`Clear filter: ${active.title}`}
          className="absolute -top-1 -right-1 z-10 grid size-5 place-items-center rounded-full bg-dn-red text-white ring-2 ring-white transition-colors hover:bg-dn-red-deep"
        >
          <X className="size-3" strokeWidth={3} aria-hidden />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-label="Filter blog posts by topic"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="absolute top-full right-0 z-30 mt-3 w-[min(26rem,calc(100vw-2.5rem))] origin-top-right rounded-[24px] border border-white/10 bg-[#121111] p-5 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-dn-display text-[17px] font-semibold tracking-[-0.01em] text-dn-cream">
                Filter by topic
              </h3>
              {active && (
                <button
                  type="button"
                  onClick={() => choose(null)}
                  className="text-[13px] font-medium text-dn-red underline-offset-4 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={!active} onClick={() => choose(null)} className={chip(!active)}>
                All
              </button>
              {topics.map((topic) => {
                const selected = topic.slug === activeSlug;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => choose(topic.slug)}
                    className={chip(selected)}
                  >
                    {topic.title}
                    <span className={cn('font-dn-mono text-[11px]', selected ? 'text-white/70' : 'text-dn-cream/35')}>
                      {topic.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
