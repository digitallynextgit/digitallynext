import type { Metadata } from 'next';
import { absoluteUrl, buildMetadata, siteConfig } from '@/app/utils/seo';
import { CASE_STUDIES_PATH, LISTING_COPY, SERVICE_NAMES } from './constants';
import { getAllCaseStudies } from './lib';
import type { CaseStudy } from './types';

const casePath = (slug: string) => `${CASE_STUDIES_PATH}/${slug}`;

function withImageAlt(metadata: Metadata, alt: string, type: 'website' | 'article'): Metadata {
  const images = metadata.openGraph?.images;
  const url = Array.isArray(images) ? images[0] : images;
  if (typeof url !== 'string') return metadata;
  const image = { url, width: 1600, height: 1200, alt };
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type, images: [image] },
    twitter: { ...metadata.twitter, images: [image] },
  };
}

export function caseStudiesListingMetadata(): Metadata {
  const first = getAllCaseStudies()[0];
  const base = buildMetadata({
    title: LISTING_COPY.metaTitle,
    description: LISTING_COPY.metaDescription,
    path: CASE_STUDIES_PATH,
    images: first ? [first.image] : undefined,
  });
  return first ? withImageAlt(base, first.alt, 'website') : base;
}

export function caseStudyMetadata(c: CaseStudy): Metadata {
  const base = buildMetadata({
    title: c.metaTitle,
    description: c.summary,
    path: casePath(c.slug),
    images: [c.image],
    keywords: [c.name, c.industry, c.category, c.region, ...c.services.map((k) => SERVICE_NAMES[k]), 'case study'],
  });
  return withImageAlt(base, c.alt, 'article');
}

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export function caseStudiesListingJsonLd() {
  const all = getAllCaseStudies();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl(CASE_STUDIES_PATH)}#page`,
        name: LISTING_COPY.metaTitle,
        description: LISTING_COPY.metaDescription,
        url: absoluteUrl(CASE_STUDIES_PATH),
        isPartOf: { '@type': 'WebSite', name: siteConfig.siteName, url: siteConfig.siteUrl },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: all.length,
          itemListElement: all.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: absoluteUrl(casePath(c.slug)),
            name: c.h1,
          })),
        },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Case studies', path: CASE_STUDIES_PATH },
      ]),
    ],
  };
}

export function caseStudyJsonLd(c: CaseStudy) {
  const url = absoluteUrl(casePath(c.slug));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: c.h1,
        alternativeHeadline: c.headline,
        description: c.summary,
        image: absoluteUrl(c.image),
        url,
        mainEntityOfPage: url,
        articleSection: 'Case studies',
        about: [
          { '@type': 'Organization', name: c.name },
          { '@type': 'Thing', name: c.industry },
        ],
        keywords: c.services.map((k) => SERVICE_NAMES[k]),
        author: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl },
        publisher: {
          '@type': 'Organization',
          name: siteConfig.siteName,
          logo: { '@type': 'ImageObject', url: absoluteUrl(siteConfig.logo) },
        },
        isPartOf: { '@type': 'WebSite', name: siteConfig.siteName, url: siteConfig.siteUrl },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Case studies', path: CASE_STUDIES_PATH },
        { name: c.name, path: casePath(c.slug) },
      ]),
    ],
  };
}
