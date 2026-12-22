import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { CaseStudiesPage, caseStudiesListingJsonLd, caseStudiesListingMetadata } from '@/features/case-studies';

export const metadata: Metadata = caseStudiesListingMetadata();

export default function CaseStudiesRoute() {
  return (
    <>
      <JsonLd id="ld-case-studies" data={caseStudiesListingJsonLd()} />
      <CaseStudiesPage />
    </>
  );
}
