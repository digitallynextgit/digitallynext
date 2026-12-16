import type {
  Alliance,
  Award,
  CaseStudyRow,
  ClientLogo,
  CulturePhoto,
  CultureValue,
  FaqItem,
  Market,
  NavItem,
  NextStep,
  OwnedBrand,
  Service,
  WwhBlock,
} from './types';

export const CONTACT = {
  email: 'contact@digitallynext.com',
  phone: '+91 98104 09943',
  phoneHref: 'tel:+919810409943',
} as const;

/** The dedicated NEXT Model page is not built yet; point this at it once it exists. */
export const NEXT_MODEL_HREF = '#next-model';
export const CONTACT_HREF = '/contact';

/** Header menu, in the order the client set. Services and Company open dropdown panels. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services', menu: 'services' },
  { label: 'Portfolio', href: '/design-portfolio' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'Company', href: '#about', menu: 'company' },
];

/** The Company dropdown. Each line reuses copy already on the site. */
export const COMPANY_LINKS: NavItem[] = [
  { label: 'About', href: '#about', description: 'Global marketing partners' },
  { label: 'Careers', href: '/careers', description: 'Life at Digitally Next' },
  { label: 'Contact', href: CONTACT_HREF, description: 'Let’s Talk Growth' },
];

/** Reference cities show local time, not office locations (brief §02). India leads. */
export const MARKETS: Market[] = [
  { country: 'India', city: 'New Delhi', timeZone: 'Asia/Kolkata', lat: 28.6139, lon: 77.209 },
  {
    country: 'USA',
    city: 'New York',
    timeZone: 'America/New_York',
    lat: 40.7128,
    lon: -74.006,
  },
  {
    country: 'UK',
    city: 'London',
    timeZone: 'Europe/London',
    lat: 51.5074,
    lon: -0.1278,
  },
  {
    country: 'Israel',
    city: 'Tel Aviv',
    timeZone: 'Asia/Jerusalem',
    lat: 32.0853,
    lon: 34.7818,
  },
  {
    country: 'Italy',
    city: 'Rome',
    timeZone: 'Europe/Rome',
    lat: 41.9028,
    lon: 12.4964,
  },
  {
    country: 'France',
    city: 'Paris',
    timeZone: 'Europe/Paris',
    lat: 48.8566,
    lon: 2.3522,
  },
  {
    country: 'Australia',
    city: 'Sydney',
    timeZone: 'Australia/Sydney',
    lat: -33.8688,
    lon: 151.2093,
  },
  {
    country: 'Canada',
    city: 'Toronto',
    timeZone: 'America/Toronto',
    lat: 43.6532,
    lon: -79.3832,
  },
  {
    country: 'Switzerland',
    city: 'Zurich',
    timeZone: 'Europe/Zurich',
    lat: 47.3769,
    lon: 8.5417,
  },
  {
    country: 'Czech Republic',
    city: 'Prague',
    timeZone: 'Europe/Prague',
    lat: 50.0755,
    lon: 14.4378,
  },
  {
    country: 'South Korea',
    city: 'Seoul',
    timeZone: 'Asia/Seoul',
    lat: 37.5665,
    lon: 126.978,
  },
  { country: 'Japan', city: 'Tokyo', timeZone: 'Asia/Tokyo', lat: 35.6762, lon: 139.6503 },
  { country: 'Russia', city: 'Moscow', timeZone: 'Europe/Moscow', lat: 55.7558, lon: 37.6173 },
  { country: 'UAE', city: 'Dubai', timeZone: 'Asia/Dubai', lat: 25.2048, lon: 55.2708 },
  {
    country: 'Singapore',
    city: 'Singapore',
    timeZone: 'Asia/Singapore',
    lat: 1.3521,
    lon: 103.8198,
  },
];

/** The hero globe's arcs start here. */
export const HUB_CITY = 'New Delhi';

/**
 * Markets labelled on the hero globe; the rest show as arc ends. Only cities on the visible face
 * of the planet can carry a label (the Americas and Australia sit beyond the horizon).
 */
export const HERO_PIN_CITIES = ['New Delhi', 'London', 'Dubai', 'Tokyo'];

