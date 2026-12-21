import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import styles from './services.module.css';

/** A desktop browser window around a site screenshot (1280 × 800). */
export function BrowserFrame({
  src,
  alt,
  url,
  sizes,
  priority,
  tone = 'light',
  className,
}: {
  src: string;
  alt: string;
  url: string;
  sizes: string;
  priority?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'overflow-hidden rounded-[14px] shadow-[0_40px_80px_-40px_rgba(11,11,11,0.55)] ring-1 sm:rounded-[18px]',
        tone === 'dark' ? 'bg-[#1f1d1b] ring-white/10' : 'bg-white ring-dn-ink/10',
        className
      )}
    >
      <div
        className={cn(
          'flex h-7 items-center gap-3 px-3 sm:h-9 sm:px-4',
          tone === 'dark' ? 'border-b border-white/10' : 'border-b border-dn-ink/[0.07]'
        )}
      >
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-[#ff5f57] sm:size-2.5" />
          <span className="size-2 rounded-full bg-[#febc2e] sm:size-2.5" />
          <span className="size-2 rounded-full bg-[#28c840] sm:size-2.5" />
        </span>
        <span
          className={cn(
            'mx-auto truncate rounded-full px-3 py-0.5 font-dn-mono text-[9px] tracking-[0.04em] sm:px-4 sm:text-[11px]',
            tone === 'dark' ? 'bg-white/[0.07] text-dn-cream/60' : 'bg-dn-ink/[0.05] text-dn-ink/55'
          )}
        >
          {url}
        </span>
        <span aria-hidden className="w-[42px] sm:w-[52px]" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}

/** A phone around a mobile screenshot (585 × 1266). */
export function PhoneFrame({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'rounded-[22px] bg-dn-ink p-[5px] shadow-[0_30px_60px_-24px_rgba(11,11,11,0.6)] ring-1 ring-white/10 sm:rounded-[30px] sm:p-[7px]',
        className
      )}
    >
      <div className="relative aspect-[585/1266] overflow-hidden rounded-[17px] sm:rounded-[23px]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span aria-hidden className="absolute top-1.5 left-1/2 h-1.5 w-[34%] -translate-x-1/2 rounded-full bg-dn-ink" />
      </div>
    </figure>
  );
}

/** The service's glass object on its own, with a soft shadow under it, bobbing gently. */
export function GlassChip({
  icon,
  className,
}: {
  icon: { src: string; width: number; height: number };
  className?: string;
}) {
  return (
    <div aria-hidden className={cn('relative', className)}>
      <Image
        src={icon.src}
        alt=""
        width={icon.width}
        height={icon.height}
        sizes="200px"
        className={cn('h-auto w-full object-contain drop-shadow-[0_22px_28px_rgba(11,11,11,0.32)]', styles.float)}
      />
    </div>
  );
}

/** A small label on top of a picture: what it is, and whether it is the real thing. */
export function PictureTag({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-dn-mono text-[9px] font-medium tracking-[0.08em] uppercase backdrop-blur sm:text-[10px]',
        tone === 'light' ? 'bg-dn-paper/90 text-dn-ink' : 'bg-dn-ink/70 text-dn-cream ring-1 ring-white/10',
        className
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-dn-red" aria-hidden />
      {children}
    </span>
  );
}
