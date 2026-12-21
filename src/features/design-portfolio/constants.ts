import type { FaqItem } from '@/components/site/faq-list';
import type { GlobalPillar, PortfolioFilter, PortfolioSite, StackItem, Team } from './types';

/*
 * Copy and projects from the live design portfolio page (src/app/design-portfolio). Nothing here
 * is new: wording is trimmed to fit the redesign, never invented.
 */

export const PORTFOLIO_HERO = { lead: 'Design', accent: 'Portfolio.' };

/** Team photos for the hero's drifting wall, in a different order from the other pages. */
export const HERO_WALL = [
  '/careers/c8.webp',
  '/careers/c2.webp',
  '/figma/careers/careers-workhere.webp',
  '/careers/c10.webp',
  '/careers/c5.webp',
  '/careers/c1.webp',
  '/careers/c11.webp',
  '/figma/careers/careers-team.webp',
  '/careers/c4.webp',
  '/careers/c6.webp',
  '/careers/c9.webp',
  '/careers/c3.webp',
].map((src) => ({ src }));

export const INTRO = {
  lead: 'Websites that mean',
  accent: 'business.',
  body: 'A website design and development agency in India, building for brands across the USA, Canada, Australia, and beyond. Every website starts with understanding your world, and ends with something your audience remembers.',
  primary: 'Book a free 30-min call',
  secondary: 'See our work',
};

export const STATS = [
  { value: '50', plus: true, label: 'Websites delivered' },
  { value: '6', plus: false, label: 'Industries served' },
  { value: '3', plus: false, label: 'Platforms: WordPress, Shopify, Next.js' },
  { value: '10', plus: true, label: 'Years of web experience' },
];

export const WORK = {
  lead: 'Explore our',
  accent: 'websites.',
  body: 'Our website design and development work across industries, business models and platforms, from WordPress and Shopify to custom Next.js builds. Filter by what matters to you.',
};

export const FILTERS: { key: PortfolioFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'technology', label: 'Technology' },
  { key: 'fashion', label: 'Fashion & Apparel' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'food', label: 'Food & Beverage' },
  { key: 'home', label: 'Home & Lifestyle' },
  { key: 'social', label: 'Social Sector' },
  { key: 'b2b', label: 'B2B' },
  { key: 'd2c', label: 'D2C' },
  { key: 'wordpress', label: 'WordPress' },
  { key: 'shopify', label: 'Shopify' },
  { key: 'nextjs', label: 'Next.js' },
];

/**
 * The sites, with any that is offline last. Screenshots are 1280x800 captures of each live home
 * page (mShots answers 403, so local files are the reliable source). A site without `screenshot`
 * shows a live capture from mShots; `iframe` sites (ones that allow framing, and are listed in the
 * CSP frame-src in next.config.ts) show the live page instead.
 */
