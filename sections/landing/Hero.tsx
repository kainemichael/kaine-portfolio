import { Button } from '@/components/Button';
import { hero } from '@/content/site';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
      <h1 id="hero-heading" className={styles.statement}>
        {hero.statement}
      </h1>
      {hero.background.visible && <p className={styles.background}>{hero.background.text}</p>}
      <div className={styles.actions}>
        <Button href="/work/">View work</Button>
        <Button href="/#about" variant="secondary">
          About me
        </Button>
      </div>
    </section>
  );
}
