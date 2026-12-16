import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SlideViewer, toSlides } from '@/components/GraphicsGrid';
import { getGraphicCaseStudy, graphicCaseStudies, graphicsPage } from '@/content/graphics';
import { site } from '@/content/site';
import { Picture, sourcesFor } from '@/lib/Picture';
import styles from './page.module.css';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return graphicCaseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getGraphicCaseStudy((await params).slug);
  if (!study) return {};
  const url = `${graphicsPage.url}/${study.slug}/`;
  return {
    title: { absolute: `${study.project} · ${site.name}` },
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { url, title: `${study.project}: ${study.tagline}`, description: study.summary },
  };
}

const sizesFor = (columns: number) =>
  `(max-width: 767px) ${columns > 2 ? '50vw' : '100vw'}, ${Math.round(1280 / columns)}px`;

/** A graphic design case study, served at graphics.kainee.pro/<slug>/ (see vercel.json). */
export default async function GraphicCaseStudyPage({ params }: Params) {
  const study = getGraphicCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <article>
      <header className={`container ${styles.header}`}>
        {/* Relative, so it works at graphics.kainee.pro/<slug>/ and at kainee.pro/graphics/<slug>/. */}
        <a className={styles.back} href="../">
          <span aria-hidden="true">←</span> All work
        </a>
        <h1 className={styles.title}>{study.project}</h1>
        <p className={styles.tagline}>{study.tagline}</p>
        <p className={styles.summary}>{study.summary}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Context</dt>
            <dd>{study.context}</dd>
          </div>
          <div>
            <dt>Work</dt>
            <dd>{study.categories.join(', ')}</dd>
          </div>
          {study.link && (
            <div>
              <dt>More</dt>
              <dd>
                <a href={study.link.href}>{study.link.label}</a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      {study.sections.map((section) => {
        const stills = section.pieces.filter((piece) => !piece.video).map((piece) => piece.image);
        const slides = toSlides(stills);
        let stillIndex = -1;

        return (
          <section
            key={section.title}
            className={`container ${styles.section}`}
            aria-labelledby={`${study.slug}-${section.title}`}
          >
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle} id={`${study.slug}-${section.title}`}>
                {section.title}
              </h2>
              {section.note && <p className={styles.note}>{section.note}</p>}
            </div>
            <ul className={styles.pieces} data-columns={section.columns}>
              {section.pieces.map((piece, i) => {
                if (piece.video) {
                  const poster = sourcesFor(piece.image);
                  return (
                    <li key={`${piece.video}-${i}`}>
                      <video
                        className={styles.piece}
                        src={piece.video}
                        poster={poster?.src}
                        width={poster?.width}
                        height={poster?.height}
                        aria-label={piece.image.alt}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                    </li>
                  );
                }
                stillIndex += 1;
                return (
                  <li key={`${piece.image.src}-${i}`}>
                    <SlideViewer
                      label={`${study.project} · ${section.title}`}
                      noun="designs"
                      slides={slides}
                      start={stillIndex}
                      badge={false}
                    >
                      <Picture
                        image={piece.image}
                        sizes={sizesFor(section.columns)}
                        className={styles.piece}
                      />
                    </SlideViewer>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </article>
  );
}
