import type { SideProject } from './types';

export const sideProjects: SideProject[] = [
  {
    title: 'Cove UI',
    kind: 'Design system · Figma · React',
    status: 'In progress',
    description:
      'A design system I design in Figma and build in React side by side: tokens, components and docs from one source of truth. Five components are live and installable with the shadcn CLI, with more on the way.',
    collaborator: 'Solo',
    href: 'https://cove.kainee.pro',
    art: {
      src: 'side-projects/cove-ui.svg',
      alt: 'The Cove UI key cap logo above a button, a switch and a badge',
    },
  },
];
