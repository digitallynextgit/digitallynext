import type { Belief, Leader } from './types';

/*
 * Copy from the About page content brief (DN_About_Page_Content_Brief.docx). The brief marks some of
 * it as draft, to be confirmed before the page goes live:
 * - Our story: a draft from DN's stated roots, not a verified account of its founding.
 * - Founders' vision: first-person drafts for the founders to refine and approve. They are shown
 *   as the company's view and attributed to no one until a founder approves their own words.
 * - Leadership: names and designations from the internal 2026–2027 portfolio. Founding status,
 *   current designations, photos and profile links are still to be confirmed.
 */

export const ABOUT_HERO = { lead: 'About', accent: 'Us.' };

/** Team photos for the hero's drifting wall. */
export const HERO_WALL = [
  '/figma/careers/careers-team.webp',
  '/careers/c1.webp',
  '/careers/c7.webp',
  '/careers/c3.webp',
  '/figma/careers/careers-workhere.webp',
  '/careers/c5.webp',
  '/careers/c9.webp',
  '/careers/c2.webp',
  '/careers/c8.webp',
  '/careers/c4.webp',
  '/careers/c6.webp',
  '/careers/c11.webp',
].map((src) => ({ src }));

/**
 * The hero copy of the brief (§01): its line, with "market" struck through for "build", and its
 * one-sentence description. The two ribbons under it carry what DN connects and what it helps
 * businesses do, in the brief's own words.
 */
export const MANIFESTO = {
  lead: 'We don’t just',
  struck: 'market',
  rest: 'brands.',
  accent: 'We build them.',
  line: 'A global marketing and business-building group.',
  connects: ['Strategy', 'Creativity', 'AI', 'Data', 'Technology'],
  outcomes: ['Build brands', 'Enter markets', 'Create demand', 'Drive measurable growth'],
};

export const ABOUT_STORY = {
  lead: 'From digital marketing',
  accent: 'to building businesses.',
  /**
   * The draft story (brief §02) as three short steps, from DN's roots to today, each with a current
   * photo of the team until early DN photographs are supplied.
   */
  steps: [
    {
      text: 'Digital & social media marketing',
      photo: { src: '/careers/c1.webp', alt: 'The Digitally Next team at work around the meeting table' },
    },
    {
      text: 'Brand, creative, technology & AI',
      photo: { src: '/careers/c7.webp', alt: 'The team in front of the superhero mural at the office' },
    },
    {
      text: 'Ventures of our own',
      photo: { src: '/careers/c3.webp', alt: 'The team together against the red wall at the office' },
    },
  ],
};

/**
 * The brief's four draft answers (§03), each cut to the belief and one supporting line, in the
 * order of its questions: growth, AI, how DN adapts, campaigns. Unattributed until a founder
 * approves their own words.
 */
export const BELIEFS: Belief[] = [
  {
    icon: 'growth',
    title: 'Growth shows up in the business.',
    body: 'Not just on a dashboard. We begin with the business problem, not a channel or a campaign.',
  },
  {
    icon: 'people',
    title: 'With AI, people matter more.',
    body: 'Human judgment, cultural understanding and original thinking will matter even more.',
  },
  {
    icon: 'ai',
    title: 'AI where it improves the work.',
    body: 'Not simply because it is available. Our people stay responsible for strategy, creative and quality.',
  },
  {
    icon: 'target',
    title: 'Success goes beyond the click.',
    body: 'The right audience, offer and message on the right channels, then we learn and improve the next decision.',
  },
];

/**
 * Add each person's approved profiles to `links`, e.g.
 * `links: [{ kind: 'linkedin', href: 'https://www.linkedin.com/in/…' }, { kind: 'portfolio', href: 'https://…' }]`.
 * Square photos go in `public/about/leaders/` and are set via `photo`.
 */
export const LEADERS: Leader[] = [
  {
    name: 'Deepak Goel',
    role: 'Group CEO',
    photo: { src: '/about/leaders/deepak-goel.webp', alt: 'Portrait of Deepak Goel, Group CEO' },
    links: [],
  },
  {
    name: 'Manpreet Jangra',
    role: 'COO',
    photo: { src: '/about/leaders/manpreet-jangra.webp', alt: 'Portrait of Manpreet Jangra, COO' },
    links: [],
  },
];

export const TEAM = {
  lead: 'Different minds.',
  accent: 'One direction.',
  photo: { src: '/figma/careers/careers-workhere.webp', alt: 'The Digitally Next team together at the office' },
};
