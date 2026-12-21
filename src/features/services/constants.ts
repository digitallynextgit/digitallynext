import { CASE_STUDIES_HREF, NEXT_MODEL_HREF } from '@/config/site';
import type { Heading, ServicePageContent, ServiceSlug } from './types';

/**
 * Copy for the five service pages, verbatim from the DN service-page briefs (Dec 2026). Nothing
 * here is invented: no figures, guarantees, partnerships or client results the briefs don't give.
 * Names, one-liners and glass objects come from `SERVICES` in the site config.
 */

const caseStudy = (slug: string) => `${CASE_STUDIES_HREF}/${slug}`;
const VIEW_CASE = 'View case study';

/** The labels the briefs ask for on pictures that are not photos of the finished work. */
export const CONCEPT = 'Concept imagery';
export const OWN_BRAND = 'Our own brand';

/** Shared across every service page. */
export const SERVICE_COMMON = {
  bookCall: 'Book a Call',
  explore: 'Explore our work',
  faqTitle: { lead: 'Questions businesses', accent: 'ask.' } satisfies Heading,
  /** Section names, from the briefs' page structure. */
  labels: {
    needs: 'Buyer needs',
    capabilities: 'What we do',
    deliverables: 'Deliverables',
    work: 'Selected work',
    measures: 'What success looks like',
    faqs: 'FAQs',
  },
} as const;

const HARD2SOFT_STORE = {
  kind: 'site',
  src: '/services/hard2soft-store.webp',
  alt: 'The Hard2Soft online store home page, showing before-and-after results of hard water',
  url: 'h2s.co.in',
  tag: OWN_BRAND,
} as const;

