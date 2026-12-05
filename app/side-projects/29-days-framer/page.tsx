import type { Metadata } from 'next';
import Link from 'next/link';
import { ChallengeCard } from '@/components/ChallengeCard';
import { challenge, challengeDays } from '@/content/challenge';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: challenge.title,
  description:
    'Twenty nine Framer builds in twenty nine days, from Amarachi Iwueze’s daily build challenge.',
};

export default function ChallengePage() {
  const { host } = challenge;

  return (
    <>
      <header className={`container ${styles.header}`}>
        <Link className={styles.back} href="/#side-projects">
          <span aria-hidden="true">←</span> Side projects
        </Link>
        <h1 className={styles.title}>{challenge.title}</h1>
        <p className={styles.intro}>{challenge.intro}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Hosted by</dt>
            <dd>
              <a href={host.href} target="_blank" rel="noopener">
                {host.name}
              </a>
            </dd>
          </div>
          <div>
            <dt>Builds</dt>
            <dd>{challengeDays.length}, all live</dd>
          </div>
          <div>
            <dt>Tool</dt>
            <dd>Framer</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>{challenge.span}</dd>
          </div>
        </dl>
      </header>
      <section className={`container ${styles.section}`} aria-label="The builds, day by day">
        <ol className={styles.grid}>
          {challengeDays.map((d) => (
            <li key={d.day}>
              <ChallengeCard {...d} />
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
