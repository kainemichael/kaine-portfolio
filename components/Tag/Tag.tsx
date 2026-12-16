import Link from 'next/link';
import styles from './Tag.module.css';

type TagProps = {
  label: string;
  /** neutral: default. active: selected tab. brand: the industry tag. */
  variant?: 'neutral' | 'active' | 'brand';
  /** Renders a link (used for the Work page tabs). */
  href?: string;
  /** Renders a toggle button instead (used for filters); `variant` 'active' marks it pressed. */
  onClick?: () => void;
};

export function Tag({ label, variant = 'neutral', href, onClick }: TagProps) {
  const className = `${styles.tag} ${styles[variant]}`;

  if (onClick) {
    return (
      <button
        type="button"
        className={`${className} ${styles.link}`}
        aria-pressed={variant === 'active'}
        onClick={onClick}
      >
        {label}
      </button>
    );
  }

  if (href) {
    return (
      <Link
        className={`${className} ${styles.link}`}
        href={href}
        aria-current={variant === 'active' ? 'page' : undefined}
      >
        {label}
      </Link>
    );
  }

  return <span className={className}>{label}</span>;
}
