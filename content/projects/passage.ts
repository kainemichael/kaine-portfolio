import type { CaseStudy } from '../types';

const visual = (name: string, alt: string, darkAlt: string) => ({
  type: 'visual' as const,
  image: { src: `passage/${name}`, alt },
  dark: { src: `passage/${name}-dark`, alt: darkAlt },
});

export const passage: CaseStudy = {
  slug: 'passage',
  title: 'Passage',
  industry: 'Health tech · Travel',
  tagline: 'Surgery abroad, planned as clearly as the rest of your life',
  rowTagline: 'Surgery abroad, planned as clearly as the rest of your life',
  summary:
    'Passage helps patients compare verified clinics abroad, get a quote that says what it covers, book, travel and recover with the care team at home.',
  rowDescription:
    'A patient app for surgery abroad: compare verified clinics, get a full quote, book, travel and recover.',
  teaser: 'Surgery abroad, planned as clearly as the rest of your life.',
  role: 'Product designer',
  year: '2026',
  tags: ['iOS app', 'Concept'],
  featured: true,
  meta: [
    { key: 'Type', value: 'Self-initiated concept' },
    { key: 'Platform', value: 'iOS app, light and dark' },
    { key: 'Year', value: '2026' },
  ],
  cover: {
    src: 'covers/passage',
    alt: 'The Passage clinic profile and an itemised quote on two phones, on Passage blue.',
  },
  blocks: [
    visual(
      '01-hero',
      'Three Passage screens: finding a clinic, the clinic profile and the quote.',
      'Three Passage screens in dark mode: finding a clinic, the clinic profile and the quote.',
    ),
    {
      type: 'text',
      label: 'Overview',
      heading: 'A trip you can’t rehearse, planned in one place',
      body: [
        'Booking surgery abroad means comparing clinics you can’t visit, prices you can’t check and a trip you plan alone. Passage is a self-initiated concept for a patient app that covers the whole journey: compare verified clinics, get a quote that lists what it covers, book, travel, and keep in touch with the surgeon’s team once you’re home. I designed the product and its brand: 21 screens, in light and dark.',
      ],
    },
    {
      type: 'text',
      label: 'Getting in',
      heading: 'Start with the treatment, not a long form',
      items: [
        {
          title: 'Only what a quote needs',
          body: 'Name, email, password and preferred language, with a plain line on how Passage handles health information.',
        },
        {
          title: 'Then one question',
          body: 'What do you need care for? The answer shapes everything after it.',
        },
      ],
    },
    visual(
      '02-getting-in',
      'The welcome screen, creating an account and choosing a treatment.',
      'The welcome screen, creating an account and choosing a treatment, in dark mode.',
    ),
    {
      type: 'text',
      label: 'Discover',
      heading: 'Compare clinics on what was checked, not on what they claim',
      items: [
        {
          title: 'All-in prices from the start',
          body: 'Every clinic shows its all-in price, next date and surgeon, with filters for verified only, budget and language.',
        },
        {
          title: 'What Passage checked',
          body: 'Licence, surgeon registration, published prices and included aftercare, each with when and how it was checked.',
        },
        {
          title: 'Meet the surgeon before the flight',
          body: 'The surgeon’s profile shows a registry match and offers a video call before you book flights, with a translator if needed.',
        },
      ],
    },
    visual(
      '03-discover',
      'Finding a clinic, comparing two clinics side by side, a clinic profile and a surgeon profile.',
      'Finding a clinic, comparing two clinics, a clinic profile and a surgeon profile, in dark mode.',
    ),
    {
      type: 'text',
      label: 'Quote and booking',
      heading: 'One price that says what it covers, and what it doesn’t',
      items: [
        {
          title: 'Send what the clinic needs',
          body: 'Dates, companions, scans and questions in one request, and only that clinic sees the files.',
        },
        {
          title: 'An itemised quote',
          body: 'Surgery, stay, physio, transfers and follow-up each have a line. Flights are marked not included, so nothing is assumed.',
        },
        {
          title: 'A deposit with clear terms',
          body: 'The price is locked until a date, the deposit is refundable until a date, and the rest is paid at the clinic.',
        },
      ],
    },
    visual(
      '04-quote-and-booking',
      'Requesting a quote, the itemised quote, paying the deposit and the booking confirmation.',
      'Requesting a quote, the itemised quote, paying the deposit and the booking confirmation, in dark mode.',
    ),
    {
      type: 'text',
      label: 'Trip',
      heading: 'Everything between booking and surgery, in order',
      items: [
        {
          title: 'A countdown and a plan',
          body: 'Days until the flight, the pre-op call, then every step from flight to fly home on one timeline.',
        },
        {
          title: 'Before you fly',
          body: 'Documents the clinic needs, with what is done, what needs signing and what is still missing.',
        },
        {
          title: 'Arrival day',
          body: 'Who is waiting at arrivals, the clinic address to show the driver, and today’s admission and surgeon meeting.',
        },
      ],
    },
    visual(
      '05-trip',
      'The trip plan with a countdown, the before-you-fly checklist and the arrival day screen.',
      'The trip plan, the before-you-fly checklist and the arrival day screen, in dark mode.',
    ),
    {
      type: 'text',
      label: 'Recovery',
      heading: 'Aftercare that doesn’t end at the airport',
      items: [
        {
          title: 'A short daily check-in',
          body: 'Pain, swelling, exercises and sleep, shared with the surgeon’s team and the patient’s GP at home.',
        },
        {
          title: 'Exercises with a limit',
          body: 'Each exercise has steps, sets and a clear point to stop and tell the care team.',
        },
        {
          title: 'Video check-ins, translated',
          body: 'Physio and follow-up calls happen in the app, with translation on.',
        },
      ],
    },
    visual(
      '06-recovery',
      'The recovery home, a daily check-in, an exercise and a translated video call with a physio.',
      'The recovery home, a daily check-in, an exercise and a video call, in dark mode.',
    ),
    {
      type: 'text',
      label: 'Messages',
      heading: 'One thread with the care team, in your language',
      body: [
        'Messages from the clinic arrive translated, with the original one tap away. Files sit in the same thread, and the profile keeps language, currency and documents in one place.',
      ],
    },
    visual(
      '07-messages',
      'The messages list, a translated care team thread and the profile.',
      'The messages list, a translated care team thread and the profile, in dark mode.',
    ),
    {
      type: 'text',
      label: 'What I would test next',
      heading: 'Finding out what makes “verified” believable',
      body: [
        'Passage is a concept, so nothing here has been measured. With real patients I would test which checks actually build trust, whether an all-in price is believed without a call, and how much of the trip people want planned for them.',
      ],
    },
  ],
};
