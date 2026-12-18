'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Container } from '@/components/site/ui/primitives';
import { Reveal } from '@/components/site/ui/reveal';
import type { BlogPostSummary, BlogTopic } from '../types';
import { BlogFilter } from './blog-filter';
import { BlogSearch } from './blog-search';
import { PostCard } from './post-card';

/**
 * The live /blog layout in the redesign's style: search and topic filter in one sticky bar, then every
 * post as a card grid. `?tag=<topic-slug>` opens a topic directly (the careers page links here
 * that way), and the address follows the chosen topic, so a filtered view can be shared.
 */
export function BlogBrowser({
  posts,
  topics,
  featuredId,
}: {
  posts: BlogPostSummary[];
  topics: BlogTopic[];
  /** Shown large in the hero, so left out of the unfiltered grid. */
  featuredId?: string;
}) {
  const router = useRouter();
  const [topicSlug, setTopicSlug] = useState<string | null>(null);

  // Read ?tag= once on arrival. The page is statically rendered, so the address is only known here.
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get('tag');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (tag && topics.some((topic) => topic.slug === tag)) setTopicSlug(tag);
  }, [topics]);

  const chooseTopic = (slug: string | null) => {
    setTopicSlug(slug);
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set('tag', slug);
    else url.searchParams.delete('tag');
    window.history.replaceState(null, '', url);
  };

  const active = topics.find((topic) => topic.slug === topicSlug);
  const visible = active
    ? posts.filter((post) => post.topics.some((topic) => topic.id === active.id))
    : posts.filter((post) => post.id !== featuredId);

  return (
    // No background of its own: the page supplies the paper.
    <section aria-label="Articles" className="relative pb-20 sm:pb-24 lg:pb-[120px]">
      {/* Search and filter stay in reach: once scrolled to, they stick just under the header. */}
      <div className="sticky top-[84px] z-30 sm:top-[104px]">
        <Container className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1 sm:max-w-[720px]">
            <BlogSearch posts={posts} onSelect={(href) => router.push(href)} />
          </div>
          <BlogFilter topics={topics} activeSlug={topicSlug} onChange={chooseTopic} />
        </Container>
      </div>

      <Container className="pt-12 lg:pt-16">
        {active && (
          <p aria-live="polite" className="mb-8 font-dn-mono text-xs tracking-[0.06em] text-dn-ink/50 uppercase">
            {visible.length} {visible.length === 1 ? 'post' : 'posts'} in{' '}
            <span className="text-dn-red">{active.title}</span>
          </p>
        )}

        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-dn-display text-2xl font-semibold tracking-[-0.015em] text-dn-ink">No posts yet</p>
            <p className="mt-2 text-[15px] text-dn-ink/60">We’re working on new stories. Check back soon.</p>
          </div>
        ) : (
          <ul key={topicSlug ?? 'all'} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visible.map((post, i) => (
              <li key={post.id} className="flex">
                <Reveal y={20} delay={(i % 3) * 0.06} className="flex w-full">
                  <PostCard post={post} priority={i < 3} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
