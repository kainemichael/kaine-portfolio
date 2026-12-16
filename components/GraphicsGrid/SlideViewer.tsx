'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import styles from './SlideViewer.module.css';

export type Slide = {
  alt: string;
  /** Full-size JPEG fallback. */
  src: string;
  srcSet: { avif: string; webp: string; jpg: string };
  width: number;
  height: number;
};

type SlideViewerProps = {
  /** Shown at the top of the viewer, e.g. "BuyFlowers · Flower cheat sheet". */
  label: string;
  slides: Slide[];
  /** What to call them on the cover badge, e.g. "slides", "pages", "designs". */
  noun: string;
  /** The slide to open on, e.g. the one that was clicked in a gallery. */
  start?: number;
  /** What the visitor clicks. */
  children: ReactNode;
  /** Show the "6 slides" badge on the cover. Off for a gallery of the slides themselves. */
  badge?: boolean;
};

const SIZES = '(max-width: 767px) 90vw, 820px';

/**
 * A card that opens into its slides: a carousel post, a campaign set, a multi-page template.
 * The slides load only when the viewer opens. Arrow keys and swipes move between them,
 * Escape or a click outside closes it.
 */
export function SlideViewer({
  label,
  slides,
  noun,
  start = 0,
  children,
  badge = true,
}: SlideViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const single = slides.length === 1;

  const show = () => {
    setIndex(start);
    setOpen(true);
    dialogRef.current?.showModal();
  };

  const go = useCallback(
    (to: number) => {
      const next = Math.max(0, Math.min(slides.length - 1, to));
      setIndex(next);
      trackRef.current?.children[next]?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    },
    [slides.length],
  );

  // After a swipe or scroll settles, the slide nearest the centre is the current one.
  useEffect(() => {
    const track = trackRef.current;
    if (!open || !track) return;
    (track.children[start] as HTMLElement | undefined)?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
    });
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const centre = track.scrollLeft + track.clientWidth / 2;
        let nearest = 0;
        let best = Infinity;
        Array.from(track.children).forEach((slide, i) => {
          const el = slide as HTMLElement;
          const distance = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centre);
          if (distance < best) {
            best = distance;
            nearest = i;
          }
        });
        setIndex(nearest);
      }, 120);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      track.removeEventListener('scroll', onScroll);
    };
  }, [open, start]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
  };

  return (
    <>
      <button
        type="button"
        className={styles.open}
        onClick={show}
        aria-haspopup="dialog"
        aria-label={
          single || !badge
            ? `${label}: view full size`
            : `${label}: view all ${slides.length} ${noun}`
        }
      >
        {children}
        {badge && !single && (
          <span className={styles.count} aria-hidden="true">
            {slides.length} {noun}
          </span>
        )}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={label}
        onClose={() => setOpen(false)}
        onKeyDown={onKeyDown}
        // A click on the backdrop (the dialog itself, not its content) closes it.
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className={styles.bar}>
          <p className={styles.label}>{label}</p>
          {!single && (
            <p className={styles.counter} aria-live="polite">
              {index + 1} / {slides.length}
            </p>
          )}
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <ol
          ref={trackRef}
          className={styles.track}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialogRef.current?.close();
          }}
        >
          {open &&
            slides.map((slide, i) => (
              <li
                key={slide.src}
                className={styles.slide}
                style={{ '--ratio': slide.height / slide.width } as React.CSSProperties}
              >
                <picture>
                  {slide.srcSet.avif && (
                    <source type="image/avif" srcSet={slide.srcSet.avif} sizes={SIZES} />
                  )}
                  <source type="image/webp" srcSet={slide.srcSet.webp} sizes={SIZES} />
                  <img
                    className={styles.image}
                    src={slide.src}
                    srcSet={slide.srcSet.jpg}
                    sizes={SIZES}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </picture>
              </li>
            ))}
        </ol>

        {!single && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.step}
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous"
            >
              <Icon name="arrow-left" size={20} />
            </button>
            <button
              type="button"
              className={styles.step}
              onClick={() => go(index + 1)}
              disabled={index === slides.length - 1}
              aria-label="Next"
            >
              <Icon name="arrow-right" size={20} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
