import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata } from '@/app/utils/seo';
import { HomePage, homepageFaqJsonLd } from '@/features/homepage';

const base = buildMetadata({
  title: 'Digitally Next | Global Marketing Partners',
  description:
    'Solving problems of the emerging world. Digitally Next is a global marketing partner for brand strategy, paid marketing, media & PR, web development and AI-led growth.',
  path: '/homepage',
});

// Redesign preview: keep it out of search until it replaces "/".
export const metadata: Metadata = { ...base, robots: { index: false, follow: true } };

export default function HomepageRoute() {
  return (
    <>
      <JsonLd id="ld-homepage-faq" data={homepageFaqJsonLd()} />
      <HomePage />
    </>
  );
}
