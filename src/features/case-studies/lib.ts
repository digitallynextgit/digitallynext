import { caseStudies } from './data';
import type { CaseStudy, CaseStudyCardData } from './types';

export function getAllCaseStudies(): readonly CaseStudy[] {
  return caseStudies;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getCaseStudySlugs(): string[] {
  return caseStudies.map((c) => c.slug);
}

export function toCardData(c: CaseStudy): CaseStudyCardData {
  return {
    slug: c.slug,
    name: c.name,
    industry: c.industry,
    region: c.region,
    filter: c.filter,
    headline: c.headline,
    summary: c.summary,
    image: c.image,
    alt: c.alt,
  };
}

/** Three other case studies, same industry first, then the rest in listing order. */
export function getRelatedCaseStudies(c: CaseStudy, count = 3): CaseStudy[] {
  const others = caseStudies.filter((x) => x.slug !== c.slug);
  return [...others.filter((x) => x.filter === c.filter), ...others.filter((x) => x.filter !== c.filter)].slice(
    0,
    count
  );
}

/** The next case study in listing order, wrapping round to the first. */
export function getNextCaseStudy(c: CaseStudy): CaseStudy {
  const index = caseStudies.findIndex((x) => x.slug === c.slug);
  return caseStudies[(index + 1) % caseStudies.length] ?? c;
}

/** Industry filter values in first-seen order. */
export function getIndustryFilters(): string[] {
  return [...new Set(caseStudies.map((c) => c.filter))];
}

/** Splits "Client: Descriptive title" so the client part can be styled separately. */
export function splitH1(c: CaseStudy): { lead: string; rest: string } {
  const at = c.h1.indexOf(': ');
  if (at === -1) return { lead: '', rest: c.h1 };
  return { lead: c.h1.slice(0, at), rest: c.h1.slice(at + 2) };
}
