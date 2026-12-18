import type { ReactNode } from 'react';

export type Market = {
  country: string;
  city: string;
  timeZone: string;
  /** City position, for the hero globe. */
  lat: number;
  lon: number;
};

export type OwnedBrand = {
  name: string;
  description: string;
  image: string;
  /** CSS object-position for the photo, when the subject is off-centre. */
  imagePosition?: string;
  /** White single-colour brand logo, set on the photo. Leave empty until the brand supplies one. */
  logo?: { src: string; width: number; height: number };
  /** Leave empty until the brand's approved link is supplied. */
  href?: string;
};

/** `position` is the CSS object-position used when the photo is cropped to its frame. */
export type WwhImage = { src: string; alt: string; position?: string };

export type WwhBlock = {
  index: string;
  /** The key word, highlighted in red serif italic: "What". */
  title: string;
  /** The rest of the one-line title, in the display face: "we offer." */
  accent: string;
  copy: string;
  href: string;
  /** The large photo the chapter is built around. */
  main: WwhImage;
  /** Smaller matted photos laid over the main one: first bottom-outer, second top-inner. */
  cards: WwhImage[];
};

/**
 * `logo` is the live site's full-colour logo, trimmed, in an on-dark version: only its near-black
 * and navy lettering is lightened to cream so it reads on the ink; the brand colours are kept.
 */
export type Alliance = { name: string; logo: { src: string; width: number; height: number } };

/** One recognition. Fill only from verified details: exact name, awarding body and year. */
export type Award = {
  body: string;
  title: string;
  edition: string;
  /** One line beside the badge. The badge already shows the award's name, so do not repeat it here. */
  summary: string;
  /** The official award badge, on a transparent background. */
  badge: { src: string; width: number; height: number; alt: string };
};
export type ClientLogo = {
  name: string;
  logo: string;
  /** The file's pixel size: its shape decides how tall the logo is drawn. */
  width: number;
  height: number;
  /** Extra size for thin line-art marks that look small next to solid ones at the same size. */
  optical?: number;
};

export type NextStep = {
  /** The step's letter in N-E-X-T. It must appear in the title, which is shown with it picked out. */
  letter: string;
  title: string;
  summary: string;
  /** The brief's technical details, one item each. */
  details: string[];
  /** A transparent 3D glass object, drawn over the dark card. */
  icon: { src: string; width: number; height: number };
};

/** One card of the homepage case deck. Cards name the industry, never the client. */
export type CaseStudyRow = {
  client: string;
  /** The client's mark for the dark card, drawn by the case-studies feature. */
  brand: ReactNode;
  industry: string;
  services: string;
  /**
   * Only client-approved, verified figures, the headline one first. A scope figure keeps its
   * qualifier in the label, so it never reads as a campaign result. Omit to lead with the services.
   */
  stats?: { value: string; label: string }[];
  image?: string;
  /** CSS object-position for the photo, when the subject is off-centre. */
  imagePosition?: string;
  href: string;
};

export type FaqItem = { question: string; answer: string };

/** A caption card that overlaps the bottom edge of a culture photo. */
export type CultureCaption = { text: string; tone: 'ink' | 'red' | 'white' | 'teal' };

export type CulturePhoto = {
  src: string;
  alt: string;
  /** `tall` is 319 × 398 in the design, `short` 319 × 239. */
  shape: 'tall' | 'short';
  caption?: CultureCaption;
};

export type CultureValue = {
  /** The title in two parts: `accent` is set in red serif italic on its own line. */
  lead: string;
  accent: string;
  body: string;
};