export const OWNED_BRANDS: OwnedBrand[] = [
  {
    name: 'Hard2Soft (H2S)',
    description: 'Hard water conditioning solutions.',
    image: '/case/hard2soft.webp',
    logo: { src: '/homepage/logos/hard2soft-white.webp', width: 226, height: 160 },
    href: '/case-studies/hard2soft',
  },
  {
    name: 'iMET Global',
    description: 'Digital, AI and data skill development.',
    image: '/homepage/brand-imet.webp',
  },
  {
    name: 'iSoCIAL',
    description: 'Digital communities and professional networks.',
    image: '/homepage/brand-isocial-social.webp',
    imagePosition: '75% 50%',
    logo: { src: '/homepage/logos/isocial-white.webp', width: 314, height: 74 },
  },
  {
    name: 'KYG (Know Your Genes)',
    description: 'Genomics for informed health decisions.',
    image: '/homepage/brand-kyg-kit.webp',
    logo: { src: '/homepage/logos/kyg-white.webp', width: 388, height: 160 },
  },
  {
    name: 'Rudione',
    description: 'Odour neutralisation for homes and industries.',
    image: '/homepage/brand-rudione-odrkill.webp',
    logo: { src: '/homepage/logos/rudione-white.webp', width: 490, height: 160 },
  },
];

export const WWH_BLOCKS: WwhBlock[] = [
  {
    index: '01',
    title: 'What',
    accent: 'we offer.',
    copy: 'From brand strategy to digital growth.',
    href: '#services',
    main: { src: '/home/service1.webp', alt: 'A brand design desk with colour swatches and poster artwork' },
    cards: [{ src: '/home/service2.webp', alt: 'A warm-lit podcast studio set for content production' }],
  },
  {
    index: '02',
    title: 'Who',
    accent: 'we serve.',
    copy: 'Ambitious brands and businesses across markets.',
    href: '#clients',
    main: { src: '/case/cs4.webp', alt: 'A phone glowing over a city lit up at night' },
    cards: [
      { src: '/case/signia.webp', alt: 'Signia hearing aids, from a client campaign' },
      { src: '/case/advent.webp', alt: 'Advent Global brand stationery, from a client project' },
    ],
  },
  {
    index: '03',
    title: 'How',
    accent: 'we do it.',
    copy: 'Human expertise, powered by AI, data and technology.',
    href: NEXT_MODEL_HREF,
    main: {
      src: '/home/service3.webp',
      alt: 'A hand holding a phone with a live dashboard, surrounded by glowing data signals',
      position: '50% 45%',
    },
    cards: [
      {
        src: '/figma/careers/pexels-photo-265087.webp',
        alt: 'A laptop and tablet showing live analytics dashboards',
        position: '60% 50%',
      },
    ],
  },
];

export const ALLIANCES: Alliance[] = [
  { name: 'SMB Connect', logo: { src: '/homepage/logos/smb-connect-on-dark.webp', width: 313, height: 186 } },
  {
    name: 'World Association for Small and Medium Enterprises (WASME)',
    logo: { src: '/homepage/logos/wasme-on-dark.webp', width: 714, height: 231 },
  },
  { name: 'Onfinity', logo: { src: '/homepage/logos/onfinity-wordmark-on-dark.webp', width: 469, height: 117 } },
];

/** From the content brief. Add more only with the approved photo, exact name, awarding body and year. */
export const AWARD: Award = {
  body: 'CorporateLiveWire',
  title: 'Global Awards',
  edition: '2023/24',
  summary: 'Recognised among the winners of this edition.',
  badge: {
    src: '/homepage/awards/clw-global-awards-2023-24-winner.webp',
    width: 509,
    height: 600,
    alt: 'CorporateLiveWire Global Awards 2023/24 Winner badge',
  },
};

/** Client work only. Hard2Soft (client10/22) is DN-owned and is excluded on purpose. */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Realty Canvas', logo: '/home/client13.webp', width: 1324, height: 412 },
  { name: 'Khaleej', logo: '/home/client14.webp', width: 1316, height: 412 },
  { name: 'Gajna Overseas', logo: '/home/client15.webp', width: 1088, height: 412 },
  { name: 'SensuQ', logo: '/home/client16.webp', width: 1848, height: 484 },
  { name: 'House of Nandini', logo: '/home/client17.webp', width: 712, height: 432, optical: 1.45 },
  { name: 'Signia', logo: '/home/client18.webp', width: 384, height: 472, optical: 1.05 },
  { name: 'NeoTech', logo: '/home/client19.webp', width: 868, height: 532 },
  { name: 'Talentifi-X', logo: '/home/client20.webp', width: 1809, height: 478 },
  { name: 'SoulSmith', logo: '/home/client21.webp', width: 399, height: 412, optical: 1.3 },
  { name: 'Advent Global Solutions', logo: '/home/client23.webp', width: 1820, height: 409 },
  { name: 'Sanjivani Edge', logo: '/home/client24.webp', width: 1088, height: 392 },
  { name: 'RICS', logo: '/home/client25.webp', width: 1124, height: 392 },
  { name: 'Tata Tele Business Services', logo: '/home/client26.webp', width: 1848, height: 392 },
  { name: 'Pusa Krishi', logo: '/home/client27.webp', width: 656, height: 488 },
  { name: 'ICAR', logo: '/home/client28.webp', width: 400, height: 488, optical: 1.15 },
  { name: 'LifeStraw', logo: '/home/client29.webp', width: 1668, height: 252 },
  { name: 'ISIC Student Identity Card', logo: '/home/client30.webp', width: 1224, height: 488 },
  { name: 'Kan & Krishme', logo: '/home/client31.webp', width: 832, height: 600, optical: 1.3 },
];

