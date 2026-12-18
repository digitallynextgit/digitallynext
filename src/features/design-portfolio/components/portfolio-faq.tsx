import { CONTACT_HREF } from '@/config/site';
import { FaqList } from '@/components/site/faq-list';
import { Container, PillLink, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { FAQ } from '../constants';

/** On paper: the heading holds still beside the questions, with a way to ask anything else. */
export function PortfolioFaq() {
  return (
    <section aria-labelledby="faq-title" className="bg-dn-paper py-20 sm:py-24 lg:py-[120px]">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,470px)_minmax(0,1fr)] xl:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="faq-title" lead={FAQ.lead} accent={FAQ.accent} />
          <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-dn-ink/60">{FAQ.body}</p>
          <PillLink href={CONTACT_HREF} variant="dark" className="mt-8">
            Talk to us
          </PillLink>
        </Reveal>

        <Reveal delay={0.1}>
          <FaqList items={FAQ.items} />
        </Reveal>
      </Container>
    </section>
  );
}
