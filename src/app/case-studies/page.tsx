import JsonLd from '@/components/seo/JsonLd';
import { CaseStudiesIndex, caseStudiesListingJsonLd, caseStudiesListingMetadata } from '@/features/case-studies';

export const metadata = caseStudiesListingMetadata();

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd id="ld-case-studies" data={caseStudiesListingJsonLd()} />
      <CaseStudiesIndex />
    </>
  );
}
