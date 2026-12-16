import type { ReactNode } from 'react';
import { FloatingNav } from '@/components/FloatingNav';
import { Footer } from '@/components/Footer';
import { GetInTouch } from '@/components/GetInTouch';
import { ScrollFade } from '@/components/ScrollFade';
import { TopBar } from '@/components/TopBar';
import { site } from '@/content/site';

/** The product design site: top bar, floating nav and footer around every page. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollFade position="top" />
      <TopBar name={site.name} role={site.role} />
      <main id="main">{children}</main>
      <Footer />
      <ScrollFade position="bottom" />
      <FloatingNav />
      <GetInTouch email={site.email} />
    </>
  );
}
