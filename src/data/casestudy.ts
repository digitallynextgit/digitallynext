export type CaseStudyMetric = {
  value: string;
  description: string;
  color: string;
  background: string;
};

export type CaseStudyAboutField = {
  label: string;
  value: string;
};

export type CaseStudyApproachCard = {
  iconSrc: string;
  label: string;
};

export type CaseStudyFocusCard = {
  title: string;
  description: string;
};

export type CaseStudyFlowingMenuItem = {
  link: string;
  text: string;
  image: string;
};

export type CaseStudyRelatedCard = {
  imageSrc: string;
  title: string;
  description: string;
  tag: string;
  href: string;
};

export type CaseStudyCTA = {
  backgroundImageSrc: string;
  headingLines: string[];
  bodyLines: string[];
  buttonLabel: string;
  buttonHref: string;
};

export type CaseStudyDetail = {
  theme: 'light' | 'dark';
  hero: {
    eyebrow: string;
    title: string;
    heroImageSrc: string;
    metrics: CaseStudyMetric[];
  };
  about: {
    logoSrc: string;
    quote: string;
    fields: CaseStudyAboutField[];
  };
  intro: string;
  objective: {
    heading: string;
    body: string;
  };
  approach: {
    heading: string;
    body: string;
    cards: CaseStudyApproachCard[];
  };
  focusArea: {
    heading: string;
    body: string;
    cards: CaseStudyFocusCard[];
  };
  strategicMarketing: {
    headingPrefix: string;
    headingHighlight: string;
    menuItems: CaseStudyFlowingMenuItem[];
  };
  coreDigitalAssets: {
    headingPrefix: string;
    headingHighlight: string;
    subheading: string;
    items: string[];
  };
  otherTeams: {
    heading: string;
    linkLabel: string;
    linkHref: string;
  };
  relatedCaseStudies: CaseStudyRelatedCard[];
  cta: CaseStudyCTA;
};

export type CaseStudyListing = {
  introText: string;
  title: string;
  imageSrc: string;
  caption: string;
  highlightKeywords?: string[];
  buttonLabel: string;
  pillLabel?: string;
};