const SKELMET_PHOTO = {
  kind: 'photo',
  src: '/case-studies/skelmet.webp',
  alt: 'The Skelmet stall at India Bike Week, with helmets on display',
  tag: 'At India Bike Week',
} as const;

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageContent> = {
  'brand-organic-growth': {
    slug: 'brand-organic-growth',
    short: 'Brand & Organic',
    hero: {
      title: { lead: 'Build a brand', accent: 'people choose.' },
      promise:
        'Connect clear positioning with content, social media and search visibility to turn discovery into demand.',
      tagline: ['Positioning.', 'Content.', 'Search visibility.'],
      visual: 'brand',
    },
    needs: {
      title: { lead: 'Where is your growth', accent: 'getting stuck?' },
      items: [
        { problem: 'You are launching.', answer: 'Define your position before you enter the market.' },
        {
          problem: 'You are not getting found.',
          answer: 'Reach people who are already looking for what you offer.',
        },
        {
          problem: 'You are getting noticed, but not chosen.',
          answer: 'Build a clearer message and a stronger reason to engage.',
        },
      ],
    },
    capabilities: {
      title: { lead: 'Make your brand easier to', accent: 'find, trust and choose.' },
      items: [
        {
          name: 'Brand Strategy',
          line: 'Find your place in the market.',
          deliverables: ['Market and audience research', 'Positioning', 'Value proposition', 'Go-to-market strategy'],
        },
        {
          name: 'Brand Identity & Messaging',
          line: 'Give people a reason to remember you.',
          deliverables: [
            'Brand identity direction',
            'Tone of voice',
            'Messaging framework',
            'Consistent creative assets',
          ],
        },
        {
          name: 'Content & Organic Social',
          line: 'Build a relationship beyond a single campaign.',
          deliverables: ['Content strategy', 'Social calendars', 'Copy and creative', 'Community engagement'],
        },
        {
          name: 'Search & AI Visibility',
          line: 'Be discoverable when people look for answers.',
          deliverables: [
            'SEO',
            'Answer engine optimisation (AEO)',
            'Generative engine optimisation (GEO)',
            'Search-led content and on-page improvements',
          ],
        },
      ],
    },
    process: {
      title: { lead: 'A clear process.', accent: 'A better direction.' },
      stages: [
        'Understand your market, audience and current visibility.',
        'Build a brand, content and search strategy around your priorities.',
        'Create, publish and optimise the agreed assets and content.',
        'Measure results, learn what works and improve the plan.',
      ],
    },
    work: {
      title: { lead: 'See the strategy', accent: 'in action.' },
      items: [
        {
          name: 'Skelmet',
          context: 'Motorcycle lifestyle brand',
          body: 'Rider-led content and pre-event digital marketing connected online discovery with India Bike Week.',
          visual: SKELMET_PHOTO,
          link: { label: VIEW_CASE, href: caseStudy('skelmet') },
        },
        {
          name: 'Hard2Soft',
          context: 'DN-owned water-conditioning venture',
          body: 'Brand positioning, product education and a digital storefront helped introduce a differentiated product to the market.',
          visual: HARD2SOFT_STORE,
          link: { label: VIEW_CASE, href: caseStudy('hard2soft') },
        },
      ],
    },
    measures: {
      title: { lead: 'Measure more than', accent: 'visibility.' },
      items: [
        { name: 'Discovery', text: 'Relevant search impressions and organic reach.' },
        { name: 'Engagement', text: 'Meaningful interactions and content engagement.' },
        { name: 'Demand', text: 'Organic site visits, enquiries and attributed conversions where measurable.' },
      ],
    },
    faqs: [
      {
        question: 'Can you help us build a brand from scratch?',
        answer:
          'Yes. We can work with you on positioning, messaging, identity direction and a launch content plan. The scope depends on where you are today.',
      },
      {
        question: 'Can you work with our existing marketing team?',
        answer:
          'Yes. We can own an agreed workstream or complement your team with brand, content and search expertise.',
      },
      {
        question: 'How long does organic growth take?',
        answer:
          'The timeline depends on your starting point, competition and channels. We agree on milestones and track progress against a baseline.',
      },
      {
        question: 'Do you optimise for AI search as well as Google?',
        answer:
          'Yes. Our search approach combines traditional SEO with clear answers and credible content designed for search engines and AI-powered discovery. Visibility is not guaranteed.',
      },
      {
        question: 'Can you help us grow in international markets?',
        answer:
          'We adapt positioning, language, content and search priorities to the audiences and markets you want to reach.',
      },
      {
        question: 'What does it cost to work with DN?',
        answer:
          'The investment depends on the scope, markets and deliverables. We agree on a clear proposal before work begins.',
      },
    ],
    enquiry: {
      title: { lead: 'Ready to become the brand', accent: 'people choose?' },
      line: 'Tell us what you want to achieve. We’ll help you identify the right starting point.',
    },
    meta: {
      title: 'Brand & Organic Growth Services | Digitally Next',
      description:
        'Build a brand customers discover and trust with Digitally Next’s brand strategy, organic content, social media and search visibility services.',
    },
  },

  'paid-marketing': {
    slug: 'paid-marketing',
    short: 'Paid Marketing',
    hero: {
      title: { lead: 'Make your ad spend', accent: 'work harder.' },
      promise:
        'Connect targeted advertising, compelling creative and measurable conversions to generate qualified enquiries and sales.',
      tagline: ['Right audience.', 'Better campaigns.', 'Measurable demand.'],
      visual: 'paid',
    },
    needs: {
      title: { lead: 'Where is your ad spend', accent: 'getting stuck?' },
      items: [
        {
          problem: 'You are not reaching the right buyers.',
          answer: 'Match campaigns to audience intent and your target markets.',
        },
        {
          problem: 'You get clicks, but few enquiries.',
          answer: 'Review the offer, landing journey and conversion tracking.',
        },
        {
          problem: 'You are spending more without clarity.',
          answer: 'Find where the budget is working and where it needs to change.',
        },
      ],
    },
    capabilities: {
      title: { lead: 'Reach the right buyers.', accent: 'Turn interest into action.' },
      items: [
        {
          name: 'Paid Search',
          line: 'Be present when buyers are looking.',
          deliverables: ['Google Search campaigns', 'Keyword and intent planning', 'Ad copy', 'Landing-page alignment'],
        },
        {
          name: 'Paid Social',
          line: 'Create demand with the right creative.',
          deliverables: ['Meta campaigns', 'Audience strategy', 'Creative testing', 'Remarketing where permitted'],
        },
        {
          name: 'B2B Advertising',
          line: 'Reach relevant decision-makers.',
          deliverables: [
            'LinkedIn campaigns',
            'Industry and role targeting',
            'Lead forms',
            'Account and message testing',
          ],
        },
        {
          name: 'Performance Optimisation',
          line: 'Make decisions using business outcomes.',
          deliverables: ['Conversion setup', 'Budget allocation', 'Testing', 'Cost-per-lead and sales reporting'],
        },
      ],
    },
    process: {
      title: { lead: 'Plan better. Test intelligently.', accent: 'Improve continuously.' },
      stages: [
        'Review the offer, audience, ad accounts, funnel and conversion baseline.',
        'Choose channels, define campaign objectives, budget and measurement plan.',
        'Build campaigns and test approved ads, audiences and landing journeys.',
        'Review lead quality and sales, refine spend and scale only where evidence supports it.',
      ],
    },
    work: {
      title: { lead: 'See paid marketing', accent: 'in practice.' },
      items: [
        {
          name: 'Signia Hearing Aids',
          context: 'Healthcare / performance marketing',
          body: 'Content, social campaigns and performance marketing formed part of an integrated growth engagement.',
          visual: {
            kind: 'photo',
            src: '/case-studies/signia.webp',
            alt: 'Illustrative photo of two women laughing together at home',
            tag: CONCEPT,
          },
          link: { label: VIEW_CASE, href: caseStudy('signia') },
        },
        {
          name: 'Hard2Soft',
          context: 'DN-owned water-conditioning venture',
          body: 'Performance marketing formed part of the go-to-market plan alongside Shopify and search-led growth.',
          visual: {
            kind: 'photo',
            src: '/homepage/brands/hard2soft.webp',
            alt: 'A Hard2Soft product creative for its descaler and water conditioner',
            tag: OWN_BRAND,
          },
          link: { label: VIEW_CASE, href: caseStudy('hard2soft') },
        },
      ],
    },
    measures: {
      title: { lead: 'Measure the value of', accent: 'every campaign.' },
      items: [
        { name: 'Acquisition', text: 'Qualified enquiries, purchases and conversion rate.' },
        { name: 'Efficiency', text: 'Cost per qualified lead or acquisition; budget utilisation.' },
        { name: 'Commercial impact', text: 'Attributed revenue and return on ad spend (ROAS), where reliable.' },
      ],
    },
    faqs: [
      {
        question: 'Which paid advertising platforms do you work with?',
        answer:
          'We plan campaigns across Google, Meta and LinkedIn based on your audience, objectives, budget and market.',
      },
      {
        question: 'How much should we spend on ads?',
        answer:
          'We recommend a test budget after reviewing your target market, competition, offer and goals. Media spend and service fees are agreed separately.',
      },
      {
        question: 'Can you improve our existing campaigns?',
        answer:
          'Yes. We can review existing accounts, identify gaps, refine campaign structure and recommend improvements based on available data.',
      },
      {
        question: 'How soon can we see results?',
        answer:
          'Campaigns can begin generating signals after launch, but conversion performance depends on budget, demand, creative and the sales journey. We agree on realistic test milestones.',
      },
      {
        question: 'How do you measure lead quality and sales?',
        answer:
          'We define conversion events and, where access allows, compare advertising data with website and sales records. Reporting distinguishes platform attribution from verified business results.',
      },
      {
        question: 'Can we run campaigns in multiple countries?',
        answer:
          'Yes. We can adapt campaigns by market, audience, language and budget, subject to platform policies and applicable requirements.',
      },
    ],
    enquiry: {
      title: { lead: 'Ready to make your next campaign', accent: 'count?' },
      line: 'Tell us your growth goals and current advertising challenges. Let’s identify where to focus your budget.',
    },
    meta: {
      title: 'Paid Marketing & Performance Advertising | Digitally Next',
      description:
        'Reach relevant buyers with Digitally Next’s paid search, Meta and LinkedIn advertising, creative testing and conversion-focused optimisation.',
    },
  },

  'media-pr': {
    slug: 'media-pr',
    short: 'Media & PR',
    hero: {
      title: { lead: 'Be seen for', accent: 'the right reasons.' },
      promise:
        'Bring your brand story to life through impactful content, media relations and meaningful audience engagement.',
      tagline: ['Stories.', 'Visibility.', 'Credibility.'],
      visual: 'media',
    },
    needs: {
      title: { lead: 'What is holding', accent: 'your story back?' },
      items: [
        {
          problem: 'You have something worth sharing.',
          answer: 'Find a newsworthy angle and the right audience for it.',
        },
        {
          problem: 'Your message is getting lost.',
          answer: 'Create content that makes your brand easy to recognise and understand.',
        },
        {
          problem: 'You need trust, not just attention.',
          answer: 'Build credibility through consistent, relevant communication.',
        },
      ],
    },
    capabilities: {
      title: { lead: 'Tell the right story,', accent: 'in the right places.' },
      items: [
        {
          name: 'Media Strategy',
          line: 'Give visibility a clear purpose.',
          deliverables: [
            'Audience and media mapping',
            'Communication objectives',
            'Campaign angles',
            'Distribution plan',
          ],
        },
        {
          name: 'Creative & Video Production',
          line: 'Make your story worth watching.',
          deliverables: [
            'Concepts and scripting',
            'Campaign design',
            'Video production and editing',
            'Adaptable assets',
          ],
        },
        {
          name: 'Creator & Event Campaigns',
          line: 'Connect with relevant communities.',
          deliverables: [
            'Creator and event opportunities',
            'Collaboration briefs',
            'Event storytelling',
            'Campaign assets',
          ],
        },
        {
          name: 'PR & Reputation',
          line: 'Build a more credible brand presence.',
          deliverables: [
            'Press material',
            'Media outreach and follow-up',
            'Reputation monitoring',
            'Response guidance',
          ],
        },
      ],
    },
    process: {
      title: { lead: 'From the story', accent: 'to the audience.' },
      stages: [
        'Understand the brand, stakeholders, audience and communication challenge.',
        'Shape the narrative, select media and creator opportunities, agree deliverables.',
        'Produce approved assets, coordinate outreach and activate agreed collaborations.',
        'Review coverage, content response and message consistency; refine the approach.',
      ],
    },
    work: {
      title: { lead: 'Stories brought', accent: 'to life.' },
      items: [
        {
          name: 'Skelmet',
          context: 'Motorcycle lifestyle / India Bike Week',
          body: 'Rider-focused content and event communications linked digital awareness with real-world product experiences.',
          visual: SKELMET_PHOTO,
          link: { label: VIEW_CASE, href: caseStudy('skelmet') },
        },
        {
          name: 'Happy Ganga',
          context: 'Probiotic cleaning / consumer and B2B',
          body: 'Product education and campaign assets communicated the brand’s proposition to consumers and businesses.',
          visual: { kind: 'type', tag: 'Probiotic cleaning' },
        },
      ],
    },
    measures: {
      title: { lead: 'Measure attention', accent: 'and credibility.' },
      items: [
        { name: 'Visibility', text: 'Relevant coverage, content reach and share of voice where measurable.' },
        { name: 'Engagement', text: 'Video completion, interactions and audience response.' },
        { name: 'Brand impact', text: 'Message inclusion, sentiment and relevant referral traffic or enquiries.' },
      ],
    },
    faqs: [
      {
        question: 'How is Media & PR different from organic social media?',
        answer:
          'Media & PR focuses on communication, campaign storytelling, media and creator relations. Organic social focuses on ongoing content, community and search discovery.',
      },
      {
        question: 'Can you guarantee media coverage?',
        answer:
          'No. We shape the story, identify suitable outlets and coordinate outreach, but editorial decisions remain with publishers.',
      },
      {
        question: 'Do you create campaign videos and visual assets?',
        answer: 'Yes. We can develop concepts, scripts and campaign assets, with production scope agreed in advance.',
      },
      {
        question: 'Can you help us work with creators?',
        answer:
          'We can identify relevant opportunities, prepare collaboration briefs and coordinate agreed campaigns. Fees and deliverables are confirmed before activation.',
      },
      {
        question: 'Can you support brand launches and events?',
        answer:
          'Yes. We can plan the narrative, event communication and campaign assets before, during and after an agreed activation.',
      },
      {
        question: 'How do you measure PR effectiveness?',
        answer:
          'We evaluate relevant coverage, message inclusion, engagement and referral activity where measurable. We agree the objectives and reporting approach before starting.',
      },
    ],
    enquiry: {
      title: { lead: 'Ready to tell a story', accent: 'that matters?' },
      line: 'Tell us what you want people to know, feel or do. Let’s find the right way to communicate it.',
    },
    meta: {
      title: 'Media, PR & Creative Services | Digitally Next',
      description:
        'Build brand credibility with Digitally Next’s media strategy, PR outreach, campaign storytelling, video and creator collaborations.',
    },
  },

  'web-development': {
    slug: 'web-development',
    short: 'Web Development',
    hero: {
      title: { lead: 'Give every visit', accent: 'a next step.' },
      promise:
        'Build high-performing websites, ecommerce stores and landing pages that make information easy to find and action easy to take.',
      tagline: ['Clear experiences.', 'Better journeys.', 'More opportunity.'],
      visual: 'web',
    },
    needs: {
      title: { lead: 'Is your website working', accent: 'for your business?' },
      items: [
        {
          problem: 'Your website is difficult to use.',
          answer: 'Make it easier for visitors to find the information they need.',
        },
        {
          problem: 'Visitors leave without acting.',
          answer: 'Improve the journey from discovery to enquiry or purchase.',
        },
        {
          problem: 'Your business has outgrown the site.',
          answer: 'Build a digital experience that supports your next stage.',
        },
      ],
    },
    capabilities: {
      title: { lead: 'Build the right experience,', accent: 'not just a website.' },
      items: [
        {
          name: 'Corporate Websites',
          line: 'Present your business with clarity.',
          deliverables: [
            'Information architecture',
            'Responsive UI/UX',
            'Content integration',
            'Development and testing',
          ],
        },
        {
          name: 'Ecommerce Development',
          line: 'Make shopping simpler.',
          deliverables: [
            'Shopify or agreed commerce platform',
            'Product pages',
            'Collection navigation',
            'Checkout integration',
          ],
        },
        {
          name: 'Landing Pages',
          line: 'Give campaigns a focused destination.',
          deliverables: ['Campaign-specific page design', 'Messaging', 'Forms', 'Tracking and responsive build'],
        },
        {
          name: 'Website Optimisation',
          line: 'Improve the journey after launch.',
          deliverables: [
            'Usability and conversion audits',
            'Performance review',
            'Analytics',
            'Prioritised technical improvements',
          ],
        },
      ],
    },
    process: {
      title: { lead: 'Design with purpose.', accent: 'Develop with care.' },
      stages: [
        'Understand the business objectives, audience journeys, current site and constraints.',
        'Define the sitemap, content priorities, responsive design and technical scope.',
        'Build, integrate, test and launch once content and approvals are ready.',
        'Monitor agreed performance and conversion signals; prioritise improvements.',
      ],
    },
    work: {
      title: { lead: 'See digital experiences', accent: 'in action.' },
      items: [
        {
          name: 'Advent Global',
          context: 'Technology / website development',
          body: 'Website development and conversion optimisation formed part of a wider brand and go-to-market engagement.',
          visual: {
            kind: 'photo',
            src: '/case-studies/advent-global.webp',
            alt: 'Illustrative laptop on a desk beside a notebook',
            tag: CONCEPT,
          },
          link: { label: VIEW_CASE, href: caseStudy('advent-global') },
        },
        {
          name: 'Hard2Soft',
          context: 'DN-owned water-conditioning venture',
          body: 'A Shopify storefront and product education content made the new solution easier to explore and purchase.',
          visual: HARD2SOFT_STORE,
          link: { label: VIEW_CASE, href: caseStudy('hard2soft') },
        },
      ],
    },
    measures: {
      title: { lead: 'Measure what your website', accent: 'helps people do.' },
      items: [
        { name: 'Experience', text: 'Mobile usability, page performance and key journey completion.' },
        { name: 'Engagement', text: 'Relevant traffic, product or service exploration and CTA interactions.' },
        { name: 'Conversion', text: 'Qualified form submissions, checkout completion and attributed sales.' },
      ],
    },
    faqs: [
      {
        question: 'Can you redesign our existing website?',
        answer:
          'Yes. We start by reviewing the current site, business goals and user journey, then recommend a redesign or focused improvements.',
      },
      {
        question: 'Can you develop an ecommerce store?',
        answer:
          'Yes. We can build Shopify or another agreed commerce setup, with product navigation, customer journey and required integrations defined in scope.',
      },
      {
        question: 'Will the website be mobile-friendly?',
        answer:
          'Responsive design and testing across agreed devices and screen sizes are built into the proposed delivery scope.',
      },
      {
        question: 'Can you connect forms, analytics or existing systems?',
        answer:
          'We can review compatibility and integrate agreed tools where access and technical requirements allow. Integration scope is confirmed before development.',
      },
      {
        question: 'How long does website development take?',
        answer:
          'Timelines depend on page count, content readiness, design approvals, technical complexity and integrations. We agree milestones before starting.',
      },
      {
        question: 'Can you support the site after launch?',
        answer:
          'We can scope ongoing maintenance, performance monitoring and improvements separately based on the site and your team’s needs.',
      },
    ],
    enquiry: {
      title: { lead: 'Ready for a website that', accent: 'works harder?' },
      line: 'Tell us what your website needs to achieve. Let’s decide what to build or improve first.',
    },
    meta: {
      title: 'Website Development & Ecommerce Services | Digitally Next',
      description:
        'Build websites, Shopify stores and landing pages with Digitally Next. Responsive design, clear user journeys and conversion-focused development.',
    },
  },

  'ai-digital-solutions': {
    slug: 'ai-digital-solutions',
    short: 'AI & Digital (AIDD)',
    hero: {
      title: { lead: 'Better decisions.', accent: 'Less busywork.' },
      promise:
        'Combine AI, data and digital workflows with human expertise to make marketing more efficient, informed and accountable.',
      tagline: ['Human expertise.', 'AI-enabled workflows.', 'Clearer decisions.'],
      visual: 'ai',
    },
    needs: {
      title: { lead: 'Where could smarter systems', accent: 'help you?' },
      items: [
        {
          problem: 'Your team repeats manual tasks.',
          answer: 'Identify steps that can be simplified or automated responsibly.',
        },
        { problem: 'Your data is hard to act on.', answer: 'Connect relevant signals to clear business decisions.' },
        {
          problem: 'AI feels promising, but unclear.',
          answer: 'Choose a practical use case with human oversight and a measurable goal.',
        },
      ],
    },
    capabilities: {
      title: { lead: 'Use AI where it adds', accent: 'real value.' },
      items: [
        {
          name: 'AI Readiness & Strategy',
          line: 'Find the right use case before choosing tools.',
          deliverables: ['Workflow audit', 'Use-case prioritisation', 'Feasibility', 'Pilot and measurement plan'],
        },
        {
          name: 'Data & Analytics',
          line: 'Turn scattered signals into clearer decisions.',
          deliverables: ['Data review', 'Agreed KPI definitions', 'Reporting design', 'Actionable analysis'],
        },
        {
          name: 'Workflow Automation',
          line: 'Reduce repetitive work with clear controls.',
          deliverables: [
            'Process mapping',
            'Tool selection',
            'Scoped integrations',
            'Approvals and exception handling',
          ],
        },
        {
          name: 'AI-Assisted Marketing',
          line: 'Give teams better tools, not less accountability.',
          deliverables: [
            'Research and ideation',
            'Content assistance',
            'Creative adaptation',
            'Human review and quality checks',
          ],
        },
      ],
    },
    process: {
      title: { lead: 'Start with the problem,', accent: 'not the tool.' },
      stages: [
        'Map the task, available data, business objective, ownership and constraints.',
        'Choose a feasible AI use case, design a pilot, define review controls and success measures.',
        'Build or configure the agreed workflow, test outputs and train relevant users where scoped.',
        'Evaluate quality, time and business value; fix gaps before wider rollout.',
      ],
    },
    work: {
      title: { lead: 'See AI applied', accent: 'with purpose.' },
      items: [
        {
          name: 'NeoTech Genomics',
          context: 'Healthcare / AI enablement',
          body: 'AI enablement formed part of a broader rebranding, digital communication and marketing setup.',
          visual: {
            kind: 'photo',
            src: '/case-studies/neotech-genomics.webp',
            alt: 'Illustrative genomics research laboratory',
            tag: CONCEPT,
          },
          link: { label: VIEW_CASE, href: caseStudy('neotech-genomics') },
        },
        {
          name: 'AI-assisted content review',
          context: 'Illustrative DN workflow, not a client case',
          body: 'Research input passes through AI assistance and human review before approved output is published.',
          visual: { kind: 'workflow', tag: 'Illustrative workflow' },
          link: { label: 'Explore the NEXT Model', href: NEXT_MODEL_HREF },
        },
      ],
    },
    measures: {
      title: { lead: 'Measure usefulness,', accent: 'not just automation.' },
      items: [
        { name: 'Efficiency', text: 'Task time, manual effort and cycle time compared with a baseline.' },
        { name: 'Quality', text: 'Review pass rate, error or rework rate, and human approval.' },
        { name: 'Business value', text: 'Agreed workflow outcomes, adoption and verified cost or time changes.' },
      ],
    },
    faqs: [
      {
        question: 'What does AIDD help our business do?',
        answer:
          'It applies AI, data and digital tools to specific work problems, such as research, reporting, marketing production or repetitive workflows.',
      },
      {
        question: 'Do we need existing AI tools or technical expertise?',
        answer:
          'No. We can start by reviewing current tools and processes, then recommend a practical pilot that matches your team’s needs and capabilities.',
      },
      {
        question: 'Will AI replace our existing team?',
        answer:
          'The approach is designed to support people. We keep human judgement, approvals and accountability in the workflows where they matter.',
      },
      {
        question: 'Can you work with our existing systems?',
        answer:
          'We review system compatibility, access permissions and data handling before proposing an integration. Exact tools and responsibilities are agreed in scope.',
      },
      {
        question: 'How do you handle confidential information?',
        answer:
          'Access limits, approved tools and data-handling requirements are agreed before the pilot. Sensitive information is not used in unapproved workflows.',
      },
      {
        question: 'How do we know an AI project is worth it?',
        answer:
          'We agree on measurable goals, test a scoped use case and compare results against a baseline before recommending further investment.',
      },
    ],
    enquiry: {
      title: { lead: 'Ready to make smarter systems', accent: 'work for you?' },
      line: 'Tell us which task, decision or workflow slows your business down. Let’s identify a practical AI use case.',
    },
    meta: {
      title: 'AI & Digital Solutions (AIDD) | Digitally Next',
      description:
        'Explore AI readiness, data analytics, workflow automation and AI-assisted marketing with Digitally Next’s human-led digital solutions.',
    },
  },
};

