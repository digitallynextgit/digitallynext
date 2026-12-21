import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { getServices, ServicesPage, servicesJsonLd, servicesMetadata } from '@/features/services';

// Redesign preview: keep it out of search until it goes live at /services.
export const metadata: Metadata = { ...servicesMetadata(), robots: { index: false, follow: true } };

export default function NewServicesRoute() {
  const services = getServices();
  return (
    <>
      <JsonLd id="ld-services" data={servicesJsonLd(services)} />
      <ServicesPage services={services} />
    </>
  );
}
