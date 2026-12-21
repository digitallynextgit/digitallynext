import { SERVICES } from '@/config/site';
import type { Service } from '@/types/site';
import { SERVICE_PAGES } from './constants';
import type { ServicePageContent, ServiceSlug } from './types';

/** A service page's content joined with its name, one-liner, glass object and link from the site config. */
export type ServiceEntry = Service & { page: ServicePageContent; index: number };

/** The five services in menu order, each with its page content. */
export function getServices(): ServiceEntry[] {
  return SERVICES.map((service, index) => ({ ...service, page: SERVICE_PAGES[service.slug], index }));
}

export function getServiceSlugs(): ServiceSlug[] {
  return SERVICES.map((service) => service.slug);
}

export function getService(slug: string): ServiceEntry | undefined {
  return getServices().find((service) => service.slug === slug);
}

/** The service after this one, wrapping round, for the "next service" link. */
export function getNextService(slug: ServiceSlug): ServiceEntry {
  const all = getServices();
  const at = all.findIndex((service) => service.slug === slug);
  return all[(at + 1) % all.length] ?? all[0]!;
}

/** Two-digit index: 01 to 05. */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}
