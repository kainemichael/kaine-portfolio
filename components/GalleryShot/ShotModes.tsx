'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { getTheme, subscribeToTheme, type Theme } from '@/lib/theme';
import { ShotThemeChip } from '../ShotThemeChip';
import styles from './GalleryShot.module.css';

type ShotModesProps = {
  light: ReactNode;
  dark: ReactNode;
  label: string;
};

/**
 * Light and dark versions stacked, with the chip on top. Until the visitor picks a mode,
 * the shot follows the site theme; CSS handles that case, so a dark page never flashes
 * the light shot before this script runs.
 */
export function ShotModes({ light, dark, label }: ShotModesProps) {
  const siteTheme = useSyncExternalStore<Theme>(subscribeToTheme, getTheme, () => 'light');
  const [picked, setPicked] = useState<Theme | null>(null);
  const mode = picked ?? siteTheme;

  return (
    <div className={styles.modes} data-mode={picked ?? undefined}>
      <div className={styles.layer} aria-hidden={mode === 'dark'}>
        {light}
      </div>
      <div className={`${styles.layer} ${styles.darkLayer}`} aria-hidden={mode === 'light'}>
        {dark}
      </div>
      <ShotThemeChip mode={mode} onChange={setPicked} label={label} className={styles.chip} />
    </div>
  );
}
