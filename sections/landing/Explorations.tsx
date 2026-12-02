import { Button } from '@/components/Button';
import { SectionHeader } from '@/components/SectionHeader';
import { LANDING_SHOT_COUNT, shots } from '@/content/explorations';
import { sections } from '@/content/site';
import { ShotGallery } from '@/sections/work/ShotGallery';
import styles from './WorkSection.module.css';

/** The first few gallery shots, then "Load more" leads to the full Explorations gallery. */
export function Explorations() {
  const { title, description, link } = sections.explorations;

  return (
    <section className={styles.section} aria-labelledby="explorations">
      <SectionHeader id="explorations" title={title} description={description} />
      <ShotGallery shots={shots.slice(0, LANDING_SHOT_COUNT)} label={title} />
      <div className={styles.more}>
        <Button variant="secondary" href="/work/explorations/">
          {link}
        </Button>
      </div>
    </section>
  );
}
