/*
 * Copy from the live careers page (src/components/careers), trimmed to the lines that carry it.
 * Open roles come from DN's HR system at request time; each role still opens its live page under
 * /careers, where candidates apply.
 */

/** One word, so the red accent is its full stop. */
export const CAREERS_HERO = { lead: 'Careers', accent: '.' };

/** Team photos for the hero's drifting wall and the photo run. */
export const TEAM_PHOTOS = [
  '/careers/c1.webp',
  '/careers/c2.webp',
  '/careers/c3.webp',
  '/careers/c4.webp',
  '/careers/c5.webp',
  '/careers/c6.webp',
  '/careers/c7.webp',
  '/careers/c8.webp',
  '/careers/c9.webp',
  '/careers/c10.webp',
  '/careers/c11.webp',
  '/figma/careers/careers-team.webp',
];

/** "Some places hire for skills. Some hire for speed. We hire for how you think." */
export const STATEMENT = {
  others: ['Some places hire for', 'Some hire for'],
  struck: ['skills.', 'speed.'],
  lead: 'We hire for',
  accent: 'how you think.',
  line: 'Digitally Next is where structure meets ambition, and where good thinking gets taken seriously.',
};

export const WORK_HERE = {
  lead: 'What it’s like to',
  accent: 'work here.',
  line: 'We’re not chaotic. We’re not clock-punching either. If you like clarity more than noise, you’ll feel comfortable fast.',
  photo: { src: '/figma/careers/careers-workhere.webp', alt: 'The Digitally Next team at work in the office' },
  pillars: [
    { title: 'Direction', body: 'Every project has a clear brief, a defined scope, and someone accountable.' },
    { title: 'Context', body: 'You’ll always know why your work matters, not just what needs to be done.' },
    { title: 'Standards', body: 'Quality isn’t negotiable. We’d rather do less, better.' },
  ],
};

export const GROWTH = {
  lead: 'How growth',
  accent: 'actually happens.',
  line: 'You won’t be “trained” for months before doing real work. And you won’t be thrown into the deep end without context.',
  steps: [
    {
      verb: 'Learn',
      rest: 'by building',
      body: 'Real projects from day one. You learn by doing the work, not watching someone else do it.',
    },
    {
      verb: 'Grow',
      rest: 'by owning',
      body: 'Ownership isn’t a perk. It’s the default. You’ll own outcomes, not just tasks.',
    },
    {
      verb: 'Improve',
      rest: 'by questioning',
      body: 'We don’t reward blind agreement. We reward people who ask better questions.',
    },
  ],
  close: 'Growth here isn’t loud. But it’s real, and it compounds.',
};

export const THRIVES = {
  lead: 'Who thrives at',
  accent: 'Digitally Next.',
  traits: [
    {
      before: 'Like',
      word: 'structure,',
      after: 'but hate rigidity',
      photo: '/figma/careers/careers-thrives-bg-48937d.webp',
    },
    { before: 'Ask', word: '“why”', after: 'before “how”', photo: '/figma/careers/pexels-photo-5428836.webp' },
    {
      before: 'Care about',
      word: 'outcomes,',
      after: 'not just effort',
      photo: '/figma/careers/pexels-photo-265087.webp',
    },
    { before: 'Want to', word: 'grow', after: 'without pretending', photo: '/figma/careers/pexels-photo-4173195.webp' },
  ],
  close: 'This isn’t the place for shortcuts. But it is a place to build something solid.',
};

export const OPEN_ROLES = {
  lead: 'Open',
  accent: 'roles.',
  line: 'If this feels like your kind of place, start here. No hype. Just an honest start.',
  modes: {
    'full-time': {
      title: 'Full-time',
      body: 'Roles across strategy, digital, data and AI.',
    },
    internship: {
      title: 'Internships',
      body: 'Real work, real mentorship and real expectations.',
    },
  },
  empty: 'No open roles right now. Check back soon, or write to us at careers@digitallynext.com.',
};

export const CV_NOTE = {
  title: 'Didn’t find your role?',
  body: 'We’re always on the lookout for talented marketers, designers, developers, creators, strategists and problem solvers. Drop your resume and if there’s a role that matches, we’ll reach out.',
  email: 'careers@digitallynext.com',
};
