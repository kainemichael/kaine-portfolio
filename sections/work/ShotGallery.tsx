import { GalleryShot } from '@/components/GalleryShot';
import { ShotPreview, type PreviewItem } from '@/components/ShotPreview';
import type { ImageRef, Shot } from '@/content/types';
import { sourcesFor } from '@/lib/Picture';
import styles from './ShotGallery.module.css';

/** Height of a shot relative to its width: image, plus a share for the caption and gap. */
const relativeHeight = (shot: Shot) => (shot.shape === 'portrait' ? 5 / 4 : 3 / 4) + 0.12;

/**
 * Two columns on desktop: each shot goes to the shorter column, so landscapes and
 * portraits sit side by side (same rule as the Figma frames). Worked out at build time.
 * On mobile the columns dissolve and `order` puts the shots back in sequence.
 */
function toColumns(shots: Shot[]) {
  const columns: { shot: Shot; index: number }[][] = [[], []];
  const heights = [0, 0];
  shots.forEach((shot, index) => {
    const column = heights[0]! <= heights[1]! ? 0 : 1;
    columns[column]!.push({ shot, index });
    heights[column]! += relativeHeight(shot);
  });
  return columns;
}

const previewImage = (image: ImageRef | undefined) => {
  const sources = image && sourcesFor(image);
  return sources ? { ...sources, alt: image.alt } : null;
};

/** What the preview needs, worked out here so the image list stays out of the client bundle. */
const toPreviewItems = (shots: Shot[]): PreviewItem[] =>
  shots.map(({ project, title, industry, image, dark }) => ({
    project,
    title,
    industry,
    light: previewImage(image),
    dark: previewImage(dark),
  }));

type ShotGalleryProps = {
  shots: Shot[];
  label: string;
  /** Load the first shot straight away (when the gallery is near the top of the page). */
  priorityFirst?: boolean;
  className?: string;
};

export function ShotGallery({
  shots,
  label,
  priorityFirst = false,
  className = '',
}: ShotGalleryProps) {
  return (
    <ShotPreview items={toPreviewItems(shots)}>
      <div className={`${styles.gallery} ${className}`} role="group" aria-label={label}>
        {toColumns(shots).map((column, columnIndex) => (
          <ul key={columnIndex} className={styles.column}>
            {column.map(({ shot, index }) => (
              <li key={shot.image.src} style={{ order: index }}>
                <GalleryShot
                  shot={shot}
                  sizes="(max-width: 767px) 100vw, 630px"
                  priority={priorityFirst && index === 0}
                  index={index}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </ShotPreview>
  );
}
