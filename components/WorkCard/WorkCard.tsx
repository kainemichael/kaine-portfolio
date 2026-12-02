import Link from 'next/link';
import type { ImageRef } from '@/content/types';
import { Picture } from '@/lib/Picture';
import styles from './WorkCard.module.css';

type WorkCardProps = {
  /** Case study number, e.g. "01". */
  number: string;
  title: string;
  /** Shown on the right of the footer. Always the industry. */
  kind: string;
  image: ImageRef;
  href?: string;
  /** Rendered image width, for the browser's image choice. */
  sizes: string;
};

export function WorkCard({ number, title, kind, image, href, sizes }: WorkCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Picture image={image} sizes={sizes} className={styles.image} />
      </div>
      <div className={styles.footer}>
        <h3 className={styles.name}>
          <span className={styles.number}>{number}</span>
          {href ? (
            <Link href={href} className={styles.link}>
              {title}
            </Link>
          ) : (
            <span>{title}</span>
          )}
        </h3>
        <p className={styles.kind}>{kind}</p>
      </div>
    </article>
  );
}
