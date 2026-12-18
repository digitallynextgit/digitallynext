export type ServiceKey =
  | 'brand-strategy'
  | 'content-marketing'
  | 'performance-marketing-seo'
  | 'web-development'
  | 'ai-enablement';

export type CaseStudy = {
  slug: string;
  /** Client name. */
  name: string;
  logo?: string;
  industry: string;
  category: string;
  region: string;
  /** Industry bucket used by the listing filter. */
  filter: string;
  /** Search-facing page heading: "<Client>: <descriptive title>". */
  h1: string;
  summary: string;
  challenge: string;
  work: string;
  result: string;
  shortResult: string;
  services: readonly ServiceKey[];
  /** Public path of the image (4:3 WebP): concept imagery unless `imageCaption` says otherwise. */
  image: string;
  alt: string;
  /** Caption for a real photo of the work. Without one the image is labelled concept imagery. */
  imageCaption?: string;
  /** CSS object-position, when the subject sits off-centre. */
  imagePosition?: string;
  /** Short display headline. */
  headline: string;
  scope: string;
  objective: string;
  highlight: string;
  highlightLabel: string;
  qualifier: string;
  overview: string;
  /** `<title>` for the detail page. */
  metaTitle: string;
};

/** The subset of a case study a listing card needs (keeps the client bundle small). */
export type CaseStudyCardData = Pick<
  CaseStudy,
  'slug' | 'name' | 'industry' | 'region' | 'filter' | 'headline' | 'summary' | 'image' | 'alt'
>;
