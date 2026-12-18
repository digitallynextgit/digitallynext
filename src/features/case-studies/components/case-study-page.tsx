import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FinalCta } from '@/components/site/final-cta';
import { Container, PAGE_TOP, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { CASE_STUDIES_HREF } from '@/config/site';
import { cn } from '@/lib/utils';
import { getCaseServices, getCaseSummary } from '../brief';
import { SERVICE_NAMES } from '../constants';
import { getNextCaseStudy, getRelatedCaseStudies } from '../lib';
import type { CaseStudy } from '../types';
import { CaseBrand } from './case-brand';
import { CaseRow } from './case-row';

const INK_LABEL = 'font-dn-mono text-[11px] tracking-[0.1em] text-dn-ink/50 uppercase';
/** The story's row titles: the section heading, a step smaller. */
const ROW_TITLE = 'text-[clamp(36px,4.4vw,60px)]';
const ROW_BODY =
  'font-dn-display text-[clamp(23px,2.3vw,33px)] leading-[1.3] font-medium tracking-[-0.015em] text-dn-ink/85';

/**
 * 2026 case-study page, with the homepage's run of section colours.
 *
 * 1. Hero (black, about two thirds of the screen): the case photo under a dark wash; the client's
 *    mark, the industry, headline and summary.
 * 2. The story (light paper): the project at a glance (client first), then three rows: the brief,
 *    the challenge and what was delivered.
 * 3. The outcome (brand red): the result and the verified figures.
 * 4. More work (chalk): three other cases as index rows, then the next case.
 */
export function CaseStudyPage({ caseStudy: c }: { caseStudy: CaseStudy }) {
  const summary = getCaseSummary(c.slug);
  const stats = summary?.stats ?? [];
  const next = getNextCaseStudy(c);
  // The next case has its own link at the foot, so it is left out of "More of our work".
  const related = getRelatedCaseStudies(c, 4)
    .filter((r) => r.slug !== next.slug)
    .slice(0, 3)
    .flatMap((r) => getCaseSummary(r.slug) ?? []);
  // The brief's services, as on the listing; the prototype's service names where the brief has none.
  const delivered = getCaseServices(c.slug);
  const services = delivered.length ? delivered : c.services.map((key) => SERVICE_NAMES[key]);

  const glance = [
    { label: 'Client', value: c.name },
    { label: 'Industry', value: c.industry },
    { label: 'Market', value: c.region },
    { label: 'Project scope', value: c.scope },
    { label: 'Category', value: c.category },
  ];

  return (
    <>
      <article>
        {/* ---------- Hero ---------- */}
        <header className="relative isolate flex min-h-[65svh] flex-col overflow-hidden bg-black text-dn-cream">
          <Image
            src={c.image}
            alt={c.alt}
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
            style={c.imagePosition ? { objectPosition: c.imagePosition } : undefined}
          />
          {/* Dark behind the text (an even veil on a phone), opening up over the photo on the right;
              a shade under the header and at the foot. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-black/60 lg:bg-[linear-gradient(90deg,#000_0%,rgba(0,0,0,0.86)_32%,rgba(0,0,0,0.4)_62%,rgba(0,0,0,0.12)_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0)_26%,rgba(0,0,0,0)_62%,rgba(0,0,0,0.6)_100%)]"
          />

          <Container className={cn('flex flex-1 flex-col pb-14 sm:pb-16 lg:pb-20', PAGE_TOP)}>
            <Link
              href={CASE_STUDIES_HREF}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-dn-cream/70 transition-colors hover:text-dn-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
            >
              <ArrowLeft className="size-4" aria-hidden />
              All case studies
            </Link>

            <Reveal className="mt-auto max-w-[880px] pt-16">
              <div className="mb-8 flex min-h-14 items-center text-dn-cream sm:mb-10">
                <CaseBrand name={c.name} logo={summary?.logo} emblem={summary?.emblem} />
              </div>
              <p className="flex items-center gap-2 font-dn-mono text-[11px] font-medium tracking-[0.12em] text-dn-cream/75 uppercase sm:text-xs">
                <span aria-hidden className="size-1.5 rounded-full bg-dn-red shadow-[0_0_12px_rgba(237,34,38,0.9)]" />
                {c.industry}
              </p>
              <h1 className="mt-5 font-dn-display text-[clamp(42px,5.4vw,84px)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
                {c.headline}
                <span className="text-dn-red">.</span>
              </h1>
              <p className="mt-6 max-w-[600px] text-base leading-relaxed text-dn-cream/75 sm:text-lg">{c.summary}</p>
            </Reveal>
          </Container>

          <span className="absolute right-5 bottom-3 font-dn-mono text-[10px] tracking-[0.08em] text-white/55 uppercase sm:right-8">
            {c.imageCaption ?? 'Concept imagery'}
          </span>
        </header>

        {/* ---------- The story ---------- */}
        <section
          id="story"
          aria-labelledby="brief-title"
          className="bg-dn-paper py-20 text-dn-ink sm:py-24 lg:py-[120px]"
        >
          <Container>
            <Reveal>
              <dl
                aria-label="Project at a glance"
                className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-dn-ink/10 py-8 lg:grid-cols-5 lg:py-10"
              >
                {glance.map((item, i) => (
                  <div key={item.label} className={cn(i === 0 && 'col-span-2 lg:col-span-1')}>
                    <dt className={INK_LABEL}>{item.label}</dt>
                    <dd className="mt-2.5 font-dn-display text-lg leading-snug font-semibold text-dn-ink sm:text-xl">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <StoryRow first>
              <SectionHeading id="brief-title" lead="The" accent="brief." className={ROW_TITLE} />
              <p className={ROW_BODY}>{c.overview}</p>
            </StoryRow>

            <StoryRow>
              <SectionHeading as="h3" lead="The" accent="challenge." className={ROW_TITLE} />
              <p className={ROW_BODY}>{c.challenge}</p>
            </StoryRow>

            <StoryRow>
              <SectionHeading as="h3" lead="What we" accent="delivered." className={ROW_TITLE} />
              <ul className="grid border-t border-dn-ink/10 sm:grid-cols-2 sm:gap-x-12">
                {services.map((name) => (
                  <li
                    key={name}
                    className="flex items-center gap-4 border-b border-dn-ink/10 py-5 font-dn-display text-[clamp(19px,1.6vw,23px)] font-semibold tracking-[-0.01em] text-dn-ink"
                  >
                    <span aria-hidden className="size-2 shrink-0 rounded-full bg-dn-red" />
                    {name}
                  </li>
                ))}
              </ul>
            </StoryRow>
          </Container>
        </section>

        {/* ---------- Outcome ---------- */}
        <section
          aria-labelledby="outcome-title"
          className="relative isolate overflow-hidden bg-dn-red py-20 text-dn-cream sm:py-24 lg:py-[120px]"
        >
          {/* On the brand red, as the homepage's NEXT Model: a soft light top right, depth bottom left. */}
          <div
            aria-hidden
            className="absolute -top-56 -right-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]"
          />
          <div
            aria-hidden
            className="absolute -bottom-72 -left-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(120,8,12,0.45),transparent)]"
          />
          <Container className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Reveal className="lg:col-span-6">
              <h2
                id="outcome-title"
                className="font-dn-display text-[clamp(44px,5.2vw,74px)] leading-[0.95] font-bold tracking-[-0.035em] text-dn-cream"
              >
                The{' '}
                <span className="font-dn-serif text-[1.08em] font-normal tracking-[-0.01em] text-dn-ink italic">
                  outcome.
                </span>
              </h2>
              <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-dn-cream/90 sm:text-xl">{c.result}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:border-l lg:border-dn-cream/30 lg:pl-12">
              {stats.length > 0 ? (
                <dl className="flex flex-wrap gap-x-14 gap-y-8">
                  {stats.map((s) => (
                    <div key={s.label} className="flex max-w-[320px] flex-col-reverse">
                      <dt className="mt-3 font-dn-serif text-[20px] leading-snug text-dn-ink italic">{s.label}</dt>
                      <dd className="font-dn-display text-[clamp(48px,5.2vw,84px)] leading-none font-semibold tracking-[-0.045em] text-dn-cream tabular-nums">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <>
                  <p className="font-dn-mono text-[11px] tracking-[0.08em] text-dn-cream/80 uppercase">
                    {c.highlightLabel}
                  </p>
                  <p className="mt-4 font-dn-display text-[clamp(44px,5.2vw,80px)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance text-dn-cream">
                    {c.highlight}
                  </p>
                </>
              )}
              <p className="mt-6 max-w-[460px] text-sm leading-relaxed text-dn-cream/75">{c.qualifier}</p>
            </Reveal>
          </Container>
        </section>

        {/* ---------- More work ---------- */}
        <section aria-labelledby="related-title" className="bg-dn-chalk py-20 text-dn-ink sm:py-24 lg:py-[120px]">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading id="related-title" lead="More of" accent="our work." />
              <Link
                href={CASE_STUDIES_HREF}
                className="group inline-flex items-center gap-3 text-[15px] font-medium text-dn-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
              >
                View all case studies
                <span className="grid size-9 place-items-center rounded-full bg-dn-ink/[0.06] transition-colors duration-300 group-hover:bg-dn-red group-hover:text-white">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            </Reveal>

            <ul className="mt-10 border-t border-dn-ink/10 lg:mt-14">
              {related.map((item) => (
                <li key={item.slug} className="border-b border-dn-ink/10">
                  <Reveal y={20}>
                    <CaseRow item={item} />
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mt-16 lg:mt-20">
              <Link
                href={`${CASE_STUDIES_HREF}/${next.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-8"
              >
                <span className="relative hidden aspect-[4/3] w-40 overflow-hidden rounded-[16px] bg-dn-ink sm:block lg:w-52">
                  <Image
                    src={next.image}
                    alt=""
                    fill
                    sizes="208px"
                    style={next.imagePosition ? { objectPosition: next.imagePosition } : undefined}
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </span>
                <span className="min-w-0">
                  <span className={`block ${INK_LABEL}`}>Next case · {next.name}</span>
                  <span className="mt-3 block font-dn-display text-[clamp(28px,3.8vw,56px)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-dn-ink">
                    {next.headline}
                    <span className="text-dn-red">.</span>
                  </span>
                </span>
                <span className="grid size-14 place-items-center rounded-full border border-dn-ink/15 text-dn-ink transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white sm:size-16">
                  <ArrowRight className="size-5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          </Container>
        </section>
      </article>

      <FinalCta />
    </>
  );
}

/** One row of the story: its title on the left, the content on the right. */
function StoryRow({ children: [title, body], first }: { children: [ReactNode, ReactNode]; first?: boolean }) {
  return (
    <div
      className={cn(
        'grid gap-6 lg:grid-cols-12 lg:gap-12',
        first ? 'mt-20 lg:mt-28' : 'mt-16 border-t border-dn-ink/10 pt-12 lg:mt-24 lg:pt-16'
      )}
    >
      <Reveal className="lg:col-span-4">{title}</Reveal>
      <Reveal delay={0.08} className="lg:col-span-8">
        {body}
      </Reveal>
    </div>
  );
}
