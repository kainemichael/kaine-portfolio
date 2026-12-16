import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { GetInTouch } from '@/components/GetInTouch';
import { ScrollFade } from '@/components/ScrollFade';
import { TopBar } from '@/components/TopBar';
import { graphicsPage } from '@/content/graphics';
import { site } from '@/content/site';

/**
 * graphics.kainee.pro: the graphic design portfolio. Same top bar and footer as the main
 * site, but no Home / Work nav, so visitors stay on the graphic work.
 */
export default function GraphicsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollFade position="top" />
      <TopBar name={site.name} role={graphicsPage.role} href={`${graphicsPage.url}/`} />
      <main id="main">{children}</main>
      <Footer />
      <ScrollFade position="bottom" />
      <GetInTouch email={site.email} />
    </>
  );
}
