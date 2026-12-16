import type { GraphicCaseStudy, GraphicCategory, GraphicItem } from './types';

/** Copy for graphics.kainee.pro, the graphic design portfolio. */
export const graphicsPage = {
  title: 'Graphic design',
  role: 'Graphic designer, Malta',
  intro:
    'Campaigns, social content, brand identities, packaging and motion, made for print and screen. For product and web design, see my main portfolio.',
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

/** Numbered images: "buyflowers-cheat-sheet-01", "-02" and so on, one alt text each. */
const numbered = (set: string, alts: string[]) =>
  alts.map((alt, i) => ({ image: img(`${set}-${String(i + 1).padStart(2, '0')}`, alt) }));

/* ------------------------------------------------------------------ */
/* Case studies: each has a card on the grid and a page of its own.   */
/* ------------------------------------------------------------------ */

const gamestate: GraphicCaseStudy = {
  slug: 'gamestate',
  project: 'GAMESTATE',
  tagline: 'Identity for a gaming festival in Malta',
  summary:
    'A self-initiated brand for a fictional gaming and tech festival in Malta, in the spirit of TECHXPO. A pixel wordmark with a joystick and D-pad built into the letters, a Mediterranean arcade palette, a power-up logo animation and Blokk, a limestone block mascot.',
  context: 'Self-initiated, 2026',
  categories: ['Brand', 'Motion'],
  cover: img(
    'gamestate-wordmark',
    'The GAMESTATE wordmark in chunky pixel letters, with a joystick and D-pad, on a sky blue background.',
  ),
  sections: [
    {
      title: 'Wordmark',
      note: 'GAME is drawn larger so the D-pad can sit tight in the top right corner, with the joystick standing in for the I.',
      columns: 2,
      pieces: [
        {
          image: img(
            'gamestate-wordmark',
            'The GAMESTATE wordmark in chunky pixel letters, with a joystick and D-pad, on a sky blue background.',
          ),
        },
        {
          image: img(
            'gamestate-wordmark',
            'The GAMESTATE logo animation: the letters jump in one by one around a joystick and D-pad.',
          ),
          video: '/videos/gamestate-logo-animation.mp4',
        },
      ],
    },
    {
      title: 'Blokk, the mascot',
      note: 'A block of Maltese limestone with a red headband, built from the same pixel grid as the wordmark.',
      columns: 2,
      pieces: [
        {
          image: img(
            'gamestate-blokk',
            'Blokk, a pixel limestone block with a red headband, jumping above a blue ground.',
          ),
        },
        {
          image: img(
            'gamestate-blokk-poses',
            'Blokk the mascot in four poses: waving, gaming, holding a ticket and cheering.',
          ),
        },
      ],
    },
  ],
};

const daves: GraphicCaseStudy = {
  slug: 'daves',
  project: 'daves',
  tagline: 'App launch and pizza packaging for a Maltese grocer',
  summary:
    'Concept work for daves Food Stores: an out-of-home campaign for the daves app, packaging for a new pizza line, and the social posts that launch them.',
  context: 'Concept for daves Food Stores, 2026',
  categories: ['Campaigns', 'Packaging', 'Social'],
  cover: img(
    'daves-billboard-mockup',
    'A daves app billboard against a blue sky: "The whole of daves one tap away".',
  ),
  link: { label: 'Read the full case study', href: 'https://kainee.pro/work/daves/' },
  sections: [
    {
      title: 'App campaign',
      note: 'One message, "The whole of daves one tap away", carried from a roadside billboard to bus shelters and in store.',
      columns: 2,
      pieces: [
        {
          image: img(
            'daves-billboard-mockup',
            'A daves app billboard against a blue sky: "The whole of daves one tap away".',
          ),
        },
        {
          image: img(
            'daves-billboard-artwork',
            'Flat artwork of the daves app billboard, with groceries flowing into the app on a phone.',
          ),
        },
        {
          image: img(
            'daves-portrait-poster',
            'The portrait version of the daves app poster, for bus shelters and in store.',
          ),
        },
      ],
    },
    {
      title: 'Pizza packaging',
      note: 'A red box that reads from across the aisle, with the print-ready dieline.',
      columns: 2,
      pieces: [
        {
          image: img(
            'daves-pizza-box',
            'Two stacked red daves pizza boxes with a white pizza graphic.',
          ),
        },
        {
          image: img(
            'daves-packaging-artwork',
            'The daves pizza box lid artwork with its side panels laid out beside it.',
          ),
        },
        {
          image: img(
            'daves-dieline',
            'The daves pizza box dieline with cut lines, folds, bleed and safe zones.',
          ),
        },
      ],
    },
    {
      title: 'Social',
      columns: 2,
      pieces: [
        {
          image: img(
            'daves-pizza-posts',
            'Two Instagram posts for the daves pizza launch, with the box on a blue background.',
          ),
        },
        {
          image: img(
            'daves-receipt-post',
            'An Instagram post styled as a daves receipt, listing late-night snacks with funny notes.',
          ),
        },
      ],
    },
  ],
};

const buyflowers: GraphicCaseStudy = {
  slug: 'buyflowers',
  project: 'BuyFlowers',
  tagline: 'Social, campaigns and a year-end report for a flower delivery app',
  summary:
    'Design work for BuyFlowers Nigeria, an online florist: a 2025 Wrapped report for the vendors on the platform, Instagram carousels that help people pick the right flowers, sign-up offers, web banners and seasonal posts.',
  context: 'BuyFlowers Nigeria, 2025 to 2026',
  categories: ['Campaigns', 'Social'],
  cover: img(
    'buyflowers',
    'Three BuyFlowers designs side by side on pink: the 2025 Wrapped opening page, the flower cheat sheet and an International Women’s Day post.',
  ),
  sections: [
    {
      title: '2025 Wrapped',
      note: 'A year-end report for each vendor on the platform, in the style of Spotify Wrapped: orders, best month, top bouquets and sales.',
      columns: 4,
      pieces: numbered('buyflowers-wrapped', [
        'Opening page: your 2025 Wrapped, a snapshot of the year with BuyFlowers.',
        '1,153+ orders completed this year, over a big pink flower.',
        '"Now let’s look at when things really took off."',
        'Best month of the year: July, on maroon.',
        '"Some flowers stole the spotlight."',
        'Your top performers: the three best-selling bouquets.',
        '10,694+ stems delivered.',
        'Most popular: Red Roses with Gypso.',
        '"Your effort had real value. Let’s see what it added up to."',
        '₦10M+ made in sales, ranked in the top 10% of vendors.',
        '"A quick recap of your 2025 with us."',
        'Quick recap: the year’s numbers in a list.',
        '"You did really well. Here’s our final takeaway."',
        'Our feedback: a short note on the vendor’s service.',
        'Closing page: "This is just the beginning."',
      ]),
    },
    {
      title: 'Flower cheat sheet',
      note: 'An Instagram carousel on which flowers suit which moment.',
      columns: 3,
      pieces: numbered('buyflowers-cheat-sheet', [
        'Cover: "Your cheat sheet for never getting the wrong flowers again", over red and pink roses.',
        'Roses: when to send them, with a bouquet of mixed roses.',
        'Lilies: for big moments, with a white lily bouquet.',
        'Chrysanthemums: when you want to show up properly.',
        'House plants: the gift that keeps going.',
        '"Still not sure which one?" Order before 3pm for same-day delivery.',
      ]),
    },
    {
      title: 'What gifts to pair with flowers',
      note: 'A carousel that pushes add-ons, ending on the bundle builder.',
      columns: 4,
      pieces: numbered('buyflowers-gift-pairings', [
        'Cover: "What gifts to pair with flowers", with a bouquet, a balloon and gift boxes.',
        'Flowers and perfume.',
        'Flowers and a bento cake.',
        'Flowers and helium balloons.',
        'Flowers and wine.',
        'Flowers and chocolates.',
        '"Build your bundle at buyflowers.ng", with chocolates, wine and roses.',
      ]),
    },
    {
      title: 'Offers',
      note: 'Sign-up and discount offers, sized for the feed and stories.',
      columns: 4,
      pieces: [
        ...numbered('buyflowers-signup-offer', [
          'Feed post: "For you", up to 10% off when you sign up on the website, over pink roses.',
          'Tall version of the "For you" offer.',
          'Story version with two bouquet photos.',
          'Feed post version with two bouquet photos.',
        ]),
        ...numbered('buyflowers-discount', [
          'Feed post: enjoy 10% discount on flower bouquets.',
          'Story version of the 10% discount.',
        ]),
      ],
    },
    {
      title: 'Web banners',
      columns: 2,
      pieces: numbered('buyflowers-banners', [
        'Banner: affordable flowers and plants available on buyflowers.ng.',
        'Banner: fresh flowers as low as ₦17,500, for National Girlfriend’s Day.',
        'Banner: enjoy free delivery on the BuyFlowers app.',
      ]),
    },
    {
      title: 'Seasonal posts',
      columns: 3,
      pieces: [
        ...numbered('buyflowers-iwd', [
          'International Women’s Day: a smiling woman holding roses, with "Every woman deserves the world. Start with flowers."',
        ]),
        ...numbered('buyflowers-easter', [
          'Easter post: "The greatest gift was already given", with a bouquet at the open tomb.',
        ]),
        ...numbered('buyflowers-trivia', [
          'Anniversary story quiz: "What day did BuyFlowers officially launch?", with four answers.',
        ]),
      ],
    },
  ],
};

export const graphicCaseStudies: GraphicCaseStudy[] = [gamestate, daves, buyflowers];

export const getGraphicCaseStudy = (slug: string) =>
  graphicCaseStudies.find((study) => study.slug === slug);

/* ------------------------------------------------------------------ */
/* Single pieces: a tile each, no page.                                */
/* ------------------------------------------------------------------ */

const church = 'Emmanuel Baptist Chapel';

const items = {
  dominion: {
    project: church,
    title: 'Dominion',
    category: 'Social',
    image: img(
      'church-posters-01',
      'Dominion: a silver trophy cut out over huge white letters, on a blue to orange gradient.',
    ),
  },
  outpouring: {
    project: church,
    title: 'Outpouring of the Holy Spirit',
    category: 'Social',
    image: img(
      'church-posters-02',
      'Worship night poster in green, with the minister in front of stacked white type.',
    ),
  },
  thanksgiving: {
    project: church,
    title: 'Shouts of Victory',
    category: 'Social',
    image: img(
      'church-posters-03',
      'Praise and Thanksgiving Sunday: black and white worship photos with rainbow light leaks.',
    ),
  },
  carol: {
    project: church,
    title: 'The Love Story',
    category: 'Social',
    image: img(
      'church-posters-04',
      'Christmas carol poster: a glowing serif title over a nativity scene in green and red.',
    ),
  },
  niola: {
    project: 'Styled by Niola',
    title: 'Logo',
    category: 'Brand',
    fill: true,
    image: img(
      'niola-01',
      'The Styled by Niola monogram, two interlocking Ns in a pill shape, in white over red fabric.',
    ),
  },
  speakers: {
    project: 'Ikorodu Tech Community',
    title: 'Speaker line-up',
    category: 'Social',
    image: img(
      'ikorodu-tech-01',
      'Speaker line-up for Tech Your Career Forward: three black and white portraits on red, on blue.',
    ),
  },
  speaker: {
    project: 'Ikorodu Tech Community',
    title: 'Speaker card',
    category: 'Social',
    image: img(
      'ikorodu-tech-02',
      'Single speaker card: name and roles beside a black and white portrait on red.',
    ),
  },
  timyshots: {
    project: 'TimyShots',
    title: 'Drone services ad',
    category: 'Social',
    image: img(
      'timyshots-01',
      'TimyShots poster on navy: "Drone services in Ilorin!" over a close-up of a drone.',
    ),
  },
  zybraQuest: {
    project: 'Zybra',
    title: 'Quest campaign',
    category: 'Campaigns',
    image: img(
      'zybra-01',
      'Zybra x Zealy campaign: win a share of a $1,000 reward, with a glowing coin and robot hand.',
    ),
  },
  zybraBanner: {
    project: 'Zybra',
    title: 'Savings circles banner',
    category: 'Campaigns',
    image: img(
      'zybra-02',
      'Zybra banner: join trusted savings circles, beside a phone showing the app.',
    ),
  },
  kwiek: {
    project: 'kwiek (concept)',
    title: 'Grocery delivery poster',
    category: 'Campaigns',
    image: img(
      'kwiek-poster',
      'kwiek poster on blue: "Island essentials, delivered quick." above a red basket of Maltese groceries, with a QR code footer.',
    ),
  },
  rivoNameCheck: {
    project: 'Rivo',
    title: 'Name check ad',
    category: 'Social',
    image: img(
      'rivo-name-check',
      'Rivo ad on green: a laughing woman under the headline "Every payee name is checked before your money moves."',
    ),
  },
  rivoRightPerson: {
    project: 'Rivo',
    title: 'Pay the right person ad',
    category: 'Social',
    image: img(
      'rivo-right-person',
      'Rivo ad on mint: "Pay the right person. Every time." with hands holding a phone and name-check chips on orbit lines.',
    ),
  },
  habba1: {
    project: 'Ħabba (concept)',
    title: 'Small grains, big harvest',
    category: 'Campaigns',
    image: img(
      'habba-01',
      'Isometric illustration of coin stacks growing in a limestone planter, under "Small grains, Big harvest".',
    ),
  },
  habba2: {
    project: 'Ħabba (concept)',
    title: 'Your first step into the markets',
    category: 'Campaigns',
    image: img(
      'habba-02',
      'Isometric blue stairs with stacks of coloured cards on each step, under "Your first step into the markets."',
    ),
  },
  habba3: {
    project: 'Ħabba (concept)',
    title: 'Merry Christmas',
    category: 'Campaigns',
    image: img(
      'habba-03',
      'Isometric gift boxes and a coin stack on orange, under "Merry Christmas" and "Celebrate and don’t liquidate".',
    ),
  },
  habba4: {
    project: 'Ħabba (concept)',
    title: 'Lock it and watch it grow',
    category: 'Campaigns',
    image: img(
      'habba-04',
      'Isometric gold safe with a sprout growing from coins on top, in front of a coral sun on navy.',
    ),
  },
} satisfies Record<string, GraphicItem>;

export type GraphicGridEntry =
  { kind: 'case'; study: GraphicCaseStudy } | { kind: 'item'; item: GraphicItem };

const c = (study: GraphicCaseStudy): GraphicGridEntry => ({ kind: 'case', study });
const i = (item: GraphicItem): GraphicGridEntry => ({ kind: 'item', item });

/** The grid, in order: the three case studies first, then the single pieces. */
export const graphicGrid: GraphicGridEntry[] = [
  c(daves),
  c(buyflowers),
  c(gamestate),
  i(items.habba1),
  i(items.kwiek),
  i(items.rivoNameCheck),
  i(items.habba2),
  i(items.dominion),
  i(items.rivoRightPerson),
  i(items.habba3),
  i(items.niola),
  i(items.habba4),
  i(items.outpouring),
  i(items.speakers),
  i(items.timyshots),
  i(items.thanksgiving),
  i(items.zybraQuest),
  i(items.carol),
  i(items.speaker),
  i(items.zybraBanner),
];
