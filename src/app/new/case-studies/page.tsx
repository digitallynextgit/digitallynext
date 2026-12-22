import JsonLd from '@/components/seo/JsonLd';
import CareersCtaSection from '@/components/careers/CareersCtaSection';
import CaseStudiesList from '@/components/careers/CaseStudiesList';
import CaseStudiesHero from '@/components/case-studies/CaseStudiesHero';
import ClientLogos from '@/components/sections/ClientLogos';
import { ThemeSection } from '@/components/ui/ThemeSection.tsx';
import { buildMetadata, webPageJsonLd } from '@/app/utils/seo';

// The old design, kept under /new for reference: out of search.
export const metadata = {
  ...buildMetadata({
    title: 'Case Studies | Digitally Next',
    description:
      'Explore case studies from Digitally Next - proven results across strategy, branding, performance marketing, and digital experiences.',
    path: '/case-studies',
  }),
  robots: { index: false, follow: true },
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        id="ld-case-studies"
        data={webPageJsonLd({
          title: 'Case Studies | Digitally Next',
          description: 'Proven client outcomes from Digitally Next across industries and channels.',
          path: '/case-studies',
        })}
      />
      <ThemeSection theme="light">
        <CaseStudiesHero />
      </ThemeSection>

      <ThemeSection theme="dark">
        <ClientLogos />
      </ThemeSection>
      <ThemeSection theme="light">
        <CaseStudiesList />
      </ThemeSection>
      <ThemeSection theme="light">
        <CareersCtaSection />
      </ThemeSection>
    </>
  );
}
