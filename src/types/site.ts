/** Shared types for the 2026 site chrome (header, footer) and the data it shows. */

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  /** A short line under the label in a dropdown panel. */
  description?: string;
  /** The dropdown this item opens in the header, on hover or click. */
  menu?: 'services' | 'company';
};

/** The five service lines, as their page slugs under /services. */
export type ServiceSlug =
  | 'brand-organic-growth'
  | 'paid-marketing'
  | 'media-pr'
  | 'web-development'
  | 'ai-digital-solutions';

export type Service = {
  slug: ServiceSlug;
  name: string;
  description: string;
  /** A transparent 3D glass object, drawn over the dark card. */
  icon: { src: string; width: number; height: number };
  href: string;
};
