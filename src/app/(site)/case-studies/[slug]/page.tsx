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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};
  return caseStudyMetadata(caseStudy);
}

export default async function CaseStudyRoute({ params }: Props) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();
  return (
    <>
      <JsonLd id="ld-case-study" data={caseStudyJsonLd(caseStudy)} />
      <CaseStudyPage caseStudy={caseStudy} />
    </>
  );
}
