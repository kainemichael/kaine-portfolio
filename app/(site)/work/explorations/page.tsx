import type { Metadata } from 'next';
import { shots } from '@/content/explorations';
import { ShotGallery } from '@/sections/work/ShotGallery';
import { WorkHeader } from '@/sections/work/WorkHeader';
import styles from '@/sections/work/WorkLists.module.css';

export const metadata: Metadata = {
  title: 'Explorations',
  description: 'Smaller UI studies and concepts: fintech, e-commerce, iGaming and health tech.',
};

export default function ExplorationsPage() {
  return (
    <>
      <WorkHeader active="explorations" />
      <ShotGallery
        shots={shots}
        label="Explorations"
        priorityFirst
        className={`container ${styles.gallery}`}
      />
    </>
  );
}
