import type { ReactNode } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Linkedin, Mail, Phone } from 'lucide-react';
import { PageHero } from '@/components/site/page-hero';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { cn } from '@/lib/utils';
import { CONTACT } from '@/config/site';
import { CAREERS_EMAIL, CONTACT_HERO, HERO_WALL, INTRO, LINKEDIN_HREF } from '../constants';
import { ContactForm } from './contact-form';
import styles from './contact-page.module.css';

/**
 * The 2026 contact page: the hero, then on dark the invitation, the enquiry written as a sentence
 * to complete, and DN's direct lines along the foot. The page is itself the call to action, so it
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

          <Reveal delay={0.08} className="mt-14 max-w-[1180px] lg:mt-20">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <ul className={cn('mt-20 grid border-t border-dn-cream/15 lg:mt-28', styles.lines)}>
              <DirectLine href={`mailto:${CONTACT.email}`} icon={<Mail className="size-[18px]" aria-hidden />}>
                {CONTACT.email}
              </DirectLine>
              <DirectLine href={CONTACT.phoneHref} icon={<Phone className="size-[18px]" aria-hidden />}>
                {CONTACT.phone}
              </DirectLine>
              <DirectLine
                href={`mailto:${CAREERS_EMAIL}`}
                icon={<BriefcaseBusiness className="size-[18px]" aria-hidden />}
              >
                {CAREERS_EMAIL}
              </DirectLine>
              {LINKEDIN_HREF && (
                <DirectLine href={LINKEDIN_HREF} external icon={<Linkedin className="size-[18px]" aria-hidden />}>
                  LinkedIn
                </DirectLine>
              )}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

function DirectLine({
  href,
  icon,
  external,
  children,
}: {
  href: string;
  icon: ReactNode;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="border-b border-dn-cream/15">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex items-center gap-4 py-6 pr-4 text-[16px] font-medium text-dn-cream/80 transition-colors duration-300 hover:text-dn-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-dn-cream/15 text-dn-cream/70 transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white">
          {icon}
        </span>
        <span className="min-w-0 flex-1 truncate">{children}</span>
        <ArrowUpRight
          className="size-4 shrink-0 text-dn-cream/0 transition-colors duration-300 group-hover:text-dn-red"
          aria-hidden
        />
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  );
}
