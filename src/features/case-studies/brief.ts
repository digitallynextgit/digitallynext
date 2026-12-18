import { CASE_STUDIES_HREF } from '@/config/site';
import { getAllCaseStudies, getCaseStudy } from './lib';

/** A verified figure. A scope figure keeps its qualifier in the label, so it never reads as a result. */
export type CaseStat = { value: string; label: string };

type LogoFile = { src: string; width: number; height: number };

/**
 * The client's logo: `src` is its light version for dark backgrounds; `color` is the full-colour
 * version for light ones, where the client has one.
 */
export type CaseLogo = LogoFile & { color?: LogoFile };

/**
 * What every case-study card shows — on the homepage and on the listing — from the content brief
 * (DN_Website_Homepage_Content_Brief, §08): the services delivered and the verified figures.
 * "Metric required" in the brief means no figure here: the card leads with the summary instead.
 * `logo` is the client's light logo (the files the homepage used) and, under `color`, its colour
 * logo, recoloured from the client's own files in `public/case-studies/logos`. A client without a
 * logo shows its name as a wordmark, or Judaica Art Gallery its drawn arch emblem.
 */
const BRIEF: Record<string, { services: string; stats?: CaseStat[]; logo?: CaseLogo; emblem?: 'arch' }> = {
  skelmet: {
    logo: {
      src: '/homepage/logos/skelmet-on-dark.svg',
      width: 896,
      height: 312,
      color: { src: '/case-studies/logos/skelmet.svg', width: 896, height: 312 },
    },
    services: 'Brand strategy, content marketing, social media, website management, event marketing',
    stats: [
      { value: '₹1,23,150', label: 'Direct IBW revenue' },
      { value: '150', label: 'Products sold' },
    ],
  },
  'advent-global': {
    logo: {
      src: '/home/client11.webp',
      width: 455,
      height: 103,
      color: { src: '/case-studies/logos/advent-global.webp', width: 455, height: 103 },
    },
    services: 'Brand strategy & GTM, digital content, web development & CRO',
    stats: [{ value: '1', label: 'Major social platform secured as a client' }],
  },
  'neotech-genomics': {
    logo: { src: '/home/client7.webp', width: 868, height: 532 },
    services: 'Rebranding, digital communication, marketing setup, AI enablement',
    stats: [{ value: '2', label: 'Markets in the project scope — India and UAE' }],
  },
  signia: {
    services: 'Content & social campaigns, SEO & performance marketing',
    logo: {
      src: '/home/client6.webp',
      width: 384,
      height: 472,
      color: { src: '/case-studies/logos/signia.webp', width: 384, height: 472 },
    },
  },
  'insurtech-pan-india': { services: 'Brand strategy & GTM, content, SEO & performance marketing' },
  'fintech-student-value-card': {
    services: 'Brand strategy & GTM, digital content & communication',
    stats: [{ value: '125+', label: 'Countries in the card’s footprint — not campaign impact' }],
  },
  'real-estate-advisory': { services: 'Brand strategy, digital content & communication' },
  'legal-ip-advisory': { services: 'Brand strategy, digital content & communication' },
  'judaica-art-gallery': {
    emblem: 'arch',
    services: 'Brand strategy, artist positioning, e-commerce development, content marketing',
    stats: [{ value: '5', label: 'Artists launched across the US and UK — launch scope' }],
  },
  hard2soft: {
    services: 'Brand strategy & GTM, Shopify development, SEO & performance marketing',
    logo: {
      src: '/homepage/logos/hard2soft-white.webp',
      width: 226,
      height: 160,
      color: { src: '/case-studies/logos/hard2soft.webp', width: 640, height: 453 },
    },
  },
};

export type CaseSummary = {
  slug: string;
  href: string;
  /** The client's name. */
  name: string;
  logo?: CaseLogo;
  emblem?: 'arch';
  industry: string;
  headline: string;
  summary: string;
  services: string;
  /** Verified figures, strongest first; empty when the brief has none. */
  stats: CaseStat[];
  image: string;
  alt: string;
  /** False for a real photo of the work, which then carries no "concept imagery" label. */
  conceptImage: boolean;
  imagePosition?: string;
};

/** A case study as the cards show it, or undefined for an unknown slug. */
export function getCaseSummary(slug: string): CaseSummary | undefined {
  const c = getCaseStudy(slug);
  if (!c) return undefined;
  const brief = BRIEF[slug];
  return {
    slug,
    href: `${CASE_STUDIES_HREF}/${slug}`,
    name: c.name,
    logo: brief?.logo,
    emblem: brief?.emblem,
    industry: c.industry,
    headline: c.headline,
    summary: c.summary,
    services: brief?.services ?? '',
    stats: brief?.stats ?? [],
    image: c.image,
    alt: c.alt,
    conceptImage: !c.imageCaption,
    imagePosition: c.imagePosition,
  };
}

/** The brief's services as a list ("Brand strategy & GTM, digital content" → two items). */
export function getCaseServices(slug: string): string[] {
  const services = BRIEF[slug]?.services ?? '';
  return services
    .split(', ')
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));
}

/** Every case study as the listing shows it, in listing order. */
export function getAllCaseSummaries(): CaseSummary[] {
  return getAllCaseStudies().flatMap((c) => getCaseSummary(c.slug) ?? []);
}
