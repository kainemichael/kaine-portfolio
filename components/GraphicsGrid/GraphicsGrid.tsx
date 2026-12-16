import type { GraphicGridEntry } from '@/content/graphics';
import type { GraphicCategory, ImageRef } from '@/content/types';
import { Picture, sourcesFor } from '@/lib/Picture';
import { GraphicsFilter } from './GraphicsFilter';
import { SlideViewer, type Slide } from './SlideViewer';
import styles from './GraphicsGrid.module.css';

type GraphicsGridProps = {
  entries: GraphicGridEntry[];
  categories: GraphicCategory[];
};

const SIZES = '(max-width: 767px) 100vw, 640px';
const GRID_ID = 'graphics-grid';

/** Resolves an image on the server, so the viewer gets plain sources. */
export function toSlides(images: ImageRef[]): Slide[] {
  return images.flatMap((image) => {
    const sources = sourcesFor(image);
    if (!sources) return [];
    const { avif, webp, jpg, src, width, height } = sources;
    return [{ alt: image.alt, src, srcSet: { avif, webp, jpg }, width, height }];
  });
}

/**
 * The graphics page grid: filter tags, then a two-column grid of 6:5 tiles (one column on
 * mobile). Case studies link to their own page; single pieces open full size.
 */
export function GraphicsGrid({ entries, categories }: GraphicsGridProps) {
  return (
    <section className={`container ${styles.section}`} aria-label="Graphic design work">
      <GraphicsFilter categories={categories} gridId={GRID_ID} />
      <ul id={GRID_ID} className={styles.grid}>
        {entries.map((entry, index) => {
          if (entry.kind === 'case') {
            const { study } = entry;
            return (
              <li key={study.slug} data-categories={study.categories.join(' ')}>
                {/* Relative, so it works at graphics.kainee.pro/ and at kainee.pro/graphics/. */}
                <a className={styles.item} href={`${study.slug}/`}>
                  <div className={styles.media}>
                    <Picture
                      image={study.cover}
                      sizes={SIZES}
                      priority={index < 2}
                      className={styles.cover}
                    />
                  </div>
                  <div className={styles.caption}>
                    <span className={styles.title}>
                      {study.project}
                      <span className={styles.arrow} aria-hidden="true">
                        →
                      </span>
                    </span>
                    <span className={styles.meta}>Case study · {study.categories.join(', ')}</span>
                  </div>
                </a>
              </li>
            );
          }

          const { item } = entry;
          return (
            <li key={`${item.project}-${item.title}`} data-categories={item.category}>
              <figure className={styles.item}>
                <div className={styles.media}>
                  {sourcesFor(item.image) ? (
                    <SlideViewer
                      label={`${item.project} · ${item.title}`}
                      noun="designs"
                      slides={toSlides([item.image])}
                    >
                      <Picture
                        image={item.image}
                        sizes={SIZES}
                        priority={index < 2}
                        className={item.fill ? styles.cover : styles.contain}
                      />
                    </SlideViewer>
                  ) : (
                    <Picture image={item.image} sizes={SIZES} className={styles.contain} />
                  )}
                </div>
                <figcaption className={styles.caption}>
                  <span className={styles.title}>{item.title}</span>
                  <span className={styles.meta}>
                    {item.project} · {item.category}
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
