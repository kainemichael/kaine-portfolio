/**
 * 29 days of Framer: one build a day from @IwuezeAmarachi's 30 day challenge.
 * Day 30 was a portfolio, so it is left out here.
 *
 * Each day's still lives at public/images/stills/day-01.jpg (1200 x 750) and is
 * filled in below. A day can set its own `poster` to override it, and a `video`
 * (plays muted on hover) once the recordings are ready.
 */

export type ChallengeDay = {
  day: number;
  title: string;
  summary: string;
  /** ISO date the build was posted. */
  date: string;
  preview: string;
  post: string;
  poster?: string;
  video?: string;
};

export const challenge = {
  title: '29 days of Framer',
  intro:
    'A daily build challenge hosted by Amarachi Iwueze (@IwuezeAmarachi). Each day she posted a design to recreate in 18 hours, and the job was to bring it to life with interactions. I rebuilt every one in Framer, mostly with native tools, a few with code components made with Framer Agent. Every build is live, and the X post for each one has a screen recording.',
  host: {
    name: 'Amarachi Iwueze',
    handle: '@IwuezeAmarachi',
    href: 'https://x.com/IwuezeAmarachi',
  },
  span: 'June to August 2026',
};

const x = (id: string) => `https://x.com/kainemichaell/status/${id}`;