export const SITES: PortfolioSite[] = [
  {
    name: 'Advent Global',
    url: 'adventglobal.com',
    href: 'https://adventglobal.com',
    platform: 'WordPress',
    tags: ['Technology', 'B2B', 'IT Services'],
    categories: ['technology', 'b2b', 'wordpress'],
    screenshot: '/portfolio/advent-global-preview.png',
    summary:
      'A complete brand revamp and custom WordPress website for a 30-year legacy IT services company - parallax animations, enterprise-grade design, and a conversion-friendly architecture built to attract global B2B clients.',
    result:
      'Shortly after launch, this professionally redesigned WordPress website helped the company onboard a landmark enterprise client - proof that world-class web design drives real business outcomes for IT firms in international markets.',
  },
  {
    name: 'House of Nandini',
    url: 'houseofnandini.com',
    href: 'https://houseofnandini.com',
    platform: 'Shopify',
    tags: ['Fashion & Apparel', 'D2C', 'Heritage'],
    categories: ['fashion', 'd2c', 'shopify'],
    screenshot: '/portfolio/house-of-nandini-preview.webp',
    summary:
      "A beautifully crafted Shopify store that captures the soul of Lucknow's chikankari artisan tradition - merging heritage ethnic fashion with modern D2C e-commerce, built for women who appreciate craft as much as design.",
    result:
      "Launched at a physical inauguration event attended by prominent TV anchor Ms. Richa Anirudh Thatte, who publicly praised the store's authentic cultural identity - creating immediate brand credibility.",
  },
  {
    name: 'Talentifix',
    url: 'talentifix.com',
    href: 'https://talentifix.com',
    platform: 'Next.js',
    tags: ['Technology', 'B2B', 'Staffing'],
    categories: ['technology', 'b2b', 'nextjs'],
    screenshot: '/portfolio/talentifix-preview.webp',
    summary:
      'A custom-coded Next.js website that brought fresh, new-generation energy to the IT staffing industry - bold UI/UX design that broke every convention in a space known for dull, corporate web presence.',
    result: 'Went live in just 4 weeks. Has been driving high organic traffic since launch.',
  },
  {
    name: 'NeoTech World Lab',
    url: 'neotechworldlab.com',
    href: 'https://neotechworldlab.com',
    platform: 'Next.js',
    tags: ['Healthcare', 'B2B & B2C', 'Life Sciences'],
    categories: ['healthcare', 'b2b', 'nextjs'],
    screenshot: '/portfolio/neotech-preview.webp',
    summary:
      'A credibility-first Next.js website for a genetic testing lab serving both individual consumers and institutional clients - designed to make complex science feel clear, trustworthy, and accessible.',
    result: 'Successfully bridges a highly technical healthcare offering with everyday consumer accessibility.',
  },
  {
    name: 'Khaleej',
    url: 'khaleej.in',
    href: 'https://khaleej.in',
    platform: 'Shopify',
    tags: ['Fashion & Apparel', 'D2C', 'Luxury'],
    categories: ['fashion', 'd2c', 'shopify'],
    screenshot: '/portfolio/khaleej-preview.webp',
    summary:
      "A high-performance Shopify store for a luxury women's fashion brand - deeply optimised product pages, seamless mobile-first experience, and a conversion-focused design built to turn browsers into buyers.",
    result:
      "Achieved 5X ROAS within the first month - generated enough revenue to cover the entire year's business targets.",
  },
  {
    name: 'Mauli',
    url: 'mauli.co',
    href: 'https://mauli.co',
    platform: 'Shopify',
    tags: ['Fashion & Apparel', 'D2C', 'Luxury'],
    categories: ['fashion', 'd2c', 'shopify'],
    screenshot: '/portfolio/mauli-preview.webp',
    summary:
      "A refined, minimal Shopify e-commerce store for a premium cashmere women's brand - where every design decision is as intentional as the product itself, built to convert high-intent D2C shoppers.",
    result:
      "Achieved 4X ROAS within 2 months - generated revenues that covered the brand's entire annual business targets.",
  },
  {
    name: 'Sanjivani Edge',
    url: 'sanjivaniedge.com',
    href: 'https://sanjivaniedge.com',
    platform: 'Next.js',
    tags: ['Technology', 'B2B', 'Enterprise'],
    categories: ['technology', 'b2b', 'nextjs'],
    screenshot: '/portfolio/sanjivani-edge-preview.webp',
    summary:
      'A sharp, professional Next.js website for a technology edge solutions company - clean architecture, precise messaging, and a design built to convert the right enterprise visitors into qualified business conversations.',
    result:
      'Positioned Sanjivani Edge as a credible technology partner for enterprise clients across India and international markets.',
  },
  {
    name: 'Opinova Foundation',
    url: 'opinovafoundation.com',
    href: 'https://opinovafoundation.com',
    platform: 'Next.js',
    tags: ['Social Sector', 'Non-Profit'],
    categories: ['social', 'nextjs'],
    screenshot: '/portfolio/opinova-preview.webp',
    summary:
      'A purpose-driven Next.js website for a non-profit foundation focused on community empowerment - designed with the same strategic care and creative depth we bring to every commercial website development project.',
    result:
      'Gave Opinova Foundation a dignified, professional digital home that elevated their credibility with donors, grant bodies, and the communities they serve.',
  },
  {
    name: 'Hard2Soft',
    url: 'h2s.co.in',
    href: 'https://h2s.co.in',
    platform: 'Shopify',
    tags: ['Home & Lifestyle', 'D2C'],
    categories: ['home', 'd2c', 'shopify'],
    screenshot: '/portfolio/h2s-preview.webp',
    summary:
      'A clean, conversion-focused Shopify store for a D2C home water softener brand - making a technical product feel simple, trustworthy, and easy to buy for everyday consumers across India.',
    result:
      'Successfully simplified a technical home lifestyle product for D2C consumers, driving online sales directly to end users.',
  },
  {
    name: 'Gajna Overseas',
    url: 'gajnaoverseas.com',
    href: 'https://gajnaoverseas.com',
    platform: 'Next.js',
    tags: ['Food & Beverage', 'B2B', 'Export'],
    categories: ['food', 'b2b', 'nextjs'],
    // gajnaoverseas.com answered with Vercel’s DEPLOYMENT_NOT_FOUND on 2026-12-18, so the card shows
    // the name panel instead of a 404. Put back `iframe: true` once the site is live again.
    offline: true,
    summary:
      'A warm, brand-forward Next.js website for an Indian specialty coffee exporter - crafted to open doors in the USA, Europe, and Middle East by telling the authentic story behind every bean.',
    result:
      'Gave Gajna Overseas a credible, export-ready digital presence that speaks directly to international buyers.',
  },
];

