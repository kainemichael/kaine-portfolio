import { Button } from '@/components/Button';
import { Headshot } from '@/components/Headshot';
import { about, hero } from '@/content/site';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={styles.lead}>
        <Headshot image={hero.headshot} />
        <h1 id="hero-heading" className={styles.heading}>
          {hero.heading}
        </h1>
        <p className={styles.intro}>{hero.intro}</p>
      </div>
      {hero.background.visible && <p className={styles.background}>{hero.background.text}</p>}
      <div className={styles.actions}>
        <Button href="/work/">View work</Button>
        {about.visible && (
          <Button href="/#about" variant="secondary">
            About me
          </Button>
        )}
      </div>
    </section>
  );
}
