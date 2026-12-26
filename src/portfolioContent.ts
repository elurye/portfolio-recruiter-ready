/**
 * Edit this file to add roles, dates, personal interests, and photos.
 * Optional values are intentionally omitted when they are not yet available.
 */
export interface ExperienceItem {
  company: string;
  role?: string;
  period?: string;
  location?: string;
  description?: string;
  caseStudy?: string;
}

export const experience: ExperienceItem[] = [
  {
    company: 'BYOT Journal',
    role: 'Founder & independent product builder',
    location: 'Oxnard, CA',
    caseStudy: '/work/byot',
    period: 'Jul 2026 – Present',
    description: 'Designed and built a voice-first journaling product, from initial concept and development to launch, usability research, and iterative redesign.',
  },
  {
    company: 'Estée Lauder Companies',
    role: 'UX Engineer',
    location: 'New York, NY · Remote',
    caseStudy: '/work/estee',
    period: 'Dec 2021 – Jun 2026',
    description: 'Built reusable features for global beauty brands, with a focus on design fidelity, interactive promotions, and frontend performance. I also managed the design system consistency with tokens and component variants.',
  },
  {
    company: 'WELL Health (now Artera.io)',
    location: 'Santa Barbara, CA',
    role: 'Senior Frontend Engineer and UX Designer',
    period: 'Nov 2018 – Oct 2021',
    description: 'I transitioned into the UX Designer role full time from a Senior Frontend Engineer role after releasing several successful projects contributing both engineering and design. I opted for solutions with user validation and iterative approach to reduce wasted engineering efforts.',
  },
  { company: 'sweetgreen', 
    location: 'Culver City, CA',
    role: 'Senior Frontend Engineer',
    period: 'Nov 2015 – Sep 2018',
    description: 'In addition to engineering, I took on more UX Design related tasks with wireframing, prototyping, and UI designing when the opportunity arose.',
  },
  { 
    company: 'Ticketmaster', 
    location: 'Los Angeles, CA',
    role: 'Frontend Engineer',
    period: 'Jul 2013 – Nov 2015',
    description: 'Rebuilt the checkout experience using React and Java, replacing an earlier AngularJS, Backbone.js, and Node.js implementation.',
  },
  { 
    company: 'GolfNow at NBC Universal', 
    location: 'Los Angeles, CA',
    role: 'Web Engineer II',
    period: 'Mar 2011 – Jun 2013',
    description: 'Delivered responsive, cross-browser web experiences and integrated Bazaarvoice ratings/reviews.',
  },
  { 
    company: 'Entertainment Tonight at CBS', 
    location: 'Studio City, CA',
    role: 'Web Programmer',
    period: 'Jun 2008 – Mar 2011',
    description: 'Maintained Bricolage CMS and publishing templates; improved page performance through caching, fewer database calls, and async loading.',
  },
];

export interface PersonalNote {
  title: string;
  description: string;
  image?: string; // Put your photo in public/ and use its path, e.g. '/personal/painting.webp'.
  imageAlt?: string;
  href?: string;
}

// Add your own personal touches. This subsection stays hidden until there is content.
export const personalNotes: PersonalNote[] = [
  // {
  //   title: 'My creative practice',
  //   description: 'Tell visitors about something you love making outside work.',
  //   image: '/personal/your-image.webp',
  //   imageAlt: 'Describe the image in your own words',
  // },
];
