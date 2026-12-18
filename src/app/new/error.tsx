'use client';

import { useEffect } from 'react';
import { Container, PAGE_TOP } from '@/components/site/ui/primitives';
import { cn } from '@/lib/utils';

/** A redesigned page failed to load: keep the site's header and footer, and offer a retry. */
export default function NewSiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className={cn('bg-black pb-32', PAGE_TOP)}>
      <Container className="flex flex-col items-start gap-6">
        <h1 className="font-dn-display text-[clamp(40px,6vw,72px)] leading-[1] font-semibold tracking-[-0.03em] text-dn-cream">
          Something went <span className="font-dn-serif font-normal text-dn-red italic">wrong.</span>
        </h1>
        <p className="max-w-[480px] text-lg text-dn-cream/60">This page could not load. Please try again.</p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center rounded-full bg-dn-red px-6 text-[15px] font-medium text-white transition-colors hover:bg-dn-red-deep"
        >
          Try again
        </button>
      </Container>
    </section>
  );
}
