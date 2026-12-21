import type { NavItem, Service, ServiceSlug } from '@/types/site';

/**
 * The 2026 redesign is previewed under `/new` (`/new`, `/new/blog`, later `/new/about`…) while the
 * live site keeps its routes. When every page is signed off and moved to its regular route, set
 * this to '' and the header, footer and in-page links point at the regular routes again.
 */
export const SITE_BASE = '/new';

/**
 * A link to a page of the redesigned site: `sitePath('/')`, `sitePath('/blog')`,
 * `sitePath('/#services')`. Use it only for pages already rebuilt under SITE_BASE; every other
 * page keeps its live route.
 */
export function sitePath(path: string): string {
  if (!SITE_BASE) return path;
  if (path === '/') return SITE_BASE;
  if (path.startsWith('/#')) return `${SITE_BASE}${path.slice(1)}`;
  return `${SITE_BASE}${path}`;
}

export const HOME_HREF = sitePath('/');
export const BLOG_HREF = sitePath('/blog');
export const CASE_STUDIES_HREF = sitePath('/case-studies');
export const ABOUT_HREF = sitePath('/about');
export const CAREERS_HREF = sitePath('/careers');

/** The services overview; each service has its own page under it (`serviceHref`). */
export const SERVICES_HREF = sitePath('/services');

/** A service's own page: `serviceHref('paid-marketing')`. */
export function serviceHref(slug: ServiceSlug): string {
  return sitePath(`/services/${slug}`);
}

/** The contact page with this service already ticked in the enquiry form. */
export function bookCallHref(slug: ServiceSlug): string {
  return `${CONTACT_HREF}?service=${slug}`;
}

/** Homepage sections that the header and footer link to. */
/** The dedicated NEXT Model page is not built yet; point this at it once it exists. */
export const NEXT_MODEL_HREF = sitePath('/#next-model');

export const CONTACT_HREF = sitePath('/contact');
/** The live portfolio, until it is rebuilt under SITE_BASE. */
export const PORTFOLIO_HREF = sitePath('/design-portfolio');

export const CONTACT = {
  email: 'contact@digitallynext.com',
  phone: '+91 98104 09943',
  phoneHref: 'tel:+919810409943',
} as const;

/** Header menu, in the order the client set. Services and Company open dropdown panels. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: SERVICES_HREF, menu: 'services' },
  { label: 'Portfolio', href: PORTFOLIO_HREF },
  { label: 'Case Studies', href: CASE_STUDIES_HREF },
  { label: 'Blog', href: BLOG_HREF },
  { label: 'Company', href: ABOUT_HREF, menu: 'company' },
];

/** The Company dropdown. Each line reuses copy already on the site. */
export const COMPANY_LINKS: NavItem[] = [
  { label: 'About', href: ABOUT_HREF, description: 'Global marketing partners' },
  { label: 'Careers', href: CAREERS_HREF, description: 'Life at Digitally Next' },
  { label: 'Contact', href: CONTACT_HREF, description: 'Let’s Talk Growth' },
];

/** The five service lines: the homepage Services section, the header's Services panel and /services. */
export const SERVICES: Service[] = [
  {
    slug: 'brand-organic-growth',
    name: 'Brand & Organic Growth',
    description: 'Brand strategy, content and search visibility.',
    icon: { src: '/home/sm2.webp', width: 200, height: 187 },
    href: serviceHref('brand-organic-growth'),
  },
  {
    slug: 'paid-marketing',
    name: 'Paid Marketing',
    description: 'Targeted advertising that drives leads and sales.',
    icon: { src: '/home/sm1.webp', width: 234, height: 203 },
    href: serviceHref('paid-marketing'),
  },
  {
    slug: 'media-pr',
    name: 'Media & PR',
    description: 'Build visibility, reputation and credibility.',
    icon: { src: '/home/sm4.webp', width: 217, height: 187 },
    href: serviceHref('media-pr'),
  },
  {
    slug: 'web-development',
    name: 'Web Development',
    description: 'Websites and e-commerce built to convert.',
    icon: { src: '/home/moderndad3.webp', width: 1021, height: 914 },
    href: serviceHref('web-development'),
  },
  {
    slug: 'ai-digital-solutions',
    name: 'AI & Digital Solutions (AIDD)',
    description: 'AI integration and data-led decision-making.',
    icon: { src: '/home/moderndad2.webp', width: 990, height: 777 },
    href: serviceHref('ai-digital-solutions'),
  },
];

export const FOOTER_COLUMNS: { title: string; links: NavItem[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Portfolio', href: PORTFOLIO_HREF },
      { label: 'Services', href: SERVICES_HREF },
      { label: 'NEXT Model', href: NEXT_MODEL_HREF },
      { label: 'Case Studies', href: CASE_STUDIES_HREF },
      { label: 'Blog', href: BLOG_HREF },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: ABOUT_HREF },
      { label: 'Careers', href: CAREERS_HREF },
      { label: 'Contact', href: CONTACT_HREF },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
      { label: CONTACT.phone, href: CONTACT.phoneHref },
    ],
  },
];

/** DN's social channels, shown as icons under the footer tagline. */
export const SOCIAL_LINKS = [
  { network: 'instagram', label: 'Instagram', href: 'https://instagram.com/digitallynext' },
  { network: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/digitallynext/' },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@digitallynext' },
] as const;
