'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { HeroVisual as HeroVisualKind } from '../types';
import { BrowserFrame, GlassChip, PhoneFrame, PictureTag } from './frames';
import { WorkflowCard } from './workflow-card';
import styles from './services.module.css';

const EASE = [0.16, 1, 0.3, 1] as const;

type Icon = { src: string; width: number; height: number };
type Intro = { ready: boolean; delay: number };

/** The main picture opens upwards out of a clip, like a shutter. */
function Shutter({ intro, className, children }: { intro: Intro; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      // It ends past the box's edges, so the picture's shadow and tags are not cut off.
      // With reduced motion it opens at once (the server can't know the setting, so the start
      // state is always rendered and only the timing changes).
      initial={{ clipPath: 'inset(100% -30% -30% -30%)' }}
      animate={intro.ready ? { clipPath: 'inset(-30% -30% -30% -30%)' } : undefined}
      transition={reduce ? { duration: 0 } : { duration: 1.25, ease: EASE, delay: intro.delay + 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** A secondary piece (a card, a phone, the glass object) that settles in after the main picture. */
function Arrive({
  intro,
  order,
  className,
  children,
}: {
  intro: Intro;
  order: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      animate={intro.ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 1, ease: EASE, delay: intro.delay + 0.75 + order * 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Photo({
  src,
  alt,
  sizes,
  position,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  position?: string;
  className?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden rounded-[20px] bg-dn-sand sm:rounded-[24px]', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

const SIZES_MAIN = '(min-width: 1024px) 50vw, 92vw';

/**
 * Brand & Organic Growth: Skelmet's stall at India Bike Week (a real photo) and Hard2Soft's
 * real product creative, DN's own brand.
 */
function BrandVisual({ icon, intro }: { icon: Icon; intro: Intro }) {
  return (
    <div className="relative aspect-[5/4] sm:aspect-[16/11]">
      <Shutter intro={intro} className="absolute inset-y-0 left-0 w-[80%]">
        <Photo
          src="/case-studies/skelmet.webp"
          alt="The Skelmet stall at India Bike Week"
          sizes={SIZES_MAIN}
          className="size-full"
        />
        <PictureTag className="absolute top-3 left-3 sm:top-4 sm:left-4">Skelmet · At India Bike Week</PictureTag>
      </Shutter>
      <Arrive intro={intro} order={0} className="absolute right-0 bottom-[-6%] w-[46%]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] shadow-[0_30px_60px_-24px_rgba(11,11,11,0.55)] ring-[5px] ring-dn-paper sm:rounded-[20px] sm:ring-[6px]">
          <Image
            src="/homepage/brands/hard2soft.webp"
            alt="A Hard2Soft product creative for its descaler and water conditioner"
            fill
            sizes="(min-width: 1024px) 26vw, 44vw"
            className="object-cover"
          />
        </div>
        <PictureTag className="mt-2.5">Hard2Soft · Our own brand</PictureTag>
      </Arrive>
      <Arrive intro={intro} order={1} className="absolute top-[-7%] right-[5%] w-[22%]">
        <GlassChip icon={icon} />
      </Arrive>
    </div>
  );
}

/**
 * Paid Marketing: an ad leading to its landing page. Hard2Soft's real creative inside a generic
 * ad frame (no platform's branding), over its real online store.
 */
function PaidVisual({ icon, intro }: { icon: Icon; intro: Intro }) {
  return (
    <div className="relative aspect-square sm:aspect-[16/11]">
      <Shutter intro={intro} className="absolute top-0 left-0 w-[84%]">
        <BrowserFrame
          src="/services/hard2soft-store.webp"
          alt="The Hard2Soft online store home page"
          url="h2s.co.in"
          sizes={SIZES_MAIN}
          priority
        />
      </Shutter>
      <Arrive intro={intro} order={0} className="absolute right-0 bottom-0 w-[42%]">
        <article className="overflow-hidden rounded-[16px] bg-white shadow-[0_40px_70px_-28px_rgba(11,11,11,0.6)] ring-1 ring-dn-ink/10 sm:rounded-[20px]">
          <header className="flex items-center gap-2 px-3 py-2 sm:gap-2.5 sm:px-3.5 sm:py-2.5">
            <span
              aria-hidden
              className="grid size-6 place-items-center rounded-full bg-[#1d5fd0] font-dn-mono text-[8px] font-bold text-white sm:size-7 sm:text-[9px]"
            >
              HS
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[11px] font-semibold text-dn-ink sm:text-[12px]">Hard2Soft</span>
              <span className="block font-dn-mono text-[8px] tracking-[0.08em] text-dn-ink/45 uppercase sm:text-[9px]">
                Sponsored
              </span>
            </span>
          </header>
          <div className="relative aspect-[4/3]">
            <Image
              src="/homepage/brands/hard2soft.webp"
              alt="A Hard2Soft ad creative for its descaler and water conditioner"
              fill
              sizes="(min-width: 1024px) 22vw, 40vw"
              className="object-cover"
            />
          </div>
          <footer className="flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5">
            <span className="truncate font-dn-mono text-[8px] tracking-[0.06em] text-dn-ink/50 uppercase sm:text-[9px]">
              h2s.co.in
            </span>
            <span className="rounded-full bg-dn-ink px-2.5 py-1 text-[9px] font-medium text-white sm:px-3 sm:text-[10px]">
              Shop Now
            </span>
          </footer>
        </article>
      </Arrive>
      <Arrive intro={intro} order={1} className="absolute bottom-[8%] left-[4%]">
        <PictureTag tone="dark">Ad → Landing page · Illustrative</PictureTag>
      </Arrive>
      <Arrive intro={intro} order={2} className="absolute top-[-8%] right-[3%] w-[20%]">
        <GlassChip icon={icon} />
      </Arrive>
    </div>
  );
}

/** Media & PR: the Skelmet stall at India Bike Week, framed like a clip on an edit timeline. */
function MediaVisual({ icon, intro }: { icon: Icon; intro: Intro }) {
  return (
    <div className="relative aspect-[5/4] sm:aspect-[16/11]">
      <Shutter intro={intro} className="absolute inset-0">
        <div className="relative size-full overflow-hidden rounded-[20px] bg-dn-ink sm:rounded-[24px]">
          <Image
            src="/case-studies/skelmet.webp"
            alt="The Skelmet stall at India Bike Week"
            fill
            priority
            sizes={SIZES_MAIN}
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,11,0.25),transparent_30%,transparent_55%,rgba(11,11,11,0.85))]"
          />
          {/* Viewfinder: a recording light and corner marks. */}
          <div
            aria-hidden
            className="absolute top-3 left-3 flex items-center gap-2 font-dn-mono text-[10px] tracking-[0.12em] text-white uppercase sm:top-4 sm:left-4 sm:text-[11px]"
          >
            <span className={cn('size-2 rounded-full bg-dn-red', styles.rec)} />
            Rec
          </div>
          <PictureTag className="absolute top-3 right-3 sm:top-4 sm:right-4">Skelmet · At India Bike Week</PictureTag>
          {/* The edit timeline: clips on a track and a playhead crossing it. */}
          <div aria-hidden className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5">
            <div className="relative flex h-5 gap-1 sm:h-10">
              {[18, 26, 12, 22, 22].map((width, i) => (
                <span
                  key={i}
                  className={cn('h-full rounded-[4px] ring-1 ring-white/15', i === 1 ? 'bg-dn-red/80' : 'bg-white/15')}
                  style={{ width: `${width}%` }}
                />
              ))}
              <span className={cn('absolute -top-1.5 -bottom-1.5 w-0.5 rounded-full bg-white', styles.playhead)}>
                <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-white" />
              </span>
            </div>
          </div>
        </div>
      </Shutter>
      <Arrive intro={intro} order={0} className="absolute bottom-[-9%] left-[-3%] w-[22%] sm:left-[-5%]">
        <GlassChip icon={icon} />
      </Arrive>
    </div>
  );
}

/** Web Development: Khaleej, a site DN built, on desktop and on a phone. */
function WebVisual({ icon, intro }: { icon: Icon; intro: Intro }) {
  return (
    <div className="relative aspect-[5/4] sm:aspect-[16/11]">
      <Shutter intro={intro} className="absolute top-0 right-0 w-[88%]">
        <BrowserFrame
          src="/portfolio/khaleej-preview.webp"
          alt="The Khaleej website on desktop"
          url="khaleej.in"
          sizes={SIZES_MAIN}
          priority
        />
      </Shutter>
      <Arrive intro={intro} order={0} className="absolute bottom-0 left-0 w-[25%]">
        <PhoneFrame
          src="/services/khaleej-mobile.webp"
          alt="The Khaleej website on a phone"
          sizes="(min-width: 1024px) 14vw, 24vw"
        />
      </Arrive>
      <Arrive intro={intro} order={1} className="absolute right-[2%] bottom-[2%]">
        <PictureTag>Khaleej · Built by DN</PictureTag>
      </Arrive>
      <Arrive intro={intro} order={2} className="absolute top-[-8%] left-[4%] w-[19%]">
        <GlassChip icon={icon} />
      </Arrive>
    </div>
  );
}

/** AI & Digital Solutions: the DN team at work, beside an illustrative human-in-the-loop workflow. */
function AiVisual({ icon, intro }: { icon: Icon; intro: Intro }) {
  return (
    <div className="relative aspect-[5/4] sm:aspect-[16/11]">
      <Shutter intro={intro} className="absolute inset-y-0 left-0 w-[74%]">
        <Photo
          src="/careers/c1.webp"
          alt="The Digitally Next team at work in the office"
          sizes={SIZES_MAIN}
          className="size-full"
        />
        <PictureTag className="absolute top-3 left-3 sm:top-4 sm:left-4">The DN team</PictureTag>
      </Shutter>
      <Arrive intro={intro} order={0} className="absolute right-0 bottom-[-6%] w-[60%] sm:bottom-[-4%] sm:w-[48%]">
        <WorkflowCard steps={['Input', 'AI assistance', 'Human review', 'Output']} />
      </Arrive>
      <Arrive intro={intro} order={1} className="absolute top-[-7%] right-[6%] w-[21%]">
        <GlassChip icon={icon} />
      </Arrive>
    </div>
  );
}

const VISUALS: Record<HeroVisualKind, (props: { icon: Icon; intro: Intro }) => ReactNode> = {
  brand: BrandVisual,
  paid: PaidVisual,
  media: MediaVisual,
  web: WebVisual,
  ai: AiVisual,
};

export function HeroVisual({ kind, icon, intro }: { kind: HeroVisualKind; icon: Icon; intro: Intro }) {
  const Visual = VISUALS[kind];
  return <Visual icon={icon} intro={intro} />;
}