export const STACK = {
  lead: 'Our tech',
  accent: 'stack.',
  body: 'We build professional websites on the world’s most trusted platforms, from WordPress and Shopify to custom Next.js and React.js development.',
  items: [
    { name: 'WordPress', note: 'CMS & Themes', color: '#21759B', logo: 'wordpress' },
    { name: 'Shopify', note: 'E-Commerce', color: '#96BF48', logo: 'shopify' },
    { name: 'Next.js', note: 'React Framework', color: '#0B0B0B', logo: 'nextjs' },
    { name: 'React.js', note: 'UI Library', color: '#61DAFB', logo: 'react' },
    { name: 'Custom Code', note: 'Bespoke Development', color: '#ED2226', logo: 'code' },
  ] satisfies StackItem[],
};

export const PROCESS = {
  lead: 'How we',
  accent: 'build.',
  body: 'From brief to handover: a structured 11-step website development process that covers strategy, design, content, SEO, AEO readiness, and go-live.',
  steps: [
    { title: 'Understand', body: 'Business requirements, stakeholders & expectations.' },
    {
      title: 'Study, Research & Benchmark',
      body: 'Competitor analysis, reference websites & new tech relevant to your project.',
    },
    { title: 'Prepare', body: 'User & visitor journey mapping - for prospects, existing clients & partners.' },
    { title: 'Finalise Structure', body: 'Sitemap, domain name & hosting subscriptions.' },
    { title: 'Content Creation', body: 'Conversion-centric, SEO & AEO friendly content written for real users.' },
    {
      title: 'Visuals',
      body: 'Banners & creatives for WordPress/Shopify OR UI/UX framework & wireframes for coded websites.',
    },
    {
      title: 'Development',
      body: 'Custom coding, theme & template customisation, platform configuration, API & plugin integration.',
    },
    {
      title: 'Quality & Optimisation',
      body: 'Mobile optimisation, speed & performance testing, cross-browser testing.',
    },
    {
      title: 'Analytics, On-Page SEO & UAT',
      body: 'Google Analytics integration, on-page SEO initiated & user acceptance testing.',
    },
    { title: 'Go Live & Training', body: 'Formal launch + hands-on training session for your team.' },
    {
      title: 'Handover',
      body: 'Official handover of the website with full documentation. Your site. Your ownership. Completely.',
    },
  ],
};

export const TEAMS = {
  lead: 'The teams behind',
  accent: 'your website.',
  body: 'Every project is a collaboration across six specialist teams.',
  items: [
    { key: 'brand', name: 'Brand & Strategy', note: 'Foundation of every project' },
    { key: 'content', name: 'Marketing Content Management', note: 'Words that convert' },
    { key: 'visual', name: 'Visual Impact Management', note: 'Design that stops scrollers' },
    { key: 'essentials', name: 'Web Essentials Management', note: 'The technical backbone' },
    { key: 'seo', name: 'Organic Search (SEO)', note: 'Ranking that sticks' },
    { key: 'ai', name: 'AI Search Readiness', note: 'Built for the ChatGPT & Perplexity era' },
  ] satisfies Team[],
};

