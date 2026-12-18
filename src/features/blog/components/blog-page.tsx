import { FinalCta } from '@/components/site/final-cta';
import type { BlogIndexData } from '../types';
import { BlogBrowser } from './blog-browser';
import { BlogFeatured, BlogHero } from './blog-hero';

/** 2026 blog redesign: the live /blog layout in the homepage's colours and type. */
export function BlogPage({ posts, topics }: BlogIndexData) {
  // The newest post ticked "Featured" in Sanity; without one, the newest post.
  const featured = posts.find((post) => post.featured) ?? posts[0];
  return (
    <>
      <BlogHero posts={posts} />
      {/* Black hero, then one paper ground for the featured story and the articles, as on the other pages. */}
      <div className="bg-dn-paper">
        {featured && <BlogFeatured post={featured} />}
        <BlogBrowser posts={posts} topics={topics} featuredId={featured?.id} />
      </div>
      <FinalCta />
    </>
  );
}
