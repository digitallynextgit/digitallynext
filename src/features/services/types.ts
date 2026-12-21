import type { ServiceSlug } from '@/types/site';

export type { ServiceSlug };

/** A heading set in display type with its closing words in the red serif italic. */
export type Heading = { lead: string; accent: string };

/** A buyer's situation and the direction DN takes it in (section 02). */
export type ServiceNeed = { problem: string; answer: string };

/** One capability of the service (section 03). */
export type ServiceCapability = {
  name: string;
  /** One-line benefit, set in the serif. */
  line: string;
  deliverables: string[];
};

/** One example of the work (section 05). */
export type ServiceWork = {
  name: string;
  /** Sector and the kind of work, from the brief. */
  context: string;
  body: string;
  visual:
    | {
        kind: 'photo';
        src: string;
        alt: string;
        /** An honest label on the picture: a caption for a real photo, or "Concept imagery". */
        tag: string;
        position?: string;
      }
    | { kind: 'site'; src: string; alt: string; url: string; tag: string }
    | { kind: 'workflow'; tag: string }
    | { kind: 'type'; tag: string };
  /** Where the card links: a case study, or another page that shows the work. */
  link?: { label: string; href: string };
};

/** A measurement category (section 06). No numbers: the briefs forbid invented figures. */
export type ServiceMeasure = { name: string; text: string };

export type FaqItem = { question: string; answer: string };

/** Which coded composition the hero shows beside the headline. */
export type HeroVisual = 'brand' | 'paid' | 'media' | 'web' | 'ai';

/** Everything on one service page, in page order. Copy is the DN service-page brief, verbatim. */
export type ServicePageContent = {
  slug: ServiceSlug;
  /** Short name for tight spots (tabs, index rows). */
  short: string;
  hero: { title: Heading; promise: string; tagline: [string, string, string]; visual: HeroVisual };
  needs: { title: Heading; items: ServiceNeed[] };
  capabilities: { title: Heading; items: ServiceCapability[] };
  /**
   * This service's N, E, X and T, from its brief. Not shown: the pages carry the homepage's NEXT
   * Model section as it is.
   */
  process: { title: Heading; stages: [string, string, string, string] };
  work: { title: Heading; items: ServiceWork[] };
  measures: { title: Heading; items: ServiceMeasure[] };
  faqs: FaqItem[];
  enquiry: { title: Heading; line: string };
  meta: { title: string; description: string };
};
