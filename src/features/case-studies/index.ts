// Public API of the case-studies feature. Import from '@/features/case-studies' only.
export type { CaseStudy, CaseStudyCardData, ServiceKey } from './types';
export { SERVICE_NAMES } from './constants';
export { getAllCaseStudies, getCaseStudy, getCaseStudySlugs, getNextCaseStudy, getRelatedCaseStudies } from './lib';
export { caseStudiesListingJsonLd, caseStudiesListingMetadata, caseStudyJsonLd, caseStudyMetadata } from './seo';
export { CaseStudiesIndex } from './components/CaseStudiesIndex';
export { CaseStudyArticle } from './components/CaseStudyArticle';
// 2026 redesign (previewed under /new/case-studies).
export { CaseStudiesPage } from './components/case-studies-page';
export { CaseStudyPage } from './components/case-study-page';
export { CaseBrand } from './components/case-brand';
export { getCaseSummary } from './brief';
export type { CaseLogo, CaseStat, CaseSummary } from './brief';
