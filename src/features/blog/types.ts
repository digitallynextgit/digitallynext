/** A Sanity category, as the blog's topic filter shows it. `count`: visible posts in it. */
export type BlogTopic = {
  id: string;
  title: string;
  /** URL form of the title, for `?tag=` (see `slugifyTag`). */
  slug: string;
  count: number;
};

/** One post, shaped on the server for the index: no Sanity objects reach the browser. */
export type BlogPostSummary = {
  id: string;
  title: string;
  href: string;
  excerpt: string | null;
  /** ISO date-time, for `<time dateTime>`. */
  publishedAt: string | null;
  /** The date as readers see it: "Dec 15, 2026". */
  dateLabel: string | null;
  /** Minutes. */
  readTime: number | null;
  author: string | null;
  /** Ticked "Featured Post" in Sanity. */
  featured: boolean;
  topics: Omit<BlogTopic, 'count'>[];
  image: { src: string; alt: string } | null;
};

export type BlogIndexData = { posts: BlogPostSummary[]; topics: BlogTopic[] };
