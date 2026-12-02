import { Button } from '@/components/Button';
import { ExperienceRow } from '@/components/ExperienceRow';
import { SectionHeader } from '@/components/SectionHeader';
import { experience } from '@/content/site';
import styles from './WorkSection.module.css';

export function Experience() {
  const { title, description, roles, resume } = experience;

  return (
    <section className={styles.section} aria-labelledby="experience">
      <SectionHeader id="experience" title={title} description={description} />
      <ul className={styles.rows}>
        {roles.map((entry) => (
          <li key={`${entry.role}-${entry.organisation}`}>
            <ExperienceRow {...entry} />
          </li>
        ))}
      </ul>
      <div className={styles.resume}>
        <Button href={resume.href} newTab>
          View resume
        </Button>
        <Button href={resume.href} variant="secondary" download>
          Download
        </Button>
      </div>
    </section>
  );
}