export type CaseStudy = {
  id: number;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  listing: CaseStudyListing;
  detail: CaseStudyDetail;
};

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    slug: 'advent-global',
    metaTitle: 'Advent Global Case Study | Digitally Next',
    metaDescription:
      'Complete Brand Revamp for a US Tech Co. Helped them secure one of the biggest social networking platforms as their client.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Advent<span style="color:#E21F26">Global</span>',
      imageSrc: '/case/advent.webp',
      caption:
        'Complete Brand Revamp for a US Tech Co. Helped them secure one of the biggest social networking platforms as their client.',
      highlightKeywords: ['Brand Revamp', 'US Tech Co.', 'social networking platforms'],
      buttonLabel: 'View Case Study',
      pillLabel: 'IT & ITES',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'ADVENTGLOBAL',
        title:
          'Complete Brand Revamp for a US Tech Co. Helped them secure one of the biggest social networking platforms as their client',
        heroImageSrc: '/case/advent.webp',
        metrics: [
          {
            value: '3X',
            description: 'Brand Visibility Growth',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '1',
            description: 'Major Social Network\nOnboarded',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/figma/case-study/about-logo.webp',
        quote:
          '"Digitally Next transformed our digital brand experience from the ground up, bringing a modern strategy to our legacy platform."',
        fields: [
          { label: 'Industry', value: 'Technology' },
          { label: 'Category', value: 'Digital Transformation' },
          { label: 'Region', value: 'Global' },
        ],
      },
      intro:
        'Transforming Legacy (more than 3 decades old organization) Brand Image to the New Age evolved Brand Positioning.',
      objective: {
        heading: 'objective goal',
        body: "Build and ensure an up-to-date digital brand presence that resonates with the stakeholders of today's 3.0 world",
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: "Transformed a 3-decade-old US Tech company's legacy brand image into a modern, New Age digital presence that resonates with today's stakeholders. A complete brand revamp strategy was executed across digital platforms, technology infrastructure, and market positioning. The result helped the client secure one of the world's biggest social networking platforms as a major new client.",
        cards: [
          {
            title: 'Digital Brand Transformation',
            description:
              "Rebuilt the brand's digital identity from the ground up to reflect a contemporary, globally relevant technology company.",
          },
          {
            title: 'Technology Innovation',
            description:
              "Implemented cutting-edge digital solutions to modernise the tech stack and align the brand with today's 3.0 world standards.",
          },
          {
            title: 'Market Leadership',
            description:
              'Repositioned the company as a category leader, enabling them to attract and win enterprise-level global clients and partnerships.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Digital Strategy Development',
            image: 'https://images.pexels.com/photos/212286/pexels-photo-212286.jpeg',
          },
          {
            link: '#',
            text: 'Technology Implementation',
            image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
          },
          {
            link: '#',
            text: 'Brand Positioning',
            image: 'https://images.pexels.com/photos/8970684/pexels-photo-8970684.jpeg',
          },
          {
            link: '#',
            text: 'Market Analysis',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
          {
            link: '#',
            text: 'Performance Optimization',
            image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: ['Modern Web Platform', 'Digital Brand Identity', 'Technology Solutions', 'Analytics Dashboard'],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 2,
    slug: 'neotech-genomics',
    metaTitle: 'NeoTech Genomics Case Study | Digitally Next',
    metaDescription:
      'Complete Re-Branding and marketing function set up of an acquired organization (post completion of M&A).',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Neo<span style="color:#E21F26">Tech</span>',
      imageSrc: '/case/neotech.webp',
      caption: 'Complete Brand makeover of a global brand (Post M&A) to a new name and digital brand communication.',
      highlightKeywords: ['Brand makeover', 'Post M&A', 'digital brand communication'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Genomics',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'NEOTECH',
        title:
          'Complete Re-Branding and marketing function set up of an acquired organization (post completion of M&A)',
        heroImageSrc: '/case/neotech.webp',
        metrics: [
          {
            value: '85%',
            description: 'Rebranding Acceptance Rate',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '2X',
            description: 'Market Reach Expansion',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/figma/case-study/about-logo.webp',
        quote:
          '"The rebranding and digital rollout was expertly handled, making our acquisition transition incredibly smooth."',
        fields: [
          { label: 'Industry', value: 'Healthcare' },
          { label: 'Category', value: 'Genomics / Genetics' },
          { label: 'Region', value: 'India and UAE' },
        ],
      },
      intro: 'Complete Brand makeover of a global brand (Post M&A) to a new name and digital brand communication.',
      objective: {
        heading: 'objective goal',
        body: 'Awareness, Outreach, Recognition and Acceptance of rebranding that resonates with the varied stakeholders from the healthcare and government sectors',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Executed a complete brand makeover for a global Genomics and Healthcare company post-M&A, transitioning to a new name and digital brand identity across India and UAE. The strategy covered reworking the Go-To-Market plan, revising brand guidelines, and rolling out a 360° digital and social media calendar. Every touchpoint was redesigned to drive awareness, recognition, and acceptance of the rebranding among healthcare professionals, government bodies, and key stakeholders.',
        cards: [
          {
            title: 'Brand Outreach and Engagement',
            description:
              'A structured outreach programme was launched to drive recognition and trust of the rebranded identity across healthcare and government stakeholders in India and UAE.',
          },
          {
            title: 'Thought Leadership Reach Out',
            description:
              'Senior voices from within the organisation were positioned as credible thought leaders through podcasts, digital PR, and targeted publications within the genomics and healthcare space.',
          },
          {
            title: 'Community Building',
            description:
              'An engaged digital community was cultivated around the new brand by developing thematic content, visual communication plans, and social media activations tailored to the healthcare and genomics audience.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Go-To-Market Strategy',
            image: 'https://images.pexels.com/photos/212286/pexels-photo-212286.jpeg',
          },
          {
            link: '#',
            text: 'Brand Guidelines Revision',
            image: 'https://images.pexels.com/photos/8970684/pexels-photo-8970684.jpeg',
          },
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual Communication',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Social Media Planning',
            image: 'https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg',
          },
          {
            link: '#',
            text: 'Digital PR Planning',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: ['JS Website', 'Branding Kit', 'Podcast', '360-degree Digital Social Media calendar setup and rollout'],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 3,
    slug: 'signia',
    metaTitle: 'Signia Case Study | Digitally Next',
    metaDescription: 'Digital campaign on<br> a social cause for a world<br> leader in wearable<br> hearing devices.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Signia',
      imageSrc: '/case/signia.webp',
      caption: 'Digital Campaign on Social Cause for a world leader in wearable hearing devices',
      highlightKeywords: ['Digital Campaign', 'Social Cause', 'wearable hearing devices'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Hearing Aids',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'SIGNIA',
        title: 'Digital Campaign on Social Cause for a world leader in wearable hearing devices',
        heroImageSrc: '/case/signia.webp',
        metrics: [
          {
            value: '400%',
            description: 'times more Media\nRecognition',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '30%',
            description: 'increase in revenues from a disruptive',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/case-studies/signia-logo.webp',
        quote:
          'Signia is a world-leading hearing aid brand dedicated to creating life-enhancing technology that empowers people to hear brilliantly. With cutting-edge Integrated Xperience technology, Signia delivers natural, effortless hearing in real-world conversations, helping people stay connected, confident, and fully engaged in every moment of life.',
        fields: [
          { label: 'Industry', value: 'Healthcare' },
          { label: 'Category', value: 'Hearing Aids-Accessories- Software' },
          { label: 'Region', value: 'India' },
        ],
      },
      intro:
        'Breaking the social taboo to create a high level of awareness where the client is a flag bearer in the bringing the change.',
      objective: {
        heading: 'objective goal',
        body: 'Build a Movement along with strong brand recall and enhanced media attention including global social councils. All from Digital replacing TV spend.',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Drove a purpose-led digital campaign for a world-leading hearing device brand in India, breaking the social taboo around hearing loss to spark a national movement. The strategy replaced traditional TV spend with a powerful all-digital approach, earning 400% more media recognition and a 30% revenue increase. A microsite, podcasts, UGC distribution, and a 360° social media calendar were deployed to build lasting brand recall and global attention.',
        cards: [
          {
            title: 'Social Media',
            description:
              'A 360° social media calendar was rolled out with thematic content and visual communication to drive mass awareness and build a movement around hearing health across India.',
          },
          {
            title: 'Digital PR',
            description:
              "A targeted digital PR calendar amplified the campaign's reach across national news channels, media houses, and international publications, drawing attention from global health organisations.",
          },
          {
            title: 'Thought Leadership Forums and Bodies',
            description:
              'The brand was positioned as a flag bearer for social change through thought leadership forums, healthcare bodies, and global social councils.',
          },
          {
            title: 'Local Industry Associations Communiqué',
            description:
              "Strategic communiqués were directed at local industry associations and healthcare networks across India to deepen credibility and extend the campaign's Pan-India geographic reach.",
          },
          {
            title: 'Employer Branding',
            description:
              "The campaign's social cause narrative was extended internally, reinforcing the brand's values and purpose-driven culture to engage employees as active advocates of the movement.",
          },
          {
            title: 'Brand Ambassador Engagement',
            description:
              'Brand ambassadors drove authentic storytelling and peer-level influence to break hearing loss stigma and boost community participation.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual & Social Media',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Digital PR & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          'Microsite',
          'Engagement Promotional Assets',
          'Podcast- Audio and Video',
          '360-degree Digital Social Media calendar setup and rollout',
          'Digital PR Calendar including UGC distribution',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 4,
    slug: 'insurtech-pan-india',
    metaTitle: 'InsurTech PAN India Launch Case Study | Digitally Next',
    metaDescription:
      'First Ever PAN India launch of InsurTech and their Phygital Model for the Tier-II & III cities (Bharat).',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'InsurTech',
      imageSrc: '/case/cs4.webp',
      caption:
        'PAN India Launch (Online) of a disruptive phygital model in insurance sector to prevent mis-selling and misinformation, ensuring the honest reach of insurance products in rural India.',
      highlightKeywords: ['PAN India Launch', 'phygital model', 'insurance products'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Insurance',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'INSURTECH',
        title:
          'First Ever PAN India launch of InsurTech and their Phygital Model for the Tier-II & III cities (Bharat)',
        heroImageSrc: '/case/cs4.webp',
        metrics: [
          {
            value: '6000+',
            description: 'Pin Codes Reached Across\nTier-II & III Cities in Just 2 Years',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: 'Series B',
            description: 'Funding Secured Post\nSuccessful PAN India Digital Launch',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/case-studies/signia-logo.webp',
        quote:
          'Signia is a world-leading hearing aid brand dedicated to creating life-enhancing technology that empowers people to hear brilliantly. With cutting-edge Integrated Xperience technology, Signia delivers natural, effortless hearing in real-world conversations, helping people stay connected, confident, and fully engaged in every moment of life.',
        fields: [
          { label: 'Industry', value: 'BFSI' },
          { label: 'Category', value: 'Insurance Services' },
          { label: 'Region', value: 'India' },
        ],
      },
      intro:
        'PAN India Launch (Online) of a disruptive phygital model in insurance sector to prevent mis-selling and misinformation, ensuring the honest reach of insurance products in rural India.',
      objective: {
        heading: 'objective goal',
        body: 'Complete new D2C centric website integrating with Apps along with 360 degrees performance marketing asset creation and B2B centric social media.',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Executed the first-ever PAN India online launch of a disruptive phygital InsurTech model targeting tier-II and tier-III cities across Bharat. The strategy tackled insurance mis-selling and misinformation by building an honest, tech-driven D2C model that reached 6,000+ pin codes in just two years. A complete 360° digital rollout, including website, podcasts, social media, and digital PR - helped the brand secure Series B funding and a special mention by TiE.',
        cards: [
          {
            title: 'D2C Website',
            description:
              "A fully integrated D2C website was built and launched, connecting seamlessly with apps and performance marketing assets to drive direct insurance outreach across India's tier-II and tier-III markets.",
          },
          {
            title: 'Social Media',
            description:
              'A B2B-focused social media strategy was deployed with thematic content, visual communication, and a 360° calendar to build brand credibility and educate audiences on honest insurance practices.',
          },
          {
            title: 'Digital PR',
            description:
              "A targeted digital PR and publications calendar drove national media coverage and UGC distribution, positioning the brand as a disruptive force in India's insurance sector.",
          },
          {
            title: 'Personal Branding & Thought Leadership',
            description:
              'Founders and leadership were established as credible InsurTech voices through podcasts, thought leadership forums, and strategic personal branding.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual Communication',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Social Media Planning',
            image: 'https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg',
          },
          {
            link: '#',
            text: 'Digital PR & Publications',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          'Website',
          'Engagement Promotional Assets',
          'Podcast- Audio and Video',
          '360-degree Digital Social Media calendar setup and rollout',
          'Digital PR Calendar including UGC distribution',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 5,
    slug: 'fintech-student-value-card',
    metaTitle: 'Fintech Student Value Card Case Study | Digitally Next',
    metaDescription:
      'Digital Branding for a Fintech - Student value cards (endorsed by UNESCO) with a spread in 125+ Countries.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Fintech Student Value Card',
      imageSrc: '/case/cs5.webp',
      caption:
        'Digital Branding for a Fintech - Student value cards (endorsed by UNESCO) with a spread in 125+ Countries.',
      highlightKeywords: ['Fintech', 'Student value cards', 'UNESCO', '125+ Countries'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Value Card Services',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'FINTECH',
        title:
          'Digital Branding for a Fintech - Student value cards (endorsed by UNESCO) with a spread in 125+ Countries',
        heroImageSrc: '/case/cs5.webp',
        metrics: [
          {
            value: '100%',
            description: 'increase in Card Purchases\nin less than a year',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '150%',
            description: 'increase in Social Media\nFollower',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/case-studies/signia-logo.webp',
        quote:
          'Signia is a world-leading hearing aid brand dedicated to creating life-enhancing technology that empowers people to hear brilliantly. With cutting-edge Integrated Xperience technology, Signia delivers natural, effortless hearing in real-world conversations, helping people stay connected, confident, and fully engaged in every moment of life.',
        fields: [
          { label: 'Industry', value: 'BFSI' },
          { label: 'Category', value: 'Value Card Services' },
          { label: 'Region', value: 'India, Spain and Czech Republic' },
        ],
      },
      intro: 'Awareness building among students and educational institutes about the value card.',
      objective: {
        heading: 'objective goal',
        body: 'Manage Complete Digital Branding and performance Marketing with focus on Brand outreach and demand generation.',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Drove complete digital branding and performance marketing for a UNESCO-endorsed Fintech student value card operating across 125+ countries in India, Spain, and Czech Republic. The strategy focused on brand outreach and demand generation among students and educational institutes, delivering a 100% increase in card purchases in under a year. A 360° social media rollout, digital PR calendar, and paid ads achieved a 150% growth in social media followers and earned features in Forbes and Business Standard.',
        cards: [
          {
            title: 'Social Media',
            description:
              'A 360° social media calendar was rolled out with thematic content and visual communication to drive awareness and demand among students and educational institutions across key markets.',
          },
          {
            title: 'Digital PR',
            description:
              'A targeted digital PR and UGC distribution calendar secured high-profile media coverage including features in Forbes and Business Standard, building credibility for the brand across India and international markets.',
          },
          {
            title: 'Community Development',
            description:
              'An engaged student and institutional community was built around the value card through consistent digital activations, content programmes, and outreach across India, Spain, and Czech Republic.',
          },
          {
            title: 'Paid Ads',
            description:
              'Performance-driven paid ad campaigns were deployed to accelerate demand generation, directly contributing to a 100% increase in card purchases within the first year of the engagement.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual Communication',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Social Media Planning',
            image: 'https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg',
          },
          {
            link: '#',
            text: 'Digital PR & Publications',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          'Engagement Promotional Assets',
          '360 degree Digital Social Media calendar set up and Roll Out',
          'Digital PR Calendar including UGC distribution',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 6,
    slug: 'real-estate-advisory',
    metaTitle: 'Real Estate Advisory Case Study | Digitally Next',
    metaDescription:
      '140 years+ old Global name in advisory and standards advocacy in built environment - land, real estate, construction and infrastructure.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Real Estate Advisory',
      imageSrc: '/case/cs6.webp',
      caption:
        'Digital Brand Communication of the enriched legacy and the transformational work done to make world a better place.',
      highlightKeywords: ['Digital Brand Communication', 'enriched legacy', 'transformational work'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Real Estate Advisory',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'REAL ESTATE ADVISORY',
        title:
          '140 years+ old Global name in advisory and standards advocacy in built environment - land, real estate, construction and infrastructure.',
        heroImageSrc: '/case/cs6.webp',
        metrics: [
          {
            value: '5X',
            description: 'Community Growth',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '140+',
            description: 'Years of Legacy\nRepositioned',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/case-studies/signia-logo.webp',
        quote:
          'Signia is a world-leading hearing aid brand dedicated to creating life-enhancing technology that empowers people to hear brilliantly. With cutting-edge Integrated Xperience technology, Signia delivers natural, effortless hearing in real-world conversations, helping people stay connected, confident, and fully engaged in every moment of life.',
        fields: [
          { label: 'Industry', value: 'Consulting' },
          { label: 'Category', value: 'Real Estate Advisory' },
          { label: 'Region', value: 'APac' },
        ],
      },
      intro:
        'Digital Brand Communication of the enriched legacy and the transformational work done to make world a better place.',
      objective: {
        heading: 'objective goal',
        body: 'Manage Complete Digital Branding and performance Marketing with focus on Brand outreach, Community development and Thought leadership.',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Drove complete digital branding and performance marketing for a UNESCO-endorsed Fintech student value card operating across 125+ countries in India, Spain, and Czech Republic. The strategy focused on brand outreach and demand generation among students and educational institutes, delivering a 100% increase in card purchases in under a year. A 360° social media rollout, digital PR calendar, and paid ads achieved a 150% growth in social media followers and earned features in Forbes and Business Standard.',
        cards: [
          {
            title: 'Social Media',
            description:
              'A 360° social media calendar was rolled out with thematic content and visual communication to drive awareness and demand among students and educational institutions across key markets.',
          },
          {
            title: 'Digital PR',
            description:
              'A targeted digital PR and UGC distribution calendar secured high-profile media coverage including features in Forbes and Business Standard, building credibility for the brand across India and international markets.',
          },
          {
            title: 'Community Development',
            description:
              'An engaged student and institutional community was built around the value card through consistent digital activations, content programmes, and outreach across India, Spain, and Czech Republic.',
          },
          {
            title: 'Paid Ads',
            description:
              'Performance-driven paid ad campaigns were deployed to accelerate demand generation, directly contributing to a 100% increase in card purchases within the first year of the engagement.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual Communication',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Digital PR & Publications',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          '360° Social Media Calendar',
          'Digital PR & Publications Calendar',
          'Thought Leadership Content',
          'Community Outreach Programme',
          'Visual Communication Plan',
          'Brand Outreach Toolkit',
          'Podcast Production',
          'Legacy Repositioning Narrative',
          'Standards Advocacy Content',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 7,
    slug: 'legal-ip-advisory',
    metaTitle: 'Legal & IP Advisory Case Study | Digitally Next',
    metaDescription:
      'Managing Digital Assets of a Global Legal and advisory firm specializing in intellectual property.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Legal & IP Advisory',
      imageSrc: '/case/cs7.webp',
      caption:
        'Digital Brand Communication of the enriched legacy and the transformational work done in all fields of law with emphasis on Media, Entertainment, Sweepstakes, Promotions and IP Law.',
      highlightKeywords: ['fields of law', 'Media', 'IP Law'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Attorneys at Law',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'LEGAL & IP ADVISORY',
        title: 'Managing Digital Assets of a Global Legal and advisory firm specializing in intellectual property',
        heroImageSrc: '/case/cs7.webp',
        metrics: [
          {
            value: '40+',
            description: 'Years of Legal Legacy\nAmplified Through Digital Brand Communication',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '3X',
            description: 'Increase in Thought Leadership Visibility\nAcross APac Digital Channels',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/figma/case-study/about-logo.webp',
        quote:
          'Digital Brand Communication of the enriched legacy and the transformational work done in all fields of law with emphasis on Media, Entertainment, Sweepstakes, Promotions and IP Law.',
        fields: [
          { label: 'Industry', value: 'Consulting' },
          { label: 'Category', value: 'Attorneys at Law' },
          { label: 'Region', value: 'APac' },
        ],
      },
      intro:
        'Digital Brand Communication of the enriched legacy and the transformational work done in all fields of law with emphasis on Media, Entertainment, Sweepstakes, Promotions and IP Law.',
      objective: {
        heading: 'objective goal',
        body: 'Manage Digital Branding assets with focus on Brand outreach and Thought leadership.',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: "Managed and elevated the complete digital brand communication for a global legal and advisory firm specialising in intellectual property across the Asia-Pacific region. The strategy highlighted the firm's enriched legacy and transformational work across Media, Entertainment, Sweepstakes, Promotions, and IP Law. All digital assets, including the website, were curated and optimised to strengthen brand outreach and establish the firm as a leading thought leader in its field.",
        cards: [
          {
            title: 'Digital Assets Including the Website',
            description:
              "All digital brand assets and the website were managed to communicate the firm's expertise in IP, Media, Entertainment, and Law across the Asia-Pacific region.",
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual Communication',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Social Media Planning',
            image: 'https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg',
          },
          {
            link: '#',
            text: 'Thought Leadership Strategy',
            image: 'https://www.pexels.com/photo/a-man-and-a-woman-in-suit-jackets-shaking-hands-6950015/',
          },
          {
            link: '#',
            text: 'SEO & ORM Planning',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Digital PR & Publications',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          'Website Management & Optimization (Digital Asset Upkeep)',
          'Engagement Promotional Assets',
          'Thought Leadership Articles & Legal Commentary Content',
          '360 degree Digital Social Media Calendar set up and Roll Out',
          'Digital PR Calendar including UGC distribution',
          'SEO & ORM Asset Creation for Firm and Practice Specializations',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 8,
    slug: 'judaica-art-gallery',
    metaTitle: 'Judaica Art Gallery Case Study | Digitally Next',
    metaDescription: 'Launch of a high end Judaica Art gallery and 5 Artists for International Markets - US & UK.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Judaica Art Gallery',
      imageSrc: '/case/c3.webp',
      caption: 'Launch of a high end Judaica Art gallery and 5 Artists for International Markets - US & UK.',
      highlightKeywords: ['Judaica Art', '5 Artists', 'International Markets', 'US & UK'],
      buttonLabel: 'View Case Study',
      pillLabel: 'UK',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'JUDAICA ART GALLERY',
        title: 'Launch of a high end Judaica Art gallery and 5 Artists for International Markets - US | UK',
        heroImageSrc: '/case/c3.webp',
        metrics: [
          {
            value: '3X',
            description: 'Times More Reach in\nInternational Art Markets (US & UK)',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '5',
            description: 'Individual Artist Brands Launched\nwith Dedicated D2C Storefronts',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/figma/case-study/about-logo.webp',
        quote:
          '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat._"',
        fields: [
          { label: 'Industry', value: 'Art & Culture' },
          { label: 'Category', value: 'Art Gallery & E-commerce' },
          { label: 'Region', value: 'Global' },
        ],
      },
      intro:
        'Create a high level of awareness for Judaica Art work and D2C shop set up – Contemporary and Modern by launching online Art Gallery and 5 different Artists & portfolios.',
      objective: {
        heading: 'objective goal',
        body: 'Set up E-Commerce . Promote Judaica Art and Cultural transformation among Real Estate builders , Interior Designers , Architects and Art Collectors.',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Launched a high-end Judaica Art Gallery alongside five distinct artist portfolios, targeting international markets across the US and UK. The strategy blended social media activations, personal branding, SEO, and e-commerce infrastructure to build awareness among real estate builders, interior designers, architects, and art collectors. A fully functional D2C shop was established on Shopify and WooCommerce to enable direct global sales of contemporary and modern Judaica artwork.',
        cards: [
          {
            title: 'Social Media',
            description:
              'Targeted social media campaigns were activated to build community and awareness around Judaica art and the five featured artists across international markets.',
          },
          {
            title: 'Digital PR',
            description:
              "Strategic digital PR amplified the gallery's launch, securing visibility across key publications and platforms within the art and luxury lifestyle space.",
          },
          {
            title: 'Thought Leadership',
            description:
              "The gallery's artists were positioned as cultural voices in the Judaica world through curated content, interviews, and expert commentary on digital platforms.",
          },
          {
            title: 'Industry Association',
            description:
              "Meaningful connections were built with art collectors, interior designers, architects, and real estate developers to expand the gallery's professional network and clientele.",
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Content & Themes Planning',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Visual & Social Media',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Social Media Planning',
            image: 'https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg',
          },
          {
            link: '#',
            text: 'E-Commerce & Shopify Setup',
            image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg',
          },
          {
            link: '#',
            text: 'SEO & ORM Planning',
            image: 'https://images.pexels.com/photos/267415/pexels-photo-267415.jpeg',
          },
          {
            link: '#',
            text: 'Influencer & Community Outreach',
            image: 'https://images.pexels.com/photos/12433027/pexels-photo-12433027.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          'D2C Shopify & WooCommerce Store',
          'Artist Portfolio Websites (x5)',
          '360° Social Media Calendar',
          'Digital PR & Publications Calendar',
          'Personal Branding - 5 Artists',
          'SEO Strategy',
          'Visual Communication Plan',
          'Art Collector Outreach Programme',
          'Thought Leadership Content',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/neotech-genomics',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
  {
    id: 9,
    slug: 'hard2soft',
    metaTitle: 'Hard2Soft Case Study | Digitally Next',
    metaDescription:
      'D2C brand and e-commerce launch for an Indian hard-water solutions company. Built the Hard2Soft brand, Shopify store and digital go-to-market from the ground up.',
    listing: {
      introText:
        'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
      title: 'Hard<span style="color:#E21F26">2</span>Soft',
      imageSrc: '/case/hard2soft.webp',
      caption:
        'D2C brand and e-commerce launch for an Indian hard water solutions company. Built the brand, Shopify store and digital go-to-market from scratch.',
      highlightKeywords: ['D2C brand', 'e-commerce launch', 'hard water solutions', 'Shopify store'],
      buttonLabel: 'View Case Study',
      pillLabel: 'Water Treatment',
    },
    detail: {
      theme: 'light',
      hero: {
        eyebrow: 'HARD2SOFT',
        title:
          'D2C brand and e-commerce launch for an Indian hard water solutions company. Built the brand, Shopify store and digital go-to-market from scratch',
        heroImageSrc: '/case/hard2soft.webp',
        metrics: [
          {
            value: '₹11',
            description: 'Per Day Value Positioning',
            color: '#E21F26',
            background: 'rgba(226,31,38,0.05)',
          },
          {
            value: '9+',
            description: 'States Covered Pan-India',
            color: '#0EC8C5',
            background: 'rgba(14,200,197,0.05)',
          },
        ],
      },
      about: {
        logoSrc: '/case/hard2soft-logo.png',
        quote:
          '"Digitally Next took us from a product idea to a live, selling D2C brand - identity, store and marketing, all in one motion."',
        fields: [
          { label: 'Industry', value: 'Consumer Durables' },
          { label: 'Category', value: 'Water Treatment / D2C E-commerce' },
          { label: 'Region', value: 'India' },
        ],
      },
      intro:
        'End-to-end D2C launch for Hard2Soft - a Nagpur-based hard water conditioner brand - covering brand identity, Shopify e-commerce store, product content and digital go-to-market across India.',
      objective: {
        heading: 'objective goal',
        body: 'Launch a credible, conversion-ready D2C brand for a new-category product (no-electricity, no-salt hard water conditioner) and establish awareness, trust and direct online sales across hard water-affected regions of India',
      },
      approach: {
        heading: 'Approach',
        body: 'Mix of Strategy',
        cards: [
          {
            iconSrc: '/figma/case-study/icon-cloud-lightning.svg',
            label: 'Functional',
          },
          {
            iconSrc: '/figma/case-study/icon-trending-up.svg',
            label: 'Operational pursuits',
          },
        ],
      },
      focusArea: {
        heading: 'Focus Area',
        body: 'Built the Hard2Soft brand from the ground up for a first-of-its-kind cartridge-based water conditioner that needs no electricity, no salt and no installation. The work spanned brand identity and the "Live Scale Free" positioning, a Shopify D2C store with multi-pack product architecture, education-led content that converts a low-awareness category into a clear household problem worth ₹40,000 a year, and a pan-India go-to-market covering residential, commercial, institutional and industrial segments.',
        cards: [
          {
            title: 'Brand Identity & Positioning',
            description:
              'Created the Hard2Soft name system, logo, packaging language and the "Live Scale Free" promise - translating a technical ion-conditioning product into a simple, trust-led consumer brand.',
          },
          {
            title: 'Shopify D2C Store',
            description:
              'Designed and launched the e-commerce store with pack-of-2 to pack-of-10 product architecture, before/after proof, certifications, FAQs and a pan-India coverage map built to convert first-time buyers.',
          },
          {
            title: 'Education-Led Demand Generation',
            description:
              'Framed hard water as a ₹40,000-a-year household problem and the product as a ₹11-a-day fix - powering content, creatives and campaigns across Maharashtra, Karnataka, Telangana, Tamil Nadu, Gujarat, Rajasthan, Delhi NCR, UP and Haryana.',
          },
        ],
      },
      strategicMarketing: {
        headingPrefix: 'Strategic Marketing',
        headingHighlight: 'Support',
        menuItems: [
          {
            link: '#',
            text: 'Go-To-Market Strategy',
            image: 'https://images.pexels.com/photos/212286/pexels-photo-212286.jpeg',
          },
          {
            link: '#',
            text: 'Brand Identity & Packaging',
            image: 'https://images.pexels.com/photos/8970684/pexels-photo-8970684.jpeg',
          },
          {
            link: '#',
            text: 'E-commerce Store Build',
            image: 'https://images.pexels.com/photos/7818107/pexels-photo-7818107.jpeg',
          },
          {
            link: '#',
            text: 'Product Content & Creatives',
            image: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg',
          },
          {
            link: '#',
            text: 'Social Media Planning',
            image: 'https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg',
          },
          {
            link: '#',
            text: 'Performance Marketing',
            image: 'https://images.pexels.com/photos/9051118/pexels-photo-9051118.jpeg',
          },
          {
            link: '#',
            text: 'Data & Analytics',
            image: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg',
          },
        ],
      },
      coreDigitalAssets: {
        headingPrefix: 'Core',
        headingHighlight: 'Digital Assets',
        subheading:
          'All frameworks are powered by Modern DAD thinking and governed by the AI Decision & Acceleration Center.',
        items: [
          'Brand Identity & Packaging System',
          'Shopify D2C Store (h2s.co.in)',
          'Product Photography & Before/After Creatives',
          'Segment Landing Content (Residential, Commercial, Institutional, Industrial)',
          'Social Media & Performance Campaign Setup',
        ],
      },
      otherTeams: {
        heading: 'Digitally next',
        linkLabel: 'Case Studies',
        linkHref: '/case-studies',
      },
      relatedCaseStudies: [
        {
          imageSrc: '/case/c3.webp',
          title: 'Advent Global',
          description:
            'From ambitious startups to scaling enterprises – Digitally Next builds performance-driven creative systems that turn attention into measurable growth.',
          tag: 'IT & ITES',
          href: '/case-studies/advent-global',
        },
      ],
      cta: {
        backgroundImageSrc: '/figma/case-study/cta-bg-4ff61d.webp',
        headingLines: ["Let's Build Something", 'That Lasts.'],
        bodyLines: [
          'We work best with teams that value structure, clarity, and long-term thinking.',
          '',
          "If you're looking for shortcuts, quick hacks, or transactional execution, we may not be the right fit.",
          '',
          "If you're building something meant to scale, let's talk.",
        ],
        buttonLabel: 'Get In Touch',
        buttonHref: '/contact',
      },
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
