import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { notFound } from 'next/navigation';
import CaseStudyDetailPage from '@/components/case-studies/CaseStudyDetailPage';
import { getCaseStudyBySlug } from '@/data/casestudy';
import { buildMetadata, caseStudyJsonLd } from '@/app/utils/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);

  if (!cs) {
    return { title: 'Case Study Not Found | Digitally Next' };
  }

  // The old design, kept under /new for reference: out of search.
  return {
    ...buildMetadata({
      title: cs.metaTitle,
      description: cs.metaDescription,
      path: `/case-studies/${slug}`,
    }),
    robots: { index: false, follow: true },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);

  if (!cs) {
    notFound();
  }

  return (
    <>
      <JsonLd
        id={`ld-case-study-${slug}`}
        data={caseStudyJsonLd({
          title: cs.metaTitle,
          description: cs.metaDescription,
          path: `/case-studies/${slug}`,
        })}
      />
      <CaseStudyDetailPage caseStudy={cs} />
    </>
  );
}
