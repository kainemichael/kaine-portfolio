import type { CaseStudy } from '../types';

const visual = (name: string, alt: string, caption?: string) => ({
  type: 'visual' as const,
  image: { src: `daves/${name}`, alt },
  ...(caption ? { caption } : {}),
});

/**
 * Unsolicited concept made for Michael's Graphic Designer application to daves Food Stores.
 * Unlisted: reachable only by its link, kept out of Work, the landing page, the sitemap and search.
 */
export const daves: CaseStudy = {
  slug: 'daves',
  title: 'daves',
  industry: 'Retail · Grocery',
  tagline: 'Two campaigns for a 24/7 local grocer, from billboard to pizza box',
  summary:
    'An unsolicited concept for daves Food Stores: an app launch campaign for outdoor and print, and a new in-store pizza with its own packaging and social posts.',
  rowDescription:
    'App launch and pizza launch campaigns for daves Food Stores, across outdoor, social and packaging.',
  teaser: 'Two campaigns for a 24/7 local grocer, from billboard to pizza box.',
  role: 'Graphic designer',
  year: '2026',
  tags: ['Campaign', 'Packaging', 'Concept'],
  unlisted: true,
  meta: [
    { key: 'Type', value: 'Unsolicited concept' },
    { key: 'Work', value: 'Outdoor, print, social, packaging' },
    { key: 'Year', value: '2026' },
  ],
  cover: {
    src: 'covers/daves',
    alt: 'A daves billboard against a blue sky: groceries spill out of a frame into the daves app on a phone.',
  },
  blocks: [
    visual(
      '01-billboard-mockup',
      'The daves app launch billboard on a roadside structure: "The whole of daves one tap away", with groceries flowing into the app on a phone.',
    ),
    {
      type: 'text',
      label: 'Overview',
      heading: 'A local grocer that never closes, shown at every size',
      body: [
        'daves is a growing chain of 24/7 food stores. I made this concept to show how I would work on its marketing: two campaigns that share one look, carried from a roadside billboard down to a pizza box and a phone screen.',
        'This is a self-initiated concept, made for my application to daves Food Stores. It is not commissioned by or affiliated with daves. Prices, offers and app screens are illustrative.',
      ],
    },
    {
      type: 'text',
      label: 'Campaign 01',
      heading: 'The whole of daves, one tap away',
      body: [
        'The first campaign launches the daves app. The idea is simple: everything on the shelves, any hour, from your phone. Fresh food and essentials spill out of a frame and into the app, so the product and the shop read as one.',
      ],
      items: [
        {
          title: 'One system, three formats',
          body: 'A wide billboard, a portrait poster for bus shelters and in store, and the app screen inside both, built from the same grid and type.',
        },
        {
          title: 'Brand first',
          body: 'daves red for the name and the calls to action, a clear blue sky behind, and a QR code with the store badges so the poster leads straight to the download.',
        },
      ],
    },
    visual(
      '02-billboard-artwork',
      'Flat artwork of the daves app billboard: headline on the left, groceries and the app on a phone on the right, with store badges and a QR code.',
      'Billboard artwork',
    ),
    visual(
      '03-portrait-poster',
      'The portrait version of the app launch poster, with the headline at the top and groceries flowing into the app below.',
      'Portrait poster for bus shelters and in store',
    ),
    {
      type: 'text',
      label: 'Campaign 02',
      heading: 'Pizza night? Any night.',
      body: [
        'The second campaign launches a pizza freshly baked in store. Because daves is open all day and all night, the line writes itself: pizza night can be any night.',
      ],
      items: [
        {
          title: 'Packaging that is the ad',
          body: 'A bold red box with a pizza drawn as a single graphic, a pattern of hand-drawn ingredients and an "Open 24/7" badge, so the box works on the shelf, in the hand and in photos.',
        },
        {
          title: 'Print-ready',
          body: 'A full dieline for a 330 × 330 × 40 mm box, with cut, fold, bleed and safe zones marked, and side panels that carry the 24/7 message.',
        },
        {
          title: 'Social to match',
          body: 'Launch posts in the same red and blue, with a clear price, the offer dates and where to buy.',
        },
      ],
    },
    visual(
      '04-pizza-box',
      'Two stacked daves pizza boxes in red with a white pizza graphic and the line "enjoy the taste of sweetness".',
    ),
    visual(
      '05-packaging-artwork',
      'Flat artwork for the daves pizza box lid, with the front and side panels below it.',
      'Lid and side panel artwork',
    ),
    visual(
      '06-dieline',
      'The daves pizza box dieline, showing the printed outer face with cut lines, folds, bleed and safe zones, and a legend.',
      'Dieline, 330 × 330 × 40 mm',
    ),
    visual(
      '07-pizza-posts',
      'Two Instagram posts for the daves pizza launch, showing the box on a blue background with the price, €6.99.',
      'Launch posts for Instagram',
    ),
    {
      type: 'text',
      label: 'Social',
      heading: 'Your local, 24/7',
      body: [
        'A brand post written as a late-night receipt: real basket items with honest notes beside them, ending with "We never close. Thank you, come again (literally any time)." It shows how the tone can stay warm and a little funny while the layout stays on brand.',
      ],
    },
    visual(
      '08-receipt-post',
      'An Instagram post styled as a crumpled daves receipt held up in a store aisle, listing late-night snacks with funny notes.',
      'Brand post for Instagram',
    ),
    {
      type: 'text',
      label: 'How I worked',
      heading: 'From brief to print files',
      items: [
        {
          title: 'Brief and brand',
          body: 'I started from what daves already stands for: local, always open, good value. I kept the red name and built everything else around it.',
        },
        {
          title: 'One look, many formats',
          body: 'Every piece shares the same type, colours and illustration style, so a billboard, a box and a post feel like the same brand.',
        },
        {
          title: 'Made for production',
          body: 'Designed in Figma, with the box laid out on a full dieline so the artwork can go to a printer.',
        },
      ],
    },
  ],
};
