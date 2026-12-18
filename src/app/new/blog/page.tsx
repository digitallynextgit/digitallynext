import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { BlogPage, getBlogIndex } from '@/features/blog';

const TITLE = 'Blog | Digitally Next';
const DESCRIPTION =
  'Insights, strategies, and thought leadership from Digitally Next - your growth-driven global digital marketing partner.';

// Redesign preview: keep it out of search until it replaces /blog.
export const metadata: Metadata = {
  ...buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/new/blog' }),
  robots: { index: false, follow: true },
};

// New and edited posts appear within a minute.
export const revalidate = 60;

export default async function NewBlogRoute() {
  const data = await getBlogIndex();
  return (
    <>
      <JsonLd id="ld-blog" data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/new/blog' })} />
      <BlogPage {...data} />
    </>
  );
}
