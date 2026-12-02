import type { ImageRef } from '@/content/types';
import { Picture } from '@/lib/Picture';
import styles from './Headshot.module.css';

/** Small headshot above the hero statement: the photo card over a card tilted 3°. */
export function Headshot({ image }: { image: ImageRef }) {
  return (
    <span className={styles.headshot}>
      <span className={styles.back} aria-hidden="true" />
      <span className={styles.card}>
        <Picture image={image} sizes="68px" priority className={styles.photo} />
      </span>
    </span>
  );
}
