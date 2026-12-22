import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { DesignPortfolioPage } from '@/features/design-portfolio';

const TITLE = 'Design Portfolio | Digitally Next';
const DESCRIPTION =
  'Website design and development work by Digitally Next: WordPress, Shopify and Next.js sites for brands in India, the USA, Canada, Australia and the Middle East.';

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/design-portfolio' });

export default function DesignPortfolioRoute() {
  return (
    <>
      <JsonLd
        id="ld-design-portfolio"
        data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/design-portfolio' })}
      />
      <DesignPortfolioPage />
    </>
  );
}
