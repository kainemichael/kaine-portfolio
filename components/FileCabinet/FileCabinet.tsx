'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './FileCabinet.module.css';

type FileCabinetProps = {
  /** Image paths, in order. */
  files: string[];
  /** Milliseconds between files. */
  interval?: number;
};

/** How many files stand in front of and behind the one being looked at. Others are hidden and not loaded. */
const FRONT = 2;
const BACK = 6;

/**
 * The stills stand in a row like files in an open drawer, seen from above and a little
 * to the side. Every few seconds the next one rises out of the middle of the row, as if
 * someone is pulling it out to look.
 * Pauses off screen and when the tab is hidden; with reduced motion it stays still.
 */
export function FileCabinet({ files, interval = 2200 }: FileCabinetProps) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const n = files.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const tick = () => {
      if (visible && !document.hidden) setActive((a) => (a + 1) % n);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    io.observe(el);
    const timer = window.setInterval(tick, interval);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [n, interval]);

  return (
    <div ref={ref} className={styles.stage} aria-hidden="true">
      <div className={styles.drawer}>
        {files.map((src, i) => {
          // Signed distance from the active file, wrapping round the drawer.
          let d = (i - active + n) % n;
          if (d > n / 2) d -= n;
          const near = d >= -FRONT && d <= BACK;
          // Files behind fade into the drawer; files in front stay solid.
          const fade = d > 0 ? 1 - d * 0.11 : 1;
          return (
            <div
              key={src}
              className={styles.file}
              data-active={d === 0 || undefined}
              data-far={!near || undefined}
              style={{ '--d': d, '--fade': fade } as React.CSSProperties}
            >
              {near && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className={styles.image} loading="lazy" decoding="async" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
