import type { ImageRef } from '@/content/types';
import { imageManifest } from '@/content/image-manifest';

type PictureProps = {
  image: ImageRef;
  /** Tells the browser how wide the image renders, e.g. "(max-width: 767px) 100vw, 1280px". */
  sizes: string;
  /** Load straight away. Use for the first image on a page only. */
  priority?: boolean;
  className?: string;
};

/**
 * Serves AVIF and WebP with a JPEG fallback, at several widths.
 * Images not yet exported (missing from the manifest) render as an empty,
 * labelled box so layouts hold their shape.
 */
export type ImageSources = {
  /** Empty for images exported without AVIF (lean mode). */
  avif: string;
  webp: string;
  jpg: string;
  /** Full-size JPEG, for browsers that ignore srcset. */
  src: string;
  width: number;
  height: number;
};

/** srcset strings for an exported image, or null if it isn't exported yet. */
export function sourcesFor(image: ImageRef): ImageSources | null {
  const entry = imageManifest[image.src];
  if (!entry) return null;
  const srcSet = (ext: string) =>
    entry.widths.map((w) => `/images/${image.src}-${w}.${ext} ${w}w`).join(', ');
  return {
    avif: entry.avif === false ? '' : srcSet('avif'),
    webp: srcSet('webp'),
    jpg: srcSet('jpg'),
    src: `/images/${image.src}-${entry.width}.jpg`,
    width: entry.width,
    height: entry.height,
  };
}

export function Picture({ image, sizes, priority = false, className }: PictureProps) {
  const sources = sourcesFor(image);

  if (!sources) {
    return <span className={className} role="img" aria-label={image.alt} data-placeholder="" />;
  }

  return (
    <picture>
      {sources.avif && <source type="image/avif" srcSet={sources.avif} sizes={sizes} />}
      <source type="image/webp" srcSet={sources.webp} sizes={sizes} />
      {/* A plain <img> inside <picture>: next/image needs a server, and this site is a static export. */}
      <img
        className={className}
        src={sources.src}
        srcSet={sources.jpg}
        sizes={sizes}
        alt={image.alt}
        width={sources.width}
        height={sources.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