/**
 * Photos for the overview hero's drifting wall: the work and the team the service pages show,
 * the same pictures the case studies and careers pages use.
 */
export const HERO_WALL = [
  '/case-studies/skelmet.webp',
  '/careers/c1.webp',
  '/homepage/brands/hard2soft.webp',
  '/case-studies/signia.webp',
  '/figma/careers/careers-team.webp',
  '/case-studies/advent-global.webp',
  '/case-studies/neotech-genomics.webp',
  '/careers/c7.webp',
  '/case-studies/judaica-art-gallery.webp',
  '/case-studies/real-estate-advisory.webp',
  '/careers/c3.webp',
  '/case-studies/insurtech-pan-india.webp',
].map((src) => ({ src }));

/** The services overview (/services). Its line is the homepage Services section's own. */
export const SERVICES_MASTER = {
  title: { lead: 'Our', accent: 'services.' } satisfies Heading,
  line: 'From brand strategy to digital growth.',
  questions: { lead: 'Start with', accent: 'the question.' } satisfies Heading,
  // The homepage's own heading for its service list.
  stack: { lead: 'What', accent: 'we offer.' } satisfies Heading,
  meta: {
    title: 'Marketing, Web and AI Services | Digitally Next',
    description:
      'Brand and organic growth, paid marketing, media and PR, web development, and AI and digital solutions from Digitally Next: from brand strategy to digital growth.',
  },
} as const;