const days: ChallengeDay[] = [
  {
    day: 1,
    title: 'Koffi page',
    summary: 'A coffee brand page brought to life, with a card overlap effect on the second image.',
    date: '2026-06-01',
    preview: 'https://amazing-room-894786.framer.app',
    post: x('2061556308772368774'),
  },
  {
    day: 2,
    title: 'Flip card ticker',
    summary: 'Cards that scroll like a ticker and flip over on hover to show the back.',
    date: '2026-06-03',
    preview: 'https://serene-leprechaun-652840.framer.app',
    post: x('2062314351818629454'),
  },
  {
    day: 3,
    title: 'WEME hero',
    summary: 'Staggered card entrance and hover lift, with a circular reveal on mobile.',
    date: '2026-08-03',
    preview: 'https://day3-weme.framer.website',
    post: x('2084188268682506598'),
  },
  {
    day: 4,
    title: 'Apex footer',
    summary: 'Blobs that drop and settle with gravity, and fall back when you drag them.',
    date: '2026-08-04',
    preview: 'https://day4-footer.framer.website',
    post: x('2084559967756153243'),
  },
  {
    day: 5,
    title: 'Pricing cards',
    summary: 'A monthly and yearly toggle with live prices, and a colour change on hover.',
    date: '2026-08-05',
    preview: 'https://day5-pricing-cards.framer.website',
    post: x('2084911031038390352'),
  },
  {
    day: 6,
    title: 'Photo ledge',
    summary:
      'Polaroids you can drag anywhere on the board. A code component made with Framer Agent.',
    date: '2026-08-06',
    preview: 'https://day6-photo-ledge.framer.media',
    post: x('2085284240137281598'),
  },
  {
    day: 7,
    title: 'Gallery',
    summary:
      'Thumbnails swap the main image on desktop and open an overlay on mobile. Built with variables.',
    date: '2026-08-07',
    preview: 'https://day7-gallery.framer.website',
    post: x('2085651661058462099'),
  },
  {
    day: 8,
    title: 'Film listing',
    summary: 'A fixed centre image that swaps to match the title scrolling past it.',
    date: '2026-08-08',
    preview: 'https://day8-maxeene.framer.website',
    post: x('2086123733740126268'),
  },
  {
    day: 9,
    title: 'Film listing, responsive',
    summary: 'Day 8 made responsive: the scroll effect stays on desktop, mobile gets cards.',
    date: '2026-08-09',
    preview: 'https://day8-maxeene.framer.website',
    post: x('2086393298768318932'),
  },
  {
    day: 10,
    title: 'Snake trail tags',
    summary:
      'A cursor trail of tags that wiggle on click. A code component made with Framer Agent.',
    date: '2026-08-10',
    preview: 'https://day10-tech-stack.framer.website',
    post: x('2086764482961748251'),
  },
  {
    day: 11,
    title: 'Payroll hero',
    summary: 'A fintech hero with a parallax gorilla, a logo ticker and a custom cursor.',
    date: '2026-08-11',
    preview: 'https://day11-payroll.framer.website',
    post: x('2087091397996503490'),
  },
  {
    day: 12,
    title: 'Synergy crypto hero',
    summary: 'A 3D cube you can spin freely that eases back into an idle rotation.',
    date: '2026-08-12',
    preview: 'https://day12-synergy.framer.website',
    post: x('2087451269635952933'),
  },
  {
    day: 13,
    title: 'Unfiltered journal',
    summary: 'An essay homepage with featured cards and a staggered mobile menu.',
    date: '2026-08-13',
    preview: 'https://day13-unfiltered.framer.website',
    post: x('2087836975072002275'),
  },
  {
    day: 14,
    title: 'Candi landing page',
    summary: 'A playful candy brand landing page.',
    date: '2026-08-14',
    preview: 'https://day14-candi.framer.website',
    post: x('2088199429031383347'),
  },
  {
    day: 15,
    title: 'Cloud9 landing page',
    summary:
      'Draggable floating products with parallax. Framer Agent added every animation from one prompt.',
    date: '2026-08-15',
    preview: 'https://day15-cloud9.framer.website',
    post: x('2088534154866528549'),
  },
  {
    day: 16,
    title: 'Collete editorial',
    summary: 'Overlapping images with appear effects, parallax and a zoom on hover.',
    date: '2026-08-16',
    preview: 'https://day16-collete.framer.website',
    post: x('2089037919788880088'),
  },
  {
    day: 17,
    title: 'Profel hero',
    summary:
      'Hover a name and its photo follows the cursor. On mobile the names cycle on their own.',
    date: '2026-08-17',
    preview: 'https://day17-profel.framer.website',
    post: x('2089410060636074019'),
  },
  {
    day: 18,
    title: 'Nature editorial',
    summary: 'An editorial page with hover states, overlays and appear effects.',
    date: '2026-08-18',
    preview: 'https://day18-nature.framer.website',
    post: x('2089756499258028376'),
  },
  {
    day: 19,
    title: 'Desktop folders',
    summary:
      'Folders fan out their photos on hover and open on click, with sound and music toggles.',
    date: '2026-08-19',
    preview: 'https://day19-folder.framer.website',
    post: x('2089990752860602840'),
  },
  {
    day: 20,
    title: 'Horizontal scroll',
    summary: 'A hero that scrolls sideways as you scroll down. Fully responsive.',
    date: '2026-08-20',
    preview: 'https://day20-hor-scroll.framer.website',
    post: x('2090348611150213210'),
  },
  {
    day: 21,
    title: 'Feature tabs',
    summary: 'Features that cycle on their own or on click, each with its own image.',
    date: '2026-08-21',
    preview: 'https://day21-synergy.framer.website',
    post: x('2090700428971520261'),
  },
  {
    day: 22,
    title: 'Basin agency hero',
    summary:
      'A brutalist hero with rolling text on hover, click to copy email and a collapsible nav.',
    date: '2026-08-22',
    preview: 'https://day22-basin.framer.website',
    post: x('2091094022538564020'),
  },
  {
    day: 23,
    title: 'Full screen menu',
    summary: 'A menu with a pixel mask reveal, focus on hover and an image trail in the hero.',
    date: '2026-08-23',
    preview: 'https://day23-navigation.framer.website',
    post: x('2091467160946135160'),
  },
  {
    day: 24,
    title: 'Apex mega menu',
    summary: 'A mega menu that opens on hover and turns into dropdowns on mobile.',
    date: '2026-08-24',
    preview: 'https://day24-apex-nav.framer.website',
    post: x('2091801433771553096'),
  },
  {
    day: 25,
    title: 'Everkind store',
    summary: 'An editorial shop run on the CMS, with category tabs, search and staggered cards.',
    date: '2026-08-25',
    preview: 'https://day25-everkind.framer.website',
    post: x('2092164576636973490'),
  },
  {
    day: 26,
    title: 'Build in Public hero',
    summary: 'A drag carousel with momentum, a "Drag me" cursor and a working email field.',
    date: '2026-08-26',
    preview: 'https://day26-bip.framer.website',
    post: x('2092512871582409182'),
  },
  {
    day: 27,
    title: 'Snake trail footer',
    summary: 'The day 10 trail reused: images follow the cursor, and bounce on tap on mobile.',
    date: '2026-08-27',
    preview: 'https://day27-dezo-zina.framer.website',
    post: x('2092887339198738609'),
  },
  {
    day: 28,
    title: 'Services page',
    summary: 'Service images follow the cursor on hover and open as cards on mobile.',
    date: '2026-08-28',
    preview: 'https://day28-services.framer.website',
    post: x('2093249475250688355'),
  },
  {
    day: 29,
    title: 'Classic TV',
    summary: 'A video masked into a retro TV, with working play, pause, previous and next.',
    date: '2026-08-29',
    preview: 'https://day29-classictv.framer.website',
    post: x('2093657891827798268'),
  },
];

const still = (day: number) => `/images/stills/day-${String(day).padStart(2, '0')}.jpg`;

export const challengeDays: ChallengeDay[] = days.map((d) => ({
  ...d,
  poster: d.poster ?? still(d.day),
}));
