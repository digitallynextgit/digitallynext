import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_HREF } from '@/config/site';

const ALT =
  'JioStar × Digitally Next — Empaneled Agency Partner for ICC Men’s T20 World Cup and TATA IPL. Get in touch for exclusive offers.';

/** The approved JioStar banner artwork, shown as-is and linking to contact. */
export function JioStarBanner() {
  return (
    <section aria-label="JioStar empaneled agency partner">
      <Link href={CONTACT_HREF} className="block transition-opacity hover:opacity-95">
        <Image
          src="/banner/ipl-mobile.webp"
          alt={ALT}
          width={1920}
          height={1080}
          sizes="100vw"
          className="block h-auto w-full md:hidden"
        />
        <Image
          src="/banner/ipl-desktop.webp"
          alt={ALT}
          width={2880}
          height={452}
          sizes="100vw"
          className="hidden h-auto w-full md:block"
        />
      </Link>
    </section>
  );
}
