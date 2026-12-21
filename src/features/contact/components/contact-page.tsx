import type { ReactNode } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { PageHero } from '@/components/site/page-hero';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { CONTACT } from '@/config/site';
import { ASIDE, CAREERS_EMAIL, CONTACT_HERO, HERO_WALL, INTRO, LINKEDIN_HREF } from '../constants';
import { ContactForm } from './contact-form';
import styles from './contact-page.module.css';

/**
 * The 2026 contact page: the hero, then on dark the invitation, the enquiry written as a sentence
 * to complete, and beside it (below it on a phone) the closing line and DN's direct lines. The page is itself the call to action, so it
 * has no closing CTA section.
 */
export function ContactPage() {
  return (
    <>
      <PageHero id="contact-title" lead={CONTACT_HERO.lead} accent={CONTACT_HERO.accent} photos={HERO_WALL} />

      <section
        aria-labelledby="enquiry-title"
        className="relative isolate overflow-hidden bg-dn-ink-2 py-20 text-dn-cream sm:py-24 lg:py-[120px]"
      >
        {/* A red light at the top right and a deep one at the foot, as on the closing sections. */}
        <div
          aria-hidden
          className="absolute -top-56 -right-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.2),transparent)]"
        />
        <div
          aria-hidden
          className="absolute -bottom-72 -left-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(120,8,12,0.45),transparent)]"
        />

        <Container>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
            <SectionHeading
              id="enquiry-title"
              lead={INTRO.lead}
              accent={INTRO.accent}
              tone="dark"
              className="lg:col-span-7"
            />
            <p className="max-w-[440px] text-[17px] leading-relaxed text-dn-cream/60 lg:col-span-5">{INTRO.body}</p>
          </Reveal>

          <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-12 xl:gap-20">
            <Reveal delay={0.08} className="lg:col-span-8">
              <ContactForm />
            </Reveal>

            <Reveal delay={0.14} className={cn('lg:col-span-4', styles.aside)}>
              <blockquote className={cn('font-dn-serif text-dn-cream/85 italic', styles.quote)}>
                {ASIDE.quote} <span className="text-dn-red">{ASIDE.quoteClose}</span>
              </blockquote>

              <p className="mt-12 text-[15px] text-dn-cream/50">{ASIDE.linesTitle}</p>
              <ul className="mt-4 border-t border-dn-cream/15">
                <DirectLine label="Email" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </DirectLine>
                <DirectLine label="Phone" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </DirectLine>
                <DirectLine label="Careers" href={`mailto:${CAREERS_EMAIL}`}>
                  {CAREERS_EMAIL}
                </DirectLine>
                {LINKEDIN_HREF && (
                  <DirectLine label="LinkedIn" href={LINKEDIN_HREF} external>
                    Digitally Next
                  </DirectLine>
                )}
              </ul>

              <p className="mt-8 flex items-center gap-3 text-[15px] text-dn-cream/55">
                <Clock className="size-4 shrink-0 text-dn-red" aria-hidden />
                {ASIDE.reply}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function DirectLine({
  label,
  href,
  external,
  children,
}: {
  label: string;
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="border-b border-dn-cream/15">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] text-dn-cream/45">{label}</span>
          <span
            className={cn(
              'mt-1 block truncate font-medium text-dn-cream/90 transition-colors duration-300 group-hover:text-dn-cream',
              styles.lineValue
            )}
          >
            {children}
          </span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-dn-cream/15 text-dn-cream/60 transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  );
}
