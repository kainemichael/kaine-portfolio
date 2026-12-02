import { About } from '@/sections/landing/About';
import { CaseStudies } from '@/sections/landing/CaseStudies';
import { Contact } from '@/sections/landing/Contact';
import { Experience } from '@/sections/landing/Experience';
import { Explorations } from '@/sections/landing/Explorations';
import { Hero } from '@/sections/landing/Hero';
import { about, sections } from '@/content/site';
import { SideProjects } from '@/sections/landing/SideProjects';
import styles from './page.module.css';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <div className={`container ${styles.work}`}>
        <CaseStudies />
        <Explorations />
        {sections.sideProjects.visible && <SideProjects />}
        <Experience />
      </div>
      {about.visible && <About />}
      <Contact />
    </>
  );
}
