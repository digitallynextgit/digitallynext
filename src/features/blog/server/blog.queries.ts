import 'server-only';
import { slugifyTag } from '@/lib/categorySlug';
import { client } from '@/sanity/client';
import { urlFor } from '@/sanity/image';
import { allPostsQuery } from '@/sanity/queries';
import { postHref } from '../constants';
import type { BlogIndexData, BlogPostSummary, BlogTopic } from '../types';

type SanityPost = {
  _id: string;
  title?: string;
  slug?: { current?: string };
  mainImage?: { asset?: { _ref: string }; alt?: string };
  excerpt?: string;
  publishedAt?: string;
  readTime?: number;
  featured?: boolean;
  categories?: ({ _id: string; title?: string } | null)[] | null;
  author?: { name?: string } | null;
};

// DN's editors publish from India, so dates read as they do there, the same on server and browser.
const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
});

function toSummary(post: SanityPost, slug: string): BlogPostSummary {
  const title = post.title?.trim() || 'Untitled';
  const topics = (post.categories ?? [])
    .filter((category): category is { _id: string; title: string } => Boolean(category?.title))
    .map((category) => ({ id: category._id, title: category.title, slug: slugifyTag(category.title) }));

  return {
    id: post._id,
    title,
    href: postHref(slug),
    excerpt: post.excerpt?.trim() || null,
    publishedAt: post.publishedAt ?? null,
    dateLabel: post.publishedAt ? DATE_FORMAT.format(new Date(post.publishedAt)) : null,
    readTime: typeof post.readTime === 'number' && post.readTime > 0 ? post.readTime : null,
    author: post.author?.name?.trim() || null,
    featured: post.featured === true,
    topics,
    // One 16:10 master, cropped around the editor's hotspot; next/image sizes it down per screen.
    image: post.mainImage?.asset
      ? {
          src: urlFor(post.mainImage).width(1200).height(750).fit('crop').auto('format').quality(82).url(),
          alt: post.mainImage.alt?.trim() || title,
        }
      : null,
  };
}

/** Every visible post, newest first, and the topics that have at least one of them. */
export async function getBlogIndex(): Promise<BlogIndexData> {
  const raw = await client.fetch<SanityPost[]>(allPostsQuery);

  const posts = raw.flatMap((post) => {
    const slug = post.slug?.current;
    return slug ? [toSummary(post, slug)] : [];
  });

  const topics = new Map<string, BlogTopic>();
  for (const post of posts) {
    for (const topic of post.topics) {
      const entry = topics.get(topic.id) ?? { ...topic, count: 0 };
      entry.count += 1;
      topics.set(topic.id, entry);
    }
  }

  return {
    posts,
    // Busiest topics first, so the most useful filters lead.
    topics: [...topics.values()].sort((a, b) => b.count - a.count || a.title.localeCompare(b.title)),
  };
}
