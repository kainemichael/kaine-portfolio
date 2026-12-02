import type { Shot } from '@/content/types';
import { Picture } from '@/lib/Picture';
import { ShotModes } from './ShotModes';
import styles from './GalleryShot.module.css';

type GalleryShotProps = {
  shot: Shot;
  /** Rendered image width, for the browser's image choice. */
  sizes: string;
  /** Load straight away. Use for the first shot on a page only. */
  priority?: boolean;
};

/** One shot in the Explorations gallery: the image, then the shot name and industry. */
export function GalleryShot({ shot, sizes, priority = false }: GalleryShotProps) {
  const { project, title, industry, shape, image, dark } = shot;
  /** The chip names the project too, for context when it's read on its own. */
  const chipLabel = `${project} · ${title}`;
  const picture = (ref: typeof image) => (
    <Picture image={ref} sizes={sizes} priority={priority} className={styles.image} />
  );

  return (
    <figure className={`${styles.shot} ${styles[shape]}`}>
      <div className={styles.media}>
        {dark ? (
          <ShotModes light={picture(image)} dark={picture(dark)} label={chipLabel} />
        ) : (
          picture(image)
        )}
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.name}>{title}</span>
        <span className={styles.industry}>{industry}</span>
      </figcaption>
    </figure>
  );
}
