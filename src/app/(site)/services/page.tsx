import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { getServices, ServicesPage, servicesJsonLd, servicesMetadata } from '@/features/services';

export const metadata: Metadata = servicesMetadata();

export default function ServicesRoute() {
  const services = getServices();
  return (
    <>
      <JsonLd id="ld-services" data={servicesJsonLd(services)} />
      <ServicesPage services={services} />
    </>
  );
}
