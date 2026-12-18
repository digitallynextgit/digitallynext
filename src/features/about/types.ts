/** One of the founders' beliefs about growth (About brief §03): the belief, a line on it, its icon. */
export type Belief = { icon: 'growth' | 'people' | 'ai' | 'target'; title: string; body: string };

/** A member of the leadership grid (About brief §04). */
export type Leader = {
  name: string;
  role: string;
  /** One original professional photograph. Until it is supplied, the card shows the initials. */
  photo?: { src: string; alt: string };
  /** The person's approved profiles, shown as icon links under the designation. Only set links render. */
  links?: LeaderLink[];
};

/** One of a leader's public profiles. `kind` picks the icon and the accessible label. */
export type LeaderLink = {
  kind: 'linkedin' | 'portfolio' | 'website' | 'x' | 'instagram' | 'youtube' | 'email';
  /** Full URL, or a `mailto:` address for `email`. */
  href: string;
};
