import type { GraphicCategory, GraphicItem, ImageRef } from '@/content/types';
import { Picture, sourcesFor } from '@/lib/Picture';
import { GraphicsFilter } from './GraphicsFilter';
import { SlideViewer, type Slide } from './SlideViewer';
import styles from './GraphicsGrid.module.css';

type GraphicsGridProps = {
  items: GraphicItem[];
  categories: GraphicCategory[];
};

const SIZES = '(max-width: 767px) 100vw, 640px';
const GRID_ID = 'graphics-grid';

/** Resolves slide images on the server, so the viewer gets plain sources. */
function toSlides(images: ImageRef[]): Slide[] {
  return images.flatMap((image) => {
    const sources = sourcesFor(image);
    if (!sources) return [];
    const { avif, webp, jpg, src, width, height } = sources;
    return [{ alt: image.alt, src, srcSet: { avif, webp, jpg }, width, height }];
  });
}

/**
 * The graphics page: filter tags, then a two-column grid of 6:5 pieces (one column on
 * mobile), each with its title and project. The grid is rendered here on the server;
 * the filter only shows and hides items.
 */
export function GraphicsGrid({ items, categories }: GraphicsGridProps) {
  return (
    <section className={`container ${styles.section}`} aria-label="Graphic design work">
      <GraphicsFilter categories={categories} gridId={GRID_ID} />
      <ul id={GRID_ID} className={styles.grid}>
        {items.map((item, index) => (
          <li key={`${item.project}-${item.title}`} data-category={item.category}>
            <figure className={styles.item}>
              <div className={styles.media}>
                {item.video ? (
                  <video
                    className={styles.image}
                    src={item.video}
                    poster={sourcesFor(item.image)?.src}
                    aria-label={item.image.alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : item.slides ? (
                  <SlideViewer
                    label={`${item.project} · ${item.title}`}
                    noun={item.slides.noun}
                    slides={toSlides(item.slides.images)}
                  >
                    <Picture
                      image={item.image}
                      sizes={SIZES}
                      priority={index < 2}
                      className={styles.image}
                    />
                  </SlideViewer>
                ) : (
                  <Picture
                    image={item.image}
                    sizes={SIZES}
                    priority={index < 2}
                    className={styles.image}
                  />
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
        ))}
      </ul>
    </section>
  );
}
