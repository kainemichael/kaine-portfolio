import type { SideProject } from './types';

export const sideProjects: SideProject[] = [
  {
    title: 'Cove UI',
    kind: 'Design system · React',
    status: 'v0.1',
    description:
      'An open-source React design system, built in Figma and code side by side. Five components so far, with squircle corners and a warm Ember palette, installed with the shadcn CLI so you own the code.',
    collaborator: 'Solo',
    href: 'https://cove.kainee.pro',
    art: {
      src: 'side-projects/cove-ui.svg',
      alt: 'The Cove UI key cap logo above a button, a switch and a badge',
    },
  },
];
