import type { Shot } from './types';

const src = (name: string) => `explorations/${name}`;

/**
 * The Explorations gallery, in order. Device mockups sit roughly every fourth item.
 * Shots with `dark` get a light/dark chip; they follow the site theme until the visitor
 * picks a mode on the chip. Exported from the "Export · Website images" page in Figma.
 */
export const shots: Shot[] = [
  {
    project: 'Onda',
    title: 'Merchant dashboard',
    industry: 'Fintech',
    shape: 'landscape',
    image: {
      src: src('onda-home'),
      alt: "Onda merchant dashboard: the next payout, where the week's sales went, a weekly sales chart and the latest payments.",
    },
  },
  {
    project: 'Pip',
    title: 'XP leaderboard',
    industry: 'iGaming · Crypto',
    shape: 'landscape',
    image: {
      src: src('pip-xp-leaderboard-light'),
      alt: "Pip XP leaderboard on the web, ranking players by XP with the viewer's own row highlighted.",
    },
    dark: {
      src: src('pip-xp-leaderboard-dark'),
      alt: "Pip XP leaderboard on the web in dark mode, ranking players by XP with the viewer's own row highlighted.",
    },
  },
  {
    project: 'Tend',
    title: 'Pick a time',
    industry: 'Health tech',
    shape: 'portrait',
    image: {
      src: src('tend-pick-a-time'),
      alt: 'Tend booking card for a doctor: a December date strip, morning time slots and a Book button.',
    },
  },
  {
    project: 'Onda',
    title: 'Mobile home',
    industry: 'Fintech',
    shape: 'portrait',
    image: {
      src: src('mockup-onda-hand'),
      alt: "Onda's mobile home screen on an iPhone held in a hand.",
    },
  },
  {
    project: 'Crate',
    title: 'Shop dashboard',
    industry: 'E-commerce',
    shape: 'landscape',
    image: {
      src: src('crate-home-light'),
      alt: "Crate shop dashboard home with today's sales, orders that need attention and a weekly sales chart.",
    },
    dark: {
      src: src('crate-home-dark'),
      alt: "Crate shop dashboard home in dark mode with today's sales, orders that need attention and a weekly sales chart.",
    },
  },
  {
    project: 'Tend',
    title: 'Care thread',
    industry: 'Health tech',
    shape: 'landscape',
    image: {
      src: src('tend-care-thread'),
      alt: 'Tend care thread: a conversation between a patient and their care team, with the list of threads beside it.',
    },
  },
  {
    project: 'Pip',
    title: 'Rewards and missions',
    industry: 'iGaming · Crypto',
    shape: 'landscape',
    image: {
      src: src('pip-rewards-mobile-light'),
      alt: 'Pip rewards on two phone screens: a rewards balance, a daily check-in and weekly progress.',
    },
    dark: {
      src: src('pip-rewards-mobile-dark'),
      alt: 'Pip rewards on two phone screens in dark mode: a rewards balance, a daily check-in and weekly progress.',
    },
  },
  {
    project: 'Tend',
    title: 'Choose a time',
    industry: 'Health tech',
    shape: 'landscape',
    image: {
      src: src('mockup-tend-rocks'),
      alt: "Tend's choose-a-time screen on an iPhone resting on dark rocks.",
    },
  },
  {
    project: 'Crate',
    title: 'Search',
    industry: 'E-commerce',
    shape: 'portrait',
    image: {
      src: src('crate-search-light'),
      alt: 'Crate search results grouped into products and orders, with an option to add the search term as a new product.',
    },
    dark: {
      src: src('crate-search-dark'),
      alt: 'Crate search in dark mode: results grouped into products and orders, with an option to add the search term as a new product.',
    },
  },
  {
    project: 'Onda',
    title: 'Dispute',
    industry: 'Fintech',
    shape: 'landscape',
    image: {
      src: src('onda-dispute'),
      alt: 'Onda dispute screen for a customer who says their order never arrived, with the evidence to send back.',
    },
  },
  {
    project: 'Pip',
    title: 'Deposit',
    industry: 'iGaming · Crypto',
    shape: 'landscape',
    image: {
      src: src('pip-deposit-light'),
      alt: 'Pip deposit screen: pick a coin and network, then send to the wallet address shown with a QR code.',
    },
    dark: {
      src: src('pip-deposit-dark'),
      alt: 'Pip deposit screen in dark mode: pick a coin and network, then send to the wallet address shown with a QR code.',
    },
  },
  {
    project: 'Pip',
    title: 'Rewards',
    industry: 'iGaming · Crypto',
    shape: 'portrait',
    image: { src: src('mockup-pip-rewards'), alt: "Pip's rewards screen on an angled iPhone." },
  },
  {
    project: 'Tend',
    title: 'Visit controls',
    industry: 'Health tech',
    shape: 'portrait',
    image: {
      src: src('tend-visit-controls'),
      alt: 'Tend video visit controls: camera, microphone and end-call buttons with the visit timer.',
    },
  },
  {
    project: 'Crate',
    title: 'Order board',
    industry: 'E-commerce',
    shape: 'landscape',
    image: {
      src: src('crate-order-board-light'),
      alt: 'Crate web shop order board with orders in columns from new through to shipped.',
    },
    dark: {
      src: src('crate-order-board-dark'),
      alt: 'Crate web shop order board in dark mode with orders in columns from new through to shipped.',
    },
  },
  {
    project: 'Onda',
    title: 'Home, payout and dispute',
    industry: 'Fintech',
    shape: 'landscape',
    image: {
      src: src('onda-mobile'),
      alt: 'Onda on three phone screens: home, payout details and a dispute.',
    },
  },
  {
    project: 'Crate',
    title: 'Orders',
    industry: 'E-commerce',
    shape: 'portrait',
    image: {
      src: src('mockup-crate-hands'),
      alt: "Crate's orders screen on an iPhone held in two hands.",
    },
  },
  {
    project: 'Pip',
    title: 'Mobile leaderboard',
    industry: 'iGaming · Crypto',
    shape: 'landscape',
    image: {
      src: src('pip-mobile-leaderboard-light'),
      alt: 'Pip XP leaderboard on two phone screens.',
    },
    dark: {
      src: src('pip-mobile-leaderboard-dark'),
      alt: 'Pip XP leaderboard on two phone screens in dark mode.',
    },
  },
  {
    project: 'Tend',
    title: 'Doctor',
    industry: 'Health tech',
    shape: 'landscape',
    image: {
      src: src('tend-doctor'),
      alt: "Tend doctor profile with the doctor's experience and reviews, and a panel for booking a visit.",
    },
  },
  {
    project: 'Crate',
    title: 'Home, orders and search',
    industry: 'E-commerce',
    shape: 'landscape',
    image: {
      src: src('crate-mobile-light'),
      alt: 'Crate on three phone screens: home, orders and search.',
    },
    dark: {
      src: src('crate-mobile-dark'),
      alt: 'Crate on three phone screens in dark mode: home, orders and search.',
    },
  },
  {
    project: 'Tend',
    title: 'Care thread on mobile',
    industry: 'Health tech',
    shape: 'portrait',
    image: { src: src('mockup-tend-care-thread'), alt: "Tend's care thread on an angled iPhone." },
  },
];

/** The landing page shows the first few, then "Load more" leads to the full gallery. */
export const LANDING_SHOT_COUNT = 6;
