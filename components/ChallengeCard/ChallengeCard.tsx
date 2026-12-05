'use client';

import { useEffect, useRef } from 'react';
import { Button } from '@/components/Button';
import type { ChallengeDay } from '@/content/challenge';
import styles from './ChallengeCard.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * One day of the challenge. The poster shows at rest; the video plays muted on hover.
 * On touch screens there is no hover, so the video plays while the card is in view.
 * With reduced motion on, the video never plays and the poster stays.
 */
export function ChallengeCard({ day, title, summary, preview, post, poster, video }: ChallengeDay) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover)').matches;
    if (reduced || canHover) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const play = () => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    void el.play().catch(() => {});
  };
  const stop = () => {
    const el = ref.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  return (
    <article className={styles.card} onMouseEnter={play} onMouseLeave={stop}>
      <div className={styles.media}>
        {poster ? (
          // Stills are pre-sized, so a plain img is enough.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt={`Day ${day}: ${title}`}
            className={styles.poster}
            width={1200}
            height={750}
            loading={day <= 3 ? 'eager' : 'lazy'}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {pad(day)}
          </span>
        )}
        {video && (
          <video
            ref={ref}
            className={styles.video}
            src={video}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.day}>Day {pad(day)}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
        <div className={styles.actions}>
          <Button href={preview} newTab size="sm" icon="arrow-up-right">
            Live preview<span className="visually-hidden"> of day {day}</span>
          </Button>
          <Button href={post} newTab size="sm" variant="secondary" icon="arrow-up-right">
            X post<span className="visually-hidden"> for day {day}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
