import JsonLd from '@/components/seo/JsonLd';
import { client } from '@/sanity/client';
import { allPostsQuery, allCategoriesQuery } from '@/sanity/queries';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import BlogPageClient from './BlogPageClient';

// The old design, kept under /new for reference: out of search.
export const metadata = {
  ...buildMetadata({
    title: 'Blog | Digitally Next',
    description:
      'Insights, strategies, and thought leadership from Digitally Next - your growth-driven global digital marketing partner.',
    path: '/blog',
  }),
  robots: { index: false, follow: true },
};

// Revalidate every 60 seconds
export const revalidate = 60;

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  mainImage?: { asset: { _ref: string }; alt?: string };
  excerpt?: string;
  publishedAt?: string;
  categories?: { _id: string; title: string }[];
  author?: { name: string; image?: { asset: { _ref: string } } };
}

interface Category {
  _id: string;
  title: string;
}

export default async function BlogPage() {
  const [posts, categories]: [Post[], Category[]] = await Promise.all([
    client.fetch(allPostsQuery),
    client.fetch(allCategoriesQuery),
  ]);

  return (
    <>
      <JsonLd
        id="ld-blog"
        data={webPageJsonLd({
          title: 'Blog | Digitally Next',
          description:
            'Insights, strategies, and thought leadership from Digitally Next - your growth-driven global digital marketing partner.',
          path: '/blog',
        })}
      />
      <BlogPageClient posts={posts} categories={categories} />
    </>
  );
}
