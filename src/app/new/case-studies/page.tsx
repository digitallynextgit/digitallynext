import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { CaseStudiesPage, caseStudiesListingJsonLd, caseStudiesListingMetadata } from '@/features/case-studies';

// Redesign preview: keep it out of search until it replaces /case-studies.
export const metadata: Metadata = {
  ...caseStudiesListingMetadata(),
  robots: { index: false, follow: true },
};

export default function NewCaseStudiesRoute() {
  return (
    <>
      <JsonLd id="ld-case-studies" data={caseStudiesListingJsonLd()} />
      <CaseStudiesPage />
    </>
  );
}
