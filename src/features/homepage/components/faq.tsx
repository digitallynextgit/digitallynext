import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CONTACT_HREF } from '@/config/site';
import { FAQS } from '../constants';
import { FaqList } from '@/components/site/faq-list';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';

/** "Still have a question?" beside the ink button the other sections use. */
function AskUs({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-x-6 gap-y-4', className)}>
      <p className="font-dn-display text-[19px] font-semibold tracking-[-0.01em] text-dn-ink">Still have a question?</p>
      <Link
        href={CONTACT_HREF}
        className="group inline-flex h-[52px] items-center gap-4 rounded-full bg-dn-ink pr-[6px] pl-6 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-dn-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red"
      >
        Talk to us
        <span className="grid size-10 place-items-center rounded-full bg-dn-red text-white transition-colors duration-300 group-hover:bg-white group-hover:text-dn-red">
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" aria-hidden />
        </span>
      </Link>
    </div>
  );
}

export function Faq() {
  return (
    <section
      aria-labelledby="faq-title"
      className="relative isolate overflow-x-clip bg-white py-20 sm:py-24 lg:py-[120px]"
    >
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,470px)_minmax(0,1fr)] xl:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="faq-title"
            className="font-dn-display text-[clamp(36px,4.3vw,62px)] leading-[1.02] font-semibold tracking-[-0.03em] text-dn-ink"
          >
            <span className="whitespace-nowrap">Frequently Asked</span>
            <br />
            <span className="font-dn-serif text-[1.12em] font-normal tracking-[-0.01em] text-dn-red italic">
              Questions
            </span>
          </h2>

          <AskUs className="mt-10 hidden lg:flex" />
        </Reveal>

        <Reveal delay={0.1}>
          <FaqList items={FAQS} />

          <AskUs className="mt-10 lg:hidden" />
        </Reveal>
      </Container>
    </section>
  );
}
