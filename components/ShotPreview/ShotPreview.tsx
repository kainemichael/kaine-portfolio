'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { ImageSources } from '@/lib/Picture';
import { getTheme, type Theme } from '@/lib/theme';
import { Icon } from '../Icon';
import { ShotThemeChip } from '../ShotThemeChip';
import styles from './ShotPreview.module.css';

export type PreviewImage = ImageSources & { alt: string };

export type PreviewItem = {
  project: string;
  title: string;
  industry: string;
  light: PreviewImage | null;
  dark: PreviewImage | null;
};

type ShotPreviewProps = {
  items: PreviewItem[];
  /** The gallery. Any element inside it with `data-preview="<index>"` opens that shot. */
  children: ReactNode;
};

/**
 * Full-size preview of a gallery shot in a modal dialog. Opens on the version
 * (light or dark) the visitor is looking at. Arrow keys and buttons move through
 * the gallery; Escape, the close button or a click outside the image closes it.
 */
export function ShotPreview({ items, children }: ShotPreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [mode, setMode] = useState<Theme>('light');

  const open = (event: MouseEvent<HTMLDivElement>) => {
    const trigger = (event.target as HTMLElement).closest<HTMLElement>('[data-preview]');
    if (!trigger) return;
    // A picked chip mode wins; otherwise the shot follows the site theme.
    const picked = trigger.closest('figure')?.querySelector<HTMLElement>('[data-mode]');
    setMode((picked?.dataset.mode as Theme | undefined) ?? getTheme());
    setIndex(Number(trigger.dataset.preview));
  };

  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback(
    (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const element = dialog.current;
    if (index !== null && element && !element.open) element.showModal();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, step]);

  const item = index === null ? null : items[index];
  const image = item && (mode === 'dark' && item.dark ? item.dark : (item.light ?? item.dark));

  return (
    <div onClick={open}>
      {children}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={item ? `${item.project} · ${item.title}` : 'Shot preview'}
        onClose={() => setIndex(null)}
        // Clicks on the dark area around the image close the preview.
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            event.target === event.currentTarget.firstChild
          )
            close();
        }}
      >
        {item && image && (
          <div className={styles.stage}>
            <picture key={image.src} className={styles.picture}>
              <source type="image/avif" srcSet={image.avif} sizes="100vw" />
              <source type="image/webp" srcSet={image.webp} sizes="100vw" />
              <img
                className={styles.image}
                src={image.src}
                srcSet={image.jpg}
                sizes="100vw"
                alt={image.alt}
                width={image.width}
                height={image.height}
              />
            </picture>
            <div className={styles.bar}>
              <p className={styles.caption}>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.industry}>{item.industry}</span>
              </p>
              <div className={styles.controls}>
                {item.light && item.dark && (
                  <ShotThemeChip
                    mode={mode}
                    onChange={setMode}
                    label={`${item.project} · ${item.title}`}
                  />
                )}
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => step(-1)}
                  aria-label="Previous shot"
                >
                  <Icon name="arrow-left" size={18} />
                </button>
                <span className={styles.count} aria-live="polite">
                  {index! + 1} / {items.length}
                </span>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => step(1)}
                  aria-label="Next shot"
                >
                  <Icon name="arrow-right" size={18} />
                </button>
                <button
                  type="button"
                  className={styles.button}
                  onClick={close}
                  aria-label="Close preview"
                  autoFocus
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
