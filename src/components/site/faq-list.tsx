'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;

export type FaqItem = { question: string; answer: string };

/**
 * Questions as an accordion on a light section: one open at a time (the first, to begin with), and
 * one plus that turns into a red cross as its answer opens.
 */
export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <ul className={cn('border-t border-dn-ink/10', className)}>
      {items.map((faq, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <li key={faq.question} className="border-b border-dn-ink/10">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red lg:py-7"
              >
                <span className="font-dn-display text-[18px] leading-snug font-semibold tracking-[-0.012em] text-dn-ink sm:text-[19px] xl:text-[20px]">
                  {faq.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    'grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,border-color,color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                    isOpen
                      ? 'rotate-45 bg-dn-red text-white'
                      : 'border border-dn-ink/15 text-dn-ink group-hover:border-dn-ink group-hover:bg-dn-ink group-hover:text-white'
                  )}
                >
                  <Plus className="size-[18px]" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[640px] pb-7 text-[16px] leading-relaxed text-dn-ink/60 sm:pr-24 lg:text-[17px]">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
