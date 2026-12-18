import { CLIENT_LOGOS } from '../constants';
import { ClientLogoGrid } from './client-logo-grid';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

export function Clients() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="relative scroll-mt-24 overflow-x-clip bg-dn-paper py-20 sm:py-24 lg:py-[120px]"
    >
      {/* A faint warm light from the top, so the paper does not read flat. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[220px] left-1/2 h-[520px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(237,34,38,0.06),transparent)]"
      />

      <Container className="relative">
        <Reveal className="text-center">
          <SectionHeading id="clients-title" lead="Brands we’ve" accent="worked with." />
        </Reveal>

        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <ClientLogoGrid logos={CLIENT_LOGOS} />
        </Reveal>
      </Container>
    </section>
  );
}
