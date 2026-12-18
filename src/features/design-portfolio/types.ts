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
