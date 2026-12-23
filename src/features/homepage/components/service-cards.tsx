'use client';

import type { CSSProperties, PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/site';
import { Reveal } from '@/components/site/ui/reveal';

/** Fine rings behind each glass object, fading out from its centre. */
const RINGS_STYLE: CSSProperties = {
  backgroundImage: 'repeating-radial-gradient(circle at center, transparent 0 24px, rgba(255,255,255,0.05) 24px 25px)',
  maskImage: 'radial-gradient(circle at center, black 25%, transparent 70%)',
  WebkitMaskImage: 'radial-gradient(circle at center, black 25%, transparent 70%)',
};

/**
 * Moves the card's light to the mouse. It writes CSS variables, so React does not re-render;
 * the light itself fades in and out with plain CSS hover.
 */
function followPointer(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', `${event.clientX - box.left}px`);
  card.style.setProperty('--y', `${event.clientY - box.top}px`);
}

/**
 * `wide`: one of the two top cards on desktop, with the object on the right.
 * `solo`: the odd card that spans both tablet columns, laid out the same way there.
 */
function ServiceCard({ service, wide, solo }: { service: Service; wide: boolean; solo: boolean }) {
  return (
    <Link
      href={service.href}
      onPointerMove={followPointer}
      className="group relative block h-full rounded-[26px] bg-[linear-gradient(150deg,rgba(243,237,226,0.2),rgba(243,237,226,0.05)_36%,rgba(243,237,226,0.03)_64%,rgba(243,237,226,0.12))] p-px shadow-[0_40px_100px_-50px_rgba(0,0,0,0.95)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [--x:50%] [--y:0%] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
    >
      {/* The rim lights up red where the mouse is. */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-[26px] bg-[radial-gradient(360px_circle_at_var(--x)_var(--y),rgba(237,34,38,0.85),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Phones: the object sits beside the text, so the card stays short. Wider: it sits above. */}
      <div
        className={cn(
          'relative isolate flex h-full flex-row-reverse items-center gap-5 overflow-hidden rounded-[25px] bg-[#121013] p-6 sm:min-h-[300px] sm:flex-col sm:items-stretch sm:gap-0 sm:p-8 xl:min-h-[312px]',
          solo && 'sm:min-h-[248px] lg:min-h-[300px]'
        )}
      >
        {/* A faint wash of the same light across the face. */}
        <span
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(520px_circle_at_var(--x)_var(--y),rgba(237,34,38,0.09),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span
          aria-hidden
          className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-dn-cream/30 to-transparent"
        />

        {/* The glass object, on rings and a red glow that brightens on hover. */}
        <div
          className={cn(
            'relative w-[92px] shrink-0 sm:ml-auto sm:w-[132px] lg:w-[140px]',
            wide && 'xl:absolute xl:top-1/2 xl:right-12 xl:w-[200px] xl:-translate-y-1/2',
            solo &&
              'sm:absolute sm:top-1/2 sm:right-14 sm:w-[168px] sm:-translate-y-1/2 lg:static lg:w-[140px] lg:translate-y-0'
          )}
        >
          <span aria-hidden className="absolute -inset-[70%] -z-10" style={RINGS_STYLE} />
          <span
            aria-hidden
            className="absolute -inset-[45%] -z-10 bg-[radial-gradient(closest-side,rgba(237,34,38,0.26),transparent)] opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          />
          <Image
            src={service.icon.src}
            alt=""
            width={service.icon.width}
            height={service.icon.height}
            // The object's width at each breakpoint: 92px on a phone, up to 168px from sm, 200px on xl.
            sizes={
              wide ? '(min-width: 1280px) 200px, (min-width: 640px) 168px, 92px' : '(min-width: 640px) 168px, 92px'
            }
            className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.05]"
          />
        </div>

        <div
          className={cn(
            'min-w-0 flex-1 sm:mt-auto sm:flex-none sm:pt-8',
            wide && 'xl:max-w-[calc(100%-260px)] xl:pt-0',
            solo && 'sm:max-w-[calc(100%-260px)] sm:pt-0 lg:max-w-none lg:pt-8'
          )}
        >
          <h3
            className={cn(
              'font-dn-display text-[22px] leading-[1.12] font-semibold tracking-[-0.02em] text-balance text-dn-cream sm:text-[26px]',
              wide && 'xl:text-[34px]'
            )}
          >
            {service.name}
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-dn-cream/55 sm:mt-3 sm:text-[15px]">
            {service.description}
          </p>
          <span className="mt-4 inline-flex items-center gap-3 text-sm font-medium whitespace-nowrap text-dn-cream sm:mt-6">
            Read More
            <span className="grid size-9 place-items-center rounded-full border border-dn-cream/15 transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red">
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * Two wide cards over three narrow ones on desktop, two columns on tablets and one on phones.
 * The whole card links to the service's page.
 */
export function ServiceCards({ services, className }: { services: Service[]; className?: string }) {
  return (
    <ul className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5', className)}>
      {services.map((service, i) => {
        const wide = i < 2;
        const solo = !wide && i === services.length - 1 && services.length % 2 === 1;
        return (
          <li
            key={service.name}
            className={cn(wide ? 'lg:col-span-3' : 'lg:col-span-2', solo && 'sm:col-span-2 lg:col-span-2')}
          >
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <ServiceCard service={service} wide={wide} solo={solo} />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
