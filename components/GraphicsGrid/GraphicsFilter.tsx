'use client';

import { useEffect, useState } from 'react';
import { Tag } from '@/components/Tag';
import type { GraphicCategory } from '@/content/types';
import styles from './GraphicsGrid.module.css';

type Filter = 'All' | GraphicCategory;

type GraphicsFilterProps = {
  categories: GraphicCategory[];
  /** The grid whose items this filter shows and hides (by their data-categories). */
  gridId: string;
};

/** All, then one tag per category. Also pauses looping videos for visitors who prefer reduced motion. */
export function GraphicsFilter({ categories, gridId }: GraphicsFilterProps) {
  const [active, setActive] = useState<Filter>('All');

  useEffect(() => {
    const grid = document.getElementById(gridId);
    grid?.querySelectorAll<HTMLElement>('[data-categories]').forEach((item) => {
      const itemCategories = item.dataset.categories?.split(' ') ?? [];
      item.hidden = active !== 'All' && !itemCategories.includes(active);
    });
  }, [active, gridId]);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document
      .getElementById(gridId)
      ?.querySelectorAll('video')
      .forEach((video) => {
        video.pause();
        video.removeAttribute('autoplay');
      });
  }, [gridId]);

  const filters: Filter[] = ['All', ...categories];

  return (
    <div className={styles.filters} role="group" aria-label="Filter by kind of work">
      {filters.map((filter) => (
        <Tag
          key={filter}
          label={filter}
          variant={filter === active ? 'active' : 'neutral'}
          onClick={() => setActive(filter)}
        />
      ))}
    </div>
  );
}
