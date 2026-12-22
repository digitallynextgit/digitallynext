import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { BlogPage, getBlogIndex } from '@/features/blog';

const TITLE = 'Blog | Digitally Next';
const DESCRIPTION =
  'Insights, strategies, and thought leadership from Digitally Next - your growth-driven global digital marketing partner.';

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/blog' });

// New and edited posts appear within a minute.
export const revalidate = 60;

export default async function BlogRoute() {
  const data = await getBlogIndex();
  return (
    <>
      <JsonLd id="ld-blog" data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/blog' })} />
      <BlogPage {...data} />
    </>
  );
}
