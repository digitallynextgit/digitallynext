import { BrandPanels } from './brand-panels';
import { Container, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

export function OwnedBrands() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-title"
      className="relative scroll-mt-24 overflow-x-clip pt-20 pb-14 text-dn-cream sm:pt-24 sm:pb-16 lg:pt-[120px] lg:pb-20"
    >
      {/*
        Same night palette as the hero: red and globe-blue glows over a faint dot grid. No background
        or edge of its own: the page's ink shows through, and the glow layer runs 360px past the
        bottom so the blue light spills into What / Who / How instead of stopping at a seam. The glows
        are radial gradients, not blurred discs: a 140px blur is costly to paint while scrolling.
      */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -bottom-[360px] overflow-hidden">
        <div className="absolute -top-[454px] -left-[422px] size-[1100px] bg-[radial-gradient(closest-side,rgba(237,34,38,0.15),rgba(237,34,38,0.06)_55%,transparent)]" />
        <div className="absolute -right-[412px] -bottom-[20px] size-[1040px] bg-[radial-gradient(closest-side,rgba(42,109,255,0.14),rgba(42,109,255,0.05)_55%,transparent)]" />
        <div className="absolute inset-x-0 top-0 bottom-[360px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      <Container className="relative">
        {/* Heading left, intro line right on desktop, so the header stays short. */}
        <Reveal className="flex flex-col gap-5 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          <div id="brands-title" className="lg:col-span-8">
            <SectionHeading tone="dark" lead="Our own brands," accent="built by Digitally Next." />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <span aria-hidden className="mb-4 block h-px w-12 bg-dn-red" />
            <p className="max-w-md text-base text-dn-cream/65 sm:text-lg">
              Ingrown ventures solving real-world problems across industries.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 lg:mt-14">
          <BrandPanels />
        </Reveal>
      </Container>
    </section>
  );
}
