import type { GraphicCategory, GraphicItem } from './types';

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

/** Numbered slides: "buyflowers-cheat-sheet-01", "-02" and so on, one alt text each. */
const slides = (set: string, alts: string[]) =>
  alts.map((alt, i) => img(`${set}-${String(i + 1).padStart(2, '0')}`, alt));

/** The grid, in order. Covers are 6:5, exported at 2400 × 2000. Slides keep their own size. */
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
    project: 'Emmanuel Baptist Chapel',
    title: 'Event posters',
    category: 'Social',
    image: img(
      'church-posters',
      'Three Emmanuel Baptist Chapel event posters fanned out on black, with Dominion in front.',
    ),
    slides: {
      noun: 'posters',
      images: slides('church-posters', [
        'Dominion: a silver trophy cut out over huge white letters, on a blue to orange gradient.',
        'Outpouring of the Holy Spirit: worship night poster in green, with the minister in front of stacked white type.',
        'Praise and Thanksgiving Sunday: black and white worship photos with rainbow light leaks and "Shouts of victory".',
        'Christmas carol, The Love Story: a glowing serif title over a nativity scene in green and red.',
      ]),
    },
  },
  {
    project: 'BuyFlowers',
    title: '2025 Wrapped',
    category: 'Campaigns',
    image: img(
      'buyflowers-wrapped',
      'Three pages of the BuyFlowers 2025 Wrapped report for vendors, fanned out on a maroon background.',
    ),
    slides: {
      noun: 'pages',
      images: slides('buyflowers-wrapped', [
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
    project: 'Styled by Niola',
    title: 'Logo',
    category: 'Brand',
    image: img(
      'niola',
      'The Styled by Niola monogram, two interlocking Ns in a pill shape, in white over red fabric.',
    ),
    slides: {
      noun: 'designs',
      images: slides('niola', ['The Styled by Niola logo on red fabric.']),
    },
  },
  {
    project: 'BuyFlowers',
    title: 'Flower cheat sheet carousel',
    category: 'Social',
    image: img(
      'buyflowers-cheat-sheet',
      'Three slides of the BuyFlowers flower cheat sheet carousel, fanned out on pink.',
    ),
    slides: {
      noun: 'slides',
      images: slides('buyflowers-cheat-sheet', [
        'Cover: "Your cheat sheet for never getting the wrong flowers again", over red and pink roses.',
        'Roses: when to send them, with a bouquet of mixed roses.',
        'Lilies: for big moments, with a white lily bouquet.',
        'Chrysanthemums: when you want to show up properly.',
        'House plants: the gift that keeps going.',
        '"Still not sure which one?" Order before 3pm for same-day delivery.',
      ]),
    },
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
    project: 'Ikorodu Tech Community',
    title: 'Speaker announcements',
    category: 'Social',
    image: img(
      'ikorodu-tech',
      'Two speaker posts for the Tech Your Career Forward event, side by side: the line-up and a single speaker card.',
    ),
    slides: {
      noun: 'designs',
      images: slides('ikorodu-tech', [
        'Speaker line-up: three black and white portraits on red, on a blue background, with event details below.',
        'Single speaker card: name and roles beside a black and white portrait on red.',
      ]),
    },
  },
  {
    project: 'BuyFlowers',
    title: 'International Women’s Day',
    category: 'Campaigns',
    image: img(
      'buyflowers-iwd',
      'Three BuyFlowers International Women’s Day posts, fanned out on pink.',
    ),
    slides: {
      noun: 'designs',
      images: slides('buyflowers-iwd', [
        'Happy International Women’s Day: a smiling woman with flowers, on maroon.',
        'The same post on light pink.',
        'A second maroon version with a different layout.',
        'A second light pink version.',
        'Promo version: "Every woman deserves the world", with the promo bundles.',
        'Promo version on maroon.',
      ]),
    },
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
    project: 'Zybra',
    title: 'Campaign banners',
    category: 'Campaigns',
    image: img(
      'zybra',
      'Two Zybra banners stacked on dark green: a $1,000 quest reward campaign and a savings circles promo.',
    ),
    slides: {
      noun: 'banners',
      images: slides('zybra', [
        'Zybra x Zealy campaign: win a share of a $1,000 reward, with a glowing coin and robot hand.',
        'Zybra banner: join trusted savings circles, beside a phone showing the app.',
      ]),
    },
  },
  {
    project: 'BuyFlowers',
    title: 'What gifts to pair with flowers',
    category: 'Social',
    image: img(
      'buyflowers-gift-pairings',
      'Three slides of the BuyFlowers gift pairing carousel, fanned out on pink.',
    ),
    slides: {
      noun: 'slides',
      images: slides('buyflowers-gift-pairings', [
        'Cover: "What gifts to pair with flowers", with a bouquet, a balloon and gift boxes.',
        'Flowers and perfume.',
        'Flowers and a bento cake.',
        'Flowers and helium balloons.',
        'Flowers and wine.',
        'Flowers and chocolates.',
        '"Build your bundle at buyflowers.ng", with a bouquet and gift hamper.',
        'Alternative dark cover for the carousel.',
      ]),
    },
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
    project: 'TimyShots',
    title: 'Drone services ad',
    category: 'Social',
    image: img(
      'timyshots',
      'TimyShots drone services poster on navy: "Drone services in Ilorin!" over a close-up of a drone.',
    ),
    slides: {
      noun: 'designs',
      images: slides('timyshots', [
        'TimyShots drone services poster, with booking numbers along the bottom.',
      ]),
    },
  },
  {
    project: 'BuyFlowers',
    title: 'Sign-up offer',
    category: 'Campaigns',
    image: img(
      'buyflowers-signup-offer',
      'Three "For you" sign-up offer designs in different sizes, side by side on pink.',
    ),
    slides: {
      noun: 'designs',
      images: slides('buyflowers-signup-offer', [
        'Feed post: "For you", up to 10% off when you sign up on the website.',
        'Tall version of the offer with a single bouquet.',
        'Story version with two bouquet photos.',
        'Feed post version with two bouquet photos.',
      ]),
    },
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
    project: 'BuyFlowers',
    title: 'Web banners',
    category: 'Campaigns',
    image: img(
      'buyflowers-banners',
      'Three BuyFlowers website banners stacked on pink: affordable flowers, fresh flowers from ₦17,500, free delivery.',
    ),
    slides: {
      noun: 'banners',
      images: slides('buyflowers-banners', [
        'Banner: affordable flowers and plants available on buyflowers.ng.',
        'Banner: fresh flowers as low as ₦17,500, for National Girlfriend’s Day.',
        'Banner: enjoy free delivery on the BuyFlowers app.',
      ]),
    },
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
    project: 'BuyFlowers',
    title: '10% discount',
    category: 'Social',
    image: img(
      'buyflowers-discount',
      'A feed post and a story for 10% off flower bouquets, side by side on pink.',
    ),
    slides: {
      noun: 'designs',
      images: slides('buyflowers-discount', [
        'Feed post: enjoy 10% discount on flower bouquets.',
        'Story version of the 10% discount.',
      ]),
    },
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
    project: 'BuyFlowers',
    title: 'Easter post',
    category: 'Social',
    image: img(
      'buyflowers-easter',
      'Easter post: "The greatest gift was already given", with a bouquet at the open tomb.',
    ),
    slides: {
      noun: 'designs',
      images: slides('buyflowers-easter', ['BuyFlowers Easter post.']),
    },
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
    project: 'BuyFlowers',
    title: 'Anniversary trivia story',
    category: 'Social',
    image: img(
      'buyflowers-trivia',
      'Instagram story quiz: "What day did BuyFlowers officially launch?", with four answers.',
    ),
    slides: {
      noun: 'designs',
      images: slides('buyflowers-trivia', ['BuyFlowers anniversary trivia story.']),
    },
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
