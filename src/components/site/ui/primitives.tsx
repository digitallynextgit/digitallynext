import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Top padding of an inner page's opening section (blog, case studies…): clears the fixed header
 * with the same gap on every redesigned page. The homepage hero sizes itself.
 */
export const PAGE_TOP = 'pt-32 sm:pt-36 lg:pt-40';

/** Page gutter + max width shared by every section. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-20', className)}>{children}</div>
  );
}

type Tone = 'light' | 'dark';

/** Mono section label: red rule + label. */
export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const text = tone === 'dark' ? 'text-dn-cream/70' : 'text-dn-muted-light';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 font-dn-mono text-[10px] font-medium tracking-[0.08em] uppercase sm:text-[11px]',
        text,
        className
      )}
    >
      <span className="h-px w-8 bg-dn-red" aria-hidden />
      {children}
    </span>
  );
}

/** Display heading with an optional red serif-italic accent phrase. */
export function SectionHeading({
  lead,
  accent,
  tone = 'light',
  as: Tag = 'h2',
  id,
  className,
}: {
  lead: ReactNode;
  accent?: ReactNode;
  tone?: Tone;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        'font-dn-display text-[clamp(40px,6.2vw,72px)] leading-[1] font-semibold tracking-[-0.025em] text-balance',
        tone === 'dark' ? 'text-dn-cream' : 'text-dn-ink',
        className
      )}
    >
      {lead}
      {accent && (
        <>
          {' '}
          <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-red italic">
            {accent}
          </span>
        </>
      )}
    </Tag>
  );
}

type PillVariant = 'primary' | 'dark' | 'outline-light' | 'outline-dark';

const pillStyles: Record<PillVariant, string> = {
  primary: 'bg-dn-red text-white hover:bg-dn-red-deep shadow-[0_10px_30px_-12px_rgba(237,34,38,0.7)]',
  dark: 'bg-dn-ink text-dn-cream hover:bg-dn-ink-2',
  'outline-light': 'border border-dn-cream/25 text-dn-cream hover:border-dn-cream/60 hover:bg-dn-cream/5',
  'outline-dark': 'border border-dn-ink/20 text-dn-ink hover:border-dn-ink/60 hover:bg-dn-ink/5',
};

/** Rounded pill CTA rendered as a Next.js link. */
export function PillLink({
  variant = 'primary',
  size = 'md',
  icon = 'arrow',
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: PillVariant; size?: 'sm' | 'md'; icon?: 'arrow' | 'none' }) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,transform] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dn-red active:scale-[0.98]',
        size === 'md' ? 'h-12 px-6 text-[15px] sm:h-[52px] sm:px-7 sm:text-base' : 'h-10 px-5 text-sm',
        pillStyles[variant],
        className
      )}
      {...props}
    >
      {children}
      {icon === 'arrow' && (
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
      )}
    </Link>
  );
}

/** Small text link with an arrow, used for "Read More" / "Explore brand". */
export function ArrowLink({
  href,
  children,
  tone = 'red',
  diagonal = false,
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: 'red' | 'ink' | 'cream';
  diagonal?: boolean;
  className?: string;
}) {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  const color = { red: 'text-dn-red', ink: 'text-dn-ink', cream: 'text-dn-cream' }[tone];
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline',
        color,
        className
      )}
    >
      {children}
      <Icon
        className={cn(
          'size-3.5 transition-transform duration-300',
          diagonal ? 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5' : 'group-hover:translate-x-0.5',
          diagonal && tone === 'cream' && 'text-dn-red'
        )}
        aria-hidden
      />
    </Link>
  );
}

/** Small label chip sitting on top of photography. */
export function ImageTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full bg-dn-paper/90 px-3 py-1.5 font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-ink uppercase backdrop-blur',
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-dn-red" aria-hidden />
      {children}
    </span>
  );
}
