import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { GraphicsGrid } from '@/components/GraphicsGrid';
import { ThemeToggle } from '@/components/ThemeToggle';
import { graphicCategories, graphicItems, graphicsPage } from '@/content/graphics';
import { site } from '@/content/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: { absolute: `${graphicsPage.title} · ${site.name}` },
  description: graphicsPage.intro,
  alternates: { canonical: `${graphicsPage.url}/` },
  openGraph: { url: `${graphicsPage.url}/`, title: `${graphicsPage.title} · ${site.name}` },
};

/** Served at graphics.kainee.pro (see vercel.json). */
export default function GraphicsPage() {
  return (
    <>
      <header className={`container ${styles.header}`}>
        <h1 className={styles.title}>{graphicsPage.title}</h1>
        <p className={styles.intro}>{graphicsPage.intro}</p>
        <div className={styles.actions}>
          <Button href={`mailto:${site.email}`} icon="mail">
            Email me
          </Button>
          <Button href={graphicsPage.mainPortfolio.href} variant="secondary">
            {graphicsPage.mainPortfolio.label}
          </Button>
          <ThemeToggle />
        </div>
      </header>
      <GraphicsGrid items={graphicItems} categories={graphicCategories} />
    </>
  );
}
