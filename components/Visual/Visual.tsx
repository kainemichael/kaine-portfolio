import type { ImageRef } from '@/content/types';
import { Picture } from '@/lib/Picture';
import styles from './Visual.module.css';

type VisualProps = {
  image: ImageRef;
  /** Dark mode version. CSS shows the one that matches the site theme, so nothing flashes on load. */
  dark?: ImageRef;
  caption?: string;
  priority?: boolean;
};

/** A full-width case study image (16:10) with an optional caption. Mobile shows the same image. */
export function Visual({ image, dark, caption, priority }: VisualProps) {
  const picture = (ref: ImageRef, className = '') => (
    <Picture
      image={ref}
      sizes="(max-width: 767px) 100vw, 1280px"
      className={`${styles.image} ${className}`}
      priority={priority}
    />
  );

  return (
    <figure className={styles.visual}>
      <div className={styles.media}>
        {picture(image, dark ? styles.light : undefined)}
        {dark && picture(dark, styles.dark)}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
