import styles from './ExperienceRow.module.css';

type ExperienceRowProps = {
  role: string;
  organisation: string;
  /** e.g. "Jun 2026 to present". Left out until confirmed. */
  period?: string;
};

/** One role in the Experience list: role and organisation, dates on the right. */
export function ExperienceRow({ role, organisation, period }: ExperienceRowProps) {
  return (
    <div className={styles.row}>
      <p className={styles.what}>
        <span className={styles.role}>{role}</span>
        <span className={styles.organisation}>{organisation}</span>
      </p>
      {period && <p className={styles.period}>{period}</p>}
    </div>
  );
}
