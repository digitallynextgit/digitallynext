import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/site/page-hero';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import type { BlogPostSummary } from '../types';

/**
 * The blog's opening, like every other page: the title over a drifting wall of the posts' own
 * cover images. One word, so the red accent is its full stop.
 */
export function BlogHero({ posts }: { posts: BlogPostSummary[] }) {
  const photos = posts.flatMap((post) => (post.image ? [{ src: post.image.src }] : [])).slice(0, 12);
  return <PageHero id="blog-title" lead="Blog" accent="." photos={photos} />;
}

/** The featured story as one wide ink card (photo left, story right) on the paper, first under the hero. */
export function BlogFeatured({ post }: { post: BlogPostSummary }) {
  return (
    <section aria-label="Featured story" className="pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <Container>
        <Reveal>
          <FeaturedStory post={post} />
        </Reveal>
      </Container>
    </section>
  );
}

function FeaturedStory({ post }: { post: BlogPostSummary }) {
  const topic = post.topics[0]?.title;
  const byline = [post.author, post.readTime ? `${post.readTime} min read` : null].filter(Boolean).join(' · ');

  return (
    <Link
      href={post.href}
      className="group grid overflow-hidden rounded-[28px] bg-dn-ink ring-1 ring-white/[0.08] transition-[box-shadow] duration-500 ring-inset hover:ring-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dn-red lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-dn-ink-2 lg:aspect-auto lg:min-h-[480px]">
        {post.image && (
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            priority
            sizes="(min-width: 1440px) 740px, (min-width: 1024px) 54vw, calc(100vw - 40px)"
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
          />
        )}
      </div>

      <div className="flex flex-col p-7 sm:p-10 xl:p-12">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-dn-mono text-[11px] tracking-[0.08em] text-dn-cream/55 uppercase sm:text-xs">
          <span className="flex items-center gap-2 text-dn-red">
            <span aria-hidden className="size-1.5 rounded-full bg-dn-red shadow-[0_0_12px_rgba(237,34,38,0.9)]" />
            Featured
          </span>
          {topic && (
            <>
              <span aria-hidden className="size-[3px] rounded-full bg-current opacity-60" />
              <span>{topic}</span>
            </>
          )}
          {post.dateLabel && (
            <>
              <span aria-hidden className="size-[3px] rounded-full bg-current opacity-60" />
              <time dateTime={post.publishedAt ?? undefined}>{post.dateLabel}</time>
            </>
          )}
        </p>

        <h2 className="mt-6 font-dn-display text-[clamp(28px,2.9vw,42px)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance text-dn-cream">
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="mt-5 line-clamp-4 text-base leading-relaxed text-dn-cream/55 sm:text-[17px]">{post.excerpt}</p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-10">
          {byline && <span className="text-sm text-dn-cream/55">{byline}</span>}
          <span className="inline-flex h-[52px] items-center gap-4 rounded-full bg-dn-cream pr-[6px] pl-6 text-[15px] font-medium text-dn-ink">
            Read the story
            <span className="grid size-10 place-items-center rounded-full bg-dn-red text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