export const GLOBAL = {
  lead: 'Built for global. Delivered with',
  accent: 'structure.',
  body: 'New York, Toronto, Sydney or Dubai: the same predictable, transparent delivery.',
  cta: 'See how we work',
  pillars: [
    { key: 'owner', title: 'One point of contact', body: 'One owner. No tickets, no dropped balls.' },
    { key: 'timezone', title: 'Your timezone', body: 'Every call in your business hours.' },
    { key: 'delivery', title: 'Structured delivery', body: 'Fixed milestones. Fortnightly reports.' },
  ] satisfies GlobalPillar[],
  /** The cities named in the body copy; the timezone card cycles through them. */
  clocks: [
    { city: 'New York', timeZone: 'America/New_York' },
    { city: 'Toronto', timeZone: 'America/Toronto' },
    { city: 'Sydney', timeZone: 'Australia/Sydney' },
    { city: 'Dubai', timeZone: 'Asia/Dubai' },
  ],
  /** The example call on the timezone card: 10:00 in the client's city, shown against our time. */
  call: { hour: 10, home: { city: 'New Delhi', timeZone: 'Asia/Kolkata', code: 'in' } },
  /** Milestones on the delivery track: stages from the build process above. */
  milestones: ['Structure', 'Visuals', 'Development', 'Go Live'],
  countries: {
    lead: 'Countries we have',
    accent: 'served.',
    /** Where the arcs start: home. */
    hub: { code: 'in', name: 'New Delhi' },
    /** West to east, so the arcs fan out in map order. */
    list: [
      { code: 'us', name: 'United States' },
      { code: 'ca', name: 'Canada' },
      { code: 'gb', name: 'United Kingdom' },
      { code: 'nl', name: 'Netherlands' },
      { code: 'de', name: 'Germany' },
      { code: 'sa', name: 'Saudi Arabia' },
      { code: 'bh', name: 'Bahrain' },
      { code: 'ae', name: 'UAE' },
      { code: 'sg', name: 'Singapore' },
      { code: 'au', name: 'Australia' },
      { code: 'nz', name: 'New Zealand' },
    ],
  },
};

export const FAQ = {
  lead: 'Everything you want to',
  accent: 'know.',
  body: 'Common questions from our clients in India, the USA, Canada, Australia, and beyond, before they start their website project with us.',
  items: [
    {
      question: 'How long does it take to build a website with Digitally Next?',
      answer:
        "Timelines depend on the scope and complexity of the project. A standard WordPress or Shopify website development project typically goes live in 4 to 6 weeks. Custom coded websites on Next.js or React.js may take 8 to 12 weeks. We always agree on a fixed timeline before the project begins - and we stick to it. Our clients in the USA, Canada, and Australia consistently note that our structured delivery process removes the uncertainty they've experienced with other agencies.",
    },
    {
      question: 'What platforms do you build websites on?',
      answer:
        "We build on WordPress, Shopify, Next.js, and React.js, as well as fully custom coded solutions depending on your business needs. As a website design and development agency in India with 10+ years of experience, our team recommends the right platform based on your goals, target audience, budget, and long-term scalability - whether you're a D2C brand in the USA or a B2B enterprise in the Middle East.",
    },
    {
      question: 'Do you work with clients based in the USA, Canada, Australia, and other countries?',
      answer:
        'Yes - we are an India-based web design agency actively working with international clients across the USA, Canada, Australia, New Zealand, the Middle East, and Europe. We have structured global servicing frameworks including dedicated points of contact, timezone-aligned calls, and fortnightly progress reports. Distance has never been a barrier to delivering world-class website development.',
    },
    {
      question: 'Is the website built with SEO and AEO in mind?',
      answer:
        'Absolutely. Every website we build includes on-page SEO as a standard part of our 11-step process - from meta titles and descriptions to structured content, fast loading speeds, and mobile-first optimisation. We also ensure the website is AEO (Answer Engine Optimisation) and GEO (Generative Engine Optimisation) ready, so it has the best chance of being featured in AI-powered search results on platforms like Google AI Overviews, ChatGPT, and Perplexity.',
    },
    {
      question: 'What is included in the website handover?',
      answer:
        "Every website we deliver - whether it's a WordPress site, Shopify store, or custom Next.js build - comes with a hands-on training session for your team, full documentation, and an official handover. We also offer post-handover support and maintenance packages for clients who want continued assistance after go-live.",
    },
    {
      question: 'Can you handle both design and development, or do we need to bring our own designer?',
      answer:
        'We handle everything in-house - brand strategy, content writing, UI/UX design, and website development. You bring your vision and business goals. Our six specialist teams take care of the rest, end to end. This is what makes Digitally Next different from a typical web development agency - we are a full-service creative and technical partner.',
    },
    {
      question: 'What makes Digitally Next different from other web development agencies in India?',
      answer:
        "We don't just build websites - we build digital business assets. Every project goes through a structured 11-step process covering research, user journey mapping, content strategy, visual design, development, quality optimisation, and handover. With 10+ years of experience, 50+ websites delivered across 6 industries, and clients in the USA, Canada, Australia, Middle East, and India - we bring both creative depth and strategic thinking to every project we take on.",
    },
  ] satisfies FaqItem[],
};
