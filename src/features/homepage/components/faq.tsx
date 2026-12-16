'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CONTACT_HREF, FAQS } from '../constants';
import { Container } from './ui/primitives';
import { Reveal } from './ui/reveal';

const EASE = [0.16, 1, 0.3, 1] as const;

/** "Still have a question?" beside the ink button the other sections use. */
function AskUs({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-x-6 gap-y-4', className)}>
      <p className="font-dn-display text-[19px] font-semibold tracking-[-0.01em] text-dn-ink">Still have a question?</p>
      <Link
        href={CONTACT_HREF}
        className="group inline-flex h-[52px] items-center gap-4 rounded-full bg-dn-ink pr-[6px] pl-6 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-dn-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
      >
        Talk to us
        <span className="grid size-10 place-items-center rounded-full bg-dn-red text-white transition-colors duration-300 group-hover:bg-white group-hover:text-dn-red">
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" aria-hidden />
        </span>
      </Link>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section
      aria-labelledby="faq-title"
      className="relative isolate overflow-x-clip bg-white py-20 sm:py-24 lg:py-[120px]"
    >
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,470px)_minmax(0,1fr)] xl:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="faq-title"
            className="font-dn-display text-[clamp(36px,4.3vw,62px)] leading-[1.02] font-semibold tracking-[-0.03em] text-dn-ink"
          >
            <span className="whitespace-nowrap">Frequently Asked</span>
            <br />
            <span className="font-dn-serif text-[1.12em] font-normal tracking-[-0.01em] text-dn-red italic">
              Questions
            </span>
          </h2>

          {/* The team photo, with nothing set over it. */}
          <div className="group relative mt-10 hidden aspect-[5/4] overflow-hidden rounded-[26px] bg-dn-ink sm:block">
            <Image
              src="/careers/c3.webp"
              alt="Members of the Digitally Next team"
              fill
              sizes="(min-width: 1280px) 470px, (min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_30%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          </div>

          <AskUs className="mt-8 hidden lg:flex" />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="border-t border-dn-ink/10">
            {FAQS.map((faq, i) => {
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
                      {/* One plus that turns into a cross as the answer opens. */}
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

          <AskUs className="mt-10 lg:hidden" />
        </Reveal>
      </Container>
    </section>
  );
}
