import type { GraphicCategory, GraphicItem } from './types';

/** Copy for graphics.kainee.pro, the graphic design portfolio. */
export const graphicsPage = {
  title: 'Graphic design',
  role: 'Graphic designer, Malta',
  intro:
    'Campaigns, brand identities, packaging and motion, made for print and screen. For product and web design, see my main portfolio.',
  mainPortfolio: { label: 'Product design portfolio', href: 'https://kainee.pro' },
  url: 'https://graphics.kainee.pro',
};

/** Filters, in order. "All" comes first and is added by the page. */
export const graphicCategories: GraphicCategory[] = [
  'Brand',
  'Campaigns',
  'Packaging',
  'Social',
  'Motion',
];

const img = (name: string, alt: string) => ({ src: `graphics/${name}`, alt });

/** The grid, in order. Images are 6:5, exported at 2400 × 2000. */
export const graphicItems: GraphicItem[] = [
  {
    project: 'GAMESTATE',
    title: 'Wordmark',
    category: 'Brand',
    image: img(
      'gamestate-wordmark',
      'The GAMESTATE wordmark in chunky pixel letters, with a joystick and D-pad, on a sky blue background.',
    ),
  },
  {
    project: 'daves',
    title: 'Billboard',
    category: 'Campaigns',
    image: img(
      'daves-billboard-mockup',
      'A daves app billboard against a blue sky: "The whole of daves one tap away".',
    ),
  },
  {
    project: 'GAMESTATE',
    title: 'Logo animation',
    category: 'Motion',
    image: img(
      'gamestate-wordmark',
      'The GAMESTATE logo animation: the letters jump in one by one around a joystick and D-pad.',
    ),
    video: '/videos/gamestate-logo-animation.mp4',
  },
  {
    project: 'daves',
    title: 'Pizza box',
    category: 'Packaging',
    image: img('daves-pizza-box', 'Two stacked red daves pizza boxes with a white pizza graphic.'),
  },
  {
    project: 'GAMESTATE',
    title: 'Blokk, the mascot',
    category: 'Brand',
    image: img(
      'gamestate-blokk',
      'Blokk, a pixel limestone block with a red headband, jumping above a blue ground.',
    ),
  },
  {
    project: 'daves',
    title: 'Pizza launch posts',
    category: 'Social',
    image: img(
      'daves-pizza-posts',
      'Two Instagram posts for the daves pizza launch, with the box on a blue background.',
    ),
  },
  {
    project: 'daves',
    title: 'Billboard artwork',
    category: 'Campaigns',
    image: img(
      'daves-billboard-artwork',
      'Flat artwork of the daves app billboard, with groceries flowing into the app on a phone.',
    ),
  },
  {
    project: 'daves',
    title: 'Packaging artwork',
    category: 'Packaging',
    image: img(
      'daves-packaging-artwork',
      'The daves pizza box lid artwork with its side panels laid out beside it.',
    ),
  },
  {
    project: 'GAMESTATE',
    title: 'Blokk poses',
    category: 'Brand',
    image: img(
      'gamestate-blokk-poses',
      'Blokk the mascot in four poses: waving, gaming, holding a ticket and cheering.',
    ),
  },
  {
    project: 'daves',
    title: 'Portrait poster',
    category: 'Campaigns',
    image: img(
      'daves-portrait-poster',
      'The portrait version of the daves app poster, for bus shelters and in store.',
    ),
  },
  {
    project: 'daves',
    title: 'Dieline',
    category: 'Packaging',
    image: img(
      'daves-dieline',
      'The daves pizza box dieline with cut lines, folds, bleed and safe zones.',
    ),
  },
  {
    project: 'daves',
    title: 'Receipt post',
    category: 'Social',
    image: img(
      'daves-receipt-post',
      'An Instagram post styled as a daves receipt, listing late-night snacks with funny notes.',
    ),
  },
];
