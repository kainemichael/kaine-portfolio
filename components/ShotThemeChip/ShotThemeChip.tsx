import type { Theme } from '@/lib/theme';
import { Icon } from '../Icon';
import styles from './ShotThemeChip.module.css';

type ShotThemeChipProps = {
  mode: Theme;
  onChange: (mode: Theme) => void;
  /** Names the shot for screen readers, e.g. "Crate · Home". */
  label: string;
  className?: string;
};

const options: { mode: Theme; label: string; icon: 'sun' | 'moon' }[] = [
  { mode: 'light', label: 'Light', icon: 'sun' },
  { mode: 'dark', label: 'Dark', icon: 'moon' },
];

/** Sun and Moon in a small pill over a gallery shot that exists in light and dark. */
export function ShotThemeChip({ mode, onChange, label, className = '' }: ShotThemeChipProps) {
  return (
    <div className={`${styles.chip} ${className}`} role="group" aria-label={`Shot theme, ${label}`}>
      {options.map((option) => (
        <button
          key={option.mode}
          type="button"
          className={styles.option}
          aria-pressed={mode === option.mode}
          aria-label={option.label}
          title={option.label}
          onClick={() => onChange(option.mode)}
        >
          <Icon name={option.icon} size={14} />
        </button>
      ))}
    </div>
  );
}
