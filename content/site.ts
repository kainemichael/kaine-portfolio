import type { IconName } from '@/components/Icon/paths';

/** Site-wide content: who, where, how to get in touch. */
export const site = {
  name: 'Michael Kaine',
  role: 'Product designer, Malta',
  /** The live address, used for the sitemap and share previews. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a preview domain). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kainee.pro',
  description:
    'Michael Kaine designs careful products for startups and SaaS teams, and builds their sites in Framer.',
  email: 'kainemichael4@gmail.com',
  /** Shown as icons in the footer, in this order. Leave `href` empty to hide one. */
  socials: [
    { label: 'X', href: 'https://x.com/kainemichaell', icon: 'x' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-kaine/', icon: 'linkedin' },
    { label: 'Dribbble', href: 'https://dribbble.com/michaelkaine', icon: 'dribbble' },
    { label: 'Instagram', href: 'https://www.instagram.com/kaine.michaell/', icon: 'instagram' },
    { label: 'Contra', href: 'https://contra.com/kainemichaell', icon: 'contra' },
  ] satisfies { label: string; href: string; icon: IconName }[],
  /** The footer clock shows the time here. */
  timeZone: { id: 'Europe/Malta', label: 'Malta' },
};

export const hero = {
  headshot: { src: 'about/headshot', alt: 'Portrait of Michael Kaine' },
  heading: 'Hi, I’m Michael Kaine, your design partner',
  intro:
    'I design products people can find their way through, build the sites that bring people to them, and also experiment and build with AI. As a Product Designer and Framer developer, I take products from the first flow to a finished interface, with a design system underneath and a live site when it helps.',
  /** Smaller grey paragraph under the statement. Hidden for now (Dec 2026); set visible to true to show it. */
  background: {
    visible: false,
    text: 'Since June 2026 I’ve led design at Synqop, a programme-operations software product, as its Product Designer. Before that I designed web experiences at Ennoble Technologies & Robotics. I’m based in Malta and work with startups, SaaS teams and agencies.',
  },
};

export const sections = {
  caseStudies: {
    title: 'Case studies',
    description: 'End-to-end product work, from the problem to the shipped interface.',
    link: 'See all case studies',
  },
  explorations: {
    title: 'Explorations',
    description: 'Smaller UI studies and concepts I design to try ideas out.',
    link: 'Load more',
  },
  sideProjects: {
    /** Hidden for now (Dec 2026). Set to true to show the section on the landing page again. */
    visible: false,
    title: 'Side projects',
    description: 'Tools and experiments I build on the side, not always design.',
  },
};

/**
 * Experience on the landing page (where Side projects was). Leave `period` out
 * until the dates are confirmed; the row shows without them.
 */
export const experience = {
  title: 'Experience',
  description: 'Where I’ve worked so far.',
  roles: [
    { role: 'Product Designer', organisation: 'Synqop', period: 'Jun 2026 to present' },
    { role: 'Framer Developer', organisation: 'Freelance' },
    {
      role: 'User Interface Designer',
      organisation: 'Ennoble Technologies & Robotics',
      period: 'Jun 2025 to Aug 2026',
    },
    {
      role: 'User Interface and User Experience Designer',
      organisation: 'BabsDesignBytes',
      period: 'Jan 2025 to Mar 2025',
    },
    {
      role: 'Design Team Lead',
      organisation: 'Google Developer Student Clubs, Kwara State University',
      period: 'Jul 2023 to Jul 2024',
    },
  ] satisfies { role: string; organisation: string; period?: string }[],
  /** Michael’s CV (public/resume.pdf). Replace the file to update it. */
  resume: { href: '/resume.pdf' },
};

export const about = {
  /** Hidden for now (Dec 2026): the section, its nav tab and the hero's About me button. Set to true to bring them back. */
  visible: false,
  label: 'About',
  heading: 'Design first, then build',
  body: [
    'I’m a product designer and Framer developer, and I recently moved to Malta from Lagos. I design products from the first flow to the finished interface, lead design at Synqop, and build sites in Framer as a Framer Expert.',
    'Outside client work I build tools for designers, like Kroma, a pair of Figma and Framer plugins that move colour styles and variables between the two. I’ve also set myself a 30-day Framer challenge, a new component or page each day, and before all this I led the design team at Google Developer Student Clubs, Kwara State University.',
  ],
  services: ['Product design', 'UI design', 'Design systems', 'Framer development'],
};

/** The call to action at the top of the footer, on every page. */
export const contact = {
  heading: 'Have something that needs designing? Let’s talk.',
  body: 'Whether it’s a new product or one that needs a second look, I’d like to hear about it.',
  action: 'Email me',
  /** Shown with a green dot beside the button. Set to an empty string to hide it. */
  availability: 'Available for new projects',
};

export const workPage = {
  title: 'Work',
  intro: 'Case studies that go deep on one hard moment, and smaller explorations of single flows.',
};
