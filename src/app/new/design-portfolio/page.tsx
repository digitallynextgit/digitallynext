import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { DesignPortfolioPage } from '@/features/design-portfolio';

const TITLE = 'Design Portfolio | Digitally Next';
const DESCRIPTION =
  'Website design and development portfolio from Digitally Next - WordPress, Shopify, and Next.js projects delivered for brands across India, the USA, Canada, Australia, and the Middle East.';

// Redesign preview: keep it out of search until it replaces /design-portfolio.
export const metadata: Metadata = {
  ...buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/new/design-portfolio' }),
  robots: { index: false, follow: true },
};

export default function NewDesignPortfolioRoute() {
  return (
    <>
      <JsonLd
        id="ld-design-portfolio"
        data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: '/new/design-portfolio' })}
      />
      <DesignPortfolioPage />
    </>
  );
}
