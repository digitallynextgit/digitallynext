/**
 * The article pages have not been redesigned yet, so posts open on the old-design /blog/<slug>
 * page. When the redesign gets its own post page, move it to src/app/(site)/blog/[slug].
 */
export function postHref(slug: string): string {
  return `/blog/${slug}`;
}

/** Posts listed per topic in the search palette before "showing 3 of N". */
export const SEARCH_PER_TOPIC = 3;
