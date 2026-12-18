import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import {
  CaseStudyPage,
  caseStudyJsonLd,
  caseStudyMetadata,
  getCaseStudy,
  getCaseStudySlugs,
} from '@/features/case-studies';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

// Redesign preview: keep it out of search until it replaces /case-studies/<slug>.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};
  return { ...caseStudyMetadata(caseStudy), robots: { index: false, follow: true } };
}

export default async function NewCaseStudyRoute({ params }: Props) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();
  return (
    <>
      <JsonLd id="ld-case-study" data={caseStudyJsonLd(caseStudy)} />
      <CaseStudyPage caseStudy={caseStudy} />
    </>
  );
}