export const SERVICES: Service[] = [
  {
    name: 'Brand & Organic Growth',
    description: 'Brand strategy, content and search visibility.',
    icon: { src: '/home/sm2.webp', width: 200, height: 187 },
    href: '/services/brand-strategy',
  },
  {
    name: 'Paid Marketing',
    description: 'Targeted advertising that drives leads and sales.',
    icon: { src: '/home/sm1.webp', width: 234, height: 203 },
    href: '/services/seo-optimization',
  },
  {
    name: 'Media & PR',
    description: 'Build visibility, reputation and credibility.',
    icon: { src: '/home/sm4.webp', width: 217, height: 187 },
    href: '/services/ui-ux-design',
  },
  {
    name: 'Web Development',
    description: 'Websites and e-commerce built to convert.',
    icon: { src: '/home/moderndad3.webp', width: 1021, height: 914 },
    href: '/services/web-development',
  },
  {
    name: 'AI & Digital Solutions (AIDD)',
    description: 'AI integration and data-led decision-making.',
    icon: { src: '/home/moderndad2.webp', width: 990, height: 777 },
    href: '/services/ai-enablement',
  },
];

export const NEXT_STEPS: NextStep[] = [
  {
    letter: 'N',
    title: 'Navigate',
    summary: 'Understand the opportunity.',
    details: ['Market and competitor research', 'Audience mapping', 'Digital audit'],
    icon: { src: '/home/sm5.webp', width: 239, height: 214 },
  },
  {
    letter: 'E',
    title: 'Engineer',
    summary: 'Design the growth plan.',
    details: ['GTM strategy', 'Funnel design', 'Channel selection', 'KPI planning'],
    icon: { src: '/home/sm3.webp', width: 173, height: 203 },
  },
  {
    letter: 'X',
    title: 'Execute',
    summary: 'Bring the plan to life.',
    details: ['Content', 'SEO/AEO/GEO', 'Paid media', 'Web', 'AI-enabled workflows'],
    icon: { src: '/home/sm4.webp', width: 217, height: 187 },
  },
  {
    letter: 'T',
    title: 'Track & tune',
    summary: 'Measure, learn, improve.',
    details: ['Analytics dashboards', 'Conversion tracking', 'Tests', 'Optimisation'],
    icon: { src: '/home/moderndad1.webp', width: 1438, height: 1398 },
  },
];

export const CASE_STUDIES: CaseStudyRow[] = [
  {
    client: 'Skelmet',
    industry: 'Motorcycle lifestyle',
    services: 'Brand strategy, content marketing, social media, website management, event marketing',
    stats: [
      { value: '₹1,23,150', label: 'Direct IBW revenue' },
      { value: '150', label: 'Products sold' },
    ],
    // The brand's own India Bike Week stall photo and logo, from skelmet.in.
    image: '/homepage/cases/skelmet-ibw-stall.webp',
    imagePosition: 'center 62%',
    logo: { src: '/homepage/logos/skelmet-on-dark.svg', width: 896, height: 312 },
    href: '/case-studies',
  },
  {
    client: 'Advent Global',
    industry: 'Technology',
    services: 'Brand strategy & GTM, digital content, web development & CRO',
    stats: [{ value: '1', label: 'Major social platform secured as a client' }],
    image: '/case/advent.webp',
    logo: { src: '/home/client11.webp', width: 455, height: 103 },
    href: '/case-studies/advent-global',
  },
  {
    client: 'NeoTech Genomics',
    industry: 'Healthcare',
    services: 'Rebranding, digital communication, marketing setup, AI enablement',
    stats: [{ value: '2', label: 'Markets in the project scope — India and UAE' }],
    image: '/case/neotech.webp',
    logo: { src: '/home/client7.webp', width: 868, height: 532 },
    href: '/case-studies/neotech-genomics',
  },
  {
    client: 'Judaica Art Gallery',
    industry: 'Art & culture',
    services: 'Brand strategy, artist positioning, e-commerce development, content marketing',
    stats: [{ value: '5', label: 'Artists launched across the US and UK — launch scope' }],
    image: '/case/c3.webp',
    // No public logo file: an emblem is drawn instead.
    emblem: 'arch',
    href: '/case-studies/judaica-art-gallery',
  },
  {
    client: 'Signia Hearing Aids',
    industry: 'Healthcare',
    services: 'Content & social campaigns, SEO & performance marketing',
    image: '/case/signia.webp',
    logo: { src: '/home/client6.webp', width: 384, height: 472 },
    href: '/case-studies/signia',
  },
];

