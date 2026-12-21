import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES_HREF } from '@/config/site';
import { ArrowLink, Container, Eyebrow, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { SERVICE_COMMON } from '../constants';
import type { Heading, ServiceWork as Work } from '../types';
import { BrowserFrame, PictureTag } from './frames';
import { WorkflowCard } from './workflow-card';

/** The picture side of a card. Every kind carries a label saying what it is. */
function WorkVisual({ work, wide }: { work: Work; wide: boolean }) {
  const { visual } = work;
  const sizes = wide ? '(min-width: 1024px) 56vw, 92vw' : '(min-width: 1024px) 40vw, 92vw';

  if (visual.kind === 'photo') {
    return (
      <>
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          style={{ objectPosition: visual.position }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-dn-ink/40 via-transparent to-transparent" />
        <PictureTag className="absolute top-4 left-4 sm:top-5 sm:left-5">{visual.tag}</PictureTag>
      </>
    );
  }

  if (visual.kind === 'site') {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_70%_20%,rgba(237,34,38,0.22),transparent_55%),linear-gradient(160deg,#211d1c,#141211)]">
        {/* The window runs off the card's right and bottom edges, like a product shot. */}
        <BrowserFrame
          src={visual.src}
          alt={visual.alt}
          url={visual.url}
          sizes={wide ? '(min-width: 1024px) 70vw, 120vw' : '(min-width: 1024px) 54vw, 120vw'}
          tone="dark"
          className="absolute top-[22%] left-[9%] w-[128%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[2%] group-hover:-translate-y-[2%]"
        />
        <PictureTag className="absolute top-4 left-4 sm:top-5 sm:left-5">{visual.tag}</PictureTag>
      </div>
    );
  }

  if (visual.kind === 'workflow') {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_80%,rgba(237,34,38,0.2),transparent_55%),linear-gradient(160deg,#211d1c,#141211)] p-6 sm:p-12">
        <WorkflowCard
          steps={['Research input', 'AI assistance', 'Human review', 'Approved output']}
          tag={visual.tag}
          className="w-full max-w-[360px] transition-transform duration-700 group-hover:-translate-y-1"
        />
      </div>
    );
  }

  // No picture of the work to show: the name, set large, on fine rings.
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-dn-cream p-8">
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 70% 60%, transparent 0 22px, rgba(11,11,11,0.06) 22px 23px)',
        }}
      />
      <p
        aria-hidden
        className="relative text-center font-dn-serif text-[clamp(56px,7vw,112px)] leading-[0.9] tracking-[-0.02em] text-dn-ink italic transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      >
        {work.name}
      </p>
      <PictureTag className="absolute top-4 left-4 sm:top-5 sm:left-5">{visual.tag}</PictureTag>
    </div>
  );
}

function WorkCard({ work, wide }: { work: Work; wide: boolean }) {
  const linked = Boolean(work.link);
  return (
    <article className="group relative">
      <div
        // 4:3 for both: the photos and creatives are 4:3, so nothing in them is cropped.
        className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-dn-ink-2 ring-1 ring-white/10 transition-shadow group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-dn-red sm:rounded-[28px]"
      >
        <WorkVisual work={work} wide={wide} />
      </div>
      <div className="mt-6 flex items-start justify-between gap-6 sm:mt-7">
        <div className="min-w-0">
          <p className="font-dn-mono text-[10px] font-medium tracking-[0.08em] text-dn-cream/60 uppercase sm:text-[11px]">
            {work.context}
          </p>
          <h3 className="mt-3 font-dn-display text-[clamp(26px,2.6vw,38px)] leading-[1.05] font-semibold tracking-[-0.025em] text-dn-cream">
            {work.link ? (
              <Link
                href={work.link.href}
                aria-label={`${work.name}: ${work.link.label}`}
                className="after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none"
              >
                {work.name}
              </Link>
            ) : (
              work.name
            )}
          </h3>
          <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-dn-cream/65 sm:text-[17px]">{work.body}</p>
          {work.link && (
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-dn-cream underline-offset-4 group-hover:underline">
              {work.link.label}
            </span>
          )}
        </div>
        {linked && (
          <span
            aria-hidden
            className="mt-1 grid size-12 shrink-0 place-items-center rounded-full border border-dn-cream/20 text-dn-cream transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-has-[:focus-visible]:border-dn-red group-has-[:focus-visible]:bg-dn-red"
          >
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        )}
      </div>
    </article>
  );
}

/**
 * 05 Selected work, on black. Two examples side by side, the first wider, the second dropped a
 * little lower for an editorial rhythm. Pictures say what they are: a real photo's caption,
 * "Our own brand", "Concept imagery" or "Illustrative workflow".
 */
export function ServiceWork({ title, items }: { title: Heading; items: Work[] }) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative isolate scroll-mt-16 overflow-clip bg-dn-ink py-20 text-dn-cream sm:py-24 lg:py-[120px]"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow tone="dark">{SERVICE_COMMON.labels.work}</Eyebrow>
            <SectionHeading
              id="work-title"
              lead={title.lead}
              accent={title.accent}
              tone="dark"
              className="mt-6 sm:mt-8"
            />
          </div>
          <ArrowLink href={CASE_STUDIES_HREF} tone="cream" diagonal className="shrink-0 text-[15px]">
            {SERVICE_COMMON.explore}
          </ArrowLink>
        </Reveal>

        <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {items.map((work, i) => (
            <Reveal
              key={work.name}
              delay={i * 0.12}
              className={cn(i === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-28')}
            >
              <WorkCard work={work} wide={i === 0} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
