import { SERVICES, SOCIAL_LINKS } from '@/config/site';

/*
 * Copy from the live contact page (src/app/contact). The form sends the same fields to the same
 * endpoint, /api/contact, which emails the enquiry to contact@digitallynext.com.
 */

export const CONTACT_HERO = { lead: 'Contact', accent: 'Us.' };

/** Team photos for the hero's drifting wall. */
export const HERO_WALL = [
  '/careers/c5.webp',
  '/figma/careers/careers-team.webp',
  '/careers/c2.webp',
  '/careers/c9.webp',
  '/careers/c1.webp',
  '/careers/c8.webp',
  '/careers/c4.webp',
  '/figma/careers/careers-workhere.webp',
  '/careers/c11.webp',
  '/careers/c6.webp',
  '/careers/c3.webp',
  '/careers/c10.webp',
].map((src) => ({ src }));

export const INTRO = {
  lead: 'Tell us about',
  accent: 'your brand.',
  body: 'Your challenge, and what you’re building. If your inquiry aligns with our capabilities, we’ll set up a structured discovery call.',
};

/** Beside the form: the live contact page's closing line, the direct lines and when we reply. */
export const ASIDE = {
  quote: 'We work best with teams that value structure, clarity, and long-term thinking.',
  quoteClose: 'Let’s build something that lasts.',
  linesTitle: 'Or reach us directly',
  reply: 'We typically respond within 2 business days.',
};

export const CAREERS_EMAIL = 'careers@digitallynext.com';

export const LINKEDIN_HREF = SOCIAL_LINKS.find((link) => link.network === 'linkedin')?.href;

/** "Are you a": one answer is required. */
export const ENTITY_TYPES = [
  'SMB/MSME',
  'Start-up/D2C Brand',
  'MNC',
  'Education Entity',
  'Self Employed',
  'Portfolio in Making',
];

/** The site's five service lines, plus a free-text custom ask. */
export const SERVICE_OPTIONS = SERVICES.map((service) => service.name);

/** A service's name by its page slug, for `/contact?service=<slug>` links from the service pages. */
export const SERVICE_BY_SLUG: Record<string, string> = Object.fromEntries(
  SERVICES.map((service) => [service.slug, service.name])
);
export const CUSTOM_SERVICE = 'Custom Services';

export const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'UAE',
  'Canada',
  'Australia',
  'Singapore',
  'Other',
];
