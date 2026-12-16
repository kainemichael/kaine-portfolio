import { Button } from '@/components/Button';
import { Footer } from '@/components/Footer';
import { TopBar } from '@/components/TopBar';
import { site } from '@/content/site';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <>
      <TopBar name={site.name} role={site.role} />
      <main id="main">
        <section className={`container ${styles.page}`}>
          <h1 className={styles.title}>This page doesn’t exist</h1>
          <p className={styles.body}>The link may be old, or the address has a typo.</p>
          <Button href="/">Back home</Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
