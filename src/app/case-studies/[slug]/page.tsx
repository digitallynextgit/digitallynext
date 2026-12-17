import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import CaseStudyDetailPage from '@/components/case-studies/CaseStudyDetailPage';
import { caseStudies as legacyCaseStudies, getCaseStudyBySlug as getLegacyCaseStudy } from '@/data/casestudy';
import { buildMetadata, caseStudyJsonLd as legacyCaseStudyJsonLd } from '@/app/utils/seo';
import {
  CaseStudyArticle,
  caseStudyJsonLd,
  caseStudyMetadata,
  getCaseStudy,
  getCaseStudySlugs,
} from '@/features/case-studies';

interface Props {
  params: Promise<{ slug: string }>;
}

// Every case study is prerendered. Slugs that only exist in the legacy data (none today) keep
// rendering with the legacy layout, so no URL that worked before starts returning 404.
export function generateStaticParams() {
  const slugs = new Set([...getCaseStudySlugs(), ...legacyCaseStudies.map((c) => c.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (cs) return caseStudyMetadata(cs);

  const legacy = getLegacyCaseStudy(slug);
  if (legacy) {
    return buildMetadata({
      title: legacy.metaTitle,
      description: legacy.metaDescription,
      path: `/case-studies/${slug}`,
    });
  }
  return { title: 'Case Study Not Found | Digitally Next' };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (cs) {
    return (
      <>
        <JsonLd id={`ld-case-study-${slug}`} data={caseStudyJsonLd(cs)} />
        <CaseStudyArticle caseStudy={cs} />
      </>
    );
  }

  const legacy = getLegacyCaseStudy(slug);
  if (!legacy) notFound();

  return (
    <>
      <JsonLd
        id={`ld-case-study-${slug}`}
        data={legacyCaseStudyJsonLd({
          title: legacy.metaTitle,
          description: legacy.metaDescription,
          path: `/case-studies/${slug}`,
        })}
      />
      <CaseStudyDetailPage caseStudy={legacy} />
    </>
  );
}
