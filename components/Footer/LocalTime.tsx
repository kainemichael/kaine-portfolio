'use client';

import { useSyncExternalStore } from 'react';

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, MINUTE / 4);
  return () => window.clearInterval(id);
}

/**
 * The current time in a time zone, e.g. "4:45 PM in Malta". Rendered in the browser
 * only: a static page can't know the time it will be read at.
 */
export function LocalTime({ timeZone, place }: { timeZone: string; place: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
        .format(new Date())
        .toUpperCase(),
    () => null,
  );

  return (
    <p>
      {time && <time>{time}</time>}
      {time ? ` in ${place}` : `Based in ${place}`}
    </p>
  );
}
