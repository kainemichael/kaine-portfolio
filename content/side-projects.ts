import type { SideProject } from './types';

export const sideProjects: SideProject[] = [
  {
    title: 'Cove UI',
    kind: 'Design system · Figma · React',
    status: 'In progress',
    description:
      'A design system for Figma and React: tokens, components and docs from one source of truth. Five components are live in React and installable with the shadcn CLI. The Figma kit is on the way.',
    collaborator: 'Solo',
    href: 'https://cove.kainee.pro',
    art: {
      src: 'side-projects/cove-ui.svg',
      alt: 'The Cove UI key cap logo above a button, a switch and a badge',
    },
  },
  {
    title: '29 days of Framer',
    kind: 'Challenge · Framer',
    status: 'Complete',
    description:
      'One Framer build a day for 29 days, from Amarachi Iwueze’s daily build challenge: hero sections, menus, galleries and interactions, all live.',
    collaborator: 'Hosted by Amarachi Iwueze',
    href: '/side-projects/29-days-framer/',
    art: {
      src: 'side-projects/29-days-framer.svg',
      alt: 'A grid of twenty nine numbered tiles, the last one highlighted',
    },
  },
];
