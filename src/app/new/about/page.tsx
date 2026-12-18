import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { AboutPage } from '@/features/about';

const TITLE = 'About Us | Digitally Next';
const DESCRIPTION =
  'Digitally Next is a global marketing and business-building group. We help ambitious businesses build brands, enter markets, create demand and drive measurable growth.';

// Redesign preview: keep it out of search until it goes live at /about.
export const metadata: Metadata = {
  ...buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/new/about' }),
  robots: { index: false, follow: true },
};

export default function NewAboutRoute() {
  return (
    <>
      <JsonLd id="ld-about" data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/new/about' })} />
      <AboutPage />
    </>
  );
}
