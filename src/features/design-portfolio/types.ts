export type PortfolioFilter =
  | 'all'
  | 'technology'
  | 'fashion'
  | 'healthcare'
  | 'food'
  | 'home'
  | 'social'
  | 'b2b'
  | 'd2c'
  | 'wordpress'
  | 'shopify'
  | 'nextjs';

export type PortfolioSite = {
  name: string;
  /** Shown without the protocol, e.g. "adventglobal.com". */
  url: string;
  href: string;
  platform: string;
  tags: string[];
  categories: Exclude<PortfolioFilter, 'all'>[];
  /** A local screenshot; without one the card shows a live capture. */
  screenshot?: string;
  /** Show the live page in a frame (only for sites that allow framing). */
  iframe?: boolean;
  /** The site is down: show only the name panel, never a capture of an error page. */
  offline?: boolean;
  summary: string;
  result: string;
};

/** Which mark a tech stack card shows: the platform's own logo, or a code glyph for custom work. */
export type StackLogoKey = 'wordpress' | 'shopify' | 'nextjs' | 'react' | 'code';

export type StackItem = { name: string; note: string; color: string; logo: StackLogoKey };

/** A working promise in the global section; `key` picks the small visual drawn beside it. */
export type GlobalPillar = { key: 'owner' | 'timezone' | 'delivery'; title: string; body: string };

/** A specialist team; `key` names the part of the website mock it lights up. */
export type Team = {
  key: 'brand' | 'content' | 'visual' | 'essentials' | 'seo' | 'ai';
  name: string;
  note: string;
};
