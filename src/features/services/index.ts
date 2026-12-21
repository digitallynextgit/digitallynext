// Public API of the services feature (previewed under /new/services). Import from '@/features/services' only.
export type { ServicePageContent, ServiceSlug } from './types';
export { getService, getServiceSlugs, getServices, type ServiceEntry } from './lib';
export { serviceJsonLd, serviceMetadata, servicesJsonLd, servicesMetadata } from './seo';
export { ServicePage } from './components/service-page';
export { ServicesPage } from './components/services-page';
