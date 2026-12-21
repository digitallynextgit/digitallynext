import type { Metadata } from 'next';
import { absoluteUrl, buildMetadata, webPageJsonLd } from '@/app/utils/seo';
import { SERVICES_MASTER } from './constants';
import type { ServiceEntry } from './lib';

/** Path of a service page on the preview site. */
const pagePath = (slug: string) => `/new/services/${slug}`;
export const SERVICES_PATH = '/new/services';

export function servicesMetadata(): Metadata {
  return buildMetadata({ ...SERVICES_MASTER.meta, path: SERVICES_PATH });
}

export function serviceMetadata(service: ServiceEntry): Metadata {
  return buildMetadata({ ...service.page.meta, path: pagePath(service.slug) });
}

/** WebPage and Service for the overview, with the five services as an item list. */
export function servicesJsonLd(services: ServiceEntry[]) {
  return [
    webPageJsonLd({ ...SERVICES_MASTER.meta, path: SERVICES_PATH }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: services.map((service, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: service.name,
        url: absoluteUrl(pagePath(service.slug)),
      })),
    },
  ];
}

/** WebPage, Service and FAQPage for one service page. */
export function serviceJsonLd(service: ServiceEntry) {
  const { page } = service;
  return [
    webPageJsonLd({ ...page.meta, path: pagePath(service.slug) }),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      serviceType: service.name,
      description: page.hero.promise,
      url: absoluteUrl(pagePath(service.slug)),
      provider: { '@type': 'Organization', name: 'Digitally Next', url: absoluteUrl('/') },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: service.name,
        itemListElement: page.capabilities.items.map((capability) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: capability.name, description: capability.line },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];
}
