import { SERVICES } from '@/config/site';
import { ServiceCards } from './service-cards';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate scroll-mt-24 overflow-x-clip bg-dn-ink py-20 text-dn-cream sm:py-24 lg:py-[120px]"
    >
      {/* A soft red light behind the cards. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[55%] left-1/2 -z-10 h-[760px] w-[1300px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(237,34,38,0.11),transparent)]"
      />

      <Container>
        <Reveal className="text-center">
          <SectionHeading id="services-title" lead="Our" accent="services" tone="dark" />
        </Reveal>

        <ServiceCards services={SERVICES} className="mt-12 lg:mt-16" />
      </Container>
    </section>
  );
}
