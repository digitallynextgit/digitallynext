import type { ServiceKey } from './types';

export const SERVICE_NAMES: Record<ServiceKey, string> = {
  'brand-strategy': 'Brand Strategy & GTM',
  'content-marketing': 'Content & Digital Communication',
  'performance-marketing-seo': 'SEO & Performance Marketing',
  'web-development': 'Web Development & CRO',
  'ai-enablement': 'AI Enablement',
};

export const CASE_STUDIES_PATH = '/case-studies';
export const CONTACT_PATH = '/contact';
export const CONTACT_EMAIL = 'contact@digitallynext.com';

export const LISTING_COPY = {
  title: 'Case studies',
  intro: 'Explore how we help brands navigate change, enter new markets and build their digital presence.',
  metaTitle: 'Case Studies | Digitally Next',
  metaDescription:
    'Case studies from Digitally Next: how we help brands navigate change, enter new markets and build their digital presence.',
  closingBody: 'Tell us about the challenge you want to solve.',
} as const;

export const DETAIL_CLOSING_BODY = "Let's discuss what a focused growth strategy could mean for your business.";
