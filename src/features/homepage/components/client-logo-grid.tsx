'use client';

import Image from 'next/image';
import { useRef, type PointerEvent } from 'react';
import type { ClientLogo } from '../types';

/**
 * How tall to draw a logo, as a multiple of the row's base height. Wide wordmarks are drawn shorter
 * and square marks taller, so they look about the same size (close to matching areas, a little
 * gentler); `optical` then lifts thin line-art marks. Capped so square marks do not tower.
 */
const logoScale = ({ width, height, optical = 1 }: ClientLogo) =>
  Math.min(1.65, Math.pow(width / height / 2.6, -0.45) * optical).toFixed(2);

/**
 * Client logos in a borderless grid. The dividing lines are the 1px gaps between opaque cells, so
 * they come from the list's own background: a soft ink that fades out towards the edges, plus a red
 * glow that follows the pointer and lights up the lines nearest it. Moving the glow only updates two
 * CSS variables: nothing re-renders. A hovered cell lifts, grows a little over its neighbours and
 * takes a darker shade; `mix-blend-multiply` keeps logos with a white box from showing it there.
 */
export function ClientLogoGrid({ logos }: { logos: ClientLogo[] }) {
  const ref = useRef<HTMLUListElement>(null);

  const track = (event: PointerEvent<HTMLUListElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== 'mouse') return;
    const box = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - box.left}px`);
    el.style.setProperty('--y', `${event.clientY - box.top}px`);
    el.style.setProperty('--glow', '1');
  };
  const leave = () => ref.current?.style.setProperty('--glow', '0');

  return (
    <ul
      ref={ref}
      onPointerMove={track}
      onPointerLeave={leave}
      className="grid grid-cols-3 gap-px [--glow:0] [--logo-base:30px] [--x:50%] [--y:50%] sm:[--logo-base:42px] lg:grid-cols-6 lg:[--logo-base:48px]"
      style={{
        backgroundImage: [
          'radial-gradient(260px circle at var(--x) var(--y), rgba(237,34,38,calc(var(--glow) * 0.55)), transparent 70%)',
          'radial-gradient(ellipse 75% 85% at 50% 50%, rgba(11,11,11,0.14), rgba(11,11,11,0.05) 70%, transparent)',
        ].join(','),
      }}
    >
      {logos.map((client) => (
        <li
          key={client.name}
          className="group relative z-0 grid h-[92px] place-items-center bg-dn-paper px-3 transition-[translate,scale,background-color,box-shadow,border-radius,z-index] duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.08] hover:rounded-xl hover:bg-dn-sand hover:shadow-[0_28px_50px_-18px_rgba(11,11,11,0.35),0_0_0_1px_rgba(11,11,11,0.06)] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:h-[124px] sm:px-6 lg:h-[136px]"
        >
          <Image
            src={client.logo}
            alt={client.name}
            width={client.width}
            height={client.height}
            // A logo is 30px tall on a phone, so never much past 100px wide there.
            sizes="(min-width: 1024px) 180px, (min-width: 640px) 140px, 84px"
            className="w-auto max-w-full object-contain opacity-65 mix-blend-multiply grayscale transition-[opacity,filter] duration-500 group-hover:opacity-100 group-hover:grayscale-0"
            style={{ height: `calc(var(--logo-base) * ${logoScale(client)})` }}
          />
        </li>
      ))}
    </ul>
  );
}
