'use client';

import { bookCallHref } from '@/config/site';
import { Container, Eyebrow, PillLink, SectionHeading } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import { SERVICE_COMMON } from '../constants';
import type { Heading, ServiceCapability, ServiceSlug } from '../types';
import { Deck, DeckCard, useDeck } from './deck-card';

/** A capability's line as a heading: its close (the last two words, or one in a short line) in red. */
function splitLine(line: string): Heading {
  const words = line.split(' ');
  const cut = words.length > 3 ? words.length - 2 : words.length - 1;
  return { lead: words.slice(0, cut).join(' '), accent: words.slice(cut).join(' ') };
}

/**
 * 03 What we do, on chalk: the service's four capabilities as a deck of cards that builds as you
 * scroll, in the overview's card style. Each card gives the capability, its line and the way to
 * book a call; its dark panel, what it delivers.
 */
export function ServiceCapabilities({
  slug,
  title,
  items,
  icon,
}: {
  slug: ServiceSlug;
  title: Heading;
  items: ServiceCapability[];
  icon: { src: string; width: number; height: number };
}) {
  const { ref, progress } = useDeck();

  return (
    <section
      aria-labelledby="capabilities-title"
      className="bg-dn-chalk pt-20 pb-12 text-dn-ink sm:pt-24 lg:pt-[120px] lg:pb-24"
    >
      <Container>
        <Reveal className="lg:max-w-[66%]">
          <Eyebrow>{SERVICE_COMMON.labels.capabilities}</Eyebrow>
          <SectionHeading id="capabilities-title" lead={title.lead} accent={title.accent} className="mt-6 sm:mt-8" />
        </Reveal>
        <Deck deckRef={ref}>
          {items.map((capability, i) => (
            <DeckCard
              key={capability.name}
              id={`capability-${i + 1}`}
              index={i}
              total={items.length}
              progress={progress}
              name={capability.name}
              title={splitLine(capability.line)}
              compact
              actions={
                <>
                  <PillLink href={bookCallHref(slug)} variant="dark">
                    {SERVICE_COMMON.bookCall}
                  </PillLink>
                  <PillLink href="#work" variant="outline-dark" icon="none">
                    {SERVICE_COMMON.explore}
                  </PillLink>
                </>
              }
              panel={{
                label: SERVICE_COMMON.labels.deliverables,
                icon,
                items: capability.deliverables.map((name) => ({ name })),
                mark: true,
              }}
            />
          ))}
        </Deck>
      </Container>
    </section>
  );
}
