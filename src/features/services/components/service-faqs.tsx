import { FaqList } from '@/components/site/faq-list';
import { Container, Eyebrow, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { SERVICE_COMMON } from '../constants';
import type { FaqItem } from '../types';

/** 07 Questions businesses ask, on white: the heading holds on the left while the answers open on the right. */
export function ServiceFaqs({ items }: { items: FaqItem[] }) {
  const { faqTitle, labels } = SERVICE_COMMON;
  return (
    <section aria-labelledby="faqs-title" className="bg-white py-20 text-dn-ink sm:py-24 lg:py-[120px]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow>{labels.faqs}</Eyebrow>
              <SectionHeading
                id="faqs-title"
                lead={faqTitle.lead}
                accent={faqTitle.accent}
                className="mt-6 max-w-[11ch] sm:mt-8"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <FaqList items={items} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
