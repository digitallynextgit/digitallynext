import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '@/config/site';
import { Container } from './ui/primitives';

const SOCIAL_ICONS = { instagram: Instagram, linkedin: Linkedin, youtube: Youtube };

/**
 * A quiet black footer: four columns with equal space between them (the tagline with the social
 * icons, then the link columns), the full logo set large across the page, then the legal line.
 */
export function SiteFooter() {
  return (
    <footer className="bg-black pt-20 pb-8 text-dn-cream sm:pt-24">
      <Container>
        {/* Each column is as wide as its content and the tracks spread edge to edge, so the gaps
            between columns are equal. The nav uses the outer tracks through subgrid, and its
            column gap is `normal` so it keeps the outer, evenly spread gaps. */}
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-[repeat(4,auto)] lg:justify-between">
          <div>
            <p className="font-dn-serif text-[36px] leading-[1.05] text-dn-cream italic sm:text-[40px]">
              Global marketing
              <br />
              partners
            </p>
            <ul className="mt-8 flex gap-3">
              {SOCIAL_LINKS.map(({ network, label, href }) => {
                const Icon = SOCIAL_ICONS[network];
                return (
                  <li key={network}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full border border-dn-cream/15 text-dn-cream/75 transition-colors duration-300 hover:border-dn-red hover:bg-dn-red hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-10 gap-y-12 lg:col-span-3 lg:grid-cols-subgrid lg:gap-x-[normal]"
          >
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className={column.title === 'Connect' ? 'col-span-2 lg:col-span-1' : undefined}>
                <p className="font-dn-mono text-[11px] font-medium tracking-[0.08em] text-dn-red uppercase">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="text-[15px] text-dn-cream/70 transition-colors hover:text-dn-cream"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Image
          src="/logo1-white.webp"
          alt="Digitally Next — Think. Act. Disrupt."
          width={1512}
          height={321}
          sizes="(min-width: 1360px) 1280px, calc(100vw - 40px)"
          className="mt-16 h-auto w-full select-none sm:mt-24"
        />

        <div className="mt-12 flex flex-col gap-4 border-t border-dn-cream/10 pt-6 font-dn-mono text-[11px] font-medium tracking-[0.08em] text-dn-cream/50 uppercase sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Digitally Next. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <Link href="/privacy-policy" className="hover:text-dn-cream">
              Privacy Policy
            </Link>
            <span aria-hidden>·</span>
            <Link href="/terms-of-use" className="hover:text-dn-cream">
              Terms of Use
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
