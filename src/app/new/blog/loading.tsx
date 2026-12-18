import { Container, PAGE_TOP } from '@/components/site/ui/primitives';
import { cn } from '@/lib/utils';

/** Shown while the posts load: the page's own shape, so nothing jumps when they arrive. */
export default function NewBlogLoading() {
  return (
    <div aria-busy="true" aria-label="Loading articles">
      <section className={cn('bg-black pb-16 sm:pb-20 lg:pb-24', PAGE_TOP)}>
        <Container className="animate-pulse">
          <div className="h-[clamp(38px,11.9vw,141px)] w-[min(1080px,90%)] rounded-2xl bg-dn-cream/[0.06]" />
        </Container>
      </section>
      <section className="bg-black pb-24">
        <Container className="animate-pulse pt-6">
          <div className="h-12 rounded-full bg-dn-cream/[0.05]" />
          <div className="mt-[72px] grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[440px] rounded-[20px] bg-dn-cream/[0.04]" />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
