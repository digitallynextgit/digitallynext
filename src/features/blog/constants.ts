/**
 * The article pages have not been redesigned yet, so posts open on the live /blog/<slug> page.
 * When /new/blog/[slug] exists, return `sitePath(`/blog/${slug}`)` from '@/config/site' instead.
 */
export function postHref(slug: string): string {
  return `/blog/${slug}`;
}

/** Posts listed per topic in the search palette before "showing 3 of N". */
export const SEARCH_PER_TOPIC = 3;
