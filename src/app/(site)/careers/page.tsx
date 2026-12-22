import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { CareersPage } from '@/features/careers';

const TITLE = 'Careers | Digitally Next';
const DESCRIPTION =
  'Join Digitally Next - a growth-driven global digital marketing agency. Explore open roles across strategy, performance, content, design, and engineering.';

// Open roles come from DN's HR system; refresh the page at most every five minutes.
export const revalidate = 300;

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/careers' });

export default function CareersRoute() {
  return (
    <>
      <JsonLd id="ld-careers" data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/careers' })} />
      <CareersPage />
    </>
  );
}
