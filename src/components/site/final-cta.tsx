import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { CONTACT, CONTACT_HREF } from '@/config/site';
import { Container } from './ui/primitives';
import { Reveal } from './ui/reveal';

/**
 * The closing call. The headline is the call to action itself, so "Let's Talk Growth" is said
 * once; the direct contacts sit beneath it. The floating "Book a Call" button covers booking.
 */
export function FinalCta() {
  return (
    <section
      id="talk"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-dn-ink-2 py-16 text-center text-dn-cream sm:py-20 lg:py-24"
    >
      {/* A red light behind the headline. The section is a lifted dark, so it stands apart from the black footer. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[620px] w-[1400px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(237,34,38,0.2),transparent)]"
      />

      <Container>
        <Reveal>
          <h2
            id="cta-title"
            className="font-dn-display text-[clamp(28px,8.2vw,118px)] leading-none font-bold tracking-[-0.045em]"
          >
            <Link
              href={CONTACT_HREF}
              className="group inline-flex items-center gap-[0.2em] rounded-[0.12em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-dn-red"
            >
              <span className="relative pb-[0.08em]">
                Let’s Talk{' '}
                <span className="font-dn-serif text-[1.1em] font-normal tracking-[-0.01em] text-dn-red italic">
                  Growth
                </span>
                {/* A red rule draws under the words on hover; the words themselves stay still. */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[0.03em] origin-left scale-x-0 rounded-full bg-dn-red transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </span>
              <span
                aria-hidden
                className="grid size-[0.72em] shrink-0 place-items-center rounded-full bg-dn-red text-white transition-colors duration-300 group-hover:bg-dn-cream group-hover:text-dn-red"
              >
                <ArrowUpRight
                  className="size-[0.4em] transition-transform duration-500 ease-out group-hover:rotate-45"
                  strokeWidth={2}
                />
              </span>
            </Link>
          </h2>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row sm:gap-12">
            <ContactLink href={`mailto:${CONTACT.email}`} icon={<Mail className="size-[18px]" aria-hidden />}>
              {CONTACT.email}
            </ContactLink>
            <ContactLink href={CONTACT.phoneHref} icon={<Phone className="size-[18px]" aria-hidden />}>
              {CONTACT.phone}
            </ContactLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ContactLink({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 rounded-full text-[16px] font-medium min-[380px]:gap-4 min-[380px]:text-[18px] text-dn-cream/85 transition-colors duration-300 hover:text-dn-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red sm:text-[20px]"
    >
      <span className="grid size-11 place-items-center rounded-full border min-[380px]:size-12 border-dn-cream/15 text-dn-cream/75 transition-colors duration-300 group-hover:border-dn-red group-hover:bg-dn-red group-hover:text-white">
        {icon}
      </span>
      {children}
    </a>
  );
}