/** People & culture mosaic (Figma "08 People & culture"): four columns, top to bottom. */
export const CULTURE_COLUMNS: CulturePhoto[][] = [
  [
    {
      src: '/careers/c7.webp',
      alt: 'The Digitally Next team in front of the superhero mural at the office',
      shape: 'tall',
      caption: { text: 'Strategists, creators, engineers and AI specialists in one team.', tone: 'ink' },
    },
    { src: '/careers/c1.webp', alt: 'A team meeting around the conference table', shape: 'short' },
  ],
  [
    { src: '/figma/careers/careers-workhere.webp', alt: 'The team posing together at the office', shape: 'short' },
    {
      src: '/careers/c6.webp',
      alt: 'A team selfie at the office Christmas party',
      shape: 'tall',
      caption: { text: 'Clarity, collaboration and accountability as everyday habits.', tone: 'red' },
    },
  ],
  [
    { src: '/careers/c3.webp', alt: 'Team members gathered in front of the Christmas door', shape: 'tall' },
    {
      src: '/figma/careers/careers-team.webp',
      alt: 'Team members celebrating together in the studio',
      shape: 'short',
      caption: { text: 'Clients across technology, healthcare, BFSI, D2C, consulting and art.', tone: 'white' },
    },
  ],
  [
    { src: '/careers/c8.webp', alt: 'The team at work in the office', shape: 'short' },
    {
      src: '/careers/c2.webp',
      alt: 'A group selfie under the Merry Christmas banner',
      shape: 'tall',
      caption: { text: 'Brands served in the USA, UK, Europe, the Middle East and APAC.', tone: 'teal' },
    },
  ],
];

export const CULTURE_VALUES: CultureValue[] = [
  {
    lead: 'Global',
    accent: 'perspective',
    body: 'We work across continents, understanding diverse markets, cultures and digital landscapes.',
  },
  {
    lead: 'Innovation',
    accent: 'first',
    body: 'The team keeps experimenting with emerging tech, platforms and strategies.',
  },
  {
    lead: 'Partners,',
    accent: 'not vendors',
    body: "We embed ourselves in your mission, so every campaign reflects your brand's purpose.",
  },
  {
    lead: 'Data-driven',
    accent: 'creativity',
    body: 'Ideas backed by data. We measure what matters and let insight guide creative calls.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Which digital marketing services are right for my business?',
    answer: 'We recommend services based on your business goals, target audience, current performance and budget.',
  },
  {
    question: 'How much does it cost to work with Digitally Next?',
    answer:
      'Pricing depends on the scope, markets and channels involved. The proposal outlines the deliverables and investment before work begins.',
  },
  {
    question: 'How long does it take to see results?',
    answer:
      'Timelines vary by channel, competition and your starting point. We agree on realistic milestones rather than promise instant results.',
  },
  {
    question: 'How do you measure the return on my marketing investment?',
    answer:
      'We track agreed business metrics such as qualified leads, sales, conversion rates and acquisition costs, alongside campaign performance.',
  },
  {
    question: 'Can DN help my business expand into international markets?',
    answer: 'Yes. We adapt brand positioning, messaging and channel strategy to your target market and its audience.',
  },
  {
    question: 'Can DN work alongside my existing marketing team?',
    answer:
      'Yes. We can complement your internal capabilities with specialist support and clearly defined responsibilities.',
  },
  {
    question: 'Do I need a full-service engagement or can I choose individual services?',
    answer: 'The scope can focus on a specific business need or combine services into an integrated growth plan.',
  },
];

export const FOOTER_COLUMNS: { title: string; links: NavItem[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Portfolio', href: '/design-portfolio' },
      { label: 'Services', href: '#services' },
      { label: 'NEXT Model', href: NEXT_MODEL_HREF },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: CONTACT_HREF },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
      { label: CONTACT.phone, href: CONTACT.phoneHref },
    ],
  },
];

/** DN's social channels, shown as icons under the footer tagline. */
export const SOCIAL_LINKS = [
  { network: 'instagram', label: 'Instagram', href: 'https://instagram.com/digitallynext' },
  { network: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/digitallynext/' },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@digitallynext' },
] as const;
