import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { CaseLogo } from '../brief';

/** The logo height each size starts from, before the width correction below. */
const BASE = { sm: 42, md: 50 } as const;
type Size = keyof typeof BASE;

const WORDMARK: Record<Size, string> = { sm: 'text-[21px]', md: 'text-[30px]' };
const MAX_WIDTH: Record<Size, number> = { sm: 190, md: 230 };

/**
 * Wide logos are drawn shorter than tall ones so they look about the same size (the curve the
 * homepage's client grid uses).
 */
const logoHeight = ({ width, height }: { width: number; height: number }, size: Size) =>
  Math.round(BASE[size] * Math.min(1.45, Math.pow(width / height / 2.6, -0.45)));

/** A gallery arch holding a six-pointed star, for a client with no public logo file. */
function ArchEmblem({ name, size }: { name: string; size: Size }) {
  const [first, ...rest] = name.split(' ');
  return (
    <span aria-hidden className="flex items-center gap-3">
      <svg viewBox="0 0 40 48" className={cn('w-auto', size === 'sm' ? 'h-9' : 'h-[54px]')} fill="none">
        <path d="M3 47V20a17 17 0 0 1 34 0v27" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 47V21a12 12 0 0 1 24 0v26" stroke="currentColor" strokeOpacity="0.35" />
        <path d="M0 47h40" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="m20 20.5 6.5 11.25h-13zM20 35.25l-6.5-11.25h13z"
          stroke="#d9b46c"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col">
        <span className={cn('font-dn-serif leading-none', size === 'sm' ? 'text-[24px]' : 'text-[34px]')}>{first}</span>
        <span
          className={cn(
            'font-dn-mono leading-none tracking-[0.32em] uppercase opacity-65',
            size === 'sm' ? 'mt-1.5 text-[8.5px]' : 'mt-2 text-[10px]'
          )}
        >
          {rest.join(' ')}
        </span>
      </span>
    </span>
  );
}

/**
 * The client's mark: its logo, the arch emblem, or else its name as a wordmark. `tone="light"` draws
 * the light logo for dark backgrounds; `tone="color"` the client's colour logo for light ones, or
 * the light logo drawn black where there is no colour file. An emblem or wordmark takes the
 * surrounding text colour. `decorative` hides it from assistive technology, for a duplicate mark.
 */
export function CaseBrand({
  name,
  logo,
  emblem,
  size = 'md',
  tone = 'light',
  decorative = false,
  className,
}: {
  name: string;
  logo?: CaseLogo;
  emblem?: 'arch';
  size?: Size;
  tone?: 'light' | 'color';
  decorative?: boolean;
  className?: string;
}) {
  if (logo) {
    const file = tone === 'color' && logo.color ? logo.color : logo;
    const height = logoHeight(file, size);
    // Drawn at a fixed height and capped width at every screen size, so this is its exact width.
    const shownWidth = Math.ceil(Math.min((height * file.width) / file.height, MAX_WIDTH[size]));
    return (
      <Image
        src={file.src}
        alt={decorative ? '' : name}
        width={file.width}
        height={file.height}
        sizes={`${shownWidth}px`}
        className={cn('w-auto object-contain', tone === 'color' && !logo.color && 'brightness-0', className)}
        style={{ height, maxWidth: MAX_WIDTH[size] }}
      />
    );
  }
  if (emblem === 'arch') {
    return (
      <span className={cn('inline-flex', className)}>
        <span className="sr-only">{name}</span>
        <ArchEmblem name={name} size={size} />
      </span>
    );
  }
  return (
    <span className={cn('font-dn-display leading-tight font-semibold tracking-[-0.02em]', WORDMARK[size], className)}>
      {name}
    </span>
  );
}
