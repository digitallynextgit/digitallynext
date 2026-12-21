'use client';

import Link from 'next/link';
import type { PointerEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { bookCallHref } from '@/config/site';
import { Container, PillLink } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { SERVICE_COMMON } from '../constants';
import { pad, type ServiceEntry } from '../lib';
import type { Heading } from '../types';

/** Moves the panel's red light to the mouse through CSS variables, without re-rendering. */
function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const panel = event.currentTarget;
  const box = panel.getBoundingClientRect();
  panel.style.setProperty('--x', `${event.clientX - box.left}px`);
  panel.style.setProperty('--y', `${event.clientY - box.top}px`);
}

/**
 * 08 Final enquiry: one charcoal panel with oversized cream type and the red Book a Call, a red
 * light following the mouse. Its id is "talk", so the floating Book a Call steps aside here. The
 * next service closes the panel.
 */
export function ServiceEnquiry({
  service,
  title,
  line,
  next,
}: {
  service: ServiceEntry;
  title: Heading;
  line: string;
  next: ServiceEntry;
}) {
  return (
    <section id="talk" aria-labelledby="enquiry-title" className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div
            onPointerMove={followPointer}
            className="relative isolate overflow-hidden rounded-[24px] bg-dn-ink-2 px-6 pt-14 pb-6 text-dn-cream [--x:80%] [--y:10%] sm:rounded-[32px] sm:px-12 sm:pt-20 lg:rounded-[40px] lg:px-20 lg:pt-28"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(560px_circle_at_var(--x)_var(--y),rgba(237,34,38,0.3),transparent_65%)] transition-[background] duration-300"
            />
            <h2
              id="enquiry-title"
              className="max-w-[15ch] font-dn-display text-[clamp(40px,7vw,116px)] leading-[0.96] font-bold tracking-[-0.045em] text-balance"
            >
              {title.lead}{' '}
              <span className="font-dn-serif text-[1.06em] font-normal tracking-[-0.015em] text-dn-red italic">
                {title.accent}
              </span>
            </h2>

            <div className="mt-10 flex flex-col gap-8 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-[460px] text-[17px] leading-relaxed text-dn-cream/70 sm:text-[19px]">{line}</p>
              <PillLink href={bookCallHref(service.slug)} className="w-fit">
                {SERVICE_COMMON.bookCall}
              </PillLink>
            </div>

            <Link
              href={next.href}
              className="group mt-14 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-t border-dn-cream/12 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red sm:mt-20 sm:flex lg:mt-24"
            >
              <span className="col-span-2 font-dn-mono text-[10px] font-medium tracking-[0.08em] whitespace-nowrap text-dn-cream/60 uppercase sm:text-[11px]">
                Next service · {pad(next.index + 1)}
              </span>
              <span className="font-dn-display sm:ml-auto text-[18px] font-semibold tracking-[-0.015em] text-dn-cream transition-colors duration-300 group-hover:text-white sm:text-[22px]">
                {next.name}
              </span>
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-full border border-dn-cream/20 transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red"
              >
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
