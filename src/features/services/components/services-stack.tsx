'use client';

import { bookCallHref } from '@/config/site';
import { Container, Eyebrow, PillLink, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { SERVICE_COMMON, SERVICES_MASTER } from '../constants';
import type { ServiceEntry } from '../lib';
import { Deck, DeckCard, useDeck } from './deck-card';

/**
 * 03 What we offer, on paper: the five services as a deck of cards that builds as you scroll.
 * Each card carries its promise and the way into its page; its dark panel, the four capabilities.
 */
export function ServicesStack({ services }: { services: ServiceEntry[] }) {
  const { ref, progress } = useDeck();
  const { stack, line } = SERVICES_MASTER;

  return (
    <section
      aria-labelledby="stack-title"
      className="bg-dn-paper pt-20 pb-12 text-dn-ink sm:pt-24 lg:pt-[120px] lg:pb-24"
    >
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-8">
            <Eyebrow>Services</Eyebrow>
            <SectionHeading id="stack-title" lead={stack.lead} accent={stack.accent} className="mt-6 sm:mt-8" />
          </div>
          <p className="flex max-w-[340px] items-start gap-4 text-[18px] leading-snug text-dn-ink/70 sm:text-[20px] lg:col-span-4 lg:justify-self-end lg:pb-3">
            <span aria-hidden className="mt-[0.65em] h-px w-10 shrink-0 bg-dn-red" />
            {line}
          </p>
        </Reveal>
        <Deck deckRef={ref}>
          {services.map((service, i) => {
            const { hero, capabilities } = service.page;
            return (
              <DeckCard
                key={service.slug}
                id={`stack-${service.slug}`}
                index={i}
                total={services.length}
                progress={progress}
                name={service.name}
                title={hero.title}
                body={hero.promise}
                actions={
                  <>
                    <PillLink href={service.href} variant="dark" aria-label={`Explore ${service.name}`}>
                      Explore service
                    </PillLink>
                    <PillLink href={bookCallHref(service.slug)} variant="outline-dark" icon="none">
                      {SERVICE_COMMON.bookCall}
                    </PillLink>
                  </>
                }
                panel={{
                  label: SERVICE_COMMON.labels.capabilities,
                  icon: service.icon,
                  items: capabilities.items,
                  foot: hero.tagline.join(' '),
                }}
              />
            );
          })}
        </Deck>
      </Container>
    </section>
  );
}
