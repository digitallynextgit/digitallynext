import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import { getService, getServiceSlugs, ServicePage, serviceJsonLd, serviceMetadata } from '@/features/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

// Redesign preview: keep it out of search until it replaces /services/<slug>.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { ...serviceMetadata(service), robots: { index: false, follow: true } };
}

export default async function NewServiceRoute({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd id="ld-service" data={serviceJsonLd(service)} />
      <ServicePage service={service} />
    </>
  );
}
