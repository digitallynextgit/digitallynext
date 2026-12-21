import type { ReactNode } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { PageHero } from '@/components/site/page-hero';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { CONTACT } from '@/config/site';
import { ASIDE, CAREERS_EMAIL, CONTACT_HERO, HERO_WALL, LINKEDIN_HREF } from '../constants';
import { ContactForm } from './contact-form';
import styles from './contact-page.module.css';

/**
 * The 2026 contact page: the hero, then on white the enquiry written as a sentence to complete,
 * across the full width. At the section's foot, DN's direct lines as one bar: four cells in a row on desktop, two on a tablet, stacked on a phone.
 * The page is itself the call to action, so it has no closing CTA section.
 */
export function ContactPage() {
  return (
    <>
      <PageHero id="contact-title" lead={CONTACT_HERO.lead} accent={CONTACT_HERO.accent} photos={HERO_WALL} />

      <section
        aria-labelledby="enquiry-title"
        className="relative isolate overflow-hidden bg-white py-20 text-dn-ink sm:py-24 lg:py-[120px]"
      >
        {/* A faint red light at the top right. */}
        <div
          aria-hidden
          className="absolute -top-56 -right-40 -z-10 h-[680px] w-[900px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.06),transparent)]"
        />

        <Container>
          {/* The sentence opens the section, so its heading is for screen readers only. */}
          <h2 id="enquiry-title" className="sr-only">
            Send us an enquiry
          </h2>
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.08} className="mt-20 lg:mt-28">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
              <p id="direct-lines" className="text-[15px] text-dn-ink/55">
                {ASIDE.linesTitle}
              </p>
              <p className="flex items-center gap-3 text-[15px] text-dn-ink/60">
                <Clock className="size-4 shrink-0 text-dn-red" aria-hidden />
                {ASIDE.reply}
              </p>
            </div>

            {/* The cells sit 1px apart on a grey ground, which draws the lines between them. */}
            <ul
              aria-labelledby="direct-lines"
              className="mt-4 grid gap-px overflow-hidden rounded-[20px] border border-dn-ink/10 bg-dn-ink/10 sm:grid-cols-2 lg:grid-cols-4"
            >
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
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/** One cell of the bar: what it is and the arrow on top, the address or number under it. */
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
    <li className="bg-white">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex h-full flex-col justify-between gap-5 p-6 transition-colors duration-300 hover:bg-dn-paper focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dn-red sm:gap-8 sm:p-7"
      >
        <span className="flex items-center justify-between gap-4">
          <span className="text-[13px] text-dn-ink/50">{label}</span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-dn-ink/15 text-dn-ink/60 transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </span>
        <span
          className={cn(
            'block truncate font-medium text-dn-ink/90 transition-colors duration-300 group-hover:text-dn-ink',
            styles.lineValue
          )}
        >
          {children}
        </span>
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  );
}
